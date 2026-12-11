# Angadi Website

React + Vite website for Angadi billing software. Every page is pre-rendered to HTML at build time (vite-react-ssg) so Google can read it, and the site is mobile responsive.

## Run on your computer

1. Install Node.js 20 or newer from https://nodejs.org
2. Open a terminal in this folder (`E:\Angadi\Angadi-Website`)
3. Install packages: `npm install`
4. Start the dev server: `npm run dev`, then open http://localhost:5173
5. Make the production build: `npm run build` (output goes to the `dist` folder, upload that folder to your hosting)

## Folder structure

```
public/            favicon, robots.txt, sitemap.xml
src/
  data/site.js     phone number, menu links, website domain
  components/      Header, Footer, Logo, WhatsApp/Call button, SEO tags
  components/home/ Home page sections (Hero, Business types, Features, Reviews, Free trial)
  pages/           One file per page
  styles/global.css  All styles
```

## Before going live

### WhatsApp welcome message

The floating WhatsApp button sends the `angadiwelcome` template through the server-side `/api/send-whatsapp` function. The handler uses the Vercel Node.js function format; deploy the repository root (not only `dist`) so the `api` directory is included.

Set these server environment variables in the hosting dashboard:

- `WHATSAPP_ACCESS_TOKEN` — a newly generated Meta WhatsApp Cloud API token. Never use a token in frontend code or commit it to Git.
- `WHATSAPP_PHONE_NUMBER_ID` — the WhatsApp Cloud API phone-number ID.
- `WHATSAPP_TEMPLATE_NAME` — optional; defaults to `angadiwelcome`.
- `WHATSAPP_API_VERSION` — optional; defaults to `v25.0`.

Copy `.env.example` only as a reference. Because the current site is otherwise static, a host without serverless functions must proxy `/api/send-whatsapp` to an equivalent private backend.

The floating form calls `POST /api/send-whatsapp` with `{ "mobile": "9080738372" }`. The server validates the number, prepends India's `91` country code, and sends the `angadiwelcome` template through Meta. A successful request returns `{ "sent": true }`; invalid input and upstream failures return a JSON `error` message. During `npm run dev`, Vite serves this endpoint through the same handler and reads the private settings from a local, ignored `.env` file.

- The pricing page includes a local-development-only payment preview (`npm run dev`). The success screen is a visual demo: it does not charge money, issue licences or send email. Production builds validate the form and show a contact message instead. Connect a payment backend with server-verified payments, server-owned plan amounts and licence-email delivery before enabling live checkout. Never show success solely from form submission or a URL parameter.

- Change `SITE_URL` in `src/data/site.js` and the domain in `public/robots.txt` and `public/sitemap.xml` to your real domain.
- Replace the sample numbers (10,000+ customers etc.) and reviews in `src/components/home/` with real ones.

### Installer and download analytics

`public/downloads/Angadi.exe` is the supplied Windows installer. Download buttons fetch and validate the file, hand it to the browser to save, then open `/thank-you`. The page does not claim the user has finished saving or installing it. Failed requests remain on the current page with a retry message.

The existing Google Tag Manager container (`GTM-KNLFZ8LB`) receives these dataLayer custom events:

- `angadi_download_click`: download requested (`file_name`, `page_path`).
- `angadi_download_started`: file handed to the browser (`file_name`, `file_extension`).
- `angadi_download_error`: download failed (`file_name`).
- `angadi_thank_you_view`: Thank You page visited (`page_path`, `download_started`).

To receive these in GA4, configure Custom Event triggers for these names in the existing GTM container, connect them to GA4 Event tags using the Angadi Google tag, and publish the container. Map the listed parameters with Data Layer Variables. Verify with GTM Preview and GA4 DebugView. These code changes do not publish or verify that external container configuration. Use `angadi_download_started` for the download conversion, not every direct Thank You page visit.
