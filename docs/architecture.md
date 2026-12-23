# Architecture

Last updated: 2026-12-23.

## Current [CURRENT]

- Single-page React 18.3 + TypeScript + Vite 6.3.5 app, Tailwind 4 plus a custom CSS layer.
- Hosting: GitHub Pages (`pnpm deploy`, `gh-pages` branch), `base: '/Fantasyboxlandingpage/'`.
- On `main`, not yet published: `react-router` with `/`, `/productos`, `/como-funciona` and a not-found page; `404.html` is a copy of `index.html` for deep links. The published site is still single-page.
- No backend of our own, no database.
- i18n: `i18next`, `es` and `en`, fallback `en`, choice stored in `localStorage`.
- Forms: `react-hook-form`; submit with `fetch` `no-cors` to Google Apps Script (`google-apps-script/Code.gs`).
- Analytics: GA4 loaded only after consent (`analytics.md`).

```
Browser -> static site
        -> POST -> Apps Script -> Google Sheet + notification email
        -> (consent) GA4
```

```
src/
  app/App.tsx           page composition
  app/components/       Header, AnalyticsConsent, landing/*
  app/data/             landing-data.ts, shipping-data.ts
  app/config/promo.ts   time-limited promo
  i18n/                 config, types, locales/{es,en}
  lib/analytics.ts
  styles/  imports/     CSS and images
  dev/                  IDE previews - do not modify
```

## Target, phase 0 [TARGET]

- AWS Amplify as **hosting only**. Same app, same Apps Script integration.
- Domain `fantasybookbox.com` (registered and DNS in Cloudflare), HTTPS issued by Amplify.
- Real URLs with `react-router` (already a dependency, not imported yet).

### Migration checklist

1. Change `base` to `/`.
2. Add a SPA rewrite so deep links return `index.html`. Verify the exact setting in current Amplify docs.
3. Set `VITE_GA4_MEASUREMENT_ID` in Amplify.
4. Send one `page_view` per route (today `trackPageView` fires once per document). Update `analytics.md`.
5. Replace in-page scroll calls (`getElementById(...)`) with navigation where the target becomes a page.
6. Keep the GitHub Pages site working until the domain is verified, then redirect the old URL.
7. Expect language and consent choices to reset: `localStorage` is per origin.
8. Remove `predeploy`/`deploy` scripts and `gh-pages` once Amplify deploys from `main`.

## Decisions

| # | Decision | State |
| --- | --- | --- |
| 1 | Hosting on AWS Amplify | [TARGET] |
| 2 | Path routes instead of hash routes | [TARGET] |
| 3 | Prerender public pages for search and link previews | [OPEN], recommended |
| 4 | Keep Google Apps Script + Sheets; no own backend for now | [TARGET] |
| 6 | New AWS Amplify (no custom headers for Vite SPAs) vs Amplify Hosting | [OPEN] |
| 5 | Upgrade to React 19 / Vite 8 (from spec 002) | [OPEN]; do not mix with the hosting migration |

Note on 6: per https://docs.aws.amazon.com/amplify/latest/userguide/migrate-app.html (stored copy of 2026-12-20), the new Amplify uses `amplify.jsonc` with `spa_fallback`, and custom headers need Amplify Hosting.

## Constraints

- pnpm only. No new dependency without approval.
- Keep the Apps Script payload contract (`database.md`).
- Many UI dependencies in `package.json` are not imported by `src/`. Audit and remove them in a separate change.
