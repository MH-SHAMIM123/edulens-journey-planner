import type {
  CandidateStepTemplate,
  LearningStep,
  LifeUpdateScenarioPreset,
  ScenarioTopicKey,
  ScenarioTrackDefinition,
  StudentProfile,
  WeeklyHoursOption,
} from "@/types/learningPlan";

export const MIN_WEEKLY_HOURS = 4;
export const MAX_WEEKLY_HOURS = 30;

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  id: "student-maya-lin",
  name: "Maya Lin",
  avatarInitials: "ML",
  program: "B.S. Computer Science",
  yearLabel: "Junior · Year 3",
  locationLabel: "Austin, TX",
  targetGoal: "Frontend & Product Engineering Intern",
  currentMilestone: "Shipping 2 polished interactive web case studies",
  baselineWeeklyHours: 15,
  skills: [
    "TypeScript",
    "React",
    "Tailwind CSS",
    "HTML & CSS",
    "Git & GitHub",
  ],
  interests: [
    "Design Engineering",
    "Interactive Web Apps",
    "Developer Tools",
    "Web Accessibility",
  ],
};

export const INITIAL_LEARNING_STEPS: readonly LearningStep[] = [
  {
    id: "step-initial-1",
    slotIndex: 1,
    title: "TypeScript & React State Patterns",
    category: "Skill Building",
    estimatedHoursPerWeek: 6,
    durationWeeks: 4,
    milestoneSummary:
      "Master discriminated unions, custom hooks, and predictable client state without over-engineering.",
    reasonTag: "Core Product Engineering Foundation",
    isPinned: false,
    isSkipped: false,
  },
  {
    id: "step-initial-2",
    slotIndex: 2,
    title: "Build an Accessible Study Planner UI",
    category: "Project",
    estimatedHoursPerWeek: 5,
    durationWeeks: 5,
    milestoneSummary:
      "Ship a keyboard-navigable multi-panel app with responsive Tailwind layouts and zero a11y warnings.",
    reasonTag: "Flagship Portfolio Project",
    isPinned: false,
    isSkipped: false,
  },
  {
    id: "step-initial-3",
    slotIndex: 3,
    title: "Frontend Portfolio & Case Study Polish",
    category: "Career Prep",
    estimatedHoursPerWeek: 4,
    durationWeeks: 3,
    milestoneSummary:
      "Publish concise engineering write-ups with live demos, architecture notes, and recruiter-ready READMEs.",
    reasonTag: "Internship Readiness",
    isPinned: false,
    isSkipped: false,
  },
];

export const WEEKLY_HOURS_OPTIONS: readonly WeeklyHoursOption[] = [
  {
    hours: 4,
    label: "4 hrs/wk",
    intensity: "light",
    description: "Survival mode · 1–2 micro-sessions to keep momentum alive",
  },
  {
    hours: 6,
    label: "6 hrs/wk",
    intensity: "light",
    description: "Light cadence · Fits around heavy exams or part-time shifts",
  },
  {
    hours: 8,
    label: "8 hrs/wk",
    intensity: "light",
    description: "Focused low-time · Essential progress without burnout",
  },
  {
    hours: 10,
    label: "10 hrs/wk",
    intensity: "steady",
    description: "Balanced part-time · Steady skill + project pacing",
  },
  {
    hours: 12,
    label: "12 hrs/wk",
    intensity: "steady",
    description: "Consistent semester rhythm · Room for deeper builds",
  },
  {
    hours: 15,
    label: "15 hrs/wk",
    intensity: "steady",
    description: "Baseline target · Full 3-track student journey pace",
  },
  {
    hours: 18,
    label: "18 hrs/wk",
    intensity: "intensive",
    description: "Sprint pace · Accelerated output for upcoming deadlines",
  },
  {
    hours: 20,
    label: "20 hrs/wk",
    intensity: "intensive",
    description: "High commitment · Rapid portfolio and interview prep",
  },
  {
    hours: 25,
    label: "25 hrs/wk",
    intensity: "intensive",
    description: "Break / bootcamp mode · Deep immersion across tracks",
  },
  {
    hours: 30,
    label: "30 hrs/wk",
    intensity: "intensive",
    description: "Full-time push · Maximum weekly project & prep velocity",
  },
];

