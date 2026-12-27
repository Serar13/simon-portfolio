import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { site, navLinks } from "../data/site";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import { useI18n } from "../i18n";
import Wordmark from "./Wordmark";
import "./Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);
  const { t, lp } = useI18n();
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
        <NavLink to={lp("/")} className="navbar-brand" aria-label={t("nav.homeAria")}>
          <Wordmark className="navbar-wordmark" />
          <span className="navbar-role">{site.name}</span>
        </NavLink>

        <div className="navbar-right">
          <nav className="navbar-links" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={lp(link.to)}
                end={link.to === "/"}
                className="nav-item"
              >
                {t(link.key)}
              </NavLink>
            ))}
            <Link to={lp("/contact")} className="btn btn--primary navbar-cta">
              {t("nav.cta")}
            </Link>
          </nav>

          <div className="navbar-actions">
            <LanguageSwitcher />
            <ThemeToggle />
            <button
              type="button"
              className="navbar-burger"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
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
              to={lp(link.to)}
              end={link.to === "/"}
              className="mobile-item"
            >
              {t(link.key)}
            </NavLink>
          ))}
        </nav>
        <Link to={lp("/contact")} className="btn btn--primary navbar-mobile-cta">
          {t("nav.ctaMobile")}
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
