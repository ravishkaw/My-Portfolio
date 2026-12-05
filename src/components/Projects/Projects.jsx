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
        <div className="spec-head">
          <div>
            <div className="spec-kicker">
              <span className="spec-index">03</span>
              <span className="section-label">DEPLOYED SYSTEMS</span>
            </div>
            <h2 className="section-title">Selected Projects</h2>
          </div>

          <Link to="/projects" className="spec-head-link">
            All projects <GoArrowRight aria-hidden="true" />
          </Link>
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

export default Projects;
