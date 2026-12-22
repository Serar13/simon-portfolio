import { FiLock, FiMonitor, FiSmartphone } from "react-icons/fi";
import "./ProjectDualMockup.css";

export default function ProjectDualMockup({ project, priority = false }) {
  const {
    title,
    accent = "cyan",
    desktopImage,
    desktopImageAlt,
    desktopImageAltLabel,
    mobileImage,
    previewUrl,
    category,
  } = project;

  return (
    <div className={`dual-mockup dual-mockup--${accent}`}>
      {/* Platform Badge */}
      <div className="dual-mockup-badge">
        <span className="badge-icon">
          <FiMonitor />
          <FiSmartphone />
        </span>
        <span>Web &amp; Mobile</span>
      </div>

      {/* Desktop Browser Frame */}
      <div className="mockup-desktop">
        <div className="mockup-desktop-bar">
          <div className="mockup-desktop-dots" aria-hidden="true">
            <span className="dot dot--red" />
            <span className="dot dot--yellow" />
            <span className="dot dot--green" />
          </div>
          <div className="mockup-desktop-url">
            <FiLock className="url-lock-icon" />
            <span className="url-text">
              {previewUrl || `https://${project.id}.dev`}
            </span>
          </div>
          <div className="mockup-desktop-actions" aria-hidden="true">
            <span className="action-pill" />
          </div>
        </div>

        <div className="mockup-desktop-body">
          {desktopImage ? (
            <img
              src={desktopImage}
              alt={`${title} Desktop view`}
              className="mockup-screen-img mockup-desktop-screen-img"
              loading={priority ? "eager" : "lazy"}
            />
          ) : (
            <div className="mockup-fallback-desktop" aria-hidden="true">
              <div className="mfd-nav">
                <span className="mfd-logo" />
                <div className="mfd-links">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="mfd-hero">
                <span className="mfd-tag">{category}</span>
                <h4 className="mfd-title">{title}</h4>
                <div className="mfd-bar-group">
                  <span className="mfd-bar mfd-bar--long" />
                  <span className="mfd-bar mfd-bar--short" />
                </div>
              </div>
              <div className="mfd-grid">
                <div className="mfd-card">
                  <span className="mfd-card-icon" />
                  <span className="mfd-card-line" />
                </div>
                <div className="mfd-card">
                  <span className="mfd-card-icon" />
                  <span className="mfd-card-line" />
                </div>
                <div className="mfd-card mfd-card--highlight">
                  <span className="mfd-card-icon" />
                  <span className="mfd-card-line" />
                </div>
              </div>
            </div>
          )}
          {desktopImageAlt && (
            <figure className="mockup-site-inset">
              <img
                src={desktopImageAlt}
                alt={`${desktopImageAltLabel || title} Desktop view`}
                loading="lazy"
              />
              {desktopImageAltLabel && (
                <figcaption>{desktopImageAltLabel}</figcaption>
              )}
            </figure>
          )}
        </div>
      </div>

      {/* Floating Phone Frame */}
      <div className="mockup-phone">
        <div className="mockup-phone-island" aria-hidden="true">
          <span className="island-camera" />
        </div>

        <div className="mockup-phone-screen">
          {mobileImage ? (
            <img
              src={mobileImage}
              alt={`${title} Mobile view`}
              className="mockup-screen-img"
              loading={priority ? "eager" : "lazy"}
            />
          ) : (
            <div className="mockup-fallback-phone" aria-hidden="true">
              <div className="mfp-status">
                <span className="mfp-time">9:41</span>
                <div className="mfp-signals">
                  <span className="mfp-dot" />
                  <span className="mfp-dot" />
                  <span className="mfp-battery" />
                </div>
              </div>
              <div className="mfp-header">
                <span className="mfp-avatar" />
                <span className="mfp-header-title">{title}</span>
              </div>
              <div className="mfp-banner" />
              <div className="mfp-list">
                <div className="mfp-item">
                  <span className="mfp-item-square" />
                  <div className="mfp-item-lines">
                    <span />
                    <span />
                  </div>
                </div>
                <div className="mfp-item">
                  <span className="mfp-item-square" />
                  <div className="mfp-item-lines">
                    <span />
                    <span />
                  </div>
                </div>
              </div>
              <div className="mfp-dock">
                <span className="mfp-dock-icon mfp-dock-icon--active" />
                <span className="mfp-dock-icon" />
                <span className="mfp-dock-icon" />
              </div>
            </div>
          )}
        </div>

        <div className="mockup-phone-home-indicator" aria-hidden="true" />
      </div>
    </div>
  );
}
