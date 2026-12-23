export const profile = {
  name: 'Gian Sarinas',
  headline: 'Full-Stack Software Engineer',
  location: 'Philippines',
  photo: '/1778974876026.jpg',
  intro:
    'Full-stack software engineer focused on backend engineering, software architecture, database engineering, and production system reliability. I turn business requirements into reliable software — from customer-facing problem-solving to deployment.',
  email: 'gsarinas17@gmail.com',
  github: 'https://github.com/gippo05',
  linkedin: 'https://www.linkedin.com/in/gian-sarinas-clssyb-353b74202/',
};

export const navSections = [
  { id: 'projects', label: 'Projects' },
  { id: 'lab', label: 'Engineering Lab' },
  { id: 'github', label: 'GitHub Activity' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
] as const;

export type Project = {
  title: string;
  subtitle: string;
  summary: string;
  stack: string[];
  images: { src: string; alt: string }[];
  live?: string;
  code?: string;
};

// Only verified projects are rendered. Inventory AI is staged below until
// its description, stack, status, links, and screenshot are confirmed.
export const projects: Project[] = [
  {
    title: 'TimeWise',
    subtitle: 'Multi-tenant attendance and workforce workflow SaaS',
    summary:
      'Multi-tenant attendance and workforce workflow SaaS for small businesses that need a cleaner alternative to spreadsheet-based time tracking — company-based tenant separation, Supabase auth and database, role-aware flows, attendance, break logging, leave requests, and an admin review flow.',
    stack: ['Next.js', 'Supabase', 'Tailwind CSS', 'shadcn/ui'],
    images: [
      { src: '/timewise-rebuilt1.jpg', alt: 'TimeWise application screenshot' },
      { src: '/timewise-rebuilt2.jpg', alt: 'TimeWise application screenshot (secondary view)' },
    ],
    live: 'https://timewise-dev-version.vercel.app/auth/login',
    code: 'https://github.com/gippo05/timewise-nextjs',
  },
  {
    title: 'G&N Pawsentials',
    subtitle: 'E-commerce app with checkout flow',
    summary:
      'Full-stack commerce experience focused on product browsing, cart management, admin workflows, and Stripe payments.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
    images: [
      { src: '/G&N pawsentials.jpg', alt: 'G&N Pawsentials storefront screenshot' },
      { src: '/G&N pawsentials-admin.jpg', alt: 'G&N Pawsentials admin screenshot' },
    ],
  },
  {
    title: 'Basketball Scoreboard',
    subtitle: 'Simple software, real-world event utility',
    summary:
      'Digital scoreboard used in a real 3v3 summer league, with interactive scoring controls and a buzzer — avoiding the cost of a physical scoreboard.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    images: [{ src: '/basketballscoreboard.jpg', alt: 'Basketball Scoreboard application screenshot' }],
  },
];

// Deferred — do not render until verified. Shape mirrors Project so adding
// it later is a single move from this array to `projects`.
export const deferredProjects: Array<Partial<Project> & { title: string; status: string }> = [
  { title: 'Inventory AI', status: 'Draft — description, stack, status, links, and screenshot pending confirmation' },
];

export const experience = [
  {
    range: '2025 — Present',
    role: 'Full-Stack Developer',
    company: 'AdVanced',
    summary:
      'Production-oriented SaaS/adtech platform — full-stack development, Stripe and Zoho Invoice integrations, Supabase, VPS backend services, database optimization, QA/risk review, and production-readiness work.',
    confidentialityNote: 'Confidential details are generalized to protect company-specific architecture and implementation.',
  },
  // Deferred: Doveka title, dates, and responsibilities are not yet confirmed.
];

// Condensed from the previous portfolio's sanitized case studies.
export const selectedWork: { title: string; summary: string }[] = [
  {
    title: 'Database Optimization & Resource Cost Avoidance',
    summary: 'Investigated database bloat and cloud resource pressure; applied database maintenance and root-cause fixes to reduce unnecessary resource usage.',
  },
  {
    title: 'VPS Backend Service Deployment Workflow',
    summary: 'Documented a repeatable, rollback-aware deployment workflow with verification and log-checking steps for a VPS-hosted backend service.',
  },
  {
    title: 'Risk-First Technical Audit Framework',
    summary: 'Structured audit approach prioritising database, performance, security, integrations, and regressions in an AI-assisted SaaS codebase.',
  },
  {
    title: 'Payment & Invoicing Integration',
    summary: 'Connected Stripe payment and Zoho Invoice workflows into an existing SaaS platform to support commercial readiness.',
  },
];

export const stack: string[] = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'Supabase',
  'PostgreSQL', 'MongoDB', 'Tailwind CSS', 'REST APIs', 'VPS deployment', 'Git',
];

// Engineering Lab focus areas, shown as scope until verified entries exist.
export const labFocusAreas: string[] = [
  'Local LLM experiments',
  'Architecture & system design',
  'Engineering guardrails & verification',
  'Personal development experiments',
];

export const labEntries: { title: string; category: string; summary: string; date: string }[] = [];

export const writing: { date: string; title: string; excerpt: string; href: string }[] = [];

export const certifications: string[] = [
  'Harvard CS50x — Introduction to Computer Science',
  'The Complete Web Development Bootcamp — Dr. Angela Yu',
  'Lean Six Sigma White Belt',
  'Lean Six Sigma Yellow Belt',
];
