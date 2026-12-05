import { describe, expect, it } from 'vitest';

import projects, { shipped } from '../projects';
import work from '../resume/work';

/** Throws on non-ISO strings; differs on dates such as `2026-02-31` that normalize. */
function normalized(date: string): string {
  return new Date(`${date}T00:00:00.000Z`).toISOString().slice(0, 10);
}

function numericClaims(value: string): string[] {
  return (value.match(/\d[\d,]*(?:\.\d+)?(?:[KMB]\+?|%|-[A-Z])?\+?/gi) ?? [])
    .map((claim) => claim.replaceAll(',', '').replace(/\+$/, '').toUpperCase())
    .filter(Boolean);
}

describe('projects data', () => {
  it('has unique titles', () => {
    expect(new Set(projects.map((p) => p.title)).size).toBe(projects.length);
  });

  it('uses valid dates, with an end after the start', () => {
    for (const { title, date, endDate } of projects) {
      expect(normalized(date), title).toBe(date);

      if (endDate) {
        expect(normalized(endDate), title).toBe(endDate);
        expect(Date.parse(endDate), title).toBeGreaterThan(Date.parse(date));
      }
    }
  });

  // `ongoing` is what earns the amber "Present"; a finished thing cannot.
  it('never marks an entry both ongoing and finished', () => {
    for (const project of projects) {
      if (project.ongoing) expect(project.endDate).toBeUndefined();
    }
  });

  it('links over https with no embedded credentials', () => {
    for (const { link, title } of projects) {
      if (!link) continue;

      expect(new URL(link), title).toMatchObject({
        protocol: 'https:',
        username: '',
        password: '',
      });
    }
  });

  it('lists live work before finished work', () => {
    const live = shipped.map((project) => Boolean(project.ongoing));

    expect(live).toEqual([...live].sort((a, b) => Number(b) - Number(a)));
  });

  /**
   * A résumé-backed entry must agree with the role it names. This is a
   * consistency gate, not proof of external truth or link health. A project may
   * outlive the job, so only a declared project end date is compared.
   */
  describe('agreement with the résumé', () => {
    const byName = new Map(work.map((position) => [position.name, position]));
    const sourced = shipped
      .filter((project) => project.sourceWork)
      .map((project) => ({
        project,
        position: byName.get(project.sourceWork ?? ''),
      }));

    it('names only roles the résumé has', () => {
      for (const { project, position } of sourced) {
        expect(position, project.title).toBeDefined();
      }
    });

    it('stays inside the dates of the role it was done in', () => {
      for (const { project, position } of sourced) {
        // A year-only date can only be held to the year.
        const precision = project.yearOnly ? 4 : 10;
        expect(
          project.date.slice(0, precision) >=
            (position?.startDate.slice(0, precision) ?? ''),
          project.title,
        ).toBe(true);
        if (position?.endDate) {
          expect(project.endDate, project.title).toBeDefined();
          expect(
            (project.endDate ?? '') <= position.endDate,
            project.title,
          ).toBe(true);
        }
      }
    });

    it('keeps same-name project and résumé destinations aligned', () => {
      for (const { project, position } of sourced) {
        // A differently named entry may link to its own announcement.
        if (project.title !== project.sourceWork) continue;
        expect(project.link, project.title).toBe(position?.url);
      }
    });

    it('quotes no figure the résumé does not already carry', () => {
      for (const { project, position } of sourced) {
        const record = new Set(numericClaims(JSON.stringify(position)));

        for (const figure of numericClaims(project.desc)) {
          expect(record, `${project.title}: "${figure}"`).toContain(figure);
        }
      }
    });

    it('compares numeric claims as complete tokens', () => {
      const record = new Set(numericClaims('2026 1M+ 30+ 25% 1-N'));

      expect(record).toEqual(new Set(['2026', '1M', '30', '25%', '1-N']));
    });
  });
});
