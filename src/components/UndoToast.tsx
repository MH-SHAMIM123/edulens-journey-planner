import { Sparkles, Undo2, X } from "lucide-react";
import type { PlannerToast } from "@/hooks/useJourneyPlanner";

interface UndoToastProps {
  toast: PlannerToast | null;
  onUndo: () => void;
  onReplaceSkipped: (stepId: string) => void;
  onDismiss: () => void;
}

export function UndoToast({
  toast,
  onUndo,
  onReplaceSkipped,
  onDismiss,
}: UndoToastProps) {
  if (!toast) {
    return null;
  }

  const skippedStepId = toast.skippedStepId;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl sm:inset-x-auto sm:right-6 sm:left-auto"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-lg">
        <p className="min-w-0 flex-1 text-xs font-medium text-slate-100 sm:text-sm">
          {toast.message}
        </p>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onUndo}
            className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Undo</span>
          </button>

          {skippedStepId !== null && (
            <button
              type="button"
              onClick={() => onReplaceSkipped(skippedStepId)}
              className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Suggest replacement</span>
            </button>
          )}

          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
