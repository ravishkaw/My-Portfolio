import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiMenuAlt4, HiX, HiOutlineSun, HiOutlineMoon } from "react-icons/hi";
import { GoArrowUpRight } from "react-icons/go";

import { navLinks, profile } from "../../data";
import SectionLink from "../SectionLink";
import useTheme from "../../hooks/useTheme";
import useActiveSection from "../../hooks/useActiveSection";
import "./Navbar.css";

const sectionIds = navLinks.map((link) => link.section).filter(Boolean);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(sectionIds, pathname === "/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (section) => pathname === "/" && section === activeSection;

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <a href="#content" className="skip-link">
        Skip to content
      </a>

      <div className="container navbar-inner">
        <Link to="/" className="brand" aria-label={`${profile.name} Home`}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">RAVISHKA.WIJERATHNE</span>
        </Link>

        <nav className={`nav ${open ? "nav-open" : ""}`} aria-label="Main">
          <ul className="nav-links">
            {navLinks
              .filter((link) => link.section !== "home")
              .map(({ id, name, section }) => (
                <li key={id}>
                  <SectionLink
                    section={section}
                    className={`nav-link ${
                      isActive(section) ? "nav-link-active" : ""
                    }`}
                    aria-current={isActive(section) ? "page" : undefined}
                    onNavigate={() => setOpen(false)}
                  >
                    {name}
                  </SectionLink>
                </li>
              ))}
          </ul>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume"
          >
            Resume <GoArrowUpRight aria-hidden="true" />
          </a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <HiOutlineSun /> : <HiOutlineMoon />}
          </button>

          <button
            type="button"
            className="icon-btn nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <HiX /> : <HiMenuAlt4 />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
