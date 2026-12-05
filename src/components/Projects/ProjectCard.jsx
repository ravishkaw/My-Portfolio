import PropTypes from "prop-types";
import { GoArrowUpRight } from "react-icons/go";

const ProjectCard = ({
  title,
  url,
  img,
  description,
  tags = [],
  index = 0,
  featured = false,
}) => {
  const code = `PRJ-${String(index + 1).padStart(2, "0")}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`project-card ${featured ? "project-card-featured" : ""}`}
    >
      <div className="project-strip">
        <span className="project-code tabular">{code}</span>
        <span className="project-open">
          OPEN <GoArrowUpRight aria-hidden="true" />
        </span>
      </div>

      <div className="project-content">
        {img ? (
          <div className="project-thumb">
            <img src={img} alt={`Screenshot of ${title}`} loading="lazy" />
          </div>
        ) : (
          featured && (
            <div className="project-plate" aria-hidden="true">
              <span className="project-plate-code tabular">{code}</span>
              <span className="project-plate-domain">
                {tags[0] || "SYSTEM"}
              </span>
            </div>
          )
        )}

        <div className="project-body">
          <h3 className="project-title">{title}</h3>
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
  index: PropTypes.number,
  featured: PropTypes.bool,
};

export default ProjectCard;
