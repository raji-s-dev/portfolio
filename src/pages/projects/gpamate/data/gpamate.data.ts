import type { ProjectCaseStudyData } from '../../types/project.types'

export const gpamateData: ProjectCaseStudyData = {
  slug: 'gpamate',
  number: '03',
  name: 'GPAmate – AI-Powered GPA & CGPA Calculator',
  shortName: 'GPAmate',
  category: 'AI · OCR · Full-Stack Development',
  accent: 'fuchsia',
  visualKind: 'gpamate',
  badges: ['Live Production Demo', 'GPU PaddleOCR'],

  overview: {
    id: 'overview',
    eyebrow: '01 · Project Overview',
    headline: 'Upload academic result sheets and extract accurate semester GPA & CGPA reports in seconds.',
    paragraphs: [
      'GPAmate eliminates the tedious manual entry required when Anna University students calculate semester GPA and cumulative CGPA across multiple mark sheets.',
      'Users drag and drop up to eight PDF or image result files into a clean React & TypeScript interface; a FastAPI backend extracts student metadata, subject codes, credits, and grades using GPU-accelerated PaddleOCR without persisting uploaded documents.',
    ],
    actions: [
      { label: 'Launch Live Demo', href: 'https://gpamate.vercel.app/', variant: 'primary', external: true },
      { label: 'View GitHub Repo', href: 'https://github.com/raji-s-dev/gpamate-fullstack', variant: 'ghost', external: true },
    ],
    facts: [
      { label: 'Type', value: 'Academic Utility · OCR Full-Stack Application' },
      { label: 'Target Domain', value: 'Anna University Result Sheets (PDF / JPG / PNG)' },
      { label: 'Frontend', value: 'React, TypeScript, Tailwind CSS' },
      { label: 'Backend & OCR', value: 'Python 3.10+, FastAPI, PaddleOCR (GPU), Uvicorn' },
      { label: 'Privacy Model', value: 'Stateless In-Flight Processing (No File Storage)' },
      { label: 'Live Demo', value: 'gpamate.vercel.app' },
    ],
    metrics: [
      { label: 'Batch Limit', value: 'Up to 8 Files' },
      { label: 'Extraction Accuracy', value: '99% (Clear Scans)' },
      { label: 'Storage Policy', value: 'Zero Persistence' },
    ],
  },

  gallery: {
    id: 'gallery',
    heading: 'From document upload to instant CGPA analytics.',
    description:
      'Designed around a fast four-step workflow: Upload → Extract → Calculate → Analyze.',
    note: 'Live application is hosted at gpamate.vercel.app; annotated UI screenshots can be added to these slots.',
    screens: [
      {
        id: 'upload-flow',
        label: 'Batch Upload',
        title: 'Multi-Semester Drag & Drop Uploader',
        caption:
          'Accepts up to eight Anna University semester result PDFs or images (JPG, PNG) in a single multipart batch request.',
        highlights: [
          'Supports mixed PDF and image formats up to 8 documents per run',
          'Client-side validation before posting to POST /ocr/batch',
          'Immediate temporary cleanup once extraction completes',
        ],
      },
      {
        id: 'ocr-extraction',
        label: 'OCR Extraction',
        title: 'Structured Grade & Credit Parsing',
        caption:
          'GPU-accelerated PaddleOCR extracts student name, register number, program, semester number, subject codes, grades, and credits.',
        highlights: [
          'Textline orientation detection handles slightly skewed scans',
          'Automatic semester classification across uploaded documents',
          'Revaluation & arrear grade reconciliation picks latest passing grade',
        ],
      },
      {
        id: 'cgpa-report',
        label: 'CGPA Report',
        title: 'Semester GPA Breakdown & Trend Analysis',
        caption:
          'Renders semester-wise GPA tables, cumulative CGPA, progression trend chart, and downloadable/shareable summaries.',
        highlights: [
          'Official Anna University grade-point weighting calculation',
          'Visual semester-over-semester trend line',
          'Zero database persistence keeps student records private',
        ],
      },
    ],
  },

  problem: {
    id: 'problem',
    heading: 'Removing repetitive manual grade entry for multi-semester results.',
    description:
      'Calculating cumulative CGPA across eight semesters requires cross-checking dozens of subject codes, credit weights, and updated arrear or revaluation results.',
    paragraphs: [
      'Students regularly copy dozens of rows from multiple PDF or screenshot mark sheets into spreadsheets or calculators, where a single mistyped credit skews the final CGPA.',
      'Revaluation updates and cleared arrears complicate manual aggregation even further, especially when students want instant results without handing permanent copies of academic records to third-party databases.',
    ],
    points: [
      {
        title: 'Tedious Manual Subject Entry',
        detail:
          'Typing 40–60+ subject grades and credit weights across semesters is slow and error-prone.',
      },
      {
        title: 'Multi-File & Revaluation Complexity',
        detail:
          'Students hold separate result sheets per semester alongside arrear or revaluation updates that supersede earlier attempts.',
      },
      {
        title: 'Document Privacy Concerns',
        detail:
          'Academic transcripts contain register numbers and personal details that students prefer not to leave stored on remote servers.',
      },
    ],
  },

  goals: {
    id: 'goals',
    heading: 'Speed, accuracy, and privacy by design.',
    description:
      'Built to turn raw semester PDFs and screenshots into verified academic summaries with zero permanent storage.',
    items: [
      'Process up to eight PDF/image semester documents in one drag-and-drop batch.',
      'Achieve high extraction accuracy using GPU-accelerated PaddleOCR with orientation detection.',
      'Detect semester numbers automatically and reconcile latest grades for arrears and revaluations.',
      'Compute official Anna University GPA & overall CGPA cleanly in structured JSON.',
      'Operate completely statelessly with immediate temporary file cleanup and no database retention.',
    ],
  },

  role: {
    id: 'role',
    heading: 'End-to-end engineering across React UI and FastAPI OCR pipeline.',
    roleTitle: 'Full-Stack & Applied AI Developer',
    summary:
      'Built both the TypeScript/React client experience and the Python/FastAPI document processing pipeline integrating GPU-accelerated PaddleOCR.',
    contributions: [
      {
        area: 'React & TypeScript Frontend',
        detail:
          'Created the drag-and-drop multi-file uploader, semester GPA breakdown tables, performance trend visualization, and shareable report UI.',
      },
      {
        area: 'FastAPI Batch OCR Endpoint',
        detail:
          'Implemented the multipart POST /ocr/batch API converting PDF pages via pdf2image/Poppler and running PaddleOCR batch recognition.',
      },
      {
        area: 'Academic Parsing & Reconciliation',
        detail:
          'Wrote deterministic parsing and revaluation-aware GPA/CGPA rules matching Anna University grading standards.',
      },
      {
        area: 'Stateless Privacy Cleanup',
        detail:
          'Enforced temporary in-flight processing with automatic file deletion and zero persistent storage.',
      },
    ],
  },

  features: {
    id: 'features',
    heading: 'Built around real student result workflows.',
    description:
      'Every feature addresses a concrete edge case encountered across real university result sheets.',
    items: [
      {
        title: 'Batch Multi-Format Upload',
        tag: 'Up to 8 Files',
        description:
          'Upload multiple PDFs, JPGs, or PNGs together with smooth drag-and-drop validation.',
      },
      {
        title: 'GPU-Accelerated PaddleOCR',
        tag: 'AI Extraction',
        description:
          'Extracts student metadata, subject codes, grade points, credits, and semester tags with textline orientation detection.',
      },
      {
        title: 'Revaluation & Arrear Detection',
        tag: 'Smart Logic',
        description:
          'Automatically identifies repeat subject attempts across uploaded sheets so the latest valid grade drives GPA and CGPA.',
      },
      {
        title: 'Instant Analytics Report',
        tag: 'Visualization',
        description:
          'Displays semester-by-semester GPA tables, overall CGPA, trend visualization, and exportable results.',
      },
      {
        title: 'Privacy-First Stateless Pipeline',
        tag: 'Zero Storage',
        description:
          'Processes documents transiently in memory/temp space and cleans up files immediately after returning the JSON report.',
      },
    ],
  },

  architecture: {
    id: 'architecture',
    heading: 'Stateless frontend-to-GPU OCR architecture.',
    description:
      'A responsive TypeScript SPA communicating with a lightweight Python FastAPI inference service.',
    layers: [
      {
        layer: 'Frontend Client',
        nodes: [
          { name: 'React + TypeScript SPA', role: 'Drag-and-drop uploader, GPA tables, trend graphs', tech: 'React · TypeScript · Tailwind CSS' },
        ],
      },
      {
        layer: 'API & Inference Service',
        nodes: [
          { name: 'FastAPI Server', role: 'Multipart batch ingestion & CORS handling', tech: 'FastAPI · Uvicorn' },
          { name: 'PDF & Image Preprocessor', role: 'Rasterizes PDF pages & normalizes image buffers', tech: 'pdf2image · Poppler · Pillow' },
          { name: 'PaddleOCR Engine', role: 'Textline orientation detection & GPU batch recognition', tech: 'PaddleOCR (GPU)' },
        ],
      },
      {
        layer: 'Domain Engine & Cleanup',
        nodes: [
          { name: 'Parser & GPA Engine', role: 'Subject matching, revaluation resolution, GPA/CGPA math', tech: 'Python 3.10+' },
          { name: 'Ephemeral Cleanup', role: 'Zero DB; deletes temporary uploaded artifacts post-response', tech: 'Stateless I/O' },
        ],
      },
    ],
    flowTitle: 'Document Processing Pipeline',
    flowSteps: [
      { step: '01', title: 'Upload Batch', detail: 'User drops up to 8 PDF/JPG/PNG result sheets; frontend sends multipart form-data to POST /ocr/batch.' },
      { step: '02', title: 'Rasterize & Orient', detail: 'pdf2image + Poppler convert PDFs; PaddleOCR detects textline orientation.' },
      { step: '03', title: 'Extract & Parse', detail: 'OCR extracts subject codes, credits, and grades; parser maps metadata and resolves arrears/revaluations.' },
      { step: '04', title: 'Calculate & Purge', detail: 'Server computes semester GPAs + cumulative CGPA, returns structured JSON, and cleans up temp files.' },
    ],
  },

  techStack: {
    id: 'stack',
    heading: 'Focused Python + TypeScript OCR stack.',
    description:
      'Deliberately lightweight—no external database overhead required.',
    rows: [
      { area: 'Frontend', technologies: ['React', 'TypeScript', 'Tailwind CSS'] },
      { area: 'Backend API', technologies: ['Python 3.10+', 'FastAPI', 'Uvicorn', 'CORS Middleware'] },
      { area: 'AI / OCR Engine', technologies: ['PaddleOCR (GPU Acceleration)', 'Textline Orientation Detection'] },
      { area: 'Document Processing', technologies: ['pdf2image', 'Poppler', 'Pillow (PIL)'] },
      { area: 'Hosting & Tools', technologies: ['Vercel (Frontend)', 'GPU-Enabled Server (Inference)', 'Git & GitHub'] },
    ],
  },

  implementation: {
    id: 'implementation',
    heading: 'Inside the OCR-to-CGPA pipeline.',
    description:
      'Turning unstructured optical text lines into deterministic academic grade records.',
    topics: [
      {
        title: 'Multipart Batch Endpoint (POST /ocr/batch)',
        detail:
          'Handles mixed image and PDF uploads concurrently while enforcing the 8-file batch ceiling and clean MIME validation.',
      },
      {
        title: 'GPU Batch Recognition & Orientation',
        detail:
          'Leverages CUDA-accelerated PaddleOCR with textline orientation detection so slightly tilted mobile captures remain readable.',
      },
      {
        title: 'Revaluation-Aware Grade Resolution',
        detail:
          'Deduplicates repeated subject codes across semesters/revaluation sheets and applies the latest grade against official credit weights.',
      },
      {
        title: 'Zero-Persistence Request Lifecycle',
        detail:
          'Avoids storing transcripts in a database or bucket—temporary rasterized buffers are removed immediately after generating the JSON payload.',
      },
    ],
  },

  challenges: {
    id: 'challenges',
    heading: 'Bridging messy optical text with strict grade math.',
    description:
      'Raw OCR strings rarely align cleanly in rows—especially across PDF exports vs phone screenshots.',
    items: [
      {
        challenge: 'Parsing subject codes, grades, and credits across varying scan qualities',
        approach:
          'Combined PaddleOCR textline orientation detection with structured pattern matching tuned to Anna University sheet layouts.',
        outcome:
          'Achieved ~99% extraction accuracy on clear result PDFs and clean images.',
      },
      {
        challenge: 'Preventing duplicate course counts from arrears or revaluation sheets',
        approach:
          'Built semester detection and subject deduplication logic that reconciles updated attempts rather than double-counting credits.',
        outcome:
          'Produces accurate cumulative CGPA even when students upload original and revaluation sheets together.',
      },
      {
        challenge: 'Keeping inference fast without retaining sensitive student documents',
        approach:
          'Designed a stateless FastAPI pipeline backed by GPU batch recognition and immediate temporary file cleanup.',
        outcome:
          'Fast multi-semester analysis with zero persistent document footprint.',
      },
    ],
  },

  results: {
    id: 'results',
    heading: 'Real-world utility for students.',
    description:
      'Deployed live on Vercel with public repositories for both full-stack and backend OCR modules.',
    highlight: {
      badge: '99% Clear-Scan Accuracy',
      title: 'Instant Multi-Semester Extraction in a Stateless Workflow',
      detail:
        'Converts up to eight uploaded result sheets into verified semester GPA tables, CGPA totals, and trend charts in seconds without storing user documents.',
    },
    outcomes: [
      'Live public web application deployed at gpamate.vercel.app.',
      'Supports batch upload of up to 8 PDF, JPG, or PNG semester result sheets.',
      'Reconciles revaluation and arrear grades automatically for Anna University patterns.',
      'Maintains a privacy-first zero-storage architecture with automatic temp cleanup.',
    ],
  },

  repositories: {
    id: 'repositories',
    heading: 'Open-source repositories.',
    description: 'Explore the frontend, full-stack integration, and FastAPI PaddleOCR backend.',
    items: [
      {
        name: 'gpamate-fullstack',
        description: 'Full-stack GPAmate repository uniting the React/TypeScript UI and FastAPI OCR workflow.',
        href: 'https://github.com/raji-s-dev/gpamate-fullstack',
        visibility: 'Public',
      },
      {
        name: 'gpamate (OCR Backend)',
        description: 'Python FastAPI + GPU-accelerated PaddleOCR batch extraction service.',
        href: 'https://github.com/raji-s-dev/gpamate',
        visibility: 'Public',
      },
    ],
  },

  demoDocs: {
    id: 'demo',
    heading: 'Try GPAmate live.',
    description: 'Access the deployed web app or review API schema documentation in the repository.',
    items: [
      {
        label: 'Live App',
        title: 'GPAmate Web Application',
        detail: 'Interactive drag-and-drop GPA & CGPA calculator deployed on Vercel.',
        href: 'https://gpamate.vercel.app/',
        status: 'Live Online',
      },
      {
        label: 'API Spec',
        title: 'POST /ocr/batch Documentation',
        detail: 'Multipart request contract and structured JSON response format in README.',
        href: 'https://github.com/raji-s-dev/gpamate-fullstack',
        status: 'Documented',
      },
      {
        label: 'Scope Note',
        title: 'Supported University Format',
        detail: 'Currently optimized for official Anna University result sheets and grading rules.',
        status: 'Anna Univ.',
      },
    ],
  },

  related: {
    id: 'related',
    heading: 'Explore related engineering work.',
    description: 'Other applied AI and full-stack applications.',
    items: [
      {
        name: 'PolicyBot',
        category: 'Conversational AI Frontend',
        summary: 'Citation-grounded conversational UI built during my Buddi AI internship.',
        href: '/projects/policybot',
        accent: 'amber',
      },
      {
        name: 'ICD-10 Classification',
        category: 'Machine Learning · Rank 1',
        summary: 'Deep Residual MLP with Asymmetric Loss for multi-label medical coding.',
        href: '/projects/icd10-classification',
        accent: 'violet',
      },
      {
        name: 'Tymer',
        category: 'Full-Stack Productivity',
        summary: 'Task execution timer system with Google Calendar sync and Docker Compose.',
        href: '/projects/tymer',
        accent: 'emerald',
      },
    ],
  },

  nav: {
    prev: { label: 'BusBro – Campus Bus System', href: '/projects/busbro' },
    next: { label: 'Tymer – Task Management', href: '/projects/tymer' },
  },
}
