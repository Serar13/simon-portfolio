import { useEffect, useState } from "react";
import { FiMaximize2, FiPlay, FiRefreshCw, FiSmartphone, FiX } from "react-icons/fi";
import "./LiveAppDemo.css";

export default function LiveAppDemo({ project }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [buildKey, setBuildKey] = useState(0);

  useEffect(() => {
    setIsOpen(false);
    setIsLoaded(false);
    setIsFullscreen(false);
    setBuildKey(0);
  }, [project.id]);

  const openDemo = () => {
    setIsLoaded(false);
    setIsOpen(true);
  };

  const restartDemo = () => {
    setIsLoaded(false);
    setBuildKey((key) => key + 1);
  };

  const iframeUrl = `${project.demoUrl}${project.demoUrl.includes("?") ? "&" : "?"}v=${buildKey}`;

  return (
    <section className="live-demo" aria-label={`Demo interactiv ${project.title}`}>
      <div className="live-demo__heading">
        <div>
          <span className="live-demo__eyebrow">Experiență interactivă</span>
          <h2>Încearcă aplicația</h2>
          <p>O versiune sigură, cu date locale de test.</p>
        </div>
        <span className="live-demo__status"><span /> Demo · date de test</span>
      </div>

      <div className={`live-demo__device ${isFullscreen ? "live-demo__device--fullscreen" : ""}`}>
        <div className="live-demo__device-bar">
          <span className="live-demo__speaker" aria-hidden="true" />
          <span>vaskmedmeg</span>
          <button type="button" aria-label="Deschide demo-ul pe tot ecranul" onClick={() => setIsFullscreen(true)}>
            <FiMaximize2 />
          </button>
        </div>

        {!isOpen ? (
          <button type="button" className="live-demo__poster" onClick={openDemo}>
            <img src={project.demoPoster || project.mobileImage} alt={`Previzualizare ${project.title}`} />
            <span className="live-demo__poster-shade" />
            <span className="live-demo__play"><FiPlay /> Încearcă aplicația</span>
          </button>
        ) : (
          <div className="live-demo__runtime">
            {!isLoaded && (
              <div className="live-demo__loader" aria-live="polite">
                <div className="live-demo__loader-mark"><FiSmartphone /></div>
                <strong>vaskmedmeg</strong>
                <span>Se pregătește demo-ul…</span>
              </div>
            )}
            <iframe
              key={buildKey}
              title={`Demo ${project.title}`}
              src={iframeUrl}
              onLoad={() => setIsLoaded(true)}
              className={isLoaded ? "live-demo__iframe live-demo__iframe--ready" : "live-demo__iframe"}
              allow="fullscreen"
            />
            <div className="live-demo__controls">
              <button type="button" onClick={restartDemo}><FiRefreshCw /> Repornește</button>
              <button type="button" className="live-demo__close" onClick={() => setIsOpen(false)}><FiX /> Închide</button>
            </div>
          </div>
        )}
      </div>

      {isFullscreen && (
        <div className="live-demo__mobile-overlay" role="dialog" aria-modal="true" aria-label={`Demo ${project.title}`}>
          <div className="live-demo__mobile-topbar">
            <span>vaskmedmeg · demo</span>
            <button type="button" onClick={() => setIsFullscreen(false)}><FiX /> Închide</button>
          </div>
          <iframe title={`Demo extins ${project.title}`} src={iframeUrl} allow="fullscreen" className="live-demo__mobile-iframe" />
        </div>
      )}
    </section>
  );
}
