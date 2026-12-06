/**
 * The register of things I have built.
 *
 * `shipped` renders as "Selected work". `archive` is for older experiments and
 * its section is left out while it is empty.
 *
 * Entries are hand-ordered: live work first, then finished work.
 */
type ProjectStatus = 'shipped' | 'archive';

export interface Project {
  title: string;
  /** Role or one-line positioning. Rendered as a mono label. */
  subtitle?: string;
  /**
   * Public destination for the work. Entries without one are rendered as
   * visibly inert rather than as cards that look clickable and are not.
   */
  link?: string;
  /** Employer in `src/data/resume/work.ts` the work was done for. */
  sourceWork?: string;
  /** Screenshot, where one exists. */
  image?: string;
  /** ISO date the work started. */
  date: string;
  /** ISO date project activity ended. Omitted on live work. */
  endDate?: string;
  /** Only the year of `date` is known, so no month is shown. */
  yearOnly?: boolean;
  ongoing?: boolean;
  desc: string;
  tech?: string[];
  status: ProjectStatus;
}

const data: Project[] = [
  {
    title: 'ELCOM PM',
    subtitle: 'Sole developer & system architect',
    sourceWork: 'Charisma Union MMC',
    date: '2026-03-01',
    ongoing: true,
    desc: 'Internal operations platform for a group of 5 companies in signage and advertising production, used by ~50 people and live in production. Every customer order runs through it as a project of stages, operations and approval gates. Backed by 70+ architecture decision records and ~490 test files.',
    tech: [
      'NestJS',
      'Fastify',
      'Next.js 16',
      'PostgreSQL',
      'Prisma',
      'BullMQ',
      'Docker Compose',
      'Claude Code',
      'Spec-driven development',
    ],
    status: 'shipped',
  },
  {
    title: 'Charisma Task Manager',
    subtitle: 'Led development',
    sourceWork: 'Charisma Union MMC',
    date: '2026-01-01',
    yearOnly: true,
    ongoing: true,
    desc: 'AI product that turns WhatsApp work-group conversations into a personal task list for each team member. A multimodal Google Gemini pipeline reads text, voice notes, images and documents, with schema-validated output, evaluations on golden datasets in Azerbaijani and Russian, and 1,700+ automated tests. Running with a pilot customer.',
    tech: [
      'Google Gemini',
      'NestJS',
      'Drizzle',
      'PostgreSQL',
      'Redis',
      'Zod',
      'Claude Code',
      'Spec-driven development',
    ],
    status: 'shipped',
  },
  {
    title: 'APD Voice',
    subtitle: 'Main web engineer · ELSOFT',
    link: 'https://www.apdvoice.com/en',
    sourceWork: 'ELSOFT LLC',
    date: '2023-08-01',
    endDate: '2026-08-01',
    desc: 'Telemedicine platform for patients, physicians and clinics. Built the patient, physician and admin portals (~80% of 2,100+ commits) and was top contributor to the real-time chat microservice.',
    tech: ['Next.js', 'TypeScript', 'MUI', 'NestJS', 'Socket.io', 'gRPC'],
    status: 'shipped',
  },
  {
    title: 'VECRIS',
    subtitle: 'Lead backend contributor · ELSOFT',
    sourceWork: 'ELSOFT LLC',
    date: '2026-05-01',
    endDate: '2026-08-01',
    desc: 'Scholarly research platform for historical texts. A system of record with an audit trail, so every accepted claim can be traced to who decided it, when, and on what evidence. Built GitLab CI with an 80% coverage gate and security scanning.',
    tech: [
      'NestJS 11',
      'Prisma',
      'PostgreSQL',
      'Next.js 16',
      'GitLab CI',
      'Claude Code',
      'Spec-driven development',
    ],
    status: 'shipped',
  },
  {
    title: 'Cheweek ERP',
    subtitle: 'Frontend developer · Cheweek',
    link: 'https://cheweek.az/',
    sourceWork: 'Cheweek LLC',
    date: '2021-07-01',
    endDate: '2023-07-01',
    desc: 'ERP web product with a live site at cheweek.az. Built responsive web, tablet and mobile interfaces from Figma designs, and led UI projects that improved usability for customers.',
    tech: ['React', 'Next.js', 'SASS', 'LESS'],
    status: 'shipped',
  },
];

export default data;

/** The register: production work, in the order written above. */
export const shipped = data.filter((project) => project.status === 'shipped');

/** Older experiments. */
export const archive = data.filter((project) => project.status === 'archive');
