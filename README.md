# Zenvix Technologies

**Innovating Technology. Empowering Businesses.**

A responsive, frontend-only IT agency website. This release continues the supplied React + Vite + TypeScript project and preserves the eight page routes, 13 services and exactly the three supplied projects.

## Quick start

Requirements: Node.js 22.12+ (Node 22 LTS recommended), npm.

```bash
npm ci
npm run dev
```

Vite prints the local URL (normally http://localhost:5173). For a production build:

```bash
npm run build
npm run preview
```

The build runs the TypeScript compiler, Vite, and a static metadata generator. The `dist/` directory is the deployable site. It contains individual route HTML files for SEO/social sharing and the bundled SPA assets. The source archive includes the dependency lockfile; neither installed dependencies nor private environment files are included.

## Features

- Home, About, Services, Projects, Process, Contact, Privacy and Terms.
- 13 services with practical benefits, service enquiry links and preselected contact options.
- Multi-Tenant Solar CRM, School ERP System and AI Chatbot. Project-specific demo requests open the contact form with a prefilled enquiry.
- Local, optimized WebP photography, original SVG interface mockups, local variable fonts, custom logo/favicon and social sharing image.
- Framer Motion page entrances, scroll reveals, hover transitions and real capability count-up statistics; reduced-motion support, keyboard focus states and mobile menu.
- Validated contact form with in-flight duplicate protection, loading, success, error and unconfigured states, using the official EmailJS browser SDK.
- Unique page title, description, canonical and Open Graph metadata; static route HTML generation, sitemap and robots.txt.
- No backend, database, authentication, fabricated testimonials, client names or external project links.

## Configure EmailJS

1. Create your EmailJS email service and template. Set the recipient to your actual support inbox and the reply-to field to `{{from_email}}`.
2. Copy `.env.example` to `.env.local` and enter the three public browser configuration values.
3. Restart the development server or rebuild for deployment.

```dotenv
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Map these template variables in the EmailJS dashboard:

| Variable | Meaning |
|---|---|
| `from_name` | Visitor's full name |
| `from_email` | Visitor's email |
| `phone` | Phone number or Not provided |
| `service` | Selected service or Product demo |
| `message` | Project description |

The browser public key is intended to be visible in the client bundle. Never use a private API key or email account password as a Vite environment variable. Configure the permitted origins and appropriate anti-abuse controls in the EmailJS account. Real delivery must be verified using your own service, template, public key and destination mailbox. Missing or example configuration is detected before sending; visitors receive alternative contact details rather than a false success notice.

## Deployment

### Netlify

1. Import the source project into Netlify, or use its Git integration.
2. Build command: `npm run build`; publish directory: `dist`.
3. Set the three `VITE_EMAILJS_*` values in environment variables; deploy again.
4. Use the included `netlify.toml` and `public/_redirects` rules for route-specific HTML and SPA fallback.
5. If uploading manually instead, build locally with your configuration and upload the resulting `dist` directory.

### Vercel

1. Import the source repository and select Vite.
2. Install command: `npm ci`; build command: `npm run build`; output: `dist`.
3. Select Node 22.x and set the three environment variables in project settings.
4. Deploy. Included `vercel.json` defines route rewrites and SPA fallback.

Hosting configuration is included and static preview was checked locally; actual cloud deployment needs your own account and domain settings.

## Company details and imagery

- Website: https://zenvixtechnologies.in
- Email: support@zenvixtechnologies.com
- Phone: +91 70217 04395
- Address: Sultanpur, Uttar Pradesh – 227808, India

The supplied brief contained inconsistent displayed and linked email addresses. This release uses the displayed support address consistently; confirm that mailbox before publishing. Generated photographs are illustrative stock-style imagery, not photos of named Zenvix employees. The portfolio dashboard graphics are illustrative mockups, with example interface values rather than verified live results. The privacy and terms content should be reviewed by the business before publishing and adjusted to actual data handling practices.

## Source structure

```text
src/
  assets/       Local optimized photographic visuals
  components/   Layout, headings, CTA, logo and animated statistics
  data/         Services, projects, process and route metadata
  hooks/        Page metadata and scroll behavior
  pages/        All eight routes
  sections/     Reusable home page metrics section
  styles/       Responsive design and reduced-motion styling
  utils/        Contact validation and configuration checks
public/         SVG mockups, favicon, social image, sitemap and robots
scripts/        Build-time static route metadata
tests/          Optional automated browser smoke tests
```

## Verification and browser tests

See `TEST-RESULTS.md` for the recorded checks and remaining limits.

To reproduce the optional Python browser smoke tests locally, install the test-only requirements and browser:

```bash
python -m pip install -r tests/requirements.txt
python -m playwright install chromium
```

Run the normal dev server on port 5173 without EmailJS configuration. Start a second dev server on port 5174 with dummy public EmailJS values (`service_mock`, `template_mock`, `public_mock`) for the browser-intercepted test; use shell environment variables or a temporary local configuration. The test intercepts EmailJS network calls, so no real email is sent. With both servers running:

```bash
python tests/browser_smoke.py
```

For production route checks, run `npm run build` and `npm run preview -- --port 4173`, then run `python tests/production_smoke.py` from the project root. If using an existing Chromium executable instead of the Playwright-managed browser, set `CHROMIUM_PATH` to its absolute path. Set `QA_SCREENSHOTS=1` to save optional full-page screenshots in the test directory.

With the production preview running, `python tests/navigation_smoke.py` checks all primary navigation and legal links, all 13 service enquiry buttons, all three demo buttons and mobile menu dismissal.

## SMS consent capture (contact form)

The contact form keeps its existing EmailJS enquiry delivery and now includes an optional, unchecked SMS consent checkbox. If the visitor opts in, the EmailJS template receives these additional parameters:

- `sms_consent` — `Yes` or `No`
- `sms_phone` — the submitted phone number when consent is `Yes`
- `sms_consent_timestamp` — ISO 8601 timestamp captured at submission
- `sms_consent_source` — website origin and contact page path

Add these variables to the EmailJS email template so the consent evidence is included in the enquiry email and retained in the receiving mailbox. The form does not send SMS messages itself.

### Provider integration still required for SMS and STOP/HELP

Actual outbound SMS delivery and inbound `STOP` / `HELP` handling require an SMS provider account and a server-side webhook endpoint. This static Vite frontend intentionally does not pretend to process opt-out keywords or send SMS without a configured provider. After selecting the provider (for example, Telnyx or Twilio), configure its inbound-message webhook to maintain a suppression list for `STOP` and send the approved help response for `HELP`; never send further messages to opted-out numbers.
