// Contact-form email goes through a Google Apps Script web app in Rareș's
// own Google account (see tools/contact-apps-script.gs): free, no third
// party, and the mail arrives from his Gmail to his Gmail.
// The URL is public by design (it can only email him); it lives in .env.
const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

export const isContactMailConfigured = Boolean(endpoint);

export async function sendContactEmail({ name, email, subject, message, locale = "en" }) {
  if (!endpoint) throw new Error("Contact endpoint is not configured.");

  // text/plain keeps this a "simple" request (no CORS preflight), which is
  // what Apps Script web apps accept.
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      name,
      email,
      subject,
      message,
      language: locale,
      page: window.location.href,
    }),
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.ok) {
    throw new Error(result.error || "The contact endpoint could not send the message.");
  }
}
