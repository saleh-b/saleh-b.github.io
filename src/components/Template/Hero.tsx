import Link from 'next/link';

import profile from '@/data/profile.json';
import { smartQuotes } from '@/lib/typography';
import { CV_PATH, withBasePath } from '@/lib/utils';

import Portrait from './Portrait';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="hero-primary">
          <p className="hero-kicker">Full-stack &amp; AI engineering</p>
          <h1 className="hero-title">
            <span className="hero-name">{smartQuotes(profile.name)}</span>
          </h1>
          <p className="hero-tagline">
            I’m a full-stack software engineer building TypeScript products end
            to end, currently at {profile.employer}.
          </p>

          <p className="hero-summary">
            Next.js, NestJS and PostgreSQL, from the interface to self-hosted
            production, plus LLM features that run in production.
          </p>

          <div className="hero-cta">
            <Link href="/about" className="button">
              About me
            </Link>
            <Link href="/resume" className="hero-resume-link">
              View resume
            </Link>
            <a
              href={withBasePath(CV_PATH)}
              className="hero-resume-link"
              download
            >
              Download CV (PDF)
            </a>
          </div>
        </div>

        <figure className="hero-portrait">
          <Portrait width={320} height={320} priority />
          <figcaption>{profile.currentCity}</figcaption>
        </figure>
      </div>
    </section>
  );
}
