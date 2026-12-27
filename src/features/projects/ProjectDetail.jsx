import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiLayers,
  FiCpu,
  FiMonitor,
  FiSmartphone,
} from "react-icons/fi";
import { projects } from "../../data/projects";
import usePageMeta from "../../hooks/usePageMeta";
import { graph, personJsonLd, projectJsonLd } from "../../data/seo";
import ProjectDualMockup from "../../components/ProjectDualMockup";
import LiveAppDemo from "../../components/LiveAppDemo";
import ProjectGallery from "../../components/ProjectGallery";
import "./ProjectDetail.css";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projects.find((p) => p.id === id);
  const currentIndex = projects.findIndex((p) => p.id === id);
  const nextProject =
    currentIndex !== -1 ? projects[(currentIndex + 1) % projects.length] : null;

  usePageMeta(project ? project.title : "Project", {
    description: project ? project.summary || project.description : undefined,
    jsonLd: project
      ? graph(projectJsonLd(project, `/projects/${project.id}`), personJsonLd)
      : undefined,
  });

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [id]);

  if (!project) {
    return (
      <div className="pd-not-found container">
        <h2>Proiectul nu a fost găsit</h2>
        <p>Proiectul pe care îl cauți nu există sau a fost mutat.</p>
        <button
          type="button"
          onClick={() => navigate("/projects")}
          className="btn btn--primary"
        >
          <FiArrowLeft /> Înapoi la proiecte
        </button>
      </div>
    );
  }

  return (
    <div className={`pd-page project-accent-${project.accent}`}>
      {/* Top Header & Breadcrumbs */}
      <section className="pd-header container">
        <div className="pd-nav-bar">
          <Link to="/projects" className="pd-back-link">
            <FiArrowLeft /> Toate proiectele
          </Link>
          <div className="pd-meta-badges">
            <span className="pd-cat-badge">{project.category}</span>
            <span className="pd-year-badge">{project.year}</span>
          </div>
        </div>

        <div className="pd-hero-content">
          <h1 className="pd-title">{project.title}</h1>
          <p className="pd-role">{project.role}</p>
          <p className="pd-lead">{project.summary || project.description}</p>

          {/* Action CTAs */}
          <div className="pd-actions">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="btn btn--primary"
              >
                {project.links.liveLabel || (project.links.appStore ? "Vezi website-ul" : "Accesează Live")} <FiArrowUpRight />
              </a>
            )}
            {project.links.appStore && (
              <a
                href={project.links.appStore}
                target="_blank"
                rel="noreferrer"
                className="btn btn--ghost"
              >
                App Store <FiArrowUpRight />
              </a>
            )}
            <Link to="/contact" className="btn btn--ghost">
              Discută un proiect similar
            </Link>
          </div>
        </div>

        {/* Highlights Strip */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="pd-stats-grid">
            {project.highlights.map((h) => (
              <div className="pd-stat-card" key={h.label}>
                <span className="pd-stat-val">{h.val}</span>
                <span className="pd-stat-label">{h.label}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Main Visual Showcase (Mockups & Cadre din sistem) */}
      <section className="pd-showcase-section container">
        <div className="pd-showcase-frame">
          <div className="pd-showcase-mockup-wrap">
            <ProjectDualMockup project={project} priority={true} />
          </div>
          <div className="pd-showcase-footer">
            <div className="pd-showcase-badge">
              {project.webOnly ? <FiMonitor /> : <FiSmartphone />}
              <span>
                {project.webOnly ? "Vizualuri din platforma web" : "Vizualuri din aplicație & platformă"}
              </span>
            </div>
            {project.previewUrl && (
              <span className="pd-domain-badge">
                Domeniu activ: <strong>{project.previewUrl}</strong>
              </span>
            )}
          </div>
        </div>
      </section>

      {project.gallery && project.gallery.length > 0 && (
        <ProjectGallery items={project.gallery} title={project.title} />
      )}

      {project.demoUrl && (
        <section className="container">
          <LiveAppDemo project={project} />
        </section>
      )}

      {/* Case Study Details */}
      <section className="pd-details-section container">
        <div className="pd-details-grid">
          {/* Main Story & Strategy */}
          <div className="pd-story-col">
            {project.story && (
              <div className="pd-story-block">
                <span className="pd-block-eyebrow">Povestea Proiectului</span>
                <h2>Despre Ecosistem</h2>
                <p>{project.story}</p>
              </div>
            )}

            {project.challenge && (
              <div className="pd-story-block">
                <span className="pd-block-eyebrow">Provocarea</span>
                <h3>Nevoia Clientului</h3>
                <p>{project.challenge}</p>
              </div>
            )}

            {project.solution && (
              <div className="pd-story-block">
                <span className="pd-block-eyebrow">Soluția Dezvoltată</span>
                <h3>Abordarea Tehnică &amp; Implementarea</h3>
                <p>{project.solution}</p>
              </div>
            )}
          </div>

          {/* Sidebar / Deliverables & Stack */}
          <div className="pd-sidebar-col">
            {project.deliverables && project.deliverables.length > 0 && (
              <div className="pd-sidebar-card">
                <div className="pd-card-heading">
                  <FiLayers className="pd-heading-icon" />
                  <h4>Ce conține ecosistemul</h4>
                </div>
                <div className="pd-deliverables-list">
                  {project.deliverables.map((item) => (
                    <div className="pd-deliverable-item" key={item.title}>
                      <div className="pd-deliv-check">
                        <FiCheckCircle />
                      </div>
                      <div>
                        <h5>{item.title}</h5>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pd-sidebar-card">
              <div className="pd-card-heading">
                <FiCpu className="pd-heading-icon" />
                <h4>Stack Tehnic &amp; Tehnologii</h4>
              </div>
              <ul className="pd-tech-tags">
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Next Project Teaser Navigation */}
      {nextProject && (
        <section className="pd-next-section container">
          <Link
            to={`/projects/${nextProject.id}`}
            className="pd-next-card"
          >
            <div className="pd-next-copy">
              <span className="pd-next-eyebrow">Următorul Proiect</span>
              <h3>{nextProject.title}</h3>
              <p>{nextProject.role}</p>
            </div>
            <div className="pd-next-cta">
              <span>Vezi Studiul de Caz</span>
              <FiArrowRight />
            </div>
          </Link>
        </section>
      )}
    </div>
  );
}
