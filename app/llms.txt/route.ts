import type { Metadata } from 'next';

import routes from '@/data/routes';
import { RESUME_JSON_URL } from '@/lib/resumeJson';
import { AUTHOR_NAME, CV_PATH, SITE_DESCRIPTION, SITE_URL } from '@/lib/utils';
import { metadata as about } from '../about/page';
import { metadata as contact } from '../contact/page';
import { metadata as projects } from '../projects/page';
import { metadata as resume } from '../resume/page';

export const dynamic = 'force-static';

/** Each page's own description, so this file says what the page says. */
const PAGES: Record<string, Metadata> = {
  '/about': about,
  '/contact': contact,
  '/projects': projects,
  '/resume': resume,
};

/** Link text in Markdown: brackets would end it early. */
function linkText(text: string): string {
  return text.replace(/[[\]]/g, '\\$&');
}

function entry(title: string, url: string, description?: string | null) {
  const note = description?.replace(/\s+/g, ' ').trim();
  return `- [${linkText(title)}](${url})${note ? `: ${note}` : ''}`;
}

/**
 * The site as Markdown for language models, in the llms.txt format
 * (https://llmstxt.org): a title, a summary, then sections of links. Built
 * from the routes and the pages' metadata.
 */
export function GET() {
  const pages = routes
    .filter((route) => !route.index)
    .map((route) => {
      const description = PAGES[route.path]?.description;
      // A new route needs its metadata above, or it would be listed bare.
      if (!description) {
        throw new Error(`llms.txt has no description for ${route.path}`);
      }
      return entry(route.label, `${SITE_URL}${route.path}/`, description);
    });

  const body = `# ${AUTHOR_NAME}

> ${SITE_DESCRIPTION}

Every page is static HTML. The résumé is also published as JSON Resume and as a PDF.

## Pages

${pages.join('\n')}

## Data

${entry('Résumé as JSON Resume', RESUME_JSON_URL, 'The résumé in the JSON Resume v1.0.0 schema')}
${entry('CV (PDF)', `${SITE_URL}${CV_PATH}`)}
${entry('Sitemap', `${SITE_URL}/sitemap.xml`)}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
