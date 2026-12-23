# Code Style

Last updated: 2026-12-23. Complements `../.agents/AGENTS.md`.

## TypeScript and React

- Strict mode. No `any`. No unused locals or parameters.
- Functional components, named exports, one component per file, `PascalCase.tsx`; data and helpers in `kebab-case.ts`.
- Explicit props interfaces. Local state by default.
- Business data lives in `app/data` or `app/config`, not inside components.
- Select behavior by stable id (`analyticsId`), never by matching display text. (`RequestForm` still uses `productType.includes(...)`: refactor before adding products.)
- `RequestForm.tsx` is large: split by section when next touched.
- Lazy-load heavy dialogs.

## Text and i18n

- No hardcoded UI text. Same keys in `es` and `en`; update `i18n/types.ts`.
- Code, identifiers, comments and commit messages in English.

## Styling

See `designsystem.md`.

## Changes

- Keep the existing formatting of the file you edit. Indentation is mixed (2 and 4 spaces) and there is no linter or formatter; adding one needs approval.
- No new dependencies or config changes without approval.
- Branches: `feat/FB-XXX`. One concern per pull request.
- Never edit `dist/` or `src/dev/`.

## Instructions for AI agents

1. Read `prd.md`, `architecture.md` and the doc for the area you touch.
2. State a short plan; large changes need an approved spec (`constitution.md`).
3. Do not implement [OPEN] items or invent business facts.
4. Verify as described in `testing.md` and report what you could not run.
5. Update these docs in the same change when behavior or decisions change.
