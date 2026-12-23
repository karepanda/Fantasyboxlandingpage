# Testing

Last updated: 2026-12-23.

## Current state [CURRENT]

- Vitest + Testing Library (jsdom). Tests live in `src/test/`.
- `request-payload.test.tsx` covers the payload per product type, double submit and empty form.
- No CI yet.

## Gate for every change

- `pnpm typecheck`, `pnpm test`, `pnpm build`
- `node .agents/skills/change-verification/scripts/check-i18n-parity.mjs`
- Manual check of the touched flow in `es` and `en` at 375 and 1440 px, keyboard included, clean console

## Automated tests still to write, in order

1. Analytics does nothing before consent.
2. Promo end date in `Europe/Madrid`.
3. Shipping price formatting.
4. Routes: each URL renders, unknown URL recovers.

Tests never call the real Apps Script or GA4: mock `fetch`.

## Release checklist (Amplify)

- [ ] Deep link reload works on every route
- [ ] Images and favicon load with `base: '/'`
- [ ] One real test request per product reaches the right sheet
- [ ] Consent accept and reject verified
- [ ] Domain and HTTPS valid, with and without `www`
