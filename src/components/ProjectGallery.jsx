import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiX, FiChevronLeft, FiChevronRight, FiMaximize2 } from "react-icons/fi";
import { useI18n } from "../i18n";
import "./ProjectGallery.css";

// Intrinsic sizes so the browser reserves space before images load (no layout
// shift). Phone shots are iPhone captures, desktop shots are 1920×1200.
const SIZES = {
  phone: { width: 780, height: 1696 },
  desktop: { width: 1920, height: 1200 },
};

/**
 * Screenshot gallery for a project page.
 * items: [{ src, kind: "phone" | "desktop", caption, group }]
 * Items are grouped by `group` (in order of first appearance).
 */
export default function ProjectGallery({ items = [], title }) {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState(null);

  const groups = useMemo(() => {
    const map = new Map();
    items.forEach((item, index) => {
      const key = item.group || "";
      if (!map.has(key)) map.set(key, []);
      map.get(key).push({ ...item, index });
    });
    return [...map.entries()];
  }, [items]);

  if (!items.length) return null;

  return (
    <section className="pg-section container" aria-label={t("gallery.aria", { title })}>
      <div className="pg-heading">
        <span className="pd-block-eyebrow">{t("gallery.eyebrow")}</span>
        <h2>{t("gallery.title")}</h2>
        <p>{t("gallery.lead")}</p>
      </div>

      {groups.map(([group, groupItems]) => {
        const kind = groupItems[0].kind;
        return (
          <div className="pg-group" key={group}>
            <h3 className="pg-group-title">{group}</h3>
            <div className={`pg-row pg-row--${kind}`}>
              {groupItems.map((item) => (
                <figure className={`pg-item pg-item--${item.kind}`} key={item.index}>
                  <button
                    type="button"
                    className="pg-frame"
                    onClick={() => setOpenIndex(item.index)}
                    aria-label={t("gallery.zoom", { caption: item.caption })}
                  >
                    {item.kind === "desktop" && (
                      <span className="pg-browser-bar" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </span>
                    )}
                    <img
                      src={item.src}
                      alt={item.caption}
                      loading="lazy"
                      decoding="async"
                      {...SIZES[item.kind]}
                    />
                    <span className="pg-zoom" aria-hidden="true">
                      <FiMaximize2 />
                    </span>
                  </button>
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        );
      })}

      {openIndex !== null && (
        <Lightbox
          items={items}
          index={openIndex}
          onIndex={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}

function Lightbox({ items, index, onIndex, onClose }) {
  const { t } = useI18n();
  const item = items[index];
  const closeRef = useRef(null);
  const touchX = useRef(null);

  const go = useCallback(
    (dir) => onIndex((index + dir + items.length) % items.length),
    [index, items.length, onIndex]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [go, onClose]);

  return (
    <div
      className="pg-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <button
        ref={closeRef}
        type="button"
        className="pg-lb-btn pg-lb-close"
        onClick={onClose}
        aria-label={t("gallery.close")}
      >
        <FiX />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            className="pg-lb-btn pg-lb-prev"
            onClick={() => go(-1)}
            aria-label={t("gallery.prev")}
          >
            <FiChevronLeft />
          </button>
          <button
            type="button"
            className="pg-lb-btn pg-lb-next"
            onClick={() => go(1)}
            aria-label={t("gallery.next")}
          >
            <FiChevronRight />
          </button>
        </>
      )}

      <figure className={`pg-lb-figure pg-lb-figure--${item.kind}`}>
        <img src={item.src} alt={item.caption} {...SIZES[item.kind]} />
        <figcaption>
          <span>{item.caption}</span>
          <span className="pg-lb-count">
            {index + 1} / {items.length}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
