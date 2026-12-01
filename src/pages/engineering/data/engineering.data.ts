export type Accent = 'indigo' | 'sky' | 'emerald' | 'fuchsia' | 'amber' | 'violet'
export type AreaKind = 'frontend' | 'backend' | 'database' | 'ai' | 'devops' | 'system'

export interface AreaProject {
  name: string
  text: string
  href: string
}

export interface EngineeringArea {
  id: string
  short: string
  number: string
  kind: AreaKind
  accent: Accent
  title: string
  heading: string
  paragraphs: string[]
  techLabel?: string
  tech?: string[]
  workLabel: string
  work: string[]
  projectsLabel: string
  projects: AreaProject[]
  cta: { label: string; href: string }
}

const GITHUB_URL = 'https://github.com/raji-s-dev'

/*
 * CONTENT TO VERIFY BEFORE PUBLISHING (from your plan):
 *  - Database: add indexing / query optimisation / migrations only if actually used.
 *  - AI & ML: add the exact ML framework and AI/LLM services (PolicyBot, ICD-10).
 *  - DevOps: add hosting/monitoring/SSL/CI-CD only if used; add SA Building Solutions
 *    deployment responsibilities once confirmed.
 */
const areas: EngineeringArea[] = [
  {
    id: 'frontend',
    short: 'Frontend',
    number: '01',
    kind: 'frontend',
    accent: 'indigo',
    title: 'Frontend Engineering',
    heading: 'Building interfaces people can actually use.',
    paragraphs: [
      'I enjoy turning ideas and requirements into interfaces that are clear, responsive and easy to work with.',
      'My frontend work involves more than making things look good. I focus on how components fit together, how data flows through an application and how the interface communicates with the backend.',
      'I’ve worked with React and TypeScript to build application interfaces, dashboards and user-facing features. I’ve also explored Flutter for mobile application development.',
    ],
    techLabel: 'Technologies I’ve worked with',
    tech: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'HTML & CSS', 'Tailwind CSS', 'Flutter'],
    workLabel: 'Things I’ve worked on',
    work: [
      'Building reusable UI components.',
      'Developing dashboards and multi-page applications.',
      'Connecting frontend interfaces with backend APIs.',
      'Managing application state and user interactions.',
      'Building responsive layouts.',
      'Developing mobile interfaces using Flutter.',
    ],
    projectsLabel: 'Projects where this comes together',
    projects: [
      { name: 'KCG Grievance Redressal System', text: 'Multiple interfaces for students, committees and administrators.', href: '/projects/kcg-grs' },
      { name: 'BusBro', text: 'Student and driver applications with an administrative dashboard.', href: '/projects/busbro' },
      { name: 'GPAmate', text: 'A React and TypeScript application for academic document processing.', href: '/projects/gpamate' },
      { name: 'Tymer', text: 'A task management application.', href: '/projects/tymer' },
    ],
    cta: { label: 'Explore these projects →', href: '/projects' },
  },
  {
    id: 'backend',
    short: 'Backend',
    number: '02',
    kind: 'backend',
    accent: 'sky',
    title: 'Backend Engineering',
    heading: 'Making the application work behind the scenes.',
    paragraphs: [
      'The backend is where much of an application’s actual behaviour comes together.',
      'I enjoy working with APIs, authentication, business logic and the communication between different parts of an application.',
      'I’ve mainly worked with Node.js and Express, along with Python and FastAPI. Through my projects, I’ve worked on building APIs, connecting services, handling application data and integrating different frontend applications with backend systems.',
    ],
    techLabel: 'Technologies I’ve worked with',
    tech: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs', 'JavaScript', 'TypeScript'],
    workLabel: 'Things I’ve worked on',
    work: [
      'Developing backend APIs.',
      'Implementing application workflows and business logic.',
      'Handling authentication and user access.',
      'Connecting frontend applications with backend services.',
      'Integrating external services.',
      'Handling file uploads and processing.',
      'Building backend functionality for multi-user applications.',
    ],
    projectsLabel: 'Projects where this comes together',
    projects: [
      { name: 'KCG Grievance Redressal System', text: 'Backend functionality supporting multiple application modules and user roles.', href: '/projects/kcg-grs' },
      { name: 'BusBro', text: 'Backend services connecting student, driver and admin applications.', href: '/projects/busbro' },
      { name: 'Tymer', text: 'APIs for task management and Google OAuth integration.', href: '/projects/tymer' },
      { name: 'GPAmate', text: 'FastAPI backend for document processing and OCR integration.', href: '/projects/gpamate' },
      { name: 'BLIND', text: 'FastAPI backend connected to an AI-based detection workflow.', href: '/projects/blind' },
    ],
    cta: { label: 'Explore these projects →', href: '/projects' },
  },
  {
    id: 'database',
    short: 'Database',
    number: '03',
    kind: 'database',
    accent: 'emerald',
    title: 'Database Engineering',
    heading: 'Thinking about how application data is organised.',
    paragraphs: [
      'Almost every application I build needs to store, retrieve and manage information.',
      'I enjoy working with databases and understanding how application data should be structured. I’ve mainly worked with PostgreSQL, including database design, queries, relationships and connecting databases with backend applications.',
      'I also like understanding how data moves through an application and how different modules depend on the same information.',
    ],
    techLabel: 'Technologies I’ve worked with',
    tech: ['PostgreSQL', 'SQL', 'Relational Database Design', 'Database Integration'],
    workLabel: 'Things I’ve worked on',
    work: [
      'Designing relational database structures.',
      'Writing SQL queries.',
      'Working with joins, aggregations and filtering.',
      'Connecting PostgreSQL with backend applications.',
      'Managing application data across different modules.',
      'Working with database backups and restoration.',
    ],
    projectsLabel: 'Projects where this comes together',
    projects: [
      { name: 'KCG Grievance Redressal System', text: 'PostgreSQL-backed institutional application.', href: '/projects/kcg-grs' },
      { name: 'BusBro', text: 'Data management for users, buses, drivers and routes.', href: '/projects/busbro' },
      { name: 'Tymer', text: 'Database-backed task management and user data.', href: '/projects/tymer' },
    ],
    cta: { label: 'Explore these projects →', href: '/projects' },
  },
  {
    id: 'ai-ml',
    short: 'AI & ML',
    number: '04',
    kind: 'ai',
    accent: 'fuchsia',
    title: 'AI & Machine Learning',
    heading: 'Exploring what AI can do in real applications.',
    paragraphs: [
      'I’ve explored AI and machine learning through projects involving text classification, computer vision, OCR and conversational applications.',
      'What interests me most is finding practical ways to use these technologies to solve a problem. I’ve worked with pre-trained models and explored model development as part of machine learning projects.',
      'These experiences have also helped me understand that building an AI application involves more than choosing a model. The surrounding application, data processing and integration matter too.',
    ],
    techLabel: 'Technologies and tools I’ve worked with',
    tech: ['Python', 'FastAPI', 'PaddleOCR', 'NudeNet'],
    workLabel: 'Areas I’ve explored',
    work: [
      'Optical Character Recognition (OCR).',
      'Text classification.',
      'Deep learning.',
      'Computer vision.',
      'AI-powered chat applications.',
      'Model integration and inference.',
      'Processing model outputs for application use.',
    ],
    projectsLabel: 'Projects where this comes together',
    projects: [
      { name: 'GPAmate', text: 'Academic document processing using PaddleOCR.', href: '/projects/gpamate' },
      { name: 'ICD-10 Classification', text: 'Deep residual MLP and asymmetric loss for medical text classification.', href: '/projects/icd10-classification' },
      { name: 'BLIND', text: 'Explicit-content detection using NudeNet.', href: '/projects/blind' },
      { name: 'PolicyBot', text: 'Conversational AI application developed during my Buddi AI internship.', href: '/projects/policybot' },
    ],
    cta: { label: 'Explore these projects →', href: '/projects' },
  },
  {
    id: 'devops',
    short: 'DevOps',
    number: '05',
    kind: 'devops',
    accent: 'amber',
    title: 'DevOps & Infrastructure',
    heading: 'Getting applications running beyond my local machine.',
    paragraphs: [
      'I don’t want my work to stop at an application that runs only on my laptop. I also enjoy understanding how applications are deployed, hosted and maintained.',
      'Through my project work, I’ve gained practical experience with Linux environments, Docker, Nginx, server configuration and deployment workflows.',
      'I’ve worked on self-hosting applications and connecting the different services needed to run them.',
    ],
    techLabel: 'Technologies and tools I’ve worked with',
    tech: ['Linux', 'Docker', 'Docker Compose', 'Nginx', 'Git & GitHub', 'PostgreSQL', 'MinIO'],
    workLabel: 'Things I’ve worked on',
    work: [
      'Setting up application environments.',
      'Containerising services using Docker.',
      'Managing application deployment.',
      'Configuring Nginx.',
      'Working with Linux servers.',
      'Setting up and maintaining databases.',
      'Managing file storage services.',
      'Working with backups and restoration.',
    ],
    projectsLabel: 'Projects where this comes together',
    projects: [
      { name: 'KCG Grievance Redressal System', text: 'Deployment and infrastructure work for an institutional application.', href: '/projects/kcg-grs' },
    ],
    cta: { label: 'Explore these projects →', href: '/projects' },
  },
  {
    id: 'system-design',
    short: 'Architecture',
    number: '06',
    kind: 'system',
    accent: 'violet',
    title: 'System Design & Architecture',
    heading: 'Understanding how all the pieces fit together.',
    paragraphs: [
      'As I build larger applications, I find myself thinking beyond individual features.',
      'How should different modules communicate? Where should a particular responsibility live? How should user access be managed? How do we keep the frontend, backend and database working together? These are questions I enjoy exploring while building software.',
      'My experience so far has mainly come from working on complete applications with multiple modules, different user roles and connected services. I’m continuing to improve my understanding of system design and the decisions involved in building reliable software.',
    ],
    workLabel: 'Areas I’ve worked with or explored',
    work: [
      'Full-stack application architecture.',
      'Client-server communication.',
      'REST API design.',
      'Role-Based Access Control (RBAC).',
      'Modular application structure.',
      'Real-time communication.',
      'Database relationships.',
      'Service integration.',
      'Application deployment architecture.',
    ],
    projectsLabel: 'Projects where this comes together',
    projects: [
      { name: 'KCG Grievance Redressal System', text: 'Multiple interfaces, role-based access and shared backend services.', href: '/projects/kcg-grs' },
      { name: 'BusBro', text: 'Mobile and web applications connected through backend services and real-time communication.', href: '/projects/busbro' },
      { name: 'Tymer', text: 'A frontend, backend, database and authentication workflow.', href: '/projects/tymer' },
      { name: 'GPAmate', text: 'A frontend connected to an OCR processing backend.', href: '/projects/gpamate' },
    ],
    cta: { label: 'Explore these projects →', href: '/projects' },
  },
]

