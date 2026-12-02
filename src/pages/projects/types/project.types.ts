export type ProjectAccent =
  | 'indigo'
  | 'sky'
  | 'fuchsia'
  | 'emerald'
  | 'amber'
  | 'violet'
  | 'cyan'

export type ProjectCategoryId = 'all' | 'full-stack' | 'ai-ml' | 'systems'

export type ProjectVisualKind =
  | 'kcg-grs'
  | 'busbro'
  | 'gpamate'
  | 'tymer'
  | 'policybot'
  | 'icd10'
  | 'blind'

export interface ProjectActionLink {
  label: string
  href: string
  variant?: 'primary' | 'ghost'
  external?: boolean
}

export interface ProjectMetaFact {
  label: string
  value: string
}

export interface ProjectMetric {
  label: string
  value: string
}

export interface GalleryScreenItem {
  id: string
  label: string
  title: string
  caption: string
  highlights: string[]
  imageSrc?: string
  imageAlt?: string
}

export interface ProblemPoint {
  title: string
  detail: string
}

export interface RoleContribution {
  area: string
  detail: string
}

export interface FeatureItem {
  title: string
  tag?: string
  description: string
  points?: string[]
}

export interface ArchitectureNode {
  name: string
  role: string
  tech?: string
}

export interface ArchitectureLayer {
  layer: string
  nodes: ArchitectureNode[]
}

export interface ArchitectureFlowStep {
  step: string
  title: string
  detail: string
}

export interface TechStackRow {
  area: string
  technologies: string[]
}

export interface ImplementationTopic {
  title: string
  detail: string
}

export interface EngineeringChallengeItem {
  challenge: string
  approach: string
  outcome: string
}

export interface ComparisonRow {
  label: string
  baseline: string
  current: string
}

export interface RepositoryEntry {
  name: string
  description: string
  href?: string
  visibility: 'Public' | 'Private' | 'Pending'
}

export interface DemoResourceItem {
  label: string
  title: string
  detail: string
  href?: string
  status: string
}

export interface RelatedProjectItem {
  name: string
  category: string
  summary: string
  href: string
  accent: ProjectAccent
}

export interface ProjectCaseStudyData {
  slug: string
  number: string
  name: string
  shortName: string
  category: string
  accent: ProjectAccent
  visualKind: ProjectVisualKind
  badges: string[]

  overview: {
    id: string
    eyebrow: string
    headline: string
    paragraphs: string[]
    actions: ProjectActionLink[]
    facts: ProjectMetaFact[]
    metrics?: ProjectMetric[]
  }

  gallery: {
    id: string
    heading: string
    description: string
    note: string
    screens: GalleryScreenItem[]
  }

  problem: {
    id: string
    heading: string
    description: string
    paragraphs: string[]
    points: ProblemPoint[]
  }

  goals: {
    id: string
    heading: string
    description: string
    items: string[]
  }

  role: {
    id: string
    heading: string
    roleTitle: string
    summary: string
    ownershipNote?: string
    contributions: RoleContribution[]
  }

  features: {
    id: string
    heading: string
    description: string
    items: FeatureItem[]
  }

  architecture: {
    id: string
    heading: string
    description: string
    layers: ArchitectureLayer[]
    flowTitle: string
    flowSteps: ArchitectureFlowStep[]
    diagramImageSrc?: string
    diagramImageAlt?: string
    diagramCaption?: string
    note?: string
  }

  techStack: {
    id: string
    heading: string
    description: string
    rows: TechStackRow[]
  }

  implementation: {
    id: string
    heading: string
    description: string
    topics: ImplementationTopic[]
  }

  challenges: {
    id: string
    heading: string
    description: string
    items: EngineeringChallengeItem[]
  }

  results: {
    id: string
    heading: string
    description: string
    highlight?: {
      badge: string
      title: string
      detail: string
    }
    outcomes: string[]
    comparison?: {
      title: string
      columns: [string, string, string]
      rows: ComparisonRow[]
    }
  }

  repositories: {
    id: string
    heading: string
    description: string
    accessNote?: string
    items: RepositoryEntry[]
  }

  demoDocs: {
    id: string
    heading: string
    description: string
    items: DemoResourceItem[]
    note?: string
  }

  related: {
    id: string
    heading: string
    description: string
    items: RelatedProjectItem[]
  }

  nav: {
    prev?: { label: string; href: string }
    next?: { label: string; href: string }
  }
}
