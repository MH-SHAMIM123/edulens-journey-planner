import {
  Clock,
  Lightbulb,
  Pin,
  PinOff,
  RotateCcw,
  SkipForward,
  Sparkles,
} from "lucide-react";
import type { LearningStep, StepDiffItem } from "@/types/learningPlan";
import { DiffBadge } from "./DiffBadge";

interface LearningStepCardProps {
  step: LearningStep;
  displayNumber: number | null;
  diffItem: StepDiffItem | null;
  isUpdating: boolean;
  isLastStep: boolean;
  onTogglePin: (stepId: string) => void;
  onSkip: (stepId: string) => void;
  onRecover: (stepId: string) => void;
  onReplaceSkipped: (stepId: string) => void;
}

export function LearningStepCard({
  step,
  displayNumber,
  diffItem,
  isUpdating,
  isLastStep,
  onTogglePin,
  onSkip,
  onRecover,
  onReplaceSkipped,
}: LearningStepCardProps) {
  if (step.isSkipped) {
    return (
      <div className="relative flex gap-3 sm:gap-4">
        {/* Route connector */}
        <div className="flex flex-col items-center">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-dashed border-slate-300 bg-slate-100 text-xs font-semibold text-slate-400">
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
          {!isLastStep && (
            <div className="my-1 w-0.5 flex-1 bg-slate-200" aria-hidden="true" />
          )}
        </div>

        <article className="mb-3 min-w-0 flex-1 rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Skipped Step
              </p>
              <p className="mt-0.5 truncate text-sm font-medium text-slate-500 line-through">
                {step.title}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={isUpdating}
                onClick={() => onRecover(step.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Restore</span>
              </button>
              <button
                type="button"
                disabled={isUpdating}
                onClick={() => onReplaceSkipped(step.id)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replace with suggestion</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    );
  }

  const showPreviousDiffStatus =
    diffItem !== null && diffItem.status !== "pinned";
  const showReplacedFrom =
    diffItem?.status === "replaced" && diffItem.beforeStep !== null;

  return (
    <div className="relative flex gap-3 sm:gap-4">
      {/* Route marker & line */}
      <div className="flex flex-col items-center">
        <div
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition ${
            step.isPinned
              ? "bg-blue-600 text-white ring-4 ring-blue-50"
              : "border border-blue-200 bg-blue-50 text-blue-700"
          }`}
        >
          {displayNumber ?? step.slotIndex}
        </div>
        {!isLastStep && (
          <div className="my-1 w-0.5 flex-1 bg-slate-200" aria-hidden="true" />
        )}
      </div>

      <article
        className={`mb-3 min-w-0 flex-1 rounded-2xl border bg-white p-4 shadow-xs transition sm:p-5 ${
          step.isPinned
            ? "border-blue-300 ring-1 ring-blue-100"
            : "border-[#E2E8F0]"
        }`}
      >
        {/* Top metadata row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
              {step.category}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-slate-50 px-2 py-0.5 text-[11px] font-medium tabular-nums text-slate-600">
              <Clock className="h-3 w-3 text-slate-400" aria-hidden="true" />
              {step.estimatedHoursPerWeek} hrs/wk · {step.durationWeeks} wks
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {showPreviousDiffStatus && <DiffBadge status={diffItem.status} />}
            {step.isPinned && <DiffBadge status="pinned" />}
          </div>
        </div>

        {/* Title & replaced reference */}
        <h3 className="mt-2.5 text-base font-semibold text-slate-900">
          {step.title}
        </h3>

        {showReplacedFrom && diffItem.beforeStep && (
          <p className="mt-1 text-xs text-slate-500">
            <span className="font-medium text-slate-400">Previously: </span>
            <span className="line-through">{diffItem.beforeStep.title}</span>
          </p>
        )}

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {step.milestoneSummary}
        </p>

        {/* 1-line reason callout */}
        {diffItem && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 text-xs text-slate-700">
            <Lightbulb
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <span className="font-semibold text-slate-900">
                Why this changed:{" "}
              </span>
              {diffItem.changeReason}
            </p>
          </div>
        )}

        {/* Action controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <p className="text-[11px] text-slate-500">
            {step.isPinned
              ? "Pinned steps stay locked on future life updates"
              : step.reasonTag}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isUpdating}
              aria-pressed={step.isPinned}
              title={
                step.isPinned
                  ? "Unpin step so future updates can adjust it"
                  : "Pin step to keep it locked on future life updates"
              }
              onClick={() => onTogglePin(step.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50 ${
                step.isPinned
                  ? "border-blue-600 bg-blue-50 text-blue-700 hover:bg-blue-100"
                  : "border-[#E2E8F0] bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {step.isPinned ? (
                <PinOff className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pin className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{step.isPinned ? "Pinned" : "Pin"}</span>
            </button>

            <button
              type="button"
              disabled={isUpdating}
              aria-label={`Skip ${step.title}`}
              onClick={() => onSkip(step.id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Skip</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
