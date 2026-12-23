# Security and Privacy

Last updated: 2026-12-23. Technical guidance, not legal advice.

## Data handled

The request form collects name, email, phone, postal address and free text. It is stored in Google Sheets and referenced in email. This is personal data under GDPR.

GA4 receives no form content and loads only after consent (`analytics.md`).

## Open risks [CURRENT]

| Priority | Risk | Fix |
| --- | --- | --- |
| High | No privacy notice at the form: the footer covers analytics only | Privacy page plus a notice and link next to the submit button: controller, purpose, legal basis, retention, recipients, how to exercise rights. Confirm the text with an advisor or AEPD guidance |
| High | Spreadsheet formula injection: `appendRow` treats text starting with `=` as a formula | In `Code.gs`, prefix an apostrophe to values starting with `= + - @`, tab or CR |
| High | The Apps Script URL is public and accepts anything | Server-side validation: required fields, max lengths, allowed product types; honeypot field; rate limit |
| Medium | Success screen appears even if the script fails (`no-cors` hides the response) | Read a real response, or tell the customer to expect an email and give a fallback contact |
| Medium | Script returns raw error text | Return a generic message and log the detail |
| Low | Old requests are never deleted | Keep 12 months, then delete on schedule |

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
- [ ] Formula injection fixed and script redeployed
- [ ] Security headers (HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`): not available on the new Amplify for a Vite SPA; see decision 6 in `architecture.md`
- [ ] `pnpm audit` reviewed
