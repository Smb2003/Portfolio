export type ProjectCategory = 'all' | 'enterprise' | 'full-stack' | 'frontend';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  timeframe: string;
  organization: string;
  summary: string;
  challenge: string;
  architecture: string;
  deliverables: string[];
  stack: string[];
  artworkId: 'pakgas' | 'carease' | 'ems' | 'isss' | 'howl';
  repoUrl: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  context: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  detail: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  distinction: string;
}

export interface ArchitectureLayer {
  id: string;
  index: string;
  name: string;
  role: string;
  technologies: string[];
  practice: string;
}

export const PROFILE = {
  fullName: 'Shaikh Muhammad Bilal',
  brandMark: 'Shaikh M. Bilal',
  role: 'Full Stack Developer',
  headline: 'Engineering scalable web platforms with React, Next.js, and Node.js.',
  summary:
    'Software Engineer with hands-on experience in enterprise frontend and full stack web development, including Pakistan State Oil (PSO). Skilled in React.js, Next.js, TypeScript, Node.js, RESTful APIs, SQL and NoSQL databases, responsive UI development, performance optimization, and automated testing.',
  location: 'Karachi, Pakistan',
  phone: '+92 314 2124348',
  phoneHref: 'tel:+923142124348',
  email: 'shaikhmuhammadbilal03@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/shaikhmuhammadbilaltariq',
  linkedinDisplay: 'linkedin.com/in/shaikhmuhammadbilaltariq',
  githubUrl: 'https://github.com/Smb2003',
  githubDisplay: 'github.com/Smb2003',
  resumeUrl: '/assets/aistudio/Shaikh_Muhammad_Bilal_ATS_Resume_d9de437c.pdf',
  resumeFilename: 'Shaikh_Muhammad_Bilal_ATS_Resume.pdf',
} as const;

