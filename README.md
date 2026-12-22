# SIMON. — Rareș Simon's portfolio

**Live:** https://rares-simon-portfolio-2026.web.app

A cinematic personal brand & portfolio built with **React 19** and **GSAP**,
deployed on **Firebase Hosting** with a contact form that can email
you directly and optionally archive messages in **Firestore**.

## ✨ Features

- Cinematic intro animation (with skip + auto-enter, plays once per session)
- **Light / dark theme toggle** — remembers your choice, follows system preference, no flash on load
- Responsive on mobile, tablet and desktop, with a mobile menu
- Projects showcase, dark-themed résumé, and a working contact form
- Contact emails delivered directly to Gmail through EmailJS (free tier), with
  an optional Firestore archive and an email-client fallback
- Design system in `src/theme.css`, content in `src/data/`

## 🧑‍💻 Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm test           # unit tests
```

## 🟠 Brand — SIMON.

The brand is the **SIMON.** wordmark: the name in Poppins ExtraBold followed by
an amber dot. It is a personal brand — Rareș Simon always appears next to it.

- `src/components/Wordmark.jsx` — the wordmark used in the navbar and footer
- `brand/icon.html` — the **S.** app icon / favicon
- `brand/og.html` — the 1200×630 card shown when the link is shared

After editing `brand/*.html`, regenerate the PNGs in `public/` with
`bash brand/render.sh` (needs Google Chrome).

## ✏️ Editing content

Everything you'll want to change lives in two files — no component edits needed:

- `src/data/site.js` — name, role, email, phone, location, social links
- `src/data/projects.js` — your projects (set `featured: true` to also show one on the home page)

Your résumé content is in `src/features/resume/Resume.jsx`.

## ✉️ Receive contact messages in Gmail — free

The contact form is ready to send messages directly to
`raresimon@gmail.com` through [EmailJS](https://www.emailjs.com/). Its free
plan is enough for a portfolio and does not require running a server or Firebase
Functions.

1. Create a free EmailJS account, then add **Gmail** as the email service and
   sign in with `raresimon@gmail.com`.
2. Create an email template with these variables in the recipient, reply-to,
   subject and message fields:

   ```text
   To: {{to_email}}
   Reply-To: {{reply_to}}
   Subject: {{subject}}

   Mesaj de la {{from_name}} ({{reply_to}}):
   {{message}}
   ```

3. Copy the service ID, template ID and public key into `.env`:

   ```env
   VITE_EMAILJS_SERVICE_ID=service_...
   VITE_EMAILJS_TEMPLATE_ID=template_...
   VITE_EMAILJS_PUBLIC_KEY=...
   ```

4. Restart `npm run dev` and send a test message. The free plan has a limit of
   200 requests per month, which is more than enough for this portfolio.

Only EmailJS's **public key** is used in the browser. Do not add the EmailJS
private key to `.env` or the site. If the EmailJS settings are absent, the form
continues to use the existing Firestore or email-app fallback.

## 🔥 Firebase setup (archive + hosting)

### 1. Create the project & database

1. Go to the [Firebase Console](https://console.firebase.google.com/) → **Add project**.
2. **Build → Firestore Database → Create database** (start in *production* mode).
3. **Project settings → Your apps → Web app (`</>`)** → register the app and copy the config values.

### 2. Add your keys

Copy `.env.example` to `.env` and paste the values from the Firebase config:

```bash
cp .env.example .env
```

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

> Until `.env` is filled in, the contact form gracefully falls back to opening
> the visitor's email client. These keys are safe to expose in a web app —
> security is enforced by `firestore.rules`.

### 3. Deploy

```bash
npm install -g firebase-tools     # once
firebase login                    # once

# associate this checkout with your Firebase project (once per checkout), then:
firebase use --add
npm run build
firebase deploy                   # deploys hosting + Firestore rules
```

Your site goes live at `https://<project-id>.web.app`.

### 4. Read the messages

Contact submissions land in the **`messages`** collection in Firestore
(Console → Firestore Database). They are write-only from the site — nobody can
read them from the browser, only you in the console.

### 5. Protect the public form before launch

The Firestore rules validate every field and the form includes a basic
honeypot, but neither is a replacement for abuse protection. Before publishing
the configured form, enable **Firebase App Check** for the web app and enforce
it for Cloud Firestore in Firebase Console. This prevents unauthorised scripts
from using the public Firebase configuration to submit spam directly.

## 🗂 Project structure

```
src/
  components/   Navbar, Footer, SocialLinks
  data/         site.js, projects.js  ← edit these
  features/     home, projects, resume, contact
  hooks/        usePageMeta, useScrollReveal
  layouts/      Layout (nav + footer + scroll-to-top)
  lib/          firebase.js
  theme.css     design system (colours, spacing, buttons)
```
