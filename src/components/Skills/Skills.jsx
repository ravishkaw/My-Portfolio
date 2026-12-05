import { skillGroups } from "../../data";
import "./Skills.css";

const Skills = () => {
  return (
    <section className="section" id="skills">
      <div className="container">
        <p className="section-label">Stack</p>

        <div className="skills-index">
          {skillGroups.map(({ id, group, items }) => (
            <div key={id} className="skills-group">
              <h3 className="skills-group-title">{group}</h3>
              <p className="skills-group-items">{items.join(", ")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
