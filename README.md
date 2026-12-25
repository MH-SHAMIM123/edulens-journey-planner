# EduLens Journey Planner

EduLens Journey Planner is an interactive single-page web app—"Google Maps for student journeys"—that dynamically reroutes a student's 3-step learning plan when real-life priorities or weekly study hours change. Built with Next.js (App Router), TypeScript, and Tailwind CSS, it makes every schedule adjustment transparent with clear Before vs. After comparisons and 1-line explanations.

**Live Demo:** [https://edulens-journey-planner.vercel.app/](https://edulens-journey-planner.vercel.app/)

## Core Features

- **Starting Profile:** Displays a fictional CS student profile (`Maya Lin`) with target career goal, baseline `15 hrs/wk` capacity, skills, interests, and 3 initial learning steps.
- **Preset & Custom Life Updates:** Trigger recalculations using 3 preset scenarios (*Low Time*, *New Interest*, *Urgent Goal*) or a custom note with keyword matching and inline validation.
- **Weekly Hours Sync:** Interactive `4–30 hrs/wk` slider and quick-pick controls that sync live with preset recommendations and rebalance unpinned steps.
- **Clear Before & After Diff:** Compact route diff banner with an expandable *Previous vs. Updated* comparison, semantic badges (`New`, `Replaced`, `Kept`, `Pinned`), and a 1-line `"Why this changed"` reason on each step.
- **Pin, Skip, Undo & Reset Controls:** Lock important steps across updates with `Pin`, skip steps with instant `Undo` or suggested replacement, and reset cleanly to the starting route.
- **Loading State & Mobile Responsiveness:** Calm `~650ms` recalculation skeleton (`Recalculating your route...`) and a responsive layout verified from `375px` mobile screens to desktop.

## Run Locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure (`src/`)

```text
src/
├── app/            # Single-page App Router entry, Inter font layout, and Tailwind CSS globals
├── types/          # Strict TypeScript domain, diff, and undo types (learningPlan.ts)
├── data/           # Fictional student profile, initial 3-step plan, presets, and scenario tracks
├── lib/            # Pure deterministic recalculation & step-recovery logic (planRecalculator.ts)
├── hooks/          # Client planner state, loading timer, validation, and undo stack (useJourneyPlanner.ts)
└── components/     # Modular UI components (Profile, LifeUpdatePanel, WeeklyHoursSelector, Diff, StepCards, Toast)
```

## AI Workflow Notes

See `AI_WORKFLOW.md` for workflow reflections, prompting choices, and iteration notes from building this project.