export const LIFE_UPDATE_PRESETS: readonly LifeUpdateScenarioPreset[] = [
  {
    id: "low-time",
    label: "Low Time",
    badgeText: "8 hrs/wk",
    shortDescription: "Only 8 hrs/week due to exams & part-time work",
    defaultPrompt:
      "Only 8 hrs/week due to midterm exams and part-time campus work shifts.",
    suggestedWeeklyHours: 8,
  },
  {
    id: "new-interest",
    label: "New Interest",
    badgeText: "Pivot",
    shortDescription: "Suddenly excited about Robotics & Hardware",
    defaultPrompt:
      "Suddenly excited about Robotics & Hardware—want to explore Arduino sensors and physical computing.",
    suggestedWeeklyHours: 15,
  },
  {
    id: "urgent-goal",
    label: "Urgent Goal",
    badgeText: "6-wk Sprint",
    shortDescription: "Targeting a Frontend Internship in 6 weeks",
    defaultPrompt:
      "Targeting a Frontend Engineering Internship in 6 weeks—need interview prep and shipped proof.",
    suggestedWeeklyHours: 18,
  },
];

export const SCENARIO_TRACKS: Record<ScenarioTopicKey, ScenarioTrackDefinition> = {
  "low-time": {
    topic: "low-time",
    headlineTemplate: "Compressed route for tight weekly capacity",
    keywords: [
      "time",
      "busy",
      "job",
      "exam",
      "exams",
      "midterm",
      "finals",
      "shift",
      "work",
      "part-time",
      "overwhelmed",
      "tired",
      "less",
      "crunch",
    ],
    steps: [
      {
        id: "cand-lowtime-1",
        slotIndex: 1,
        title: "25-Min Daily TypeScript Drills",
        category: "Skill Building",
        defaultHoursPerWeek: 3,
        durationWeeks: 4,
        milestoneSummary:
          "Keep core React + TypeScript syntax sharp with short, low-friction exercises between classes.",
        reasonTag: "Low-Energy Retention",
        preferredStatus: "replaced",
        changeReason:
          "Replaced heavy modules with bite-sized daily drills to protect study momentum during crunch weeks.",
        lowTimeChangeReason:
          "Swapped to 25-minute micro-drills so you stay sharp within a strict weekly hour cap.",
      },
      {
        id: "cand-lowtime-2",
        slotIndex: 2,
        title: "Scope-Trimmed Study Planner MVP",
        category: "Project",
        defaultHoursPerWeek: 3,
        durationWeeks: 4,
        milestoneSummary:
          "Ship one polished core flow instead of a sprawling feature set so your project still crosses the finish line.",
        reasonTag: "Sustainable Shipping",
        preferredStatus: "kept",
        changeReason:
          "Kept your core project track with trimmed scope so exam weeks do not stall delivery.",
        lowTimeChangeReason:
          "Kept and down-scoped to one finishable MVP slice to fit your limited weekly schedule.",
      },
      {
        id: "cand-lowtime-3",
        slotIndex: 3,
        title: "Weekend Recovery & Exam Buffer",
        category: "Wellbeing",
        defaultHoursPerWeek: 2,
        durationWeeks: 3,
        milestoneSummary:
          "Protect sleep and exam revision blocks while keeping a lightweight Sunday check-in on your roadmap.",
        reasonTag: "Burnout Prevention",
        preferredStatus: "new",
        changeReason:
          "Added a structured exam buffer in place of career polish until your weekly bandwidth rebounds.",
        lowTimeChangeReason:
          "Added a dedicated recovery & exam buffer so tight hours remain realistic and sustainable.",
      },
    ],
  },
  robotics: {
    topic: "robotics",
    headlineTemplate: "Pivoted route toward Robotics & Hardware prototyping",
    keywords: [
      "robotics",
      "robot",
      "robots",
      "hardware",
      "arduino",
      "embedded",
      "sensor",
      "sensors",
      "iot",
      "circuit",
      "circuits",
      "raspberry",
      "mechatronics",
    ],
    steps: [
      {
        id: "cand-robotics-1",
        slotIndex: 1,
        title: "Arduino & Sensor Interfacing Basics",
        category: "Skill Building",
        defaultHoursPerWeek: 5,
        durationWeeks: 4,
        milestoneSummary:
          "Wire ultrasonic, IMU, and servo modules while writing clean C++ / Arduino control loops.",
        reasonTag: "Hardware Fundamentals",
        preferredStatus: "new",
        changeReason:
          "Added hands-on microcontroller and sensor fundamentals to match your new robotics spark.",
        lowTimeChangeReason:
          "Added focused microcontroller labs trimmed to fit your constrained weekly schedule.",
      },
      {
        id: "cand-robotics-2",
        slotIndex: 2,
        title: "Web Telemetry Dashboard for Rover Bot",
        category: "Project",
        defaultHoursPerWeek: 6,
        durationWeeks: 5,
        milestoneSummary:
          "Bridge your React strengths with hardware by visualizing live serial/WebSocket sensor streams.",
        reasonTag: "Frontend × Robotics Bridge",
        preferredStatus: "replaced",
        changeReason:
          "Replaced the pure web planner project with a live hardware-telemetry UI that leverages your React skills.",
        lowTimeChangeReason:
          "Swapped to a compact browser telemetry dashboard linking your React skills with hardware.",
      },
      {
        id: "cand-robotics-3",
        slotIndex: 3,
        title: "Campus Robotics Lab & Build Log",
        category: "Career Prep",
        defaultHoursPerWeek: 4,
        durationWeeks: 4,
        milestoneSummary:
          "Join a university maker/robotics team and document wiring diagrams plus demo videos on GitHub.",
        reasonTag: "Community & Proof",
        preferredStatus: "replaced",
        changeReason:
          "Shifted portfolio prep toward a documented hardware build log and campus lab collaboration.",
        lowTimeChangeReason:
          "Replaced general portfolio polish with a lightweight robotics build log.",
      },
    ],
  },
  "ai-ml": {
    topic: "ai-ml",
    headlineTemplate: "Adapted route for AI, ML & Applied Data engineering",
    keywords: [
      "ai",
      "ml",
      "data",
      "machine learning",
      "llm",
      "llms",
      "neural",
      "python",
      "analytics",
      "pytorch",
      "model",
      "models",
      "rag",
    ],
    steps: [
      {
        id: "cand-aiml-1",
        slotIndex: 1,
        title: "Python Data & Eval Foundations",
        category: "Skill Building",
        defaultHoursPerWeek: 5,
        durationWeeks: 4,
        milestoneSummary:
          "Practice pandas data cleaning, embeddings, and quantitative model evaluation workflows.",
        reasonTag: "Applied AI Core",
        preferredStatus: "new",
        changeReason:
          "Added Python data and evaluation fundamentals to support your pivot toward AI/ML systems.",
        lowTimeChangeReason:
          "Added focused Python & evaluation essentials scaled down to match your tight hours.",
      },
      {
        id: "cand-aiml-2",
        slotIndex: 2,
        title: "AI Study Copilot with Streaming UI",
        category: "Project",
        defaultHoursPerWeek: 6,
        durationWeeks: 5,
        milestoneSummary:
          "Build a Next.js + structured-output study assistant with citation cards and latency indicators.",
        reasonTag: "AI Product Engineering",
        preferredStatus: "replaced",
        changeReason:
          "Replaced the static UI build with an AI-powered streaming interface combining frontend craft and ML.",
        lowTimeChangeReason:
          "Swapped to a scoped AI interface prototype designed for smaller weekly work blocks.",
      },
      {
        id: "cand-aiml-3",
        slotIndex: 3,
        title: "Model Benchmark & Failure-Mode Notes",
        category: "Career Prep",
        defaultHoursPerWeek: 4,
        durationWeeks: 3,
        milestoneSummary:
          "Publish a concise evaluation write-up showing prompt/data trade-offs and measurable accuracy gains.",
        reasonTag: "Technical Storytelling",
        preferredStatus: "replaced",
        changeReason:
          "Updated your career artifact to highlight AI evaluation rigor alongside product polish.",
        lowTimeChangeReason:
          "Replaced full portfolio rewrites with a short, high-signal AI evaluation note.",
      },
    ],
  },
  backend: {
    topic: "backend",
    headlineTemplate: "Shifted route toward Backend APIs & Databases",
    keywords: [
      "backend",
      "api",
      "apis",
      "database",
      "databases",
      "sql",
      "postgres",
      "node",
      "server",
      "rest",
      "graphql",
      "auth",
      "prisma",
    ],
    steps: [
      {
        id: "cand-backend-1",
        slotIndex: 1,
        title: "PostgreSQL Schema & REST API Design",
        category: "Skill Building",
        defaultHoursPerWeek: 5,
        durationWeeks: 4,
        milestoneSummary:
          "Design normalized relational tables, indexes, and typed request validation with clean error contracts.",
        reasonTag: "Server & Data Mastery",
        preferredStatus: "new",
        changeReason:
          "Added relational database and API contract design to expand beyond frontend-only skills.",
        lowTimeChangeReason:
          "Added core SQL & API design drills compressed to fit your current weekly hours.",
      },
      {
        id: "cand-backend-2",
        slotIndex: 2,
        title: "Full-Stack Task API with Caching",
        category: "Project",
        defaultHoursPerWeek: 6,
        durationWeeks: 5,
        milestoneSummary:
          "Connect a Node/TypeScript service to Postgres with rate limiting, integration tests, and p95 logging.",
        reasonTag: "End-to-End Architecture",
        preferredStatus: "replaced",
        changeReason:
          "Replaced the client-only project with a tested backend service so you own the full request lifecycle.",
        lowTimeChangeReason:
          "Swapped to a streamlined backend API project tailored for shorter weekly sessions.",
      },
      {
        id: "cand-backend-3",
        slotIndex: 3,
        title: "System Design & API Docs Walkthrough",
        category: "Career Prep",
        defaultHoursPerWeek: 4,
        durationWeeks: 3,
        milestoneSummary:
          "Write architecture decision records and OpenAPI specs to demonstrate backend engineering depth.",
        reasonTag: "Full-Stack Credibility",
        preferredStatus: "kept",
        changeReason:
          "Kept your documentation habit and refocused it on API architecture and database trade-offs.",
        lowTimeChangeReason:
          "Kept career documentation in place, scoped down to concise API architecture notes.",
      },
    ],
  },
  design: {
    topic: "design",
    headlineTemplate: "Refined route around UI/UX Craft & Design Engineering",
    keywords: [
      "design",
      "ui",
      "ux",
      "figma",
      "accessibility",
      "a11y",
      "animation",
      "motion",
      "typography",
      "css",
      "prototype",
      "visual",
    ],
    steps: [
      {
        id: "cand-design-1",
        slotIndex: 1,
        title: "Figma Tokens & Micro-Interaction Craft",
        category: "Skill Building",
        defaultHoursPerWeek: 5,
        durationWeeks: 4,
        milestoneSummary:
          "Translate spacing, type scales, and tactile state transitions from Figma directly into Tailwind.",
        reasonTag: "Design-to-Code Fluency",
        preferredStatus: "replaced",
        changeReason:
          "Swapped general state drills for visual hierarchy, design tokens, and motion timing.",
        lowTimeChangeReason:
          "Replaced broad coding drills with focused UI craft & token exercises for tight hours.",
      },
      {
        id: "cand-design-2",
        slotIndex: 2,
        title: "Interactive Component Playground",
        category: "Project",
        defaultHoursPerWeek: 6,
        durationWeeks: 4,
        milestoneSummary:
          "Build 6 WCAG-AA accessible primitives with keyboard shortcuts, focus rings, and fluid states.",
        reasonTag: "Design Engineer Showcase",
        preferredStatus: "kept",
        changeReason:
          "Kept your UI project slot and sharpened its focus on tactile polish and WCAG accessibility.",
        lowTimeChangeReason:
          "Kept your UI build track, narrowed to 2–3 high-craft accessible components.",
      },
      {
        id: "cand-design-3",
        slotIndex: 3,
        title: "Before/After UX Case Study Deck",
        category: "Career Prep",
        defaultHoursPerWeek: 4,
        durationWeeks: 3,
        milestoneSummary:
          "Document user pain points, interactive prototypes, and measurable usability improvements.",
        reasonTag: "Product Sense Proof",
        preferredStatus: "new",
        changeReason:
          "Added a visual UX case study track to position you strongly for design-engineering roles.",
        lowTimeChangeReason:
          "Added a compact UX before/after case study aligned with your available weekly hours.",
      },
    ],
  },
  internship: {
    topic: "internship",
    headlineTemplate: "Accelerated 6-week Frontend Internship sprint",
    keywords: [
      "internship",
      "intern",
      "interview",
      "interviews",
      "portfolio",
      "resume",
      "leetcode",
      "dsa",
      "applying",
      "frontend",
      "react",
      "career",
      "6 weeks",
      "urgent",
    ],
    steps: [
      {
        id: "cand-intern-1",
        slotIndex: 1,
        title: "Frontend Machine Coding & DSA Sprint",
        category: "Skill Building",
        defaultHoursPerWeek: 7,
        durationWeeks: 6,
        milestoneSummary:
          "Solve timed React UI challenges, async state bugs, and core array/tree interview problems.",
        reasonTag: "Interview Speed",
        preferredStatus: "replaced",
        changeReason:
          "Replaced open-ended learning with timed React machine-coding and interview drills for your 6-week deadline.",
        lowTimeChangeReason:
          "Swapped to high-yield interview drills so every limited hour directly supports screening calls.",
      },
      {
        id: "cand-intern-2",
        slotIndex: 2,
        title: "Ship & Deploy Flagship Next.js Demo",
        category: "Project",
        defaultHoursPerWeek: 6,
        durationWeeks: 4,
        milestoneSummary:
          "Freeze new features, squash visual bugs, and deploy a fast live URL recruiters can test in 30 seconds.",
        reasonTag: "Recruiter-Ready Proof",
        preferredStatus: "kept",
        changeReason:
          "Kept your core web project and shifted immediately into launch-and-polish mode before applications close.",
        lowTimeChangeReason:
          "Kept your flagship project and focused exclusively on shipping a clean live demo.",
      },
      {
        id: "cand-intern-3",
        slotIndex: 3,
        title: "Resume Tailoring & 15 Targeted Apps",
        category: "Career Prep",
        defaultHoursPerWeek: 5,
        durationWeeks: 6,
        milestoneSummary:
          "Run peer resume reviews, send cold outreach to product engineers, and book 2 mock interviews weekly.",
        reasonTag: "Pipeline Conversion",
        preferredStatus: "new",
        changeReason:
          "Added an active application and mock-interview cadence to convert your portfolio into interviews.",
        lowTimeChangeReason:
          "Added high-leverage resume & referral outreach blocks sized for your tight weekly window.",
      },
    ],
  },
  balanced: {
    topic: "balanced",
    headlineTemplate: "Rebalanced route around your updated life context",
    keywords: [],
    steps: [
      {
        id: "cand-balanced-1",
        slotIndex: 1,
        title: "Core TypeScript & Problem-Solving Block",
        category: "Skill Building",
        defaultHoursPerWeek: 5,
        durationWeeks: 4,
        milestoneSummary:
          "Strengthen everyday engineering fluency with focused coding patterns and clean debugging habits.",
        reasonTag: "Steady Skill Anchor",
        preferredStatus: "kept",
        changeReason:
          "Kept your foundational skill track and recalibrated weekly pacing to match your updated schedule.",
        lowTimeChangeReason:
          "Kept your core skill anchor at a lighter weekly pace to respect your reduced hours.",
      },
      {
        id: "cand-balanced-2",
        slotIndex: 2,
        title: "Iterative Weekly Feature Sprint",
        category: "Project",
        defaultHoursPerWeek: 6,
        durationWeeks: 4,
        milestoneSummary:
          "Break your active build into weekly shippable checkpoints aligned with your current life update.",
        reasonTag: "Adaptable Momentum",
        preferredStatus: "replaced",
        changeReason:
          "Refreshed your project cadence into smaller weekly checkpoints tailored to your latest life update.",
        lowTimeChangeReason:
          "Adjusted your project into compact weekly checkpoints so progress stays steady under low hours.",
      },
      {
        id: "cand-balanced-3",
        slotIndex: 3,
        title: "Peer Feedback & Progress Reflection",
        category: "Career Prep",
        defaultHoursPerWeek: 4,
        durationWeeks: 3,
        milestoneSummary:
          "Share weekly demos with mentors or peers and turn feedback into visible portfolio improvements.",
        reasonTag: "Guided Direction",
        preferredStatus: "new",
        changeReason:
          "Added a structured feedback loop to keep your roadmap aligned as your priorities evolve.",
        lowTimeChangeReason:
          "Added a short weekly reflection & feedback check-in suited to your limited bandwidth.",
      },
    ],
  },
};

export const RECOVERY_STEP_POOL: readonly CandidateStepTemplate[] = [
  ...SCENARIO_TRACKS.internship.steps,
  ...SCENARIO_TRACKS.design.steps,
  ...SCENARIO_TRACKS.backend.steps,
  ...SCENARIO_TRACKS["ai-ml"].steps,
  ...SCENARIO_TRACKS.robotics.steps,
  ...SCENARIO_TRACKS["low-time"].steps,
  ...SCENARIO_TRACKS.balanced.steps,
];
