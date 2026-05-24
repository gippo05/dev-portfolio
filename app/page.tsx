'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';

type Project = {
  title: string;
  subtitle: string;
  summary: string;
  stack: string[];
  highlights: string[];
  image: string;
  secondaryImage?: string;
  implementationAngle?: string;
  live?: string;
  code?: string;
};

type CaseStudy = {
  title: string;
  label: string;
  summary: string;
  problem: string;
  role: string;
  framework?: string[];
  actions: string[];
  impact: string;
  tags: string[];
  confidentialityNote: string;
};

type StackGroup = {
  title: string;
  items: string[];
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 }
};

const techStack: StackGroup[] = [
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS']
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'Supabase', 'REST APIs']
  },
  {
    title: 'Database',
    items: ['PostgreSQL', 'MongoDB', 'SQL', 'Database optimization']
  },
  {
    title: 'Infrastructure & Workflow',
    items: ['VPS deployment', 'Git', 'GitHub', 'Environment variables', 'Deployment documentation', 'Production-readiness checks']
  },
  {
    title: 'AI-Assisted Workflow',
    items: ['AI-assisted development', 'Prompt-driven debugging', 'Code review support', 'Documentation support', 'QA/risk analysis']
  }
];

const publicProjects: Project[] = [
  {
    title: 'TimeWise',
    subtitle: 'Multi-tenant attendance and workforce workflow SaaS',
    summary:
      'TimeWise is a multi-tenant attendance and workforce workflow SaaS designed for small businesses that need a cleaner alternative to spreadsheet-based time tracking.',
    stack: ['Next.js', 'Supabase', 'Tailwind CSS', 'shadcn/ui'],
    highlights: [
      'Company-based tenant separation',
      'Supabase authentication and database',
      'Role-aware flows',
      'Attendance tracking',
      'Break logging',
      'Leave request workflow',
      'Admin review flow',
      'Business workflow implementation'
    ],
    implementationAngle:
      'Designed around real operational workflows: onboarding a company, managing employees, tracking attendance, handling breaks, reviewing leave requests, and giving admins clearer visibility into workforce activity.',
    image: '/timewise-rebuilt1.jpg',
    secondaryImage: '/timewise-rebuilt2.jpg',
    live: 'https://timewise-dev-version.vercel.app/auth/login',
    code: 'https://github.com/gippo05/timewise-nextjs'
  },
  {
    title: 'G&N Pawsentials',
    subtitle: 'E-commerce app with checkout flow',
    summary: 'A full-stack commerce experience focused on product browsing, cart management, admin workflows, and payments.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
    highlights: ['Stripe checkout integration', 'CRUD cart interactions', 'Responsive storefront UI', 'Admin product management'],
    image: '/G&N pawsentials.jpg',
    secondaryImage: '/G&N pawsentials-admin.jpg'
  },
  {
    title: 'Basketball Scoreboard',
    subtitle: 'Simple software, real-world event utility',
    summary: 'A digital scoreboard used in a real 3v3 summer league, helping avoid the cost of buying a physical scoreboard.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    highlights: ['Built for a real event', 'Interactive scoring controls', 'Buzzer feature'],
    image: '/basketballscoreboard.jpg'
  }
];

