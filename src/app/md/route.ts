import { absoluteUrl } from "@/lib/utils";
import { getSiteMarkdown } from "./site-markdown";

// Not static: Vercel replaces `Vary` on prerendered routes, and drops `Accept`.
export const dynamic = "force-dynamic";

/** The home page for `Accept: text/markdown`. `next.config.mjs` rewrites `/` here. */
export function GET() {
  return new Response(getSiteMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${absoluteUrl("/")}>; rel="canonical"`,
      Vary: "Accept",
    },
  });
}
