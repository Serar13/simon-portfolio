// =====================================================================
// Languages of the site. English lives on the plain URLs (/projects),
// every other language under its own prefix (/ro/projects, /de/projects…),
// so each language is a real, crawlable page with its own canonical URL.
// Plain JS (no JSX): tools/prerender.mjs imports this file too.
// =====================================================================

export const LOCALES = [
  { code: "en", name: "English", og: "en_US" },
  { code: "ro", name: "Română", og: "ro_RO" },
  { code: "hu", name: "Magyar", og: "hu_HU" },
  { code: "de", name: "Deutsch", og: "de_DE" },
  { code: "fr", name: "Français", og: "fr_FR" },
  { code: "es", name: "Español", og: "es_ES" },
  { code: "no", name: "Norsk", og: "nb_NO" },
];

export const DEFAULT_LOCALE = "en";
export const LOCALE_CODES = LOCALES.map((l) => l.code);
export const PREFIXED_CODES = LOCALE_CODES.filter((c) => c !== DEFAULT_LOCALE);

// The page routes every language has (unprefixed form).
export const PAGE_PATHS = ["/", "/projects", "/resume", "/contact"];

// "/ro/projects/x" -> { locale: "ro", path: "/projects/x" }
export function splitLocale(pathname = "/") {
  const match = pathname.match(/^\/([a-z]{2})(?=\/|$)/);
  if (match && PREFIXED_CODES.includes(match[1])) {
    const rest = pathname.slice(match[0].length);
    return { locale: match[1], path: rest || "/" };
  }
  return { locale: DEFAULT_LOCALE, path: pathname || "/" };
}

// ("/projects", "ro") -> "/ro/projects";  ("/", "ro") -> "/ro"
export function localizePath(path = "/", locale = DEFAULT_LOCALE) {
  if (locale === DEFAULT_LOCALE) return path;
  return `/${locale}${path === "/" ? "" : path}`;
}

// Best supported language for the visitor's browser settings.
export function matchBrowserLocale(languages = []) {
  for (const tag of languages) {
    const base = String(tag).toLowerCase().split("-")[0];
    const code = base === "nb" || base === "nn" ? "no" : base;
    if (LOCALE_CODES.includes(code)) return code;
  }
  return DEFAULT_LOCALE;
}

export const LANG_STORAGE_KEY = "lang";

// Where a first visit should go, or null to stay. Only English (unprefixed)
// URLs are redirected: a valid saved choice wins, else the browser language.
export function languageRedirect({ pathname = "/", saved = null, languages = [] }) {
  const { locale, path } = splitLocale(pathname);
  if (locale !== DEFAULT_LOCALE) return null;
  const wanted = LOCALE_CODES.includes(saved) ? saved : matchBrowserLocale(languages);
  if (wanted === DEFAULT_LOCALE) return null;
  const target = localizePath(path, wanted);
  return target === pathname ? null : target;
}
