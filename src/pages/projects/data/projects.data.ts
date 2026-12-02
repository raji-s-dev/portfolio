import type {
  ProjectAccent,
  ProjectCategoryId,
  ProjectVisualKind,
} from '../types/project.types'

export interface ProjectCategoryCard {
  id: ProjectCategoryId | 'labs'
  title: string
  description: string
  countLabel: string
  accent: ProjectAccent
  href?: string
}

export interface FeaturedProjectCard {
  number: string
  slug: string
  name: string
  categoryLabel: string
  categories: ProjectCategoryId[]
  summary: string
  technologies: string[]
  accent: ProjectAccent
  visualKind: ProjectVisualKind
  badge?: string
  featured?: boolean
  href: string
  liveUrl?: string
  repoUrl?: string
  repoPrivate?: boolean
}

export const projectsData = {
  intro: {
    id: 'projects-intro',
    eyebrow: 'Projects · /projects',
    heading: "Things I've built.",
    paragraphs: [
      'I like learning by building. Some of these projects started as small ideas, some came from real institutional problems, and a few pushed me into areas I had not worked with before.',
      'Across full-stack platforms, multi-role institutional software, applied AI systems, and smaller lab experiments, each project reflects a real problem approached end to end.',
    ],
    actions: [
      { label: 'Explore Featured Work', href: '#featured-projects', variant: 'primary' as const },
      { label: 'Experiments & Labs →', href: '/projects/labs', variant: 'ghost' as const },
    ],
    snapshot: {
      eyebrow: 'Portfolio Scope',
      items: [
        { label: 'Case Studies', value: '07 Full Systems & AI Projects' },
        { label: 'Core Stack', value: 'React · TypeScript · Node.js · FastAPI · PostgreSQL' },
        { label: 'Recognitions', value: 'Rank 1 PALS 2025 · 2nd Prize Nexathon 2024 · AI Summit 2026' },
      ],
    },
  },

  categories: {
    id: 'project-categories',
    eyebrow: '01 · Domains',
    heading: 'Built across layers and disciplines.',
    description:
      'Filter featured case studies by engineering area, or jump directly into smaller prototypes and utilities in Labs.',
    items: [
      {
        id: 'full-stack',
        title: 'Full-Stack Development',
        description:
          'Applications uniting responsive user interfaces, REST APIs, authentication, and relational databases.',
        countLabel: '04 Case Studies',
        accent: 'emerald',
      },
      {
        id: 'ai-ml',
        title: 'AI & Machine Learning',
        description:
          'Applied systems involving OCR pipelines, multi-label medical NLP, computer vision, and conversational UI.',
        countLabel: '04 Case Studies',
        accent: 'fuchsia',
      },
      {
        id: 'systems',
        title: 'Systems & Applications',
        description:
          'Multi-role platforms coordinating separate mobile/web portals, real-time sockets, and self-hosted infra.',
        countLabel: '02 Case Studies',
        accent: 'indigo',
      },
      {
        id: 'labs',
        title: 'Experiments & Labs',
        description:
          'Smaller utilities, websites, and prototypes built to test ideas quickly and sharpen fundamentals.',
        countLabel: 'Explore Labs →',
        accent: 'amber',
        href: '/projects/labs',
      },
    ] as ProjectCategoryCard[],
  },

  featured: {
    id: 'featured-projects',
    eyebrow: '02 · Featured Case Studies',
    heading: 'Selected engineering work.',
    description:
      'Every featured project below has a structured 14-section case study covering architecture, implementation, engineering challenges, and outcomes.',
    filters: [
      { id: 'all', label: 'All Projects' },
      { id: 'full-stack', label: 'Full-Stack' },
      { id: 'systems', label: 'Systems' },
      { id: 'ai-ml', label: 'AI & ML' },
    ] as { id: ProjectCategoryId; label: string }[],
    items: [
      {
        number: '01',
        slug: 'kcg-grs',
        name: 'KCG Grievance Redressal System',
        categoryLabel: 'Institutional Software · Full-Stack Systems',
        categories: ['full-stack', 'systems'],
        badge: 'Flagship · Team Lead & PM',
        featured: true,
        summary:
          'Centralized grievance governance platform built for KCG College of Technology, connecting students, committee operators, domain officers, authorities, Principal, Ombudsman, and administrators through strict RBAC and audit logging.',
        technologies: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Socket.IO', 'MinIO', 'Docker', 'Nginx'],
        accent: 'indigo',
        visualKind: 'kcg-grs',
        href: '/projects/kcg-grs',
        repoPrivate: true,
      },
      {
        number: '02',
        slug: 'busbro',
        name: 'BusBro – Smart Campus Bus Management',
        categoryLabel: 'Full-Stack Development · Real-Time Systems',
        categories: ['full-stack', 'systems'],
        badge: 'Self-Hosted Architecture',
        summary:
          'Three-application campus transit ecosystem connecting Student and Driver Flutter apps with a React admin control panel, WebSocket telemetry, and self-hosted OpenFreeMap & OpenRouteService ETA routing.',
        technologies: ['Flutter', 'React', 'Node.js', 'PostgreSQL', 'WebSockets', 'OpenFreeMap'],
        accent: 'sky',
        visualKind: 'busbro',
        href: '/projects/busbro',
        repoUrl: 'https://github.com/raji-s-dev/BUSBRO---campus-bus-management-system',
      },
      {
        number: '03',
        slug: 'gpamate',
        name: 'GPAmate – AI-Powered GPA Calculator',
        categoryLabel: 'AI · OCR · Full-Stack Development',
        categories: ['full-stack', 'ai-ml'],
        badge: 'Live Demo',
        summary:
          'Privacy-first GPA & CGPA calculator for Anna University students using GPU-accelerated PaddleOCR batch extraction to parse up to 8 result PDFs or images without persistent file storage.',
        technologies: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PaddleOCR'],
        accent: 'fuchsia',
        visualKind: 'gpamate',
        href: '/projects/gpamate',
        liveUrl: 'https://gpamate.vercel.app/',
        repoUrl: 'https://github.com/raji-s-dev/gpamate-fullstack',
      },
      {
        number: '04',
        slug: 'tymer',
        name: 'Tymer – Task & Time Management',
        categoryLabel: 'Full-Stack Development · Productivity',
        categories: ['full-stack'],
        badge: 'Live Demo',
        summary:
          'Dockerized productivity application combining scheduled and on-demand countdown timers, post-completion cooldown count-up tracking, Google OAuth, and bidirectional Google Calendar sync.',
        technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Docker'],
        accent: 'emerald',
        visualKind: 'tymer',
        href: '/projects/tymer',
        liveUrl: 'https://tymer-frontend.vercel.app/',
        repoUrl: 'https://github.com/raji-s-dev/tymer-fullstack',
      },
      {
        number: '05',
        slug: 'policybot',
        name: 'PolicyBot – Policy Exploration Platform',
        categoryLabel: 'AI · Conversational UI · Internship',
        categories: ['ai-ml'],
        badge: 'All India AI Summit 2026',
        summary:
          'Evidence-first conversational frontend built during my Buddi AI internship, enabling plain-language exploration of public policy notebooks with markdown synthesis and source citations.',
        technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
        accent: 'amber',
        visualKind: 'policybot',
        href: '/projects/policybot',
        liveUrl: 'https://cerai.iitm.ac.in/policybot/',
        repoUrl: 'https://github.com/raji-s-dev/Policybot---UI-UX',
      },
      {
        number: '06',
        slug: 'icd10-classification',
        name: 'ICD-10 Multi-Label Classification',
        categoryLabel: 'Machine Learning · Medical Text Embeddings',
        categories: ['ai-ml'],
        badge: 'Rank 1 · Micro-F2 0.533',
        summary:
          'Deep Residual MLP paired with Asymmetric Loss and 10-seed threshold ensembling for multi-label medical coding, achieving Rank 1 at PALS TurboTech Build Hackathon 2025.',
        technologies: ['Python', 'PyTorch', 'Deep Residual MLP', 'Asymmetric Loss', 'scikit-learn'],
        accent: 'violet',
        visualKind: 'icd10',
        href: '/projects/icd10-classification',
        repoUrl: 'https://github.com/raji-s-dev/KAGGLE-ICD10-Classification',
      },
      {
        number: '07',
        slug: 'blind',
        name: 'BLIND – Privacy Camera Middleware',
        categoryLabel: 'AI · Computer Vision · Mobile',
        categories: ['ai-ml'],
        badge: '2nd Prize · Nexathon 2024',
        summary:
          'Offline-first mobile privacy layer combining a Flutter camera client with a local FastAPI service, NudeNet detection, and OpenCV selective blurring before video hits device storage.',
        technologies: ['Flutter', 'Python', 'FastAPI', 'NudeNet', 'OpenCV'],
        accent: 'cyan',
        visualKind: 'blind',
        href: '/projects/blind',
      },
    ] as FeaturedProjectCard[],
  },

  closing: {
    id: 'projects-closing',
    eyebrow: '03 · More Work',
    heading: 'Want to see more?',
    paragraphs: [
      "These are the larger case studies I've spent time engineering. There are also smaller experiments, utilities, and prototypes that don't need a full 14-section breakdown.",
      'Take a look at the smaller projects and explorations in my lab.',
    ],
    links: [
      { label: 'Explore Other Projects →', href: '/projects/labs', variant: 'primary' as const },
      { label: 'View Engineering Capabilities', href: '/engineering', variant: 'ghost' as const },
    ],
  },
}
