# Bramble Labs 471 — Fashion Label Online Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal Scandinavian fashion storefronts: centred wordmark, full-bleed editorial photography, quiet sans typography and generous white space.

## Goal
Build a 1:1 replica of the Bramble Labs 471 homepage (bramblelabs471.example), a fictional Stockholm fashion label, as one self-contained `index.html`. Tab title "Bramble Labs 471 - Official online store". English copy verbatim.

## Rules
- Exactly one H1: the centred logo "Bramble Labs 471". Collection tile headings: H4, H4, H3 as listed.
- Photography is described only; build it as full-width CSS gradient panels.
- A cookie dialog sits at the bottom left on load (it partly covers the first hero image); it is dismissible in the build.
- No products, no prices, no testimonials, no footer contact details, no video, no iframe.
- Font: a clean proprietary-style sans; use a generic sans stack. Colours were not extracted: use white, black and soft greys.

---

# Replica Specification

## §1 Identity
Bramble Labs 471 — official online store, shipping to Sweden (SEK).

## §2 Header
Accessibility control "Use Website In a Screen-Reader Mode" (note: "Press Alt+1 for screen-reader mode, Alt+0 to cancel"). Nav left "Women", "Men", "About"; centred H1 logo "Bramble Labs 471"; right "Search", "Account", "Wishlist", "Cart".

## §3 Collection tile 1
Full-width photo panel (snakeskin-pattern shoes and a woman in a backless black dress). H4 "Pre Spring 27", "New In", link "Explore the Collection".

## §4 Collection tile 2
Full-width black-and-white portrait panel. H4 "Evening", "Explore", link "Explore the Collection".

## §5 Collection tile 3
Full-width panel of a man in a dark coat and scarf. H3 "Men’s Collection", "Fall Winter 26", link "Explore the Collection".

## §6 Cookie dialog
"We respect your privacy" + short cookie text; buttons "Accept all", "Only necessary", "Cookie settings"; link "Learn more".

## §7 Footer
H2 "Bramble Labs 471"; "How can we help?"; links Live Chat, Email, Contact, FAQ, Order Tracking, Register Return, Withdraw From Purchase, Store Locator, Instagram, Facebook, LinkedIn, Careers, Sustainability, Join mailing list, Terms & Conditions, Privacy Policy, Cookie Settings, Accessibility; "Shipping to Sweden (SEK)"; "Copyright © 2026".

## §8A Motion Table
| No | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Menu slide-down | 0.4s | cubic-bezier(.22,.61,.36,1) | verified (CSS) |
| 2 | NudgeImage | 1.2s, 1s delay, forwards | ease | verified (CSS) |
| 3 | Opacity transition (most common) | 0.3s | ease | verified (CSS) |
| 4 | Cookie dialog bottom left | not a timing fact | not recorded | verified |
| 5 | Other motion | none observed | not recorded | verified |

## Responsive
Breakpoints 768px and 1023px. Under 768px nav collapses to the logo and icons; tiles stay full width.

## What Does Not Exist
No products, prices, testimonials, footer contact details, video or iframe.

## Build
One `index.html`, inline CSS/JS, gradient panels, generic fonts, reduced-motion respected.

## Verify
One H1; three collection tiles; cookie dialog dismissible; no external URLs.
