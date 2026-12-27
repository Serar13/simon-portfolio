import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiArrowRight, FiLayers } from "react-icons/fi";
import { projects } from "../../data/projects";
import usePageMeta from "../../hooks/usePageMeta";
import { descriptions } from "../../data/seo";
import useScrollReveal from "../../hooks/useScrollReveal";
import ProjectDualMockup from "../../components/ProjectDualMockup";
import "./Projects.css";

const FILTERS = [
  { id: "all", label: "All Work" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "ecosystems", label: "Complete Ecosystems" },
];

function Projects() {
  usePageMeta("Projects", { description: descriptions.projects });
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    if (activeFilter === "mobile") {
      return projects.filter(
        (p) =>
          p.tech.some((t) => t.toLowerCase().includes("mobile") || t.toLowerCase().includes("app")) ||
          p.role.toLowerCase().includes("mobile")
      );
    }
    if (activeFilter === "ecosystems") {
      return projects.filter(
        (p) =>
          p.tech.includes("Web Admin") ||
          p.tech.includes("Soft Desktop") ||
          p.category.toLowerCase().includes("ecosistem") ||
          p.category.toLowerCase().includes("ecosystem")
      );
    }
    return projects;
  }, [activeFilter]);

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
          <span>Things I've built</span>
        </div>
        <h1 className="projects-title">Featured Projects &amp; Ecosystems</h1>
        <p className="projects-lead">
          Real products built from concept to launch: mobile apps, high-performance web platforms,
          admin panels, and desktop software for real clients and active communities.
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
                {f.label}
                <span className="filter-count">
                  {f.id === "all"
                    ? projects.length
                    : f.id === "mobile"
                    ? projects.filter(
                        (p) =>
                          p.tech.some(
                            (t) =>
                              t.toLowerCase().includes("mobile") ||
                              t.toLowerCase().includes("app")
                          ) || p.role.toLowerCase().includes("mobile")
                      ).length
                    : projects.filter(
                        (p) =>
                          p.tech.includes("Web Admin") ||
                          p.tech.includes("Soft Desktop") ||
                          p.category.toLowerCase().includes("ecosistem") ||
                          p.category.toLowerCase().includes("ecosystem")
                      ).length}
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
                to={`/projects/${project.id}`}
                className="project-showcase-media-link"
                title={`Vezi studiul de caz pentru ${project.title}`}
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
                <Link to={`/projects/${project.id}`}>{project.title}</Link>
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
                  to={`/projects/${project.id}`}
                  className="btn btn--primary"
                >
                  Vezi Proiectul <FiArrowRight />
                </Link>
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--ghost"
                  >
                    {project.links.liveLabel || "Live"} <FiArrowUpRight />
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
            <p className="eyebrow eyebrow--accent">Open for collaboration</p>
            <h2>Have an ambitious project in mind?</h2>
            <p className="projects-cta-sub">
              From mobile apps and web platforms to full ecosystems — let's build software people actually use.
            </p>
          </div>
          <Link to="/contact" className="btn btn--primary btn--lg">
            Let's talk <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Projects;
