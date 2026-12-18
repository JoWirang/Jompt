# Prompt — Orchard & Current (beverage brand concept)

## Role
Build a self-contained, responsive storefront landing page for a fictional beverage label.

## Goal
Recreate the observed page shape: full-screen beverage hero, centered script-like wordmark, split navigation, fixed pale footer bar, and a separate in-file Beverages view with two product tiles.

## Rules
- Fictional brand: **Orchard & Current**. Replace the original brand, URL, product labels, glass lettering, copyright identity and handles.
- Do not claim the drinks are organic, European, produced by named suppliers, available for sale, alcoholic or non-alcoholic unless explicitly treated as fictional concept copy. The page is a brand concept, not a real shop.
- Use a CSS-only abstract still life of two unlabeled beverage bottles and two glasses. No photographs, video, playback, external assets, labels, captions or network calls. Keep the hero full-screen and visually close to the muted grey-green observed frame.
- Center the red script-like wordmark between white navigation labels. Use generic cursive typography; do not imitate a real logo.
- Header: Beverages works to the in-file Beverages view. Merchandise, Get in touch and B2B are disabled buttons. Footer links are disabled buttons. Footer stays fixed at the bottom.
- Beverages view: the observed sentence is source-specific supplier/organic copy. Replace it with `A collection of beverage concepts, designed for everyday shelves.` Display two unlabeled conceptual bottle cards with green check marks only; do not invent accompanying check text. Allow horizontal overflow on wide cards as observed, but keep page operable on mobile.
- No cookie banner, age gate, popup, newsletter form, external destination or login.
- One inline HTML file, CSS and JS only. Do not recreate unverified load delay or scroll zoom. No playable media.

## Replica Specification
### Homepage
Header: disabled Merchandise; working Beverages; centered Orchard & Current wordmark; disabled Get in touch and B2B. Hero: fullscreen abstract still life of two bottles pouring into two glasses, without brand labels. Footer bar: `© 2026 Orchard & Current`, About, Jobs, Rapport, Privacy Policy, Shipping Policy, Newsletter, Social. Footer actions have no destination and are disabled.

### Beverages view
In-file secondary view with a working `← Orchard & Current` back button, intro `A collection of beverage concepts, designed for everyday shelves.`, and two abstract unlabeled bottle tiles, each with a green check mark and no accompanying text. Use an overflowable horizontal row on desktop and controlled horizontal scrolling on narrow screens.

## Acceptance
No original company or beverage identifiers, source labels, ingredient/production claims, external resources, cookie/age UI, dead links, forms, or media playback. The hero is a rendered CSS still life, footer remains fixed, and Beverages/Home navigation works by keyboard and pointer.
