import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { site } from "../data/site";
import { absoluteUrl, shareImage } from "../data/seo";
import { useI18n } from "../i18n";
import { DEFAULT_LOCALE, LOCALES, localizePath, splitLocale } from "../i18n/config";

// Update (or create once) a <meta>/<link> in <head> — never duplicates.
function setHead(selector, create, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

const meta = (attr, key, content) =>
  setHead(
    `meta[${attr}="${key}"]`,
    () => {
      const m = document.createElement("meta");
      m.setAttribute(attr, key);
      return m;
    },
    { content }
  );

// One <link rel="alternate" hreflang> per language (+ x-default → English),
// so Google shows each visitor the page in their own language.
function setAlternates(path) {
  document.head.querySelectorAll("link[data-hreflang]").forEach((l) => l.remove());
  if (!path) return;
  const entries = [
    ...LOCALES.map((l) => [l.code, localizePath(path, l.code)]),
    ["x-default", localizePath(path, DEFAULT_LOCALE)],
  ];
  entries.forEach(([lang, href]) => {
    const link = document.createElement("link");
    link.rel = "alternate";
    link.hreflang = lang;
    link.href = absoluteUrl(href);
    link.setAttribute("data-hreflang", "");
    document.head.appendChild(link);
  });
}

/**
 * Per-page <head>: title, description, canonical, hreflang, Open Graph,
 * Twitter and optional JSON-LD. Brand first (SIMON.), the person right after.
 *   usePageMeta("Projects", { description, jsonLd })
 */
export default function usePageMeta(pageTitle, options = {}) {
  const { pathname } = useLocation();
  const { locale, seo } = useI18n();
  const { description = seo.home, image = shareImage, jsonLd, alternates = true } = options;
  const jsonLdText = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    const title = pageTitle
      ? `${pageTitle} · SIMON. — ${site.name}`
      : `SIMON. — ${site.name}, ${site.title}`;
    const url = absoluteUrl(pathname);
    const ogLocale = LOCALES.find((l) => l.code === locale)?.og || "en_US";

    document.title = title;
    meta("name", "description", description);
    setHead(
      'link[rel="canonical"]',
      () => {
        const l = document.createElement("link");
        l.setAttribute("rel", "canonical");
        return l;
      },
      { href: url }
    );
    setAlternates(alternates ? splitLocale(pathname).path : null);
    meta("property", "og:title", title);
    meta("property", "og:description", description);
    meta("property", "og:url", url);
    meta("property", "og:image", image);
    meta("property", "og:locale", ogLocale);
    meta("name", "twitter:title", title);
    meta("name", "twitter:description", description);
    meta("name", "twitter:image", image);

    // Page-specific structured data lives in one <script id="page-jsonld">.
    let ld = document.getElementById("page-jsonld");
    if (jsonLdText) {
      if (!ld) {
        ld = document.createElement("script");
        ld.type = "application/ld+json";
        ld.id = "page-jsonld";
        document.head.appendChild(ld);
      }
      ld.textContent = jsonLdText;
    } else if (ld) {
      ld.remove();
    }
  }, [pageTitle, pathname, description, image, jsonLdText, locale, alternates]);
}
