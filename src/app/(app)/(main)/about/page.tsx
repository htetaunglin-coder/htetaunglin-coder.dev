import type { Metadata } from "next";
import { StructuredData } from "@/components/structured-data";
import { About } from "@/features/about/components/about";
import { ProfileBadge3D } from "@/features/about/components/profile-badge";
import { pageMetadata } from "@/lib/page-metadata";
import { siteConfig } from "@/lib/site-config";
import { getProfilePageStructuredData } from "@/lib/structured-data";

// We have to revalidate (AKA: update) the about me page every 7 days or so
// so that we can display the current age correctly. I think there would be a
// better solution to this but currently, I'll just leave it as it is.
export const revalidate = 604_800; // 7 days

export const metadata: Metadata = pageMetadata({
  title: "About Kelvin, Product Engineer",
  description: `${siteConfig.description} Learn more about my background, skills, and journey as a developer.`,
  path: "/about",
  type: "profile",
});

const AboutPage = () => (
  <main className="pt-16 pb-28 sm:pt-24 md:pt-32">
    <StructuredData data={getProfilePageStructuredData()} />
    <section className="mx-auto w-full max-w-4xl px-6 lg:px-0">
      <About />
    </section>

    <div className="hidden 2xl:block">
      <ProfileBadge3D />
    </div>
  </main>
);

export default AboutPage;
