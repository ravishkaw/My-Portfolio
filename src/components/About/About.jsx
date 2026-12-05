import { Link } from "react-router-dom";
import { GoArrowRight } from "react-icons/go";

import { highlights, profile } from "../../data";
import "./About.css";

const scopeDomains = [
  {
    code: "01",
    label: "WEB APPS",
    detail: "React, Angular, TypeScript frontends with accessible UI systems",
  },
  {
    code: "02",
    label: "BACKEND & APIS",
    detail: "NestJS, Node.js, .NET, Java services & SQL / MongoDB storage",
  },
  {
    code: "03",
    label: "SAP ERP & POS",
    detail: "SAP Business One, Service Layer, B1iF & SAP CCO plugins",
  },
];

const About = () => {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="spec-head">
          <div>
            <div className="spec-kicker">
              <span className="spec-index">01</span>
              <span className="section-label">PROFILE &amp; CAREER LOG</span>
            </div>
            <h2 className="section-title">About &amp; Experience</h2>
          </div>

          <Link to="/achievements" className="spec-head-link">
            Full timeline <GoArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="about-grid">
          <div className="about-overview">
            <div className="about-prose">
              <p className="about-lead">{profile.aboutIntro}</p>
              <p>{profile.aboutBody}</p>
            </div>

            <div className="about-domains">
              {scopeDomains.map(({ code, label, detail }) => (
                <div key={code} className="about-domain-row">
                  <span className="about-domain-code tabular">{code}</span>
                  <div>
                    <p className="about-domain-label">{label}</p>
                    <p className="about-domain-detail">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="career-table">
            <div className="career-table-head">
              <span>Period</span>
              <span>Position / Organization</span>
            </div>

            <ol className="career-table-body">
              {highlights.map(
                ({ id, title, org, period, badge, description }) => (
                  <li key={id} className="career-row">
                    <span className="career-period tabular">{period}</span>
                    <div className="career-info">
                      <div className="career-title-row">
                        <h3 className="career-title">{title}</h3>
                        {badge && <span className="career-badge">{badge}</span>}
                      </div>
                      <p className="career-org">{org}</p>
                      <p className="career-desc">{description}</p>
                    </div>
                  </li>
                )
              )}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
