import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore/lite";
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle } from "react-icons/fi";
import { db, isFirebaseConfigured } from "../../lib/firebase";
import { isContactMailConfigured, sendContactEmail } from "../../lib/contactMail";
import { site } from "../../data/site";
import SocialLinks from "../../components/SocialLinks";
import usePageMeta from "../../hooks/usePageMeta";
import { useI18n } from "../../i18n";
import "./Contact.css";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};
const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function Contact() {
  const { t, seo, locale } = useI18n();
  usePageMeta(t("nav.contact"), { description: seo.contact });
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [error, setError] = useState("");

  const update = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!form.name.trim()) return t("contact.errName");
    if (!emailRe.test(form.email.trim())) return t("contact.errEmail");
    if (form.subject.trim().length > 200)
      return t("contact.errSubject");
    if (form.message.trim().length < 10)
      return t("contact.errMessage");
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const problem = validate();
    if (problem) {
      setError(problem);
      setStatus("error");
      return;
    }
    setError("");
    setStatus("sending");

    // A field that real visitors never see or fill in. This filters basic bots
    // before any Firestore write is attempted.
    if (form.website.trim()) {
      setStatus("success");
      return;
    }

    const message = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    // Email goes to Rareș's Gmail via his Google Apps Script. Firestore remains
    // an optional archive, so a database failure never blocks the email.
    if (isContactMailConfigured) {
      try {
        await sendContactEmail({ ...message, locale });

        if (isFirebaseConfigured && db) {
          try {
            await addDoc(collection(db, "messages"), {
              ...message,
              source: "portfolio",
              userAgent: navigator.userAgent,
              createdAt: serverTimestamp(),
            });
          } catch (archiveError) {
            // eslint-disable-next-line no-console
            console.warn("[contact] message emailed but not archived:", archiveError);
          }
        }

        setForm(initialForm);
        setStatus("success");
        return;
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error("[contact] email delivery failed:", err);
        setError(t("contact.errSend"));
        setStatus("error");
        return;
      }
    }

    // Fallback until a mail service is configured: open the visitor's client.
    if (!isFirebaseConfigured || !db) {
      const subject = encodeURIComponent(form.subject || t("contact.defaultSubject"));
      const body = encodeURIComponent(
        `${form.message}\n\n— ${form.name} (${form.email})`
      );
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      return;
    }

    try {
      await addDoc(collection(db, "messages"), {
        ...message,
        source: "portfolio",
        userAgent: navigator.userAgent,
        createdAt: serverTimestamp(),
      });
      setForm(initialForm);
      setStatus("success");
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("[contact] send failed:", err);
      setError(t("contact.errSend"));
      setStatus("error");
    }
  };

  return (
    <div className="contact-page">
      <div className="container contact-grid">
        {/* ---- Left: info ---- */}
        <div className="contact-info-col">
          <p className="eyebrow eyebrow--accent">{t("contact.eyebrow")}</p>
          <h1>{t("contact.title")}</h1>
          <p className="contact-lead">
            {t("contact.lead")}
          </p>

          <ul className="contact-details">
            <li>
              <span className="contact-details-icon">
                <FiMail />
              </span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <span className="contact-details-icon">
                <FiPhone />
              </span>
              <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
            </li>
            <li>
              <span className="contact-details-icon">
                <FiMapPin />
              </span>
              <span>{site.location}</span>
            </li>
          </ul>

          <div className="contact-socials">
            <SocialLinks />
          </div>
        </div>

        {/* ---- Right: form ---- */}
        <div className="contact-form-col">
          {status === "success" ? (
            <div className="contact-success">
              <FiCheckCircle className="contact-success-icon" />
              <h2>{t("contact.sent")}</h2>
              <p>
                {t("contact.sentText")}
              </p>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setStatus("idle")}
              >
                {t("contact.another")}
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <label className="form-field">
                  <span>{t("contact.name")}</span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={update}
                    placeholder={t("contact.namePh")}
                    autoComplete="name"
                    maxLength={119}
                    required
                  />
                </label>
                <label className="form-field">
                  <span>{t("contact.email")}</span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={update}
                    placeholder="you@email.com"
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </label>
              </div>

              <label className="form-field">
                <span>{t("contact.subject")}</span>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={update}
                  placeholder={t("contact.subjectPh")}
                  maxLength={200}
                />
              </label>

              <label className="form-field">
                <span>{t("contact.message")}</span>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={update}
                  placeholder={t("contact.messagePh")}
                  maxLength={4999}
                  required
                />
              </label>

              <label className="form-honeypot" aria-hidden="true">
                Website
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={update}
                  autoComplete="off"
                  tabIndex={-1}
                />
              </label>

              {status === "error" && error && (
                <p className="contact-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="btn btn--primary contact-submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? t("contact.sending") : t("contact.send")}
                {status !== "sending" && <FiSend />}
              </button>

            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Contact;
