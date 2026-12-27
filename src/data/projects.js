// =====================================================================
// PROJECTS — your portfolio pieces.
// Single source of truth for projects, apps, and platforms.
// =====================================================================

import vaskmedmegPoster from "../assets/projects/vaskmedmeg/today.webp";
import vaskmedmegCalendar from "../assets/projects/vaskmedmeg/calendar.webp";
import vaskmedmegDaily from "../assets/projects/vaskmedmeg/daily.webp";
import vaskmedmegWeb from "../assets/projects/gallery/vaskmedmeg/web-home.webp";
import vaskmedmegWebRutiner from "../assets/projects/gallery/vaskmedmeg/web-rutiner.webp";
import vaskmedmegWebFav from "../assets/projects/gallery/vaskmedmeg/web-fav.webp";
import vaskmedmegWebApp from "../assets/projects/gallery/vaskmedmeg/web-app.webp";
import vaskmedmegWebBlogg from "../assets/projects/gallery/vaskmedmeg/web-blogg.webp";
import vaskmedmegMwebHome from "../assets/projects/gallery/vaskmedmeg/mweb-home.webp";
import vaskmedmegMwebButikk from "../assets/projects/gallery/vaskmedmeg/mweb-butikk.webp";
import cultureNodeWeb from "../assets/projects/web/culture-node-desktop.webp";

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
    category: "Teatru & Cultură / Ecosistem Digital",
    role: "Lead Developer · Site, App & WebAdmin",
    year: "2024 — Prezent",
    accent: "coral",
    featured: true,
    previewUrl: "teatrulscena.com",
    desktopImage: teatruWebRepertoriu,
    mobileImage: teatruAppEvents,
    description:
      "Ecosistem digital complet pentru Teatrul Scena Târgu Mureș: site web de prezentare și evenimente, aplicație mobilă dedicată pentru public și panou de Web Admin pentru gestiunea spectacolelor și a biletelor.",
    summary:
      "Digitalizarea completă a unei instituții culturale emblematice: de la experiența spectatorilor pe mobil și web, până la gestionarea autonomă a spectacolelor printr-un panou administrativ modern.",
    story:
      "Teatrul Scena din Târgu Mureș avea nevoie de o punte modernă între scenă și publicul său. Am conceput și construit un ecosistem digital unificat compus din trei piloni: site-ul oficial pentru promovarea repertoriului, aplicația mobilă prin care spectatorii primesc notificări și își rezervă locurile, și panoul de administrare prin care echipa teatrului actualizează programul în timp real fără cunoștințe tehnice.",
    challenge:
      "Nevoia de a sincroniza instant spectacolele, locurile și modificările de program între web, aplicația mobilă și sistemul intern de gestiune, oferind în același timp o interfață demnă de o instituție artistică.",
    solution:
      "Am ales Flutter pentru aplicația mobilă pentru a asigura o experiență fluidă și identică pe iOS și Android dintr-un singur codebase. Web-ul și panoul administrativ comunică în timp real prin Firebase, asigurând latență zero la actualizările de repertoriu.",
    deliverables: [
      {
        title: "Site Web Oficial & Repertoar",
        desc: "Design responsive, prezentarea stagiunii, programul lunar și pagini dedicate fiecărui spectacol.",
      },
      {
        title: "Aplicație Mobilă (iOS & Android)",
        desc: "Repertoar interactiv, notificări push pentru premiere, detalii distribuție și acces rapid la bilete.",
      },
      {
        title: "Panou Web Admin",
        desc: "Control complet asupra spectacolelor, biletelor, galeriei foto și notificărilor trimise publicului.",
      },
    ],
    highlights: [
      { label: "Componente", val: "3 Sisteme" },
      { label: "Sincronizare", val: "Timp Real" },
      { label: "Platforme", val: "iOS, Android, Web" },
      { label: "Status", val: "În Producție" },
    ],
    tech: ["Site Web", "Mobile App", "Web Admin", "Flutter", "React", "Firebase"],
    links: { live: "https://teatrulscena.com", github: "https://github.com/Serar13" },
    gallery: [
      {
        src: teatruAppEvents,
        kind: "phone",
        group: "Aplicația mobilă · iOS & Android",
        caption: "Events: spectacolul recomandat, filtre pe categorii și lista reprezentațiilor următoare.",
      },
      {
        src: teatruAppSpectacol,
        kind: "phone",
        group: "Aplicația mobilă · iOS & Android",
        caption: "Pagina unui spectacol: dată, sală, distribuție, regie și scenografie, cu notificări și favorite.",
      },
      {
        src: teatruAppRepertoriu,
        kind: "phone",
        group: "Aplicația mobilă · iOS & Android",
        caption: "Repertoriul complet, cu locația și statusul fiecărui spectacol.",
      },
      {
        src: teatruAppEchipa,
        kind: "phone",
        group: "Aplicația mobilă · iOS & Android",
        caption: "Echipa teatrului: actori, staff și autori, fiecare cu profil propriu.",
      },
      {
        src: teatruWebRepertoriu,
        kind: "desktop",
        group: "Site web · teatrulscena.com",
        caption: "Repertoriul: spectacolele din stagiune, cu filtru Repertoire / Archive și versiuni RO, EN, HU.",
      },
      {
        src: teatruWebDespre,
        kind: "desktop",
        group: "Site web · teatrulscena.com",
        caption: "Pagina „Despre”: povestea teatrului, construită în jurul imaginilor de pe scenă.",
      },
    ],
  },
  {
    id: "smartstudents",
    title: "SmartStudents",
    category: "EduTech & Comunitate Studențească",
    role: "Full-Stack & Mobile Developer",
    year: "2024 — Prezent",
    accent: "cyan",
    featured: true,
    previewUrl: "smartstudent.ro",
    desktopImage: smartWebHome,
    mobileImage: smartAppReduceri,
    description:
      "Platformă complexă pentru studenți: site web, aplicație mobilă pentru reduceri și comunitate, panou de Web Admin și software dedicat pentru desktop.",
    summary:
      "O platformă all-in-one construită pentru mediul universitar: conectează studenții cu beneficii, evenimente și reduceri locale prin aplicație mobilă, web și aplicație desktop pentru operatori.",
    story:
      "SmartStudents a fost gândit pentru a rezolva fragmentarea beneficiilor și informațiilor destinate studenților. Proiectul include aplicația mobilă pe care studenții o folosesc zilnic pentru reduceri și evenimente, portalul web de informare, panoul de control pentru parteneri comerciali și un software desktop creat special pentru validarea rapidă a beneficiilor la punctele de acces.",
    challenge:
      "Gestiunea a mii de conturi studențești, validarea cupoanelor fără fraudă la comercianți și comunicarea securizată între desktop, web și mobile.",
    solution:
      "Un singur backend Firebase (Auth + Firestore) partajat de toate componentele: aplicația Flutter cu validare rapidă prin QR/token, panoul de Web Admin în React și o aplicație desktop în Electron, fiabilă chiar și când rețeaua e instabilă.",
    deliverables: [
      {
        title: "Aplicație Mobilă Studențească",
        desc: "Portofel de reduceri, card digital de student, feed de evenimente academice și noutăți din campus.",
      },
      {
        title: "Portal Web de Comunitate",
        desc: "Prezentarea rețelei de parteneri, ghidul bobocilor și înscrierea comercianților parteneri.",
      },
      {
        title: "Web Admin & Analiză Date",
        desc: "Dashboard centralizat pentru monitorizarea campaniilor, metrici de utilizare și aprobarea ofertelor.",
      },
      {
        title: "Software Desktop dedicat",
        desc: "Aplicație desktop de mare viteză pentru operatori și puncte partenere de scanare.",
      },
    ],
    highlights: [
      { label: "Arhitectură", val: "4 Module" },
      { label: "Backend", val: "Firebase" },
      { label: "Platforme", val: "iOS, Android, Web, Desktop" },
      { label: "Utilizatori", val: "Comunitate Activă" },
    ],
    tech: ["Site Web", "Mobile App", "Web Admin", "Soft Desktop", "Flutter", "Firebase", "React", "Electron"],
    links: { live: "https://smartstudent.ro", github: "https://github.com/Serar13" },
    gallery: [
      {
        src: smartAppReduceri,
        kind: "phone",
        group: "Aplicația mobilă · iOS & Android",
        caption: "Reducerile partenerilor, pe categorii, cu filtre rapide în bara laterală.",
      },
      {
        src: smartAppReducere,
        kind: "phone",
        group: "Aplicația mobilă · iOS & Android",
        caption: "Detaliul unei oferte: partenerul, adresa, cupoanele rămase și codul QR generat la casă.",
      },
      {
        src: smartAppCard,
        kind: "phone",
        group: "Aplicația mobilă · iOS & Android",
        caption: "Cardul digital de student (cu EYCA), validat live. Numărul cardului e estompat în captură.",
      },
      {
        src: smartAppAcasa,
        kind: "phone",
        group: "Aplicația mobilă · iOS & Android",
        caption: "Acasă: evenimente SmartStudent și din oraș, cu calendar personal.",
      },
      {
        src: smartAppJoburi,
        kind: "phone",
        group: "Aplicația mobilă · iOS & Android",
        caption: "Joburi part-time pentru studenți, cu cerințe, salariu și aplicare din aplicație.",
      },
      {
        src: smartWebHome,
        kind: "desktop",
        group: "Site web · smartstudent.ro",
        caption: "Prima pagină: cardul digital de student (și EYCA), descărcarea aplicației și versiuni RO, HU, EN.",
      },
      {
        src: smartWebReduceri,
        kind: "desktop",
        group: "Site web · smartstudent.ro",
        caption: "Reducerile partenerilor, pe categorii, cu punctele XP câștigate la fiecare ofertă.",
      },
    ],
  },
  {
    id: "gents-club",
    title: "Gent's Club & Gent's Kids",
    category: "Grooming & Booking Ecosystem",
    role: "Mobile & Web Developer",
    year: "2024 — Prezent",
    accent: "amber",
    featured: true,
    previewUrl: "gentsclub.ro",
    desktopImage: gentsWebClub,
    // One browser, two sites: the mockup switches between these tabs.
    desktopTabs: [
      { label: "gentsclub.ro", short: "Club", image: gentsWebClub },
      { label: "gentskids.ro", short: "Kids", image: gentsWebKids },
    ],
    mobileImage: gentsAppLocatii,
    description:
      "Soluție completă pentru salonul de barbering: site web Gent's Club, site web Gent's Kids și aplicație mobilă unificată pentru ambele concepte, cu sistem de programări online și fidelizare.",
    summary:
      "Ecosistem digital premium pentru un brand de grooming în expansiune: două website-uri personalizate de prezentare și o aplicație mobilă integrată cu sistem inteligent de rezervări.",
    story:
      "Odată cu lansarea conceptului Gent's Kids dedicat copiilor, salonul Gent's Club a avut nevoie de o identitate digitală unificată, dar care să permită experiențe distincte. Am dezvoltat două platforme web cu stiluri adaptate fiecărui public și o aplicație mobilă centralizată unde clienții își pot alege frizerul favorit, serviciile și intervalul orar în câteva secunde.",
    challenge:
      "Crearea unui flux de rezervare fără fricțiune, eliminarea programărilor duble și păstrarea stilului masculin sofisticat pentru salonul clasic alături de cel prietenos pentru Gent's Kids.",
    solution:
      "Integrare a unui sistem de calendar în timp real, autentificare rapidă prin număr de telefon sau social login, și push notifications automate pentru reamintirea programărilor.",
    deliverables: [
      {
        title: "Website Gent's Club",
        desc: "Prezentare servicii, galerie de tunsori, echipa de stiliști și atmosferă de barber shop clasic.",
      },
      {
        title: "Website Gent's Kids",
        desc: "Design cald și jucăuș dedicat părinților și celor mici, cu detalii despre serviciile adaptate copiilor.",
      },
      {
        title: "Aplicație Mobilă Unificată",
        desc: "Rezervări în timp real, istoric programări, alegerea stiliștilor și program fidelitate.",
      },
    ],
    highlights: [
      { label: "Locații", val: "2 Concepte" },
      { label: "Rezervări", val: "Instant Booking" },
      { label: "Fidelizare", val: "Digital Points" },
      { label: "Tehnologie", val: "Flutter & Firebase" },
    ],
    tech: ["Site Gent's Club", "Site Gent's Kids", "Aplicație Mobilă Integrată", "Flutter", "Firebase"],
    links: { live: "https://gentsclub.ro", github: "https://github.com/Serar13" },
    gallery: [
      {
        src: gentsAppLocatii,
        kind: "phone",
        group: "Aplicația mobilă unificată · Luxor & Kids",
        caption: "O singură aplicație pentru ambele saloane: clientul alege Gents Club Luxor sau Gents Club Kids.",
      },
      {
        src: gentsAppAcasa,
        kind: "phone",
        group: "Aplicația mobilă unificată · Luxor & Kids",
        caption: "Acasă, ca client: programare rapidă, echipa și ghidul aglomerării pe zile și intervale.",
      },
      {
        src: gentsAppProgramare,
        kind: "phone",
        group: "Aplicația mobilă unificată · Luxor & Kids",
        caption: "Programarea: frizerul, serviciul cu preț și durată, ziua și orele libere în timp real.",
      },
      {
        src: gentsAppEchipa,
        kind: "phone",
        group: "Aplicația mobilă unificată · Luxor & Kids",
        caption: "Echipa de frizeri, cu specializări, experiență și program.",
      },
      {
        src: gentsWebClub,
        kind: "desktop",
        group: "Site web · gentsclub.ro",
        caption: "Gent's Club: barbershop clasic, cu programare online direct din prima pagină.",
      },
      {
        src: gentsWebKids,
        kind: "desktop",
        group: "Site web · gentskids.ro",
        caption: "Gent's Kids: același sistem de programări, cu o identitate caldă, gândită pentru părinți și copii.",
      },
    ],
  },
  {
    id: "supradio",
    title: "'SUP Radio (Supradio)",
    category: "Media Streaming & Urban Radio",
    role: "Mobile & Web Developer",
    year: "2024 — Prezent",
    accent: "coral",
    featured: true,
    previewUrl: "supradio-77fea.web.app",
    desktopImage: supradioWebHome,
    mobileImage: supradioAppEmisiuni,
    description:
      "Radio online și platformă media pentru tineret: streaming audio live 24/7, emisiuni culturale și muzică urbană, website dedicat și aplicație mobilă dedicată pentru ascultători.",
    summary:
      "Platformă modernă de difuzare audio live 24/7: website interactiv și aplicație mobilă optimizată pentru consum redus de baterie și streaming audio neîntrerupt în background.",
    story:
      "'SUP Radio este vocea comunității tinere și a muzicii urbane independente. Am construit platforma tehnică astfel încât ascultătorii să aibă acces instant la transmisiunea live de oriunde s-ar afla: în browser sau din aplicația mobilă pe telefon, în mașină sau pe căști, cu afișarea în direct a piesei curente și a moderatorilor.",
    challenge:
      "Garantarea unui streaming stabil 24/7, gestionarea întreruperilor de rețea mobilă (reconnect automat) și funcționarea impecabilă a audio-ului în fundal pe iOS și Android cu ecranul blocat.",
    solution:
      "Player audio custom dezvoltat în Flutter cu handlere native de background audio pentru iOS și Android, completat de un website Flutter Web cu player persistent și cache inteligent de metadate.",
    deliverables: [
      {
        title: "Website cu Player Persistent",
        desc: "Interfață curată, stream audio live, orarul emisiunilor săptămânale și arhivă podcast.",
      },
      {
        title: "Aplicație Mobilă de Streaming",
        desc: "Background audio playback, notificări live pentru show-uri speciale și control din lockscreen.",
      },
      {
        title: "API de Metadate în Timp Real",
        desc: "Sincronizare a piesei curente, coperții de album și programului emisiunilor din studio.",
      },
    ],
    highlights: [
      { label: "Streaming", val: "24/7 Live Audio" },
      { label: "Playback", val: "Background Mode" },
      { label: "Latență", val: "Optimizată" },
      { label: "Comunitate", val: "Urban Youth" },
    ],
    tech: ["Site Web", "Audio Streaming 24/7", "Mobile App", "Flutter", "REST API"],
    links: { live: "https://supradio-77fea.web.app", github: "https://github.com/Serar13" },
    gallery: [
      {
        src: supradioAppLive,
        kind: "phone",
        group: "Aplicația mobilă · iOS & Android",
        caption: "Player-ul live: stream-ul pornește dintr-un tap, cu chat live pentru ascultători și mini-player persistent.",
      },
      {
        src: supradioAppEmisiuni,
        kind: "phone",
        group: "Aplicația mobilă · iOS & Android",
        caption: "Emisiunile săptămânale, fiecare cu identitate vizuală proprie și orar.",
      },
      {
        src: supradioWebHome,
        kind: "desktop",
        group: "Site web · noul site 'SUP Radio",
        caption: "Noul site: player live, emisiunea în desfășurare și următorul show, cu versiuni RO, HU, EN.",
      },
      {
        src: supradioWebProgram,
        kind: "desktop",
        group: "Site web · noul site 'SUP Radio",
        caption: "Programul săptămânal, filtrat pe zile, și partenerii radioului.",
      },
    ],
  },
  {
    id: "the-culture-node",
    title: "The Culture Node",
    category: "Creative Digital Hub & AI",
    role: "Fondator & Coordonator Tehnic",
    year: "2025 — Prezent",
    accent: "cyan",
    featured: true,
    previewUrl: "theculturenode-2018a.web.app",
    desktopImage: cultureNodeWeb,
    webOnly: true, // website only — no mobile app, so no phone in the mockup
    description:
      "Hub digital interdisciplinar fondat în colaborare cu Teatrul Scena și UMFST: conferințe despre Inteligență Artificială, artă digitală, securitate cibernetică și întâlniri Node Talks.",
    summary:
      "Punct de convergență între tehnologie, mediul academic și artă: inițiativă interdisciplinară centrată pe dezbateri despre Inteligență Artificială, creativitate computațională și educație digitală.",
    story:
      "The Culture Node a luat naștere din dorința de a aduce împreună inginerii de software, cercetătorii din AI și artiștii din Târgu Mureș. În colaborare cu Teatrul Scena și Universitatea UMFST George Emil Palade, hub-ul organizează conferințe, workshop-uri practice și întâlniri tematice Node Talks.",
    challenge:
      "Crearea unui spațiu digital și fizic primitor atât pentru ingineri tehnici avansați, cât și pentru oameni de cultură sau studenți dornici să înțeleagă impactul AI-ului.",
    solution:
      "Dezvoltarea platformei de informare și comunicare a comunității, completată de materiale vizuale moderne și organizarea întâlnirilor Node Talks cu vorbitori invitați din industrie.",
    deliverables: [
      {
        title: "Platformă & Prezentare Hub",
        desc: "Manifestul inițiativei, temele de cercetare și calendarul evenimentelor deschise publicului.",
      },
      {
        title: "Conferințe Node Talks",
        desc: "Format de dezbateri despre Inteligență Artificială, etică în tehnologie, artă generativă și securitate.",
      },
      {
        title: "Comunitate & Colaborări UMFST",
        desc: "Parteneriate cu cadre universitare și studenți de la masteratul de Inteligență Artificială.",
      },
    ],
    highlights: [
      { label: "Parteneri", val: "UMFST & Teatru" },
      { label: "Focus", val: "AI & Artă Digitală" },
      { label: "Format", val: "Node Talks" },
      { label: "Public", val: "Interdisciplinar" },
    ],
    tech: ["Digital Hub", "Conferințe AI", "Digital Art", "Node Talks", "Community"],
    links: { live: "https://theculturenode-2018a.web.app", github: "https://github.com/Serar13" },
  },
  {
    id: "vaskmedmeg",
    title: "Vaskmedmeg",
    category: "Lifestyle & Home Routines",
    role: "Product, Mobile & Web Developer",
    year: "2025 — Prezent",
    accent: "cyan",
    featured: true,
    previewUrl: "ralunorvegia.web.app",
    desktopImage: vaskmedmegWeb,
    mobileImage: vaskmedmegPoster,
    demoUrl: "/demos/vaskmedmeg/",
    demoPoster: vaskmedmegPoster,
    screenshots: [vaskmedmegPoster, vaskmedmegCalendar, vaskmedmegDaily],
    description:
      "Brand norvegian de curățenie: website cu magazin online, blog și resurse gratuite, plus aplicația mobilă care transformă rutinele casei în pași zilnici.",
    summary:
      "Un ecosistem complet pentru @vaskmedmeg: website-ul aduce publicul și vinde produsele, iar aplicația mobilă îi ține pe utilizatori în ritm, zi de zi.",
    story:
      "Vaskmedmeg este brandul Ralucăi Moldovan, curățătoare calificată cu 15 ani de experiență în Norvegia. Am construit ambele fețe ale brandului: website-ul, unde oamenii descoperă rutinele, cumpără produsele și citesc blogul, și aplicația mobilă, care transformă lista copleșitoare de treburi într-un ritm simplu, organizat pe camere și urmărit prin puncte și streak-uri.",
    challenge:
      "Website-ul trebuia să vândă și să inspire în același timp, iar aplicația să fie suficient de ușoară încât utilizatorul să revină zilnic, fără senzația unui dashboard încărcat sau a unei liste infinite de sarcini.",
    solution:
      "Pe web: un site editorial, cald, în norvegiană, cu rutinele zilnice și săptămânale, magazin cu pachete și produse, resurse PDF gratuite, blog și o secțiune care duce direct spre aplicație. Pe mobil: un flux mobile-first cu planul zilei, rutine săptămânale și feedback pozitiv la completare. Demo-ul de mai jos funcționează exclusiv cu date locale de test.",
    deliverables: [
      { title: "Website & magazin online", desc: "Prezentarea brandului, pachete și produse cu preț, coș de cumpărături și pagina de contact." },
      { title: "Blog & resurse gratuite", desc: "Articole, sfaturi și checklist-uri lunare descărcabile, care aduc trafic organic." },
      { title: "Aplicația mobilă", desc: "Planul zilei pe camere, rutina săptămânală, calendar, puncte și streak-uri pentru toată familia." },
      { title: "Demo web sigur", desc: "Aplicația poate fi încercată direct aici, fără cont și fără date de producție." },
    ],
    highlights: [
      { label: "Platforme", val: "Website, iOS, Android" },
      { label: "Website", val: "Magazin & Blog" },
      { label: "Piață", val: "Norvegia" },
      { label: "Experiență", val: "Mobile-first" },
    ],
    tech: ["Site Web", "React", "Vite", "Flutter", "Firebase", "Mobile App", "E-commerce"],
    links: {
      live: "https://ralunorvegia.web.app",
      appStore: "https://apps.apple.com/ro/app/vaskmedmeg/id6754977872",
    },
    gallery: [
      {
        src: vaskmedmegWeb,
        kind: "desktop",
        group: "Website · ralunorvegia.web.app",
        caption: "Prima pagină: identitate editorială caldă, cu povestea Ralucăi și un singur pas clar, „Start med gode vaner”.",
      },
      {
        src: vaskmedmegWebRutiner,
        kind: "desktop",
        group: "Website · ralunorvegia.web.app",
        caption: "Sistemul de curățenie: rutina zilnică și planul săptămânal, explicate pas cu pas.",
      },
      {
        src: vaskmedmegWebFav,
        kind: "desktop",
        group: "Website · ralunorvegia.web.app",
        caption: "Magazinul: pachete și produse favorite, cu reduceri și adăugare directă în coș.",
      },
      {
        src: vaskmedmegWebApp,
        kind: "desktop",
        group: "Website · ralunorvegia.web.app",
        caption: "Secțiunea care leagă site-ul de aplicație, cu linkuri spre App Store și Google Play.",
      },
      {
        src: vaskmedmegWebBlogg,
        kind: "desktop",
        group: "Website · ralunorvegia.web.app",
        caption: "Vaskebloggen: articole și sfaturi reale, care aduc trafic organic spre brand.",
      },
      {
        src: vaskmedmegMwebHome,
        kind: "phone",
        group: "Website pe telefon",
        caption: "Același site, adaptat complet pentru telefon.",
      },
      {
        src: vaskmedmegMwebButikk,
        kind: "phone",
        group: "Website pe telefon",
        caption: "Pagina de produs pe mobil: preț, reducere și conținutul pachetului.",
      },
      {
        src: vaskmedmegPoster,
        kind: "phone",
        group: "Aplicația mobilă · iOS & Android",
        caption: "Săptămâna curentă, organizată pe camere, cu streak-ul vizibil sus.",
      },
      {
        src: vaskmedmegDaily,
        kind: "phone",
        group: "Aplicația mobilă · iOS & Android",
        caption: "Sarcinile zilei: câteva acțiuni concrete, bifate direct din aplicație.",
      },
      {
        src: vaskmedmegCalendar,
        kind: "phone",
        group: "Aplicația mobilă · iOS & Android",
        caption: "Calendarul arată progresul lunii dintr-o privire.",
      },
    ],
  },
  {
    id: "dotnet-api",
    title: "Backend Services & APIs",
    category: "Backend / .NET",
    role: "Backend Developer",
    year: "2024 — Prezent",
    accent: "amber",
    featured: false,
    previewUrl: null, // private API — no public domain to show
    desktopImage: null,
    mobileImage: null,
    description:
      "Servicii REST și arhitectură de procesare a datelor în .NET / C# care alimentează aplicațiile mobile — API design curat, integrare de sisteme și fluxuri sigure de date.",
    summary:
      "Coloana vertebrală de servicii backend pentru aplicațiile mobile: endpoint-uri securizate, optimizare a timpilor de răspuns și arhitectură scalabilă în .NET și SQL.",
    story:
      "Fiecare aplicație mobilă rapidă are în spate un sistem de backend robust. Acest proiect centralizează serviciile RESTful și logica de afaceri dezvoltate în .NET/C#, conectate cu baze de date relaționale, mecanisme de caching și protecție a datelor utilizatorilor.",
    challenge:
      "Asigurarea timpilor de răspuns sub 100ms pentru cererile mobile chiar și în perioadele de trafic maxim, menținând în același timp integritatea și consistența tranzacțiilor.",
    solution:
      "Design bazat pe Clean Architecture în .NET, autentificare securizată bazată pe token-uri JWT și separare clară a responsabilităților pentru întreținere ușoară.",
    deliverables: [
      {
        title: "REST APIs de Înaltă Performanță",
        desc: "Endpoint-uri optimizate pentru consum pe dispozitive mobile cu payload compact.",
      },
      {
        title: "Baze de Date & Migrări",
        desc: "Structuri relaționale PostgreSQL / SQL optimizate cu indecși și integritate referențială.",
      },
      {
        title: "Autentificare & Securitate",
        desc: "Sistem de roluri, autorizare granulară și protecție împotriva abuzului prin rate limiting.",
      },
    ],
    highlights: [
      { label: "Tehnologie", val: ".NET 8 / C#" },
      { label: "Timp Răspuns", val: "< 100ms" },
      { label: "Securitate", val: "JWT & Roles" },
      { label: "Bază Date", val: "PostgreSQL / SQL" },
    ],
    tech: [".NET", "C#", "REST APIs", "SQL", "Supabase"],
    links: { live: "", github: "https://github.com/Serar13" },
  },
  {
    id: "portfolio",
    title: "Personal Brand Site",
    category: "Web / React",
    role: "Design & Development",
    year: "2025",
    accent: "cyan",
    featured: false,
    previewUrl: new URL(site.url).host,
    desktopImage: null,
    mobileImage: null,
    description:
      "Acest site personal — branding construit în jurul căldurii vizuale, animațiilor fluide și al interactivității. React, GSAP, carusel infinit și design editorial.",
    summary:
      "Portofoliu digital de autor conceput pentru a reflecta personalitatea, calitatea codului și experiența completă în dezvoltarea de produs.",
    story:
      "Creat pentru a transmite autenticitate, căldură și profesionalism fără limbaj artificial de AI. Conține carusel infinit personalizat de la zero, prezentare detaliată pe cazuri de studiu și arhitectură responsive fluidă.",
    challenge:
      "Găsirea echilibrului perfect între estetică caldă, eleganță minimalistă și performanță tehnică fără framework-uri de UI prefabricate.",
    solution:
      "CSS nativ cu variabile de design system, animații cinematice GSAP și randare modulară pe componente React.",
    deliverables: [
      {
        title: "Carusel Infinit Personalizat",
        desc: "Slider fluid dezvoltat cu gesturi de drag/swipe și sincronizare automată de 5 secunde.",
      },
      {
        title: "Pagini dedicate de Studiu de Caz",
        desc: "Fiecare proiect beneficiază de o poveste structurată și cadre din sistem.",
      },
      {
        title: "Sistem de Design Cald",
        desc: "Paletă inspirată din tonuri de cafea de specialitate, ambră și tipografie din fildeș.",
      },
    ],
    highlights: [
      { label: "Stack", val: "React 19" },
      { label: "Animații", val: "GSAP & CSS" },
      { label: "Design", val: "100% Personalizat" },
      { label: "Deploy", val: "Firebase / Cloud" },
    ],
    tech: ["React 19", "GSAP", "CSS Variables", "Firebase"],
    links: { live: "", github: "https://github.com/Serar13" },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export default projects;
