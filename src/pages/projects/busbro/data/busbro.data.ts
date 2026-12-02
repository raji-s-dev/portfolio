import busbroArchitectureDiagram from '../assets/system-architecture.png'
import type { ProjectCaseStudyData } from '../../types/project.types'

export const busbroData: ProjectCaseStudyData = {
  slug: 'busbro',
  number: '02',
  name: 'BusBro – Smart Campus Bus Management',
  shortName: 'BusBro',
  category: 'Full-Stack Development · Real-Time Systems',
  accent: 'sky',
  visualKind: 'busbro',
  badges: ['3-App Architecture', 'Self-Hosted Maps & ETA'],

  overview: {
    id: 'overview',
    eyebrow: '01 · Project Overview',
    headline: 'A three-application, zero-cloud-API campus transportation ecosystem.',
    paragraphs: [
      'BusBro is a self-hosted campus bus management system built to connect students, drivers, and transport administrators inside one unified real-time platform.',
      'Instead of relying on costly commercial map and routing APIs or informal WhatsApp updates, BusBro integrates two Flutter mobile apps and a React admin panel over WebSockets with self-hosted OpenFreeMap tiles and OpenRouteService ETA routing.',
    ],
    actions: [
      {
        label: 'View GitHub Repository',
        href: 'https://github.com/raji-s-dev/BUSBRO---campus-bus-management-system',
        variant: 'primary',
        external: true,
      },
      { label: 'View System Architecture ↓', href: '#architecture', variant: 'ghost' },
    ],
    facts: [
      { label: 'Type', value: 'Real-Time Multi-App Campus Transit System' },
      { label: 'Client Surfaces', value: 'Student App (Flutter) · Driver App (Flutter) · Admin Panel (React)' },
      { label: 'Backend & Sync', value: 'Node.js, Express, WebSockets, PostgreSQL' },
      { label: 'Mapping & Routing', value: 'OpenFreeMap (NGINX + Btrfs) & OpenRouteService' },
      { label: 'Target Host', value: 'Ubuntu Server 22.04 LTS (Self-Hosted)' },
      { label: 'Status', value: 'Actively Developed · Open Source' },
    ],
    metrics: [
      { label: 'Integrated Apps', value: '3 Clients' },
      { label: 'Recurring API Cost', value: '₹0 Self-Hosted' },
      { label: 'Live Telemetry', value: 'WebSockets' },
    ],
  },

  gallery: {
    id: 'gallery',
    heading: 'Three connected surfaces in action.',
    description:
      'Purpose-built interfaces for students, drivers, and campus transport administrators.',
    note: 'Includes the verified architecture diagram from documentation; mobile & admin UI screenshots are scheduled to replace schematic views.',
    screens: [
      {
        id: 'architecture-overview',
        label: 'Architecture Diagram',
        title: 'Self-Hosted Server & 3-Client Ecosystem',
        caption:
          'High-level overview showing OpenFreeMap tiles, OpenRouteService ETA computation, PostgreSQL persistence, WebSocket live feeds, and REST APIs feeding all three apps.',
        highlights: [
          'Driver App streams live coordinates into WebSocket telemetry channels',
          'OpenRouteService calculates dynamic ETAs, distance, and vehicle speed',
          'Single Ubuntu 22.04+ server hosts tiles, routing, DB, and Node.js backend',
        ],
        imageSrc: busbroArchitectureDiagram,
        imageAlt: 'BusBro system overview showing server components and 3-app workflow',
      },
      {
        id: 'student-app',
        label: 'Student App',
        title: 'Live Tracking, Voice Alerts & Smart Catch Alarm',
        caption:
          'Gives students reliable arrival visibility with proactive delay alerts, voice notifications, smart catch alarms, and bus recovery tracking.',
        highlights: [
          'Live map rendering served via self-hosted OpenFreeMap tiles',
          'Smart catch alarm & voice alerts before bus reaches student stop',
          'Delay notifications and bus recovery tracking during disruptions',
        ],
      },
      {
        id: 'driver-app',
        label: 'Driver App',
        title: 'Trip Logging, Live Telemetry & Emergency Alerts',
        caption:
          'Enables drivers to receive automated bus assignments, log trip start/end events, stream location updates, and trigger emergency alerts.',
        highlights: [
          'Structured trip start and completion logging',
          'One-tap emergency alert broadcast to campus transport admins',
          'Automated vehicle assignment and route performance metrics',
        ],
      },
      {
        id: 'admin-panel',
        label: 'Admin Panel',
        title: 'Fleet Control, Speed Monitoring & Route Analytics',
        caption:
          'React web dashboard giving transport administrators live fleet visibility, workload automation, driver evaluation, and route efficiency reports.',
        highlights: [
          'Real-time fleet monitoring across active campus routes',
          'Speed tracking, delay history, and driver performance evaluation',
          'Centralized emergency alert console and workload automation',
        ],
      },
    ],
  },

  problem: {
    id: 'problem',
    heading: 'Replacing informal guesswork with real-time campus transit visibility.',
    description:
      'Large college campuses operating dozens of buses face daily coordination breakdowns across students, drivers, and transport offices.',
    paragraphs: [
      'Students routinely depend on peer phone calls or crowded messaging groups to guess when a bus might arrive, leading to missed pickups and unnecessary waiting.',
      'Meanwhile, transport administrators and drivers lack structured digital trip logging, live off-campus fleet visibility, emergency escalation channels, and analytics to improve route reliability.',
    ],
    points: [
      {
        title: 'Student Commute Uncertainty',
        detail:
          'Dependence on ad-hoc WhatsApp updates with no accurate ETA, delay notices, or proximity alarms.',
      },
      {
        title: 'Blind Spots for Transport Admins',
        detail:
          'Manual attendance/arrival logs and zero real-time visibility once buses depart campus grounds.',
      },
      {
        title: 'Unstructured Driver Workflows',
        detail:
          'No unified trip start/end tracking, documented delay reasons, or direct emergency reporting tools.',
      },
      {
        title: 'Prohibitive Cloud Mapping Costs',
        detail:
          'Commercial map tiles, routing APIs, and managed realtime services scale poorly for large student populations on institutional budgets.',
      },
    ],
  },

  goals: {
    id: 'goals',
    heading: 'Real-time intelligence without recurring cloud API lock-in.',
    description:
      'Built to deliver production-grade fleet telemetry while remaining financially sustainable for educational institutions.',
    items: [
      'Deliver live bus locations and dynamic arrival ETAs directly to students via Flutter.',
      'Equip drivers with structured trip start/end logging and instant emergency reporting.',
      'Provide transport admins with centralized fleet monitoring, speed tracking, and route analytics.',
      'Self-host OpenFreeMap tiles and OpenRouteService routing to eliminate monthly third-party API fees.',
      'Unify authentication, route persistence, and WebSocket event validation on one Node.js + PostgreSQL core.',
    ],
  },

  role: {
    id: 'role',
    heading: 'Designing the multi-app architecture & self-hosted stack.',
    roleTitle: 'Full-Stack Developer & System Architect',
    summary:
      'Architected and built BusBro across mobile, web dashboard, Node.js/WebSocket backend, PostgreSQL schema, and self-hosted mapping/routing infrastructure.',
    contributions: [
      {
        area: 'Multi-Client Architecture',
        detail:
          'Connected Flutter Student & Driver apps and the React Admin Panel to unified REST and WebSocket endpoints.',
      },
      {
        area: 'Real-Time Telemetry Sync',
        detail:
          'Implemented WebSocket channels pushing driver GPS coordinates, trip states, and emergency alerts in real time.',
      },
      {
        area: 'Self-Hosted Maps & ETA Engine',
        detail:
          'Integrated OpenFreeMap (NGINX + Btrfs) for map tile serving and OpenRouteService for ETA, distance, and speed calculations.',
      },
      {
        area: 'Backend & Relational Modeling',
        detail:
          'Built Express APIs and PostgreSQL data models covering buses, drivers, routes, trips, delays, and performance analytics.',
      },
    ],
  },

  features: {
    id: 'features',
    heading: 'Purpose-built capabilities across every transit role.',
    description:
      'Each application surface focuses on the exact workflows needed during daily campus commutes.',
    items: [
      {
        title: 'Student App – BusBro',
        tag: 'Flutter',
        description:
          'Keeps commuters informed before and during every trip without checking chat groups.',
        points: ['Live bus tracking on self-hosted maps', 'Voice alerts & smart catch alarm', 'Delay notices & bus recovery tracking'],
      },
      {
        title: 'Driver App',
        tag: 'Flutter',
        description:
          'Streamlines daily dispatch and safety reporting right from the driver seat.',
        points: ['Automated bus assignment', 'Trip start / end logging', 'Live GPS broadcast & emergency SOS'],
      },
      {
        title: 'Admin Control Panel',
        tag: 'React.js',
        description:
          'Central command dashboard for fleet managers to monitor operations and analyze efficiency.',
        points: ['Live multi-bus fleet map', 'Speed & performance monitoring', 'Workload automation & route analytics'],
      },
      {
        title: 'Self-Hosted Map & Routing Stack',
        tag: 'Infrastructure',
        description:
          'Eliminates commercial map API quotas using open-source spatial engines on institutional hardware.',
        points: ['OpenFreeMap tile server (NGINX + Btrfs)', 'OpenRouteService ETA & distance engine'],
      },
    ],
  },

  architecture: {
    id: 'architecture',
    heading: 'Self-hosted spatial & real-time telemetry pipeline.',
    description:
      'Designed around a single high-memory Ubuntu Server hosting maps, routing, persistence, and live WebSocket streams.',
    diagramImageSrc: busbroArchitectureDiagram,
    diagramImageAlt: 'BusBro System Overview showing server modules and client applications',
    diagramCaption: 'Original BusBro system overview diagram from project architecture documentation.',
    layers: [
      {
        layer: 'Client Applications',
        nodes: [
          { name: 'Student App', role: 'Live tracking, ETA alerts, smart catch alarm', tech: 'Flutter' },
          { name: 'Driver App', role: 'Trip logging, live location publishing, SOS', tech: 'Flutter' },
          { name: 'Admin Panel', role: 'Fleet oversight, analytics, driver scoring', tech: 'React.js' },
        ],
      },
      {
        layer: 'Backend & Spatial Services',
        nodes: [
          { name: 'REST & WebSocket API', role: 'Auth, assignments, validated live coordinate broadcast', tech: 'Node.js · Express · WebSocket' },
          { name: 'OpenFreeMap', role: 'Self-hosted vector/raster campus & city map tiles', tech: 'NGINX · Btrfs' },
          { name: 'OpenRouteService', role: 'Self-hosted ETA, route distance, and speed inference', tech: 'OpenRouteService' },
        ],
      },
      {
        layer: 'Persistence',
        nodes: [
          { name: 'PostgreSQL Database', role: 'Buses, drivers, routes, trip logs, alerts, analytics', tech: 'PostgreSQL' },
        ],
      },
    ],
    flowTitle: 'Live Trip & Telemetry Flow',
    flowSteps: [
      { step: '01', title: 'Trip Initialization', detail: 'Driver logs trip start via Flutter Driver App; REST API records trip state in PostgreSQL.' },
      { step: '02', title: 'Telemetry Stream', detail: 'Driver App publishes validated GPS updates over persistent WebSocket connections.' },
      { step: '03', title: 'ETA & Route Computation', detail: 'Backend queries self-hosted OpenRouteService for live remaining distance and ETA.' },
      { step: '04', title: 'Fan-Out to Clients', detail: 'Student Apps and Admin Panel render live bus markers on OpenFreeMap tiles and trigger catch/delay alerts.' },
    ],
  },

  techStack: {
    id: 'stack',
    heading: 'Full-stack mobile, web & spatial infrastructure.',
    description:
      'Every component chosen for real-time responsiveness and self-hosted economic viability.',
    rows: [
      { area: 'Mobile Clients', technologies: ['Flutter (Student App & Driver App)'] },
      { area: 'Web Admin Panel', technologies: ['React.js'] },
      { area: 'Backend & Real-Time', technologies: ['Node.js', 'Express.js', 'REST APIs', 'WebSockets'] },
      { area: 'Database', technologies: ['PostgreSQL'] },
      { area: 'Maps & Routing', technologies: ['OpenFreeMap (NGINX + Btrfs)', 'OpenRouteService'] },
      { area: 'Host & Security', technologies: ['Ubuntu Server 22.04 LTS', 'HTTPS', 'Role-Based Authentication'] },
    ],
  },

  implementation: {
    id: 'implementation',
    heading: 'Key implementation details.',
    description:
      'Connecting spatial tile serving, ETA routing, and mobile GPS streams into a reliable daily workflow.',
    topics: [
      {
        title: 'WebSocket Coordinate Validation & Fan-Out',
        detail:
          'Driver location packets are validated against active trip assignments before broadcasting over room-scoped WebSocket channels to subscribed students and admins.',
      },
      {
        title: 'NGINX + Btrfs Self-Hosted Map Tiles',
        detail:
          'OpenFreeMap tiles run locally on Ubuntu using Btrfs storage efficiency and NGINX caching so thousands of map pan/zoom requests incur zero external tile fees.',
      },
      {
        title: 'Smart Catch Alarm & Delay Logic',
        detail:
          'Real-time ETAs from OpenRouteService feed proximity thresholds and voice/delay notification triggers tailored to each student stop.',
      },
      {
        title: 'Fleet Analytics & Performance Tracking',
        detail:
          'Logged start/end timestamps, speed readings, and route deviations feed the React admin panel for automated workload distribution and driver evaluation.',
      },
    ],
  },

  challenges: {
    id: 'challenges',
    heading: 'Engineering tradeoffs in real-time transit systems.',
    description:
      'Balancing real-time mobile accuracy, multi-app state sync, and institutional cost constraints.',
    items: [
      {
        challenge: 'Eliminating expensive recurring map and routing API bills',
        approach:
          'Architected a self-hosted spatial stack combining OpenFreeMap (NGINX + Btrfs) and OpenRouteService sized for dedicated campus server hardware.',
        outcome:
          'Reduced estimated monthly third-party cloud API costs from ₹45,000–₹60,000/month down to a one-time infrastructure setup.',
      },
      {
        challenge: 'Keeping Student, Driver, and Admin views synchronized in real time',
        approach:
          'Paired REST state transitions (assignments, emergency alerts, trip lifecycle) with persistent WebSocket telemetry streams backed by PostgreSQL.',
        outcome:
          'All three applications reflect live bus positions, emergency alerts, and route statuses consistently.',
      },
    ],
  },

  results: {
    id: 'results',
    heading: 'Architecture & self-hosting impact.',
    description:
      'Designed as a scalable, financially sustainable blueprint for large multi-route college campuses.',
    highlight: {
      badge: 'Self-Hosted Economics',
      title: 'Eliminates ₹45,000–₹60,000 / Month in Recurring Cloud Map & Sync Fees',
      detail:
        'By self-hosting map tiles, ETA routing, WebSocket sync, and PostgreSQL on campus infrastructure, BusBro scales across large student populations without per-request API billing.',
    },
    outcomes: [
      'Unified Student, Driver, and Administrator workflows across three purpose-built client applications.',
      'Integrated self-hosted OpenFreeMap tiles and OpenRouteService routing directly into the platform.',
      'Built real-time emergency alerts, smart catch alarms, speed monitoring, and route analytics.',
    ],
    comparison: {
      title: 'Estimated Monthly Cloud Cost vs Self-Hosted Model (from Architecture Spec)',
      columns: ['Capability', 'Monthly Cloud API Estimate', 'BusBro Self-Hosted'],
      rows: [
        { label: 'Maps & Tiles', baseline: '₹23,000+ / mo', current: '₹0 (OpenFreeMap)' },
        { label: 'Routing & ETA', baseline: '₹12,000+ / mo', current: '₹0 (OpenRouteService)' },
        { label: 'Realtime Sync', baseline: '₹5,000–₹10,000 / mo', current: '₹0 (WebSockets)' },
        { label: 'Database Hosting', baseline: '₹6,000–₹10,000 / mo', current: '₹0 (PostgreSQL)' },
      ],
    },
  },

  repositories: {
    id: 'repositories',
    heading: 'Public repository.',
    description: 'Architecture documentation and source code are hosted publicly on GitHub.',
    items: [
      {
        name: 'BUSBRO---campus-bus-management-system',
        description:
          'Main repository containing the BusBro system architecture overview, documentation, and multi-application codebase.',
        href: 'https://github.com/raji-s-dev/BUSBRO---campus-bus-management-system',
        visibility: 'Public',
      },
    ],
  },

  demoDocs: {
    id: 'demo',
    heading: 'Documentation & deployment readiness.',
    description:
      'Designed for dedicated self-hosted Ubuntu 22.04 LTS campus server deployment rather than public shared hosting.',
    items: [
      {
        label: 'Architecture',
        title: 'System Overview & Infrastructure Spec',
        detail: 'Complete component diagram, hardware sizing guide, and self-hosted cost breakdown.',
        href: 'https://github.com/raji-s-dev/BUSBRO---campus-bus-management-system',
        status: 'Public on GitHub',
      },
      {
        label: 'Deployment',
        title: 'Self-Hosted Campus Server Target',
        detail: 'Requires dedicated Ubuntu host with OpenFreeMap tiles & OpenRouteService engine.',
        status: 'Self-Hosted Spec',
      },
      {
        label: 'UI Captures',
        title: 'Mobile & Admin Walkthrough',
        detail: 'Mobile & admin dashboard screenshots can be provided during technical reviews.',
        status: 'Screenshots Pending',
      },
    ],
  },

  related: {
    id: 'related',
    heading: 'Explore related engineering work.',
    description: 'Other multi-module applications and real-time full-stack platforms.',
    items: [
      {
        name: 'KCG Grievance Redressal System',
        category: 'Institutional Full-Stack Platform',
        summary: 'Seven-role governance platform with Socket.IO, MinIO, PostgreSQL, and Docker.',
        href: '/projects/kcg-grs',
        accent: 'indigo',
      },
      {
        name: 'Tymer',
        category: 'Full-Stack Productivity',
        summary: 'Real-time execution timers, Google Calendar sync, and Dockerized Express API.',
        href: '/projects/tymer',
        accent: 'emerald',
      },
      {
        name: 'BLIND',
        category: 'Computer Vision · Mobile',
        summary: 'Flutter mobile client communicating with a local FastAPI vision server.',
        href: '/projects/blind',
        accent: 'cyan',
      },
    ],
  },

  nav: {
    prev: { label: 'KCG Grievance Redressal System', href: '/projects/kcg-grs' },
    next: { label: 'GPAmate – OCR GPA Calculator', href: '/projects/gpamate' },
  },
}
