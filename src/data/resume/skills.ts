export interface Skill {
  title: string;
  category: string;
}

/** Categories and skills keep the order of the CV; neither is re-sorted. */
const groups: Record<string, string[]> = {
  'AI & LLM': [
    'LLM integration (Google Gemini API)',
    'Structured outputs with schema validation',
    'Multimodal input',
    'Prompt engineering',
    'LLM evaluation with golden datasets',
    'Token cost & budget control',
    'AI error handling (retries, dead-letter queues)',
  ],
  'AI-assisted development': [
    'Claude Code (subagents, skills, hooks, project rules)',
    'MCP servers',
    'Spec-driven development',
  ],
  Languages: [
    'TypeScript',
    'JavaScript (ES2015+)',
    'SQL',
    'HTML5',
    'CSS3 / SASS / LESS',
  ],
  Frontend: [
    'React',
    'Next.js (App Router)',
    'React Native / Expo',
    'MUI',
    'Tailwind CSS',
    'TanStack Query',
    'React Hook Form',
    'Zod',
    'next-intl / i18n',
  ],
  Backend: [
    'Node.js',
    'NestJS',
    'Express',
    'Fastify',
    'REST',
    'gRPC / Protocol Buffers',
    'WebSockets (Socket.io)',
    'BullMQ',
    'Google Pub/Sub',
    'OpenAPI / Swagger',
  ],
  Data: [
    'PostgreSQL',
    'Prisma',
    'TypeORM',
    'Drizzle',
    'Redis',
    'MongoDB',
    'MinIO / S3',
  ],
  'DevOps & Cloud': [
    'Docker',
    'Docker Compose',
    'GitLab CI',
    'GitHub Actions',
    'Caddy',
    'Linux servers',
    'Kubernetes (basics)',
    'Firebase',
    'GCP',
    'AWS (SNS, SQS)',
  ],
  'Quality & Ops': [
    'Vitest',
    'Jest',
    'Playwright',
    'Testcontainers',
    'Supertest',
    'Prometheus',
    'Grafana',
    'Loki',
    'OpenTelemetry',
    'SonarCloud',
  ],
  Practices: [
    'Microservices',
    'Modular monoliths',
    'ADRs',
    'Design patterns',
    'SOLID',
    'Code review',
    'Test-driven quality gates',
  ],
};

const skills: Skill[] = Object.entries(groups).flatMap(([category, titles]) =>
  titles.map((title) => ({ title, category })),
);

export { skills };
