// =====================================================================
// SITE DATA — single source of truth for personal information & bio.
// Aligned with the Europass Curriculum Vitae of Rareș Simon.
// =====================================================================

export const site = {
  // Canonical origin of the site — change it here when moving to a custom
  // domain; canonical URLs, sitemap, JSON-LD and llms.txt all derive from it.
  url: "https://rares-simon-portfolio-2026.web.app",
  name: "Rareș Simon",
  shortName: "Simon",
  role: "Software Engineer & Product Builder",
  title: "Software Engineer & Product Builder",
  tagline: "Software Engineer & Product Builder",
  // intro & aboutMe are translated: see src/i18n/locales/<lang>.js → site.
  location: "Târgu Mureș, Romania",
  email: "Raresimon@gmail.com",
  phone: "(+40) 0753 279 998",
  phoneHref: "+40753279998",
  available: true, // shows the "available for work" badge

  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/rares-simon-49732b236/",
      icon: "linkedin",
    },
    {
      label: "GitHub",
      href: "https://github.com/Serar13?tab=repositories",
      icon: "github",
    },
  ],
};

// Labels are translation keys (src/i18n/locales/<lang>.js → ui).
export const navLinks = [
  { key: "nav.home", to: "/" },
  { key: "nav.projects", to: "/projects" },
  { key: "nav.resume", to: "/resume" },
  { key: "nav.contact", to: "/contact" },
];

export default site;
