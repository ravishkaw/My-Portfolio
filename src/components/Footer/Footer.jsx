import { Link } from "react-router-dom";
import { GoArrowUp } from "react-icons/go";

import { profile } from "../../data";
import "./Footer.css";

const Footer = () => {
  const toTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy tabular">
          &copy; {new Date().getFullYear()} {profile.name}
        </p>

        <nav className="footer-links" aria-label="Footer">
          <Link to="/achievements">Timeline</Link>
          <Link to="/projects">Projects</Link>
          <button type="button" className="footer-top" onClick={toTop}>
            Top <GoArrowUp aria-hidden="true" />
          </button>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
