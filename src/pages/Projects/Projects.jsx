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
        <Link to="/" className="back-link link-underline">
          <GoArrowLeft aria-hidden="true" /> Home
        </Link>

        <div className="section-head">
          <p className="section-label">Archive</p>
          <h1 className="section-title">All Projects</h1>
          <p className="section-subtitle">
            Full-stack applications, backend APIs, and enterprise integrations.
          </p>
        </div>

        {loading ? (
          <div className="loading" aria-label="Loading projects" />
        ) : (
          <div className="project-list">
            {projects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsPage;
