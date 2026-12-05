import { useState } from "react";
import { GoArrowUpRight } from "react-icons/go";
import { contacts, socialLinks, profile } from "../../data";
import "./Contact.css";

const Contact = () => {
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

  const secondaryContacts = contacts.filter((c) => c.label !== "Email");

  return (
    <section className="section" id="contact">
      <div className="container">
        <p className="section-label">Contact</p>

        <p className="contact-lead">
          Available for software engineering roles, enterprise ERP integrations,
          or technical collaborations.
        </p>

        <div className="contact-primary">
          <a
            href={`mailto:${profile.email}`}
            className="contact-email link-underline"
          >
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="contact-copy link-underline"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <ul className="contact-links">
          {secondaryContacts.map(({ id, label, url }) => (
            <li key={id}>
              <a
                href={url}
                target={url.startsWith("http") ? "_blank" : undefined}
                rel={
                  url.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className="contact-link link-underline"
              >
                {label}
                {url.startsWith("http") && (
                  <GoArrowUpRight
                    className="arrow-nudge-up"
                    aria-hidden="true"
                  />
                )}
              </a>
            </li>
          ))}

          {socialLinks.map(({ id, name, url }) => (
            <li key={`social-${id}`}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link link-underline"
              >
                {name}{" "}
                <GoArrowUpRight className="arrow-nudge-up" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