const caseStudies: CaseStudy[] = [
  {
    title: 'Database Optimization & Resource Cost Avoidance',
    label: 'Sanitized Professional Case Study',
    summary:
      'Investigated database bloat and cloud resource pressure in a production-oriented SaaS platform, then helped reduce unnecessary resource usage through database maintenance, root-cause fixes, and code optimization.',
    problem:
      'The application was experiencing database/storage bloat and increased cloud resource usage, creating pressure to upgrade infrastructure prematurely.',
    role:
      'Investigated contributing causes, supported database maintenance work, optimized inefficient code paths, and helped reduce unnecessary platform resource usage.',
    actions: [
      'Investigated database bloat and storage growth.',
      'Applied database maintenance where appropriate, including VACUUM FULL.',
      'Identified and fixed root causes contributing to unnecessary bloat/resource usage.',
      'Optimized inefficient code paths affecting cloud instance usage.',
      "Helped reduce pressure on the application's cloud resources."
    ],
    impact:
      'Reclaimed disk space, reduced unnecessary resource pressure, and helped avoid premature infrastructure upgrades before heavier production traffic.',
    tags: ['PostgreSQL', 'Database Optimization', 'Performance', 'Resource Efficiency', 'Production Readiness'],
    confidentialityNote: 'Details are generalized to protect company-specific architecture and implementation details.'
  },
  {
    title: 'VPS Backend Service Deployment Workflow',
    label: 'Sanitized Professional Case Study',
    summary:
      'Documented and supported a safer, repeatable deployment workflow for a VPS-hosted backend service connected to a production-oriented SaaS platform.',
    problem:
      'A backend service needed a clearer and more repeatable deployment process instead of relying on ad-hoc manual updates.',
    role:
      'Supported and documented deployment steps, verification checks, operational handover details, and rollback-aware thinking.',
    actions: [
      'Documented VPS deployment steps.',
      'Clarified service update procedures.',
      'Added post-deployment verification checks.',
      'Included log-checking and validation steps.',
      'Helped make the workflow easier for another developer to follow.',
      'Added basic rollback and risk-awareness considerations.'
    ],
    impact:
      'Improved deployment clarity, reduced ambiguity, and made the process more repeatable for production-readiness work.',
    tags: ['VPS', 'Deployment', 'Backend Service', 'Documentation', 'Production Workflow'],
    confidentialityNote: 'Service details are generalized to avoid exposing company-specific infrastructure.'
  },
  {
    title: 'Risk-First Technical Audit Framework',
    label: 'Sanitized Professional Case Study',
    summary:
      'Introduced a structured audit approach for reviewing features in an AI-assisted / rapidly built SaaS codebase, focusing first on the highest-risk areas: database, performance, security, integrations, and regressions.',
    problem:
      'Feature validation lacked a consistent starting point, which made it harder to identify production risks systematically.',
    role:
      'Coached another developer on how to approach technical audits using a risk-first framework instead of checking features randomly.',
    framework: ['Database behavior', 'Performance risks', 'Security and access control', 'Integration flow', 'Regression impact', 'User/business workflow'],
    actions: [
      'Introduced a repeatable review framework.',
      'Explained why database, performance, and security should be checked early.',
      'Helped improve audit direction for SaaS feature validation.',
      'Encouraged deeper technical reasoning instead of surface-level checking.'
    ],
    impact:
      'Improved review quality, reduced blind spots, and helped create a more systematic approach to QA and technical audits.',
    tags: ['QA', 'Technical Auditing', 'Security', 'Performance', 'Systems Thinking', 'Engineering Process'],
    confidentialityNote: 'Details are generalized and do not include proprietary implementation details.'
  },
  {
    title: 'Payment & Invoicing Integration for a SaaS Platform',
    label: 'Sanitized Professional Case Study',
    summary: 'Integrated payment and invoicing workflows into an existing SaaS platform to support commercial readiness.',
    problem: 'The platform needed connected payment and invoicing flows to support monetization and business operations.',
    role: 'Connected existing frontend/backend flows with third-party payment and invoicing systems.',
    actions: [
      'Integrated Stripe payment functionality.',
      'Integrated Zoho Invoice workflows.',
      'Connected frontend and backend payment-related flows.',
      'Supported validation and error-handling improvements.',
      "Helped align billing functionality with the platform's commercial-readiness goals."
    ],
    impact: 'Helped move the platform closer to being commercially usable by supporting revenue-related workflows.',
    tags: ['Stripe', 'Zoho Invoice', 'Payments', 'SaaS', 'API Integration', 'Commercial Readiness'],
    confidentialityNote: 'Details are generalized to protect company-specific business logic and implementation details.'
  }
];

