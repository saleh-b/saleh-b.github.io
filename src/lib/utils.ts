/**
 * Shared utility functions and constants
 */

import profile from '@/data/profile.json';
import packageJson from '../../package.json';
import { parseSiteUrl, prefixBasePath } from './site-url.mjs';

const site = parseSiteUrl(packageJson.homepage);

/**
 * The public URL with no trailing slash, from `homepage` in `package.json`,
 * base path included: `https://user.github.io/repo` on a project site.
 */
export const SITE_URL = site.siteUrl;

/** `''` at a root URL, `/repo` on a project site. */
export const BASE_PATH = site.basePath;

/** A root-relative path for a raw `src` or `href`, which Next does not prefix. */
export function withBasePath(path: string): string {
  return prefixBasePath(BASE_PATH, path);
}

export const AUTHOR_NAME = profile.name;
/**
 * The portrait. Used for JSON-LD `image`, where the value should be a picture
 * of the person, not a designed card.
 */
export const SITE_IMAGE_PATH = '/images/me.jpg';
export const SITE_IMAGE_DIMENSIONS = {
  width: 800,
  height: 800,
} as const;

// Canonical one-line bio, shared across page metadata, OpenGraph, and JSON-LD.
export const SITE_DESCRIPTION =
  'Full-stack software engineer in Baku building TypeScript products end to end with Next.js, NestJS and PostgreSQL, including LLM features that run in production.';

/** The downloadable CV, under `public/`. */
export const CV_PATH = '/Saleh-Balakishiyev-Resume.pdf';

/** The phone number as a `tel:` link, which takes no spaces. */
export const PHONE_HREF = `tel:${profile.phone.replace(/\s+/g, '')}`;

export { formatDate, formatMonthYear } from './dates.mjs';
