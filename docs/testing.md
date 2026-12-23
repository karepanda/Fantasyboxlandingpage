# Testing

Last updated: 2026-12-23.

## Current state [CURRENT]

- No automated tests and no test runner.
- TypeScript is not installed, so `pnpm exec tsc --noEmit` cannot run.
- `.agents/MEMORY.md` records that `pnpm build` stops on ignored build scripts; `pnpm-workspace.yaml` still has placeholder values under `allowBuilds` (not re-verified on 2026-12-23).
- `predeploy` calls `npm`, against the pnpm-only rule.

## Fix first (needs owner approval)

1. Set `allowBuilds` to `true` for `esbuild` and `@tailwindcss/oxide`.
2. Add `typescript` as a dev dependency and a `typecheck` script.
3. Add `vitest` + Testing Library.
4. Run typecheck, tests and build on every push (Amplify build or GitHub Actions).

## Gate for every change

- `pnpm typecheck` (after step 2), `pnpm build`
- `node .agents/skills/change-verification/scripts/check-i18n-parity.mjs`
- Manual check of the touched flow in `es` and `en` at 375 and 1440 px, keyboard included, clean console

## Automated tests to write, in order

1. Request payload per product type (box, sleeve, finished sleeve, bookmarks, tote). This protects the Apps Script contract.
2. Form validation and double-submit prevention.
3. Analytics does nothing before consent.
4. Promo end date in `Europe/Madrid`.
5. Shipping price formatting.
6. Routes: each URL renders, unknown URL recovers.

Tests never call the real Apps Script or GA4: mock `fetch`.

## Release checklist (Amplify)

- [ ] Deep link reload works on every route
- [ ] Images and favicon load with `base: '/'`
- [ ] One real test request per product reaches the right sheet
- [ ] Consent accept and reject verified
- [ ] Domain and HTTPS valid, with and without `www`
