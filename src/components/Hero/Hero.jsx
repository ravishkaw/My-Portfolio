import { GoArrowRight, GoArrowUpRight } from "react-icons/go";
import SectionLink from "../SectionLink";
import { profile, socialLinks } from "../../data";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="section hero" id="home">
      <div className="container hero-inner">
        <p className="hero-meta">
          {profile.role} · {profile.company} · {profile.location}
        </p>

        <h1 className="hero-title">{profile.headline}</h1>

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

          <ul className="hero-links" aria-label="Social links">
            {socialLinks.map(({ id, name, url }) => (
              <li key={id}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-text-link"
                >
                  {name} <GoArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Hero;
