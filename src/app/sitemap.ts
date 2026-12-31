import type { MetadataRoute } from "next";
import {
  CONTACT_PAGE,
  DESIGN_SYSTEM_PAGE,
  PRIVACY_PAGE,
  SKILLS_PAGE,
} from "@/constants/navigation";
import {
  BLOG_INDEX_ALTERNATES,
  postAlternates,
} from "@/features/blog/lib/blog-locale";
import { PROJECT_DATA } from "@/features/projects/data";
import { appUrl } from "@/lib/site-config";
import { blogSource } from "@/lib/source";

export const revalidate = false;

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string): string => new URL(path, appUrl).toString();

  // Deliberately unscoped: the sitemap wants every locale, and `page.url`
  // already carries the right prefix. Do not add a locale argument here.
  const blogs = blogSource
    .getPages()
    // Drafts render as `noindex`; submitting them here would ask Google to
    // index a page that tells it not to. `api/search/route.ts` filters the same.
    .filter((page) => !page.data.draft)
    .map(
      (page) =>
        ({
          url: url(page.url),
          lastModified: page.data.date || new Date(),
          changeFrequency: "weekly" as const,
          priority: 0.7,
          // A second channel for what the pages already declare in `<link>`
          // tags: a crawler that reads the sitemap before fetching either page
          // learns the pair from here. The two must not disagree, which is why
          // both go through `postAlternates`.
          alternates: { languages: postAlternates(page.slugs) },
        }) as MetadataRoute.Sitemap[number]
    );

  // Scoped, unlike `blogs` above: that list spans both locales, so borrowing an
  // entry from it would date the Burmese index from an English post.
  const burmesePosts = blogSource
    .getPages("my")
    .filter((page) => !page.data.draft);

  const projects = PROJECT_DATA.map(
    (project) =>
      ({
        url: url(`/projects/${project.id}`),
        lastModified: project.timeline.endDate,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      }) as MetadataRoute.Sitemap[number]
  );

  // Only indexable pages: `/resume` and `/chat` are `noindex`. `lastModified`
  // appears only where the date is real, because Google ignores it site-wide
  // once it stops matching the pages.
  return [
    {
      url: url("/"),
      changeFrequency: "monthly" as const,
      priority: 1,
    },
    {
      url: url("/blog"),
      lastModified: blogs.length > 0 ? blogs[0]?.lastModified : new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      alternates: { languages: BLOG_INDEX_ALTERNATES },
    },
    {
      url: url("/my/blog"),
      lastModified: burmesePosts[0]?.data.date ?? new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      alternates: { languages: BLOG_INDEX_ALTERNATES },
    },
    {
      url: url("/projects"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: url(SKILLS_PAGE.href),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: url(DESIGN_SYSTEM_PAGE.href),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      url: url("/about"),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: url(CONTACT_PAGE.href),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
    {
      url: url(PRIVACY_PAGE.href),
      changeFrequency: "yearly" as const,
      priority: 0.2,
    },
    {
      url: url("/side-quests"),
      changeFrequency: "monthly" as const,
      priority: 0.3,
    },

    ...blogs.filter((v) => v !== undefined),
    ...projects.filter((v) => v !== undefined),
  ];
}
