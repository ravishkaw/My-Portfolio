import { Link } from "react-router-dom";
import { GoArrowLeft } from "react-icons/go";

import useFetchProjects from "../../components/Projects/FetchProjects";
import ProjectCard from "../../components/Projects/ProjectCard";
import usePageMeta from "../../hooks/usePageMeta";
import "../../components/Projects/Projects.css";
import "./Projects.css";

const ProjectsPage = () => {
  const { loading, projects } = useFetchProjects("projects");
  usePageMeta({
    title: "Projects - Ravishka Wijerathne",
    description:
      "Archive of software projects built by Ravishka Wijerathne, from full-stack web applications to enterprise ERP integrations.",
    path: "/projects",
  });

  return (
    <section className="section page-section">
      <div className="container">
        <Link to="/" className="back-link">
          <GoArrowLeft aria-hidden="true" /> Home
        </Link>

        <div className="spec-head">
          <div>
            <div className="spec-kicker">
              <span className="spec-index">03</span>
              <span className="section-label">PROJECT ARCHIVE</span>
            </div>
            <h1 className="section-title">All Projects</h1>
            <p className="section-subtitle">
              Full-stack applications, backend APIs, and enterprise
              integrations.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="loading" aria-label="Loading projects" />
        ) : (
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                {...project}
                index={index}
                featured={index === 0}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsPage;
