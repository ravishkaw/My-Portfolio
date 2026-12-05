import PropTypes from "prop-types";
import { GoArrowUpRight } from "react-icons/go";

const ProjectCard = ({ title, url, img, description, tags = [] }) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`project-row ${img ? "project-row-with-img" : ""}`}
    >
      {img && (
        <div className="project-thumb">
          <img src={img} alt={`Screenshot of ${title}`} loading="lazy" />
        </div>
      )}

      <div className="project-body">
        <div className="project-title-row">
          <h3 className="project-title">{title}</h3>
          <GoArrowUpRight
            className="project-arrow arrow-nudge-up"
            aria-hidden="true"
          />
        </div>

        {description && <p className="project-desc">{description}</p>}

        {tags.length > 0 && (
          <p className="project-stack">{tags.join(", ")}</p>
        )}
      </div>
    </a>
  );
};

ProjectCard.propTypes = {
  title: PropTypes.string,
  url: PropTypes.string,
  img: PropTypes.string,
  description: PropTypes.string,
  tags: PropTypes.arrayOf(PropTypes.string),
};

export default ProjectCard;
