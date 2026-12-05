import type { Language } from '@/data/resume/languages';

export default function Languages({ data }: { data: Language[] }) {
  return (
    <div className="languages">
      <div className="section-header">
        <h2 className="section-heading">Languages</h2>
      </div>
      <dl className="language-list">
        {data.map(({ language, fluency }) => (
          <div className="language" key={language}>
            <dt>{language}</dt>
            <dd>{fluency}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
