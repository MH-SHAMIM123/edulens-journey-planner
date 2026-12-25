import { Check, Pin, RefreshCw, Sparkles } from "lucide-react";
import type { StepDiffStatus } from "@/types/learningPlan";

interface DiffBadgeProps {
  status: StepDiffStatus;
}

const BADGE_CONFIG: Record<
  StepDiffStatus,
  {
    label: string;
    classes: string;
    Icon: typeof Sparkles;
  }
> = {
  new: {
    label: "New",
    classes: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Icon: Sparkles,
  },
  replaced: {
    label: "Replaced",
    classes: "bg-amber-50 text-amber-800 border-amber-200",
    Icon: RefreshCw,
  },
  kept: {
    label: "Kept",
    classes: "bg-slate-100 text-slate-700 border-slate-200",
    Icon: Check,
  },
  pinned: {
    label: "Pinned",
    classes: "bg-blue-50 text-blue-700 border-blue-200",
    Icon: Pin,
  },
};

export function DiffBadge({ status }: DiffBadgeProps) {
  const { label, classes, Icon } = BADGE_CONFIG[status];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${classes}`}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
