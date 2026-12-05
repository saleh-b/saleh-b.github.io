import profile from '@/data/profile.json';

const [LOCAL_PART, DOMAIN] = profile.email.split('@');
/** A `#`, `?`, or `%` in the local part would otherwise end the address. */
const MAILTO = `mailto:${encodeURIComponent(LOCAL_PART)}@${DOMAIN}`;
const [DOMAIN_NAME, ...SUFFIXES] = DOMAIN.split('.');

/**
 * The address, set large. Where it is wider than its column the domain moves
 * to a second line, and breaks only before a dot.
 */
export default function EmailLink() {
  return (
    <div className="contact-email-container">
      <a href={MAILTO} className="contact-email-link">
        <span className="contact-email-prefix">{LOCAL_PART}</span>
        <span className="contact-email-domain">
          @{DOMAIN_NAME}
          <wbr />.{SUFFIXES.join('.')}
        </span>
      </a>
    </div>
  );
}
