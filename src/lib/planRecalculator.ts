import {
  MAX_WEEKLY_HOURS,
  MIN_WEEKLY_HOURS,
  RECOVERY_STEP_POOL,
  SCENARIO_TRACKS,
} from "@/data/mockStudentJourney";
import type {
  CandidateStepTemplate,
  LearningStep,
  LifeUpdateInput,
  LifeUpdatePresetId,
  PlanDiffSummary,
  ScenarioTopicKey,
  StepDiffItem,
  StepDiffStatus,
} from "@/types/learningPlan";

export interface RecalculatePlanResult {
  nextSteps: readonly LearningStep[];
  diffSummary: PlanDiffSummary;
}

export interface ReplaceSkippedStepResult {
  nextSteps: readonly LearningStep[];
  replacedStep: LearningStep | null;
}

const PRESET_TO_TOPIC: Record<LifeUpdatePresetId, ScenarioTopicKey> = {
  "low-time": "low-time",
  "new-interest": "robotics",
  "urgent-goal": "internship",
};

const TOPIC_MATCH_ORDER: readonly ScenarioTopicKey[] = [
  "robotics",
  "ai-ml",
  "backend",
  "design",
  "internship",
  "low-time",
];

/**
 * Clamps weekly study hours into the supported 4–30 hrs/week range.
 */
export function clampWeeklyHours(hours: number): number {
  if (!Number.isFinite(hours)) {
    return MIN_WEEKLY_HOURS;
  }
  const rounded = Math.round(hours);
  return Math.min(MAX_WEEKLY_HOURS, Math.max(MIN_WEEKLY_HOURS, rounded));
}

/**
 * Normalizes a user-entered custom Life Update note.
 */
export function sanitizeCustomPrompt(promptText: string): string {
  return promptText.replace(/\s+/g, " ").trim();
}

/**
 * Checks whether a custom Life Update prompt is empty after trimming whitespace.
 */