export const CREDENTIAL_STRIP = [
  {
    label: 'Enterprise Delivery',
    value: 'Pakistan State Oil',
    detail: 'BLUE LPG to PAKGAS frontend migration at QBS Co.',
  },
  {
    label: 'Certification Rank',
    value: '1st Position',
    detail: 'Jawan Pakistan Full Stack Web & App Development',
  },
  {
    label: 'Academic Record',
    value: '3.35 CGPA',
    detail: 'BS Computer Science · University of Karachi',
  },
  {
    label: 'Primary Stack',
    value: 'React · Next · Node',
    detail: 'TypeScript, Redux Toolkit, PostgreSQL & MongoDB',
  },
] as const;

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'interface',
    index: '01',
    name: 'Interface & Rendering',
    role: 'Accessible component systems & SSR/SSG delivery',
    technologies: ['React.js', 'Next.js (SSR/SSG)', 'TypeScript', 'Tailwind CSS', 'Material UI'],
    practice:
      'Reusable design tokens, responsive layouts, and accessible form workflows engineered for enterprise stability.',
  },
  {
    id: 'state',
    index: '02',
    name: 'State & Data Synchronization',
    role: 'Predictable client state & server-cache coordination',
    technologies: ['Redux Toolkit', 'TanStack Query', 'RESTful APIs', 'Error Handling'],
    practice:
      'Resolving memory leaks, eliminating unnecessary component re-renders, and optimizing asset loading pipelines.',
  },
  {
    id: 'services',
    index: '03',
    name: 'API & Access Architecture',
    role: 'Protected REST endpoints & security controls',
    technologies: ['Node.js', 'Express.js', 'JWT', 'Role-Based Access Control (RBAC)', 'CRUD'],
    practice:
      'Structured backend services with stateless authentication, granular role boundaries, and reliable CRUD workflows.',
  },
  {
    id: 'data-quality',
    index: '04',
    name: 'Persistence & Verification',
    role: 'Relational / document modeling & automated quality gates',
    technologies: ['PostgreSQL', 'MySQL', 'MongoDB', 'Jest', 'SonarQube'],
    practice:
      'Unit and integration test suites across frontend and backend paired with static code analysis and sprint code reviews.',
  },
];

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'enterprise', label: 'Enterprise' },
  { id: 'full-stack', label: 'Full Stack' },
  { id: 'frontend', label: 'Frontend' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pakgas-pso',
    title: 'PAKGAS Rebranding & Migration',
    subtitle: 'Enterprise Frontend Architecture for Pakistan State Oil',
    category: 'enterprise',
    categoryLabel: 'Enterprise Frontend',
    timeframe: 'Dec 2025 – Present',
    organization: 'QBS Co. Pvt. Ltd. · Client: Pakistan State Oil (PSO)',
    summary:
      'Delivered the frontend rebranding and migration of BLUE LPG to PAKGAS for Pakistan State Oil, establishing reusable design tokens, responsive layouts, and stabilized Redux Toolkit state.',
    challenge:
      'Transitioning a live enterprise brand from BLUE LPG to PAKGAS required harmonizing legacy components, resolving memory leaks, and preventing cascading re-renders without disrupting ongoing sprint deliveries.',
    architecture:
      'Built a tokenized component system in React.js integrated with RESTful APIs for resilient data fetching, form validation, and error handling, while refactoring Redux Toolkit slices and asset loading paths.',
    deliverables: [
      'Delivered complete frontend rebranding and migration of BLUE LPG to PAKGAS for Pakistan State Oil.',
      'Implemented reusable design tokens and responsive layouts across core user flows.',
      'Optimized Redux Toolkit state management, resolving memory leaks and cutting redundant re-renders.',
      'Fixed production defects and tuned asset loading for improved stability and runtime responsiveness.',
    ],
    stack: ['React.js', 'Redux Toolkit', 'TypeScript', 'RESTful APIs', 'Design Tokens'],
    artworkId: 'pakgas',
    repoUrl: 'https://github.com/Smb2003',
    featured: true,
  },
  {
    id: 'carease',
    title: 'CAREASE',
    subtitle: 'Car Dealing & Booking Platform with Automated Agent',
    category: 'full-stack',
    categoryLabel: 'Full Stack Platform',
    timeframe: '2025',
    organization: 'Full Stack Web Application',
    summary:
      'Built a car dealing and booking platform featuring RESTful APIs, full CRUD workflows, reusable UI modules, an automated dealing agent, and real-time offer notifications.',
    challenge:
      'Buyers and dealers needed a responsive workflow to browse inventory, negotiate offers, and receive immediate updates without manual back-and-forth delays.',
    architecture:
      'Engineered a MERN stack platform connecting reusable React.js interfaces with Node.js and Express.js REST services backed by MongoDB, integrating automated offer handling and live status notifications.',
    deliverables: [
      'Architected end-to-end RESTful APIs and CRUD operations for vehicle listings and bookings.',
      'Built reusable UI components supporting listing discovery, booking flows, and dealer views.',
      'Implemented an automated dealing agent workflow with real-time offer notifications.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'RESTful APIs'],
    artworkId: 'carease',
    repoUrl: 'https://github.com/Smb2003',
  },
  {
    id: 'employee-management-system',
    title: 'Employee Management System',
    subtitle: 'Role-Based Admin Portal & Protected REST API',
    category: 'full-stack',
    categoryLabel: 'Full Stack Admin',
    timeframe: '2025',
    organization: 'Full Stack Web Application',
    summary:
      'Developed an administrative portal built on the MERN stack with JWT authentication, granular Role-Based Access Control (RBAC), secure REST endpoints, and protected client routes.',
    challenge:
      'Enterprise HR and administrative operations require strict separation between employee and administrator privileges across both API endpoints and client navigation.',
    architecture:
      'Implemented token-based JWT authentication middleware, role-verified Express.js endpoints, and route guards on the React frontend ensuring unauthorized actions are blocked at every layer.',
    deliverables: [
      'Designed secure REST endpoints enforcing JWT authentication and role-based permissions.',
      'Built protected React routes and role-aware admin views for employee lifecycle management.',
      'Structured MongoDB models and validation for reliable administrative CRUD operations.',
    ],
    stack: ['MERN Stack', 'JWT', 'RBAC', 'Express.js', 'MongoDB'],
    artworkId: 'ems',
    repoUrl: 'https://github.com/Smb2003',
  },
  {
    id: 'international-statement-security',
    title: 'International Statement Security Services',
    subtitle: 'Modular Corporate Web Platform',
    category: 'frontend',
    categoryLabel: 'Corporate Frontend',
    timeframe: '2025',
    organization: 'Client Web Platform',
    summary:
      'Developed a corporate website built with Next.js, React.js, and Tailwind CSS, structured around modular, accessible, and responsive UI components.',
    challenge:
      'Delivering a trustworthy security-sector corporate presence with consistent visual discipline across desktop and mobile viewports while preserving fast SSR/SSG page loads.',
    architecture:
      'Composed semantic Next.js pages backed by modular React components and utility-driven Tailwind CSS layouts prioritizing keyboard accessibility and responsive readability.',
    deliverables: [
      'Built modular, reusable UI components tailored for service overviews and corporate credibility.',
      'Implemented accessible semantic markup and responsive layouts across desktop and mobile devices.',
      'Leveraged Next.js rendering architecture for fast initial loads and clean SEO structure.',
    ],
    stack: ['Next.js', 'React.js', 'Tailwind CSS', 'Responsive UI'],
    artworkId: 'isss',
    repoUrl: 'https://github.com/Smb2003',
  },
  {
    id: 'howl-security-group',
    title: 'HOWL Security Group LLC',
    subtitle: 'Production Client Application & Lead Intake',
    category: 'frontend',
    categoryLabel: 'Production Web App',
    timeframe: '2025',
    organization: 'Client Stakeholder Delivery',
    summary:
      'Delivered a production web application in Next.js and React.js featuring reliable email and contact form integration, built in direct collaboration with client stakeholders.',
    challenge:
      'Translating business stakeholder priorities directly into a dependable production launch where every incoming client inquiry routes cleanly without failed form submissions.',
    architecture:
      'Developed a production-ready Next.js application integrating validated contact workflows and automated email dispatch, iterating directly on stakeholder reviews through launch.',
    deliverables: [
      'Collaborated directly with client stakeholders to scope, refine, and ship production milestones.',
      'Integrated validated contact forms and email delivery pipelines for client inquiries.',
      'Delivered responsive React.js views optimized for production stability.',
    ],
    stack: ['Next.js', 'React.js', 'Email Integration', 'Stakeholder Delivery'],
    artworkId: 'howl',
    repoUrl: 'https://github.com/Smb2003',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'qbs-co',
    role: 'Associate Software Engineer',
    company: 'QBS Co. Pvt. Ltd.',
    period: 'Dec 2025 – Present',
    location: 'Karachi, Pakistan',
    context: 'Enterprise Frontend & Production Systems · Pakistan State Oil (PSO)',
    highlights: [
      'Delivered frontend rebranding and migration of BLUE LPG to PAKGAS for Pakistan State Oil, implementing reusable design tokens and responsive layouts.',
      'Developed reusable, accessible React.js components and integrated RESTful APIs for data fetching, error handling, and form submissions.',
      'Optimized Redux Toolkit state management, resolved memory leaks, and reduced unnecessary component re-renders.',
      'Resolved frontend defects and optimized asset loading to improve application performance and stability.',
      'Collaborated with senior developers in ClickUp sprints to deliver features, refactor legacy code, and maintain code quality.',
    ],
    technologies: ['React.js', 'TypeScript', 'Redux Toolkit', 'RESTful APIs', 'Design Tokens', 'ClickUp'],
  },
  {
    id: '10pearls-shine',
    role: 'MERN Stack Intern',
    company: '10Pearls Shine Program',
    period: 'Sep 2025 – Dec 2025',
    location: 'Karachi, Pakistan',
    context: 'Full Stack Web Engineering & Automated Testing',
    highlights: [
      'Developed a full stack notes management application using MongoDB, Express.js, React.js, and Node.js, with RESTful APIs and CRUD operations.',
      'Implemented real-time search, pinning, tagging, and categorization workflows.',
      'Configured SonarQube static analysis and wrote Jest unit and integration tests across frontend and backend code.',
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Jest', 'SonarQube'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Languages',
    description: 'Typed web engineering, object-oriented fundamentals, and relational querying.',
    items: ['JavaScript (ES6+)', 'TypeScript', 'C#', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Component architecture, server rendering, client state, and responsive design systems.',
    items: [
      'React.js',
      'Next.js (SSR/SSG)',
      'Redux Toolkit',
      'TanStack Query',
      'Material UI',
      'Tailwind CSS',
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    description: 'RESTful service architecture, authentication middleware, and role-based security.',
    items: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'JWT',
      'Role-Based Access Control (RBAC)',
      'CRUD',
    ],
  },
  {
    id: 'databases',
    category: 'Databases',
    description: 'Relational schema design and flexible document data modeling.',
    items: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    id: 'testing-tools',
    category: 'Testing & Tools',
    description: 'Automated testing, static code quality gates, version control, and sprint collaboration.',
    items: [
      'Jest',
      'Unit and Integration Testing',
      'SonarQube',
      'Git',
      'GitHub',
      'ClickUp',
      'Code Review',
      'Cursor',
      'Antigravity',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'uok-bscs',
    degree: 'BS Computer Science',
    institution: 'University of Karachi',
    period: 'Jan 2021 – Nov 2025',
    detail: 'CGPA: 3.35',
  },
  {
    id: 'dgsc-pre-eng',
    degree: 'Intermediate in Pre-Engineering',
    institution: 'Delhi Government Science College',
    period: '2019 – 2021',
    detail: 'Pre-Engineering Track',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'jawan-pakistan',
    title: 'Full Stack Web and App Development',
    issuer: 'Jawan Pakistan',
    period: 'Jan 2025 – Aug 2025',
    distinction: '1st Position',
  },
];

export const MARQUEE_ITEMS = [
  'React.js & Next.js',
  'TypeScript',
  'Node.js & Express.js',
  'Redux Toolkit',
  'TanStack Query',
  'PostgreSQL & MongoDB',
  'RESTful APIs & RBAC',
  'Jest & SonarQube',
] as const;
