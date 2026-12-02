import type { ProjectCaseStudyData } from '../../types/project.types'

export const policybotData: ProjectCaseStudyData = {
  slug: 'policybot',
  number: '05',
  name: 'PolicyBot – Policy Exploration Platform',
  shortName: 'PolicyBot',
  category: 'AI · Conversational UI · Buddi AI Internship',
  accent: 'amber',
  visualKind: 'policybot',
  badges: ['All India AI Summit 2026', 'Buddi AI Internship'],

  overview: {
    id: 'overview',
    eyebrow: '01 · Project Overview',
    headline: 'An evidence-first conversational interface for exploring complex government and institutional policy documents.',
    paragraphs: [
      'PolicyBot enables users to ask questions in plain language and receive structured explanations grounded directly in official policy documents—complete with verifiable source citations.',
      'Developed during my Software Development Internship at Buddi AI (December 2025 – January 2026) and showcased at the All India AI Summit 2026, my ownership centered on designing and engineering the complete Next.js, React, and TypeScript frontend experience.',
    ],
    actions: [
      {
        label: 'Launch Live Platform',
        href: 'https://cerai.iitm.ac.in/policybot/',
        variant: 'primary',
        external: true,
      },
      {
        label: 'View Frontend Repo',
        href: 'https://github.com/raji-s-dev/Policybot---UI-UX',
        variant: 'ghost',
        external: true,
      },
    ],
    facts: [
      { label: 'Type', value: 'Conversational AI Policy Exploration Platform' },
      { label: 'Organization', value: 'Buddi AI (Internship · Dec 2025 – Jan 2026)' },
      { label: 'My Role', value: 'UI/UX Developer & Frontend Engineer' },
      { label: 'Frontend Stack', value: 'Next.js, React, TypeScript, Tailwind CSS' },
      { label: 'Showcase Event', value: 'All India AI Summit 2026' },
      { label: 'Live Platform', value: 'cerai.iitm.ac.in/policybot' },
    ],
    metrics: [
      { label: 'Internship', value: 'Buddi AI' },
      { label: 'Summit Showcase', value: 'AI Summit 2026' },
      { label: 'Frontend Focus', value: 'Next.js · TS' },
    ],
  },

  gallery: {
    id: 'gallery',
    heading: 'Clarity-driven policy navigation and citation UX.',
    description:
      'Interface views engineered to reduce cognitive load while keeping source citations front and center.',
    note: 'Live platform is accessible at cerai.iitm.ac.in/policybot/; approved public policy screenshot captures can be slotted in below.',
    screens: [
      {
        id: 'landing-notebooks',
        label: 'Policy Notebooks',
        title: 'Landing Experience & Policy Collection Discovery',
        caption:
          'Structured landing page, FAQ, and policy domain overview spanning AI Governance, Union Budget 2026–2027, and Indian Education Policy (NEP 2020).',
        highlights: [
          'Clear product positioning and guided entry into policy collections',
          'Sidebar-based notebook switcher with dynamic routing across domains',
          'Search interface for quick document discovery',
        ],
      },
      {
        id: 'chat-citations',
        label: 'Citation Chat UI',
        title: 'Conversational Thread with Inline Source Citations',
        caption:
          'Chat interface pairing distinct human and AI message blocks with formatted markdown responses, loading states, and explicit citation chips.',
        highlights: [
          'Markdown-rendered policy explanations built for scannable reading',
          'Visual source citation rendering prioritizing evidence over speculation',
          'Mobile-first responsive layout and accessible contrast hierarchy',
        ],
      },
      {
        id: 'notebook-detail',
        label: 'Document Explorer',
        title: 'Dedicated Notebook Detail & Document Context',
        caption:
          'Provides domain context and document collections alongside conversational Q&A so users always know which official text grounds an answer.',
        highlights: [
          'Dynamic routes linking policy collections and individual notebooks',
          'Modular, component-driven TypeScript design system',
          'Consistent spacing and typography across desktop and mobile viewports',
        ],
      },
    ],
  },

  problem: {
    id: 'problem',
    heading: 'Making dense government and regulatory texts approachable.',
    description:
      'Public policy documents—from national AI strategies to annual budgets—contain hundreds of dense pages that are slow to navigate manually.',
    paragraphs: [
      'Citizens, researchers, and students frequently know the practical question they want answered, yet struggle to locate the governing clause hidden across multi-part policy PDFs and formal legal language.',
      'Even when an AI system retrieves answers, presenting bare unformatted text without clear source citations erodes user trust in high-stakes policy contexts.',
    ],
    points: [
      {
        title: 'Dense, Multi-Document Collections',
        detail:
          'Frameworks like National AI Strategy, RBI FREE-AI, Union Budget, and NEP 2020 span numerous specialized sub-documents.',
      },
      {
        title: 'Trust & Verifiability Gap',
        detail:
          'Policy readers require explicit grounding and citation links back to official texts rather than opaque summaries.',
      },
      {
        title: 'Cognitive Overload on Mobile & Desktop',
        detail:
          'Long-form markdown responses and multi-document navigation easily feel cluttered without disciplined typographic hierarchy.',
      },
    ],
  },

  goals: {
    id: 'goals',
    heading: 'Evidence-first interaction design.',
    description:
      'Focused on delivering an intuitive, trustworthy frontend experience on top of the team retrieval pipeline.',
    items: [
      'Build a clean Next.js + TypeScript conversational UI supporting markdown synthesis and clear loading states.',
      'Render explicit source citations prominently so users can verify answers against official policy texts.',
      'Organize complex domains into intuitive Policy Notebooks with sidebar navigation and document search.',
      'Design a responsive, accessible UI system spanning landing, collection overviews, notebook views, and FAQ pages.',
    ],
  },

  role: {
    id: 'role',
    heading: 'Owning frontend architecture and UI/UX engineering at Buddi AI.',
    roleTitle: 'UI/UX Developer & Frontend Engineer (Intern)',
    summary:
      'During my internship at Buddi AI, I was responsible for PolicyBot’s complete frontend architecture, component design system, conversational chat UI, citation presentation, and notebook navigation.',
    ownershipNote:
      'Scope clarity: The backend retrieval pipeline, document indexing, and LLM orchestration were developed separately by the Buddi AI team; this showcase highlights my frontend engineering and UI/UX ownership.',
    contributions: [
      {
        area: 'Frontend Architecture (Next.js / TS)',
        detail:
          'Structured dynamic App/page routing across landing, policy collections, notebook details, and FAQ views.',
      },
      {
        area: 'Conversational & Citation UI',
        detail:
          'Engineered distinct human/AI message components, formatted markdown output, loading states, and citation rendering.',
      },
      {
        area: 'Policy Notebook Navigation',
        detail:
          'Built sidebar notebook switching, structured document exploration, and search filtering for policy discovery.',
      },
      {
        area: 'Design System & Summit Readiness',
        detail:
          'Implemented responsive Tailwind CSS layouts, high-contrast typography, and polished flows showcased at the All India AI Summit 2026.',
      },
    ],
  },

  features: {
    id: 'features',
    heading: 'Built for verifiable policy discovery.',
    description:
      'Combines familiar conversational ergonomics with structured document notebook browsing.',
    items: [
      {
        title: 'Conversational Policy Interface',
        tag: 'Chat UI',
        description:
          'Clean message layout distinguishing user queries from markdown-formatted AI explanations with responsive loading indicators.',
      },
      {
        title: 'Source Citation Rendering',
        tag: 'Evidence-First',
        description:
          'Highlights grounded references alongside answers so readers can verify policy claims directly.',
      },
      {
        title: 'Policy Notebook System',
        tag: 'Navigation',
        description:
          'Sidebar notebook switcher and dynamic routes organizing AI Governance, Union Budget 2026–2027, and Education Policy collections.',
      },
      {
        title: 'Landing, Collections & FAQ',
        tag: 'Product UX',
        description:
          'Guides first-time visitors through available policy domains and explains how evidence-grounded exploration works.',
      },
      {
        title: 'Mobile-First Design System',
        tag: 'Responsive',
        description:
          'Grid-based layouts, accessible contrast, and clean typographic hierarchy tailored across screen sizes.',
      },
    ],
  },

  architecture: {
    id: 'architecture',
    heading: 'Modular frontend connected to team retrieval APIs.',
    description:
      'Clean separation between the Next.js presentation layer and the separately engineered retrieval/LLM backend.',
    layers: [
      {
        layer: 'Presentation & Routing (My Ownership)',
        nodes: [
          { name: 'Next.js Page Router / Views', role: 'Landing, Collections, Notebook Details & FAQ routes', tech: 'Next.js · TypeScript' },
          { name: 'Policy Notebook Shell', role: 'Sidebar navigation & document discovery search', tech: 'React · Tailwind CSS' },
          { name: 'Chat & Citation Renderer', role: 'Message threads, markdown formatting & citation chips', tech: 'Modular UI Components' },
        ],
      },
      {
        layer: 'Retrieval & AI Backend (Team Component)',
        nodes: [
          { name: 'Retrieval & LLM Service', role: 'Policy document grounding & citation extraction (maintained separately)', tech: 'Backend AI Pipeline' },
        ],
      },
    ],
    flowTitle: 'User Exploration Flow',
    flowSteps: [
      { step: '01', title: 'Select Policy Domain', detail: 'User picks a domain (e.g., AI Governance, Union Budget, or NEP 2020) from the landing or notebook sidebar.' },
      { step: '02', title: 'Ask Natural Query', detail: 'Question submits through the conversational UI with responsive loading feedback.' },
      { step: '03', title: 'Render Grounded Answer', detail: 'Frontend formats the markdown explanation alongside interactive source citation indicators.' },
    ],
  },

  techStack: {
    id: 'stack',
    heading: 'Modern React & Next.js frontend stack.',
    description:
      'Built for maintainability, responsive layout consistency, and fast iteration.',
    rows: [
      { area: 'Framework', technologies: ['Next.js', 'React'] },
      { area: 'Language', technologies: ['TypeScript'] },
      { area: 'Styling & Design', technologies: ['Tailwind CSS', 'Component-Driven Architecture', 'Mobile-First Grid System'] },
      { area: 'Policy Domains', technologies: ['AI Governance (National AI Strategy, RBI FREE-AI)', 'Union Budget 2026–2027', 'Education Policy (NEP 2020, Samagra Shiksha)'] },
    ],
  },

  implementation: {
    id: 'implementation',
    heading: 'Frontend craft & UI architecture.',
    description:
      'Patterns used to keep complex policy responses readable and interfaces modular.',
    topics: [
      {
        title: 'Component-Driven Message & Citation System',
        detail:
          'Separated human query bubbles, AI markdown response containers, loading skeletons, and citation blocks into composable TypeScript components.',
      },
      {
        title: 'Dynamic Notebook Routing & Sidebar Sync',
        detail:
          'Connected sidebar notebook links with dynamic detail views so switching policy domains preserves clean navigation ergonomics.',
      },
      {
        title: 'Evidence-First Typographic Hierarchy',
        detail:
          'Tuned line height, spacing, headings, and contrast in Tailwind CSS to minimize cognitive fatigue when reading regulatory explanations.',
      },
    ],
  },

  challenges: {
    id: 'challenges',
    heading: 'Designing clarity for complex policy answers.',
    description:
      'Balancing rich information density with an approachable, uncluttered conversational UI.',
    items: [
      {
        challenge: 'Preventing long policy explanations and citations from overwhelming users',
        approach:
          'Applied strict typographic hierarchy, structured markdown styling, and distinct visual separation between prose answers and source citations.',
        outcome:
          'Readable, scannable responses across both desktop monitors and mobile viewports.',
      },
      {
        challenge: 'Keeping multi-collection navigation intuitive across distinct policy themes',
        approach:
          'Built a dedicated Policy Notebook sidebar paired with domain landing cards and document search.',
        outcome:
          'Visitors seamlessly move between AI Governance, Union Budget, and Education Policy notebooks.',
      },
    ],
  },

  results: {
    id: 'results',
    heading: 'Internship delivery & national summit presentation.',
    description:
      'Delivered during my internship at Buddi AI and showcased live.',
    highlight: {
      badge: 'All India AI Summit 2026',
      title: 'Presented at the All India AI Summit 2026 & Hosted Live',
      detail:
        'Built during my Software Development Internship at Buddi AI (Dec 2025 – Jan 2026) and demonstrated on the live platform hosted under IIT Madras CERAI.',
    },
    outcomes: [
      'Completed full frontend architecture and UI/UX implementation during Buddi AI internship.',
      'Presented PolicyBot at the All India AI Summit 2026.',
      'Live platform accessible at cerai.iitm.ac.in/policybot/.',
      'Open-sourced frontend UI/UX repository on GitHub for review.',
    ],
  },

  repositories: {
    id: 'repositories',
    heading: 'Frontend repository.',
    description:
      'Contains the complete Next.js, React, and TypeScript frontend implementation; backend AI services live separately.',
    items: [
      {
        name: 'Policybot---UI-UX',
        description:
          'Frontend architecture, conversational UI, notebook explorer, citation rendering, and responsive design system.',
        href: 'https://github.com/raji-s-dev/Policybot---UI-UX',
        visibility: 'Public',
      },
    ],
  },

  demoDocs: {
    id: 'demo',
    heading: 'Live platform & repository.',
    description: 'Explore PolicyBot live online or inspect the TypeScript UI codebase.',
    items: [
      {
        label: 'Live Platform',
        title: 'PolicyBot Live Deployment',
        detail: 'Hosted interactive policy exploration platform.',
        href: 'https://cerai.iitm.ac.in/policybot/',
        status: 'Live Online',
      },
      {
        label: 'Frontend Code',
        title: 'PolicyBot UI/UX Repository',
        detail: 'Next.js, TypeScript, and Tailwind CSS implementation.',
        href: 'https://github.com/raji-s-dev/Policybot---UI-UX',
        status: 'Public',
      },
      {
        label: 'Event Context',
        title: 'All India AI Summit 2026',
        detail: 'Presented during the Buddi AI internship (Dec 2025 – Jan 2026).',
        status: 'Showcased',
      },
    ],
  },

  related: {
    id: 'related',
    heading: 'Explore related engineering work.',
    description: 'Other AI-powered applications and case studies.',
    items: [
      {
        name: 'GPAmate',
        category: 'AI · OCR · Full-Stack',
        summary: 'React/TypeScript GPA extractor powered by FastAPI and GPU PaddleOCR.',
        href: '/projects/gpamate',
        accent: 'fuchsia',
      },
      {
        name: 'ICD-10 Classification',
        category: 'Machine Learning · Rank 1',
        summary: 'Deep Residual MLP achieving Rank 1 at PALS TurboTech Build Hackathon 2025.',
        href: '/projects/icd10-classification',
        accent: 'violet',
      },
      {
        name: 'KCG Grievance Redressal System',
        category: 'Institutional Systems',
        summary: 'Seven-role institutional governance platform led as Team Lead & PM.',
        href: '/projects/kcg-grs',
        accent: 'indigo',
      },
    ],
  },

  nav: {
    prev: { label: 'Tymer – Task Management', href: '/projects/tymer' },
    next: { label: 'ICD-10 Classification', href: '/projects/icd10-classification' },
  },
}
