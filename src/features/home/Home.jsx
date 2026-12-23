import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowRight } from "react-icons/fi";
import { site } from "../../data/site";
import { projects } from "../../data/projects";
import usePageMeta from "../../hooks/usePageMeta";
import { descriptions, graph, personJsonLd, websiteJsonLd } from "../../data/seo";
import ProjectCarousel from "../../components/ProjectCarousel";
import profilePic from "../../assets/profile.webp";
import "./Home.css";

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Home() {
  usePageMeta("", {
    description: descriptions.home,
    jsonLd: graph(personJsonLd, websiteJsonLd),
  });

  // Skip the intro if reduced-motion is on or it already played this session.
  const [introDone, setIntroDone] = useState(() => {
    if (typeof window === "undefined") return true;
    if (prefersReducedMotion) return true;
    return sessionStorage.getItem("introSeen") === "1";
  });

  const introOverlayRef = useRef(null);
  const introKickerRef = useRef(null);
  const introSimonRef = useRef(null);
  const introPromptRef = useRef(null);
  const introSkipRef = useRef(null);
  const heroCopyRef = useRef(null);
  const heroMediaRef = useRef(null);
  const introStartedRef = useRef(false);
  const touchStartYRef = useRef(null);

  // Handlers live in refs so the JSX onClick always calls the latest version.
  const runIntroRef = useRef(() => {});
  const skipIntroRef = useRef(() => {});



  // Remember once it's done so it doesn't replay on navigation.
  useEffect(() => {
    if (introDone && typeof window !== "undefined") {
      sessionStorage.setItem("introSeen", "1");
    }
  }, [introDone]);

  useEffect(() => {
    document.body.classList.toggle("intro-active", !introDone);

    const heroItems =
      heroCopyRef.current?.querySelectorAll(
        ".hero-kicker, .hero-title-main, .hero-title-subline, .hero-description, .hero-actions"
      ) ?? [];

    if (introDone) {
      gsap.set(heroItems, { autoAlpha: 1, y: 0 });
      gsap.set(heroMediaRef.current, { autoAlpha: 1, y: 0, scale: 1 });
      document.documentElement.style.overflow = "";
      return undefined;
    }

    gsap.set(heroItems, { autoAlpha: 0, y: 28 });
    gsap.set(heroMediaRef.current, { autoAlpha: 0, y: 40, scale: 0.96 });

    const getZoomScale = () => {
      if (window.innerWidth <= 640) return 4.8;
      if (window.innerWidth <= 980) return 5.8;
      return 6.8;
    };

    const runIntro = () => {
      if (introStartedRef.current || introDone) return;
      introStartedRef.current = true;
      document.documentElement.style.overflow = "hidden";

      const tl = gsap.timeline({
        defaults: { ease: "power3.inOut" },
        onComplete: () => {
          document.documentElement.style.overflow = "";
          window.scrollTo(0, 0);
          setIntroDone(true);
        },
      });

      tl.to(
        [introKickerRef.current, introPromptRef.current, introSkipRef.current],
        {
          autoAlpha: 0,
          y: (i, target) => (target === introPromptRef.current ? 16 : -16),
          duration: 0.22,
        }
      )
        .to(
          introSimonRef.current,
          {
            scale: getZoomScale(),
            transformOrigin: "center center",
            force3D: false,
            duration: 0.9,
            ease: "power2.in",
          },
          0.05
        )
        .to(introOverlayRef.current, { autoAlpha: 0, duration: 0.3, ease: "power2.out" }, 0.68)
        .to(heroMediaRef.current, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5 }, 0.66)
        .to(heroItems, { autoAlpha: 1, y: 0, duration: 0.44, stagger: 0.07 }, 0.72);
    };

    // Instant skip — jump straight to the hero, no animation.
    const skipIntro = () => {
      if (introStartedRef.current || introDone) return;
      introStartedRef.current = true;
      setIntroDone(true);
    };

    runIntroRef.current = runIntro;
    skipIntroRef.current = skipIntro;

    const onWheel = (event) => {
      if (event.deltaY > 0) {
        event.preventDefault();
        runIntro();
      }
    };
    const onTouchStart = (event) => {
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (event) => {
      const startY = touchStartYRef.current;
      const currentY = event.touches[0]?.clientY;
      if (startY == null || currentY == null) return;
      if (startY - currentY > 12) {
        event.preventDefault();
        runIntro();
      }
    };
    const onKeyDown = (event) => {
      if (["ArrowDown", "PageDown", " ", "Spacebar", "Enter"].includes(event.key)) {
        event.preventDefault();
        runIntro();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    // Never trap the visitor — auto-enter after a few seconds of no input.
    const autoTimer = window.setTimeout(runIntro, 4200);

    return () => {
      document.body.classList.remove("intro-active");
      document.documentElement.style.overflow = "";
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(autoTimer);
    };
  }, [introDone]);



  return (
    <div className="home-page">
      <section className="hero-stage">
        {!introDone && (
          <div
            className="hero-intro-layer"
            ref={introOverlayRef}
            onClick={() => runIntroRef.current()}
          >
            <button
              type="button"
              className="hero-intro-skip"
              ref={introSkipRef}
              onClick={(e) => {
                e.stopPropagation();
                skipIntroRef.current();
              }}
            >
              Skip intro
            </button>
            <p className="hero-intro-kicker" ref={introKickerRef}>
              {site.role}
            </p>
            <div className="hero-intro-title" ref={introSimonRef} aria-label="SIMON">
              <svg className="hero-intro-title-svg" viewBox="0 0 1200 260" role="img" aria-hidden="true">
                <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central">
                  SIMON<tspan className="hero-intro-dot">.</tspan>
                </text>
              </svg>
            </div>
            <div className="hero-intro-prompt" ref={introPromptRef}>
              <span className="hero-prompt-line" />
              <span className="hero-prompt-text">Scroll or tap to enter</span>
            </div>
          </div>
        )}

        <section className="hero">
          <div className="hero-bg" aria-hidden="true">
            <span className="hero-glow hero-glow-one" />
            <span className="hero-glow hero-glow-two" />
            <span className="hero-grid" />
          </div>

          <div className="hero-copy" ref={heroCopyRef}>
            {site.available && (
              <span className="hero-kicker hero-badge">
                <span className="hero-badge-dot" /> Available for work
              </span>
            )}
            <h1 className="hero-title">
              <span className="hero-title-main">
                SIMON<span className="wordmark-dot hero-title-dot" aria-hidden="true" />
              </span>
              <span className="hero-title-subline">{site.tagline}</span>
            </h1>
            <p className="hero-description">{site.intro}</p>

            <div className="hero-actions">
              <Link to="/projects" className="btn btn--primary">
                View Projects <FiArrowRight />
              </Link>
              <Link to="/contact" className="btn btn--ghost">
                Let's talk
              </Link>
            </div>
          </div>

          <div className="hero-media" ref={heroMediaRef}>
            <div className="hero-photo-frame">
              <img src={profilePic} alt={site.name} />
            </div>
          </div>
        </section>
      </section>

      <section className="featured-projects">
        <div className="container">
          <ProjectCarousel projects={projects} />
        </div>
      </section>
    </div>
  );
}

export default Home;
