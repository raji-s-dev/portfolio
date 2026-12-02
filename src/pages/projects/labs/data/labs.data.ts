import type { ProjectAccent } from '../../types/project.types'

export interface LabProjectCardItem {
  number: string
  name: string
  category: string
  summary: string
  technologies: string[]
  accent: ProjectAccent
  liveUrl?: string
  repoUrl?: string
  statusNote: string
}

export const labsData = {
  intro: {
    id: 'labs-intro',
    eyebrow: 'Projects / Labs · /projects/labs',
    heading: 'Not everything starts as a big project.',
    paragraphs: [
      'Some of the things I build are smaller experiments. I use them to try an idea, understand a technology, or solve a problem that interests me.',
      'They may not all have a full case study, but each one gives me a chance to learn something and build something useful.',
    ],
    actions: [
      { label: '← Back to All Projects', href: '/projects', variant: 'ghost' as const },
      { label: 'Visit GitHub ↗', href: 'https://github.com/raji-s-dev', variant: 'primary' as const },
    ],
    aside: {
      eyebrow: 'Labs Index',
      items: [
        { label: 'Format', value: 'Focused prototypes, utilities & web builds' },
        { label: 'Focus', value: 'Rapid experimentation & practical problem solving' },
        { label: 'Featured Builds', value: '05 listed experiments & client web work' },
      ],
    },
  },

  cards: {
    id: 'labs-projects',
    eyebrow: '01 · Experiments & Utilities',
    heading: 'Smaller builds and explorations.',
    description:
      'Focused projects exploring data analytics, spatial utilities, estimation tools, and live web development.',
    items: [
      {
        number: '01',
        name: 'SA Building Solutions',
        category: 'Website Development',
        summary:
          'Production business website built for SA Building Solutions to showcase company services, capabilities, and online presence.',
        technologies: ['Web Frontend', 'Responsive Design', 'Production Deployment'],
        accent: 'indigo',
        liveUrl: 'https://www.sabuildingsolutions.in/',
        statusNote: 'Live production website',
      },
      {
        number: '02',
        name: 'YouTube Shorts Analytics',
        category: 'Data · Analytics',
        summary:
          'Analytics-focused experiment exploring short-form video metrics, engagement signals, and structured performance insights.',
        technologies: ['Data Processing', 'Analytics'],
        accent: 'fuchsia',
        statusNote: 'Repository & stack breakdown pending confirmation',
      },
      {
        number: '03',
        name: 'BusRouteBuilder',
        category: 'Mapping · Utility',
        summary:
          'Utility tool designed to create, structure, and organize campus bus routes and stop sequences.',
        technologies: ['Mapping', 'Route Utility'],
        accent: 'sky',
        statusNote: 'Repository & stack breakdown pending confirmation',
      },
      {
        number: '04',
        name: 'Noise Conflict Estimator',
        category: 'Analysis · Estimation Tool',
        summary:
          'Experimental estimator built to model and evaluate potential noise overlap or conflict scenarios from structured inputs.',
        technologies: ['Modeling', 'Utility'],
        accent: 'amber',
        statusNote: 'Repository & stack breakdown pending confirmation',
      },
      {
        number: '05',
        name: 'Nutri',
        category: 'Prototype · Utility',
        summary:
          'Lightweight prototype exploring nutrition-oriented tracking and practical utility workflows.',
        technologies: ['Application Prototype'],
        accent: 'emerald',
        statusNote: 'Repository & stack breakdown pending confirmation',
      },
    ] as LabProjectCardItem[],
  },

  closing: {
    id: 'labs-closing',
    eyebrow: '02 · Keep Exploring',
    heading: 'Small experiments fuel bigger systems.',
    paragraphs: [
      "I don't think every project needs to become a full product to be worth building. Sometimes a small experiment is enough to learn something new.",
      'You can find more of my repositories, experiments, and active code on GitHub.',
    ],
    links: [
      { label: 'Visit My GitHub ↗', href: 'https://github.com/raji-s-dev', variant: 'primary' as const },
      { label: 'Explore Featured Case Studies →', href: '/projects', variant: 'ghost' as const },
    ],
  },

  nav: {
    prev: { label: 'All Featured Projects', href: '/projects' },
    next: { label: 'Engineering Capabilities', href: '/engineering' },
  },
}
