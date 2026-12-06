import type { Metadata } from 'next';

import ContactIcons from '@/components/Contact/ContactIcons';
import EmailLink from '@/components/Contact/EmailLink';
import PageWrapper from '@/components/Template/PageWrapper';
import profile from '@/data/profile.json';
import { createPageMetadata } from '@/lib/metadata';
import { PHONE_HREF } from '@/lib/utils';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact',
  description: `Contact ${profile.name} by email, phone, LinkedIn or GitHub.`,
  path: '/contact/',
});

export default function ContactPage() {
  return (
    // The page is the contact details, so its footer keeps only the links.
    <PageWrapper footer="links">
      <section className="contact-page">
        <h1 className="page-title">Get in touch</h1>
        <p className="contact-hint page-prose">
          Email: <EmailLink />
          <br />
          Phone: <a href={PHONE_HREF}>{profile.phone}</a>
          <br />
          Based in {profile.currentCity}.
        </p>
        <ContactIcons includeEmail={false} labelled />
      </section>
    </PageWrapper>
  );
}
