import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { site } from "../../data/site";
import usePageMeta from "../../hooks/usePageMeta";
import { absoluteUrl, descriptions, graph, personJsonLd } from "../../data/seo";
import useScrollReveal from "../../hooks/useScrollReveal";
import "./Resume.css";

const experience = [
  {
    date: "Oct 2025 – Present",
    title: "Founder & Coordinator – The Culture Node (Digital Hub)",
    org: "Teatrul Scena Târgu Mureș (with UMFST & UMFST High School), Romania",
    points: [
      "Founded and coordinate The Culture Node, a creative hub where culture meets technology.",
      "Organized interdisciplinary events and conferences on digital art, AI, and cybersecurity.",
      "Built partnerships between educational and cultural institutions (UMFST, Teatrul Scena, UMFST High School).",
      "Curated talks (Node Talks) and interactive exhibitions exploring the relationship between creativity and technology.",
    ],
  },
  {
    date: "Dec 2024 – Present",
    title: "Software Engineer | Product & Project Coordination",
    org: "Solid Development RO, Târgu Mureș, Romania",
    points: [
      "Develop and maintain mobile applications using Flutter, React Native, and React for cross-platform and web solutions.",
      "Backend integration via Supabase and Firebase; backend development in .NET focusing on API design, data processing, and system integration.",
      "Act as Project Manager: task estimation, sprint planning, ticket tracking, client communication, and feature prioritization.",
      "Collaborate with UI/UX designers and cross-functional teams to ensure high-quality delivery and optimal performance.",
    ],
  },
  {
    date: "May 2024 – Present",
    title: "Mobile Software Engineer | Agile Delivery & Client Coordination",
    org: "Independent Software Consultant, Târgu Mureș, Romania",
    points: [
      "Develop and deliver cross-platform mobile apps for client and personal projects, managing the full software delivery lifecycle.",
      "Extensive work with Firebase and Supabase (PostgreSQL, Auth, Edge Functions, Realtime) for fast, secure, scalable apps.",
      "Modular architectures (MVVM, Clean Architecture), REST APIs, WebSockets, and OAuth integrations.",
      "Automated CI/CD builds with Codemagic / GitHub Actions; manage App Store & Google Play submissions and TestFlight distributions.",
    ],
  },
  {
    date: "Mar 2022 – May 2024",
    title: "Mobile Application Developer",
    org: "Reea.SRL, Târgu Mureș, Romania",
    points: [
      "Developed mobile applications using Swift for iOS and Dart (Flutter) for cross-platform projects.",
      "Full mobile lifecycle management: requirements, architecture setup, testing (XCTest), and post-launch maintenance.",
      "Integrated push notifications, deep linking, in-app purchases, Firebase services, and custom REST APIs.",
      "Ensured App Store compliance, prepared production builds, managed TestFlight, and participated in Agile/Scrum ceremonies.",
    ],
  },
];

const education = [
  {
    date: "10/06/2025 – Present",
    title: "Master's Degree in Artificial Intelligence",
    org: "“George Emil Palade” University of Medicine, Pharmacy, Science and Technology (UMFST), Târgu Mureș",
    link: "https://www.umfst.ro",
  },
  {
    date: "15/09/2020 – 16/07/2024",
    title: "Bachelor's Degree — Computer Science",
    org: "“George Emil Palade” University of Medicine, Pharmacy, Science and Technology (UMFST), Târgu Mureș",
    link: "https://umfst.ro/en/",
  },
  {
    date: "14/09/2016 – 14/06/2020",
    title: "High School — Mathematics & Computer Science Intensive",
    org: "National College “Alexandru Papiu Ilarian”, Târgu Mureș",
    link: "http://www.papiu.ro/",
  },
  {
    date: "08/2018 – 06/06/2019",
    title: "Certificate of Course Completion — Cisco Networking Academy",
    org: "Cisco Networking Academy",
    link: "",
  },
];

const skillGroups = [
  {
    label: "Mobile Development",
    items: ["Flutter", "Dart", "Swift", "SwiftUI", "React Native", "iOS", "Android"],
  },
  {
    label: "Web & Backend",
    items: ["React", "JavaScript", ".NET", "C#", "PHP / Laravel", "HTML5 / CSS3"],
  },
  {
    label: "Cloud & Databases",
    items: ["Firebase", "Supabase", "PostgreSQL", "MySQL", "REST APIs", "WebSockets"],
  },
  {
    label: "DevOps & Project Delivery",
    items: ["Git / GitFlow", "Codemagic", "GitHub Actions", "Jira", "Trello", "Agile / Scrum", "TestFlight", "App Store Connect"],
  },
  {
    label: "Languages Spoken",
    items: ["Română (Native)", "English (B2 - Independent)", "Norwegian (A1)"],
  },
];

