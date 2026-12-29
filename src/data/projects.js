// =====================================================================
// PROJECTS — images, links and tech tags (language-neutral).
// All visible text (description, story, captions…) lives in the language
// files: src/i18n/locales/<lang>.js, keyed by project id.
// =====================================================================

import vaskmedmegPoster from "../assets/projects/vaskmedmeg/today.webp";
import vaskmedmegCalendar from "../assets/projects/vaskmedmeg/calendar.webp";
import vaskmedmegDaily from "../assets/projects/vaskmedmeg/daily.webp";
import portfolioDroste from "../assets/projects/gallery/portfolio/web-droste.webp";
import portfolioDrosteMobile from "../assets/projects/gallery/portfolio/mobile-droste.webp";
import vaskmedmegWeb from "../assets/projects/gallery/vaskmedmeg/web-home.webp";
import vaskmedmegWebRutiner from "../assets/projects/gallery/vaskmedmeg/web-rutiner.webp";
import vaskmedmegWebFav from "../assets/projects/gallery/vaskmedmeg/web-fav.webp";
import vaskmedmegWebApp from "../assets/projects/gallery/vaskmedmeg/web-app.webp";
import vaskmedmegWebBlogg from "../assets/projects/gallery/vaskmedmeg/web-blogg.webp";
import vaskmedmegMwebHome from "../assets/projects/gallery/vaskmedmeg/mweb-home.webp";
import vaskmedmegMwebButikk from "../assets/projects/gallery/vaskmedmeg/mweb-butikk.webp";
import cultureNodeWeb from "../assets/projects/web/culture-node-desktop.webp";
import muzaWebHome from "../assets/projects/gallery/muza/web-home.webp";
import muzaMwebHome from "../assets/projects/gallery/muza/mweb-home.webp";
import newsWebHome from "../assets/projects/gallery/positive-news-agency/web-home.webp";
import newsWebSupport from "../assets/projects/gallery/positive-news-agency/web-support.webp";
import newsMwebHome from "../assets/projects/gallery/positive-news-agency/mweb-home.webp";
import bookloopWebHome from "../assets/projects/gallery/bookloop/web-home.webp";
import bookloopWebFlow from "../assets/projects/gallery/bookloop/web-flow.webp";
import bookloopWebReaders from "../assets/projects/gallery/bookloop/web-readers.webp";

// ---- Gallery screenshots (real captures; see tools/capture.mjs) ----
import teatruWebRepertoriu from "../assets/projects/gallery/teatrul-scena/web-repertoriu.webp";
import teatruWebDespre from "../assets/projects/gallery/teatrul-scena/web-despre.webp";
import smartWebHome from "../assets/projects/gallery/smartstudents/web-home.webp";
import smartWebReduceri from "../assets/projects/gallery/smartstudents/web-reduceri.webp";
import gentsWebClub from "../assets/projects/gallery/gents-club/web-gentsclub.webp";
import gentsWebKids from "../assets/projects/gallery/gents-club/web-gentskids.webp";
import supradioWebHome from "../assets/projects/gallery/supradio/web-home.webp";
import smartAppAcasa from "../assets/projects/gallery/smartstudents/app-acasa.webp";
import smartAppReduceri from "../assets/projects/gallery/smartstudents/app-reduceri.webp";
import smartAppReducere from "../assets/projects/gallery/smartstudents/app-reducere.webp";
import smartAppCard from "../assets/projects/gallery/smartstudents/app-card.webp";
import smartAppJoburi from "../assets/projects/gallery/smartstudents/app-joburi.webp";
import gentsAppLocatii from "../assets/projects/gallery/gents-club/app-locatii.webp";
import gentsAppAcasa from "../assets/projects/gallery/gents-club/app-acasa.webp";
import gentsAppProgramare from "../assets/projects/gallery/gents-club/app-programare.webp";
import gentsAppEchipa from "../assets/projects/gallery/gents-club/app-echipa.webp";
import supradioWebProgram from "../assets/projects/gallery/supradio/web-program.webp";
import supradioAppLive from "../assets/projects/gallery/supradio/app-live.webp";
import supradioAppEmisiuni from "../assets/projects/gallery/supradio/app-emisiuni.webp";
import teatruAppEvents from "../assets/projects/gallery/teatrul-scena/app-events.webp";
import teatruAppSpectacol from "../assets/projects/gallery/teatrul-scena/app-spectacol.webp";
import teatruAppRepertoriu from "../assets/projects/gallery/teatrul-scena/app-repertoriu.webp";
import teatruAppEchipa from "../assets/projects/gallery/teatrul-scena/app-echipa.webp";

