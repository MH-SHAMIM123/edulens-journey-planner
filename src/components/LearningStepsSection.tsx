import { Compass, Loader2, RotateCcw, Undo2 } from "lucide-react";
import type {
  LearningStep,
  PlanDiffSummary,
  PlannerStatus,
} from "@/types/learningPlan";
import { LearningStepCard } from "./LearningStepCard";

interface LearningStepsSectionProps {
  steps: readonly LearningStep[];
  weeklyStudyHours: number;
  status: PlannerStatus;
  activeDiff: PlanDiffSummary | null;
  canUndo: boolean;
  onTogglePin: (stepId: string) => void;
  onSkip: (stepId: string) => void;
  onRecover: (stepId: string) => void;
  onReplaceSkipped: (stepId: string) => void;
  onRecoverAllSkipped: () => void;
  onUndo: () => void;
}

export function LearningStepsSection({
  steps,
  weeklyStudyHours,
  status,
  activeDiff,
  canUndo,
  onTogglePin,
  onSkip,
  onRecover,
  onReplaceSkipped,
  onRecoverAllSkipped,
  onUndo,
}: LearningStepsSectionProps) {
  const isUpdating = status === "updating";
  const activeSteps = steps.filter((step) => !step.isSkipped);
  const allocatedHours = activeSteps.reduce(
    (sum, step) => sum + step.estimatedHoursPerWeek,
    0
  );

  return (
    <section aria-labelledby="learning-steps-heading" className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
        <div>
          <h2
            id="learning-steps-heading"
            className="text-base font-semibold text-slate-900"
          >
            Your 3-Step Learning Route
          </h2>
          <p className="text-xs text-slate-500">
            {activeSteps.length} of {steps.length} active{" "}
            {activeSteps.length === 1 ? "step" : "steps"} · Pin steps to lock them
            across updates
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-xs">
          <span className="tabular-nums font-semibold text-blue-600">
            {allocatedHours}
          </span>
          <span className="text-slate-400">/</span>
          <span className="tabular-nums">{weeklyStudyHours} hrs/wk</span>
        </div>
      </div>

      {isUpdating ? (
        <div
          role="status"
          aria-live="polite"
          className="space-y-3 rounded-2xl border border-blue-200 bg-white p-5 shadow-xs"
        >
          <div className="flex items-center gap-2.5 text-sm font-medium text-blue-700">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Recalculating your route...</span>
          </div>
          {[1, 2, 3].map((slot) => (
            <div
              key={slot}
              className="animate-pulse rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="h-4 w-24 rounded bg-slate-200" />
                <div className="h-5 w-16 rounded-full bg-slate-200" />
              </div>
              <div className="mt-3 h-5 w-3/4 rounded bg-slate-200" />
              <div className="mt-2 h-4 w-full rounded bg-slate-200/80" />
            </div>
          ))}
        </div>
      ) : activeSteps.length === 0 ? (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center shadow-xs">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-3 text-base font-semibold text-slate-900">
            All 3 steps are skipped
          </h3>
          <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-slate-500">
            Your route is temporarily empty. Undo your last skip or restore the
            skipped steps to get back on track.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {canUndo && (
              <button
                type="button"
                onClick={onUndo}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Undo Last Skip</span>
              </button>
            )}
            <button
              type="button"
              onClick={onRecoverAllSkipped}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restore All Steps</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="pt-1">
          {(() => {
            let activeNumber = 0;
            return steps.map((step, index) => {
              const displayNumber = step.isSkipped ? null : (activeNumber += 1);
              const diffItem =
                activeDiff?.items.find((item) => item.slotIndex === step.slotIndex) ??
                null;

              return (
                <LearningStepCard
                  key={step.id}
                  step={step}
                  displayNumber={displayNumber}
                  diffItem={diffItem}
                  isUpdating={isUpdating}
                  isLastStep={index === steps.length - 1}
                  onTogglePin={onTogglePin}
                  onSkip={onSkip}
                  onRecover={onRecover}
                  onReplaceSkipped={onReplaceSkipped}
                />
              );
            });
          })()}
        </div>
      )}
    </section>
  );
}
