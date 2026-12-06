import profile from '@/data/profile.json';

const [LOCAL_PART, DOMAIN] = profile.email.split('@');
/** A `#`, `?`, or `%` in the local part would otherwise end the address. */
const MAILTO = `mailto:${encodeURIComponent(LOCAL_PART)}@${DOMAIN}`;

/**
 * The whole address as one `mailto:` link. It sets no size of its own, so it
 * matches the text around it, and the browser opens the default mail app.
 */
export default function EmailLink() {
  return (
    <a href={MAILTO} className="contact-email-link">
      {profile.email}
    </a>
  );
}
