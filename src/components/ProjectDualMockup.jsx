import { useEffect, useState } from "react";
import { FiLock, FiMonitor, FiSmartphone } from "react-icons/fi";
import { useI18n } from "../i18n";
import "./ProjectDualMockup.css";

const TAB_INTERVAL_MS = 4200;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function ProjectDualMockup({ project, priority = false }) {
  const { t } = useI18n();
  const {
    title,
    accent = "cyan",
    desktopImage,
    desktopTabs, // [{ label, image }] — one browser, several sites as tabs
    mobileImage,
    webOnly = false,
    youAreHere = false,
    previewUrl,
    category,
  } = project;

  const hasTabs = Array.isArray(desktopTabs) && desktopTabs.length > 1;
  const [activeTab, setActiveTab] = useState(0);
  const [paused, setPaused] = useState(false);

  // Cycle through the sites like someone switching browser tabs.
  useEffect(() => {
    if (!hasTabs || paused || prefersReducedMotion()) return undefined;
    const id = setInterval(
      () => setActiveTab((i) => (i + 1) % desktopTabs.length),
      TAB_INTERVAL_MS
    );
    return () => clearInterval(id);
  }, [hasTabs, paused, desktopTabs]);

  // Tabs sit inside the card's link: switch tab without opening the project.
  const selectTab = (index) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveTab(index);
  };

  return (
    <div
      className={`dual-mockup dual-mockup--${accent}${webOnly ? " dual-mockup--web-only" : ""}`}
      onMouseEnter={hasTabs ? () => setPaused(true) : undefined}
      onMouseLeave={hasTabs ? () => setPaused(false) : undefined}
    >
      {/* Platform Badge */}
      <div className="dual-mockup-badge">
        <span className="badge-icon">
          <FiMonitor />
          {!webOnly && <FiSmartphone />}
        </span>
        <span>{webOnly ? t("mockup.web") : t("mockup.webMobile")}</span>
      </div>

      {/* "You are here" pin, like on a mall map — for the portfolio itself */}
      {youAreHere && (
        <span className="mockup-you-are-here" aria-hidden="true">
          <span className="mockup-you-are-here-dot" />
          {t("mockup.youAreHere")}
        </span>
      )}

      {/* Desktop Browser Frame */}
      <div className="mockup-desktop">
        <div className="mockup-desktop-bar">
          <div className="mockup-desktop-dots" aria-hidden="true">
            <span className="dot dot--red" />
            <span className="dot dot--yellow" />
            <span className="dot dot--green" />
          </div>
          {hasTabs ? (
            <div className="mockup-tabs">
              {desktopTabs.map((tab, i) => (
                <span
                  key={tab.label}
                  className={`mockup-tab ${i === activeTab ? "is-active" : ""}`}
                  onClick={selectTab(i)}
                  onMouseDown={(e) => e.stopPropagation()}
                  title={tab.label}
                >
                  <FiLock className="url-lock-icon" />
                  <span className="mockup-tab-label">{tab.label}</span>
                  {tab.short && (
                    <span className="mockup-tab-label mockup-tab-label--short">
                      {tab.short}
                    </span>
                  )}
                </span>
              ))}
            </div>
          ) : (
            <div className="mockup-desktop-url">
              <FiLock className="url-lock-icon" />
              <span className="url-text">
                {previewUrl || title}
              </span>
            </div>
          )}
          <div className="mockup-desktop-actions" aria-hidden="true">
            <span className="action-pill" />
          </div>
        </div>

        <div className="mockup-desktop-body">
          {hasTabs ? (
            desktopTabs.map((tab, i) => (
              <img
                key={tab.label}
                src={tab.image}
                alt={i === activeTab ? `${tab.label} — desktop` : ""}
                aria-hidden={i !== activeTab}
                className={`mockup-screen-img mockup-desktop-screen-img mockup-tab-img ${
                  i === activeTab ? "is-active" : ""
                }`}
                loading={priority ? "eager" : "lazy"}
              />
            ))
          ) : desktopImage ? (
            <img
              src={desktopImage}
              alt={t("mockup.desktopAlt", { title })}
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
        </div>
      </div>

      {/* Floating Phone Frame */}
      {!webOnly && (
      <div className="mockup-phone">
        <div className="mockup-phone-island" aria-hidden="true">
          <span className="island-camera" />
        </div>

        <div className="mockup-phone-screen">
          {mobileImage ? (
            <img
              src={mobileImage}
              alt={t("mockup.mobileAlt", { title })}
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
      )}
    </div>
  );
}
