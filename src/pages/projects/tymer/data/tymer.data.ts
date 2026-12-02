import type { ProjectCaseStudyData } from '../../types/project.types'

export const tymerData: ProjectCaseStudyData = {
  slug: 'tymer',
  number: '04',
  name: 'Tymer – Intelligent Task & Time Management',
  shortName: 'Tymer',
  category: 'Full-Stack Development · Productivity',
  accent: 'emerald',
  visualKind: 'tymer',
  badges: ['Live Production Demo', 'Dockerized Full-Stack'],

  overview: {
    id: 'overview',
    eyebrow: '01 · Project Overview',
    headline: 'Bridging task scheduling with live countdown execution, cooldown count-up tracking, and Google Calendar sync.',
    paragraphs: [
      'Tymer is a production-style full-stack productivity application designed around real-time time awareness rather than static to-do checkboxes.',
      'Built with React, TypeScript, Node.js/Express, PostgreSQL, and Docker Compose behind an Nginx reverse proxy, Tymer tracks tasks across their full execution lifecycle: Available → Active Countdown → Completed → Cooldown Count-Up.',
    ],
    actions: [
      { label: 'Launch Live Demo', href: 'https://tymer-frontend.vercel.app/', variant: 'primary', external: true },
      { label: 'View GitHub Repo', href: 'https://github.com/raji-s-dev/tymer-fullstack', variant: 'ghost', external: true },
    ],
    facts: [
      { label: 'Type', value: 'Full-Stack Productivity & Execution Timer SaaS' },
      { label: 'Frontend', value: 'React, Vite, TypeScript, Tailwind CSS' },
      { label: 'Backend', value: 'Node.js, Express, TypeScript' },
      { label: 'Database', value: 'PostgreSQL (Auto-initialized schema)' },
      { label: 'Authentication', value: 'Google OAuth · Email + Gmail OTP · JWT' },
      { label: 'Infrastructure', value: 'Docker, Docker Compose, Nginx Reverse Proxy' },
    ],
    metrics: [
      { label: 'Timer Modes', value: 'Countdown + Count-Up' },
      { label: 'Calendar Sync', value: '2-Way Google Sync' },
      { label: 'Container Stack', value: '4 Docker Services' },
    ],
  },

  gallery: {
    id: 'gallery',
    heading: 'Time-aware task execution in practice.',
    description:
      'Tiled dashboard layout displaying live ticking timers, state transitions, and calendar-linked tasks.',
    note: 'Live frontend is deployed at tymer-frontend.vercel.app; annotated UI screenshots will be added to these slots.',
    screens: [
      {
        id: 'dashboard-timers',
        label: 'Timer Dashboard',
        title: 'Live Ticking Task Tiles & State Indicators',
        caption:
          'Displays scheduled and on-demand tasks in a clean grid with real-time ticking countdowns, full-screen focus mode, and clear execution badges.',
        highlights: [
          'Granular hours, minutes, and seconds execution precision',
          'Full-screen timer view for distraction-free focus blocks',
          'Visual distinction between Available, Active, Completed, and Cooldown states',
        ],
      },
      {
        id: 'cooldown-lifecycle',
        label: 'Cooldown Count-Up',
        title: 'Post-Completion Count-Up Tracking',
        caption:
          'Once a task finishes, Tymer automatically starts a count-up timer to track elapsed post-completion gaps and optional cooldown periods.',
        highlights: [
          'Automatic transition from Active countdown to Completed count-up',
          'Helps measure recovery intervals and context-switching gaps',
          'Persisted user state across refreshes via PostgreSQL',
        ],
      },
      {
        id: 'calendar-auth',
        label: 'Calendar & Auth',
        title: 'Google OAuth, OTP Verification & Calendar Sync',
        caption:
          'Supports Google OAuth login alongside email + Gmail OTP verification, plus bidirectional import/export with Google Calendar.',
        highlights: [
          'Import external Google Calendar events directly as scheduled tasks',
          'Export scheduled Tymer tasks back to Google Calendar',
          'Prevents cross-platform duplication with synchronized schedules',
        ],
      },
    ],
  },

  problem: {
    id: 'problem',
    heading: 'Why static checklists fall short during real execution.',
    description:
      'Conventional task apps store deadlines or calendar blocks, but offer minimal intelligence while you are actively executing—or resting between—tasks.',
    paragraphs: [
      'Most to-do tools treat completion as the end of the lifecycle, leaving users blind to live execution pace, automatic schedule activation, and post-task cooldown intervals.',
      'When tasks live separately from your calendar, planning and execution drift out of sync across apps.',
    ],
    points: [
      {
        title: 'No Dynamic Execution State Machine',
        detail:
          'Static task lists do not transition automatically from scheduled start time into active countdown or post-completion cooldown.',
      },
      {
        title: 'Missing Post-Completion Telemetry',
        detail:
          'Users rarely see how much cooldown or gap time has elapsed since completing a demanding block.',
      },
      {
        title: 'Disconnected Calendar & Task Data',
        detail:
          'Maintaining tasks in one tool and events in Google Calendar creates duplicate entry and scheduling conflicts.',
      },
    ],
  },

  goals: {
    id: 'goals',
    heading: 'Combining full-stack rigor with responsive timer UX.',
    description:
      'Designed as both a practical productivity tool and a clean, production-mirrored containerized architecture.',
    items: [
      'Support full task CRUD for both Scheduled (auto-activating) and On-Demand tasks.',
      'Build dual countdown (execution) and count-up (post-completion cooldown) timers with second-level granularity.',
      'Implement bidirectional Google Calendar import and export synchronization.',
      'Provide multi-method auth combining Google OAuth, email signup, Gmail OTP verification, and JWT sessions.',
      'Orchestrate frontend, backend, PostgreSQL, and Nginx reverse proxy via a single Docker Compose workflow.',
    ],
  },

  role: {
    id: 'role',
    heading: 'End-to-end TypeScript full-stack & Docker engineering.',
    roleTitle: 'Full-Stack Developer',
    summary:
      'Designed and built Tymer across React/TypeScript frontend, Node.js/Express TypeScript API, PostgreSQL schema, Google OAuth & Calendar integrations, and Dockerized Nginx routing.',
    contributions: [
      {
        area: 'React + TypeScript Timer UI',
        detail:
          'Built the tiled task dashboard, real-time ticking countdown/count-up hooks, full-screen timer view, and state indicators.',
      },
      {
        area: 'Express TypeScript REST API',
        detail:
          'Implemented task CRUD endpoints, scheduled activation logic, auth controllers, and input validation.',
      },
      {
        area: 'Auth & Google Calendar Sync',
        detail:
          'Integrated Google OAuth, Gmail OTP verification, JWT sessions, and bidirectional Google Calendar import/export.',
      },
      {
        area: 'Docker & Nginx Orchestration',
        detail:
          'Packaged frontend, backend, PostgreSQL (with schema initialization), and Nginx `/api` reverse proxy in Docker Compose.',
      },
    ],
  },

  features: {
    id: 'features',
    heading: 'Lifecycle-driven task intelligence.',
    description:
      'Every feature supports continuous visibility before, during, and after a work block.',
    items: [
      {
        title: 'Scheduled & On-Demand Countdowns',
        tag: 'Execution',
        description:
          'Scheduled tasks auto-activate with reminders when their start time arrives; on-demand tasks wait in Available state until triggered.',
        points: ['Hours / Minutes / Seconds precision', 'Full-screen focus timer view'],
      },
      {
        title: 'Post-Completion Count-Up & Cooldown',
        tag: 'Lifecycle',
        description:
          'Completion automatically triggers a count-up timer tracking elapsed time and cooldown periods since finishing.',
        points: ['Available → Active → Completed → Cooldown', 'Measures real recovery & productivity gaps'],
      },
      {
        title: 'Bidirectional Google Calendar Sync',
        tag: 'Integration',
        description:
          'Import external Google Calendar events as scheduled tasks or push Tymer tasks back out to Google Calendar.',
        points: ['Eliminates manual double-entry', 'Consistent cross-platform schedules'],
      },
      {
        title: 'Multi-Method Authentication',
        tag: 'Security',
        description:
          'Supports Google OAuth sign-in alongside email signup/signin verified with Gmail OTP and backed by JWT sessions.',
      },
      {
        title: 'Full Task CRUD & Tiled Dashboard',
        tag: 'Productivity',
        description:
          'Create, inspect, update, and delete tasks categorized by schedule mode, duration, start time, and optional cooldown.',
      },
    ],
  },

  architecture: {
    id: 'architecture',
    heading: 'Single-entry Nginx reverse-proxy & containerized stack.',
    description:
      'Follows production deployment conventions with isolated backend and database networks behind Nginx.',
    layers: [
      {
        layer: 'Edge & Frontend',
        nodes: [
          { name: 'Nginx Reverse Proxy', role: 'Single HTTP entrypoint serving SPA & routing /api traffic', tech: 'NGINX' },
          { name: 'React Frontend', role: 'Tiled dashboard, live countdown/count-up timers, OAuth UI', tech: 'React · Vite · TypeScript · Tailwind' },
        ],
      },
      {
        layer: 'Application Tier',
        nodes: [
          { name: 'Express TypeScript API', role: 'Task CRUD, JWT auth, Gmail OTP, Google Calendar sync', tech: 'Node.js · Express · TypeScript' },
        ],
      },
      {
        layer: 'Persistence & External APIs',
        nodes: [
          { name: 'PostgreSQL Container', role: 'User accounts, tasks, schedules & schema.sql init', tech: 'PostgreSQL · Docker Volume' },
          { name: 'Google OAuth & Calendar', role: 'Identity verification & bidirectional event sync', tech: 'Google APIs' },
        ],
      },
    ],
    flowTitle: 'Task Execution Lifecycle',
    flowSteps: [
      { step: '01', title: 'Available / Scheduled', detail: 'Task is created directly or imported from Google Calendar with duration & optional cooldown.' },
      { step: '02', title: 'Active Countdown', detail: 'Starts manually (On-Demand) or auto-transitions at scheduled timestamp with reminder.' },
      { step: '03', title: 'Completed', detail: 'Execution timer ends or user marks completion; persisted to PostgreSQL.' },
      { step: '04', title: 'Cooldown Count-Up', detail: 'Count-up timer tracks elapsed time since completion for cooldown awareness.' },
    ],
  },

  techStack: {
    id: 'stack',
    heading: 'End-to-end TypeScript & Docker stack.',
    description:
      'Consistent static typing across UI and server paired with containerized PostgreSQL.',
    rows: [
      { area: 'Frontend', technologies: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'] },
      { area: 'Backend', technologies: ['Node.js', 'Express', 'TypeScript', 'REST APIs'] },
      { area: 'Database', technologies: ['PostgreSQL', 'SQL Schema Auto-Initialization'] },
      { area: 'Auth & Integrations', technologies: ['Google OAuth', 'Google Calendar API', 'Gmail OTP', 'JWT'] },
      { area: 'Infrastructure', technologies: ['Docker', 'Docker Compose', 'Nginx Reverse Proxy', 'Vercel (Frontend Demo)'] },
    ],
  },

  implementation: {
    id: 'implementation',
    heading: 'Technical implementation highlights.',
    description:
      'Key patterns keeping timer accuracy, auth security, and containerized setup reliable.',
    topics: [
      {
        title: 'Timestamp-Anchored Timer Precision',
        detail:
          'Active countdowns and post-completion count-ups calculate deltas from persisted UTC start/completion timestamps rather than drifting purely on browser interval ticks.',
      },
      {
        title: 'Single-Origin Nginx Reverse Proxy',
        detail:
          'Nginx serves the compiled Vite frontend bundle and proxies `/api` requests internally to the Node.js container, preventing cross-origin issues in containerized runs.',
      },
      {
        title: 'Automated PostgreSQL Schema Bootstrap',
        detail:
          'Docker Compose mounts `db/schema.sql` directly into PostgreSQL initialization alongside named Docker volumes for persistent storage across container restarts.',
      },
      {
        title: 'Dual Authentication & Calendar Sync',
        detail:
          'Combines OAuth token flows with email/OTP registration and JWT validation to protect user-scoped task records and calendar sync endpoints.',
      },
    ],
  },

  challenges: {
    id: 'challenges',
    heading: 'Challenges solved across timers, OAuth, and containers.',
    description:
      'Keeping real-time browser state consistent with persisted schedules and external calendars.',
    items: [
      {
        challenge: 'Keeping timers accurate across tab refreshes and device changes',
        approach:
          'Stored explicit execution state transitions and timestamps in PostgreSQL so any client reload reconstructs remaining countdown or elapsed cooldown immediately.',
        outcome:
          'Reliable timer continuity without losing state on page reload.',
      },
      {
        challenge: 'Avoiding duplicate tasks during bidirectional Google Calendar sync',
        approach:
          'Tracked external calendar event associations cleanly across import and export actions.',
        outcome:
          'Smooth two-way schedule parity between Tymer and Google Calendar.',
      },
      {
        challenge: 'Mirroring production routing for effortless one-command local startup',
        approach:
          'Built `Tymer-docker` orchestrating frontend, backend, PostgreSQL, and Nginx behind a single compose stack.',
        outcome:
          'Reproducible onboarding and production-style network boundaries via `docker compose up --build`.',
      },
    ],
  },

  results: {
    id: 'results',
    heading: 'Production-style full-stack delivery.',
    description:
      'Live web deployment paired with a reproducible Docker Compose architecture.',
    highlight: {
      badge: '4-Service Docker Stack',
      title: 'Production-Mirrored SaaS Architecture + Live Demo',
      detail:
        'Unites React + TypeScript, Node.js + Express + TypeScript, PostgreSQL, Google OAuth/Calendar, and Nginx reverse proxy in both live hosted and Dockerized forms.',
    },
    outcomes: [
      'Deployed live frontend preview at tymer-frontend.vercel.app.',
      'Implemented scheduled auto-activation, on-demand countdowns, and post-completion count-up cooldowns.',
      'Built Google OAuth, Gmail OTP email verification, and bidirectional Google Calendar sync.',
      'Published separate full-stack and Dockerized (`Tymer-docker`) repositories for one-command deployment.',
    ],
  },

  repositories: {
    id: 'repositories',
    heading: 'Open-source repositories.',
    description: 'Explore both the main full-stack codebase and the Docker Compose deployment setup.',
    items: [
      {
        name: 'tymer-fullstack',
        description: 'Core Tymer React/TypeScript frontend, Express/TypeScript backend, and PostgreSQL integration.',
        href: 'https://github.com/raji-s-dev/tymer-fullstack',
        visibility: 'Public',
      },
      {
        name: 'Tymer-docker',
        description: 'Dockerized orchestration pairing frontend, backend, PostgreSQL schema init, and Nginx reverse proxy.',
        href: 'https://github.com/raji-s-dev/Tymer-docker',
        visibility: 'Public',
      },
    ],
  },

  demoDocs: {
    id: 'demo',
    heading: 'Live demo & container setup.',
    description: 'Try the deployed frontend or spin up the full multi-container environment locally.',
    items: [
      {
        label: 'Live Frontend',
        title: 'Tymer Web App',
        detail: 'Live hosted React frontend interface deployed on Vercel.',
        href: 'https://tymer-frontend.vercel.app/',
        status: 'Live Online',
      },
      {
        label: 'Docker Setup',
        title: 'Docker Compose Deployment Guide',
        detail: 'Step-by-step multi-container setup documentation in the Tymer-docker README.',
        href: 'https://github.com/raji-s-dev/Tymer-docker',
        status: 'Documented',
      },
      {
        label: 'Source Code',
        title: 'Full-Stack Repository',
        detail: 'Frontend, backend APIs, and database workflows.',
        href: 'https://github.com/raji-s-dev/tymer-fullstack',
        status: 'Public',
      },
    ],
  },

  related: {
    id: 'related',
    heading: 'Explore related engineering work.',
    description: 'Other full-stack and containerized systems.',
    items: [
      {
        name: 'KCG Grievance Redressal System',
        category: 'Institutional Full-Stack Platform',
        summary: 'Dockerized multi-role institutional platform with Nginx, PostgreSQL, and MinIO.',
        href: '/projects/kcg-grs',
        accent: 'indigo',
      },
      {
        name: 'BusBro',
        category: 'Real-Time Campus Systems',
        summary: 'Three-client campus transit system built on Node.js, PostgreSQL, and WebSockets.',
        href: '/projects/busbro',
        accent: 'sky',
      },
      {
        name: 'GPAmate',
        category: 'AI · Full-Stack Utility',
        summary: 'React & TypeScript application powered by a stateless FastAPI PaddleOCR backend.',
        href: '/projects/gpamate',
        accent: 'fuchsia',
      },
    ],
  },

  nav: {
    prev: { label: 'GPAmate – OCR GPA Calculator', href: '/projects/gpamate' },
    next: { label: 'PolicyBot – AI Policy Explorer', href: '/projects/policybot' },
  },
}
