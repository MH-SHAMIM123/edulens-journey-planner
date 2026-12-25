"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  INITIAL_LEARNING_STEPS,
  INITIAL_STUDENT_PROFILE,
  LIFE_UPDATE_PRESETS,
} from "@/data/mockStudentJourney";
import {
  clampWeeklyHours,
  isCustomPromptEmpty,
  recalculateLearningPlan,
  recoverSkippedStep,
  replaceSkippedStep,
  skipLearningStep,
  togglePinStep,
} from "@/lib/planRecalculator";
import type {
  LearningStep,
  LifeUpdateInput,
  LifeUpdatePresetId,
  PlanDiffSummary,
  PlannerStatus,
  StudentProfile,
  UndoSnapshot,
} from "@/types/learningPlan";

export type LifeUpdateMode = "preset" | "custom";

export interface PlannerToast {
  id: string;
  message: string;
  skippedStepId: string | null;
}

export interface UseJourneyPlannerReturn {
  student: StudentProfile;
  steps: readonly LearningStep[];
  weeklyStudyHours: number;
  draftWeeklyHours: number;
  status: PlannerStatus;
  activeDiff: PlanDiffSummary | null;
  hasUpdated: boolean;
  mode: LifeUpdateMode;
  selectedPresetId: LifeUpdatePresetId | null;
  presetError: string | null;
  customNote: string;
  customNoteError: string | null;
  canUndo: boolean;
  canReset: boolean;
  toast: PlannerToast | null;
  setMode: (nextMode: LifeUpdateMode) => void;
  selectPreset: (presetId: LifeUpdatePresetId) => void;
  setCustomNote: (text: string) => void;
  setDraftWeeklyHours: (hours: number) => void;
  applyLifeUpdate: () => void;
  togglePin: (stepId: string) => void;
  skipStep: (stepId: string) => void;
  recoverStep: (stepId: string) => void;
  replaceSkipped: (stepId: string) => void;
  recoverAllSkipped: () => void;
  undoLastChange: () => void;
  resetToStartingPlan: () => void;
  dismissToast: () => void;
}

const RECALCULATION_DELAY_MS = 650;
const MAX_CUSTOM_NOTE_LENGTH = 280;

