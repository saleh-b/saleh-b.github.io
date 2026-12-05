import { describe, expect, it } from 'vitest';

import certifications from '../resume/certifications';
import { skills } from '../resume/skills';

const unique = (values: readonly unknown[]) =>
  new Set(values).size === values.length;

describe('data the site publishes', () => {
  it('has no duplicate entries', () => {
    expect(unique(certifications.map((cert) => cert.title))).toBe(true);
    expect(unique(certifications.map((cert) => cert.file))).toBe(true);
    expect(unique(skills.map((skill) => skill.title))).toBe(true);
  });

  it('dates every certification with a real calendar day', () => {
    for (const { date } of certifications) {
      expect(new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10)).toBe(
        date,
      );
    }
  });
});
