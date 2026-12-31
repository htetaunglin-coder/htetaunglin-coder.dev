"use client";

import dayjs from "dayjs";

import {
  ContributionGraphBlock,
  ContributionGraphCalendar,
} from "@/components/contribution-graph";
import { Tooltip } from "@/components/tooltip-wrapper";

export function ContributionCalendar() {
  return (
    <ContributionGraphCalendar className="py-2" title="GitHub Contributions">
      {({ activity, dayIndex, weekIndex }) => (
        <Tooltip
          content={`${activity.count} contribution${activity.count > 1 ? "s" : ""} ${" "}
                on ${dayjs(activity.date).format("DD.MM.YYYY")}`}
          options={{
            side: "top",
          }}
          portal
        >
          <g>
            <ContributionGraphBlock
              activity={activity}
              dayIndex={dayIndex}
              weekIndex={weekIndex}
            />
          </g>
        </Tooltip>
      )}
    </ContributionGraphCalendar>
  );
}
