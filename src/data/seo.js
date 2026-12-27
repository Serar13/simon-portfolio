// =====================================================================
// SEO — page descriptions and structured data (JSON-LD).
// Only claims that are true and verifiable belong here: search engines
// and AI assistants quote this data directly.
// =====================================================================

import { site } from "./site";

export const absoluteUrl = (path = "/") =>
  `${site.url}${path === "/" ? "/" : path.replace(/\/+$/, "")}`;

// The default share image (PNG: works in every link preview).
export const shareImage = `${site.url}/og-image.png`;

// Page descriptions live in the language files (src/i18n/locales/<lang>.js → seo).

const sameAs = [
  "https://www.linkedin.com/in/rares-simon-49732b236/",
  "https://github.com/Serar13",
];

export const personId = `${site.url}/#person`;

export const personJsonLd = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  alternateName: ["Rares Simon", "SIMON."],
  jobTitle: site.title,
  url: `${site.url}/`,
  image: `${site.url}/rares-simon.jpg`, // real photo, for Google's knowledge panel
  email: `mailto:${site.email.toLowerCase()}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Târgu Mureș",
    addressCountry: "RO",
  },
  sameAs,
  knowsAbout: [
    "Flutter",
    "Dart",
    "iOS",
    "Swift",
    "SwiftUI",
    "React",
    "Firebase",
    "React Native",
    "Next.js",
    "AI agents",
    "LLM integration",
    "Mobile app development",
    "Web development",
  ],
};

export const websiteJsonLd = (locale = "en") => ({
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: "SIMON.",
  alternateName: `${site.name} — Portfolio`,
  url: `${site.url}/`,
  inLanguage: locale,
  publisher: { "@id": personId },
});

export const graph = (...nodes) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});

// Case-study page for one project. Uses the live link only when the project
// has one — never the decorative preview URL.
export function projectJsonLd(project, path, locale = "en") {
  const node = {
    "@type": "CreativeWork",
    "@id": `${absoluteUrl(path)}#project`,
    name: project.title,
    headline: `${project.title} — ${project.category}`,
    description: project.summary || project.description,
    url: absoluteUrl(path),
    image: shareImage,
    creator: { "@id": personId },
    keywords: project.tech.join(", "),
    inLanguage: locale,
  };
  const same = [project.links?.live, project.links?.appStore].filter(Boolean);
  if (same.length) node.sameAs = same.length === 1 ? same[0] : same;
  return node;
}
