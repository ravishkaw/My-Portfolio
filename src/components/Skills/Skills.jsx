import { skillGroups } from "../../data";
import "./Skills.css";

const Skills = () => {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="spec-head">
          <div>
            <div className="spec-kicker">
              <span className="spec-index">02</span>
              <span className="section-label">SYSTEM MATRIX</span>
            </div>
            <h2 className="section-title">Technical Stack</h2>
          </div>
          <p className="stack-note">
            Production languages, frameworks, ERP platforms &amp; data stores.
          </p>
        </div>

        <div className="stack-table">
          <div className="stack-table-head">
            <span>ID</span>
            <span>Domain</span>
            <span>Technologies</span>
          </div>

          {skillGroups.map(({ id, group, items }, idx) => (
            <div key={id} className="stack-row">
              <span className="stack-id tabular">0{idx + 1}</span>
              <div className="stack-domain">
                <span className="stack-domain-name">{group}</span>
                <span className="stack-count tabular">({items.length})</span>
              </div>
              <ul className="stack-items">
                {items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
