import type { Metadata } from 'next';
import Link from 'next/link';

import { SchemaGraph } from '@/components/Schema';
import Hero from '@/components/Template/Hero';
import PageWrapper from '@/components/Template/PageWrapper';
import { shipped } from '@/data/projects';
import { HOME_URL, profilePageNode } from '@/lib/schema';
import { smartQuotes } from '@/lib/typography';
import { AUTHOR_NAME, SITE_DESCRIPTION, SITE_URL } from '@/lib/utils';

export const metadata: Metadata = {
  description: SITE_DESCRIPTION,
  // The homepage builds its openGraph in the root layout, so it only needs
  // the canonical here. `trailingSlash: true` makes `/` the canonical form.
  alternates: { canonical: `${SITE_URL}/` },
};

export default function HomePage() {
  return (
    <PageWrapper>
      <SchemaGraph
        nodes={[profilePageNode({ url: HOME_URL, name: AUTHOR_NAME })]}
      />
      <Hero />
      <section className="home-work" aria-labelledby="home-work-title">
        <div className="home-work-header">
          <h2 id="home-work-title" className="section-heading">
            Selected work
          </h2>
          <Link href="/projects/" className="home-work-all">
            All projects <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="home-work-list">
          {shipped.slice(0, 3).map((project) => (
            <Link
              key={project.title}
              href="/projects/"
              className="home-work-item"
            >
              <span className="home-work-meta">{project.subtitle}</span>
              <div className="home-work-copy">
                <h3>{smartQuotes(project.title)}</h3>
              </div>
              <span className="home-work-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}
