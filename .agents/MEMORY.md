# FantasyBox Project Memory

Keep this file short and limited to durable project state. Do not store credentials, personal data, temporary task notes, or full command logs.

## Current State
- The project is a React 18 and TypeScript site built with Vite, with client-side routes (`/`, `/productos`, `/como-funciona`). Merge to `main` without deploying until stable (2026-12-23).
- The landing page contains bilingual product presentation, product detail dialogs, and a request form.
- Product definitions live in `../src/app/data/landing-data.ts`; interface copy lives in the English and Spanish locale trees.
- The custom visual language is defined in `../src/styles/fantasybox.css` and exposed through `fb-*` classes and `--fb-*` tokens.
- FB-003 is implemented under `../specs/001-privacy-aware-ga4/`: GA4 is optional, consent-gated, and configured through `VITE_GA4_MEASUREMENT_ID` rather than a hardcoded production value.
- The landing page now includes a bilingual privacy-and-analytics footer. The initial analytics banner disappears after either acceptance or rejection and leaves no floating preferences control.

## Durable Decisions
- Use pnpm exclusively and do not add dependencies without explicit approval.
- Keep state local to components unless the existing architecture establishes a shared context.
- Preserve exact key parity between English and Spanish locales and update `../src/i18n/types.ts` with every schema change.
- Store imported media under `../src/imports`; use responsive image sources when suitable variants exist.
- Use proportional SDD: full specs for substantial or risky work, lightweight planning for small changes.
- Keep portable project skills under `skills`; do not duplicate them in tool-specific directories.
- Analytics uses the direct Google tag without a new dependency. It must not load before consent and may emit only the documented `page_view`, `product_request_opened`, `quote_request_submitted`, and `language_changed` events with non-personal parameters.
- The direct `gtag` wrapper must push its `arguments` object into `dataLayer`, matching Google's installer; pushing a rest-parameter array can leave the GA4 destination unregistered even though `gtag.js` downloads successfully.
- The stored analytics choice is final in the current site UI. Privacy information remains available in the footer, but the site does not reopen the consent decision after a choice.

## Validation

- `pnpm typecheck`, `pnpm test` and `pnpm build` pass (2026-12-23, pnpm 11). The build warns that the main chunk exceeds 500 kB.
- pnpm settings (`allowBuilds`, `overrides`) live in `../pnpm-workspace.yaml`.

## Maintenance
- Update this file after substantive work only when project state, a durable decision, a recurring mistake, or a known blocker changes.
- Move permanent behavioral rules to `AGENTS.md` instead of accumulating them here.
- Remove stale entries when they no longer affect future work.
