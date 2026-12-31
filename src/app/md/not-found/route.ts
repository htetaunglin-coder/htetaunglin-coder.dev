import { absoluteUrl } from "@/lib/utils";

// Not static: Vercel replaces `Vary` on prerendered routes, and drops `Accept`.
export const dynamic = "force-dynamic";

/**
 * The 404 for `Accept: text/markdown`. `next.config.mjs` rewrites here only
 * after no page, file or dynamic route has matched.
 */
export function GET() {
  const body = `# 404: page not found

No page exists at this address. Do not guess another one. Look here next:

- [llms.txt](${absoluteUrl("/llms.txt")}): what this site is for, with links to every project and post
- [Sitemap](${absoluteUrl("/sitemap.xml")}): every indexed page
- [Home](${absoluteUrl("/")})
- [Contact](${absoluteUrl("/contact")}): tell me about a broken link
`;

  return new Response(body, {
    status: 404,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
    },
  });
}
