"use client";

import { useJourneyPlanner } from "@/hooks/useJourneyPlanner";
import { AppHeader } from "./AppHeader";
import { BeforeAfterDiffCard } from "./BeforeAfterDiffCard";
import { LearningStepsSection } from "./LearningStepsSection";
import { LifeUpdatePanel } from "./LifeUpdatePanel";
import { StudentProfileCard } from "./StudentProfileCard";
import { UndoToast } from "./UndoToast";

export function JourneyPlanner() {
  const {
    student,
    steps,
    weeklyStudyHours,
    draftWeeklyHours,
    status,
    activeDiff,
    hasUpdated,
    mode,
    selectedPresetId,
    presetError,
    customNote,
    customNoteError,
    canUndo,
    canReset,
    toast,
    setMode,
    selectPreset,
    setCustomNote,
    setDraftWeeklyHours,
    applyLifeUpdate,
    togglePin,
    skipStep,
    recoverStep,
    replaceSkipped,
    recoverAllSkipped,
    undoLastChange,
    resetToStartingPlan,
    dismissToast,
  } = useJourneyPlanner();

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900">
      <AppHeader
        hasUpdated={hasUpdated}
        status={status}
        canUndo={canUndo}
        canReset={canReset}
        onUndo={undoLastChange}
        onReset={resetToStartingPlan}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-20 sm:px-6 lg:py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left column: Student profile + Life Update controls */}
          <div className="space-y-5 lg:col-span-5">
            <StudentProfileCard
              student={student}
              currentWeeklyHours={weeklyStudyHours}
            />
            <LifeUpdatePanel
              mode={mode}
              selectedPresetId={selectedPresetId}
              presetError={presetError}
              customNote={customNote}
              customNoteError={customNoteError}
              draftWeeklyHours={draftWeeklyHours}
              baselineWeeklyHours={student.baselineWeeklyHours}
              status={status}
              onModeChange={setMode}
              onSelectPreset={selectPreset}
              onCustomNoteChange={setCustomNote}
              onWeeklyHoursChange={setDraftWeeklyHours}
              onSubmitUpdate={applyLifeUpdate}
            />
          </div>

          {/* Right column: Diff summary + 3-step Learning Route */}
          <div className="space-y-5 lg:col-span-7">
            {activeDiff && status === "idle" && (
              <BeforeAfterDiffCard diff={activeDiff} />
            )}

            <LearningStepsSection
              steps={steps}
              weeklyStudyHours={weeklyStudyHours}
              status={status}
              activeDiff={activeDiff}
              canUndo={canUndo}
              onTogglePin={togglePin}
              onSkip={skipStep}
              onRecover={recoverStep}
              onReplaceSkipped={replaceSkipped}
              onRecoverAllSkipped={recoverAllSkipped}
              onUndo={undoLastChange}
            />
          </div>
        </div>
      </main>

      <UndoToast
        toast={toast}
        onUndo={undoLastChange}
        onReplaceSkipped={replaceSkipped}
        onDismiss={dismissToast}
      />
    </div>
  );
}
