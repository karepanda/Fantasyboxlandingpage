# Design System

Last updated: 2026-12-23. Source of truth: `src/styles/fantasybox.css`. If this file and the CSS disagree, the CSS wins and this file must be fixed.

## Brand

Warm, handmade, bookish: kraft, crochet, hands and process, colors coordinated with book covers. Mobile first.

## Color tokens [CURRENT]

| Token | Hex | Typical use |
| --- | --- | --- |
| `--fb-cream` | `#FDF0D5` | Page and card background, text on dark |
| `--fb-linen` | `#EAE0D5` | Hero and alternate sections |
| `--fb-peach` | `#F9DBBD` | Alternate sections, hover |
| `--fb-tan` | `#D4A373` | Accents, borders, icon circles |
| `--fb-brown` | `#99582A` | Primary button |
| `--fb-coffee` | `#7F4F24` | Coffee button |
| `--fb-dark` | `#432818` | Headings, footer, focus outline |
| `--fb-text` | `#582F0E` | Body text |

No new hex values in components. Add a token first.

## Typography

- Headings: Crimson Pro (`--fb-font-heading`, `.fb-heading`).
- Body: Inter (`--fb-font-body`).
- Sizes: `.fb-title` 2.5rem, `.fb-section-title` 2rem, `.fb-subtitle` 1.75rem, `.fb-body-lg` 1.125rem.

## Layout

- Sections: `.fb-section` + `.fb-section-{linen|peach|tan}`.
- Containers: `.fb-container`, `.fb-container-sm`, `.fb-container-products`.
- CSS breakpoints: 36rem, 48rem, 64rem. Visual review widths: 375, 768, 1024, 1440 px.

## Components

| Component | Use |
| --- | --- |
| `FantasyButton` (`primary`, `secondary`, `coffee`, `sticky`) | Every action button. Carousel arrows, dots and icon-only close buttons are the current exceptions |
| `SectionTitle` | Section headings |
| `ProductCard` (`.fb-card`, `.fb-product-card`) | Catalog items, with optional carousel |
| `.fb-shipping-card` | Shipping options |
| `.fb-dialog-*` + `BoxContentsDialog` | Accessible dialogs (Radix) |
| `.fb-consent-banner` | Analytics consent |

Pill buttons, 1rem card radius, soft brown shadows, 150ms transitions.

## Header navigation

`fb-header-content`, `fb-nav`, `fb-nav-toggle` (44 px target, below 768 px) and `fb-nav-link` (current page bold and underlined). `SectionTitle` takes `as="h1"` for a page title.

## Rules

- Reuse an `fb-*` class before writing Tailwind utilities. New reusable styles go in `fantasybox.css` with the `fb-` prefix.
- Images: WebP preferred, 3:4 for product cards, explicit `width`/`height`, lazy below the fold.
- Accessibility target: WCAG 2.2 AA. Visible focus, keyboard operation, 44x44 px targets, `prefers-reduced-motion`.
- New dialogs use Radix Dialog.

## Known gaps [CURRENT]

- The request form and image lightbox are hand-made overlays: no dialog role or focus trap; the form does not close on Escape.
- The form uses ad-hoc Tailwind colors (`amber-600`, `gray-300`, `red-500`).
- Color names in the form are English only.
- `.fb-section-cream` is used in `CtaSection` but not defined.
- Google Fonts are loaded twice (`index.html` and `styles/fonts.css`).
