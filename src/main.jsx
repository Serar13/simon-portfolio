import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import "./theme.css";
import App from "./App.jsx";
import { loadLocale } from "./i18n";
import { LANG_STORAGE_KEY, languageRedirect, splitLocale } from "./i18n/config";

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

function savedLocale() {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY);
  } catch {
    return null; /* storage blocked */
  }
}

async function start() {
  // First visit on an English (unprefixed) URL: a language picked earlier
  // wins, otherwise the browser's language. Prefixed URLs are never touched,
  // so links shared in a given language always open in that language.
  const target = languageRedirect({
    pathname: window.location.pathname,
    saved: savedLocale(),
    languages: navigator.languages || [navigator.language],
  });
  if (target) {
    window.location.replace(target + window.location.search + window.location.hash);
    return;
  }

  const { locale } = splitLocale(window.location.pathname);
  await loadLocale(locale);

  ReactDOM.createRoot(container).render(
    <React.StrictMode>
      <Root />
    </React.StrictMode>
  );
}

start();
