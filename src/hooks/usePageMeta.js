import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { site } from "../data/site";
import { absoluteUrl, descriptions, shareImage } from "../data/seo";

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

/**
 * Per-page <head>: title, description, canonical, Open Graph, Twitter and
 * optional JSON-LD. Brand first (SIMON.), the person right after.
 *   usePageMeta("Projects", { description, jsonLd })
 */
export default function usePageMeta(pageTitle, options = {}) {
  const { pathname } = useLocation();
  const { description = descriptions.home, image = shareImage, jsonLd } = options;
  const jsonLdText = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    const title = pageTitle
      ? `${pageTitle} · SIMON. — ${site.name}`
      : `SIMON. — ${site.name}, ${site.title}`;
    const url = absoluteUrl(pathname);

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
    meta("property", "og:title", title);
    meta("property", "og:description", description);
    meta("property", "og:url", url);
    meta("property", "og:image", image);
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
  }, [pageTitle, pathname, description, image, jsonLdText]);
}
