import { useState } from "react";
import { GoArrowUpRight, GoCheck, GoCopy } from "react-icons/go";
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

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="swiss-row">
          <div className="swiss-aside">
            <p className="section-label">Contact</p>
          </div>

          <div className="swiss-main">
            <h2 className="section-title">Get in touch</h2>
            <p className="section-subtitle contact-sub">
              Available for software engineering roles, enterprise ERP
              integrations, or technical collaborations.
            </p>

            <div className="contact-actions">
              <a
                href={`mailto:${profile.email}`}
                className="btn btn-primary"
              >
                Email me <GoArrowUpRight aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="btn btn-ghost"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <GoCheck aria-hidden="true" /> Copied
                  </>
                ) : (
                  <>
                    <GoCopy aria-hidden="true" /> Copy email
                  </>
                )}
              </button>
            </div>

            <dl className="contact-table">
              {contacts.map(({ id, label, details, url }) => (
                <div key={id} className="contact-table-row">
                  <dt className="contact-table-term">{label}</dt>
                  <dd className="contact-table-val">
                    {url ? (
                      <a
                        href={url}
                        target={url.startsWith("http") ? "_blank" : undefined}
                        rel={
                          url.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="contact-link"
                      >
                        {details}
                        {url.startsWith("http") && (
                          <GoArrowUpRight aria-hidden="true" />
                        )}
                      </a>
                    ) : (
                      <span>{details}</span>
                    )}
                  </dd>
                </div>
              ))}

              {socialLinks.map(({ id, name, url }) => (
                <div key={`social-${id}`} className="contact-table-row">
                  <dt className="contact-table-term">{name}</dt>
                  <dd className="contact-table-val">
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      {url.replace(/^https:\/\/(www\.)?/, "")}{" "}
                      <GoArrowUpRight aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
