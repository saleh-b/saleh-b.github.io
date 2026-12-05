export interface Certification {
  title: string;
  issuer: string;
  /** Date on the certificate: issue date, or exam date for telc. */
  date: string;
  detail?: string;
  /** The issuer's own verification page. */
  verifyUrl?: string;
  /** Root-relative path of the downloadable copy under `public/`. */
  file: string;
}

/** Hand-ordered, newest first. */
const certifications: Certification[] = [
  {
    title: 'telc Deutsch B2',
    issuer: 'telc',
    date: '2026-10-24',
    detail:
      '243 of 300 points, grade “gut” (good). Exam taken in Berlin. Birth details and the verification code are removed from this copy.',
    file: '/certificates/telc-deutsch-b2.pdf',
  },
  {
    title: 'Design Patterns',
    issuer: 'University of Alberta (Coursera)',
    date: '2025-05-17',
    verifyUrl: 'https://coursera.org/verify/1AZN1RQ7RVBQ',
    file: '/certificates/design-patterns-university-of-alberta.pdf',
  },
  {
    title: 'Object-Oriented Design',
    issuer: 'University of Alberta (Coursera)',
    date: '2025-04-27',
    verifyUrl: 'https://coursera.org/verify/XD10U5TMEYXE',
    file: '/certificates/object-oriented-design-university-of-alberta.pdf',
  },
  {
    title: 'Developing Back-End Apps with Node.js and Express',
    issuer: 'IBM (Coursera)',
    date: '2024-08-27',
    detail:
      'Issued as the IBM digital credential “Node and Express Essentials”.',
    verifyUrl: 'https://www.credly.com/go/UfT71xnW',
    file: '/certificates/node-and-express-ibm.pdf',
  },
  {
    title: "Next.js: The Complete Developer's Guide",
    issuer: 'Udemy',
    date: '2024-08-23',
    detail: '15.5 hours, taught by Stephen Grider.',
    verifyUrl: 'https://ude.my/UC-97e5ebed-926e-4c82-9d5b-bf65b81db875',
    file: '/certificates/nextjs-complete-developers-guide.pdf',
  },
  {
    title: "NestJS: The Complete Developer's Guide",
    issuer: 'Udemy',
    date: '2024-08-22',
    detail: '20 hours, taught by Stephen Grider.',
    verifyUrl: 'https://ude.my/UC-a0b617bc-2f02-4e38-a307-af23b646866e',
    file: '/certificates/nestjs-complete-developers-guide.pdf',
  },
];

export default certifications;
