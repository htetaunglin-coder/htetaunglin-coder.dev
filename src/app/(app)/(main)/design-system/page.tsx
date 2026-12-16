import type { Metadata } from "next";
import { DESIGN_SYSTEM_PAGE } from "@/constants/navigation";
import { DesignSystemView } from "@/features/workshop/components/design-system-view";
import { pageMetadata } from "@/lib/page-metadata";

const DESCRIPTION =
  "The design system running this site, not a general-purpose library. Rules, spacing, components and patterns.";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio Design System",
  description: DESCRIPTION,
  path: DESIGN_SYSTEM_PAGE.href,
});

export default function DesignSystemPage() {
  return <DesignSystemView description={DESCRIPTION} />;
}
