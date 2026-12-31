"use client";

import dynamic from "next/dynamic";

import {
  type Activity,
  ContributionGraph,
  ContributionGraphFooter,
  ContributionGraphLegend,
  ContributionGraphTotalCount,
} from "@/components/contribution-graph";

// Client-only. A year of day cells is 140 KB of markup with no text in it, which
// buried the page text for agents that read the raw HTML. The total stays in it.
const ContributionCalendar = dynamic(
  () =>
    import("./contribution-calendar").then(
      (module) => module.ContributionCalendar
    ),
  { ssr: false, loading: () => <div className="h-[140px]" /> }
);

export function GithubContributionGraph({
  contributions,
}: {
  contributions: Activity[];
}) {
  return (
    <ContributionGraph
      blockMargin={3}
      blockSize={12}
      className="w-full"
      data={contributions}
    >
      <ContributionCalendar />

      <ContributionGraphFooter>
        <ContributionGraphTotalCount>
          {({ totalCount, year }) => (
            <p className="text-fg-tertiary text-sm">
              {totalCount.toLocaleString("en")} contributions in {year}.
            </p>
          )}
        </ContributionGraphTotalCount>

        <ContributionGraphLegend />
      </ContributionGraphFooter>
    </ContributionGraph>
  );
}
