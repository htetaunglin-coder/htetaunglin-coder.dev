import { getSiteMarkdown } from "@/app/md/site-markdown";

export const dynamic = "force-static";

export function GET() {
  return new Response(getSiteMarkdown(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
