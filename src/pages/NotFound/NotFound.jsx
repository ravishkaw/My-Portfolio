import { Link } from "react-router-dom";
import { GoArrowLeft } from "react-icons/go";
import usePageMeta from "../../hooks/usePageMeta";
import "./NotFound.css";

const NotFound = () => {
  usePageMeta({ title: "Page not found - Ravishka Wijerathne" });

  return (
    <section className="section notfound">
      <div className="container notfound-inner">
        <p className="notfound-code tabular">404</p>
        <h1 className="section-title">Page not found</h1>
        <p className="section-subtitle notfound-text">
          The link may be outdated, or the page has moved.
        </p>
        <Link to="/" className="notfound-back link-underline">
          <GoArrowLeft aria-hidden="true" /> Back home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
