import { Link } from "react-router-dom";
import { site, navLinks } from "../data/site";
import SocialLinks from "./SocialLinks";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta">
          <div>
            <p className="eyebrow eyebrow--accent">Let's build something</p>
            <h2 className="footer-cta-title">
              Have a project in mind?
              <br />
              Let's make it real.
            </h2>
          </div>
          <Link to="/contact" className="btn btn--primary footer-cta-btn">
            Start a conversation
          </Link>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-top">
              <span className="navbar-dot" />
              <span className="footer-brand-name">{site.name}</span>
            </div>
            <p className="footer-brand-role">{site.title}</p>
            <p className="footer-brand-loc">{site.location}</p>
          </div>

          <div className="footer-col">
            <h4>Navigate</h4>
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
          </div>

          <div className="footer-col">
            <h4>Follow</h4>
            <SocialLinks />
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Designed &amp; built with ❤️</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
