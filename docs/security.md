# Security and Privacy

Last updated: 2026-12-23. Technical guidance, not legal advice.

## Data handled

The request form collects name, email, phone, postal address and free text. It is stored in Google Sheets and referenced in email. This is personal data under GDPR.

GA4 receives no form content and loads only after consent (`analytics.md`).

## Open risks [CURRENT]

| Priority | Risk | Fix |
| --- | --- | --- |
| High | Partial privacy notice at the form (use, 12-month retention, deletion by email): covers purpose, legal basis, retention, recipients and rights; no AEPD complaint right, controller identity or legal notice (owner decision, 2026-12-23) | Complete it after confirming with an advisor. Delete requests older than 12 months by hand |
| Low | Old requests are never deleted | Keep 12 months, then delete on schedule |

Fixed; script redeployed and tested from a local site on 2026-12-23: formula injection, server validation, honeypot, global hourly limit (30), real response check, generic errors.

## Rules

- Never commit `.env.local`, keys, tokens or customer data. Treat the repository as public.
- `VITE_*` variables are visible to every visitor. No secrets there.
- Client validation is for usability; the server validates again.
- No personal data in URLs, analytics events or logs.
- Customer text is untrusted input, including for any future AI quoting tool (FB-004).
- No card data on this site. Future payments use a hosted payment page.
- Accounts (Google, GitHub, AWS, Cloudflare, domain email): unique passwords and two-factor authentication. AWS: no root access keys, set a billing alert.

## Before launching on Amplify

- [ ] Privacy notice published
- [x] Hardened script redeployed
- [ ] Hardened site published
- [ ] Security headers (HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`): not available on the new Amplify for a Vite SPA; see decision 6 in `architecture.md`
- [ ] `pnpm audit` reviewed
