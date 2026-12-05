import { Link } from "react-router-dom";
import { GoArrowRight } from "react-icons/go";

import useFetchProjects from "./FetchProjects";
import ProjectCard from "./ProjectCard";
import "./Projects.css";

const Projects = () => {
  const { loading, projects } = useFetchProjects("portfolioHomeProjects");

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="projects-head">
          <p className="section-label projects-label">Selected Work</p>
          <Link to="/projects" className="projects-all-link link-underline">
            All projects{" "}
            <GoArrowRight className="arrow-nudge-right" aria-hidden="true" />
          </Link>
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

export default Projects;