const trustSignals = [
  'Trusted to provide technical evaluation and recommendations on infrastructure/resource decisions.',
  'Contributed to launch-readiness and hardening work for a production-oriented SaaS/adtech platform.',
  'Coached another developer on risk-first technical auditing.',
  'Reduced database/resource pressure and helped avoid unnecessary infrastructure upgrades.',
  'Strong BPO, customer-facing, and sales background before software development.'
];

const certifications = [
  'Harvard CS50x - Introduction to Computer Science',
  'The Complete Web Development Bootcamp - Dr. Angela Yu',
  'Lean Six Sigma White Belt',
  'Lean Six Sigma Yellow Belt'
];

export default function PortfolioHomepage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const themeClass = isDarkMode ? 'theme-dark' : 'theme-light';

  return (
    <motion.main
      className={`${themeClass} portfolio-shell min-h-screen`}
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: 0.05 }}
    >
      <button
        type="button"
        className="theme-toggle"
        onClick={() => setIsDarkMode((current) => !current)}
        aria-pressed={isDarkMode}
      >
        {isDarkMode ? 'Light mode' : 'Dark mode'}
      </button>

      <section className="hero-section">
        <div className="site-container hero-grid">
          <motion.div variants={fadeUp} className="hero-copy">
            <p className="eyebrow">Gian Sarinas • Philippines</p>
            <h1>I build and improve business software from workflow to deployment.</h1>
            <p className="role-line">Full-Stack Developer • AI-Assisted SaaS Systems • Implementation & Production Workflows</p>
            <p className="hero-subtitle">
              Full-stack developer focused on AI-assisted SaaS systems, implementation workflows, production readiness, and solving messy operational problems.
            </p>
            <p className="hero-positioning">
              I combine full-stack development, customer-facing problem-solving, systems thinking, and AI-assisted workflows to turn business requirements into reliable software.
            </p>
            <div className="action-row">
              <a className="btn primary" href="#projects">
                View Projects & Case Studies
              </a>
              <a className="btn secondary" href="#contact">
                Contact Me
              </a>
              <a className="text-link" href="https://github.com/gippo05">
                GitHub
              </a>
              <a className="text-link" href="https://www.linkedin.com/in/gian-sarinas-clssyb-353b74202/">
                LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.aside variants={fadeUp} className="identity-card">
            <div className="portrait-wrap">
              <Image
                src="/1778974876026.jpg"
                alt="Portrait of Gian Sarinas"
                fill
                priority
                sizes="(max-width: 768px) 240px, 280px"
                className="portrait-image"
              />
            </div>
            <div>
              <p className="identity-label">Full-Stack Developer</p>
              <h2>Gian Sarinas</h2>
              <p>Implementation-minded developer working across product flows, integrations, QA, deployment, and production-readiness work.</p>
            </div>
          </motion.aside>
        </div>
      </section>

      <section className="section compact">
        <div className="site-container proof-strip">
          {['Production-readiness work', 'SaaS integrations', 'Database optimization', 'Deployment workflows'].map((item) => (
            <div key={item} className="proof-pill">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="section">
        <div className="site-container two-column">
          <motion.div variants={fadeUp} className="section-heading">
            <p className="eyebrow">About</p>
            <h2>Business context first, then technical execution.</h2>
          </motion.div>
          <motion.div variants={fadeUp} className="content-card prose-card">
            <p>
              I&apos;m a full-stack developer focused on building AI-assisted SaaS systems, production-ready workflows, and business software that solves real operational problems.
            </p>
            <p>
              At AdVanced, I contribute beyond isolated feature development. My work spans frontend, backend, Supabase, third-party integrations, QA coordination, deployment workflows, infrastructure documentation, technical risk review, and production-readiness tasks.
            </p>
            <p>
              Before software development, I spent years in BPO, customer-facing, and sales environments. That background trained me to communicate clearly, understand customer pain points, handle ambiguity, ask better questions, and stay calm when problems are unclear or urgent.
            </p>
            <p>
              I now apply that same problem-solving mindset to software delivery, translating business needs into technical execution and helping turn messy requirements into reliable systems.
            </p>
            <p>
              I&apos;m especially interested in Forward-Deployed Engineering, implementation engineering, and AI-powered business systems: working close to real users, understanding their workflows, solving high-impact problems, and shipping software that creates business value.
            </p>
          </motion.div>
        </div>
      </section>

      <section id="experience" className="section alt-section">
        <div className="site-container">
          <motion.div variants={fadeUp} className="section-heading narrow">
            <p className="eyebrow">Experience</p>
            <h2>Production-oriented work across development, deployment, and risk review.</h2>
          </motion.div>

          <motion.article variants={fadeUp} className="timeline-card">
            <div className="timeline-dot" />
            <div className="timeline-topline">
              <div>
                <h3>Full-Stack Developer</h3>
                <p>AdVanced</p>
              </div>
              <span>2025 - Present</span>
            </div>
            <p className="timeline-summary">
              Contributing to a production-oriented SaaS/adtech platform in a cross-functional technical role spanning full-stack development, integrations, QA/risk review, database optimization, deployment workflows, technical coordination, and production-readiness work.
            </p>
            <ul className="detail-list">
              <li>Integrated and connected payment and invoicing workflows using Stripe and Zoho Invoice.</li>
              <li>Supported backend/frontend fixes and third-party integration workflows.</li>
              <li>Helped deploy, wire, refine, and validate a VPS-hosted backend service connected to the platform.</li>
              <li>Investigated database bloat and resource pressure, applied optimization work, and helped reduce unnecessary cloud instance usage.</li>
              <li>Contributed to Stripe hardening, production-readiness checks, and risk-first QA review.</li>
              <li>Coached another developer on technical auditing using a database, performance, security, integration, and regression-risk framework.</li>
              <li>Prepared technical updates, delivery reports, and documentation to support stakeholder visibility.</li>
            </ul>
            <p className="confidential-note">Confidential details are generalized to protect company-specific architecture and implementation.</p>
          </motion.article>
        </div>
      </section>

      <section id="stack" className="section">
        <div className="site-container">
          <motion.div variants={fadeUp} className="section-heading narrow">
            <p className="eyebrow">Tech Stack</p>
            <h2>Grouped around how work actually ships.</h2>
          </motion.div>
          <div className="stack-grid">
            {techStack.map((group) => (
              <motion.article variants={fadeUp} key={group.title} className="content-card stack-card">
                <h3>{group.title}</h3>
                <div className="tag-list">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section alt-section">
        <div className="site-container">
          <motion.div variants={fadeUp} className="section-heading narrow">
            <p className="eyebrow">Projects & Case Studies</p>
            <h2>Public builds plus sanitized professional implementation work.</h2>
          </motion.div>

          <div className="subsection-heading">
            <h3>Public Projects</h3>
          </div>
          <div className="project-list">
            {publicProjects.map((project) => (
              <motion.article variants={fadeUp} key={project.title} className="project-card">
                <div className="project-body">
                  <p className="eyebrow">{project.subtitle}</p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  {project.implementationAngle && (
                    <div className="implementation-box">
                      <strong>Implementation Angle</strong>
                      <span>{project.implementationAngle}</span>
                    </div>
                  )}
                  <ul className="compact-list">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="tag-list">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  {(project.live || project.code) && (
                    <div className="action-row small">
                      {project.live && (
                        <a className="btn primary" href={project.live}>
                          Live demo
                        </a>
                      )}
                      {project.code && (
                        <a className="btn secondary" href={project.code}>
                          View code
                        </a>
                      )}
                    </div>
                  )}
                </div>
                <div className="project-media">
                  <button type="button" onClick={() => setPreview(project.image)} aria-label={`Open ${project.title} preview`}>
                    <Image src={project.image} alt={`${project.title} preview`} width={1100} height={720} />
                  </button>
                  {project.secondaryImage && (
                    <button type="button" onClick={() => setPreview(project.secondaryImage ?? null)} aria-label={`Open ${project.title} secondary preview`}>
                      <Image src={project.secondaryImage} alt={`${project.title} secondary preview`} width={1100} height={720} />
                    </button>
                  )}
                </div>
              </motion.article>
            ))}
          </div>

          <div className="subsection-heading spaced">
            <h3>Sanitized Professional Case Studies</h3>
          </div>
          <div className="case-grid">
            {caseStudies.map((caseStudy) => (
              <motion.article variants={fadeUp} key={caseStudy.title} className="case-card">
                <p className="eyebrow">{caseStudy.label}</p>
                <h3>{caseStudy.title}</h3>
                <p>{caseStudy.summary}</p>
                <div className="tag-list">
                  {caseStudy.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <button type="button" className="btn secondary" onClick={() => setActiveCaseStudy(caseStudy)}>
                  View Case Study
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="trust" className="section">
        <div className="site-container two-column">
          <motion.div variants={fadeUp} className="section-heading">
            <p className="eyebrow">Trust Signals</p>
            <h2>Factual proof points, no invented testimonials.</h2>
          </motion.div>
          <motion.div variants={fadeUp} className="content-card">
            <ul className="detail-list">
              {trustSignals.map((signal) => (
                <li key={signal}>{signal}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <section id="certifications" className="section alt-section">
        <div className="site-container">
          <motion.div variants={fadeUp} className="section-heading narrow">
            <p className="eyebrow">Certifications</p>
            <h2>Training across fundamentals, web development, and process improvement.</h2>
          </motion.div>
          <div className="cert-grid">
            {certifications.map((certification) => (
              <motion.div variants={fadeUp} key={certification} className="content-card cert-card">
                {certification}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="site-container contact-card">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Let&apos;s build something useful.</h2>
            <p>Open to full-time roles, implementation-heavy engineering work, and software projects that need practical product thinking.</p>
          </div>
          <div className="contact-actions">
            <a className="btn primary" href="mailto:gsarinas17@gmail.com">
              Email
            </a>
            <a className="btn secondary" href="https://www.linkedin.com/in/gian-sarinas-clssyb-353b74202/">
              LinkedIn
            </a>
            <a className="btn secondary" href="https://github.com/gippo05">
              GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">© 2026 Gian Sarinas. All rights reserved.</footer>

      {activeCaseStudy && (
        <div className="modal-backdrop" onClick={() => setActiveCaseStudy(null)}>
          <motion.article
            className="case-modal"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <p className="eyebrow">{activeCaseStudy.label}</p>
                <h2>{activeCaseStudy.title}</h2>
              </div>
              <button type="button" onClick={() => setActiveCaseStudy(null)}>
                Close
              </button>
            </div>
            <p className="modal-summary">{activeCaseStudy.summary}</p>
            <div className="modal-grid">
              <div>
                <h3>Problem</h3>
                <p>{activeCaseStudy.problem}</p>
              </div>
              <div>
                <h3>My Role</h3>
                <p>{activeCaseStudy.role}</p>
              </div>
            </div>
            {activeCaseStudy.framework && (
              <div className="modal-panel">
                <h3>Framework</h3>
                <ul className="compact-list">
                  {activeCaseStudy.framework.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="modal-panel">
              <h3>Actions Taken</h3>
              <ul className="compact-list">
                {activeCaseStudy.actions.map((action) => (
                  <li key={action}>{action}</li>
                ))}
              </ul>
            </div>
            <div className="modal-grid">
              <div>
                <h3>Impact</h3>
                <p>{activeCaseStudy.impact}</p>
              </div>
              <div>
                <h3>Confidentiality Note</h3>
                <p>{activeCaseStudy.confidentialityNote}</p>
              </div>
            </div>
          </motion.article>
        </div>
      )}

      {preview && (
        <div className="modal-backdrop image-backdrop" onClick={() => setPreview(null)}>
          <motion.div
            className="image-modal"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(event) => event.stopPropagation()}
          >
            <Image src={preview} alt="Project preview" width={1600} height={1000} />
          </motion.div>
        </div>
      )}
    </motion.main>
  );
}
