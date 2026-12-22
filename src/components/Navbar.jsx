import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { site, navLinks } from "../data/site";
import ThemeToggle from "./ThemeToggle";
import "./Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <NavLink to="/" className="navbar-brand" aria-label={`${site.name} — home`}>
          <span className="navbar-dot" />
          <span className="navbar-title">
            <span className="navbar-name">{site.name}</span>
            <span className="navbar-role">{site.role}</span>
          </span>
        </NavLink>

        <div className="navbar-right">
          <nav className="navbar-links" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className="nav-item"
              >
                {link.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn--primary navbar-cta">
              Let's talk
            </Link>
          </nav>

          <div className="navbar-actions">
            <ThemeToggle />
            <button
              type="button"
              className="navbar-burger"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`navbar-mobile ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav className="navbar-mobile-nav">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className="mobile-item"
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/contact" className="btn btn--primary navbar-mobile-cta">
          Let's work together
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
