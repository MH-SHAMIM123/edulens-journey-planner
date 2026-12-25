import {
  MAX_WEEKLY_HOURS,
  MIN_WEEKLY_HOURS,
} from "@/data/mockStudentJourney";

interface WeeklyHoursSelectorProps {
  value: number;
  baselineHours: number;
  onChange: (hours: number) => void;
  disabled?: boolean;
}

const QUICK_HOUR_PRESETS = [4, 8, 15, 20, 25] as const;

function getIntensityMeta(hours: number): {
  label: string;
  classes: string;
} {
  if (hours <= 8) {
    return {
      label: "Light pace",
      classes: "bg-amber-50 text-amber-800 border-amber-200",
    };
  }
  if (hours <= 16) {
    return {
      label: "Steady pace",
      classes: "bg-slate-100 text-slate-700 border-slate-200",
    };
  }
  return {
    label: "Intensive sprint",
    classes: "bg-blue-50 text-blue-700 border-blue-200",
  };
}

export function WeeklyHoursSelector({
  value,
  baselineHours,
  onChange,
  disabled = false,
}: WeeklyHoursSelectorProps) {
  const intensity = getIntensityMeta(value);
  const deltaText =
    value === baselineHours
      ? `Matches ${baselineHours}h/wk baseline`
      : `${baselineHours}h → ${value}h/week`;

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor="weekly-hours-slider"
          className="text-xs font-semibold text-slate-800"
        >
          Weekly Study Capacity
        </label>
        <div className="flex items-center gap-2">
          <span
            className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${intensity.classes}`}
          >
            {intensity.label}
          </span>
          <span className="text-sm font-semibold tabular-nums text-blue-600">
            {value} hrs/wk
          </span>
        </div>
      </div>

      <div className="mt-3">
        <input
          id="weekly-hours-slider"
          type="range"
          min={MIN_WEEKLY_HOURS}
          max={MAX_WEEKLY_HOURS}
          step={1}
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(Number(event.target.value))}
          aria-valuetext={`${value} hours per week`}
          className="edulens-slider h-2 w-full cursor-pointer rounded-lg bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
        />
        <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
          <span>{MIN_WEEKLY_HOURS}h min</span>
          <span className="font-medium text-slate-600">{deltaText}</span>
          <span>{MAX_WEEKLY_HOURS}h max</span>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] text-slate-500">Quick pick:</span>
        {QUICK_HOUR_PRESETS.map((hours) => {
          const isSelected = value === hours;
          return (
            <button
              key={hours}
              type="button"
              disabled={disabled}
              onClick={() => onChange(hours)}
              aria-pressed={isSelected}
              className={`rounded-md border px-2 py-0.5 text-xs font-medium tabular-nums transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50 ${
                isSelected
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-[#E2E8F0] bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {hours}h
            </button>
          );
        })}
      </div>
    </div>
  );
}
