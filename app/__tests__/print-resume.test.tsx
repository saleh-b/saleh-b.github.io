import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import certifications from '@/data/resume/certifications';
import work from '@/data/resume/work';
import { CV_PATH } from '@/lib/utils';

const inPublic = (path: string) =>
  existsSync(join(process.cwd(), 'public', path));

describe('resume link data', () => {
  it('gives every company and verification page an https URL', () => {
    const links = [
      ...work.map((job) => job.url),
      ...certifications.map((cert) => cert.verifyUrl),
    ].filter((link): link is string => Boolean(link));

    for (const link of links) {
      expect(new URL(link).protocol, link).toBe('https:');
    }
  });

  it('ships every file it offers for download', () => {
    for (const path of [CV_PATH, ...certifications.map((cert) => cert.file)]) {
      expect(inPublic(path), path).toBe(true);
    }
  });

  // The repository is public, so the German CV, which carries a birth date and
  // a street address, is never added to it.
  it('publishes no Lebenslauf', () => {
    expect(inPublic('Ausbildung Lebenslauf.pdf')).toBe(false);
  });
});
