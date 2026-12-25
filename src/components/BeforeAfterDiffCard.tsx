"use client";

import { ArrowLeftRight, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import type { PlanDiffSummary, StepDiffStatus } from "@/types/learningPlan";
import { DiffBadge } from "./DiffBadge";

interface BeforeAfterDiffCardProps {
  diff: PlanDiffSummary;
}

const SUMMARY_ORDER: readonly StepDiffStatus[] = [
  "new",
  "replaced",
  "kept",
  "pinned",
];

export function BeforeAfterDiffCard({ diff }: BeforeAfterDiffCardProps) {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const countParts = SUMMARY_ORDER.map((status) => {
    const count = diff.items.filter((item) => item.status === status).length;
    return count > 0 ? `${count} ${status}` : null;
  }).filter((part): part is string => part !== null);

  const hoursSummary =
    diff.previousWeeklyHours === diff.nextWeeklyHours
      ? `${diff.nextWeeklyHours}h/wk`
      : `${diff.previousWeeklyHours}h → ${diff.nextWeeklyHours}h/wk`;

  return (
    <section
      aria-labelledby="route-diff-summary-heading"
      className="rounded-2xl border border-blue-200/80 bg-white p-4 shadow-xs"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
              <ArrowLeftRight className="h-3 w-3" aria-hidden="true" />
              Route Diff
            </span>
            <p
              id="route-diff-summary-heading"
              className="text-xs font-medium text-slate-700"
            >
              {[...countParts, hoursSummary].join(" · ")}
            </p>
          </div>
          <p className="mt-1 text-sm font-medium text-slate-900">
            {diff.routeHeadline}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          aria-controls="before-after-comparison-panel"
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span>Compare Before &amp; After</span>
          {isExpanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {isExpanded && (
        <div
          id="before-after-comparison-panel"
          className="mt-4 grid grid-cols-1 gap-3 border-t border-[#E2E8F0] pt-4 md:grid-cols-2"
        >
          <div className="min-w-0 rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Previous Plan
              </span>
              <span className="text-xs font-medium text-slate-500">
                {diff.previousWeeklyHours} hrs/wk
              </span>
            </div>
            <ul className="space-y-2">
              {diff.items.map((item) => (
                <li
                  key={`before-${item.slotIndex}`}
                  className="flex items-start justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-2 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-semibold text-slate-400">
                      {item.slotIndex}.{" "}
                    </span>
                    <span
                      className={
                        item.status === "replaced" || item.status === "new"
                          ? "text-slate-500 line-through"
                          : "font-medium text-slate-800"
                      }
                    >
                      {item.beforeStep
                        ? item.beforeStep.isSkipped
                          ? `${item.beforeStep.title} (Skipped)`
                          : item.beforeStep.title
                        : "Open slot"}
                    </span>
                  </div>
                  {item.beforeStep && (
                    <span className="shrink-0 tabular-nums text-slate-500">
                      {item.beforeStep.estimatedHoursPerWeek}h
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 rounded-xl border border-blue-200 bg-blue-50/30 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Updated Plan
              </span>
              <span className="text-xs font-medium text-blue-700">
                {diff.nextWeeklyHours} hrs/wk
              </span>
            </div>
            <ul className="space-y-2">
              {diff.items.map((item) => (
                <li
                  key={`after-${item.slotIndex}`}
                  className="flex items-start justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-2 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold text-blue-600">
                        {item.slotIndex}.
                      </span>
                      <span className="font-medium text-slate-900">
                        {item.afterStep.title}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="tabular-nums text-slate-600">
                      {item.afterStep.estimatedHoursPerWeek}h
                    </span>
                    <DiffBadge status={item.status} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
