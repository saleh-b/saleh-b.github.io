import type { Certification } from '@/data/resume/certifications';
import { smartQuotes } from '@/lib/typography';
import { formatMonthYear, withBasePath } from '@/lib/utils';

export default function Certifications({ data }: { data: Certification[] }) {
  return (
    <div className="certifications">
      <div className="section-header">
        <h2 className="section-heading">Certifications</h2>
      </div>
      <ul className="cert-list">
        {data.map((cert) => (
          <li className="cert" key={cert.title}>
            <p className="cert-date">
              <time dateTime={cert.date}>{formatMonthYear(cert.date)}</time>
            </p>
            <div className="cert-body">
              <h3 className="cert-title">{smartQuotes(cert.title)}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
              {cert.detail ? (
                <p className="cert-detail">{smartQuotes(cert.detail)}</p>
              ) : null}
              <p className="cert-links">
                {/* Hidden text names the certificate, so a list of links
                    does not read as "Verify, Verify, Verify". */}
                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Verify
                    <span className="sr-only">
                      {` ${cert.title} (opens in a new tab)`}
                    </span>
                    <span aria-hidden="true"> ↗</span>
                  </a>
                ) : null}
                <a
                  href={withBasePath(cert.file)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Certificate (PDF)
                  <span className="sr-only">
                    {` for ${cert.title} (opens in a new tab)`}
                  </span>
                  <span aria-hidden="true"> ↗</span>
                </a>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
