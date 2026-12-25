import { AlertCircle, Loader2, Navigation, Sparkles } from "lucide-react";
import { LIFE_UPDATE_PRESETS } from "@/data/mockStudentJourney";
import type { LifeUpdateMode } from "@/hooks/useJourneyPlanner";
import type { LifeUpdatePresetId, PlannerStatus } from "@/types/learningPlan";
import { WeeklyHoursSelector } from "./WeeklyHoursSelector";

interface LifeUpdatePanelProps {
  mode: LifeUpdateMode;
  selectedPresetId: LifeUpdatePresetId | null;
  presetError: string | null;
  customNote: string;
  customNoteError: string | null;
  draftWeeklyHours: number;
  baselineWeeklyHours: number;
  status: PlannerStatus;
  onModeChange: (mode: LifeUpdateMode) => void;
  onSelectPreset: (presetId: LifeUpdatePresetId) => void;
  onCustomNoteChange: (text: string) => void;
  onWeeklyHoursChange: (hours: number) => void;
  onSubmitUpdate: () => void;
}

const MAX_NOTE_CHARS = 280;

export function LifeUpdatePanel({
  mode,
  selectedPresetId,
  presetError,
  customNote,
  customNoteError,
  draftWeeklyHours,
  baselineWeeklyHours,
  status,
  onModeChange,
  onSelectPreset,
  onCustomNoteChange,
  onWeeklyHoursChange,
  onSubmitUpdate,
}: LifeUpdatePanelProps) {
  const isUpdating = status === "updating";

  return (
    <section
      aria-labelledby="life-update-heading"
      className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2
            id="life-update-heading"
            className="text-base font-semibold text-slate-900"
          >
            Trigger a Life Update
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Pick a scenario or describe what changed, then adjust your weekly hours.
          </p>
        </div>
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
      </div>

      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Life update input mode"
        className="mt-4 grid grid-cols-2 rounded-xl border border-[#E2E8F0] bg-slate-100/80 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "preset"}
          disabled={isUpdating}
          onClick={() => onModeChange("preset")}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed ${
            mode === "preset"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Preset Scenarios
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "custom"}
          disabled={isUpdating}
          onClick={() => onModeChange("custom")}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed ${
            mode === "custom"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Custom Note
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {mode === "preset" ? (
          <div
            role="radiogroup"
            aria-label="Preset life update scenarios"
            className="space-y-2"
          >
            {LIFE_UPDATE_PRESETS.map((preset) => {
              const isSelected = selectedPresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isUpdating}
                  onClick={() => onSelectPreset(preset.id)}
                  className={`w-full rounded-xl border p-3 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-60 ${
                    isSelected
                      ? "border-blue-600 bg-blue-50/70 ring-1 ring-blue-600"
                      : "border-[#E2E8F0] bg-white hover:border-slate-300 hover:bg-slate-50/70"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                      {preset.label}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        isSelected
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {preset.badgeText}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {preset.shortDescription}
                  </p>
                </button>
              );
            })}
            {presetError && (
              <p
                role="alert"
                className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-rose-600"
              >
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{presetError}</span>
              </p>
            )}
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="custom-life-update"
                className="text-xs font-semibold text-slate-800"
              >
                What changed in your week or goals?
              </label>
              <span
                className={`text-[11px] tabular-nums ${
                  customNote.length >= MAX_NOTE_CHARS
                    ? "font-medium text-amber-700"
                    : "text-slate-400"
                }`}
              >
                {customNote.length}/{MAX_NOTE_CHARS}
              </span>
            </div>
            <textarea
              id="custom-life-update"
              rows={3}
              maxLength={MAX_NOTE_CHARS}
              disabled={isUpdating}
              value={customNote}
              onChange={(event) => onCustomNoteChange(event.target.value)}
              placeholder="e.g., Picked up a campus job during midterms, or suddenly excited about Robotics & Arduino..."
              aria-invalid={customNoteError !== null}
              aria-describedby={
                customNoteError
                  ? "custom-note-error custom-note-hint"
                  : "custom-note-hint"
              }
              className={`mt-1.5 w-full resize-none rounded-xl border bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                customNoteError
                  ? "border-rose-400 focus:outline-rose-500"
                  : "border-[#E2E8F0] focus:border-blue-600 focus:outline-blue-600"
              }`}
            />
            {customNoteError && (
              <p
                id="custom-note-error"
                role="alert"
                className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-rose-600"
              >
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{customNoteError}</span>
              </p>
            )}
            <p id="custom-note-hint" className="mt-1.5 text-[11px] text-slate-500">
              Try topics like <span className="font-medium text-slate-700">robotics</span>,{" "}
              <span className="font-medium text-slate-700">AI/ML</span>,{" "}
              <span className="font-medium text-slate-700">backend</span>,{" "}
              <span className="font-medium text-slate-700">UI/UX design</span>,{" "}
              <span className="font-medium text-slate-700">exams</span>, or{" "}
              <span className="font-medium text-slate-700">internship</span>.
            </p>
          </div>
        )}

        <WeeklyHoursSelector
          value={draftWeeklyHours}
          baselineHours={baselineWeeklyHours}
          onChange={onWeeklyHoursChange}
          disabled={isUpdating}
        />

        <button
          type="button"
          onClick={onSubmitUpdate}
          disabled={isUpdating}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:bg-blue-400"
        >
          {isUpdating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Recalculating Route...</span>
            </>
          ) : (
            <>
              <Navigation className="h-4 w-4" aria-hidden="true" />
              <span>Update My Plan</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
