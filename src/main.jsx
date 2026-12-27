import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import "./theme.css";
import App from "./App.jsx";
import { loadLocale } from "./i18n";
import {
  DEFAULT_LOCALE,
  LANG_STORAGE_KEY,
  LOCALE_CODES,
  localizePath,
  matchBrowserLocale,
  splitLocale,
} from "./i18n/config";

const container = document.getElementById("root");

// The page may arrive prerendered (static HTML for crawlers, see
// tools/prerender.mjs), hidden via #root[data-prerendered]. React replaces
// that markup on its first commit; effects run after the commit, so this is
// the earliest moment it is safe to show the root again.
function Root() {
  useEffect(() => {
    container.removeAttribute("data-prerendered");
  }, []);
  return <App />;
}

// First visit on an English (unprefixed) URL: a language picked earlier wins;
// otherwise follow the browser's language. Prefixed URLs are never touched,
// so links shared in a given language always open in that language.
function preferredLocale() {
  let saved = null;
  try {
    saved = localStorage.getItem(LANG_STORAGE_KEY);
  } catch {
    /* storage blocked */
  }
  if (LOCALE_CODES.includes(saved)) return saved;
  return matchBrowserLocale(navigator.languages || [navigator.language]);
}

async function start() {
  const { locale, path } = splitLocale(window.location.pathname);

  if (locale === DEFAULT_LOCALE) {
    const wanted = preferredLocale();
    if (wanted && wanted !== DEFAULT_LOCALE) {
      const target = localizePath(path, wanted);
      if (target !== window.location.pathname) {
        window.location.replace(target + window.location.search + window.location.hash);
        return;
      }
    }
  }

  await loadLocale(locale);

  ReactDOM.createRoot(container).render(
    <React.StrictMode>
      <Root />
    </React.StrictMode>
  );
}

start();
