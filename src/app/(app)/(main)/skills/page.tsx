import type { Metadata } from "next";
import { SKILLS_PAGE } from "@/constants/navigation";
import { SkillsIndexView } from "@/features/workshop/components/skills-index-view";
import { pageMetadata } from "@/lib/page-metadata";

const DESCRIPTION =
  "Claude Code skills I build for my own workflow. Each one exists because I got tired of explaining the same thing to an agent twice.";

export const metadata: Metadata = pageMetadata({
  title: "Claude Code Skills",
  description: DESCRIPTION,
  path: SKILLS_PAGE.href,
});

export default function SkillsPage() {
  return <SkillsIndexView description={DESCRIPTION} />;
}
