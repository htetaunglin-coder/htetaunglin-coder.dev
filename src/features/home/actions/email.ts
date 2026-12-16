"use server";

import * as Sentry from "@sentry/nextjs";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { kv } from "@vercel/kv";
import { headers } from "next/headers";
import { Resend } from "resend";

const MAX_EMAIL_PER_DAY = 3;

Redis.fromEnv();

// Use environment variable for prefix, with fallback
const RATELIMIT_PREFIX = process.env.KV_RATELIMIT_PREFIX || "email-ratelimit";

const ratelimit = new Ratelimit({
  redis: kv,
  limiter: Ratelimit.fixedWindow(MAX_EMAIL_PER_DAY, "1d"),
  prefix: RATELIMIT_PREFIX,
});

type ActionResponse = { success: string } | { error: string };

const SEND_FAILED_MESSAGE = "Failed to send email. Please try again later.";
const SENTRY_FLUSH_TIMEOUT_MS = 2000;

// These failures are handled, so Sentry never sees them unless we report them.
// Flush before returning: the serverless function can freeze after the response.
async function reportContactFailure(
  stage: "rate-limit" | "config" | "send",
  error: unknown
) {
  console.error(`Contact form failed at ${stage}:`, error);
  Sentry.captureException(error, {
    tags: { feature: "contact-form", stage },
    fingerprint: ["contact-form", stage],
  });
  await Sentry.flush(SENTRY_FLUSH_TIMEOUT_MS);
}

export async function sendEmail(formData: FormData): Promise<ActionResponse> {
  try {
    const headersList = await headers();
    const forwarded = headersList.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || "127.0.0.1";

    const { success, reset } = await ratelimit.limit(ip);

    if (!success) {
      const hours = Math.ceil((reset - Date.now()) / (1000 * 60 * 60));
      return {
        error: `You've reached your daily limit of ${MAX_EMAIL_PER_DAY} messages. Please try again in ${hours} hour${hours !== 1 ? "s" : ""}.`,
      };
    }
  } catch (error) {
    // Fail open: a KV outage must not block a real visitor's message.
    await reportContactFailure("rate-limit", error);
  }

  const email = formData.get("email")?.toString().trim();
  const message = formData.get("message")?.toString().trim();

  if (!(email && message)) {
    return { error: "All fields are required" };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toAddress = process.env.RESEND_TO_EMAIL_ADDRESS;

  if (!(apiKey && toAddress)) {
    await reportContactFailure(
      "config",
      new Error("RESEND_API_KEY or RESEND_TO_EMAIL_ADDRESS is not set")
    );
    return { error: SEND_FAILED_MESSAGE };
  }

  try {
    const resend = new Resend(apiKey);

    // Resend returns API errors instead of throwing them.
    const { error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: toAddress,
      subject: `[Portfolio] New Contact Form Message from ${email}`,
      text: `You received a new message from your portfolio contact form.

From: ${email}

Message:
${message}

---
Sent via Portfolio Contact Form`,
    });

    if (error) {
      await reportContactFailure(
        "send",
        new Error(`Resend ${error.name}: ${error.message}`)
      );
      return { error: SEND_FAILED_MESSAGE };
    }

    return { success: "Email sent successfully" };
  } catch (error) {
    await reportContactFailure("send", error);
    return { error: SEND_FAILED_MESSAGE };
  }
}
