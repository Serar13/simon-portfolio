import { Link } from "react-router-dom";
import { site, navLinks } from "../data/site";
import SocialLinks from "./SocialLinks";
import Wordmark from "./Wordmark";
import { useI18n } from "../i18n";
import "./Footer.css";

function Footer() {
  const { t, lp } = useI18n();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta">
          <div>
            <p className="eyebrow eyebrow--accent">{t("footer.eyebrow")}</p>
            <h2 className="footer-cta-title">
              {t("footer.title1")}
              <br />
              {t("footer.title2")}
            </h2>
          </div>
          <Link to={lp("/contact")} className="btn btn--primary footer-cta-btn">
            {t("footer.cta")}
          </Link>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Wordmark className="footer-wordmark" />
            <p className="footer-brand-role">
              {site.name} · {site.title}
            </p>
            <p className="footer-brand-loc">{site.location}</p>
          </div>

          <div className="footer-col">
            <h4>{t("footer.navigate")}</h4>
            {navLinks.map((link) => (
              <Link key={link.to} to={lp(link.to)}>
                {t(link.key)}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>{t("footer.contact")}</h4>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
          </div>

          <div className="footer-col">
            <h4>{t("footer.follow")}</h4>
            <SocialLinks />
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} SIMON · {site.name}. {t("footer.rights")}
          </p>
          <p>{t("footer.built")}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
