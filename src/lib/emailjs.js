// EmailJS is optional. Its public configuration is intentionally exposed to
// the browser; the EmailJS dashboard owns the connected mail account and the
// allowed domains. Keep the private key out of this application.
const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export const isEmailJsConfigured = Object.values(emailJsConfig).every(Boolean);

export async function sendContactEmail({ name, email, subject, message, locale = "en" }) {
  if (!isEmailJsConfigured) {
    throw new Error("EmailJS is not configured.");
  }

  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: emailJsConfig.serviceId,
      template_id: emailJsConfig.templateId,
      user_id: emailJsConfig.publicKey,
      template_params: {
        from_name: name,
        reply_to: email,
        subject: subject || `Mesaj nou de pe portofoliu (${locale.toUpperCase()})`,
        message,
        language: locale.toUpperCase(),
        to_email: "raresimon@gmail.com",
      },
    }),
  });

  if (!response.ok) {
    throw new Error("EmailJS could not send the message.");
  }
}
