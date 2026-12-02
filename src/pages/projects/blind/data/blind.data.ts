import type { ProjectCaseStudyData } from '../../types/project.types'

export const blindData: ProjectCaseStudyData = {
  slug: 'blind',
  number: '07',
  name: 'BLIND – Blurring & Live Intelligent Nudity Detection',
  shortName: 'BLIND',
  category: 'AI · Computer Vision · Mobile Privacy',
  accent: 'cyan',
  visualKind: 'blind',
  badges: ['2nd Prize · Nexathon 2024', 'Cybersecurity Theme'],

  overview: {
    id: 'overview',
    eyebrow: '01 · Project Overview',
    headline: 'On-device camera middleware that detects and blurs explicit visual content before video ever reaches storage.',
    paragraphs: [
      'BLIND (Blurring & Live Intelligent Nudity Detection) is an offline-first privacy protection tool built by Team AURA for the Nexathon Intercollege Hackathon 2024, winning 2nd Prize in the Cybersecurity theme.',
      'Rather than attempting post-upload moderation after sensitive footage has already been saved or leaked, BLIND intercepts frames at capture time—routing them from a custom Flutter camera client through a local FastAPI inference server running NudeNet and OpenCV selective blurring before encoding.',
    ],
    actions: [
      { label: 'Explore Detection Pipeline ↓', href: '#architecture', variant: 'primary' },
      { label: 'View GitHub Profile', href: 'https://github.com/raji-s-dev', variant: 'ghost', external: true },
    ],
    facts: [
      { label: 'Type', value: 'AI Computer Vision · Mobile Privacy Middleware' },
      { label: 'Event', value: 'Nexathon Intercollege Hackathon 2024' },
      { label: 'Achievement', value: '2nd Prize Winner (Cybersecurity Theme)' },
      { label: 'Team', value: 'Team AURA (KCG College of Technology)' },
      { label: 'Stack', value: 'Flutter · Python · FastAPI · NudeNet · OpenCV' },
      { label: 'Execution Model', value: 'Offline / On-Device Frame Processing' },
    ],
    metrics: [
      { label: 'Hackathon Award', value: '2nd Prize' },
      { label: 'Privacy Guarantee', value: '100% Offline' },
      { label: 'Core Engine', value: 'NudeNet + OpenCV' },
    ],
  },

  gallery: {
    id: 'gallery',
    heading: 'Capture-time privacy filtering in action.',
    description:
      'Safe architectural schematics illustrating the capture, local detection, and selective OpenCV region-blur workflow.',
    note: 'Uses sanitized schematics to demonstrate detection regions cleanly without displaying sensitive test media.',
    screens: [
      {
        id: 'camera-layer',
        label: 'Camera Capture',
        title: 'Custom Flutter Camera Client',
        caption:
          'Captures frames directly through a custom Flutter camera interface acting as the privacy-enforcing middleware boundary.',
        highlights: [
          'Intercepts media frames prior to persistent gallery storage',
          'Streams frames locally without external cloud transmission',
          'Simple privacy-status indicators during recording',
        ],
      },
      {
        id: 'local-inference',
        label: 'NudeNet Detection',
        title: 'Local FastAPI & NudeNet Region Classification',
        caption:
          'A local Python FastAPI service inspects incoming frames using NudeNet to localize explicit bounding regions offline.',
        highlights: [
          'Pre-trained NudeNet classifier identifies sensitive regions locally',
          'Zero cloud latency or third-party upload exposure',
          'Lightweight `api_server/` + `flutter_app/` separation',
        ],
      },
      {
        id: 'opencv-blur',
        label: 'Selective Blur',
        title: 'OpenCV Region Masking & Secure Encoding',
        caption:
          'Applies targeted OpenCV blur masks strictly over flagged bounding boxes while preserving surrounding safe video context before saving.',
        highlights: [
          'Selective spatial blurring rather than blanking the entire frame',
          'Blurred output encoded and persisted safely on-device',
          'Prevents unredacted footage from ever touching disk',
        ],
      },
    ],
  },

  problem: {
    id: 'problem',
    heading: 'Stopping visual privacy violations before media is saved.',
    description:
      'Post-hoc reporting and cloud moderation only react after unauthorized or accidental explicit recordings already exist.',
    paragraphs: [
      'With ubiquitous smartphone cameras come growing risks of hidden recordings, camera misuse, and accidental exposure during live capture or video calls.',
      'Existing safety tools scan content only after files are stored locally or uploaded to remote platforms—leaving the original unredacted media exposed on the device.',
    ],
    points: [
      {
        title: 'Reactive Post-Storage Moderation',
        detail:
          'Filtering media after it has already been written to storage fails to stop initial privacy breaches.',
      },
      {
        title: 'Cloud Inference Privacy Paradox',
        detail:
          'Sending sensitive raw camera frames to external cloud APIs introduces unacceptable privacy and latency tradeoffs.',
      },
      {
        title: 'All-or-Nothing Screen Blocking',
        detail:
          'Blanking entire video streams disrupts legitimate use cases such as parental controls or live-call safety layers.',
      },
    ],
  },

  goals: {
    id: 'goals',
    heading: 'Preventative, offline-first privacy protection.',
    description:
      'Engineered during Nexathon 2024 to prove real-time capture-time redaction can operate entirely locally.',
    items: [
      'Capture camera frames cleanly inside a custom Flutter mobile interface.',
      'Run explicit-content detection locally via a Python FastAPI server using NudeNet without external cloud calls.',
      'Apply targeted OpenCV blurring strictly over detected bounding boxes before video encoding.',
      'Demonstrate practical cybersecurity utility across smartphone OEM, parental-control, and live-stream scenarios.',
    ],
  },

  role: {
    id: 'role',
    heading: 'Hackathon engineering with Team AURA.',
    roleTitle: 'Developer · Team AURA (Nexathon 2024)',
    summary:
      'Built as part of Team AURA at KCG College of Technology for Nexathon 2024 (Cybersecurity theme), connecting the Flutter capture client with the Python FastAPI + NudeNet + OpenCV backend.',
    ownershipNote:
      'Developed collaboratively with Team AURA teammates and mentors during Nexathon Intercollege Hackathon 2024.',
    contributions: [
      {
        area: 'Flutter Camera Middleware',
        detail:
          'Developed the `flutter_app/` mobile capture interface transmitting frames locally for pre-storage screening.',
      },
      {
        area: 'FastAPI Detection Server',
        detail:
          'Built the `api_server/` Python FastAPI endpoint hosting pre-trained NudeNet inference.',
      },
      {
        area: 'OpenCV Selective Blurring',
        detail:
          'Integrated bounding-box redaction in OpenCV so only flagged regions are blurred prior to secure local encoding.',
      },
      {
        area: 'Hackathon Pitch & Demo',
        detail:
          'Presented the live working capture-to-blur pipeline and cybersecurity use cases to win 2nd Prize.',
      },
    ],
  },

  features: {
    id: 'features',
    heading: 'Pre-storage detection and targeted redaction.',
    description:
      'Combines mobile capture ergonomics with local vision inference.',
    items: [
      {
        title: 'Capture-Time Frame Interception',
        tag: 'Flutter',
        description:
          'Screens frames directly during recording rather than scanning already-saved gallery files.',
      },
      {
        title: 'Offline NudeNet Inference',
        tag: 'On-Device AI',
        description:
          'Detects explicit visual regions via a local FastAPI server with zero external data leakage.',
      },
      {
        title: 'Selective OpenCV Region Blur',
        tag: 'Computer Vision',
        description:
          'Masks only detected bounding boxes while keeping safe surrounding areas clear before encoding.',
      },
      {
        title: 'Multi-Domain Cybersecurity Potential',
        tag: 'Applications',
        description:
          'Applicable across smartphone OEM privacy layers, parental controls, and real-time livestream safeguards.',
      },
    ],
  },

  architecture: {
    id: 'architecture',
    heading: 'Local mobile-to-vision pipeline.',
    description:
      'Two clean decoupled modules (`flutter_app/` and `api_server/`) communicating strictly on-device.',
    layers: [
      {
        layer: 'Capture Surface',
        nodes: [
          { name: 'Custom Camera App', role: 'Captures live frames & saves final redacted video', tech: 'Flutter' },
        ],
      },
      {
        layer: 'Local Inference & Redaction',
        nodes: [
          { name: 'Local FastAPI Server', role: 'Receives frames & orchestrates detection pipeline', tech: 'Python · FastAPI' },
          { name: 'NudeNet Detector', role: 'Predicts explicit content bounding coordinates', tech: 'NudeNet' },
          { name: 'OpenCV Blur Filter', role: 'Applies selective spatial blur before returning frame', tech: 'OpenCV' },
        ],
      },
    ],
    flowTitle: 'On-Device Capture-to-Save Pipeline',
    flowSteps: [
      { step: '01', title: 'Frame Capture', detail: 'Flutter camera captures video frames prior to persistent disk write.' },
      { step: '02', title: 'Local API Dispatch', detail: 'Frames route to the on-device Python FastAPI inference server.' },
      { step: '03', title: 'NudeNet Screening', detail: 'Pre-trained NudeNet model flags any explicit region coordinates.' },
      { step: '04', title: 'Selective Blur & Save', detail: 'OpenCV blurs flagged regions before the redacted video is safely encoded to storage.' },
    ],
  },

  techStack: {
    id: 'stack',
    heading: 'Mobile & local computer vision stack.',
    description:
      'Designed to stay lightweight enough for on-device execution.',
    rows: [
      { area: 'Mobile Client', technologies: ['Flutter (Custom Camera App)'] },
      { area: 'Local Backend', technologies: ['Python', 'FastAPI'] },
      { area: 'AI & Vision', technologies: ['NudeNet (Pre-trained)', 'OpenCV (Selective Blur)'] },
      { area: 'Architecture Pattern', technologies: ['Offline On-Device Processing'] },
    ],
  },

  implementation: {
    id: 'implementation',
    heading: 'Pipeline structure & modular separation.',
    description:
      'Split cleanly between mobile camera capture (`flutter_app/`) and Python inference (`api_server/`).',
    topics: [
      {
        title: 'Pre-Storage Interception Boundary',
        detail:
          'Unlike gallery cleaners, frames pass through detection and optional OpenCV blurring before final video encoding writes to device storage.',
      },
      {
        title: 'Local FastAPI + NudeNet Integration',
        detail:
          'Wrapped NudeNet inside a local FastAPI endpoint (`api_server/`) returning region coordinates cleanly decoupled from the Flutter UI.',
      },
      {
        title: 'Region-Specific OpenCV Masking',
        detail:
          'Applies localized Gaussian/pixel blur strictly to bounding coordinates returned by NudeNet rather than obscuring safe regions.',
      },
    ],
  },

  challenges: {
    id: 'challenges',
    heading: 'Engineering real-time vision safeguards under hackathon constraints.',
    description:
      'Balancing frame throughput, mobile-to-Python communication, and accurate region masking.',
    items: [
      {
        challenge: 'Keeping all visual inference completely offline without cloud round-trips',
        approach:
          'Paired the Flutter client with a local Python FastAPI server running NudeNet directly on-device.',
        outcome:
          'Eliminated external network exposure of sensitive raw camera frames.',
      },
      {
        challenge: 'Minimizing frame processing latency between Flutter capture and OpenCV output',
        approach:
          'Streamlined frame handoff and applied targeted bounding-box OpenCV blur operations prior to encoding.',
        outcome:
          'Demonstrated live capture-time detection and blurring smoothly during Nexathon judging.',
      },
    ],
  },

  results: {
    id: 'results',
    heading: 'Cybersecurity recognition at Nexathon 2024.',
    description:
      'Recognized for addressing digital privacy violations proactively at capture time.',
    highlight: {
      badge: '2nd Prize · Nexathon 2024',
      title: '2nd Prize Winner (Cybersecurity Theme) – Team AURA',
      detail:
        'Awarded Second Prize at the Nexathon Intercollege Hackathon 2024 for demonstrating offline capture-time detection and selective blurring.',
    },
    outcomes: [
      'Won 2nd Prize in the Cybersecurity Theme at Nexathon Intercollege Hackathon 2024.',
      'Delivered an end-to-end offline prototype combining Flutter, FastAPI, NudeNet, and OpenCV.',
      'Identified future expansion paths across iOS, AOSP/system-level integration, and live-call filters.',
    ],
  },

  repositories: {
    id: 'repositories',
    heading: 'Repository status.',
    description: 'Hackathon project repository link is pending public publication.',
    accessNote:
      'Source modules (`flutter_app/` and `api_server/`) were built for Nexathon 2024; visit my main GitHub profile for published repositories.',
    items: [
      {
        name: 'BLIND (flutter_app + api_server)',
        description:
          'Flutter camera middleware paired with the Python FastAPI + NudeNet + OpenCV local server.',
        href: 'https://github.com/raji-s-dev',
        visibility: 'Pending',
      },
    ],
  },

  demoDocs: {
    id: 'demo',
    heading: 'Demonstration & hackathon notes.',
    description: 'Live demonstration footage and repository confirmation can be shared on request.',
    items: [
      {
        label: 'Hackathon',
        title: 'Nexathon Intercollege Hackathon 2024',
        detail: 'Cybersecurity Theme — 2nd Prize Winner (Team AURA).',
        status: '2nd Prize',
      },
      {
        label: 'Model Attribution',
        title: 'NudeNet Pre-Trained Model',
        detail: 'Built atop the open-source NudeNet vision detection ecosystem.',
        href: 'https://github.com/notAI-tech/NudeNet',
        status: 'Open Source Ref',
      },
      {
        label: 'Demo Video',
        title: 'Safe Capture-Time Walkthrough',
        detail: 'Sanitized demonstration artifacts pending portfolio upload.',
        status: 'On Request',
      },
    ],
  },

  related: {
    id: 'related',
    heading: 'Explore related engineering work.',
    description: 'Other applied AI, mobile, and hackathon case studies.',
    items: [
      {
        name: 'ICD-10 Classification',
        category: 'Machine Learning · Rank 1',
        summary: 'Deep Residual MLP with Asymmetric Loss built by Team AURA at PALS 2025.',
        href: '/projects/icd10-classification',
        accent: 'violet',
      },
      {
        name: 'GPAmate',
        category: 'AI · FastAPI · OCR',
        summary: 'React + TypeScript frontend connected to a FastAPI PaddleOCR service.',
        href: '/projects/gpamate',
        accent: 'fuchsia',
      },
      {
        name: 'BusBro',
        category: 'Flutter · Real-Time Systems',
        summary: 'Student and Driver Flutter apps synchronized with a Node.js backend.',
        href: '/projects/busbro',
        accent: 'sky',
      },
    ],
  },

  nav: {
    prev: { label: 'ICD-10 Classification', href: '/projects/icd10-classification' },
    next: { label: 'Experiments & Labs', href: '/projects/labs' },
  },
}
