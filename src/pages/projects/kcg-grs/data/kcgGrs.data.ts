import type { ProjectCaseStudyData } from '../../types/project.types'

export const kcgGrsData: ProjectCaseStudyData = {
  slug: 'kcg-grs',
  number: '01',
  name: 'KCG Grievance Redressal System',
  shortName: 'KCG GRS',
  category: 'Institutional Software · Full-Stack Systems',
  accent: 'indigo',
  visualKind: 'kcg-grs',
  badges: ['Flagship Institutional Platform', 'Team Lead & Product Manager'],

  overview: {
    id: 'overview',
    eyebrow: '01 · Project Overview',
    headline: 'A centralized institutional governance platform bringing accountability from submission to resolution.',
    paragraphs: [
      'The KCG Grievance Redressal System (KCG GRS) was built for KCG College of Technology, Chennai to replace fragmented paper and email complaints with a structured, auditable digital workflow.',
      'Rather than acting as a simple form, the platform coordinates seven distinct institutional roles across web and mobile portals—enforcing SLA timelines, structured investigation reports, escalation paths, and independent appeals.',
      'As Team Lead and Product Manager, this has been one of my most defining engineering experiences across product scoping, system architecture, full-stack integration, and containerized infrastructure.',
    ],
    actions: [
      { label: 'Explore System Architecture ↓', href: '#architecture', variant: 'primary' },
      { label: 'Read Engineering Challenges ↓', href: '#challenges', variant: 'ghost' },
    ],
    facts: [
      { label: 'Type', value: 'Institutional Web & Mobile Governance Platform' },
      { label: 'Institution', value: 'KCG College of Technology, Chennai' },
      { label: 'My Role', value: 'Team Lead & Product Manager' },
      { label: 'Mobile Companion', value: 'SpeakUp KCG (Flutter)' },
      { label: 'Database Scale', value: 'PostgreSQL (~50+ relational tables)' },
      { label: 'Repository', value: 'Private Institutional Repository' },
    ],
    metrics: [
      { label: 'User Roles', value: '7 RBAC Tiers' },
      { label: 'Relational Schema', value: '50+ Tables' },
      { label: 'Core Services', value: 'Web · API · DB · S3' },
    ],
  },

  gallery: {
    id: 'gallery',
    heading: 'A look inside the platform.',
    description:
      'Dedicated role-specific interfaces built around institutional responsibilities while sharing one governed backend.',
    note: 'Interactive architectural schematics shown below. Approved, anonymized production screenshots will replace schematic previews.',
    screens: [
      {
        id: 'student-portal',
        label: 'Student Portal',
        title: 'Grievance Submission & Evidence Upload',
        caption:
          'Students submit categorized grievances with supporting images, PDFs, or videos, view circulars, and monitor live status transitions.',
        highlights: [
          'Multi-format evidence uploads routed directly to MinIO object storage',
          'Real-time status updates and official remarks via Socket.IO',
          'Companion SpeakUp KCG Flutter app for mobile submission & push alerts',
        ],
      },
      {
        id: 'committee-operator',
        label: 'Committee Portal',
        title: 'Screening, Domain Assignment & Action Review',
        caption:
          'Committee Operators screen and route submissions to Domain Officers, while Committee Authorities review action reports for approval or return.',
        highlights: [
          'Clear separation between initial screening and final resolution authority',
          'Ability to return incomplete grievances or action reports for revision',
          'SLA due-date tracking and escalation triggers built into the review queue',
        ],
      },
      {
        id: 'executive-dashboard',
        label: 'Executive View',
        title: 'Principal & Ombudsman Oversight',
        caption:
          'Escalated grievances and independent student appeals flow cleanly to the Principal and Ombudsman with full investigative history intact.',
        highlights: [
          'End-to-end audit log preserving every assignment, remark, and approval',
          'Dedicated Ombudsman appeal workflow independent of initial review',
          'Principal oversight dashboard for escalated institutional cases',
        ],
      },
      {
        id: 'admin-panel',
        label: 'Admin Panel',
        title: 'Governance Configuration & Master Data',
        caption:
          'System Administrators manage users, roles, circular announcements, and SLA rules without unrestricted visibility into confidential case contents.',
        highlights: [
          'Strict RBAC separating configuration control from case-content access',
          'Master data management for departments, domains, and committees',
          'SLA threshold and escalation policy configuration',
        ],
      },
    ],
  },

  problem: {
    id: 'problem',
    heading: 'Bringing a scattered governance process into one accountable system.',
    description:
      'Handling institutional grievances involves strict review hierarchies, confidentiality boundaries, and time-sensitive follow-ups that ad-hoc channels cannot reliably enforce.',
    paragraphs: [
      'When grievances rely on physical letters, disconnected emails, or manual spreadsheets, students lack visibility into whether their concerns are being reviewed, and committees lose structured accountability across handoffs.',
      'At an institutional scale, the problem is not simply recording a complaint—it is orchestrating multi-stage verification, domain investigation, SLA compliance, escalation, and independent appeals under strict access control.',
    ],
    points: [
      {
        title: 'Fragmented Submission & Follow-Up',
        detail:
          'Students lacked a single transparent channel to attach multi-format evidence and track live review progress.',
      },
      {
        title: 'Unclear Handoffs Across Authorities',
        detail:
          'Screening, domain investigation, committee approval, and appeals involve distinct officials whose responsibilities must remain separated.',
      },
      {
        title: 'Confidentiality & Access Boundaries',
        detail:
          'System administrators need to manage infrastructure and accounts without gaining unrestricted access to sensitive grievance records.',
      },
      {
        title: 'SLA Visibility & Auditability',
        detail:
          'Institutions require an immutable trail of status transitions, remarks, and overdue escalations for compliance.',
      },
    ],
  },

  goals: {
    id: 'goals',
    heading: 'Designed for end-to-end accountability.',
    description:
      'Every architectural and product choice focused on turning multi-party institutional rules into reliable software workflows.',
    items: [
      'Give students an accessible web and mobile channel to submit grievances and track live resolution progress.',
      'Digitize the full lifecycle from initial screening and domain investigation to committee approval and closure.',
      'Enforce strict Role-Based Access Control (RBAC) across all seven institutional roles.',
      'Track SLA due dates automatically and trigger timely escalations when cases stall.',
      'Support independent appeal handling by the Ombudsman and final escalation to the Principal.',
      'Maintain immutable audit logs and secure object storage for supporting PDF, image, and video evidence.',
    ],
  },

  role: {
    id: 'role',
    heading: 'Taking ownership from product architecture to deployment.',
    roleTitle: 'Team Lead & Product Manager',
    summary:
      'I led the product planning, architectural coordination, and technical integration of KCG GRS—bridging institutional requirements, team execution, and production infrastructure.',
    ownershipNote:
      'Developed collaboratively as an institutional team initiative for KCG College of Technology; individual ownership centered on product/technical planning, cross-module integration, team coordination, and containerized infrastructure.',
    contributions: [
      {
        area: 'Product & Workflow Planning',
        detail:
          'Translated institutional governance rules into seven concrete RBAC roles, state machines, SLA policies, and escalation paths.',
      },
      {
        area: 'System & Database Architecture',
        detail:
          'Structured the modular REST API layout, relational PostgreSQL domain boundaries (50+ tables), and MinIO metadata separation.',
      },
      {
        area: 'Cross-Module Integration',
        detail:
          'Coordinated frontend React modules, Express APIs, Socket.IO real-time events, and mobile SpeakUp KCG integration.',
      },
      {
        area: 'Team Coordination',
        detail:
          'Managed sprint priorities, technical reviews, and alignment across teammates developing specialized portal workflows.',
      },
      {
        area: 'Docker & Server Infrastructure',
        detail:
          'Configured containerized deployment using Docker Compose, Nginx HTTPS reverse proxy, PostgreSQL, and MinIO object storage on Ubuntu.',
      },
    ],
  },

  features: {
    id: 'features',
    heading: 'Seven specialized roles on one unified core.',
    description:
      'Each stakeholder receives a tailored interface governed by strict server-side permission middleware.',
    items: [
      {
        title: 'Student Portal & SpeakUp KCG',
        tag: 'Web + Flutter',
        description:
          'Submit grievances with images, PDFs, or videos, view official circulars, respond to clarification requests, and track real-time status.',
        points: ['Evidence attachments via MinIO', 'Push & in-app notifications'],
      },
      {
        title: 'Committee Operator Screening',
        tag: 'Triage',
        description:
          'First-line validation queue to inspect incoming grievances, return incomplete filings, and route valid cases to specific domains.',
        points: ['Domain routing controls', 'Assignment status monitoring'],
      },
      {
        title: 'Domain Officer Investigation',
        tag: 'Investigation',
        description:
          'Dedicated investigation workspace for assigned domains to document field observations and upload formal action reports.',
        points: ['Structured action report uploads', 'Authority communication thread'],
      },
      {
        title: 'Committee Authority Review',
        tag: 'Approval & SLA',
        description:
          'Reviews submitted action reports, approves or rejects resolutions, returns reports for correction, and tracks SLA deadlines.',
        points: ['Approve / return decision loop', 'Escalation & appeal triggers'],
      },
      {
        title: 'Principal & Ombudsman Portals',
        tag: 'Escalation & Appeals',
        description:
          'Executive oversight for escalated cases (Principal) and independent appeal adjudication (Ombudsman) with full audit visibility.',
        points: ['Independent appeal docket', 'Final institutional decision flow'],
      },
      {
        title: 'System Admin & RBAC Governance',
        tag: 'Security',
        description:
          'Manages users, master data, roles, and circulars while respecting strict privilege separation from confidential grievance content.',
        points: ['Permission middleware enforcement', 'Immutable audit trail logging'],
      },
    ],
  },

  architecture: {
    id: 'architecture',
    heading: 'Containerized reverse-proxy architecture with real-time event sync.',
    description:
      'All web and mobile clients route through an HTTPS Nginx gateway into a modular Node.js/Express core backed by PostgreSQL, MinIO, and Socket.IO.',
    layers: [
      {
        layer: 'Client Surfaces',
        nodes: [
          { name: 'React Web Portal', role: 'Multi-role governance UI', tech: 'React · Vite · Socket.IO Client' },
          { name: 'SpeakUp KCG Mobile', role: 'Student submissions & push alerts', tech: 'Flutter' },
        ],
      },
      {
        layer: 'Gateway & Application Tier',
        nodes: [
          { name: 'Nginx Reverse Proxy', role: 'TLS termination, static serving, /api & WS routing', tech: 'NGINX · HTTPS' },
          { name: 'Express REST & Socket Server', role: 'RBAC middleware, SLA rules, Multer uploads, live events', tech: 'Node.js · Express · JWT' },
        ],
      },
      {
        layer: 'Persistence & Storage',
        nodes: [
          { name: 'PostgreSQL', role: '50+ relational tables, audit logs, SLA configs', tech: 'PostgreSQL' },
          { name: 'MinIO Object Storage', role: 'Encrypted storage for PDFs, images, and videos', tech: 'MinIO S3' },
        ],
      },
    ],
    flowTitle: 'Grievance Lifecycle State Machine',
    flowSteps: [
      { step: '01', title: 'Submitted', detail: 'Student files grievance and evidence; metadata persists to PostgreSQL and files stream to MinIO.' },
      { step: '02', title: 'Screened & Assigned', detail: 'Committee Operator validates completeness or returns it, then routes to the relevant Domain Officer.' },
      { step: '03', title: 'Investigation & Action', detail: 'Domain Officer records findings and submits a formal action report.' },
      { step: '04', title: 'Committee Review', detail: 'Committee Authority approves resolution, rejects, or returns the report for revision.' },
      { step: '05', title: 'Resolved / Appeal / Escalation', detail: 'Student receives closure; optional appeals route to Ombudsman and critical cases escalate to Principal.' },
    ],
    note: 'Frontend, Express API, and Nginx run inside orchestrated Docker containers on Ubuntu Server alongside PostgreSQL and MinIO.',
  },

  techStack: {
    id: 'stack',
    heading: 'Production-oriented institutional stack.',
    description:
      'Selected for relational integrity, predictable container deployment, and zero external vendor lock-in for file storage.',
    rows: [
      { area: 'Web Frontend', technologies: ['React', 'Vite', 'JavaScript', 'HTML5', 'CSS3', 'Socket.IO Client'] },
      { area: 'Mobile App', technologies: ['Flutter (SpeakUp KCG)'] },
      { area: 'Backend & Real-Time', technologies: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO', 'Multer'] },
      { area: 'Database', technologies: ['PostgreSQL (50+ relational tables)'] },
      { area: 'Object Storage', technologies: ['MinIO (Images, PDFs, Videos)'] },
      { area: 'Security & Auth', technologies: ['JWT Authentication', 'Role-Based Access Control (RBAC)', 'Audit Logging'] },
      { area: 'Infrastructure', technologies: ['Ubuntu Server', 'Docker', 'Docker Compose', 'NGINX Reverse Proxy', 'SSL / HTTPS'] },
    ],
  },

  implementation: {
    id: 'implementation',
    heading: 'Core engineering modules.',
    description:
      'Key architectural subsystems powering multi-role workflows, media isolation, and SLA monitoring.',
    topics: [
      {
        title: 'Permission-Guarded REST Modules',
        detail:
          'Auth, Users, Roles, Grievances, Attachments, Circulars, Notifications, Appeals, Dashboard, and Admin endpoints are protected by JWT validation and role-checking middleware.',
      },
      {
        title: 'Decoupled Media Metadata Pattern',
        detail:
          'Uploaded evidence files pass through Multer directly into MinIO object buckets while PostgreSQL stores only structured object keys, ownership, and MIME metadata.',
      },
      {
        title: 'Automated SLA & Escalation Engine',
        detail:
          'Due-date calculations and SLA breach checks continuously evaluate open grievances, triggering escalation workflows and committee dashboard alerts.',
      },
      {
        title: 'Immutable Audit Trail & Socket Sync',
        detail:
          'Every assignment, status transition, return, approval, escalation, and appeal writes an audit record while broadcasting targeted real-time notifications over Socket.IO.',
      },
    ],
  },

  challenges: {
    id: 'challenges',
    heading: 'Solving multi-role complexity cleanly.',
    description:
      'Coordinating seven user tiers and sensitive institutional workflows required strict boundaries across UI, API, and deployment layers.',
    items: [
      {
        challenge: 'Enforcing strict privilege separation—even against administrators',
        approach:
          'Modeled granular RBAC policies in backend middleware so Administrators manage system config and circular master data without unrestricted access to grievance contents.',
        outcome:
          'Maintained institutional confidentiality across every API endpoint regardless of client UI state.',
      },
      {
        challenge: 'Handling bidirectional state returns without breaking audit history',
        approach:
          'Designed an explicit state machine supporting alternative return paths (Returned to Operator, Returned to Domain, Escalated, Appealed) backed by append-only audit logs.',
        outcome:
          'Every corrective loop remains traceable for Ombudsman and Principal review.',
      },
      {
        challenge: 'Serving heavy media attachments, SPA routes, and WebSockets on one origin',
        approach:
          'Configured Nginx inside Docker Compose as the single TLS edge gateway routing static assets, REST `/api` calls, Socket.IO upgrades, and controlled MinIO access.',
        outcome:
          'Consistent production behavior across web and mobile clients behind a clean HTTPS domain.',
      },
    ],
  },

  results: {
    id: 'results',
    heading: 'Institutional platform milestones.',
    description:
      'A complete multi-surface software system bridging web portals, mobile access, and self-hosted infrastructure.',
    highlight: {
      badge: 'Institutional Platform',
      title: 'Unified 7-Role Grievance Governance for KCG College of Technology',
      detail:
        'Consolidated student filing, committee screening, domain investigations, SLA monitoring, Ombudsman appeals, and Principal oversight into one containerized architecture.',
    },
    outcomes: [
      'Delivered dedicated role workflows spanning Student, Operator, Domain Officer, Committee Authority, Principal, Ombudsman, and System Admin.',
      'Architected a normalized PostgreSQL schema spanning ~50+ relational tables with full action auditability.',
      'Integrated MinIO object storage and Socket.IO real-time notifications across React web and Flutter mobile (SpeakUp KCG).',
      'Packaged frontend, backend, and Nginx reverse proxy via Docker Compose for repeatable Ubuntu Server deployment.',
    ],
  },

  repositories: {
    id: 'repositories',
    heading: 'Source code & confidentiality.',
    description:
      'KCG GRS is proprietary institutional software developed for KCG College of Technology.',
    accessNote:
      'Source code and institutional configuration details are maintained in private repositories and restricted to protect student data and institutional governance.',
    items: [
      {
        name: 'kcg-grs-production',
        description:
          'Private monorepo housing the React frontend, Node.js/Express API, Nginx configuration, and Docker Compose orchestration.',
        visibility: 'Private',
      },
      {
        name: 'SpeakUp KCG (Mobile)',
        description:
          'Private Flutter mobile companion repository integrated with the core REST and notification services.',
        visibility: 'Private',
      },
    ],
  },

  demoDocs: {
    id: 'demo',
    heading: 'Demo & access guidelines.',
    description:
      'Public demonstrations are limited to approved, anonymized walkthroughs without live student records.',
    items: [
      {
        label: 'Web Portal',
        title: 'Institutional Deployment',
        detail: 'Operated on institutional infrastructure for authorized campus users and committees.',
        status: 'Institutional Access',
      },
      {
        label: 'Architecture Docs',
        title: 'Technical & RBAC Specification',
        detail: 'Documented role matrix, grievance lifecycle, and Dockerized Nginx/PostgreSQL/MinIO topology.',
        status: 'Summarized Above',
      },
      {
        label: 'Walkthrough',
        title: 'Guided Demonstration',
        detail: 'Available on request during technical interviews using sanitized sample data.',
        status: 'On Request',
      },
    ],
  },

  related: {
    id: 'related',
    heading: 'Explore related engineering work.',
    description: 'Other systems involving multi-user interfaces, real-time sync, or full-stack APIs.',
    items: [
      {
        name: 'BusBro',
        category: 'Real-Time Campus Systems',
        summary: 'Three-app campus transit ecosystem with self-hosted maps, ETA routing, and WebSockets.',
        href: '/projects/busbro',
        accent: 'sky',
      },
      {
        name: 'Tymer',
        category: 'Full-Stack Productivity',
        summary: 'Dockerized task & timer system with Google Calendar sync and PostgreSQL.',
        href: '/projects/tymer',
        accent: 'emerald',
      },
      {
        name: 'PolicyBot',
        category: 'Conversational AI UI',
        summary: 'Evidence-grounded policy exploration frontend presented at All India AI Summit 2026.',
        href: '/projects/policybot',
        accent: 'amber',
      },
    ],
  },

  nav: {
    prev: { label: 'All Projects', href: '/projects' },
    next: { label: 'BusBro – Campus Bus System', href: '/projects/busbro' },
  },
}
