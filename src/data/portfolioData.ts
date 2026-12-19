export interface ProjectItem {
  id: string;
  title: string;
  category: 'Enterprise Systems' | 'Web Applications';
  badgeCategory: string;
  tag: string;
  status: string;
  summary: string;
  problem: string;
  role: string;
  architecture: string;
  image: string;
  technologies: string[];
  modules: string[];
  link?: string;
  isFeatured?: boolean;
}

export interface ServiceItem {
  id: string;
  iconName: string;
  title: string;
  shortDesc: string;
  desc: string;
  deliverables: string[];
  features: string[];
}

export interface WorkExperience {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  isCurrent?: boolean;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade: string;
  description?: string;
}

export interface AchievementItem {
  title: string;
  organization: string;
  period: string;
  description: string;
}

export interface TechSkillGroup {
  category: string;
  items: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Sayed Shahloob P',
    brandName: 'Sayed Shahloob P',
    displayName: 'Sayed Shahloob P',
    title: 'Full-Stack Software Developer | Technical Project Lead',
    roleTag: 'Full-Stack Software Developer | Technical Project Lead',
    email: 'sayedshahloobpofficial@gmail.com',
    secondaryEmail: 'sayed3309@gmail.com',
    phone: '+91 9567220971',
    displayPhone: '+91 9567220971',
    location: 'Perinthalmanna, Malappuram, Kerala, India',
    availability: 'Available for opportunities',
    resumeUrl: '/sayed_shahloob_p_CV.pdf',
    resumeDownloadName: 'Sayed_Shahloob_P_CV.pdf',
    photoUrl: '/IMG_0594.JPG.jpeg',
    bio: 'I build scalable enterprise applications, ERP/HRMS platforms, financial management systems and business solutions. Experienced in full-stack development, backend architecture, API engineering, database design and technical project leadership.',
    story:
      'I am a Full-Stack Software Developer and Technical Project Lead focused on building enterprise applications, backend services, and scalable database architectures. Across my engineering roles, I combine hands-on development in Node.js, Express.js, PostgreSQL, Prisma, Next.js, React, and TypeScript with end-to-end project ownership—covering requirements analysis, technical planning, task allocation, mentoring of interns and junior developers, code reviews, UAT, and production deployment.',
    socials: {
      github: 'https://github.com/Sayed4281',
      linkedin: 'https://www.linkedin.com/in/er-sayed-shahloob-p/',
      instagram: 'https://www.instagram.com/_sayed_4281_?utm_source=qr&igsi=MTA2dW5nZDhyeHN1Yg==',
      whatsapp: 'https://wa.me/919567220971',
      email: 'mailto:sayedshahloobpofficial@gmail.com',
    },
  },

  credibilityStats: [
    { value: '6', label: 'Production Projects' },
    { value: '4', label: 'Industry Roles' },
    { value: '8.08', label: 'B.Tech CSE CGPA' },
    { value: 'IEEE', label: 'ICETI4T 2025 Paper' },
  ],

  strengths: [
    {
      title: 'Backend & APIs',
      description: 'Scalable Node.js, Express.js, REST APIs, RBAC, and relational database design.',
      icon: 'code',
    },
    {
      title: 'Project Ownership',
      description: 'Requirements analysis, sprint backlogs, UAT coordination, and release readiness.',
      icon: 'rocket',
    },
    {
      title: 'Team Leadership',
      description: 'Task delegation, daily stand-ups, code reviews, and mentoring junior developers.',
      icon: 'users',
    },
    {
      title: 'Full-Stack Quality',
      description: 'Responsive Next.js & TypeScript interfaces backed by tested, maintainable systems.',
      icon: 'lightbulb',
    },
  ],

  services: [
    {
      id: 'full-stack-web',
      iconName: 'code',
      title: 'Full-Stack Software Engineering',
      shortDesc:
        'End-to-end web applications and business platforms built with Next.js, React, TypeScript, and Node.js.',
      desc: 'Architecting full-stack web platforms with reactive frontend interfaces, REST APIs, and relational or NoSQL database layers.',
      deliverables: [
        'Next.js & React TypeScript Applications',
        'REST APIs & Database Architecture',
        'Clean, Maintainable & Tested Code',
      ],
      features: [
        'Next.js App Router SSR/CSR',
        'TypeScript Strict Architecture',
        'PostgreSQL, Supabase & Firebase',
        'CI/CD & Cloud Deployment',
      ],
    },
    {
      id: 'erp-hrms',
      iconName: 'trending-up',
      title: 'Enterprise ERP, HMS & HRMS',
      shortDesc:
        'Modular enterprise systems for multi-tenant RBAC, payroll automation, attendance, bookings, and ledgers.',
      desc: 'Custom enterprise resource planning, hospitality, and workforce platforms engineered for operational accuracy and governance.',
      deliverables: [
        'HRMS, Attendance & Payroll Engines',
        'Multi-Account Financial Ledgers',
        'Multi-Tenant Role-Based Access (RBAC)',
      ],
      features: [
        'Automated Monthly Payroll',
        'GPS Geo-Fenced Check-ins',
        'Atomic Overlap-Safe Booking RPCs',
        'Audit Trails & Approval Workflows',
      ],
    },
    {
      id: 'backend-db',
      iconName: 'globe',
      title: 'Backend & Database Architecture',
      shortDesc:
        'Reliable server-side services, authentication flows, and atomic database transactions.',
      desc: 'Designing secure, high-integrity backend services with PostgreSQL, Prisma, Supabase RLS, and Firestore transactions.',
      deliverables: [
        'Node.js & Express.js Services',
        'PostgreSQL & Prisma Schema Design',
        'Authentication & RBAC Enforcement',
      ],
      features: [
        'JWT & Session Cookie Auth',
        'Row-Level Security (RLS)',
        'Idempotency & Atomic Transactions',
        'WebSocket Real-Time Updates',
      ],
    },
    {
      id: 'tech-lead',
      iconName: 'cpu',
      title: 'Technical Project Leadership',
      shortDesc:
        'Sprint coordination, task tracking, developer mentoring, code reviews, and UAT delivery.',
      desc: 'Bridging stakeholder requirements with engineering execution through structured Agile sprints and quality audits.',
      deliverables: [
        'Technical Planning & Sprint Backlogs',
        'Code Reviews & Developer Mentoring',
        'UAT & Production Release Sign-off',
      ],
      features: [
        'Daily Stand-ups & Task Tracking',
        'Requirements & Scope Analysis',
        'Cross-Functional Coordination',
        'Quality & Security Audits',
      ],
    },
    {
      id: 'seo-perf',
      iconName: 'search',
      title: 'Technical SEO & Performance',
      shortDesc:
        'Search indexability, Core Web Vitals optimization, JSON-LD structured data, and Lighthouse audits.',
      desc: 'Improving organic visibility and frontend performance through semantic HTML, metadata, and Core Web Vitals tuning.',
      deliverables: [
        'Technical SEO & Search Console',
        'JSON-LD Structured Data',
        'Core Web Vitals & Lighthouse',
      ],
      features: [
        'Semantic HTML & Metadata',
        'Schema.org Microdata',
        'LCP & Performance Tuning',
        'Indexing & Sitemap Audits',
      ],
    },
    {
      id: 'ui-ux',
      iconName: 'palette',
      title: 'Cross-Platform & UI Engineering',
      shortDesc:
        'Responsive web interfaces, PWAs, and cross-platform Flutter layouts integrated with cloud APIs.',
      desc: 'Building accessible, mobile-first interfaces and offline-capable Progressive Web Apps.',
      deliverables: [
        'Responsive Web & PWA Interfaces',
        'Flutter Cross-Platform Layouts',
        'Figma-to-Production UI Systems',
      ],
      features: [
        'Offline Service Worker Caching',
        'Accessible Component Systems',
        'Real-Time State Management',
        'Responsive Mobile-First Grids',
      ],
    },
  ],

  projects: [
    {
      id: 'hirush-erp',
      title: 'Hirush ERP — Enterprise Resource Planning',
      category: 'Enterprise Systems',
      badgeCategory: 'ERP System',
      tag: 'Full Stack',
      status: 'Production Enterprise Product',
      summary:
        'Modular enterprise platform with backend REST APIs and relational database layer for staff management, HRMS, automated multi-tier payroll, attendance and shift tracking, CRM pipelines, accounting ledgers, and multi-tenant RBAC governance.',
      problem:
        'Organizations struggle with disconnected tools for employee tracking, multi-tier payroll calculation, shift scheduling, CRM pipelines, and financial ledgers.',
      role:
        'Jr. Software Engineer & Technical Project Lead — Owned technical planning, backend API & database implementation, sprint backlogs, code reviews, mentoring junior developers, and UAT release sign-off.',
      architecture:
        'Modular multi-tenant architecture built with Node.js, Express.js, PostgreSQL, Prisma ORM, Next.js 15, React, TypeScript, and JWT-based RBAC.',
      image: '/hirush-erp-dashboard.jpg',
      technologies: [
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'Prisma',
        'Next.js 15',
        'React',
        'TypeScript',
        'RBAC',
      ],
      modules: [
        'HRMS & Staff Management',
        'Automated Multi-Tier Payroll',
        'Attendance & Shift Tracking',
        'CRM & Client Pipelines',
        'Accounting Ledgers & Invoicing',
        'Multi-Tenant RBAC Governance',
      ],
      isFeatured: true,
    },
    {
      id: 'hirush-finance-tracker',
      title: 'Hirush Global — Company Finance Tracker (PWA)',
      category: 'Enterprise Systems',
      badgeCategory: 'Finance PWA',
      tag: 'PWA / Fintech',
      status: 'Production Financial PWA',
      summary:
        'Single-admin Company Finance Management PWA built for tracking company income, expenses, Bank & Cash balances, inter-account transfers, live Recharts analytics, immutable transactions, and monthly Excel/PDF reports in INR (₹) with integer-paise precision.',
      problem:
        'Growing companies need a fast, offline-capable financial ledger with strict atomic balances, zero floating-point rounding errors, and audit-safe immutable transaction history.',
      role:
        'Full-Stack & PWA Architect — Engineered the integer-paise precision ledger, atomic Firestore transactions with idempotency keys, Recharts dashboard, and Excel/PDF export engine.',
      architecture:
        'React 19 + Vite + TypeScript PWA with offline Firestore persistentLocalCache, atomic runTransaction/writeBatch operations, Zod validation, and admin-only Firestore security rules.',
      image: '/hirush-finance-tracker.jpg',
      technologies: [
        'React 19',
        'Vite',
        'TypeScript',
        'Tailwind CSS',
        'Firebase Firestore',
        'Recharts',
        'Zod',
        'PWA',
      ],
      modules: [
        'Live KPIs & Recharts Analytics',
        '1-Step & Pending Income/Expense Ledger',
        'Integer-Paise Precision & Atomic Transfers',
        'Immutable Transactions & Reversals',
        'Excel (.xlsx) & PDF Report Exports',
        'Offline-First PWA & Admin Security Rules',
      ],
      isFeatured: true,
    },
    {
      id: 'brookvalley-hms',
      title: 'Brookvalley HMS — Hotel Management & Accounting System',
      category: 'Enterprise Systems',
      badgeCategory: 'Hospitality ERP',
      tag: 'Next.js 16 / Supabase',
      status: 'Production Enterprise HMS',
      summary:
        'Full-stack Hotel Management System engineered for end-to-end hospitality operations, atomic overlap-safe room bookings, visual room timelines, unified multi-account ledgers, vendor payables, payroll incentives, and 5-tier RBAC anti-fraud governance.',
      problem:
        'Hospitality teams face double-booked rooms, disconnected cash and bank accounting, unverified vendor credit purchases, and unauthorized booking modifications.',
      role:
        'Full-Stack & Systems Architect — Engineered the modular feature-based Next.js 16 architecture, Supabase PostgreSQL RLS & atomic RPCs, Cloudflare R2 storage, and Firebase dual-sync.',
      architecture:
        'Next.js 16 App Router + React 19 + TypeScript (Strict) backed by Supabase PostgreSQL (PL/pgSQL FOR UPDATE locking RPCs & RLS), Cloudflare R2 (S3 SDK), and Firebase Firestore dual-sync.',
      image: '/brookvalley-hms.jpg',
      technologies: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Supabase',
        'PostgreSQL',
        'Cloudflare R2',
        'Firebase',
        'Zod',
        'ExcelJS',
      ],
      modules: [
        'Atomic Overlap-Safe Booking RPCs',
        'Visual Room Calendar & Daily Sheets',
        'Reconciled Cash/Bank Ledger & P&L',
        'Vendor Payables & Credit Settlements',
        'Payroll, Sales Incentives & 5-Tier RBAC',
        'Cloudflare R2 Proofs & Multi-Cloud Backups',
      ],
      isFeatured: true,
    },
    {
      id: 'attendance-hrms',
      title: 'HRMS & Payroll Attendance Management System (PWA)',
      category: 'Enterprise Systems',
      badgeCategory: 'HRMS & Payroll',
      tag: 'PWA / Full Stack',
      status: 'Production System',
      summary:
        'Progressive Web App with GPS-based geofencing check-in, shift scheduling, leave approvals, and automated monthly payroll computation and export.',
      problem:
        'Field and remote staff attendance tracking suffered from manual logging errors, buddy punching, and lack of verifiable location check-ins.',
      role:
        'Full-Stack Lead — Architected the Node.js & Express.js backend, GPS geofencing perimeter validation, offline-first PWA caching, and supervisor approval workflow.',
      architecture:
        'Offline-first PWA built with Node.js, Express.js, React, Firebase, Service Workers, and browser geolocation radius verification.',
      image: '/hrms-payroll-dashboard.jpg',
      technologies: ['Node.js', 'Express.js', 'React', 'Firebase', 'PWA', 'Tailwind CSS'],
      modules: [
        'GPS Geofencing Radius Check-In',
        'Shift Scheduling Matrix',
        'Leave Request & Approval Flow',
        'Automated Monthly Payroll Export',
        'Offline-First Check-in Cache',
        'Supervisor Verification Portal',
      ],
      isFeatured: false,
    },
    {
      id: 'video-editor-portfolio',
      title: 'Video Editor & Multimedia Showcase',
      category: 'Web Applications',
      badgeCategory: 'Portfolio Web App',
      tag: 'Creative',
      status: 'Live Production Web App',
      summary:
        'High-performance multimedia showcase for video creator Muhammed Dilshad incorporating fluid interaction design, custom video modal lightboxes, and smooth layout transitions.',
      problem:
        'Traditional portfolio templates struggled to showcase high-resolution video reels without dragging down page performance and Core Web Vitals.',
      role:
        'Frontend Developer — Designed responsive component hierarchy and optimized asset loading pipelines for sub-second page interaction.',
      architecture:
        'Lazy-loaded video players with progressive poster frame pre-fetching, dynamic video modal, and Framer Motion layout transitions.',
      image: '/dilshad.jpg',
      technologies: ['React', 'Tailwind CSS', 'Vite', 'Responsive UI'],
      modules: [
        'Fluid Interaction Design',
        'Custom Video Lightbox Modal',
        'Lazy-loaded Video Pipelines',
        'High-Res Asset Pre-fetching',
        'Ultra-Responsive Layouts',
      ],
      isFeatured: false,
      link: 'https://muhammed-dilshad-p.vercel.app/',
    },
    {
      id: 'restaurant-pos',
      title: 'Restaurant Kitchen & Order Management System',
      category: 'Enterprise Systems',
      badgeCategory: 'POS & KDS',
      tag: 'Real-time System',
      status: 'Completed Solution',
      summary:
        'Real-time order management application streamlining kitchen display tickets, live table status mapping, split billing, and inventory synchronization.',
      problem:
        'Kitchen staff and waitstaff communication delays caused inaccurate order tracking during rush hours.',
      role:
        'Full-Stack & WebSocket Developer — Implemented Kitchen Display System (KDS) live sync, Redux Toolkit state, and interactive table layout maps.',
      architecture:
        'Event-driven WebSocket architecture broadcasting table state updates instantaneously across POS and kitchen displays backed by PostgreSQL.',
      image: '/restaurant-pos-kds.jpg',
      technologies: [
        'React',
        'TypeScript',
        'PostgreSQL',
        'Redux Toolkit',
        'WebSockets',
        'Tailwind CSS',
      ],
      modules: [
        'Live Table Color Map',
        'KDS Kitchen Display Tickets',
        'Split Bill Calculations',
        'Inventory Depletion Alerts',
        'WebSocket Instant Broadcasts',
        'POS Cashier Synchronization',
      ],
      isFeatured: false,
    },
  ] as ProjectItem[],

  workExperience: [
    {
      role: 'Jr. Software Engineer | Technical Project Leadership',
      company: 'Hirush Global LLP',
      location: 'Malappuram, Kerala',
      period: 'Nov 2025 – Present',
      type: 'Full-time',
      isCurrent: true,
      responsibilities: [
        'Lead day-to-day technical execution across enterprise software projects, owning planning, implementation quality, and delivery coordination.',
        'Architect and build backend services and REST APIs with Node.js, Express.js, Prisma, and PostgreSQL for core ERP modules covering HRMS, automated payroll, attendance and shift tracking, CRM pipelines, and accounting workflows.',
        'Implement multi-tenant role-based access control (RBAC) and secure authentication, and build the Next.js and React interfaces that consume these APIs.',
        'Coordinate development workflows by maintaining sprint backlogs, assigning and tracking tasks, mentoring interns and junior developers, and facilitating daily stand-ups.',
        'Conduct code reviews and quality audits; translate stakeholder business processes into technical requirements and support UAT and release sign-offs.',
      ],
      technologies: [
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'Prisma',
        'REST APIs',
        'RBAC',
        'Next.js',
        'React',
        'TypeScript',
        'Agile/Scrum',
      ],
    },
    {
      role: 'Software Developer (Part-time)',
      company: 'Pro26 LLP',
      location: 'Remote',
      period: 'May 2025 – Present',
      type: 'Part-time',
      isCurrent: true,
      responsibilities: [
        'Develop responsive React.js web interfaces and cross-platform Flutter layouts.',
        'Integrate Firebase backend services, authentication flows, and REST APIs.',
      ],
      technologies: ['React', 'Flutter', 'TypeScript', 'Firebase', 'REST APIs'],
    },
    {
      role: 'SEO Analyst',
      company: 'Hirush Global LLP',
      location: 'Malappuram, Kerala',
      period: 'Feb 2025 – Nov 2025',
      type: 'Full-time',
      isCurrent: false,
      responsibilities: [
        'Improved organic search indexability and Core Web Vitals through technical SEO, JSON-LD structured data, Google Search Console, and Lighthouse optimization.',
      ],
      technologies: [
        'Technical SEO',
        'JSON-LD',
        'Google Search Console',
        'Core Web Vitals',
        'Lighthouse',
      ],
    },
    {
      role: 'Application Manager',
      company: 'EduTalim International Educational Consultancy',
      location: 'Manjeri, Kerala',
      period: 'Aug 2025 – Oct 2025',
      type: 'Contract',
      isCurrent: false,
      responsibilities: [
        'Managed application deployment schedules, stakeholder feedback, and change requests.',
        'Coordinated User Acceptance Testing (UAT) and go-live readiness checks.',
      ],
      technologies: [
        'Deployment Coordination',
        'Stakeholder Feedback',
        'Change Requests',
        'UAT',
      ],
    },
  ] as WorkExperience[],

  education: [
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'MEA Engineering College (APJ Abdul Kalam Technological University)',
      location: 'Kerala, India',
      period: '2021 – 2025',
      grade: 'CGPA: 8.08 / 10',
      description:
        'Undergraduate engineering degree focused on software architecture, databases, algorithms, and full-stack systems.',
    },
    {
      degree: 'Higher Secondary Education',
      institution: 'Government Higher Secondary School, Kerala',
      location: 'Kerala, India',
      period: '2019 – 2021',
      grade: 'Percentage: 92%',
      description: 'Higher secondary science & mathematics track.',
    },
    {
      degree: 'SSLC (Secondary School Leaving Certificate)',
      institution: 'Government High School, Kerala',
      location: 'Kerala, India',
      period: '2019',
      grade: 'Completed (2019)',
      description: 'Secondary school completion in Kerala.',
    },
  ] as EducationItem[],

  researchAndAchievements: [
    {
      title: 'IEEE Research Publication — ICETI4T 2025',
      organization: 'SIES GST & IEEE Bombay Section',
      period: '2025',
      description:
        'Presented the paper "NeuVitX: Automated Monitoring of Intravenous Glucose Infusion and Vital Signs" at ICETI4T 2025 in collaboration with IEEE Bombay Section.',
    },
    {
      title: 'Team Leader — NSS Dream House Project',
      organization: 'NSS & Kochouseph Chittilappilly Foundation',
      period: '2022 – 2025',
      description:
        'Led volunteer teams, schedules, and logistics to build five houses for underprivileged families.',
    },
    {
      title: 'Assistant Coordinator — TACS MEA',
      organization: 'MEA Engineering College',
      period: '2023 – 2025',
      description:
        'Coordinated technical workshops, coding events, and internal student team tasks.',
    },
  ] as AchievementItem[],

  certifications: [
    'Python with Artificial Intelligence — AI for Techies (2024)',
    'Machine Learning with Python — ICFOSS (2023)',
    'Business Intelligence using Power BI — Office Master (2024)',
  ],

  languages: ['English', 'Malayalam', 'Tamil'],

  techSkillGroups: [
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Express.js', 'REST APIs', 'Authentication', 'RBAC', 'WebSockets'],
    },
    {
      category: 'Database',
      items: ['PostgreSQL', 'MongoDB', 'Firebase Firestore', 'Supabase'],
    },
    {
      category: 'ORM & State Management',
      items: ['Prisma', 'Redux Toolkit'],
    },
    {
      category: 'Cloud & Deployment',
      items: ['AWS', 'Docker', 'Vercel', 'Cloudflare', 'Firebase'],
    },
    {
      category: 'Engineering',
      items: [
        'Git',
        'GitHub',
        'API Integration',
        'PWA',
        'Responsive Design',
        'Testing',
        'UAT',
        'Agile/Scrum',
      ],
    },
    {
      category: 'Additional',
      items: ['Technical SEO', 'JSON-LD', 'Google Search Console', 'Core Web Vitals', 'Figma'],
    },
  ] as TechSkillGroup[],

  techStack: [
    { name: 'React', category: 'Frontend', icon: 'react' },
    { name: 'Next.js', category: 'Frontend', icon: 'nextjs' },
    { name: 'TypeScript', category: 'Frontend', icon: 'typescript' },
    { name: 'JavaScript', category: 'Frontend', icon: 'javascript' },
    { name: 'Tailwind CSS', category: 'Frontend', icon: 'tailwind' },
    { name: 'Node.js', category: 'Backend', icon: 'nodejs' },
    { name: 'Express.js', category: 'Backend', icon: 'express' },
    { name: 'PostgreSQL', category: 'Database', icon: 'postgresql' },
    { name: 'MongoDB', category: 'Database', icon: 'mongodb' },
    { name: 'Firebase Firestore', category: 'Database', icon: 'firebase' },
    { name: 'Supabase', category: 'Database', icon: 'supabase' },
    { name: 'Prisma', category: 'ORM & State', icon: 'prisma' },
    { name: 'Redux Toolkit', category: 'ORM & State', icon: 'redux' },
    { name: 'AWS', category: 'Cloud', icon: 'aws' },
    { name: 'Docker', category: 'Cloud', icon: 'docker' },
    { name: 'Vercel', category: 'Cloud', icon: 'vercel' },
    { name: 'Cloudflare', category: 'Cloud', icon: 'cloudflare' },
    { name: 'Git', category: 'Engineering', icon: 'git' },
    { name: 'GitHub', category: 'Engineering', icon: 'github' },
    { name: 'Technical SEO', category: 'Additional', icon: 'seo' },
    { name: 'Google Search Console', category: 'Additional', icon: 'gsc' },
    { name: 'Figma', category: 'Additional', icon: 'figma' },
  ],

  workflowSteps: [
    {
      step: '01',
      title: 'Requirements & Scope',
      desc: 'Analyze business workflows and define clear technical specifications.',
      icon: 'message',
    },
    {
      step: '02',
      title: 'Architecture & Planning',
      desc: 'Design database schemas, API contracts, RBAC, and sprint backlogs.',
      icon: 'lightbulb',
    },
    {
      step: '03',
      title: 'Full-Stack Engineering',
      desc: 'Build backend services, REST APIs, and responsive TypeScript UIs.',
      icon: 'code',
    },
    {
      step: '04',
      title: 'Code Review & UAT',
      desc: 'Conduct code reviews, testing, and stakeholder UAT verification.',
      icon: 'shield',
    },
    {
      step: '05',
      title: 'Deployment & Support',
      desc: 'Ship production releases with monitoring, SEO, and ongoing support.',
      icon: 'rocket',
    },
  ],
};
