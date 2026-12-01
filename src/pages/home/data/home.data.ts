export interface LinkItem {
  label: string
  href: string
  variant?: 'primary' | 'ghost'
}

export interface Chip {
  label: string
  href?: string
}

export interface WorkProject {
  tag: string
  name: string
  description: string
  stack: string[]
  href: string
  cta: string
  gradient: string
}

const GITHUB_URL = 'https://github.com/raji-s-dev'
const LINKEDIN_URL = 'https://www.linkedin.com/in/raji-s-developer/'
const EMAIL = 'rajisivappragasam@gmail.com'
// Put your resume at public/resume.pdf (or change this path)
const RESUME_URL = '/resume.pdf'

export const homeData = {
  /* 01 · HERO */
  hero: {
    id: 'hero',
    eyebrow: 'RAJI S. / PORTFOLIO',
    meta: ['2027 · B.Tech IT', 'Software Engineer · Chennai, India'],
    heading: 'I build software that solves real-world problems.',
    subheading:
      'From product interfaces to backend systems, intelligent applications and infrastructure.',
    intro:
      "I'm Raji, a full-stack developer focused on building complete software products. I work across frontend, backend, databases, AI and infrastructure — turning ideas into practical, working systems.",
    tags: ['Full-Stack Engineering', 'Backend Systems', 'Applied AI', 'DevOps'],
    ctas: [
      { label: 'Explore My Work ↗', href: '/projects', variant: 'primary' },
      { label: 'GitHub ↗', href: GITHUB_URL, variant: 'ghost' },
      { label: 'LinkedIn ↗', href: LINKEDIN_URL, variant: 'ghost' },
    ] as LinkItem[],
  },

  /* 02 · PROFESSIONAL IDENTITY SNAPSHOT */
  identity: {
    id: 'identity',
    eyebrow: '02 · Snapshot',
    heading: 'A little about my engineering journey.',
    blocks: [
      { label: 'Education', value: 'B.Tech Information Technology · KCG College of Technology' },
      { label: 'Graduation', value: 'Expected 2027' },
      { label: 'Professional Experience', value: 'Software Development Intern · Buddi AI' },
      { label: 'Primary Focus', value: 'Full-Stack Development, Backend Engineering & AI' },
    ],
    chips: [
      { label: 'Chennai, India' },
      { label: 'GitHub ↗', href: GITHUB_URL },
      { label: 'LinkedIn ↗', href: LINKEDIN_URL },
      { label: 'Resume ↗', href: RESUME_URL },
    ] as Chip[],
  },

  /* 03 · SELECTED ENGINEERING WORK */
  work: {
    id: 'work',
    eyebrow: '03 · Selected Work',
    heading: 'Selected Work. Real Engineering.',
    description:
      "A collection of products, systems and experiments I've worked on — from institutional platforms to AI-powered applications.",
    projects: [
      {
        tag: '01 · Flagship',
        name: 'KCG Grievance Redressal System',
        description:
          'Official institutional grievance governance platform with multi-role applications, committee portals, executive dashboard and administration.',
        stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'RBAC', 'Docker'],
        href: '/projects/kcg-grs',
        cta: 'Explore Case Study ↗',
        gradient: 'from-indigo-500/40 via-violet-500/20 to-transparent',
      },
      {
        tag: '02 · Full-Stack Systems',
        name: 'BusBro – Smart Campus Bus Management',
        description:
          'A multi-application campus transportation system with real-time tracking, driver management, emergency alerts and monitoring.',
        stack: ['Flutter', 'React', 'Node.js', 'PostgreSQL', 'WebSockets'],
        href: '/projects/busbro',
        cta: 'Explore Case Study ↗',
        gradient: 'from-sky-500/30 via-indigo-500/15 to-transparent',
      },
      {
        tag: '03 · AI Application',
        name: 'GPAmate – AI-Powered GPA Calculator',
        description:
          'Academic document processing using OCR to extract grades and automatically calculate GPA and CGPA.',
        stack: ['React', 'TypeScript', 'FastAPI', 'PaddleOCR', 'GPU'],
        href: '/projects/gpamate',
        cta: 'Explore Case Study ↗',
        gradient: 'from-fuchsia-500/30 via-violet-500/15 to-transparent',
      },
      {
        tag: '04 · Product Development',
        name: 'Tymer – Task Management Application',
        description:
          'A full-stack calendar-inspired productivity application with Google authentication and task management.',
        stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Google OAuth'],
        href: '/projects/tymer',
        cta: 'Explore Case Study ↗',
        gradient: 'from-emerald-500/25 via-teal-500/10 to-transparent',
      },
      {
        tag: '05 · AI Product Development',
        name: 'PolicyBot – AI Policy Understanding Chatbot',
        description:
          'An AI-powered policy explanation application developed during my Buddi AI internship and presented at the All India AI Summit 2026.',
        stack: ['AI Integration', 'React', 'Product Development'],
        href: '/projects/policybot',
        cta: 'Explore Case Study ↗',
        gradient: 'from-amber-500/25 via-orange-500/10 to-transparent',
      },
    ] as WorkProject[],
    cta: { label: 'Explore All Projects →', href: '/projects' },
  },

  /* 04 · ENGINEERING CAPABILITIES */
  capabilities: {
    id: 'capabilities',
    eyebrow: '04 · Capabilities',
    heading: 'More than just a tech stack.',
    description:
      'The tools, technologies and engineering disciplines I use to design, develop and deliver software.',
    groups: [
      { icon: '◧', area: 'Frontend Engineering', scope: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
      { icon: '◨', area: 'Backend Engineering', scope: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'] },
      { icon: '◫', area: 'Database Engineering', scope: ['PostgreSQL', 'SQL', 'Database Design'] },
      { icon: '◈', area: 'AI & Machine Learning', scope: ['Python', 'NLP', 'OCR', 'AI Integrations'] },
      { icon: '◩', area: 'DevOps & Infrastructure', scope: ['Docker', 'Linux', 'Nginx', 'MinIO', 'Deployments'] },
      { icon: '◉', area: 'Systems & Real-Time', scope: ['WebSockets', 'Socket.IO', 'System Architecture'] },
    ],
    cta: { label: 'Explore Engineering Expertise →', href: '/engineering' },
  },

  /* 05 · LEADERSHIP & OWNERSHIP */
  leadership: {
    id: 'leadership',
    eyebrow: '05 · Leadership',
    heading: 'Taking ownership beyond the code.',
    description:
      'Engineering is not only about implementing features. It is also about understanding requirements, making technical decisions, coordinating development and taking responsibility for the outcome.',
    project: 'KCG Grievance Redressal System',
    roles: ['Team Lead', 'Product Manager'],
    points: [
      'Multi-module platform development',
      'Requirement understanding and coordination',
      'Technical planning and system development',
    ],
    cta: { label: 'Explore Leadership & Responsibilities →', href: '/about/leadership' },
  },

  /* 06 · PROFESSIONAL EXPERIENCE */
  experience: {
    id: 'experience',
    eyebrow: '06 · Experience',
    heading: "Where I've applied my skills.",
    description:
      'Professional experiences and opportunities that have shaped my approach to software development.',
    entries: [
      {
        kind: 'Internship',
        title: 'Software Development Intern',
        org: 'Buddi AI',
        period: 'December 2025 – January 2026',
        points: [
          'Software development experience.',
          'AI-powered product development.',
          'PolicyBot project involvement.',
          'All India AI Summit 2026 presentation context.',
        ],
      },
      {
        kind: 'Ongoing',
        title: 'Academic & Independent Engineering',
        org: 'Self-driven & college projects',
        period: 'Ongoing',
        points: [
          'Institutional software development.',
          'Independent product development.',
          'Technical exploration and infrastructure.',
        ],
      },
    ],
    cta: { label: 'View Professional Experience →', href: '/experience' },
  },

  /* 07 · DEVELOPER ACTIVITY */
  activity: {
    id: 'activity',
    eyebrow: '07 · Activity',
    heading: 'Building. Learning. Improving.',
    description:
      'An overview of my ongoing development activity, problem-solving journey and professional engagement.',
    cards: [
      {
        name: 'GitHub',
        badge: 'Live data',
        text: 'Repositories, contributions, languages and recent activity.',
        cta: 'View GitHub →',
        href: GITHUB_URL,
      },
      {
        name: 'LeetCode',
        badge: 'Live data',
        text: 'Problems solved, difficulty breakdown, contests and streak.',
        cta: 'View LeetCode →',
        href: '/activity/leetcode',
      },
      {
        name: 'LinkedIn Activity',
        badge: 'Posts',
        text: 'Recent professional posts, technical updates and engineering-related content.',
        cta: 'Explore LinkedIn Activity →',
        href: '/activity/linkedin',
      },
    ],
    note: 'Numbers appear here only once the real GitHub and LeetCode integrations are connected. No placeholder statistics.',
    milestonesHeading: 'Developer Milestones',
    milestones: [
      { when: '2024', label: 'Second Prize · Nexathon 2024' },
      { when: '2025', label: '1st Place · PALS TurboTech Build Hackathon' },
      { when: '2025', label: 'Meta Front-End Developer Certificate' },
      { when: 'Dec 2025', label: 'Software Development Intern · Buddi AI' },
      { when: '2026', label: 'PolicyBot · All India AI Summit' },
    ],
    cta: { label: 'Explore Developer Activity →', href: '/activity' },
  },

  /* 08 · ACHIEVEMENTS & RECOGNITION */
  achievements: {
    id: 'achievements',
    eyebrow: '08 · Recognition',
    heading: 'Milestones worth remembering.',
    description:
      'Recognition earned through experimentation, collaboration and building solutions to real-world problems.',
    cards: [
      {
        badge: '1st Place',
        title: 'PALS TurboTech Build Hackathon 2025',
        text: 'ICD-10 Medical Text Classification',
      },
      {
        badge: '2nd Prize',
        title: 'Nexathon Intercollege Hackathon 2024',
        text: 'BLIND – Real-Time AI Content Detection',
      },
      {
        badge: 'Certification',
        title: 'Meta Front-End Developer Professional Certificate',
        text: 'Coursera · 2025',
      },
    ],
    cta: { label: 'View All Achievements →', href: '/achievements' },
  },

  /* 09 · BEYOND THE CODE */
  beyond: {
    id: 'beyond',
    eyebrow: '09 · Beyond the Code',
    heading: 'Beyond building software.',
    description:
      'Sharing what I learn, exploring new ideas and documenting my engineering journey.',
    topics: [
      'Recent LinkedIn posts',
      'Technical explorations',
      'Project announcements',
      'Learning experiences',
      'Professional updates',
    ],
    placeholder: 'Recent posts will appear here once the LinkedIn feed is connected.',
    cta: { label: 'Follow My Journey →', href: '/activity/linkedin' },
  },

  /* 10 · CONTACT & OPPORTUNITIES */
  contact: {
    id: 'contact',
    eyebrow: '10 · Contact',
    heading: 'Have an interesting problem to solve?',
    description:
      "I'm always interested in meaningful engineering challenges, collaborative projects and opportunities to build useful software.",
    actions: [
      { label: 'Get in Touch →', href: '/contact', variant: 'primary' },
      { label: 'View Resume ↗', href: RESUME_URL, variant: 'ghost' },
      { label: 'GitHub ↗', href: GITHUB_URL, variant: 'ghost' },
      { label: 'LinkedIn ↗', href: LINKEDIN_URL, variant: 'ghost' },
    ] as LinkItem[],
    details: [
      { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
      { label: 'Location', value: 'Chennai, Tamil Nadu, India' },
      { label: 'LinkedIn', value: 'linkedin.com/in/raji-s-developer/', href: LINKEDIN_URL },
      { label: 'GitHub', value: 'github.com/raji-s-dev', href: GITHUB_URL },
    ] as { label: string; value: string; href?: string }[],
  },
}