const certifications = [
  {
    date: "25/10/2024 – 02/11/2024",
    title: "Youthpass Certificate – Young Voices - Healthy Choices - Zero Waste",
    org: "Erasmus+ Youth Exchange · Sibenik, Croatia",
    points: [
      "Team leader of the Romanian group: leadership, coordinating team activities, workshops on waste reduction and sustainability.",
      "Project management, intercultural collaboration, and team leadership across multinational delegations.",
    ],
  },
  {
    date: "18/03/2024 – 24/03/2024",
    title: "Youthpass Certificate – All Aboard - Nobody Left Out",
    org: "Erasmus+ Youth Exchange · Setúbal, Portugal",
    points: [
      "Fostered intercultural communication, community building, adaptability, and inclusivity across diverse cultural backgrounds.",
    ],
  },
];

const volunteering = [
  {
    date: "09/11/2020 – Present",
    title: "Volunteer & Educational Mentor",
    org: "“ProVision Romania” Association, Târgu Mureș",
    points: [
      "Participation in support and personal development programs for disadvantaged children in middle school.",
    ],
  },
  {
    date: "26/09/2018 – Present",
    title: "Volunteer & Event Coordinator",
    org: "“Teatru-Scena” Association, Târgu Mureș",
    points: [
      "Stage lighting and sound operation, coordinating communication with artists, and ensuring smooth event operations.",
    ],
  },
  {
    date: "2017 – 2018",
    title: "Festival Organization & Operational Support",
    org: "Awake Festival (FACEM) & Maris-Fest (Legio-Maris)",
    points: [
      "Development of entrepreneurial and team coordinator skills; logistics support in festival organization.",
    ],
  },
];

function Section({ eyebrow, title, children }) {
  return (
    <div className="resume-section reveal">
      <div className="resume-section-left">
        <p className="eyebrow eyebrow--accent">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <div className="resume-section-right">{children}</div>
    </div>
  );
}

function Resume() {
  usePageMeta("Resume", {
    description: descriptions.resume,
    jsonLd: graph(
      { "@type": "ProfilePage", "@id": `${absoluteUrl("/resume")}#page`, mainEntity: { "@id": personJsonLd["@id"] } },
      personJsonLd
    ),
  });
  useScrollReveal([]);

  return (
    <div className="resume-page">
      <div className="container">
        <header className="resume-header reveal">
          <p className="eyebrow eyebrow--accent">Curriculum Vitae</p>
          <h1>{site.name}</h1>
          <p className="resume-subtitle">
            {site.role} · {site.location}
          </p>

          <div className="resume-about">
            <p className="resume-about-label">About Me</p>
            <p className="resume-about-text">{site.aboutMe}</p>
          </div>
        </header>

        <Section eyebrow="01" title="Work Experience">
          {experience.map((item) => (
            <article className="resume-item" key={item.title}>
              <div className="resume-date">{item.date}</div>
              <div className="resume-details">
                <h3>{item.title}</h3>
                <p className="resume-org">{item.org}</p>
                <ul className="resume-points">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </Section>

        <Section eyebrow="02" title="Education & Training">
          {education.map((item) => (
            <article className="resume-item" key={item.title}>
              <div className="resume-date">{item.date}</div>
              <div className="resume-details">
                <h3>{item.title}</h3>
                <p className="resume-org">{item.org}</p>
                {item.link && (
                  <a href={item.link} target="_blank" rel="noreferrer" className="resume-link">
                    {item.link.replace(/^https?:\/\//, "")}
                  </a>
                )}
              </div>
            </article>
          ))}
        </Section>

        <Section eyebrow="03" title="Skills & Competencies">
          <div className="resume-skills">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.label}>
                <h4>{group.label}</h4>
                <ul>
                  {group.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="04" title="Erasmus+ & Leadership">
          {certifications.map((item) => (
            <article className="resume-item" key={item.title}>
              <div className="resume-date">{item.date}</div>
              <div className="resume-details">
                <h3>{item.title}</h3>
                <p className="resume-org">{item.org}</p>
                <ul className="resume-points">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </Section>

        <Section eyebrow="05" title="Volunteering & Community">
          {volunteering.map((item) => (
            <article className="resume-item" key={item.title}>
              <div className="resume-date">{item.date}</div>
              <div className="resume-details">
                <h3>{item.title}</h3>
                <p className="resume-org">{item.org}</p>
                <ul className="resume-points">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </Section>

        <div className="resume-cta reveal">
          <h2>Looking for a technical partner or engineer?</h2>
          <Link to="/contact" className="btn btn--primary">
            Start a Conversation <FiArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Resume;