export function isCustomPromptEmpty(promptText: string): boolean {
  return sanitizeCustomPrompt(promptText).length === 0;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesKeyword(normalizedPrompt: string, keyword: string): boolean {
  const pattern = new RegExp(`\\b${escapeRegExp(keyword.toLowerCase())}\\b`, "i");
  return pattern.test(normalizedPrompt);
}

/**
 * Resolves which scenario track best matches a custom prompt and weekly hour budget.
 */
export function detectScenarioTopic(
  promptText: string,
  weeklyStudyHours: number
): ScenarioTopicKey {
  const cleaned = sanitizeCustomPrompt(promptText).toLowerCase();

  if (cleaned.length > 0) {
    let bestTopic: ScenarioTopicKey | null = null;
    let bestScore = 0;

    for (const topic of TOPIC_MATCH_ORDER) {
      const keywords = SCENARIO_TRACKS[topic].keywords;
      let score = 0;
      for (const keyword of keywords) {
        if (matchesKeyword(cleaned, keyword)) {
          score += 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestTopic = topic;
      }
    }

    if (bestTopic !== null) {
      return bestTopic;
    }
  }

  if (weeklyStudyHours <= 8) {
    return "low-time";
  }

  return "balanced";
}

function buildStepFromTemplate(
  template: CandidateStepTemplate,
  updateCounter: number
): LearningStep {
  return {
    id: `${template.id}-v${updateCounter}`,
    slotIndex: template.slotIndex,
    title: template.title,
    category: template.category,
    estimatedHoursPerWeek: template.defaultHoursPerWeek,
    durationWeeks: template.durationWeeks,
    milestoneSummary: template.milestoneSummary,
    reasonTag: template.reasonTag,
    isPinned: false,
    isSkipped: false,
  };
}

/**
 * Allocates weekly hours across unpinned steps while leaving pinned steps untouched.
 * Guarantees at least 1 hr/week per unpinned step even under very tight budgets (4–6 hrs/wk).
 */
function allocateWeeklyHours(
  steps: readonly LearningStep[],
  targetWeeklyHours: number
): readonly LearningStep[] {
  const safeTarget = clampWeeklyHours(targetWeeklyHours);
  const pinnedHours = steps
    .filter((step) => step.isPinned)
    .reduce((sum, step) => sum + step.estimatedHoursPerWeek, 0);

  const unpinnedIndices: number[] = [];
  steps.forEach((step, index) => {
    if (!step.isPinned) {
      unpinnedIndices.push(index);
    }
  });

  if (unpinnedIndices.length === 0) {
    return steps;
  }

  const remainingBudget = Math.max(
    unpinnedIndices.length,
    safeTarget - pinnedHours
  );

  const weights = unpinnedIndices.map((index) =>
    Math.max(1, steps[index].estimatedHoursPerWeek)
  );
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);

  const allocated = weights.map((w) =>
    Math.max(1, Math.floor((remainingBudget * w) / totalWeight))
  );

  let currentAllocatedTotal = allocated.reduce((sum, h) => sum + h, 0);

  // Distribute any leftover hours starting from the highest-weight unpinned step
  while (currentAllocatedTotal < remainingBudget) {
    let adjusted = false;
    for (let i = 0; i < allocated.length; i += 1) {
      if (currentAllocatedTotal >= remainingBudget) {
        break;
      }
      allocated[i] += 1;
      currentAllocatedTotal += 1;
      adjusted = true;
    }
    if (!adjusted) {
      break;
    }
  }

  // Trim excess if rounding/minimum floors pushed above remainingBudget while keeping >= 1h
  while (currentAllocatedTotal > remainingBudget) {
    let trimmed = false;
    for (let i = allocated.length - 1; i >= 0; i -= 1) {
      if (currentAllocatedTotal <= remainingBudget) {
        break;
      }
      if (allocated[i] > 1) {
        allocated[i] -= 1;
        currentAllocatedTotal -= 1;
        trimmed = true;
      }
    }
    if (!trimmed) {
      break;
    }
  }

  const allocatedByStepIndex = new Map<number, number>();
  unpinnedIndices.forEach((stepIdx, pos) => {
    allocatedByStepIndex.set(stepIdx, allocated[pos]);
  });

  return steps.map((step, index) => {
    const newHours = allocatedByStepIndex.get(index);
    if (newHours === undefined || step.isPinned) {
      return step;
    }
    return {
      ...step,
      estimatedHoursPerWeek: newHours,
    };
  });
}

function buildPinnedReason(
  step: LearningStep,
  nextWeeklyHours: number,
  allPinned: boolean
): string {
  if (allPinned) {
    return `Pinned by you — kept locked (${step.estimatedHoursPerWeek}h/wk) while targeting ${nextWeeklyHours}h/wk.`;
  }
  return `Pinned by you — kept locked at ${step.estimatedHoursPerWeek}h/wk despite this life update.`;
}

function buildRouteHeadline(
  topicHeadline: string,
  items: readonly StepDiffItem[],
  previousWeeklyHours: number,
  nextWeeklyHours: number,
  isEmptyCustomNote: boolean
): string {
  const pinnedCount = items.filter((item) => item.status === "pinned").length;

  if (pinnedCount === items.length) {
    return `All ${items.length} steps are pinned — kept your route unchanged (${nextWeeklyHours}h/wk target).`;
  }

  if (isEmptyCustomNote) {
    return previousWeeklyHours === nextWeeklyHours
      ? `No note entered — kept your current 3-step plan at ${nextWeeklyHours}h/wk.`
      : `Rebalanced weekly pacing (${previousWeeklyHours}h → ${nextWeeklyHours}h/wk) across your existing steps.`;
  }

  if (nextWeeklyHours <= 6) {
    return `${topicHeadline} · Ultra-light ${nextWeeklyHours}h/wk micro-schedule`;
  }

  return `${topicHeadline} (${previousWeeklyHours}h → ${nextWeeklyHours}h/wk)`;
}

/**
 * Pure recalculation engine for EduLens Life Updates.
 * Combines weekly study hours with either a preset scenario or a custom note,
 * respects pinned steps, handles low-hour budgets and empty notes, and returns Before vs After diffs.
 */
export function recalculateLearningPlan(
  currentSteps: readonly LearningStep[],
  previousWeeklyHours: number,
  input: LifeUpdateInput,
  updateCounter = 1
): RecalculatePlanResult {
  const nextWeeklyHours = clampWeeklyHours(input.weeklyStudyHours);
  const safePrevHours = clampWeeklyHours(previousWeeklyHours);
  const isVeryLowHours = nextWeeklyHours <= 6;
  const isLowHours = nextWeeklyHours <= 8;

  const isEmptyCustomNote =
    input.source === "custom" && isCustomPromptEmpty(input.promptText);

  const topic: ScenarioTopicKey =
    input.source === "preset"
      ? PRESET_TO_TOPIC[input.presetId]
      : detectScenarioTopic(input.promptText, nextWeeklyHours);

  const track = SCENARIO_TRACKS[topic];
  const allPinned = currentSteps.every((step) => step.isPinned);

  // Build unscaled candidate steps and metadata first
  const draftSteps: LearningStep[] = [];
  const draftStatuses: StepDiffStatus[] = [];
  const draftReasons: string[] = [];

  for (let i = 0; i < currentSteps.length; i += 1) {
    const beforeStep = currentSteps[i];
    const template = track.steps[i] ?? track.steps[track.steps.length - 1];

    if (beforeStep.isPinned) {
      draftSteps.push(beforeStep);
      draftStatuses.push("pinned");
      draftReasons.push(buildPinnedReason(beforeStep, nextWeeklyHours, allPinned));
      continue;
    }

    if (isEmptyCustomNote) {
      const recoveredOrKept: LearningStep = {
        ...beforeStep,
        isSkipped: false,
      };
      draftSteps.push(recoveredOrKept);
      draftStatuses.push("kept");
      draftReasons.push(
        safePrevHours !== nextWeeklyHours
          ? `Kept existing step and re-paced workload for ${nextWeeklyHours}h/wk.`
          : "No update note provided — kept your current learning step active."
      );
      continue;
    }

    const alreadySameStep =
      !beforeStep.isSkipped && beforeStep.title === template.title;

    if (alreadySameStep || (template.preferredStatus === "kept" && !beforeStep.isSkipped)) {
      draftSteps.push({
        ...beforeStep,
        isSkipped: false,
      });
      draftStatuses.push("kept");
      draftReasons.push(
        isLowHours ? template.lowTimeChangeReason : template.changeReason
      );
      continue;
    }

    const nextStep = buildStepFromTemplate(template, updateCounter);
    // Use slotIndex from the original slot so ordering stays 1, 2, 3
    const slotAlignedStep: LearningStep = {
      ...nextStep,
      slotIndex: beforeStep.slotIndex,
    };

    const resolvedStatus: StepDiffStatus = beforeStep.isSkipped
      ? "new"
      : template.preferredStatus === "kept"
        ? "replaced"
        : template.preferredStatus;

    draftSteps.push(slotAlignedStep);
    draftStatuses.push(resolvedStatus);

    if (beforeStep.isSkipped) {
      draftReasons.push(
        `Added fresh step to fill your skipped slot (${isLowHours ? "scaled for lighter hours" : "aligned with your update"}).`
      );
    } else {
      draftReasons.push(
        isLowHours ? template.lowTimeChangeReason : template.changeReason
      );
    }
  }

  // Rebalance weekly hours across unpinned steps
  const nextSteps = allocateWeeklyHours(draftSteps, nextWeeklyHours);

  const items: StepDiffItem[] = nextSteps.map((afterStep, index) => {
    const beforeStep = currentSteps[index] ?? null;
    let reason = draftReasons[index];

    if (isVeryLowHours && draftStatuses[index] !== "pinned") {
      const pinnedTotal = nextSteps
        .filter((s) => s.isPinned)
        .reduce((sum, s) => sum + s.estimatedHoursPerWeek, 0);

      if (pinnedTotal >= nextWeeklyHours) {
        reason = `Compressed to ${afterStep.estimatedHoursPerWeek}h/wk micro-block because pinned steps already use ${pinnedTotal}h of your ${nextWeeklyHours}h budget.`;
      }
    }

    return {
      slotIndex: afterStep.slotIndex,
      status: draftStatuses[index],
      changeReason: reason,
      beforeStep,
      afterStep,
    };
  });

  const normalizedInput: LifeUpdateInput =
    input.source === "custom"
      ? {
          source: "custom",
          promptText: sanitizeCustomPrompt(input.promptText),
          weeklyStudyHours: nextWeeklyHours,
        }
      : {
          source: "preset",
          presetId: input.presetId,
          promptText: sanitizeCustomPrompt(input.promptText),
          weeklyStudyHours: nextWeeklyHours,
        };

  const diffSummary: PlanDiffSummary = {
    updateId: `update-${updateCounter}`,
    trigger: normalizedInput,
    previousWeeklyHours: safePrevHours,
    nextWeeklyHours,
    routeHeadline: buildRouteHeadline(
      track.headlineTemplate,
      items,
      safePrevHours,
      nextWeeklyHours,
      isEmptyCustomNote
    ),
    updatedAtIso: new Date().toISOString(),
    items,
  };

  return {
    nextSteps,
    diffSummary,
  };
}

/**
 * Toggles the pinned/kept lock on a learning step. Skipped steps cannot be pinned.
 */
export function togglePinStep(
  steps: readonly LearningStep[],
  stepId: string
): readonly LearningStep[] {
  return steps.map((step) => {
    if (step.id !== stepId || step.isSkipped) {
      return step;
    }
    return {
      ...step,
      isPinned: !step.isPinned,
    };
  });
}

/**
 * Marks a step as skipped and releases any pin on it so it can be recovered or replaced.
 */
export function skipLearningStep(
  steps: readonly LearningStep[],
  stepId: string
): readonly LearningStep[] {
  return steps.map((step) => {
    if (step.id !== stepId) {
      return step;
    }
    return {
      ...step,
      isSkipped: true,
      isPinned: false,
    };
  });
}

/**
 * Safely recovers a previously skipped step back to active status.
 */
export function recoverSkippedStep(
  steps: readonly LearningStep[],
  stepId: string
): readonly LearningStep[] {
  return steps.map((step) => {
    if (step.id !== stepId || !step.isSkipped) {
      return step;
    }
    return {
      ...step,
      isSkipped: false,
    };
  });
}

/**
 * Safely replaces a skipped step with a fresh, non-duplicate candidate step scaled to the current hours budget.
 */
export function replaceSkippedStep(
  steps: readonly LearningStep[],
  stepId: string,
  weeklyStudyHours: number,
  topicHint = ""
): ReplaceSkippedStepResult {
  const targetIndex = steps.findIndex((step) => step.id === stepId);
  if (targetIndex === -1 || !steps[targetIndex].isSkipped) {
    return { nextSteps: steps, replacedStep: null };
  }

  const targetStep = steps[targetIndex];
  const existingTitles = new Set(steps.map((s) => s.title));
  const preferredTopic = detectScenarioTopic(topicHint, weeklyStudyHours);

  const preferredCandidates = SCENARIO_TRACKS[preferredTopic].steps;
  const candidate =
    preferredCandidates.find((c) => !existingTitles.has(c.title)) ??
    RECOVERY_STEP_POOL.find((c) => !existingTitles.has(c.title)) ??
    RECOVERY_STEP_POOL[0];

  const otherStepsHours = steps
    .filter((step) => step.id !== stepId)
    .reduce((sum, step) => sum + step.estimatedHoursPerWeek, 0);
  const safeTargetHours = clampWeeklyHours(weeklyStudyHours);
  const fitHours = Math.max(1, safeTargetHours - otherStepsHours);

  const replacementDraft: LearningStep = {
    id: `${candidate.id}-recover-${Date.now()}`,
    slotIndex: targetStep.slotIndex,
    title: candidate.title,
    category: candidate.category,
    estimatedHoursPerWeek: fitHours,
    durationWeeks: candidate.durationWeeks,
    milestoneSummary: candidate.milestoneSummary,
    reasonTag: candidate.reasonTag,
    isPinned: false,
    isSkipped: false,
  };

  const nextSteps = steps.map((step, idx) =>
    idx === targetIndex ? replacementDraft : step
  );

  return {
    nextSteps,
    replacedStep: replacementDraft,
  };
}
