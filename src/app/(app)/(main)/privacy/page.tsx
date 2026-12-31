import type { Metadata } from "next";
import { TextPage, TextSection } from "@/components/text-page";
import { NavLink } from "@/components/ui/nav-link";
import { CONTACT_PAGE, PRIVACY_PAGE } from "@/constants/navigation";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description:
    "What this site collects when you visit, write to me, or use the AI chat, and which services handle it.",
  path: PRIVACY_PAGE.href,
});

// Each claim here describes code. When a feature starts or stops handling
// visitor data, or changes its provider, change this page in the same commit.
export default function PrivacyPage() {
  return (
    <TextPage
      intro={
        <>
          <p>
            This is my personal site. It has no accounts and no ads, it sets no
            cookies of its own, and I don&apos;t sell your data. This page lists
            what the site does collect, and who handles it.
          </p>
          <p className="text-sm">Last updated: 1 January 2027</p>
        </>
      }
      title={PRIVACY_PAGE.title}
    >
      <TextSection title="When you visit">
        <ul>
          <li>
            Vercel hosts the site, so it handles every request, including your
            IP address.
          </li>
          <li>
            Vercel Web Analytics counts page views, the site you came from, your
            country, and your browser and device type. It uses no cookies and
            does not tell me who you are. The main numbers are public on the{" "}
            <NavLink href="/analytics">analytics page</NavLink>.
          </li>
          <li>
            Sentry gets a small signal on each page view: your browser, the site
            version, and whether the page worked. If a page breaks, it also gets
            the error, the page address, and what the page did just before. It
            does not record your screen.
          </li>
          <li>
            Your light or dark theme choice, and any chat text you typed but did
            not send, stay in your own browser&apos;s storage.
          </li>
        </ul>
      </TextSection>

      <TextSection title="When you write to me">
        <p>
          The contact form sends your email address and message to my inbox
          through Resend. I use them to reply to you. To stop spam, the site
          also counts messages per IP address, in an Upstash database, for one
          day.
        </p>
      </TextSection>

      <TextSection title="When you use the AI chat">
        <p>
          Your messages go to Groq, which runs the model that answers. The site
          does not save the conversation, and it is gone when you close or
          reload the page. Daily limits are counted per IP address, the same way
          as the contact form. Please don&apos;t put private information in the
          chat.
        </p>
      </TextSection>

      <TextSection title="Content from other services">
        <ul>
          <li>Cloudinary serves most images.</li>
          <li>
            YouTube videos are embedded on some pages. YouTube can set its own
            cookies there.
          </li>
          <li>
            Comments run on Giscus and are stored in GitHub Discussions. If you
            sign in with GitHub and comment, your comment is public.
          </li>
        </ul>
      </TextSection>

      <TextSection title="Questions">
        <p>
          If you want to know what I have from you, or want a message deleted,
          write to me from the{" "}
          <NavLink href={CONTACT_PAGE.href}>contact page</NavLink>.
        </p>
      </TextSection>
    </TextPage>
  );
}
