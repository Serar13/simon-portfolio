import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { site } from "../../data/site";
import usePageMeta from "../../hooks/usePageMeta";
import { absoluteUrl, graph, personJsonLd } from "../../data/seo";
import { useI18n } from "../../i18n";
import useScrollReveal from "../../hooks/useScrollReveal";
import "./Resume.css";

// The resume's content is translated: src/i18n/locales/<lang>.js → resume.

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
  const { t, lp, seo, site: siteText, resume } = useI18n();
  const { experience, education, skillGroups, certifications, volunteering } = resume;
  usePageMeta(t("nav.resume"), {
    description: seo.resume,
    jsonLd: graph(
      { "@type": "ProfilePage", "@id": `${absoluteUrl(lp("/resume"))}#page`, mainEntity: { "@id": personJsonLd["@id"] } },
      personJsonLd
    ),
  });
  useScrollReveal([]);

  return (
    <div className="resume-page">
      <div className="container">
        <header className="resume-header reveal">
          <p className="eyebrow eyebrow--accent">{t("resume.eyebrow")}</p>
          <h1>{site.name}</h1>
          <p className="resume-subtitle">
            {site.role} · {site.location}
          </p>

          <div className="resume-about">
            <p className="resume-about-label">{t("resume.about")}</p>
            <p className="resume-about-text">{siteText.aboutMe}</p>
          </div>
        </header>

        <Section eyebrow="01" title={t("resume.s1")}>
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

        <Section eyebrow="02" title={t("resume.s2")}>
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

        <Section eyebrow="03" title={t("resume.s3")}>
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

        <Section eyebrow="04" title={t("resume.s4")}>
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

        <Section eyebrow="05" title={t("resume.s5")}>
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
          <h2>{t("resume.ctaTitle")}</h2>
          <Link to={lp("/contact")} className="btn btn--primary">
            {t("resume.ctaBtn")} <FiArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Resume;
