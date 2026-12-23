# Spec 002 - FantasyBox website redesign

Status: draft

## Context and objective

FantasyBox is currently presented as a single long landing page. The objective of this feature is to evolve it into a bilingual, responsive boutique bookshop website while preserving the existing warm book-focused identity, real product catalog, request workflow, analytics consent, and external form-submission contract.

The visual direction is informed by the approved Figma Make prototype, but the prototype is not a source of truth for product information, prices, business claims, images, contact details, form fields, or submission behavior. Existing approved FantasyBox content and data remain authoritative unless the business owner explicitly replaces them.

The redesigned site will remain a statically hosted client-side application on GitHub Pages. It will expose separate hash-based views so visitors can navigate and share meaningful website locations without requiring a custom domain or server-side route handling.

## Users and actors

- Visitor: browses FantasyBox products and information in Spanish or English.
- Customer: selects a product and submits a personalized quote request.
- Keyboard or assistive-technology user: completes the same browsing and request flows without pointer-only interaction.
- Business owner: maintains product information, bilingual content, photographs, and quote-request handling.
- Google Apps Script endpoint: receives the established quote-request payload.
- Consent-gated analytics service: receives only the approved non-personal events after consent.

## User stories

- US-1: As a visitor, I want distinct website views so that I can explore FantasyBox without navigating one long landing page.
- US-2: As a visitor, I want to browse products by category and open a detailed product view so that I can understand what is offered before requesting a quote.
- US-3: As a customer, I want the product I selected to carry into the quote form so that I do not need to identify it again.
- US-4: As a customer, I want the quote form to request all information needed for my chosen product so that FantasyBox can process my request correctly.
- US-5: As a bilingual visitor, I want the complete experience in Spanish or English without losing my current location.
- US-6: As a keyboard or assistive-technology user, I want all navigation, product, dialog, and form interactions to remain operable and understandable.
- US-7: As the business owner, I want existing product data, form payloads, analytics behavior, and owned images preserved so that the redesign does not break current operations.

## Definitions

- **Hash-based view:** A client-side website location represented after `#` in the public URL, such as `#/tienda`, that remains loadable on GitHub Pages.
- **Quote request:** A non-payment form submission asking FantasyBox to calculate availability and final pricing.
- **Authoritative catalog:** The existing approved FantasyBox product names, stable identifiers, descriptions, prices, inclusions, product-specific values, and images.
- **Owned media:** Images supplied by FantasyBox and stored with the application rather than loaded from an external stock-image service.
- **Figma prototype:** The supplied visual reference. Its hardcoded copy, prices, contact information, images, local-storage behavior, and application structure are not approved production data or code.

## Functional requirements

