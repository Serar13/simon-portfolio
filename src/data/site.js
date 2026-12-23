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
  intro: "From concept to launch: clean code, polished products.",
  aboutMe:
    "IT professional with hands-on experience in software development, product coordination, and Agile project delivery. Experienced in collaborating with cross-functional teams, managing feature prioritization, client communication, sprint planning, and technical delivery for mobile and web applications. Passionate about digital transformation, product strategy, and building scalable technology solutions aligned with business goals.",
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
    { label: "X", href: "https://x.com/", icon: "x" },
  ],
};

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Resume", to: "/resume" },
  { label: "Contact", to: "/contact" },
];

export default site;
