import { BookOpen, Globe } from "lucide-react";
import { LightRaysAnimation } from "@/components/animations/light-rays-animation";
import { BasicMarkdown } from "@/components/basic-markdown-parser";
import { CloudinaryAvatar } from "@/components/cloudinary-avatar";
import { Icons } from "@/components/icons";
import { ImageStack } from "@/components/image-stack";
import { AvatarGroup } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/ui/nav-link";
import { cn, formatDate, formatDisplayUrl } from "@/lib/utils";
import { getProjectTeamMembers, type ProjectItem } from "../data";
import { ProjectDemo } from "./project-demo";
import { ProjectGallery } from "./project-gallery";

const ProjectDetail = ({ project }: { project: ProjectItem }) => {
  const teamMembers = getProjectTeamMembers(project);
  const hasLinks = Boolean(
    project.urls?.post || project.urls?.github || project.urls?.preview
  );

  return (
    <div className="space-y-12 sm:space-y-16">
      <div className="group/image-stack relative overflow-hidden rounded-2xl border border-outline-tertiary bg-bg-secondary px-2 sm:px-12 sm:pt-6">
        <LightRaysAnimation length="100%" />

        <ImageStack
          className="group-hover/image-stack:z-[var(--above-grainy-overlay-z-index)]"
          images={project.images}
        />
      </div>

      <div>
        <h1 className="font-semibold text-3xl text-fg-default">
          {project.title}
        </h1>
        <p className="mt-2 text-fg-tertiary">{project.description}</p>

        {project.detail && (
          <>
            <h2 className="mt-10 font-medium text-fg-default text-xl">
              Details
            </h2>
            <p className="mt-4">
              <BasicMarkdown className="text-fg-tertiary [&_strong]:font-medium [&_strong]:text-fg-brand">
                {project.detail}
              </BasicMarkdown>
            </p>
          </>
        )}
      </div>

      <hr />

      {project.techStacks.length > 0 && (
        <div className="flex flex-col gap-2">
          <h2 className="font-medium">Tech Stacks</h2>
          <div className="flex flex-wrap items-center gap-2">
            {project.techStacks.map((tech, index) => (
              <Button
                className="gap-1.5"
                key={`tech-stack-${index + 1}`}
                size="sm"
              >
                <span
                  className={cn(
                    tech.iconSize === "sm" && "text-sm",
                    tech.iconSize === "md" && "text-base",
                    tech.iconSize === "lg" && "text-lg"
                  )}
                >
                  <tech.icon />
                </span>
                {tech.title}
              </Button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col">
          <p className="text-fg-tertiary text-sm sm:text-sm">Role</p>
          <p className="font-medium text-fg-secondary/90 text-sm sm:text-base">
            {project.role ?? "Frontend Developer"}
          </p>
        </div>
        <div className="flex flex-col gap-1.5">
          <p className="text-fg-tertiary text-sm sm:text-sm">Team</p>
          <AvatarGroup
            classNames={{
              groupRemainChildren: "!ml-3 font-medium",
            }}
            max={5}
          >
            {teamMembers.map((member) => (
              <CloudinaryAvatar
                className="size-5 text-xs sm:size-6"
                key={member.id}
                name={member.name}
                src={member.avatar}
                width={48}
              />
            ))}
          </AvatarGroup>
        </div>
        <div className="flex flex-col">
          <p className="text-fg-tertiary text-sm sm:text-sm">Timeline</p>
          <p className="text-fg-secondary/90 text-sm sm:text-base">
            {formatDate(project.timeline.startDate)}
            <span> - </span>
            {project.timeline.status === "on_going" && "Ongoing"}
            {project.timeline.endDate && formatDate(project.timeline.endDate)}
          </p>
        </div>
      </div>

      {hasLinks && (
        <div className="flex flex-col gap-1.5">
          <p className="text-fg-tertiary">Links</p>
          <div className="flex flex-wrap items-center gap-2">
            {project.urls?.post && (
              <Button asChild className="gap-1.5" size="sm" variant="secondary">
                <NavLink href={project.urls.post}>
                  <BookOpen className="shrink-0 text-base" />
                  Read the full story
                </NavLink>
              </Button>
            )}

            {project.urls?.github && (
              <Button asChild className="w-fit gap-1.5" variant="secondary">
                <NavLink href={project.urls.github}>
                  <Icons.github className="text-base" />
                  Github
                </NavLink>
              </Button>
            )}

            {project.urls?.preview && (
              <Button asChild className="gap-1.5" size="sm" variant="secondary">
                <NavLink href={project.urls.preview}>
                  <Globe className="shrink-0 text-base" />
                  <span className="inline-block">
                    {formatDisplayUrl(project.urls?.preview)}
                  </span>
                </NavLink>
              </Button>
            )}
          </div>
        </div>
      )}

      {project.videos && (
        <div>
          <h2 className="font-medium text-fg-default text-xl">Demo</h2>
          <div className="mt-6">
            <ProjectDemo videos={project.videos} />
          </div>
        </div>
      )}

      {project.gallery && (
        <div>
          <h2 className="font-medium text-fg-default text-xl">Screens</h2>
          <p className="mt-2 text-fg-tertiary text-sm">
            Click a screen to see it at full size.
          </p>
          <div className="mt-6">
            <ProjectGallery groups={project.gallery} />
          </div>
        </div>
      )}
    </div>
  );
};

export { ProjectDetail };
