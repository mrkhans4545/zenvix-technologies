# Release verification

Tested 22 December 2026 in the local execution environment, Node v24.24.0, npm 11.21.3, TypeScript 5.9.3, Vite 7.3.8 and headless Chromium via Playwright.

## Summary

- **PASS** Original and prior redesign ZIPs inspected and compared.
- **PASS** npm install and clean npm ci; full TypeScript and Vite production build.
- **PASS** Dev server running, 32 route/viewport combinations (8 routes × 4 viewports).
- **PASS** Browser checks for route headings, per-page metadata, local image loading and horizontal overflow.
- **PASS** Full-page rendered visual review at 1440, 768 and 390px.
- **PASS** Mobile navigation and dismissal, all main navigation and legal links, all 13 services and all three project demo CTAs.
- **PASS** Normal-motion hero entrance, scroll reveal, count-up and reduced-motion card visibility.
- **PASS** Contact validation, missing configuration, mocked SDK success and failure, loading, duplicate-submit prevention and payload.
- **PASS** Eight production preview routes and static metadata, production asset availability, no unexpected console/page/network errors in tested routes.
- **PASS** Netlify/Vercel configuration parsing, generated rewrite targets and SPA fallback, robots and eight sitemap URLs.
- **NOT TESTED LIVE** EmailJS delivery to an actual mailbox, cloud deployment, domain DNS and legal compliance review. User-owned EmailJS configuration and hosting access are required. No live email was sent in testing.
- Browser coverage: Chromium. This is not an exhaustive cross-browser or formal accessibility audit.

## Development browser test output

```text
PASS 1440x900 / (heading, meta, layout width, local images)
PASS 1440x900 /about (heading, meta, layout width, local images)
PASS 1440x900 /services (heading, meta, layout width, local images)
PASS 1440x900 /projects (heading, meta, layout width, local images)
PASS 1440x900 /process (heading, meta, layout width, local images)
PASS 1440x900 /contact (heading, meta, layout width, local images)
PASS 1440x900 /privacy (heading, meta, layout width, local images)
PASS 1440x900 /terms (heading, meta, layout width, local images)
PASS 1440px navigation, service preselection, demo prefill
PASS 768x1024 / (heading, meta, layout width, local images)
PASS 768x1024 /about (heading, meta, layout width, local images)
PASS 768x1024 /services (heading, meta, layout width, local images)
PASS 768x1024 /projects (heading, meta, layout width, local images)
PASS 768x1024 /process (heading, meta, layout width, local images)
PASS 768x1024 /contact (heading, meta, layout width, local images)
PASS 768x1024 /privacy (heading, meta, layout width, local images)
PASS 768x1024 /terms (heading, meta, layout width, local images)
PASS 768px navigation, service preselection, demo prefill
PASS 390x844 / (heading, meta, layout width, local images)
PASS 390x844 /about (heading, meta, layout width, local images)
PASS 390x844 /services (heading, meta, layout width, local images)
PASS 390x844 /projects (heading, meta, layout width, local images)
PASS 390x844 /process (heading, meta, layout width, local images)
PASS 390x844 /contact (heading, meta, layout width, local images)
PASS 390x844 /privacy (heading, meta, layout width, local images)
PASS 390x844 /terms (heading, meta, layout width, local images)
PASS 390px navigation, service preselection, demo prefill
PASS 320x640 / (heading, meta, layout width, local images)
PASS 320x640 /about (heading, meta, layout width, local images)
PASS 320x640 /services (heading, meta, layout width, local images)
PASS 320x640 /projects (heading, meta, layout width, local images)
PASS 320x640 /process (heading, meta, layout width, local images)
PASS 320x640 /contact (heading, meta, layout width, local images)
PASS 320x640 /privacy (heading, meta, layout width, local images)
PASS 320x640 /terms (heading, meta, layout width, local images)
PASS 320px navigation, service preselection, demo prefill
PASS normal-motion hero entrance, count-up, scroll reveal
PASS missing configuration, required fields, invalid phone and focus
PASS mocked EmailJS success, loading, duplicate prevention, payload, reset (no live email sent)
PASS mocked EmailJS failure and input preservation
PASS no unexpected JavaScript/console/network errors in route tests
```

## Production browser test output

```text
PASS static metadata and production browser route /
PASS static metadata and production browser route /about
PASS static metadata and production browser route /services
PASS static metadata and production browser route /projects
PASS static metadata and production browser route /process
PASS static metadata and production browser route /contact
PASS static metadata and production browser route /privacy
PASS static metadata and production browser route /terms
PASS production assets and console
PASS all main links, footer legal links, logo, 13 service CTAs/icons, 3 demo CTAs, mobile Escape
PASS Netlify/Vercel config syntax, 7 route destinations, SPA fallback, eight sitemap URLs and robots sitemap link
```
