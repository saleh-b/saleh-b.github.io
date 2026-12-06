/** A product built within a role, with its own heading under the employer. */
export interface Workstream {
  name: string;
  description: string;
  highlights: string[];
}

/** Based on the JSON Resume work item, with local extensions. */
export interface Position {
  name: string;
  position: string;
  /** The employer's website. Omitted where there is no public one to link. */
  url?: string;
  startDate: string;
  endDate?: string;
  /**
   * Marks an open-ended role that ran alongside the primary career. Omitted
   * means full-time; `sortPositions` uses this to keep an enduring side role
   * from outranking every later full-time position.
   */
  commitment?: 'part-time';
  summary?: string;
  highlights?: string[];
  workstreams?: Workstream[];
}

const work: Position[] = [
  {
    name: 'Charisma Union MMC',
    position: 'Full-Stack Engineer & System Architect',
    startDate: '2026-03-01',
    workstreams: [
      {
        name: 'ELCOM PM',
        description:
          'Internal operations platform for the ELCOM group (signage and advertising production), live in production.',
        highlights: [
          'Sole developer and system architect of the platform used by ~50 people across 5 legal entities and 4 business units; every customer order runs through it as a project of stages, operations and approval gates.',
          'Designed a modular, process-agnostic architecture in which business processes plug in as code-defined manifests, and recorded the key design choices in 70+ architecture decision records (ADRs).',
          'Built a pnpm/Turborepo monorepo with four parts: a NestJS + Fastify API with a BullMQ background worker, a Next.js 16 / React 19 web app, an admin CLI, and shared Zod contracts that generate the OpenAPI spec and the typed frontend client.',
          'Modeled the domain in PostgreSQL with Prisma (67 models implemented toward a 109-table target data model). Added TOTP two-factor authentication, Argon2 password hashing, MinIO file storage, and PDF and Excel exports.',
          'Set up self-hosted production with one-command provisioning: hardened Ubuntu host, Docker Compose, Caddy with automatic TLS, health-gated releases with automatic rollback, and nightly encrypted off-site backups that are verified weekly.',
          'Added monitoring with Prometheus, Grafana and Loki plus alert rules. Quality is enforced by ~490 test files (Vitest unit tests, Testcontainers integration tests on real PostgreSQL and Redis, Playwright end-to-end tests) and a pre-push pipeline that checks types, dependency boundaries and translations.',
          'Set up an agentic workflow on Claude Code to develop the platform: a custom research subagent that answers questions from the ~25,000-line specification package with citations, project skills for picking up tasks and wrapping up sessions, and hooks that check roadmap–spec alignment at session start and block unapproved edits to spec artifacts.',
        ],
      },
      {
        name: 'Charisma Task Manager',
        description:
          'AI product that captures tasks from WhatsApp work groups.',
        highlights: [
          'Led development of an AI product that turns WhatsApp work-group conversations into a personal task list for each team member, so the team doesn’t have to change how it works. Currently running with a pilot customer.',
          'Built the LLM extraction pipeline on Google Gemini. It is multimodal (text, voice notes, images, documents) and every model response is validated against a Zod schema. It never drops a failure silently: retries with backoff, a dead-letter queue, and per-request token cost tracking with budget caps.',
          'Built an evaluation harness that scores prompt and model changes against hand-labelled (golden) datasets in Azerbaijani and Russian, covering single and multiple tasks, deadlines, edge cases and negative examples. Kept the model provider swappable behind an interface, with a mock provider so tests are deterministic.',
          'Built the NestJS server with Drizzle ORM, PostgreSQL and Redis; integrated Google Sheets and Drive as the customer-owned data store; packaged a per-customer Docker deployment stack (WAHA, n8n, Redis, API).',
          'Grew the test suite to 1,700+ automated tests. When the database-backed tests were wired into CI, they caught two production data-layer bugs before customers hit them.',
        ],
      },
    ],
  },
  {
    name: 'ELSOFT LLC',
    position: 'Full-Stack Developer (remote)',
    startDate: '2023-08-01',
    endDate: '2026-08-01',
    workstreams: [
      {
        name: 'APD Voice (formerly TIBBNET)',
        description:
          'Telemedicine platform for patients, physicians and clinics (NestJS microservices, gRPC, Pub/Sub).',
        highlights: [
          'Main engineer on the APD Voice web platform (Next.js, TypeScript, MUI), with ~80% of its 2,100+ commits. Built the patient, physician and admin portals: online appointments, Zoom video sessions, e-prescriptions and printable medical reports, physician onboarding and scheduling, subscriptions and payments.',
          'Implemented Firebase sign-in with Google, Apple, Facebook and Microsoft; multi-language UI with next-intl; typed API clients generated from OpenAPI; data fetching with TanStack Query; forms with React Hook Form and Zod. Turned Figma designs into pixel-accurate responsive interfaces for mobile, tablet and desktop.',
          'Top contributor to the real-time chat microservice (NestJS, Socket.io with a Redis adapter for horizontal scaling, gRPC, PostgreSQL/TypeORM): chat sessions, unread-message tracking, physician reviews, Firebase push notifications, WhatsApp webhooks and AWS SNS events.',
          'Replaced SMS with WhatsApp messaging in the notification microservice and added Firebase push and Gmail API email channels with health checks. In the identity service, built the user-account and device-token endpoints (gRPC, Prisma).',
          'Built the subscription checkout and payment-history web app (Next.js) as its top contributor. Worked through Jira-tracked merge requests with code review and SonarCloud quality gates.',
        ],
      },
      {
        name: 'VECRIS',
        description: 'Scholarly research platform for historical texts.',
        highlights: [
          'Lead contributor (~2/3 of commits) to the NestJS 11 / Prisma / PostgreSQL backend: a system of record with an audit trail, so every accepted scholarly claim can be traced to who decided it, when, and on what evidence.',
          'Built GitLab CI with unit and Testcontainers integration tests, an 80% coverage gate, and security checks: gitleaks secret scanning, Trivy dependency and container scanning, Semgrep static analysis (SAST) and OWASP ZAP dynamic scanning (DAST). Wrote Kubernetes jobs for database migrations and seeding.',
          'Built the Next.js 16 frontend with OpenTelemetry tracing and Prometheus metrics. Wrote the onboarding guide for incoming developers, which explains each architectural decision with its benefits, costs and simpler alternatives.',
        ],
      },
    ],
  },
  {
    name: 'Cheweek LLC',
    position: 'Frontend Web Developer',
    url: 'https://cheweek.az',
    startDate: '2021-07-01',
    endDate: '2023-07-01',
    highlights: [
      'Built responsive web, tablet and mobile interfaces from Figma designs with React, Next.js, SASS and LESS, and led UI projects that improved usability for customers.',
      'Introduced design patterns (MVC, Singleton) in the React and Node.js codebases to make them easier to read and maintain. Wrote front-end documentation (HTML, CSS, JavaScript, TypeScript) that made onboarding faster.',
      'Mentored 3 junior developers in React, Next.js and CSS preprocessors.',
    ],
  },
];

export default work;