export function useJourneyPlanner(): UseJourneyPlannerReturn {
  const [steps, setSteps] = useState<readonly LearningStep[]>(INITIAL_LEARNING_STEPS);
  const [weeklyStudyHours, setWeeklyStudyHours] = useState<number>(
    INITIAL_STUDENT_PROFILE.baselineWeeklyHours
  );
  const [draftWeeklyHours, setDraftWeeklyHoursState] = useState<number>(
    INITIAL_STUDENT_PROFILE.baselineWeeklyHours
  );
  const [status, setStatus] = useState<PlannerStatus>("idle");
  const [activeDiff, setActiveDiff] = useState<PlanDiffSummary | null>(null);
  const [undoStack, setUndoStack] = useState<readonly UndoSnapshot[]>([]);

  const [mode, setModeState] = useState<LifeUpdateMode>("preset");
  const [selectedPresetId, setSelectedPresetId] =
    useState<LifeUpdatePresetId | null>(null);
  const [presetError, setPresetError] = useState<string | null>(null);
  const [customNote, setCustomNoteState] = useState<string>("");
  const [customNoteError, setCustomNoteError] = useState<string | null>(null);
  const [toast, setToast] = useState<PlannerToast | null>(null);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const updateCounterRef = useRef<number>(0);

  const clearPendingTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearPendingTimer();
    };
  }, [clearPendingTimer]);

  const pushUndoSnapshot = useCallback(
    (
      actionDescription: string,
      prevSteps: readonly LearningStep[],
      prevHours: number,
      prevDiff: PlanDiffSummary | null
    ) => {
      const snapshot: UndoSnapshot = {
        id: `undo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        actionDescription,
        previousSteps: prevSteps,
        previousWeeklyHours: prevHours,
        previousDiff: prevDiff,
      };
      setUndoStack((prev) => [...prev.slice(-14), snapshot]);
    },
    []
  );

  const setMode = useCallback(
    (nextMode: LifeUpdateMode) => {
      setModeState(nextMode);
      setCustomNoteError(null);
      setPresetError(null);

      if (nextMode === "preset" && selectedPresetId !== null) {
        const matchedPreset = LIFE_UPDATE_PRESETS.find(
          (p) => p.id === selectedPresetId
        );
        if (matchedPreset) {
          setDraftWeeklyHoursState(
            clampWeeklyHours(matchedPreset.suggestedWeeklyHours)
          );
        }
      }
    },
    [selectedPresetId]
  );

  const selectPreset = useCallback((presetId: LifeUpdatePresetId) => {
    setModeState("preset");
    setSelectedPresetId(presetId);
    setCustomNoteError(null);
    setPresetError(null);

    const matchedPreset = LIFE_UPDATE_PRESETS.find((p) => p.id === presetId);
    if (matchedPreset) {
      setDraftWeeklyHoursState(clampWeeklyHours(matchedPreset.suggestedWeeklyHours));
    }
  }, []);

  const setCustomNote = useCallback((text: string) => {
    const bounded = text.slice(0, MAX_CUSTOM_NOTE_LENGTH);
    setCustomNoteState(bounded);
    if (!isCustomPromptEmpty(bounded)) {
      setCustomNoteError(null);
    }
  }, []);

  const setDraftWeeklyHours = useCallback((hours: number) => {
    setDraftWeeklyHoursState(clampWeeklyHours(hours));
  }, []);

  const applyLifeUpdate = useCallback(() => {
    if (status === "updating") {
      return;
    }

    if (mode === "preset" && selectedPresetId === null) {
      setPresetError(
        "Select one of the 3 preset scenarios above or switch to Custom Note."
      );
      return;
    }

    if (mode === "custom" && isCustomPromptEmpty(customNote)) {
      setCustomNoteError(
        "Enter a brief life update note (e.g., exams, part-time work, or a new interest) or switch to a preset."
      );
      return;
    }

    setCustomNoteError(null);
    setPresetError(null);
    clearPendingTimer();

    const activePresetId = selectedPresetId;
    const preset =
      activePresetId !== null
        ? LIFE_UPDATE_PRESETS.find((p) => p.id === activePresetId)
        : undefined;
    const input: LifeUpdateInput =
      mode === "preset" && activePresetId !== null
        ? {
            source: "preset",
            presetId: activePresetId,
            promptText: preset?.defaultPrompt ?? "",
            weeklyStudyHours: draftWeeklyHours,
          }
        : {
            source: "custom",
            promptText: customNote,
            weeklyStudyHours: draftWeeklyHours,
          };

    const snapshotSteps = steps;
    const snapshotHours = weeklyStudyHours;
    const snapshotDiff = activeDiff;
    const nextCounter = updateCounterRef.current + 1;
    updateCounterRef.current = nextCounter;

    setStatus("updating");

    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      const result = recalculateLearningPlan(
        snapshotSteps,
        snapshotHours,
        input,
        nextCounter
      );

      pushUndoSnapshot(
        mode === "preset"
          ? `Life update: ${preset?.label ?? "Preset"}`
          : "Custom life update",
        snapshotSteps,
        snapshotHours,
        snapshotDiff
      );

      setSteps(result.nextSteps);
      setWeeklyStudyHours(result.diffSummary.nextWeeklyHours);
      setActiveDiff(result.diffSummary);
      setStatus("idle");
      setToast(null);
    }, RECALCULATION_DELAY_MS);
  }, [
    activeDiff,
    clearPendingTimer,
    customNote,
    draftWeeklyHours,
    mode,
    pushUndoSnapshot,
    selectedPresetId,
    status,
    steps,
    weeklyStudyHours,
  ]);

  const togglePin = useCallback(
    (stepId: string) => {
      if (status === "updating") {
        return;
      }
      setSteps((prev) => togglePinStep(prev, stepId));
    },
    [status]
  );

  const skipStep = useCallback(
    (stepId: string) => {
      if (status === "updating") {
        return;
      }
      const target = steps.find((s) => s.id === stepId);
      if (!target || target.isSkipped) {
        return;
      }

      pushUndoSnapshot(
        `Skipped "${target.title}"`,
        steps,
        weeklyStudyHours,
        activeDiff
      );
      setSteps((prev) => skipLearningStep(prev, stepId));
      setToast({
        id: `toast-${Date.now()}`,
        message: `Skipped "${target.title}"`,
        skippedStepId: stepId,
      });
    },
    [activeDiff, pushUndoSnapshot, status, steps, weeklyStudyHours]
  );

  const recoverStep = useCallback(
    (stepId: string) => {
      if (status === "updating") {
        return;
      }
      const target = steps.find((s) => s.id === stepId);
      if (!target || !target.isSkipped) {
        return;
      }

      pushUndoSnapshot(
        `Restored "${target.title}"`,
        steps,
        weeklyStudyHours,
        activeDiff
      );
      setSteps((prev) => recoverSkippedStep(prev, stepId));
      setToast({
        id: `toast-${Date.now()}`,
        message: `Restored "${target.title}" to your route`,
        skippedStepId: null,
      });
    },
    [activeDiff, pushUndoSnapshot, status, steps, weeklyStudyHours]
  );

  const replaceSkipped = useCallback(
    (stepId: string) => {
      if (status === "updating") {
        return;
      }
      const hint =
        mode === "custom"
          ? customNote
          : LIFE_UPDATE_PRESETS.find((p) => p.id === selectedPresetId)
              ?.defaultPrompt ?? "";

      const result = replaceSkippedStep(steps, stepId, weeklyStudyHours, hint);
      if (!result.replacedStep) {
        return;
      }

      pushUndoSnapshot(
        `Replaced skipped step with "${result.replacedStep.title}"`,
        steps,
        weeklyStudyHours,
        activeDiff
      );
      setSteps(result.nextSteps);
      setToast({
        id: `toast-${Date.now()}`,
        message: `Added suggestion: "${result.replacedStep.title}"`,
        skippedStepId: null,
      });
    },
    [
      activeDiff,
      customNote,
      mode,
      pushUndoSnapshot,
      selectedPresetId,
      status,
      steps,
      weeklyStudyHours,
    ]
  );

  const recoverAllSkipped = useCallback(() => {
    if (status === "updating") {
      return;
    }
    const hasSkipped = steps.some((s) => s.isSkipped);
    if (!hasSkipped) {
      return;
    }

    pushUndoSnapshot(
      "Restored skipped steps",
      steps,
      weeklyStudyHours,
      activeDiff
    );
    setSteps((prev) =>
      prev.map((step) => (step.isSkipped ? { ...step, isSkipped: false } : step))
    );
    setToast({
      id: `toast-${Date.now()}`,
      message: "Restored all skipped steps to your route",
      skippedStepId: null,
    });
  }, [activeDiff, pushUndoSnapshot, status, steps, weeklyStudyHours]);

  const undoLastChange = useCallback(() => {
    if (status === "updating" || undoStack.length === 0) {
      return;
    }
    const latest = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));
    setSteps(latest.previousSteps);
    setWeeklyStudyHours(latest.previousWeeklyHours);
    setDraftWeeklyHoursState(latest.previousWeeklyHours);
    setActiveDiff(latest.previousDiff);
    setCustomNoteError(null);
    setPresetError(null);
    setToast(null);
  }, [status, undoStack]);

  const resetToStartingPlan = useCallback(() => {
    clearPendingTimer();
    setStatus("idle");
    setSteps(INITIAL_LEARNING_STEPS);
    setWeeklyStudyHours(INITIAL_STUDENT_PROFILE.baselineWeeklyHours);
    setDraftWeeklyHoursState(INITIAL_STUDENT_PROFILE.baselineWeeklyHours);
    setActiveDiff(null);
    setUndoStack([]);
    setModeState("preset");
    setSelectedPresetId(null);
    setPresetError(null);
    setCustomNoteState("");
    setCustomNoteError(null);
    setToast(null);
  }, [clearPendingTimer]);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const hasPinnedOrSkipped = steps.some((s) => s.isPinned || s.isSkipped);
  const canReset =
    activeDiff !== null ||
    undoStack.length > 0 ||
    hasPinnedOrSkipped ||
    selectedPresetId !== null ||
    customNote.trim().length > 0 ||
    draftWeeklyHours !== INITIAL_STUDENT_PROFILE.baselineWeeklyHours;

  return {
    student: INITIAL_STUDENT_PROFILE,
    steps,
    weeklyStudyHours,
    draftWeeklyHours,
    status,
    activeDiff,
    hasUpdated: activeDiff !== null,
    mode,
    selectedPresetId,
    presetError,
    customNote,
    customNoteError,
    canUndo: undoStack.length > 0,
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
  };
}
