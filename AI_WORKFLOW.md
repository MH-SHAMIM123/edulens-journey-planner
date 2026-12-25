Why did I use AI?

I had very little time (it was a 3–4 hour challenge), so I used Antigravity (AI agent) and Gemini to move the work forward quickly and clearly. In particular, I used them to write the Next.js + TypeScript types (learningPlan.ts), arrange the clean UI components, create realistic dummy data in mockStudentJourney.ts, and run tsc / lint / build checks.

I did not build the whole app at once, If I asked for all the code at the start, it would become messy in one file. So I decided to do it step by step: first folder structure + TypeScript types, then data + logic, then UI, and finally testing + bug fixes.

I kept separate Git commits, This keeps the work history clear and makes it easy to go back if something goes wrong.

I kept the UI clean, I will try to make simple and clean dashboard. I use simple colors like Google Maps.

I tested it myself in the browser: I did not stop at the AI's "build passed" message. I checked every button, preset, pin, skip, empty input, and mobile view myself.


How did I use AI to think through the problem?

Prompt 1(Architecture & Types): I used this first to keep the data model clean before building UI.


This Is the Command I use in Agent First:

We are building a single-page Next.js (App Router), TypeScript, and Tailwind CSS app for EduLens ("Google Maps for student journeys").

Goal: Show a fictional student profile with 3 suggested learning steps. The user can trigger a "Life Update" using 3 preset scenario buttons OR a custom text input + a weekly study hours selector. When updated, the plan must clearly show a Before vs After diff (New, Replaced, Kept, Pinned badges + a 1-line reason explaining why each step changed), a short loading state, and allow pinning/keeping or skipping steps (with Undo).

Before writing UI code, please:
1. Propose a clean folder and small-component structure under src/ (no giant single file).
2. Create ONLY src/types/learningPlan.ts with strict TypeScript types (no `any`).
3. Do NOT build login, database, backend API, or extra pages.


Prompt 2: In This command I try to src/data/mockStudentJourney.ts and src/lib/planRecalculator.ts to take  pure TypeScript, Because to lock the pin step and less time to calculate correctly. Use this commnad if logic are separated in future API USE and read code Easy.
This Is the Second Commnad use in Antigravity:
Good plan and clean types. One small design decision before we proceed:
To keep the UI calm and avoid repeating the same diff text twice, let's make `BeforeAfterDiffCard` a compact summary banner (e.g., "2 replaced, 1 pinned · 15h → 8h/week") with a clean toggle to view Previous vs Updated steps side-by-side, while each `LearningStepCard` shows the status badge and the 1-line "Why this changed" reason directly.

Now please implement ONLY the data and logic layer (no UI components yet):
1. Create `src/data/mockStudentJourney.ts` with:
   - One realistic fictional student profile (e.g., CS undergrad aiming for Frontend/Product Engineering, skills, interests, career goal, baseline 15 hrs/week).
   - 3 initial suggested learning steps.
   - 3 preset Life Update scenarios:
     a) Low Time (e.g., "Only 8 hrs/week due to exams & part-time work")
     b) New Interest (e.g., "Suddenly excited about Robotics & Hardware")
     c) Urgent Goal (e.g., "Targeting a Frontend Internship in 6 weeks")
   - Realistic candidate steps so custom notes also match helpful keywords (time/busy/job/exam, robotics/hardware/arduino, ai/ml/data, backend/api/database, design/ui/ux, internship/interview/portfolio) with a sensible fallback plan when no keyword matches.
   - Weekly hours options (e.g., 4 to 30 hrs/week).

2. Create `src/lib/planRecalculator.ts` with pure TypeScript functions (zero React imports, zero `any`):
   - Always allows combining weekly study hours with either a preset OR a custom note.
   - Respects PINNED steps (pinned steps are NEVER replaced; mark them `pinned` with a clear 1-line reason).
   - Handles edge cases: all 3 steps pinned, very low weekly hours (4–6 hrs/week), and empty/whitespace custom note guard.
   - Generates `StepDiffItem[]` with clear 1-line `changeReason` and accurate `PlanDiffSummary`.
   - Also export a small helper to safely replace or recover a skipped step if needed.

When done, run `npx tsc --noEmit` to verify zero TypeScript errors and summarize what you created.




Prompt 3 (After testing in browser I fix some Issues): In this promt i try to resolve preset-slider sync, Pinned badge, and skipped step numbering issues।
(Use This command because after test in Browser I get some issues then I will resolve it )



This is the Command I Use for fixed some Issues After test in Browser

Great job — the UI looks super clean! After testing it live in the browser, I noticed 3 small UX polish fixes to make:

1. Preset/Slider sync: When the user clicks a preset scenario button that suggests weekly hours (e.g., "Low Time (8 hrs/wk)"), immediately sync the Weekly Study Capacity slider to that preset's recommended hours so the UI reflects it live before clicking "Update My Plan".
2. Pinned badge sync: When a step is pinned by the user, ensure its `LearningStepCard` shows a clear blue `Pinned` badge (or an additional compact Pinned indicator alongside the previous status) so the top-right badge matches the blue card border and `"Pinned by you..."` reason.
3. Skipped step numbering: When a step is skipped, re-number visible active steps sequentially (1, 2...) so the route timeline never awkwardly starts at `2`.
4. Also clear any stale custom-note validation error when the user switches back to Preset mode or resets the plan.
5. Check desktop layout balance & 375px mobile width (no horizontal overflow).

Run `npx tsc --noEmit`, `npm run lint`, and `npm run build` after these fixes.




How will I go forward from here?


If I join EduLens next week and connect this page to a real backend and thousands of students, I think these things 

Data will be lost, Plans, pins, skips, and undo are only in React memory. Refresh or close the browser, and everything is gone.

Keyword matching will fail, planRecalculator.ts only checks a few fixed words. Real students will write mixed and complex messages. My mock logic will not give good suggestions.

A real AI API will be slow and can fail, because Now I use a fake  timer. A real API may take time, hit rate limits, or go down.

All mock data is in one file. A big step catalog and history for thousands of students cannot stay in mockStudentJourney.ts on the frontend.

My first 2–3 improvements would be:

Add backend, database, and history. Save profiles, pinned steps, and old route updates in a database. Then the plan survives refresh, and real undo/history works.

Use a real AI API. Move planRecalculator.ts logic to a backend API. If it fails, show a rule-based fallback plan. Cache similar requests. Show clear progress while waiting.

Track user feedback and add small automated tests. In future updates do not break pin/skip logic.



