import { join } from 'node:path';

import sharp from 'sharp';
import { describe, expect, it } from 'vitest';

import {
  breadcrumbNode,
  collectionPageNode,
  HOME_URL,
  PERSON_ID,
  profilePageNode,
  sectionPageNodes,
  WEBSITE_ID,
} from '@/lib/schema';
import { SITE_IMAGE_DIMENSIONS, SITE_IMAGE_PATH, SITE_URL } from '@/lib/utils';

const PROJECTS_URL = `${SITE_URL}/projects/`;

describe('schema nodes', () => {
  // The `@id` references are what hold the published graph together.
  it('links a page to the person and the site', () => {
    expect(profilePageNode({ url: HOME_URL, name: 'Home' })).toMatchObject({
      '@type': 'ProfilePage',
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: { '@id': PERSON_ID },
    });
  });

  it('references a breadcrumb only when requested', () => {
    expect(
      profilePageNode({ url: HOME_URL, name: 'Home' }).breadcrumb,
    ).toBeUndefined();
  });

  it('declares the portrait at its real size', async () => {
    const { width, height } = await sharp(
      join(process.cwd(), 'public', SITE_IMAGE_PATH),
    ).metadata();

    expect(SITE_IMAGE_DIMENSIONS).toEqual({ width, height });
  });

  it('numbers a breadcrumb trail in order', () => {
    const { itemListElement } = breadcrumbNode(PROJECTS_URL, [
      { name: 'Home', url: HOME_URL },
      { name: 'Projects', url: PROJECTS_URL },
    ]);

    expect(itemListElement).toMatchObject([
      { position: 1, item: HOME_URL },
      { position: 2, item: PROJECTS_URL },
    ]);
  });
});

describe('sectionPageNodes', () => {
  it('links a section page to a breadcrumb ending at that page', () => {
    const [page, breadcrumb] = sectionPageNodes(
      collectionPageNode,
      '/projects/',
      'Projects',
      'Work',
    );

    expect(page).toMatchObject({
      '@type': 'CollectionPage',
      url: PROJECTS_URL,
      description: 'Work',
      breadcrumb: { '@id': breadcrumb['@id'] },
    });
    expect(breadcrumb['@id']).toBe(`${PROJECTS_URL}#breadcrumb`);
  });
});
