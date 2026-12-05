import { describe, expect, it } from 'vitest';

import certifications from '@/data/resume/certifications';
import work from '@/data/resume/work';
import { buildJsonResume, toPlainText } from '@/lib/resumeJson';

const resume = buildJsonResume();

describe('toPlainText', () => {
  it.each([
    ['one\n    two\n\n  three ', 'one two three'],
    // A raw anchor whose title holds a `>` that a tag pattern reads as the
    // tag's end.
    ['see <a href="https://example.com" title="a > b">B</a>', 'see B'],
    ['a note<!-- not for readers --> ends', 'a note ends'],
    ['typed as vector<int> here', 'typed as vector<int> here'],
    // Markup goes; the prose around it stays as written.
    ['See [docs](https://example.com).', 'See docs.'],
    ['first  \nsecond', 'first second'],
  ])('flattens %s', (input, expected) => {
    expect(toPlainText(input)).toBe(expected);
  });

  it('leaves comparisons and generics alone', () => {
    // The same literal is the positive case in
    // `scripts/__tests__/verify-export.test.ts`: what this conversion keeps, the
    // export gate has to accept.
    const text = 'latency < 50ms and throughput > 1k with Map<string, number>';

    expect(toPlainText(text)).toBe(text);
  });
});

describe('json resume document', () => {
  // The schema has no room for products within a role, so each of their
  // bullets joins the role's highlights under the product's name.
  it('keeps every bullet of every workstream', () => {
    for (const position of work) {
      const published = resume.work.find(({ name }) => name === position.name);
      const expected =
        (position.highlights?.length ?? 0) +
        (position.workstreams ?? []).reduce(
          (total, stream) => total + stream.highlights.length,
          0,
        );

      expect(published?.highlights, position.name).toHaveLength(expected);
    }
    expect(resume.work[0].highlights?.[0]).toMatch(/^ELCOM PM: /);
  });

  it('gives every certificate an absolute address', () => {
    expect(resume.certificates).toHaveLength(certifications.length);
    for (const { url } of resume.certificates) {
      expect(new URL(url).protocol).toBe('https:');
    }
  });

  it('publishes the phone number and languages', () => {
    expect(resume.basics.phone).toMatch(/^\+994/);
    expect(resume.languages.map(({ language }) => language)).toContain(
      'German',
    );
  });
});
