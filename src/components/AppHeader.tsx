import { Compass, RotateCcw, Undo2 } from "lucide-react";
import type { PlannerStatus } from "@/types/learningPlan";

interface AppHeaderProps {
  hasUpdated: boolean;
  status: PlannerStatus;
  canUndo: boolean;
  canReset: boolean;
  onUndo: () => void;
  onReset: () => void;
}

export function AppHeader({
  hasUpdated,
  status,
  canUndo,
  canReset,
  onUndo,
  onReset,
}: AppHeaderProps) {
  const isUpdating = status === "updating";

  return (
    <header className="border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
                EduLens Journey Planner
              </h1>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                  isUpdating
                    ? "border-blue-200 bg-blue-50 text-blue-700"
                    : hasUpdated
                      ? "border-blue-200 bg-blue-50 text-blue-700"
                      : "border-[#E2E8F0] bg-slate-50 text-slate-600"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isUpdating
                      ? "animate-pulse bg-blue-600"
                      : hasUpdated
                        ? "bg-blue-600"
                        : "bg-emerald-500"
                  }`}
                  aria-hidden="true"
                />
                {isUpdating
                  ? "Recalculating..."
                  : hasUpdated
                    ? "Route Updated"
                    : "Starting Route"}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Google Maps for student journeys — adaptive 3-step route
            </p>
          </div>
        </div>

        {(canUndo || canReset) && (
          <div className="flex items-center gap-2">
            {canUndo && (
              <button
                type="button"
                onClick={onUndo}
                disabled={isUpdating}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Undo</span>
              </button>
            )}
            {canReset && (
              <button
                type="button"
                onClick={onReset}
                disabled={isUpdating}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
