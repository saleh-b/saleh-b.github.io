import type { Skill } from '@/data/resume/skills';
import { groupSkills } from '@/lib/resumeJson';

/**
 * Every skill under the category it belongs to, in the order the data lists
 * them, which `/resume.json` publishes too.
 *
 * There is no filter state: nothing here can be hidden, so nothing can be
 * missing from the page when it is printed.
 */
export default function Skills({ skills }: { skills: Skill[] }) {
  return (
    <div className="skills">
      <div className="section-header">
        <h2 className="section-heading">Skills</h2>
      </div>
      <div className="skill-groups">
        {groupSkills(skills).map((group) => (
          <div key={group.name} className="skill-group">
            <h3 className="skill-group-title">{group.name}</h3>
            <ul className="skill-tags">
              {group.skills.map(({ title }) => (
                <li key={title} className="skill-tag">
                  {title}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
