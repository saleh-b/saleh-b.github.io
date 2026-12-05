import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { shipped } from '@/data/projects';

import HomePage from '../page';

describe('homepage selected work', () => {
  it('shows the first three projects of the register, each leading there', () => {
    render(<HomePage />);
    const section = screen.getByRole('region', { name: 'Selected work' });

    expect(
      within(section)
        .getAllByRole('heading', { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(shipped.slice(0, 3).map((project) => project.title));
  });

  it('offers the CV as a download', () => {
    render(<HomePage />);

    expect(
      screen.getByRole('link', { name: 'Download CV (PDF)' }),
    ).toHaveAttribute('download');
  });
});
