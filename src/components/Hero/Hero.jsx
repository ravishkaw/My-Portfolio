import { GoArrowRight, GoArrowUpRight } from "react-icons/go";
import SectionLink from "../SectionLink";
import { profile, socialLinks } from "../../data";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="section hero" id="home">
      <div className="container">
        <div className="hero-frame">
          <div className="hero-strip">
            <span>SPEC // PORTFOLIO</span>
            <span>{profile.location} · SOFTWARE ENGINEER</span>
          </div>

          <div className="hero-grid">
            <div className="hero-main">
              <h1 className="hero-title">
                Software Engineer building web systems &amp; enterprise
                integrations.
              </h1>
              <p className="hero-lead">{profile.tagline}</p>

              <div className="hero-actions">
                <SectionLink section="projects" className="btn btn-primary">
                  View projects <GoArrowRight aria-hidden="true" />
                </SectionLink>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  Resume <GoArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>

            <dl className="hero-specs">
              <div className="hero-spec-row">
                <dt>Organization</dt>
                <dd>{profile.company}</dd>
              </div>
              <div className="hero-spec-row">
                <dt>Education</dt>
                <dd>BIT — University of Colombo</dd>
              </div>
              <div className="hero-spec-row">
                <dt>Primary Stack</dt>
                <dd>TypeScript · React · NestJS · SAP B1</dd>
              </div>
              <div className="hero-spec-row">
                <dt>Channels</dt>
                <dd className="hero-spec-links">
                  {socialLinks.map(({ id, name, url }) => (
                    <a
                      key={id}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {name} <GoArrowUpRight aria-hidden="true" />
                    </a>
                  ))}
                  <a href={`mailto:${profile.email}`}>
                    Email <GoArrowUpRight aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
