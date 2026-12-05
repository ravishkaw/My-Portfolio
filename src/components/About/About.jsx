import { Link } from "react-router-dom";
import { GoArrowRight } from "react-icons/go";

import { highlights, profile } from "../../data";
import "./About.css";

const About = () => {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="swiss-row">
          <div className="swiss-aside">
            <p className="section-label">About</p>
          </div>

          <div className="swiss-main">
            <div className="about-copy">
              <p className="about-lead">{profile.aboutIntro}</p>
              <p>{profile.aboutBody}</p>
            </div>

            <div className="experience-block">
              <div className="experience-head">
                <h2 className="experience-heading">Experience &amp; Education</h2>
                <Link to="/achievements" className="experience-more">
                  Full timeline <GoArrowRight aria-hidden="true" />
                </Link>
              </div>

              <ol className="experience-list">
                {highlights.map(
                  ({ id, title, org, period, badge, description }) => (
                    <li key={id} className="experience-item">
                      <span className="experience-period tabular">
                        {period}
                      </span>
                      <div className="experience-content">
                        <div className="experience-title-row">
                          <h3 className="experience-title">{title}</h3>
                          {badge && (
                            <span className="experience-badge">{badge}</span>
                          )}
                        </div>
                        <p className="experience-org">{org}</p>
                        <p className="experience-desc">{description}</p>
                      </div>
                    </li>
                  )
                )}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
