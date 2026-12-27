import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import en from "./locales/en.js";
import { projects as baseProjects } from "../data/projects";
import {
  DEFAULT_LOCALE,
  LANG_STORAGE_KEY,
  localizePath,
  splitLocale,
} from "./config";

// English ships with the app (it is also the fallback for any missing text);
// every other language is a separate chunk, loaded only when needed.
const loaders = {
  ro: () => import("./locales/ro.js"),
  hu: () => import("./locales/hu.js"),
  de: () => import("./locales/de.js"),
  fr: () => import("./locales/fr.js"),
  es: () => import("./locales/es.js"),
  no: () => import("./locales/no.js"),
};

const loaded = { en };

export function isLocaleLoaded(code) {
  return Boolean(loaded[code]);
}

export async function loadLocale(code) {
  if (loaded[code]) return loaded[code];
  if (!loaders[code]) return en;
  const mod = await loaders[code]();
  loaded[code] = mod.default;
  return loaded[code];
}

export function rememberLocale(code) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, code);
  } catch {
    /* private mode: the URL still carries the language */
  }
}

// "Hello {name}" + { name: "Ana" } -> "Hello Ana"
const fill = (text, vars) =>
  vars ? text.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`)) : text;

// Text fields of a project come from the language file; images, links and
// tech tags stay in src/data/projects.js. Missing text falls back to English.
function localizeProject(base, dict) {
  const text = { ...(en.projects[base.id] || {}), ...(dict.projects?.[base.id] || {}) };
  const enGallery = en.projects[base.id]?.gallery || [];
  const gallery = base.gallery?.map((item, i) => ({
    ...item,
    ...(enGallery[i] || {}),
    ...(dict.projects?.[base.id]?.gallery?.[i] || {}),
  }));
  return {
    ...base,
    ...text,
    gallery,
    links: { ...base.links, liveLabel: text.liveLabel },
  };
}

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const { pathname } = useLocation();
  const { locale } = splitLocale(pathname);
  const [, setVersion] = useState(0);

  // Switching language client-side: keep showing the current text until the
  // new language file has arrived, then re-render.
  useEffect(() => {
    if (isLocaleLoaded(locale)) return;
    let alive = true;
    loadLocale(locale).then(() => alive && setVersion((v) => v + 1));
    return () => {
      alive = false;
    };
  }, [locale]);

  const active = loaded[locale] ? locale : DEFAULT_LOCALE;
  const dict = loaded[active];

  const value = useMemo(() => {
    const t = (key, vars) => fill(dict.ui?.[key] ?? en.ui[key] ?? key, vars);
    return {
      locale: active,
      t,
      lp: (path) => localizePath(path, active),
      seo: { ...en.seo, ...dict.seo },
      site: { ...en.site, ...dict.site },
      resume: dict.resume || en.resume,
      projects: baseProjects.map((p) => localizeProject(p, dict)),
    };
  }, [active, dict]);

  useEffect(() => {
    document.documentElement.lang = active;
  }, [active]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
