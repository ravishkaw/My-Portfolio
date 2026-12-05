import { Link } from "react-router-dom";
import { GoArrowRight } from "react-icons/go";

import { highlights, profile } from "../../data";
import "./About.css";

const About = () => {
  return (
    <section className="section" id="about">
      <div className="container">
        <p className="section-label">About</p>

        <div className="about-prose">
          <p className="about-lead">{profile.aboutIntro}</p>
          <p>{profile.aboutBody}</p>
        </div>

        <div className="experience-block">
          <div className="experience-head">
            <h2 className="section-label experience-label">Experience</h2>
            <Link to="/achievements" className="experience-more link-underline">
              Full timeline{" "}
              <GoArrowRight className="arrow-nudge-right" aria-hidden="true" />
            </Link>
          </div>

          <ol className="experience-list">
            {highlights.map(({ id, title, org, period, badge, description }) => (
              <li key={id} className="experience-item">
                <span className="experience-period tabular">{period}</span>
                <div className="experience-content">
                  <h3 className="experience-title">
                    {title} <span className="experience-sep">·</span>{" "}
                    <span className="experience-org">{org}</span>
                    {badge === "Current" && (
                      <span className="experience-current"> (Current)</span>
                    )}
                  </h3>
                  <p className="experience-desc">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default About;
