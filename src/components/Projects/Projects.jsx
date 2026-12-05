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
        <div className="swiss-row">
          <div className="swiss-aside">
            <p className="section-label">Work</p>
          </div>

          <div className="swiss-main">
            <div className="projects-head">
              <div>
                <h2 className="section-title">Selected Projects</h2>
                <p className="section-subtitle">
                  Applications, backend services, and enterprise ERP
                  integrations.
                </p>
              </div>
              <Link to="/projects" className="projects-all-link">
                All projects <GoArrowRight aria-hidden="true" />
              </Link>
            </div>

            {loading ? (
              <div className="loading" aria-label="Loading projects" />
            ) : (
              <div className="projects-grid">
                {projects.map((project) => (
                  <ProjectCard key={project.id} {...project} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
