import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCldOgImageUrl } from "next-cloudinary";
import { StructuredData } from "@/components/structured-data";
import { GoBackButton } from "@/components/ui/go-back-button";
import { ProjectDetail } from "@/features/projects/components/project-detail";
import { PROJECT_DATA } from "@/features/projects/data";
import { pageMetadata } from "@/lib/page-metadata";
import { getBreadcrumbStructuredData } from "@/lib/structured-data";

export function generateStaticParams() {
  return PROJECT_DATA.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECT_DATA.find((p) => p.id === id);

  if (!project) {
    return {
      title: "Project not found",
      description: "The project you're looking for does not exist.",
    };
  }

  const cover =
    typeof project.cover === "string" ? project.cover : project.cover.light;

  return pageMetadata({
    title: `${project.title}: ${project.tagline}`,
    description: project.contribution ?? project.description,
    path: `/projects/${id}`,
    image: {
      url: getCldOgImageUrl({ src: cover, width: 1200, height: 630 }),
      alt: `${project.title} preview`,
    },
  });
}

const ProjectDetailPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const project = PROJECT_DATA.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const breadcrumbStructuredData = getBreadcrumbStructuredData([
    { name: "Home", url: "/" },
    { name: "Projects", url: "/projects" },
    { name: project.title },
  ]);

  return (
    <>
      <StructuredData data={breadcrumbStructuredData} />
      <main className="pt-16 pb-24 sm:pt-24 md:pt-28">
        <section className="mx-auto w-full max-w-4xl">
          <div className="space-y-12 px-6 lg:px-0">
            <GoBackButton className="flex cursor-pointer items-center gap-1.5 font-medium text-base text-fg-tertiary hover:text-fg-accent hover:underline">
              <ArrowLeft />
              Go Back
            </GoBackButton>
            <ProjectDetail project={project} />
          </div>
        </section>
      </main>
    </>
  );
};

export default ProjectDetailPage;