import { site } from "./site";

export const projects = [
  {
    id: "teatrul-scena",
    title: "Teatrul Scena",
    accent: "coral",
    featured: true,
    kinds: ["mobile", "ecosystem"],
    previewUrl: "teatrulscena.com",
    desktopImage: teatruWebRepertoriu,
    mobileImage: teatruAppEvents,
    tech: ["Website", "Mobile App", "Web Admin", "Flutter", "React", "Firebase"],
    links: { live: "https://teatrulscena.com", github: "https://github.com/Serar13" },
    gallery: [
      { src: teatruAppEvents, kind: "phone" },
      { src: teatruAppSpectacol, kind: "phone" },
      { src: teatruAppRepertoriu, kind: "phone" },
      { src: teatruAppEchipa, kind: "phone" },
      { src: teatruWebRepertoriu, kind: "desktop" },
      { src: teatruWebDespre, kind: "desktop" },
    ],
  },
  {
    id: "smartstudents",
    title: "SmartStudents",
    accent: "cyan",
    featured: true,
    kinds: ["mobile", "ecosystem", "ai"],
    previewUrl: "smartstudent.ro",
    desktopImage: smartWebHome,
    mobileImage: smartAppReduceri,
    tech: ["Website", "Mobile App", "Web Admin", "Desktop App", "AI Assistant", "Flutter", "Firebase", "React", "Electron", "Gemini"],
    links: { live: "https://smartstudent.ro", github: "https://github.com/Serar13" },
    gallery: [
      { src: smartAppReduceri, kind: "phone" },
      { src: smartAppReducere, kind: "phone" },
      { src: smartAppCard, kind: "phone" },
      { src: smartAppAcasa, kind: "phone" },
      { src: smartAppJoburi, kind: "phone" },
      { src: smartWebHome, kind: "desktop" },
      { src: smartWebReduceri, kind: "desktop" },
    ],
  },
  {
    id: "gents-club",
    title: "Gent's Club & Gent's Kids",
    accent: "amber",
    featured: true,
    kinds: ["mobile", "ecosystem", "ai"],
    previewUrl: "gentsclub.ro",
    desktopImage: gentsWebClub,
    // One browser, two sites: the mockup switches between these tabs.
    desktopTabs: [
      { label: "gentsclub.ro", short: "Club", image: gentsWebClub },
      { label: "gentskids.ro", short: "Kids", image: gentsWebKids },
    ],
    mobileImage: gentsAppLocatii,
    tech: ["2 Websites", "Mobile App", "AI Booking Agent", "Flutter", "Firebase", "Cloud Functions", "Gemini", "WhatsApp"],
    links: { live: "https://gentsclub.ro", github: "https://github.com/Serar13" },
    gallery: [
      { src: gentsAppLocatii, kind: "phone" },
      { src: gentsAppAcasa, kind: "phone" },
      { src: gentsAppProgramare, kind: "phone" },
      { src: gentsAppEchipa, kind: "phone" },
      { src: gentsWebClub, kind: "desktop" },
      { src: gentsWebKids, kind: "desktop" },
    ],
  },
  {
    id: "supradio",
    title: "'SUP Radio (Supradio)",
    accent: "coral",
    featured: true,
    kinds: ["mobile"],
    previewUrl: "supradio-77fea.web.app",
    desktopImage: supradioWebHome,
    mobileImage: supradioAppEmisiuni,
    tech: ["Website", "24/7 Audio Streaming", "Mobile App", "Flutter", "REST API"],
    links: { live: "https://supradio-77fea.web.app", github: "https://github.com/Serar13" },
    gallery: [
      { src: supradioAppLive, kind: "phone" },
      { src: supradioAppEmisiuni, kind: "phone" },
      { src: supradioWebHome, kind: "desktop" },
      { src: supradioWebProgram, kind: "desktop" },
    ],
  },
  {
    id: "the-culture-node",
    title: "The Culture Node",
    accent: "cyan",
    featured: true,
    kinds: [],
    previewUrl: "theculturenode-2018a.web.app",
    desktopImage: cultureNodeWeb,
    webOnly: true, // website only — no mobile app, so no phone in the mockup
    tech: ["Digital Hub", "AI Talks", "Digital Art", "Node Talks", "Community"],
    links: { live: "https://theculturenode-2018a.web.app", github: "https://github.com/Serar13" },
  },
  {
    id: "vaskmedmeg",
    title: "Vaskmedmeg",
    accent: "cyan",
    featured: true,
    kinds: ["mobile", "ecosystem"],
    previewUrl: "ralunorvegia.web.app",
    desktopImage: vaskmedmegWeb,
    mobileImage: vaskmedmegPoster,
    demoUrl: "/demos/vaskmedmeg/",
    demoPoster: vaskmedmegPoster,
    screenshots: [vaskmedmegPoster, vaskmedmegCalendar, vaskmedmegDaily],
    tech: ["Website", "React", "Vite", "Flutter", "Firebase", "Mobile App", "E-commerce"],
    links: {
      live: "https://ralunorvegia.web.app",
      appStore: "https://apps.apple.com/ro/app/vaskmedmeg/id6754977872",
    },
    gallery: [
      { src: vaskmedmegWeb, kind: "desktop" },
      { src: vaskmedmegWebRutiner, kind: "desktop" },
      { src: vaskmedmegWebFav, kind: "desktop" },
      { src: vaskmedmegWebApp, kind: "desktop" },
      { src: vaskmedmegWebBlogg, kind: "desktop" },
      { src: vaskmedmegMwebHome, kind: "phone" },
      { src: vaskmedmegMwebButikk, kind: "phone" },
      { src: vaskmedmegPoster, kind: "phone" },
      { src: vaskmedmegDaily, kind: "phone" },
      { src: vaskmedmegCalendar, kind: "phone" },
    ],
  },
  {
    id: "muza",
    title: "Muza",
    accent: "amber",
    featured: true,
    kinds: ["ai"],
    previewUrl: "muza-scena.web.app",
    desktopImage: muzaWebHome,
    webOnly: true,
    tech: ["AI Agent", "Gemini", "React", "Firebase", "Cloud Functions", "Stripe", "Open Library", "MusicBrainz"],
    links: { live: "https://muza-scena.web.app", github: "https://github.com/Serar13" },
    gallery: [
      { src: muzaWebHome, kind: "desktop" },
      { src: muzaMwebHome, kind: "phone" },
    ],
  },
  {
    id: "positive-news-agency",
    title: "Positive News Agency",
    accent: "cyan",
    featured: false,
    kinds: ["ai", "ecosystem"],
    previewUrl: "positive-news-agency--positivenews-c6511.us-central1.hosted.app",
    desktopImage: newsWebHome,
    webOnly: true,
    tech: ["Multi-agent AI", "Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase", "App Hosting", "RSS"],
    links: {
      live: "https://positive-news-agency--positivenews-c6511.us-central1.hosted.app",
      github: "https://github.com/Serar13",
    },
    gallery: [
      { src: newsWebHome, kind: "desktop" },
      { src: newsWebSupport, kind: "desktop" },
      { src: newsMwebHome, kind: "phone" },
    ],
  },
  {
    id: "bookloop",
    title: "BookLoop",
    accent: "amber",
    featured: false,
    kinds: ["mobile", "ecosystem"],
    previewUrl: "bookloop-5a7b7.web.app",
    desktopImage: bookloopWebHome,
    webOnly: true,
    tech: ["Mobile App", "Website", "Web Admin", "Flutter", "Next.js", "Supabase", "Realtime Chat"],
    links: { live: "https://bookloop-5a7b7.web.app", github: "https://github.com/Serar13" },
    gallery: [
      { src: bookloopWebHome, kind: "desktop" },
      { src: bookloopWebFlow, kind: "desktop" },
      { src: bookloopWebReaders, kind: "desktop" },
    ],
  },
  {
    id: "portfolio",
    title: "Personal Brand Site",
    accent: "cyan",
    featured: false,
    kinds: [],
    youAreHere: true, // the joke: this project is the page you are on
    previewUrl: new URL(site.url).host,
    desktopImage: portfolioDroste,
    mobileImage: portfolioDrosteMobile,
    tech: ["React 19", "Vite", "GSAP", "CSS Variables", "i18n", "Firebase", "SEO"],
    links: { live: site.url, github: "https://github.com/Serar13/simon-portfolio" },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export default projects;
