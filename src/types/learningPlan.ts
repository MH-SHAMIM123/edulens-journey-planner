/**
 * Core domain types for the EduLens single-page student journey planner.
 * Strictly typed with no `any` usage.
 */

export type StepCategory =
  | "Coursework"
  | "Project"
  | "Career Prep"
  | "Skill Building"
  | "Wellbeing";

export type StepDiffStatus = "new" | "replaced" | "kept" | "pinned";

export type LifeUpdatePresetId =
  | "low-time"
  | "new-interest"
  | "urgent-goal";

export type ScenarioTopicKey =
  | "low-time"
  | "robotics"
  | "ai-ml"
  | "backend"
  | "design"
  | "internship"
  | "balanced";

export type PlannerStatus = "idle" | "updating";

export type WeeklyHoursIntensity = "light" | "steady" | "intensive";

export interface WeeklyHoursOption {
  hours: number;
  label: string;
  intensity: WeeklyHoursIntensity;
  description: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  avatarInitials: string;
  program: string;
  yearLabel: string;
  locationLabel: string;
  targetGoal: string;
  currentMilestone: string;
  baselineWeeklyHours: number;
  skills: readonly string[];
  interests: readonly string[];
}

export interface CandidateStepTemplate {
  id: string;
  slotIndex: 1 | 2 | 3;
  title: string;
  category: StepCategory;
  defaultHoursPerWeek: number;
  durationWeeks: number;
  milestoneSummary: string;
  reasonTag: string;
  preferredStatus: "new" | "replaced" | "kept";
  changeReason: string;
  lowTimeChangeReason: string;
}

export interface ScenarioTrackDefinition {
  topic: ScenarioTopicKey;
  headlineTemplate: string;
  keywords: readonly string[];
  steps: readonly [
    CandidateStepTemplate,
    CandidateStepTemplate,
    CandidateStepTemplate,
  ];
}

export interface LearningStep {
  id: string;
  slotIndex: 1 | 2 | 3;
  title: string;
  category: StepCategory;
  estimatedHoursPerWeek: number;
  durationWeeks: number;
  milestoneSummary: string;
  reasonTag: string;
  isPinned: boolean;
  isSkipped: boolean;
}

export interface LifeUpdateScenarioPreset {
  id: LifeUpdatePresetId;
  label: string;
  badgeText: string;
  shortDescription: string;
  defaultPrompt: string;
  suggestedWeeklyHours: number;
}

export type LifeUpdateInput =
  | {
      source: "preset";
      presetId: LifeUpdatePresetId;
      promptText: string;
      weeklyStudyHours: number;
    }
  | {
      source: "custom";
      promptText: string;
      weeklyStudyHours: number;
    };

export interface StepDiffItem {
  slotIndex: 1 | 2 | 3;
  status: StepDiffStatus;
  changeReason: string;
  beforeStep: LearningStep | null;
  afterStep: LearningStep;
}

export interface PlanDiffSummary {
  updateId: string;
  trigger: LifeUpdateInput;
  previousWeeklyHours: number;
  nextWeeklyHours: number;
  routeHeadline: string;
  updatedAtIso: string;
  items: readonly StepDiffItem[];
}

export interface UndoSnapshot {
  id: string;
  actionDescription: string;
  previousSteps: readonly LearningStep[];
  previousWeeklyHours: number;
  previousDiff: PlanDiffSummary | null;
}

export interface JourneyPlannerState {
  student: StudentProfile;
  steps: readonly LearningStep[];
  weeklyStudyHours: number;
  status: PlannerStatus;
  activeDiff: PlanDiffSummary | null;
  undoStack: readonly UndoSnapshot[];
}
