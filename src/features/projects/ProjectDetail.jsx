import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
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
import usePageMeta from "../../hooks/usePageMeta";
import { graph, personJsonLd, projectJsonLd } from "../../data/seo";
import ProjectDualMockup from "../../components/ProjectDualMockup";
import LiveAppDemo from "../../components/LiveAppDemo";
import ProjectGallery from "../../components/ProjectGallery";
import NotFound from "../notfound/NotFound";
import { useI18n } from "../../i18n";
import "./ProjectDetail.css";

// Unknown or removed project ids get the real 404 page.
export default function ProjectDetail() {
  const { id } = useParams();
  const { projects } = useI18n();
  const project = projects.find((p) => p.id === id);
  if (!project) return <NotFound />;
  return <ProjectDetailView id={id} project={project} projects={projects} />;
}

function ProjectDetailView({ id, project, projects }) {
  const { t, lp, locale } = useI18n();
  const currentIndex = projects.findIndex((p) => p.id === id);
  const nextProject =
    currentIndex !== -1 ? projects[(currentIndex + 1) % projects.length] : null;

  usePageMeta(project.title, {
    description: project.summary || project.description,
    jsonLd: graph(projectJsonLd(project, lp(`/projects/${project.id}`), locale), personJsonLd),
  });

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [id]);

  return (
    <div className={`pd-page project-accent-${project.accent}`}>
      {/* Top Header & Breadcrumbs */}
      <section className="pd-header container">
        <div className="pd-nav-bar">
          <Link to={lp("/projects")} className="pd-back-link">
            <FiArrowLeft /> {t("pd.back")}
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
                {project.links.liveLabel || t("pd.openLive")} <FiArrowUpRight />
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
            <Link to={lp("/contact")} className="btn btn--ghost">
              {t("pd.similar")}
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
                {project.webOnly ? t("pd.visualsWeb") : t("pd.visualsApp")}
              </span>
            </div>
            {project.previewUrl && (
              <span className="pd-domain-badge">
                {t("pd.domain")} <strong>{project.previewUrl}</strong>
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
                <span className="pd-block-eyebrow">{t("pd.storyEyebrow")}</span>
                <h2>{t("pd.storyTitle")}</h2>
                <p>{project.story}</p>
              </div>
            )}

            {project.challenge && (
              <div className="pd-story-block">
                <span className="pd-block-eyebrow">{t("pd.challengeEyebrow")}</span>
                <h3>{t("pd.challengeTitle")}</h3>
                <p>{project.challenge}</p>
              </div>
            )}

            {project.solution && (
              <div className="pd-story-block">
                <span className="pd-block-eyebrow">{t("pd.solutionEyebrow")}</span>
                <h3>{t("pd.solutionTitle")}</h3>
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
                  <h4>{t("pd.deliverables")}</h4>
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
                <h4>{t("pd.stack")}</h4>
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
            to={lp(`/projects/${nextProject.id}`)}
            className="pd-next-card"
          >
            <div className="pd-next-copy">
              <span className="pd-next-eyebrow">{t("pd.next")}</span>
              <h3>{nextProject.title}</h3>
              <p>{nextProject.role}</p>
            </div>
            <div className="pd-next-cta">
              <span>{t("pd.nextCta")}</span>
              <FiArrowRight />
            </div>
          </Link>
        </section>
      )}
    </div>
  );
}
