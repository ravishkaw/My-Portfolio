import { Link } from "react-router-dom";
import { GoArrowLeft } from "react-icons/go";
import usePageMeta from "../../hooks/usePageMeta";
import "./NotFound.css";

const NotFound = () => {
  usePageMeta({ title: "Page not found - Ravishka Wijerathne" });

  return (
    <section className="section notfound">
      <div className="container">
        <div className="notfound-frame">
          <p className="notfound-code tabular">ERR // 404</p>
          <h1 className="section-title">Page not found</h1>
          <p className="section-subtitle notfound-text">
            The link may be outdated, or the page has moved.
          </p>
          <Link to="/" className="btn btn-primary">
            <GoArrowLeft aria-hidden="true" /> Back home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