- FR-1: THE SYSTEM SHALL provide hash-based views for Home, Shop, Product detail, How it works, About FantasyBox, FAQ, and Quote request.
- FR-2: WHEN a visitor loads or reloads a valid hash-based view URL, THE SYSTEM SHALL display the corresponding view without returning a hosting-level not-found page.
- FR-3: IF a visitor requests an unknown product or unknown hash-based view, THEN THE SYSTEM SHALL present a recovery path to Home or Shop without displaying a broken page.
- FR-4: WHEN navigation changes the active view, THE SYSTEM SHALL place the new view at its beginning and provide a predictable focus destination for keyboard and assistive-technology users.
- FR-5: THE SYSTEM SHALL provide a persistent site header containing the FantasyBox identity, approved primary navigation destinations, language selection, and a primary quote-request action.
- FR-6: WHILE the mobile navigation is open, THE SYSTEM SHALL communicate its expanded state, support keyboard navigation, close on `Escape`, close after destination selection, and restore focus to its trigger when appropriate.
- FR-7: WHEN a visitor changes language, THE SYSTEM SHALL keep the current view when possible, update all visible interface and accessibility text, update the document language, and preserve the approved analytics event behavior.
- FR-8: THE SYSTEM SHALL present a Home view containing an editorial hero, featured product categories, selected products, the approved four-step purchase explanation, a concise brand section, and an FAQ preview.
- FR-9: THE SYSTEM SHALL present a Shop view containing all products from the authoritative catalog and controls for filtering them by approved category.
- FR-10: WHEN a Shop filter changes, THE SYSTEM SHALL update the visible products and communicate the resulting item count without requiring a page reload.
- FR-11: WHEN a visitor selects a product, THE SYSTEM SHALL present a product-detail view containing that product's owned media, approved name, description, price information, included items, relevant customization information, preparation information, and quote-request action.
- FR-12: THE SYSTEM SHALL clearly communicate wherever pricing is presented that the book and shipping are calculated separately when that rule applies to the selected product.
- FR-13: WHEN a visitor starts a quote request from a product card or detail view, THE SYSTEM SHALL carry the selected product's stable internal identity and display label into the request flow.
- FR-14: THE SYSTEM SHALL retain the existing quote-form fields for full name, email, shipping address, city, postal code, phone number, comments, and every applicable product-specific selection.
- FR-15: WHEN the selected product requires additional information, THE SYSTEM SHALL retain the existing conditional behavior for book title, reader type, reader model, color, bookmark collection, tote design, hidden finished-product color, and any required validation.
- FR-16: WHEN a valid quote request is submitted, THE SYSTEM SHALL preserve the established external payload meanings for `name`, `email`, `productType`, `sheetName`, `address`, `city`, `zip`, `phone`, `color`, `design`, `comments`, `readerType`, `readerModel`, `specifics`, and `deviceType`, including existing product-specific mappings.
- FR-17: WHILE a quote request is being submitted, THE SYSTEM SHALL prevent duplicate submission and present a distinct disabled or loading state.
- FR-18: IF quote submission fails before the request is dispatched, THEN THE SYSTEM SHALL present a localized error and allow the customer to retry without reloading the website.
- FR-19: WHEN quote submission completes according to the existing Google Apps Script request contract, THE SYSTEM SHALL present localized success feedback and preserve the approved `quote_request_submitted` analytics behavior.
- FR-20: THE SYSTEM SHALL continue sending quote requests to the existing Google Apps Script integration and SHALL NOT replace production submission with browser local storage.
- FR-21: THE SYSTEM SHALL use the authoritative catalog for product content and SHALL NOT introduce prices, contact information, shipping regions, business locations, availability, or other commercial claims solely from the Figma prototype.
- FR-22: THE SYSTEM SHALL provide dedicated How it works, About FantasyBox, and FAQ content using approved bilingual FantasyBox copy.
- FR-23: THE SYSTEM SHALL use owned media for every production product and editorial image and SHALL NOT depend on remote stock-image URLs.
- FR-24: WHEN the business owner supplies approved replacement photographs, THE SYSTEM SHALL allow them to replace the corresponding current images without changing product identities or quote behavior.
- FR-25: THE SYSTEM SHALL retain the existing analytics consent decision flow and SHALL NOT initialize analytics before consent.
- FR-26: THE SYSTEM SHALL retain only the approved non-personal analytics events and parameters for page viewing, product-request opening, quote-request submission, and language changes.
- FR-27: THE SYSTEM SHALL provide a footer containing only approved navigation, privacy information, copyright information, and verified contact or social destinations.
- FR-28: IF a footer destination is not yet approved or available, THEN THE SYSTEM SHALL omit it rather than render a dead or placeholder link.
- FR-29: THE SYSTEM SHALL publish the production build at the existing GitHub Pages project-site location without requiring a paid custom domain.

## Non-functional requirements

- NFR-1: The production application shall use stable React 19 and Vite 8 releases approved during implementation, with matching React DOM, React type definitions, and official React build integration.
- NFR-2: The supported development and CI runtime shall satisfy Vite 8's Node.js requirement; the minimum accepted Node.js version is 22.12 when using the Node 22 line.
- NFR-3: The application shall use pnpm exclusively for installation, validation, building, and deployment workflows.
- NFR-4: The application shall remain strictly typed without introducing `any`, and user-facing content shall remain separate from product and presentation logic.
- NFR-5: All visible copy and accessibility labels shall have synchronized Spanish and English translations. Switching language shall not clip content or make primary actions unreachable.
- NFR-6: The primary browsing and quote-request flows shall meet WCAG 2.2 AA expectations for semantics, keyboard operation, visible focus, color contrast, text resizing, error identification, and non-color-only communication.
- NFR-7: Interactive targets shall be at least 44 by 44 CSS pixels where applicable, and no required interaction shall depend exclusively on hover, animation, or pointer input.
- NFR-8: Motion shall respect `prefers-reduced-motion` and shall not be required to understand navigation or submission state.
- NFR-9: The layout shall avoid overlap and horizontal scrolling and preserve content hierarchy at 375, 768, 1024, and 1440 CSS-pixel viewport widths.
- NFR-10: Meaningful images shall have localized useful alternative text; decorative images shall be hidden from assistive technology.
- NFR-11: Images shall use appropriate intrinsic dimensions and responsive sources where variants are available; below-the-fold images shall not block initial rendering.
- NFR-12: Existing design tokens and reusable FantasyBox interaction patterns shall remain the visual source of truth and may be extended only for reusable website patterns.
- NFR-13: The redesign shall not add a global state-management system, a new backend, or an external media dependency.
- NFR-14: Packages and application modules that become unused as a direct result of the approved migration shall be removed only after their replacements are connected and verified.
- NFR-15: Production deployment shall be automated through GitHub Pages from the approved production branch and shall build with the same pnpm and Node requirements used for validation.
- NFR-16: All specification, planning, implementation, and validation work shall occur on `feat/FB-009`; no pull request to `main` shall be opened until all approved tasks are complete and final validation evidence has been collected.

