# Halcyon Co Lab — Arts Venue & Events Landing Page (1:1 Replica Prompt)

## Role
Rebuild the Halcyon Co Lab homepage and its observed subpage states as a self-contained, accessible reference reconstruction. This is a replica, not a redesign.

## Goal
Produce one page that reproduces the dark teal support banner, purple utility bar, fixed white header, large hero carousel panel, six category tiles, three Featured Events, two venues, the "be in the know" newsletter and the footer. Add the observed 404 state (pricing, about, blog, careers) and the contact state via hash routing.

## Rules
- Use only this prompt and `spesifikasi-parker-arts.md`; do not browse or copy source assets.
- No video, audio, image files, external fonts, scripts or network requests. Imagery is CSS or inline SVG placeholders.
- Do not invent prices, testimonials, category descriptions or the body text under "Important info"; none were observed.
- The homepage has no H1. Keep that.
- Colours were not measured (the terminal inspection was blocked by a bot check); use the described dark teal, purple and white.
- Support narrow screens, keyboard use and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Halcyon Co Lab is a town arts organisation offering shows, events, classes and venues. Page title: `Halcyon Co Lab | Shows, Events, Classes & Venues in Halcyon Co Lab`. Fonts were not recorded; use a generic sans-serif stack. No prices exist anywhere on the site.

## §2 Support banner (not fixed)
Dark teal strip at the very top with `SUPPORT THE Halcyon Co Lab IN Halcyon Co Lab >` / `BECOME A Halcyon Co Lab MEMBER >` and a `×` close button at the top right. It scrolls away with the page.

## §3 Utility bar and header (fixed)
Purple bar: `search`, `member login`, `join our newsletter`, `gift vouchers`, `cart`. Below it a white header with the wordmark `Halcyon Co Lab` and navigation `shows & events`, `classes & camps`, `venue rentals`, `support`, `about`. Bar and header stay fixed while scrolling.

## §4 Hero carousel
A large photo panel: blank white on first load, then a ballet dancer in a white costume for The Nutcracker. Four carousel dots below; the second dot is filled. No slide change or interval was observed.

## §5 Categories
Six H3 tiles in this order: `shows & events`, `classes & camps`, `weddings`, `gallery exhibits`, `public art`, `community events`. Headings only, no sub-copy.

## §6 Featured Events
H2 `Featured Events`. Cards (H3): `The Nutcracker` — Dec 11-14, 2025 — Lumen Hall; `A Snowbound Holiday Revue` — Dec 18-21, 2025 — Lumen Hall; `Sunny Days` — Jan 16-18, 2026 — Lumen Hall.

## §7 Our Venues and newsletter
H2 `Our Venues` with H3 `Lumen Hall` and H3 `The Schoolhouse`. H2 `be in the know`, text `Sign up for our newsletter to stay up-to-date on all things Halcyon Co Lab!`, an `EMAIL` field and a `Submit` button.

## §8 Footer
H2 `Quick Links`, H2 `Our Venues`. `Lumen Hall`, `4200 Juniper Ridge Avenue`, `Halcyon Co Lab, ST 00000`, `555-0148`, `hello@halcyoncolab.example`; `The Schoolhouse`, `118 E. Orchard Street`, `Halcyon Co Lab, ST 00000`; `© 2025 Halcyon Co Lab, Town of Halcyon Co Lab`, `Privacy Policy`.

## §9 Subpages
- pricing, about, blog, careers: identical 404 state, no H1; H2 `Sorry! The page you're looking for doesn't seem to be here anymore!`; links `TAKE ME HOME >` and `CONTACT >`.
- contact: H1 `Email Us`; H4 `We would love to hear from you! Fill out the form below and we'll get back to you as soon as we can.`; fields `Name`, `Email`, `Phone`, `Reason for Contacting Us`; contact facts `Halcyon Co Lab`, `4200 Juniper Ridge Avenue`, `Halcyon Co Lab, ST 00000`, `hello@halcyoncolab.example`, `555-0148`; heading `Important info` with no body.

## §8A Motion Table

| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Fixed header | not recorded | not recorded | Unverified |
| 2 | Teal banner (not fixed) | n/a | n/a | Verified |
| 3 | Hero carousel (4 dots) | not recorded | not recorded | Unverified |
| 4 | Hero blank on first load | not recorded | not recorded | Unverified |
| 5 | No other animation observed | n/a | n/a | Verified |

## Responsive
No source responsive behaviour was observed. Stack category tiles, event cards and venues into one column on narrow screens; let the navigation wrap.

## What Does Not Exist
No H1 on the homepage, no prices, no testimonials, no video or iframes, no category descriptions, no cookie banner, no loader.

## Build
One `index.html` with inline CSS and JS. Hash routes: `#/` home, `#/contact`, and `#/pricing`, `#/about`, `#/blog`, `#/careers` showing the 404 state. The `×` hides the teal banner. Carousel dots are static.

## Verify
Header stays fixed on scroll; banner closes; all copy above appears verbatim; no network requests; reduced motion disables transitions.