export const engineeringData = {
  hero: {
    id: 'hero',
    eyebrow: 'Engineering',
    title: 'I enjoy understanding how the whole thing works.',
    paragraphs: [
      'Building software isn’t just about writing code for a screen. There’s a lot happening behind it — how the interface communicates with the backend, how data is stored, how different services connect and how everything runs once the application is deployed.',
      'I enjoy working across these different parts of software development. I’ve built frontend interfaces, developed backend services, worked with databases, explored AI and machine learning, and handled deployment and infrastructure.',
      'This page is a look at the engineering areas I’ve explored and the practical work I’ve done with them.',
    ],
    jumpLabel: 'Jump to an area',
    layers: [
      { label: 'Interface', caption: 'React · TypeScript · Flutter', accent: 'indigo' as Accent },
      { label: 'API & logic', caption: 'Node.js · Express · FastAPI', accent: 'sky' as Accent },
      { label: 'Data', caption: 'PostgreSQL · SQL', accent: 'emerald' as Accent },
      { label: 'Intelligence', caption: 'OCR · NLP · Computer vision', accent: 'fuchsia' as Accent },
      { label: 'Infrastructure', caption: 'Linux · Docker · Nginx', accent: 'amber' as Accent },
    ],
  },

  areas,

  approach: {
    id: 'approach',
    eyebrow: 'How I approach engineering',
    heading: 'I like understanding the complete picture.',
    paragraphs: [
      'When I work on an application, I don’t want to focus only on the particular feature I’m building.',
      'I try to understand what the application is supposed to do, who will use it and how the different parts connect.',
      'That usually means looking at the interface, backend, database and deployment together. It also means learning new tools when a project requires them.',
      'I’m still growing as an engineer, and there are many areas I want to explore further. I believe the best way to improve is to keep building, understand the problems behind the technology and learn from the things that don’t work the first time.',
    ],
    lensLabel: 'Looked at together',
    lenses: ['Interface', 'Backend', 'Database', 'Deployment'],
  },

  next: {
    id: 'next',
    eyebrow: 'What’s next',
    heading: 'What I’m focusing on next.',
    paragraphs: [
      'I want to become stronger at building reliable software systems.',
      'I’m particularly interested in improving my understanding of backend engineering, database design, system design, performance and the engineering practices used in production applications.',
      'I also want to keep exploring AI and learn how to integrate intelligent features into useful software products.',
      'There is always something new to learn, and that’s one of the things I enjoy about software engineering.',
    ],
    focus: [
      { glyph: '◨', label: 'Backend engineering' },
      { glyph: '◫', label: 'Database design' },
      { glyph: '◉', label: 'System design' },
      { glyph: '↯', label: 'Performance' },
      { glyph: '◩', label: 'Production engineering practices' },
      { glyph: '◈', label: 'Integrating AI into products' },
    ],
  },

  explore: {
    id: 'explore-my-work',
    eyebrow: 'Explore my work',
    heading: 'The projects tell the story best.',
    paragraphs: ['The best way to understand my engineering experience is to look at the projects themselves.'],
    links: [
      { label: 'Explore All Projects →', href: '/projects', variant: 'primary' as const },
      { label: 'View My GitHub ↗', href: GITHUB_URL, variant: 'ghost' as const },
      { label: 'Get in Touch', href: '/contact', variant: 'ghost' as const },
    ],
  },

  rail: [
    { id: 'hero', label: 'Intro' },
    ...areas.map((a) => ({ id: a.id, label: a.short })),
    { id: 'approach', label: 'Approach' },
    { id: 'next', label: 'Next' },
    { id: 'explore-my-work', label: 'Explore' },
  ],
}