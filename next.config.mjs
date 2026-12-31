import { withSentryConfig } from "@sentry/nextjs";
import { createMDX } from "fumadocs-mdx/next";

// Serves Markdown to clients that rank it first. Browsers never send this type.
// shortcut: a `q` below 1 on Markdown always gets HTML, even when HTML ranks
// lower. Compare the two in a proxy if a real client sends that.
const PREFERS_MARKDOWN = {
  has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }],
  missing: [
    {
      type: "header",
      key: "accept",
      value: "(.*)text/markdown[^,]*;\\s*q=0(.*)",
    },
  ],
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  reactStrictMode: true,
  rewrites: () => ({
    // Before pages, or the HTML home page wins.
    beforeFiles: [{ source: "/", destination: "/md", ...PREFERS_MARKDOWN }],
    // After every page, file and dynamic route, so a real page never gets a 404.
    fallback: [
      {
        source: "/:path*",
        destination: "/md/not-found",
        ...PREFERS_MARKDOWN,
      },
    ],
  }),
  // The HTML home page also depends on `Accept`. Next's own values are repeated
  // because a host can replace the header here instead of adding to it.
  headers: () => [
    {
      source: "/",
      headers: [
        {
          key: "Vary",
          value:
            "rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept",
        },
      ],
    },
  ],
  // Skills have no detail page any more. Shared links land on the list.
  redirects: () => [
    { source: "/skills/:slug", destination: "/skills", permanent: true },
    // Shared on Facebook, but no post has this address. Temporary so the slug
    // stays free for a real post.
    {
      source: "/blog/the-way-that-i-am",
      destination: "/blog",
      permanent: false,
    },
  ],
};

const withMDX = createMDX({});

export default withSentryConfig(withMDX(nextConfig), {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  // Without SENTRY_AUTH_TOKEN at build time, source maps are skipped and
  // production stack traces stay minified.
  silent: !process.env.CI,
});
