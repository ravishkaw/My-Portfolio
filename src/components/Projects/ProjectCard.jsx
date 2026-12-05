import PropTypes from "prop-types";
import { GoArrowUpRight } from "react-icons/go";

const ProjectCard = ({ title, url, img, description, tags = [] }) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="project-card"
    >
      {img && (
        <div className="project-thumb">
          <img src={img} alt={`Screenshot of ${title}`} loading="lazy" />
        </div>
      )}

      <div className="project-body">
        <div className="project-title-row">
          <h3 className="project-title">{title}</h3>
          <GoArrowUpRight className="project-arrow" aria-hidden="true" />
        </div>

        {description && <p className="project-desc">{description}</p>}

        {tags.length > 0 && (
          <div className="project-tags">
            {tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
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
