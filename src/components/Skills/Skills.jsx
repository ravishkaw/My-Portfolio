import { skillGroups } from "../../data";
import "./Skills.css";

const Skills = () => {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="swiss-row">
          <div className="swiss-aside">
            <p className="section-label">Stack</p>
          </div>

          <div className="swiss-main">
            <h2 className="section-title skills-heading">
              Technologies &amp; Platforms
            </h2>

            <dl className="skills-spec">
              {skillGroups.map(({ id, group, items }) => (
                <div key={id} className="skills-spec-row">
                  <dt className="skills-spec-term">{group}</dt>
                  <dd className="skills-spec-def">{items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
