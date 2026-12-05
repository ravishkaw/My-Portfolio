import { useState } from "react";
import { Link } from "react-router-dom";
import { GoArrowLeft } from "react-icons/go";

import { timeline } from "../../data";
import usePageMeta from "../../hooks/usePageMeta";
import "../../components/Journey/Journey.css";
import "../Projects/Projects.css";

const Achievements = () => {
  const [filter, setFilter] = useState("all");

  const filteredTimeline = timeline.filter((item) => {
    if (filter === "work") return item.type === "work";
    if (filter === "education")
      return item.type === "education" || item.type === "certification";
    return true;
  });

  usePageMeta({
    title: "Experience & Education - Ravishka Wijerathne",
    description:
      "Engineering roles, enterprise SAP integrations, backend services, and Bachelor of Information Technology from the University of Colombo.",
    path: "/achievements",
  });

  const counts = {
    all: timeline.length,
    work: timeline.filter((i) => i.type === "work").length,
    education: timeline.filter(
      (i) => i.type === "education" || i.type === "certification"
    ).length,
  };

  return (
    <section className="section page-section">
      <div className="container">
        <Link to="/" className="back-link link-underline">
          <GoArrowLeft aria-hidden="true" /> Home
        </Link>

        <div className="journey-head">
          <div>
            <p className="section-label">Timeline</p>
            <h1 className="section-title">Experience &amp; Education</h1>
          </div>

          <div
            className="timeline-filters"
            role="tablist"
            aria-label="Filter timeline"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              className={`timeline-filter-btn ${
                filter === "all" ? "is-active" : ""
              }`}
              onClick={() => setFilter("all")}
            >
              All <span className="tabular">({counts.all})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "work"}
              className={`timeline-filter-btn ${
                filter === "work" ? "is-active" : ""
              }`}
              onClick={() => setFilter("work")}
            >
              Experience <span className="tabular">({counts.work})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "education"}
              className={`timeline-filter-btn ${
                filter === "education" ? "is-active" : ""
              }`}
              onClick={() => setFilter("education")}
            >
              Education <span className="tabular">({counts.education})</span>
            </button>
          </div>
        </div>

        <ol className="timeline">
          {filteredTimeline.map(
            ({
              id,
              dateLabel,
              title,
              org,
              badge,
              description,
              bullets,
              tags,
            }) => (
              <li key={id} className="timeline-item">
                <div className="timeline-date tabular">{dateLabel}</div>

                <div className="timeline-content">
                  <h2 className="timeline-title">
                    {title}
                    {badge === "Current" && (
                      <span className="timeline-current"> (Current)</span>
                    )}
                  </h2>
                  <p className="timeline-org">{org}</p>
                  <p className="timeline-desc">{description}</p>

                  {bullets && bullets.length > 0 && (
                    <ul className="timeline-bullets">
                      {bullets.map((bullet, idx) => (
                        <li key={idx} className="timeline-bullet">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}

                  {tags && tags.length > 0 && (
                    <p className="timeline-stack">{tags.join(", ")}</p>
                  )}
                </div>
              </li>
            )
          )}
        </ol>
      </div>
    </section>
  );
};

export default Achievements;
