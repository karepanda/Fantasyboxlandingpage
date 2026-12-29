# Data Model

Last updated: 2026-12-23.

## Current storage [CURRENT]

There is no database. Quote requests are rows in a Google Sheet written by Apps Script. Catalog data is code (`landing-data.ts`, `shipping-data.ts`, locale files).

The deployed script can differ from `google-apps-script/Code.gs`; compare before changing the contract.

## Request payload contract

| Field | Content |
| --- | --- |
| `name`, `email`, `phone` | Customer |
| `address`, `city`, `zip` | Shipping |
| `productType` | English product string; drives sheet routing |
| `sheetName` | `"tote bags"` for totes only |
| `color` | Selected color, bookmark set **or** tote design (overloaded) |
| `design` | Tote design |
| `specifics` | Book title or link |
| `readerType`, `readerModel` | Sleeve requests. Ready-made sleeves are not asked: `electronic` if the product type contains "Kindle", otherwise `physical` |
| `deviceType` | Sent for sleeves, ignored by the script |
| `comments` | Free text |
| `fbExtra` | Honeypot; only present when a bot fills it |

Sent as `text/plain` JSON. Response: `{ "status": "success" }` or `{ "status": "error", "message": ... }`.

The script validates required fields, lengths and product types (`MAX_LENGTHS`, `PRODUCT_TYPES` in `Code.gs`). A new product or field needs the script updated and redeployed first. Form `maxLength` values must match.

## Routing

| Condition on `productType` / `sheetName` | Sheet |
| --- | --- |
| tote | `tote bags` (created if missing) |
| contains `bookmark` | `Bookmarks` |
| contains `sleeve` | `Sleeves` |
| anything else | `Boxes` |

Columns are matched by header text, so renaming a header changes what gets written.

## Rules

- Tote `value` strings and English `productType` strings are data identifiers. Do not translate or rename them.
- New fields: add the sheet column and update the script **before** deploying the site.
- Adding fields must not break requests without them.

## Future database [OPEN - proposal only]

Create it only when a feature needs it (stock, stored orders).

- `product` (stable id = current `analyticsId`, price in integer cents, active)
- `bookmark_design` (id, stock)
- `shipping_method` (id, price in cents, zone)
- `quote_request` (id, status, shipping method, created_at, deletion date)
- `quote_item` (request, product, variant, quantity, unit price at request time)
- `customer_contact` (separate table for personal data, so it can be deleted)

If built on PostgreSQL: row-level security on every table, anonymous visitors can insert requests and read none, versioned migrations, own backups.
