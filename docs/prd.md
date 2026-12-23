# FantasyBox - Product Requirements

Status: draft for owner review. Last updated: 2026-12-23.

## Document map

| Document | Answers |
| --- | --- |
| `prd.md` | What we build and why |
| `designsystem.md` | How it looks and behaves |
| `architecture.md` | How it is built and deployed |
| `database.md` | What data exists and where it lives |
| `security.md` | What must be protected |
| `codestyle.md` | How code is written |
| `testing.md` | How changes are verified |
| `plan.md` | Phases, tasks and decisions (Spanish) |

Existing rules still apply: `constitution.md`, `../.agents/AGENTS.md`, `../CLAUDE.md`.

Conflict rule: `architecture.md` supersedes the hosting and routing parts of `../specs/002-fantasybox-website-redesign/spec.md` (GitHub Pages, hash routes, "no custom domain"). That spec must be updated before anyone implements from it.

Markers used in these docs: **[CURRENT]** verified in the code, **[TARGET]** agreed direction, **[OPEN]** not decided. An AI agent must not implement an [OPEN] item; ask first.

## Product

FantasyBox is a one-person handmade shop for readers in Spain: book boxes with a crochet sleeve, sleeves, bookmarks and reading tote bags. The website presents the catalog and collects quote requests. It does not take payments.

## Users

- Visitor discovering the brand, mostly on mobile and coming from TikTok or Instagram.
- Customer requesting a quote, for herself or as a gift. Frequent question: "Can I choose any book?"
- Owner, who maintains content and answers every request by hand.

## Current flow [CURRENT]

Form on the site -> Google Apps Script -> Google Sheet + email to owner -> owner sends a quote by email -> payment by Bizum -> preparation.

## Goals

1. More frequent and steadier quote requests.
2. Make products that need no knitting (bookmarks, totes) easy to order.
3. Less manual back-and-forth per order.
4. Keep the site cheap and maintainable by one person.

## Scope

### Phase 0 [TARGET]
- Move hosting to AWS Amplify with the domain `fantasybookbox.com` (registered in Cloudflare).
- Several pages with real URLs (no `#`).
- Shipping method choice in the request form.
- Individual bookmark selection (FB-010): no minimum, repeats allowed.
- One request can hold any combination of products; no payment.
- Shipping methods: with a box, home or post office only; without a box, ordinary letter too.
- Requests stay in Google Sheets.
- Privacy notice for the request form (see `security.md`).

### Later [OPEN]
- Indicative automatic quote.
- Own backend and database.
- Mini-shop with payment for in-stock items only, after consulting a tax advisor.

### Out of scope
Accounts, subscriptions, card payments, order tracking, shipping outside Spain.

## Pages [TARGET]

See the page table in `plan.md`.

## Business rules

- Book and shipping are not included in box prices; always say so next to the price.
- Ships within Spain only. Listed shipping amounts apply to mainland Spain; other areas are quoted.
- Prices live in the locale files and shipping amounts in `src/app/data/shipping-data.ts`. Agents never invent or change prices.
- All copy in Spanish and English.

## Success metrics

Quote requests per week, request-to-order ratio, product request openings per product (GA4, consent only).

## Open questions

- Public contact address (proposal: `hola@fantasybookbox.com`).
