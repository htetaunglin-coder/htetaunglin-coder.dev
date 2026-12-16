import { getCldImageUrl } from "next-cloudinary";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl } from "@/lib/utils";

export type PersonStructuredData = {
  "@context": "https://schema.org";
  "@type": "Person";
  "@id": string;
  name: string;
  alternateName?: string;
  url: string;
  image?: string;
  jobTitle?: string;
  sameAs?: string[];
  description?: string;
  knowsAbout?: string[];
};

export type ProfilePageStructuredData = {
  "@context": "https://schema.org";
  "@type": "ProfilePage";
  url: string;
  mainEntity: PersonStructuredData;
};

export type WebSiteStructuredData = {
  "@context": "https://schema.org";
  "@type": "WebSite";
  name: string;
  url: string;
  description: string;
  potentialAction?: {
    "@type": "SearchAction";
    target: {
      "@type": "EntryPoint";
      urlTemplate: string;
    };
    "query-input": string;
  };
};

export type ArticleStructuredData = {
  "@context": "https://schema.org";
  "@type": "Article";
  headline: string;
  description: string;
  image?: string | string[];
  datePublished: string;
  dateModified?: string;
  author: {
    "@type": "Person";
    name: string;
    url?: string;
  };
  publisher: {
    "@type": "Person";
    name: string;
    url?: string;
  };
  mainEntityOfPage: {
    "@type": "WebPage";
    "@id": string;
  };
  inLanguage: string;
  keywords?: string | string[];
};

export type BreadcrumbListStructuredData = {
  "@context": "https://schema.org";
  "@type": "BreadcrumbList";
  itemListElement: Array<{
    "@type": "ListItem";
    position: number;
    name: string;
    item?: string;
  }>;
};

export function getPersonStructuredData(): PersonStructuredData {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": absoluteUrl("/#person"),
    name: siteConfig.title,
    alternateName: "Kelvin",
    url: siteConfig.url as string,
    image: getCldImageUrl({ src: "htet_aung_lin.jpg", width: 800 }),
    jobTitle: "Frontend Engineer",
    description: siteConfig.description,
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Design systems",
      "AI chat interfaces",
      "AI agents",
    ],
    sameAs: [
      "https://github.com/htetaunglin-coder",
      "https://www.linkedin.com/in/htetaunglin-coder",
      "https://www.youtube.com/@htetaunglin-coder",
      "https://x.com/htetaunglin_cdr",
      "https://www.facebook.com/htetaunglin.coder",
    ],
  };
}

export function getProfilePageStructuredData(): ProfilePageStructuredData {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl("/about"),
    mainEntity: getPersonStructuredData(),
  };
}

export function getWebSiteStructuredData(): WebSiteStructuredData {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.title,
    url: siteConfig.url as string,
    description: siteConfig.description,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/blog?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function getArticleStructuredData({
  title,
  description,
  image,
  datePublished,
  dateModified,
  url,
  tags,
  inLanguage,
}: {
  title: string;
  description: string;
  image?: string;
  datePublished: Date;
  dateModified?: Date;
  url: string;
  tags?: string[];
  /**
   * BCP-47 tag for the article's own words. Required rather than optional: an
   * unlabelled article is assumed to be in the site's language, which for a
   * Burmese post is wrong, and the compiler is a better reminder than a
   * default.
   */
  inLanguage: string;
}): ArticleStructuredData {
  const authorUrl = siteConfig.url as string;
  const articleUrl = absoluteUrl(url);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: image ? absoluteUrl(image) : undefined,
    datePublished: datePublished.toISOString(),
    dateModified: dateModified?.toISOString() || datePublished.toISOString(),
    author: {
      "@type": "Person",
      name: siteConfig.title,
      url: authorUrl,
    },
    publisher: {
      "@type": "Person",
      name: siteConfig.title,
      url: authorUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    inLanguage,
    keywords: tags?.join(", "),
  };
}

export function getBreadcrumbStructuredData(
  items: Array<{ name: string; url?: string }>
): BreadcrumbListStructuredData {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url ? absoluteUrl(item.url) : undefined,
    })),
  };
}
