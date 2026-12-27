import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
} from "react-icons/fi";
import ProjectDualMockup from "./ProjectDualMockup";
import { useI18n } from "../i18n";
import "./ProjectCarousel.css";

export default function ProjectCarousel({ projects }) {
  const { t, lp } = useI18n();
  const total = projects.length;

  // Cloned list for seamless infinite looping in either direction:
  // [clone of last, project 0, project 1, ..., project N-1, clone of first]
  const slides = useMemo(() => {
    if (!projects || projects.length === 0) return [];
    const first = projects[0];
    const last = projects[projects.length - 1];
    return [
      { ...last, _slideKey: `clone-prev-${last.id}`, _isClone: true },
      ...projects.map((p) => ({ ...p, _slideKey: `real-${p.id}`, _isClone: false })),
      { ...first, _slideKey: `clone-next-${first.id}`, _isClone: true },
    ];
  }, [projects]);

  // displayIndex: index in `slides`. Starts at 1 (real project 0: Teatrul Scena)
  const [displayIndex, setDisplayIndex] = useState(1);
  const [withTransition, setWithTransition] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const hasMovedRef = useRef(false);
  const isHorizontalSwipeRef = useRef(false);

  // Next: moves forward (to the right)
  const next = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setWithTransition(true);
    setDisplayIndex((prev) => prev + 1);
  }, [isAnimating]);

  // Prev: moves backward (to the left)
  const prev = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setWithTransition(true);
    setDisplayIndex((prev) => prev - 1);
  }, [isAnimating]);

  // Seamless jump handler when sliding into a clone at edges
  const handleTransitionEnd = useCallback(
    (e) => {
      // Only react to transform transitions originating directly from trackRef
      if (!e || e.target !== trackRef.current) return;
      if (e.propertyName !== "transform") return;

      if (displayIndex === 0) {
        // Slid left into clone of last item -> jump silently to real last item
        setWithTransition(false);
        setDisplayIndex(total);
        if (trackRef.current) {
          void trackRef.current.offsetHeight;
        }
      } else if (displayIndex === total + 1) {
        // Slid right into clone of first item -> jump silently to real first item
        setWithTransition(false);
        setDisplayIndex(1);
        if (trackRef.current) {
          void trackRef.current.offsetHeight;
        }
      }
      setIsAnimating(false);
    },
    [displayIndex, total]
  );

  // Restore transition after an instant jump with forced reflow
  useEffect(() => {
    if (!withTransition) {
      if (trackRef.current) {
        void trackRef.current.offsetHeight;
      }
      const raf = requestAnimationFrame(() => {
        if (trackRef.current) {
          void trackRef.current.offsetHeight;
        }
        setWithTransition(true);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [withTransition]);

  // Safety fallback in case transitionend event is dropped
  useEffect(() => {
    if (!isAnimating) return;
    const timer = setTimeout(() => {
      if (displayIndex === 0) {
        setWithTransition(false);
        setDisplayIndex(total);
        if (trackRef.current) void trackRef.current.offsetHeight;
      } else if (displayIndex === total + 1) {
        setWithTransition(false);
        setDisplayIndex(1);
        if (trackRef.current) void trackRef.current.offsetHeight;
      }
      setIsAnimating(false);
    }, 550);
    return () => clearTimeout(timer);
  }, [isAnimating, displayIndex, total]);

  // Track visibility with IntersectionObserver:
  // Starts sliding only when user actually reaches the "Recent work" section.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        threshold: 0.2, // At least 20% visible in viewport
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 5-second automatic sliding ONLY when section is in view, not paused, and not dragging
  useEffect(() => {
    if (!isInView || isPaused || isDragging) return;
    const interval = setInterval(() => {
      next();
    }, 5000);
    return () => clearInterval(interval);
  }, [isInView, isPaused, isDragging, next]);

  // Keyboard navigation (arrows)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [next, prev]);

  // Buttons, the title link and the action bar keep their normal behaviour.
  // The big mockup image IS a link too, but it's where people naturally put
  // their finger, so dragging may start there (a plain tap still opens it).
  const startsOnControl = (target) => {
    const control = target.closest("a, button, .carousel-actions, .carousel-controls");
    return Boolean(control) && !control.classList.contains("carousel-media-link");
  };

  // After a drag/swipe, swallow the click so it doesn't open the project.
  const handleMediaClick = (e) => {
    if (hasMovedRef.current) e.preventDefault();
  };

  // Mouse drag handlers
  const handleMouseDown = (e) => {
    if (e.button !== 0 || isAnimating) return;
    if (startsOnControl(e.target)) return;
    setIsDragging(true);
    hasMovedRef.current = false;
    startXRef.current = e.clientX;
    setDragOffset(0);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const diff = e.clientX - startXRef.current;
    if (Math.abs(diff) > 12) {
      hasMovedRef.current = true;
    }
    setDragOffset(diff);
  };

  const handleMouseEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const threshold = 60;
    if (dragOffset < -threshold) {
      next();
    } else if (dragOffset > threshold) {
      prev();
    } else {
      setWithTransition(true);
    }
    setDragOffset(0);
  };

  // Touch swipe handlers
  const handleTouchStart = (e) => {
    if (isAnimating) return;
    if (startsOnControl(e.target)) return;
    setIsDragging(true);
    hasMovedRef.current = false;
    isHorizontalSwipeRef.current = false;
    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
    setDragOffset(0);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const diffX = currentX - startXRef.current;
    const diffY = currentY - startYRef.current;

    // Detect horizontal intent vs vertical page scroll
    if (!hasMovedRef.current) {
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 10) {
        isHorizontalSwipeRef.current = true;
        hasMovedRef.current = true;
      } else if (Math.abs(diffY) > 10) {
        setIsDragging(false);
        setDragOffset(0);
        return;
      }
    }

    if (isHorizontalSwipeRef.current) {
      setDragOffset(diffX);
    }
  };

  const handleTouchEnd = () => {
    if (!isDragging && !isHorizontalSwipeRef.current) {
      setDragOffset(0);
      return;
    }
    setIsDragging(false);

    const threshold = 50;
    if (dragOffset < -threshold) {
      next();
    } else if (dragOffset > threshold) {
      prev();
    } else {
      setWithTransition(true);
    }
    setDragOffset(0);
    isHorizontalSwipeRef.current = false;
  };

  return (
    <div
      ref={containerRef}
      className="project-carousel-wrapper"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        handleMouseEnd();
      }}
    >
      {/* Header with Top Navigation Controls */}
      <div className="carousel-header">
        <div className="carousel-header-copy">
          <p className="eyebrow eyebrow--accent">{t("carousel.eyebrow")}</p>
          <h2>{t("carousel.title")}</h2>
        </div>

        <div className="carousel-controls">
          <div className="carousel-btn-group">
            <button
              type="button"
              className="carousel-btn"
              onClick={prev}
              aria-label={t("carousel.prev")}
              title={`${t("carousel.prev")} (←)`}
            >
              <FiArrowLeft />
            </button>
            <button
              type="button"
              className="carousel-btn"
              onClick={next}
              aria-label={t("carousel.next")}
              title={`${t("carousel.next")} (→)`}
            >
              <FiArrowRight />
            </button>
          </div>
        </div>
      </div>

      {/* Swipeable Viewport */}
      <div
        className={`carousel-viewport ${isDragging ? "is-dragging" : ""}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseEnd}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          ref={trackRef}
          className={`carousel-track ${!withTransition || isDragging ? "is-instant" : ""}`}
          style={{
            transform: `translateX(calc(-${displayIndex * 100}% + ${dragOffset}px))`,
            transition:
              !withTransition || isDragging
                ? "none"
                : "transform 0.48s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slides.map((project, idx) => (
            <div
              className={`carousel-slide ${idx === displayIndex ? "is-active" : ""}`}
              key={project._slideKey}
              aria-hidden={idx !== displayIndex}
            >
              <article
                className={`carousel-card project-accent-${project.accent}`}
              >
                {/* Media Column (Desktop + Mobile Dual Mockup) */}
                <div className="carousel-media-col">
                  <Link
                    to={lp(`/projects/${project.id}`)}
                    className="carousel-media-link"
                    title={t("card.caseStudy", { title: project.title })}
                    onClick={handleMediaClick}
                    onDragStart={(e) => e.preventDefault()}
                    draggable={false}
                  >
                    <ProjectDualMockup project={project} priority={idx === 1} />
                  </Link>
                </div>

                {/* Copy Column */}
                <div className="carousel-copy-col">
                  <h3 className="carousel-title">
                    <Link
                      to={lp(`/projects/${project.id}`)}
                      onMouseDown={(e) => e.stopPropagation()}
                      onTouchStart={(e) => e.stopPropagation()}
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="carousel-desc">{project.description}</p>

                  <div
                    className="carousel-actions"
                    onMouseDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                  >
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
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
