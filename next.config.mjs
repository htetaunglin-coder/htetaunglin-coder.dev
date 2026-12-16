import { withSentryConfig } from "@sentry/nextjs";
import { createMDX } from "fumadocs-mdx/next";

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