## Edge cases

- A visitor opens a product-detail URL for a product identifier that no longer exists.
- A visitor changes language while viewing a product detail or a preselected quote request.
- A visitor opens the general quote-request view without a preselected product.
- A customer changes the selected product after entering data and the newly selected product requires different conditional fields.
- A customer submits the form twice through repeated pointer or keyboard activation.
- The Google Apps Script request rejects before dispatch, the network is unavailable, or the browser blocks the request.
- A new photograph is unavailable, fails to decode, has a different aspect ratio, or has no responsive variants yet.
- A translated navigation label or product name wraps at mobile and tablet widths.
- Analytics is not configured, consent is rejected, or a stored consent choice already exists.
- A visitor uses reduced motion, 200% text zoom, keyboard-only navigation, or a narrow viewport.
- A visitor follows a previously shared hash-based URL after a new production deployment.

## Out of scope

- Payments, checkout, shopping carts, subscriptions, customer accounts, authentication, or order tracking.
- Changing the Google Apps Script endpoint, Google Sheets schema, payload meanings, or quote-processing workflow.
- Adding a new backend, database, content-management system, or server-side rendering.
- Purchasing or configuring a custom domain.
- Clean server-side URLs without a hash fragment.
- Importing the Figma Make application wholesale or adopting its React, CSS, catalog, local-storage form, or remote stock-image implementation.
- Inventing new prices, shipping rules, contact channels, customer testimonials, business claims, or legal policies.
- Individual bookmark selection described by FB-010.
- Enabling React Compiler, React View Transitions, or other optional React 19 features solely as part of the runtime upgrade.
- Unrelated repository cleanup or feature development.

## Completion criteria

- The approved hash-based views load through in-app navigation and direct browser reloads under the GitHub Pages project base path.
- Every functional requirement is mapped to an implementation task and an executed verification scenario.
- React, React DOM, React type definitions, Vite, and the official React build plugin are on the approved stable versions, and the project records a compatible Node.js requirement.
- The production build and TypeScript check execute successfully with the approved toolchain.
- Spanish and English locale trees pass exact key-parity validation.
- The authoritative catalog renders consistently in Home, Shop, product detail, and quote-request flows without duplicate product definitions.
- Quote-request payloads are verified for FantasyBox, knitted sleeve, bookmark, tote bag, and finished-product scenarios against the existing field contract.
- Quote submission loading, success, error, retry, and duplicate-prevention behavior is exercised.
- Consent rejection and acceptance are verified, and no analytics request occurs before consent.
- Navigation, mobile menu, product selection, language switching, FAQ, and quote submission are exercised with pointer and keyboard.
- The interface is visually inspected in Spanish and English at 375, 768, 1024, and 1440 CSS pixels, including 200% text zoom and reduced-motion behavior.
- Browser-console output is inspected during the primary flows and contains no new application errors or React migration warnings.
- The final diff contains no Figma demo storage behavior, remote stock-image dependency, unintended commercial claims, unused replacement modules, or unrelated changes.
- GitHub Pages automation is validated before the final pull request is considered ready to merge.
- A single final pull request from `feat/FB-009` to `main` is opened only after the preceding evidence is complete.

## Open questions

None. The approved scope is ready for specification review.
