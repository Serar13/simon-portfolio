import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore/lite";
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle } from "react-icons/fi";
import { db, isFirebaseConfigured } from "../../lib/firebase";
import { isEmailJsConfigured, sendContactEmail } from "../../lib/emailjs";
import { site } from "../../data/site";
import SocialLinks from "../../components/SocialLinks";
import usePageMeta from "../../hooks/usePageMeta";
import { descriptions } from "../../data/seo";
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
  usePageMeta("Contact", { description: descriptions.contact });
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [error, setError] = useState("");

  const update = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!form.name.trim()) return "Please enter your name.";
    if (!emailRe.test(form.email.trim())) return "Please enter a valid email address.";
    if (form.subject.trim().length > 200)
      return "The subject must be 200 characters or fewer.";
    if (form.message.trim().length < 10)
      return "Your message should be at least 10 characters.";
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

    // EmailJS sends a notification directly to Rareș's Gmail inbox. Firestore
    // remains an optional archive, so a database failure never blocks email.
    if (isEmailJsConfigured) {
      try {
        await sendContactEmail(message);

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
        setError("Nu am putut trimite mesajul. Te rog scrie-mi direct pe email.");
        setStatus("error");
        return;
      }
    }

    // Fallback until a mail service is configured: open the visitor's client.
    if (!isFirebaseConfigured || !db) {
      const subject = encodeURIComponent(form.subject || "Project inquiry");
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
      setError("Something went wrong. Please email me directly.");
      setStatus("error");
    }
  };

  return (
    <div className="contact-page">
      <div className="container contact-grid">
        {/* ---- Left: info ---- */}
        <div className="contact-info-col">
          <p className="eyebrow eyebrow--accent">Get in touch</p>
          <h1>Let's build something together.</h1>
          <p className="contact-lead">
            Have a project, an idea, or just want to say hi? Drop me a message —
            I usually reply within a day.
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
              <h2>Message sent!</h2>
              <p>
                Thanks for reaching out — I'll get back to you soon. In the
                meantime, feel free to connect on LinkedIn.
              </p>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setStatus("idle")}
              >
                Send another
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <label className="form-field">
                  <span>Name</span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Your name"
                    autoComplete="name"
                    maxLength={119}
                    required
                  />
                </label>
                <label className="form-field">
                  <span>Email</span>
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
                <span>Subject</span>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={update}
                  placeholder="What's it about?"
                  maxLength={200}
                />
              </label>

              <label className="form-field">
                <span>Message</span>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={update}
                  placeholder="Tell me about your project or idea…"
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
                {status === "sending" ? "Sending…" : "Send message"}
                {status !== "sending" && <FiSend />}
              </button>

              {!isEmailJsConfigured && !isFirebaseConfigured && (
                <p className="contact-hint">
                  Mesajele se pot trimite direct după ce adaugi configurarea
                  EmailJS în <code>.env</code>. Până atunci, se deschide
                  aplicația de email a vizitatorului.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Contact;
