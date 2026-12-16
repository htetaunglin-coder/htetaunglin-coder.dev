import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl } from "@/lib/utils";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
  type?: "website" | "profile";
};

/**
 * A page's `openGraph` and `twitter` replace the root layout's instead of
 * merging into them, so a page that sets either one loses the site image.
 * Building both here keeps every shared link with a picture.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = { url: absoluteUrl("/opengraph-image.png"), alt: siteConfig.name },
  type = "website",
}: PageMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = `${title} | ${siteConfig.title}`;
  const images = [{ ...image, width: 1200, height: 630 }];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: siteConfig.name,
      type,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      creator: siteConfig.xHandle,
      images,
    },
  };
}
