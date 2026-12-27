import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import usePageMeta from "../../hooks/usePageMeta";
import "./NotFound.css";

// Shown for unknown URLs and removed projects. On Firebase this page is
// served as 404.html with a real 404 status, so search engines drop old links.
export default function NotFound() {
  usePageMeta("Pagina nu există", {
    description: "Pagina pe care o cauți nu există sau a fost ștearsă.",
  });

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
      <h1 className="nf-title">Pagina asta nu există.</h1>
      <p className="nf-text">
        Ori a fost ștearsă, ori linkul are o greșeală. Proiectele care chiar
        există sunt la un click distanță.
      </p>
      <div className="nf-actions">
        <Link to="/projects" className="btn btn--primary">
          Vezi proiectele <FiArrowRight />
        </Link>
        <Link to="/" className="btn btn--ghost">
          <FiArrowLeft /> Înapoi acasă
        </Link>
      </div>
    </section>
  );
}
