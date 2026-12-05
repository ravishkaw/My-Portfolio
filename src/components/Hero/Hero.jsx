import { useState } from "react";
import { GoArrowDown, GoArrowUpRight } from "react-icons/go";
import SectionLink from "../SectionLink";
import { profile, socialLinks } from "../../data";
import "./Hero.css";

const Hero = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="section hero" id="home">
      <div className="container hero-inner">
        <h1 className="hero-title">{profile.name}</h1>

        <p className="hero-subtitle">
          {profile.role} at {profile.company} · Colombo, Sri Lanka
        </p>

        <p className="hero-lead">
          {profile.tagline} Focusing on TypeScript, React, Node.js, .NET, Java,
          and enterprise ERP systems.
        </p>

        <div className="hero-links">
          <SectionLink section="projects" className="hero-link link-underline">
            Projects <GoArrowDown aria-hidden="true" />
          </SectionLink>

          {socialLinks.map(({ id, name, url }) => (
            <a
              key={id}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-link link-underline"
            >
              {name}{" "}
              <GoArrowUpRight className="arrow-nudge-up" aria-hidden="true" />
            </a>
          ))}

          <button
            type="button"
            onClick={copyEmail}
            className="hero-email-btn link-underline"
            aria-label="Copy email address"
          >
            {copied ? "Copied" : profile.email}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
