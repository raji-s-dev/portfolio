export type ContactChannelKind = 'email' | 'phone' | 'location'
export type SocialPlatformKind = 'github' | 'linkedin' | 'leetcode'

export interface ContactDetailItem {
  id: ContactChannelKind
  label: string
  value: string
  href?: string
  copyValue?: string
  helper: string
  featured?: boolean
}

export interface SocialLinkItem {
  id: SocialPlatformKind
  name: string
  description: string
  ctaLabel: string
  href: string
  handle: string
}

export interface ContactSubjectOption {
  label: string
  value: string
}

const EMAIL = 'rajisivappragasam@gmail.com'
const PHONE = '+91 8015479228'
const PHONE_HREF = 'tel:+918015479228'
const LOCATION = 'Chennai, Tamil Nadu, India'
const GITHUB_URL = 'https://github.com/raji-s-dev'
const LINKEDIN_URL = 'https://www.linkedin.com/in/raji-s-developer/'
// Replace with your external LeetCode profile URL when ready (e.g. 'https://leetcode.com/u/your-handle/')
const LEETCODE_URL = '/activity/leetcode'

export const contactData = {
  email: EMAIL,
  // Set VITE_CONTACT_FORM_ENDPOINT (e.g. Formspree / Web3Forms / API route) to enable direct form POST
  formEndpoint: (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined) ?? '',

  hero: {
    id: 'contact-hero',
    eyebrow: 'Connect · /contact',
    status: 'Open to opportunities & collaborations',
    heading: "Let's Connect.",
    paragraphs: [
      "I'm always open to connecting with people, discussing ideas and exploring new opportunities.",
      "If you're looking for a developer, have a project in mind or just want to say hello, feel free to reach out.",
    ],
    primaryEmailLabel: 'Email Directly',
    copyEmailLabel: 'Copy Email',
    asideFacts: [
      { label: 'Primary Email', value: EMAIL },
      { label: 'Based In', value: LOCATION },
      { label: 'Timezone', value: 'IST (UTC +05:30)' },
    ],
  },

  details: {
    id: 'contact-details',
    eyebrow: '01 · Direct Channels',
    heading: 'Reach out directly.',
    description:
      'Email is the fastest way to reach me. Copy any contact detail in one click or open it directly.',
    items: [
      {
        id: 'email',
        label: 'Email',
        value: EMAIL,
        href: `mailto:${EMAIL}`,
        copyValue: EMAIL,
        helper: 'Preferred for roles, projects & detailed inquiries',
        featured: true,
      },
      {
        id: 'phone',
        label: 'Phone',
        value: PHONE,
        href: PHONE_HREF,
        copyValue: PHONE,
        helper: 'Available for scheduled calls & quick conversations',
      },
      {
        id: 'location',
        label: 'Location',
        value: LOCATION,
        helper: 'Open to remote & on-site opportunities',
      },
    ] as ContactDetailItem[],
  },

  online: {
    id: 'find-me-online',
    eyebrow: '02 · Find Me Online',
    heading: 'Elsewhere on the web.',
    description: 'Explore my code, professional background, and problem-solving practice.',
    links: [
      {
        id: 'github',
        name: 'GitHub',
        description: 'My projects and code',
        ctaLabel: 'Visit',
        href: GITHUB_URL,
        handle: '@raji-s-dev',
      },
      {
        id: 'linkedin',
        name: 'LinkedIn',
        description: 'Professional profile and updates',
        ctaLabel: 'Visit',
        href: LINKEDIN_URL,
        handle: '/in/raji-s-developer',
      },
      {
        id: 'leetcode',
        name: 'LeetCode',
        description: 'Problem-solving practice',
        ctaLabel: 'Visit',
        href: LEETCODE_URL,
        handle: 'Algorithms & DSA',
      },
    ] as SocialLinkItem[],
  },

  form: {
    id: 'contact-form',
    eyebrow: '03 · Send a Message',
    heading: 'Have something in mind?',
    description: "Send me a message. I'll get back to you as soon as I can.",
    quickTopics: [
      { label: 'Job Opportunity', value: 'Job Opportunity' },
      { label: 'Software Project', value: 'Software Project Inquiry' },
      { label: 'Collaboration', value: 'Collaboration Idea' },
      { label: 'Just Saying Hello', value: 'Hello from your portfolio' },
    ] as ContactSubjectOption[],
    fields: {
      name: {
        label: 'Name',
        placeholder: 'Your name',
      },
      email: {
        label: 'Email',
        placeholder: 'you@example.com',
      },
      subject: {
        label: 'Subject',
        placeholder: 'What is this regarding?',
      },
      message: {
        label: 'Message',
        placeholder: 'Tell me about your idea, role, or timeline...',
      },
    },
    submitLabel: 'Send Message',
    submittingLabel: 'Sending...',
  },

  closing: {
    id: 'contact-closing',
    heading: 'Thanks for stopping by!',
    description:
      'I appreciate you taking the time to explore my work. Looking forward to hearing from you.',
    actions: [
      { label: 'Explore Projects →', href: '/projects', variant: 'ghost' as const },
      { label: 'Back to Home', href: '/', variant: 'ghost' as const },
    ],
  },
}
