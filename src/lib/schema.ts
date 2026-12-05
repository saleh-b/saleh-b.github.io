import { profiles } from '@/data/contact';
import profile from '@/data/profile.json';
import work from '@/data/resume/work';
import { currentPosition } from '@/lib/career';
import {
  AUTHOR_NAME,
  SITE_DESCRIPTION,
  SITE_IMAGE_DIMENSIONS,
  SITE_IMAGE_PATH,
  SITE_URL,
} from '@/lib/utils';

/**
 * Centralised JSON-LD (schema.org) graph builders.
 *
 * Every node carries a stable `@id` so crawlers can merge the same entity
 * across pages (e.g. the homepage Person and a blog post's author resolve to
 * one knowledge-graph node). Pages compose these builders into a single
 * `@graph` document through `SchemaGraph`.
 */

// Stable node identifiers, referenced across pages.
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const SITE_LANGUAGE = 'en-US';
const SITE_IMAGE = `${SITE_URL}${SITE_IMAGE_PATH}`;
export const HOME_URL = `${SITE_URL}/`;

type SchemaNode = Record<string, unknown>;

interface Crumb {
  name: string;
  url: string;
}

/** Reference to the canonical Person node. */
const PERSON_REF = { '@id': PERSON_ID };

/** Reference to the canonical WebSite node. */
const WEBSITE_REF = { '@id': WEBSITE_ID };

/** The portrait, under an `@id` of its own for each node that shows it. */
function portraitImage(id: string): SchemaNode {
  return {
    '@type': 'ImageObject',
    '@id': `${SITE_URL}/#${id}`,
    url: SITE_IMAGE,
    width: SITE_IMAGE_DIMENSIONS.width,
    height: SITE_IMAGE_DIMENSIONS.height,
    caption: AUTHOR_NAME,
  };
}

/**
 * The canonical Person entity. Emitted site-wide so every page anchors to the
 * same node; other nodes reference it via {@link PERSON_REF} instead of
 * repeating its properties.
 */
export function personNode(): SchemaNode {
  const socialLinks = profiles.map((item) => item.link);
  const currentJob = currentPosition(work);

  const [givenName, ...familyParts] = AUTHOR_NAME.split(' ');
  const familyName = familyParts.join(' ');

  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: AUTHOR_NAME,
    givenName,
    familyName,
    url: HOME_URL,
    image: portraitImage('person-image'),
    description: SITE_DESCRIPTION,
    ...(currentJob && { jobTitle: currentJob.position }),
    email: profile.email,
    sameAs: socialLinks,
    ...(currentJob && {
      worksFor: {
        '@type': 'Organization',
        name: currentJob.name,
        ...(currentJob.url && { url: currentJob.url }),
      },
    }),
  };
}

/**
 * The canonical WebSite entity. Tells crawlers how to name the site in search
 * results. Emitted site-wide alongside {@link personNode}.
 */
export function websiteNode(): SchemaNode {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: HOME_URL,
    name: AUTHOR_NAME,
    alternateName: ['saleh-b'],
    description: SITE_DESCRIPTION,
    inLanguage: SITE_LANGUAGE,
    publisher: PERSON_REF,
    image: portraitImage('website-image'),
  };
}

/**
 * A BreadcrumbList for a page. `crumbs` should describe the categorisation path
 * ending at the current page. The node id is anchored to the page url.
 */
export function breadcrumbNode(pageUrl: string, crumbs: Crumb[]): SchemaNode {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

interface PageNodeOptions {
  url: string;
  name: string;
  description?: string;
  /** Attaches a `breadcrumb` reference (the BreadcrumbList must also be emitted). */
  hasBreadcrumb?: boolean;
}

function baseWebPage(
  type: string,
  { url, name, description, hasBreadcrumb }: PageNodeOptions,
): SchemaNode {
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    isPartOf: WEBSITE_REF,
    inLanguage: SITE_LANGUAGE,
    ...(description ? { description } : {}),
    ...(hasBreadcrumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
  };
}

/** The page node and breadcrumb every top-level section publishes. */
export function sectionPageNodes(
  buildPage: (options: PageNodeOptions) => SchemaNode,
  path: string,
  name: string,
  description: string,
): [SchemaNode, SchemaNode] {
  const url = `${SITE_URL}${path}`;

  return [
    buildPage({ url, name, description, hasBreadcrumb: true }),
    breadcrumbNode(url, [
      { name: 'Home', url: HOME_URL },
      { name, url },
    ]),
  ];
}

/** A WebPage subtype describing a page about a person (e.g. home, about). */
export function profilePageNode(options: PageNodeOptions): SchemaNode {
  return {
    ...baseWebPage('ProfilePage', options),
    mainEntity: PERSON_REF,
  };
}

/** A WebPage subtype for pages that list things, such as `/projects`. */
export function collectionPageNode(options: PageNodeOptions): SchemaNode {
  return {
    ...baseWebPage('CollectionPage', options),
    about: PERSON_REF,
  };
}
