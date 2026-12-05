'use client';

import SectionNav from '@/components/Template/SectionNav';

const sections = [
  { title: 'Experience', id: 'experience' },
  { title: 'Skills', id: 'skills' },
  { title: 'Certifications', id: 'certifications' },
  { title: 'Languages', id: 'languages' },
] as const;

export default function ResumeNav() {
  return (
    <SectionNav
      label="Resume sections"
      className="resume-nav"
      sections={sections}
    />
  );
}
