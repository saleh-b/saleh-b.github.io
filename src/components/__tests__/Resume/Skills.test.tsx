import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { skills } from '@/data/resume/skills';
import { buildJsonResume } from '@/lib/resumeJson';

import Skills from '../../Resume/Skills';

function groupsIn(container: HTMLElement) {
  return [...container.querySelectorAll('.skill-group')].map((group) => ({
    name: group.querySelector('h3')?.textContent,
    skills: [...group.querySelectorAll('.skill-tag')].map(
      (tag) => tag.textContent,
    ),
  }));
}

describe('Skills', () => {
  it('keeps groups and skills in the order the data lists them', () => {
    const { container } = render(
      <Skills
        skills={[
          { title: 'TypeScript', category: 'Lang' },
          { title: 'React', category: 'Web' },
          { title: 'SQL', category: 'Lang' },
        ]}
      />,
    );

    expect(groupsIn(container)).toEqual([
      { name: 'Lang', skills: ['TypeScript', 'SQL'] },
      { name: 'Web', skills: ['React'] },
    ]);
  });

  // `/resume.json` publishes the same list, and the résumé must not disagree
  // with itself.
  it('lists the real data in the groups and order /resume.json publishes', () => {
    const { container } = render(<Skills skills={skills} />);

    expect(groupsIn(container)).toEqual(
      buildJsonResume().skills.map((group) => ({
        name: group.name,
        skills: group.keywords,
      })),
    );
  });
});
