import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiCheck, FiChevronDown, FiGlobe } from "react-icons/fi";
import { loadLocale, rememberLocale, useI18n } from "../i18n";
import { LOCALES, localizePath, splitLocale } from "../i18n/config";
import "./LanguageSwitcher.css";

// Globe button + list of languages. Each option is a real link to the same
// page in that language (crawlable, works without JS), and the choice is
// remembered so the next visit opens in it.
export default function LanguageSwitcher() {
  const { locale, t } = useI18n();
  const { pathname, search, hash } = useLocation();
  const { path } = splitLocale(pathname);
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lang-switch" ref={rootRef}>
      <button
        type="button"
        className="lang-switch-btn"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={t("lang.label")}
        title={t("lang.label")}
        onClick={() => setOpen((v) => !v)}
      >
        <FiGlobe aria-hidden="true" />
        <span className="lang-switch-code">{locale.toUpperCase()}</span>
        <FiChevronDown className="lang-switch-caret" aria-hidden="true" />
      </button>

      <ul className={`lang-switch-menu ${open ? "is-open" : ""}`} role="list">
        {LOCALES.map((l) => (
          <li key={l.code}>
            <Link
              to={localizePath(path, l.code) + search + hash}
              hrefLang={l.code}
              lang={l.code}
              className={`lang-switch-item ${l.code === locale ? "is-active" : ""}`}
              aria-current={l.code === locale ? "true" : undefined}
              onMouseEnter={() => loadLocale(l.code)}
              onFocus={() => loadLocale(l.code)}
              onClick={() => rememberLocale(l.code)}
              tabIndex={open ? 0 : -1}
            >
              <span>{l.name}</span>
              <span className="lang-switch-item-code">{l.code.toUpperCase()}</span>
              {l.code === locale && <FiCheck className="lang-switch-check" aria-hidden="true" />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
