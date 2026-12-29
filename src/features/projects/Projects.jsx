import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiArrowRight, FiLayers } from "react-icons/fi";
import usePageMeta from "../../hooks/usePageMeta";
import { useI18n } from "../../i18n";
import useScrollReveal from "../../hooks/useScrollReveal";
import ProjectDualMockup from "../../components/ProjectDualMockup";
import "./Projects.css";

const FILTERS = [
  { id: "all", key: "projects.filterAll" },
  { id: "mobile", key: "projects.filterMobile" },
  { id: "ecosystem", key: "projects.filterEco" },
  { id: "ai", key: "projects.filterAi" },
];

const matchesFilter = (project, filter) =>
  filter === "all" || (project.kinds || []).includes(filter);

function Projects() {
  const { t, lp, seo, projects } = useI18n();
  usePageMeta(t("nav.projects"), { description: seo.projects });
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = useMemo(
    () => projects.filter((p) => matchesFilter(p, activeFilter)),
    [projects, activeFilter]
  );

  useScrollReveal([filteredProjects.length, activeFilter]);

  return (
    <div className="projects-page">
      {/* Cinematic Ambient Background */}
      <div className="projects-bg" aria-hidden="true">
        <span className="projects-glow projects-glow-one" />
        <span className="projects-glow projects-glow-two" />
        <span className="projects-grid-pattern" />
      </div>

      {/* Hero Section */}
      <header className="projects-hero container">
        <div className="projects-hero-badge">
          <span className="badge-dot" />
          <span>{t("projects.badge")}</span>
        </div>
        <h1 className="projects-title">{t("projects.title")}</h1>
        <p className="projects-lead">
          {t("projects.lead")}
        </p>

        {/* Interactive Filter Pills */}
        <div className="projects-filter-bar">
          <div className="projects-filters">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-btn ${activeFilter === f.id ? "is-active" : ""}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.id === "all" && <FiLayers className="filter-icon" />}
                {t(f.key)}
                <span className="filter-count">
                  {projects.filter((p) => matchesFilter(p, f.id)).length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Projects Showcase Showcase (Rich Dual Mockup Cards) */}
      <section className="projects-showcase container">
        {filteredProjects.map((project, index) => (
          <article
            className={`project-showcase-card reveal project-accent-${project.accent} ${
              index % 2 === 1 ? "is-reversed" : ""
            }`}
            key={project.id}
          >
            {/* Visual Media Column (Browser + iPhone Dual Mockup) */}
            <div className="project-showcase-media">
              <Link
                to={lp(`/projects/${project.id}`)}
                className="project-showcase-media-link"
                title={t("card.caseStudy", { title: project.title })}
              >
                <ProjectDualMockup project={project} priority={index < 2} />
              </Link>
            </div>

            {/* Copy & Details Column */}
            <div className="project-showcase-content">
              <div className="project-showcase-meta">
                <span className="project-badge-cat">{project.category}</span>
                <span className="project-badge-year">{project.year}</span>
              </div>

              <h2 className="project-showcase-title">
                <Link to={lp(`/projects/${project.id}`)}>{project.title}</Link>
              </h2>
              <p className="project-showcase-role">{project.role}</p>
              <p className="project-showcase-desc">{project.description}</p>

              <ul className="project-showcase-tech">
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              <div className="project-showcase-actions">
                <Link
                  to={lp(`/projects/${project.id}`)}
                  className="btn btn--primary"
                >
                  {t("card.view")} <FiArrowRight />
                </Link>
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--ghost"
                  >
                    {project.links.liveLabel || t("card.live")} <FiArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Bottom Call to Action */}
      <section className="projects-cta">
        <div className="container projects-cta-inner">
          <div className="projects-cta-copy">
            <p className="eyebrow eyebrow--accent">{t("projects.ctaEyebrow")}</p>
            <h2>{t("projects.ctaTitle")}</h2>
            <p className="projects-cta-sub">
              {t("projects.ctaSub")}
            </p>
          </div>
          <Link to={lp("/contact")} className="btn btn--primary btn--lg">
            {t("projects.ctaBtn")} <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Projects;
