import { Clock, GraduationCap, MapPin, Target } from "lucide-react";
import type { StudentProfile } from "@/types/learningPlan";

interface StudentProfileCardProps {
  student: StudentProfile;
  currentWeeklyHours: number;
}

export function StudentProfileCard({
  student,
  currentWeeklyHours,
}: StudentProfileCardProps) {
  return (
    <section
      aria-labelledby="student-profile-heading"
      className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs"
    >
      <div className="flex items-start gap-3.5">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700 ring-1 ring-blue-200"
          aria-hidden="true"
        >
          {student.avatarInitials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="student-profile-heading"
              className="text-base font-semibold text-slate-900"
            >
              {student.name}
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
              <Clock className="h-3 w-3 text-slate-500" aria-hidden="true" />
              {currentWeeklyHours} hrs/wk
            </span>
          </div>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1">
              <GraduationCap className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {student.program} · {student.yearLabel}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <MapPin className="h-3 w-3 text-slate-400" aria-hidden="true" />
              {student.locationLabel}
            </span>
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-3">
        <div className="flex items-start gap-2">
          <Target className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
              Destination Goal
            </p>
            <p className="text-sm font-medium text-slate-900">
              {student.targetGoal}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">
              {student.currentMilestone} · Baseline {student.baselineWeeklyHours} hrs/wk
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        <div>
          <p className="text-xs font-medium text-slate-500">Current Skills</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {student.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-[#E2E8F0] bg-white px-2 py-0.5 text-xs font-medium text-slate-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-slate-500">Interests</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {student.interests.map((interest) => (
              <span
                key={interest}
                className="rounded-md bg-blue-50/70 px-2 py-0.5 text-xs font-medium text-blue-700"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
