export interface AboutLink {
  label: string
  href: string
  variant?: 'primary' | 'ghost'
}

export interface TagItem {
  label: string
  href?: string
}

export interface TimelineStep {
  number: string
  title: string
  phase: string
  paragraphs: string[]
  tagsLabel?: string
  tags?: TagItem[]
}

export const aboutData = {
  /* =========================================================
   * PAGE 01 · /about
   * ======================================================= */
  me: {
    intro: {
      id: 'intro',
      eyebrow: 'About me',
      greeting: 'Hey, I’m Raji.',
      subheading: 'I enjoy building things that actually work and make a difference.',
      paragraphs: [
        'I’m a software developer from Chennai, India, currently pursuing my B.Tech in Information Technology at KCG College of Technology.',
        'I spend most of my time exploring ideas, building applications, solving problems and figuring out how things work behind the scenes.',
        'I like working across different parts of software development — from designing an interface to building the backend, working with databases and getting the application deployed.',
        'For me, the interesting part isn’t just writing code. It’s taking an idea, understanding what it needs and turning it into something people can actually use.',
      ],
      facts: [
        { label: 'Based in', value: 'Chennai, India' },
        { label: 'Studying', value: 'B.Tech Information Technology' },
        { label: 'College', value: 'KCG College of Technology' },
        { label: 'Graduating', value: '2027' },
      ],
    },

    building: {
      id: 'building',
      eyebrow: 'What I enjoy',
      heading: 'Things I like building.',
      items: [
        {
          icon: '◧',
          title: 'Building complete applications',
          text: 'I enjoy working on applications from the beginning — understanding the requirements, designing the interface, building the backend and connecting everything together.',
        },
        {
          icon: '◫',
          title: 'Understanding what’s happening behind the scenes',
          text: 'APIs, databases, authentication, system architecture and infrastructure are things I genuinely enjoy exploring. I like understanding how all the different pieces of an application work together.',
        },
        {
          icon: '◈',
          title: 'Experimenting with AI and new ideas',
          text: 'I’ve worked on projects involving AI, machine learning and OCR. I enjoy exploring how these technologies can be used to solve practical problems rather than using them just because they’re new.',
        },
        {
          icon: '◩',
          title: 'Making software run in the real world',
          text: 'I also enjoy the deployment side of development — working with Linux, Docker, Nginx, databases and server infrastructure. Getting something running beyond my local machine is an important part of the process for me.',
        },
      ],
    },

    howIWork: {
      id: 'how-i-work',
      eyebrow: 'How I work',
      heading: 'I like understanding the whole picture.',
      paragraphs: [
        'I don’t like treating development as a series of isolated tasks. When I work on something, I want to understand why we’re building it, who will use it and how all the parts fit together.',
        'I usually prefer getting hands-on with a problem, exploring possible approaches and learning what I need along the way. Sometimes that means going beyond the technology I’m already familiar with.',
        'I’ve learned a lot by building projects, working through problems and taking responsibility for things that don’t always have straightforward solutions.',
      ],
    },

    education: {
      id: 'education',
      eyebrow: 'Education',
      heading: 'Where I’m learning and growing.',
      college: 'KCG College of Technology',
      location: 'Chennai, Tamil Nadu',
      degree: 'B.Tech – Information Technology',
      graduation: 'Expected graduation: 2027',
      // TODO: confirm the current official CGPA before publishing.
      cgpa: { label: 'Academic CGPA', value: 8.2, outOf: 10 },
    },

    exploring: {
      id: 'exploring',
      eyebrow: 'Right now',
      heading: 'There’s always something more to learn.',
      paragraphs: [
        'I’m interested in becoming a better software engineer, not just learning more frameworks.',
        'I’m particularly interested in backend engineering, system design, database architecture, scalable applications and understanding how production systems are built and maintained.',
        'I also continue to work on my problem-solving skills and explore new technologies through personal projects and practical experimentation.',
      ],
      topics: [
        'Backend engineering',
        'System design',
        'Database architecture',
        'Scalable applications',
        'Production systems',
        'Problem solving',
      ],
    },

    outside: {
      id: 'outside',
      eyebrow: 'Beyond development',
      heading: 'Outside the editor.',
      text: 'Away from the keyboard-and-terminal part of things, this is what keeps me going. I’ll add more here as it grows.',
      items: [
        { icon: '✦', label: 'Learning' },
        { icon: '⌘', label: 'Exploring technology' },
        { icon: '❖', label: 'Technical communities' },
        { icon: '↗', label: 'Sharing my work' },
      ],
    },

    ending: {
      id: 'ending',
      heading: 'Want to know more about what I’ve built?',
      paragraphs: [
        'Explore my engineering journey, the projects I’ve worked on and the responsibilities I’ve taken along the way.',
      ],
      links: [
        { label: 'Explore My Journey →', href: '/about/journey', variant: 'primary' },
        { label: 'View My Projects', href: '/projects', variant: 'ghost' },
        { label: 'Get in Touch', href: '/contact', variant: 'ghost' },
      ] as AboutLink[],
    },
  },

  /* =========================================================
   * PAGE 02 · /about/journey
   * ======================================================= */
  journey: {
    opening: {
      id: 'opening',
      eyebrow: 'My engineering journey',
      title: 'It started with curiosity. It grew through building.',
      paragraphs: [
        'I didn’t want to stop at understanding how software works. I wanted to build things myself.',
        'Over time, that curiosity took me from learning programming fundamentals to developing full-stack applications, working with databases, experimenting with AI and taking responsibility for larger software projects.',
        'Every project has taught me something different. Some introduced me to new technologies, while others challenged me to think about architecture, reliability and the people who would actually use what I was building.',
      ],
      progression: [
        'Fundamentals',
        'Building applications',
        'Full-stack',
        'Larger systems',
        'Exploring AI',
        'Owning products',
      ],
    },

    timeline: {
      id: 'timeline',
      eyebrow: 'The timeline',
      heading: 'How I got here.',
      note: 'These are experience-based milestones, not exact dates.',
      steps: [
        {
          number: '01',
          title: 'Building the foundations',
          phase: 'Learning phase · Early development',
          paragraphs: [
            'Like most developers, I started by learning the fundamentals of programming and understanding how applications are built.',
            'I gradually explored programming languages, problem-solving, web technologies and the basics of working with databases.',
            'The more I learned, the more interested I became in understanding how different parts of an application connect.',
          ],
          tagsLabel: 'Relevant areas',
          tags: [
            { label: 'C' },
            { label: 'JavaScript' },
            { label: 'Python' },
            { label: 'HTML' },
            { label: 'CSS' },
            { label: 'SQL' },
          ],
        },
        {
          number: '02',
          title: 'Moving into full-stack development',
          phase: 'Application development',
          paragraphs: [
            'I started working on applications that involved more than just the frontend. I explored how to build APIs, connect databases, manage application state and handle user authentication.',
            'Working with React, Node.js, Express and PostgreSQL helped me understand how frontend and backend systems work together.',
            'I became more interested in building complete applications rather than isolated features.',
          ],
          tagsLabel: 'Related work',
          tags: [{ label: 'Tymer', href: '/projects/tymer' }, { label: 'Full-stack application development' }],
        },
        {
          number: '03',
          title: 'Exploring AI and practical applications',
          phase: 'AI · Machine Learning · Product experimentation',
          paragraphs: [
            'I also started exploring how AI and machine learning could be used in practical applications.',
            'This led me to work on projects involving medical text classification, computer vision, OCR and AI-powered interfaces.',
            'These experiences introduced me to a different side of software development, where building the application is only one part of the problem.',
          ],
          tagsLabel: 'Related work',
          tags: [
            { label: 'ICD-10 Classification', href: '/projects/icd10-classification' },
            { label: 'BLIND', href: '/projects/blind' },
            { label: 'GPAmate', href: '/projects/gpamate' },
            { label: 'PolicyBot', href: '/projects/policybot' },
          ],
        },
        {
          number: '04',
          title: 'Taking on larger engineering projects',
          phase: 'Institutional software · Full-system development',
          paragraphs: [
            'One of the biggest learning experiences in my journey has been working on KCG College’s official Grievance Redressal System.',
            'The project introduced me to the challenges of developing a platform with multiple user roles, different application modules and real institutional requirements.',
            'My responsibilities also expanded beyond development, involving team coordination, product planning and taking ownership of the system.',
          ],
          tagsLabel: 'Related work',
          tags: [
            { label: 'KCG Grievance Redressal System', href: '/projects/kcg-grs' },
            { label: 'BusBro', href: '/projects/busbro' },
          ],
        },
        {
          number: '05',
          title: 'Professional experience',
          phase: 'December 2025 – January 2026',
          paragraphs: [
            'I joined Buddi AI as a Software Development Intern, where I gained professional development experience and worked on AI-powered product development.',
            'One of the projects I was involved with was PolicyBot, an AI-powered policy-understanding chatbot that was presented at the All India AI Summit 2026.',
            'It was an opportunity to experience product development in a professional environment and work on an application with a practical use case.',
          ],
          tagsLabel: 'Related work',
          tags: [
            { label: 'Buddi AI', href: '/experience' },
            { label: 'PolicyBot', href: '/projects/policybot' },
          ],
        },
        {
          number: '06',
          title: 'Where I am today',
          phase: 'Present · Continuing to grow',
          paragraphs: [
            'Today, I’m continuing to develop my skills through hands-on projects, technical exploration and problem-solving.',
            'I’m particularly interested in backend engineering, system design, databases and building software that can operate reliably in real environments.',
            'I still have a lot to learn, and that’s something I genuinely enjoy about this field. There’s always another problem to solve and another concept worth understanding.',
          ],
        },
      ] as TimelineStep[],
    },

    shaped: {
      id: 'shaped',
      eyebrow: 'Projects',
      heading: 'Some projects teach you more than others.',
      projects: [
        { name: 'Tymer', represents: 'Full-stack application development', href: '/projects/tymer' },
        { name: 'BLIND', represents: 'AI and computer vision exploration', href: '/projects/blind' },
        { name: 'ICD-10 Classification', represents: 'Machine learning and problem-solving', href: '/projects/icd10-classification' },
        { name: 'GPAmate', represents: 'OCR and application integration', href: '/projects/gpamate' },
        { name: 'BusBro', represents: 'Real-time systems and multi-application development', href: '/projects/busbro' },
        { name: 'KCG GRS', represents: 'Product ownership and institutional engineering', href: '/projects/kcg-grs' },
        { name: 'PolicyBot', represents: 'Professional AI product development', href: '/projects/policybot' },
      ],
    },

    learned: {
      id: 'learned',
      eyebrow: 'Reflections',
      heading: 'Things I learned by building.',
      items: [
        'Building a working application and building a maintainable system are two different challenges.',
        'Understanding requirements is just as important as writing the implementation.',
        'The backend, database and infrastructure deserve as much attention as the user interface.',
        'New technologies become easier to understand when you apply them to real problems.',
        'Taking responsibility for a project teaches you things that tutorials cannot.',
      ],
    },

    next: {
      id: 'next',
      eyebrow: 'What’s next',
      heading: 'The journey is still going.',
      paragraphs: [
        'I’m currently focused on becoming a stronger software engineer. I want to improve my understanding of system design, backend development, problem-solving and the engineering practices used to build reliable software.',
        'I also want to keep building projects that challenge me technically and give me the opportunity to learn something new.',
        'I’m looking forward to what comes next.',
      ],
      links: [
        { label: 'Explore My Projects →', href: '/projects', variant: 'primary' },
        { label: 'My Leadership Experience', href: '/about/leadership', variant: 'ghost' },
        { label: 'Developer Activity', href: '/activity', variant: 'ghost' },
      ] as AboutLink[],
    },
  },

  /* =========================================================
   * PAGE 03 · /about/leadership
   * ======================================================= */
  leadership: {
    opening: {
      id: 'opening',
      eyebrow: 'Leadership & responsibilities',
      title: 'I believe building a product means taking ownership of it.',
      paragraphs: [
        'Working on software projects has taught me that there’s more to development than writing code.',
        'Someone needs to understand the requirements, think about how the product should work, coordinate the different parts and make sure everything comes together.',
        'I’ve had the opportunity to take on these responsibilities, particularly while working on KCG College’s Grievance Redressal System.',
        'These experiences have helped me understand both the technical and practical sides of building software.',
      ],
      badges: ['Team Lead', 'Product Manager', 'KCG College of Technology'],
    },

    approach: {
      id: 'approach',
      eyebrow: 'My approach',
      heading: 'Being responsible for more than my own tasks.',
      paragraphs: [
        'When I take responsibility for a project, I try to understand the complete picture rather than focusing only on the part I’m working on.',
        'I want to know what we’re building, why we’re building it, how the different modules connect and what needs to happen to bring everything together.',
        'That means being involved in planning, understanding requirements, discussing technical approaches, following up on development and working through problems as they come up.',
        'I’m still learning how to become a better leader, but I value ownership and believe in being involved in the actual work.',
      ],
    },

    featured: {
      id: 'featured',
      eyebrow: 'Featured experience',
      project: 'KCG Grievance Redressal System',
      role: 'Team Lead & Product Manager · KCG College of Technology',
      paragraphs: [
        'One of the most significant responsibilities I’ve taken on is leading the development of KCG College’s official Grievance Redressal System.',
        'The goal is to provide a digital platform through which students can submit grievances, track their progress and receive responses through the appropriate institutional channels.',
        'What makes this project interesting is that it isn’t just a single application. It involves multiple modules designed for different users and responsibilities within the institution.',
        'I work on both the product and technical sides of the project, taking responsibility for coordinating development and helping bring the different parts of the system together.',
      ],
      cta: { label: 'Explore KCG GRS Project →', href: '/projects/kcg-grs' } as AboutLink,
    },

    product: {
      id: 'product',
      eyebrow: 'The product',
      heading: 'One platform. Different responsibilities.',
      platform: { name: 'KCG Grievance Redressal System', caption: 'Institutional governance platform' },
      modules: [
        { name: 'Student App', caption: 'Grievance submission and tracking' },
        { name: 'Committee Portals', caption: 'Grievance handling workflows' },
        { name: 'Executive Dashboard', caption: 'Institutional overview' },
        { name: 'Admin Panel', caption: 'System administration' },
      ],
    },

    responsibilities: {
      id: 'responsibilities',
      eyebrow: 'Responsibilities',
      heading: 'What I take responsibility for.',
      // TODO before publishing: separate what you personally handled from what was shared with teammates.
      items: [
        {
          number: '01',
          title: 'Product planning & requirements',
          text: 'Understanding the requirements of the platform, identifying user needs and thinking about how different modules should work together.',
        },
        {
          number: '02',
          title: 'Technical planning',
          text: 'Working through application structure, backend architecture, database requirements and technical approaches for implementing features.',
        },
        {
          number: '03',
          title: 'Development & integration',
          text: 'Being involved in the development of application modules and ensuring that frontend, backend and database components work together.',
        },
        {
          number: '04',
          title: 'Team coordination',
          text: 'Coordinating development activities, discussing requirements and helping keep different parts of the project aligned.',
        },
        {
          number: '05',
          title: 'Deployment & infrastructure',
          text: 'Working with the deployment environment and infrastructure, including Linux, Docker, Nginx, PostgreSQL and supporting services.',
        },
      ],
    },

    technical: {
      id: 'technical',
      eyebrow: 'Technical ownership',
      heading: 'Not just developing it. Getting it running.',
      paragraphs: [
        'One aspect of this project that I particularly enjoy is working beyond application development.',
        'I’ve also been involved in the infrastructure side, working with self-hosted environments, Linux servers, Docker, Nginx, PostgreSQL and other supporting services.',
        'Understanding how the application is deployed, how its services communicate and how the infrastructure supports it has given me a better picture of what it takes to operate a complete software system.',
      ],
      panelTitle: 'Infrastructure I’ve worked with',
      stack: ['Self-hosted environments', 'Linux servers', 'Docker', 'Nginx', 'PostgreSQL', 'Supporting services'],
    },

    others: {
      id: 'others',
      eyebrow: 'Other projects',
      heading: 'Learning to take ownership across different projects.',
      items: [
        {
          name: 'BusBro',
          text: 'Working on a multi-application campus transportation platform.',
          href: '/projects/busbro',
        },
        {
          name: 'Tymer',
          text: 'Developing a complete full-stack application.',
          href: '/projects/tymer',
        },
        {
          name: 'PolicyBot',
          text: 'Contributing to AI-powered product development at Buddi AI.',
          href: '/projects/policybot',
        },
      ],
    },

    taught: {
      id: 'taught',
      eyebrow: 'Lessons',
      heading: 'Some things you learn only when you’re responsible.',
      paragraphs: [
        'Taking responsibility for a project has changed the way I look at software development.',
        'I’ve learned that understanding the problem before starting implementation saves a lot of confusion later. Communication matters, especially when different people are working on connected parts of the same system.',
        'I’ve also learned that things don’t always go according to plan. Requirements change, technical problems appear and sometimes you need to rethink an approach.',
        'I’m still developing these skills, but these experiences have helped me become more thoughtful about the way I approach projects and work with others.',
      ],
    },

    closing: {
      id: 'closing',
      heading: 'Good software is a team effort.',
      paragraphs: [
        'I enjoy working on challenging projects, collaborating with people and taking responsibility for turning ideas into working products.',
        'I’m looking forward to taking on bigger engineering challenges and continuing to grow as both a developer and a teammate.',
      ],
      links: [
        { label: 'Explore KCG GRS Project →', href: '/projects/kcg-grs', variant: 'primary' },
        { label: 'Explore My Engineering Journey', href: '/about/journey', variant: 'ghost' },
        { label: 'Get in Touch', href: '/contact', variant: 'ghost' },
      ] as AboutLink[],
    },
  },

  /* =========================================================
   * Previous / Next navigation between the three pages
   * ======================================================= */
  nav: {
    about: { next: { label: 'My Engineering Journey', href: '/about/journey' } },
    journey: {
      prev: { label: 'About Me', href: '/about' },
      next: { label: 'Leadership & Responsibilities', href: '/about/leadership' },
    },
    leadership: { prev: { label: 'My Engineering Journey', href: '/about/journey' } },
  },
}