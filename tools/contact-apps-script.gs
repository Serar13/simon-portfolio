// Google Apps Script — sends the portfolio's contact-form messages to Gmail.
// Lives in Rareș's Google account (script.google.com), deployed as a Web app:
//   Execute as: Me · Who has access: Anyone
// The web app URL goes into .env as VITE_CONTACT_ENDPOINT.
// Free: MailApp allows ~100 emails/day on a personal Google account.

const TO = "raresimon@gmail.com";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    // Honeypot field that real visitors never fill in: pretend it worked.
    if (data.website) return reply({ ok: true });

    const name = clean(data.name, 120);
    const email = clean(data.email, 254);
    const subject = clean(data.subject, 200);
    const message = clean(data.message, 5000);
    const language = clean(data.language, 5).toUpperCase() || "EN";
    const page = clean(data.page, 300);

    if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || message.length < 10) {
      return reply({ ok: false, error: "invalid" });
    }

    MailApp.sendEmail({
      to: TO,
      replyTo: email,
      name: "Portofoliu SIMON.",
      subject: "Portofoliu (" + language + "): " + (subject || "mesaj nou de la " + name),
      body:
        "De la: " + name + " <" + email + ">\n" +
        "Limba site-ului: " + language + "\n" +
        (page ? "Pagina: " + page + "\n" : "") +
        "\n" + message + "\n\n" +
        "— Răspunde direct cu Reply: ajunge la " + email,
    });

    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

// Run this once from the editor (▶ Run): Google asks for permission to send
// email from your account, then a test message lands in your inbox.
function testEmail() {
  MailApp.sendEmail(TO, "Portofoliu: test", "Merge! Formularul de pe site îți va trimite mesajele aici.");
}

function clean(value, max) {
  return String(value == null ? "" : value).trim().slice(0, max);
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
