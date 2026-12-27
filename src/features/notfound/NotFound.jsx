import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import usePageMeta from "../../hooks/usePageMeta";
import { useI18n } from "../../i18n";
import "./NotFound.css";

// Shown for unknown URLs and removed projects. On Firebase this page is
// served as 404.html with a real 404 status, so search engines drop old links.
export default function NotFound() {
  const { t, lp } = useI18n();
  usePageMeta(t("nf.metaTitle"), { description: t("nf.metaDesc"), alternates: false });

  // A missing page must not be indexed or claim a canonical URL.
  useEffect(() => {
    document.head.querySelector('link[rel="canonical"]')?.remove();
    const robots = document.createElement("meta");
    robots.setAttribute("name", "robots");
    robots.setAttribute("content", "noindex");
    document.head.appendChild(robots);
    return () => robots.remove();
  }, []);

  return (
    <section className="nf-page container">
      <p className="nf-code" aria-hidden="true">
        404<span className="nf-dot" />
      </p>
      <h1 className="nf-title">{t("nf.title")}</h1>
      <p className="nf-text">
        {t("nf.text")}
      </p>
      <div className="nf-actions">
        <Link to={lp("/projects")} className="btn btn--primary">
          {t("nf.projects")} <FiArrowRight />
        </Link>
        <Link to={lp("/")} className="btn btn--ghost">
          <FiArrowLeft /> {t("nf.home")}
        </Link>
      </div>
    </section>
  );
}
