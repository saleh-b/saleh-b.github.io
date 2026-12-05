import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import profile from '@/data/profile.json';

import EmailLink from '../../Contact/EmailLink';

describe('EmailLink', () => {
  it('shows the whole address and links to it', () => {
    render(<EmailLink />);
    const link = screen.getByRole('link');

    expect(link).toHaveTextContent(profile.email);
    expect(link).toHaveAttribute('href', `mailto:${profile.email}`);
  });
});
