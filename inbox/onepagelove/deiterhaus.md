---
title: Halloway Bell House — A Landmark That Rings
sourceUrl: https://deiterhaus.de
siteType: landing-page
author: tole
tags: real-estate, heritage, editorial, parallax, one-page
---

# Halloway Bell House — A Landmark That Rings

## Role

You are a front-end developer and visual designer recreating a single-page property presentation for a fictional listed city house with a mechanical carillon. Build the complete page as one self-contained, responsive website. Every name, address, person, company, phone number and email address in this specification is fictional placeholder copy; use it exactly as written and do not substitute real-world details.

## Goal

The page sells one singular object: a protected post-war commercial house whose blue mosaic oriel contains a working bronze carillon with moving figures. The tone is quiet, civic and literary rather than salesy — a long editorial story first, hard property facts in the middle, and a single repeated invitation to request information. A visitor should leave remembering three things: the building rings, its history survived a war, and it is now for sale through one named contact. The page is one long scroll with anchor navigation, a full-viewport photographic hero, a sticky two-chapter history, a dark facts section, a carillon feature section, a centred closing essay, and a dark footer carrying a white contact card.

## Rules

- One page only. Navigation links scroll to in-page anchors; there are no sub-pages, no shop, no search, no form fields and no account area.
- All imagery is represented by labelled placeholder boxes with the aspect ratios and crops described per section. Do not hotlink photographs and do not invent image URLs. Placeholder boxes use muted blue-grey fills with a small centred caption naming the intended photograph.
- Contact actions are: a "Request information" button that opens a contact lightbox, and telephone links using the fictional number given below. Email links use an `.example` address only.
- Never add a cookie banner, consent bar, newsletter popup, chat widget, testimonial carousel, pricing table or map. None of these exist on the page.
- Motion is restrained and scroll-led: a slow hero crossfade, gentle parallax on three photographic layers, a sticky history visual, and small hover transitions. Respect `prefers-reduced-motion` by disabling the hero cycle and parallax.
- Keep the layout editorial: generous vertical spacing, narrow text measures inside a wide grid, gold eyebrow labels with a short rule, and serif display headings with italic accent words.

# Replica Specification

## §1 Palette and type

Measured palette (use only these values for colour):

- Warm paper background: `#F8F7F4`
- Deep marine (headings, footer, mobile menu button): `#0E2B46`
- Marine mid (secondary surfaces): `#1B4265`
- Marine light (accents, links on light): `#2E6496`
- Antique gold (eyebrows, primary buttons, rules, markers): `#CEA84E`
- Pale stone (alternate panels, hairlines): `#EDE9E2`
- Body text slate: `#3A4A57`

White is used for text on photography and on the dark sections, and a darker marine than the list above sits behind the property-facts photograph; describe those two in words rather than adding new hex values. The hero overlay is a vertical marine gradient, darkest at the top and bottom edges and lighter through the middle, so white hero text stays legible over any slide.

Typography: a classical serif (EB Garamond or a close Garamond-like serif) for all headings, the pull-quote, the telephone number in the hero and footer, and stat values; a geometric humanist sans (Jost or similar) for body copy, navigation, eyebrows, buttons and labels. Body copy is large for a property page — about 1.2rem on a very loose 2.5rem line-height — which gives the page its slow, book-like rhythm. Display sizes: hero headline about 4.6rem with 1.3 line-height, section headings about 4rem, the centred intro statement about 2.1rem in serif. Headings are regular weight, never bold; emphasis inside a heading is a medium-weight italic word or phrase, often the second line of a two-line heading. Eyebrow labels ("mini titles") are uppercase sans at about 1rem, letter-spaced, gold, preceded by a 60px gold hairline except where centred, in which case the hairline is omitted. Navigation and buttons are uppercase sans, small (around 0.9rem), letter-spaced about 0.14em, medium weight.

Layout grid: content rows cap at 1560px, centred, on a sixteen-column grid; text blocks typically start around column 2 or 3 and span six or seven columns, leaving deliberate empty columns. Vertical section padding is very generous — the largest sections use about 12rem top and bottom, standard sections about 9rem. Faint architectural line-sketch artwork bleeds in from the left or right edge behind the history, carillon and closing sections at low opacity, positioned partly off-canvas; reproduce with a pale sketch-style placeholder shape behind the content, never overlapping text.

## §2 Fixed header

A fixed header spans the full width above everything. At rest over the hero it is transparent with white text; its padding is tall (about 3.8rem top, 3rem sides, 1.8rem bottom). Three zones: left, four uppercase nav links — "The House", "History", "The Property", "The Carillon" — anchoring to the matching sections; centre, a small bell-tower line logo above or beside the wordmark "HALLOWAY HOUSE" in spaced capitals; right, the fictional phone number "+00 000 000 00 0" and a "Contact" link that opens the lightbox. After the visitor scrolls more than about 60px, the header gains the warm paper background, a hairline shadow, reduced top padding (about 1.8rem), marine text, and the light logo variant is swapped for a dark one (or hidden, leaving the wordmark). The change animates over 400ms. Nav links shift colour on hover over 200ms. On small screens the whole header is replaced by the mobile pattern in §10.

## §3 Hero banner

A full-viewport (100vh) photographic banner, content centred both axes. Behind the text, four full-bleed slides of the building and its blue oriel crossfade in a slow Ken Burns cycle (see §8A): each slide slowly settles from a slight zoom while visible, one slide every six seconds, looping. The whole slide layer also parallaxes downward as the hero scrolls away. A marine gradient overlay sits above the slides. Centred content, maximum width about 1330px: gold eyebrow "THE CARILLON AT HALLOWAY HOUSE" with wide letter-spacing and no leading rule; the serif headline "An investment with resonance — the house with its famous carillon" in white at about 4.6rem; a white subtitle, maximum width about 620px, reading "The historic house at 22 Lantern Street in the old town — known for its unique carillon and its eventful history — is now offered for sale." Below, a pair of actions side by side: a solid gold uppercase button "Request information" (opens the lightbox; on hover it inverts to white with gold text) and a telephone link with a small gold handset icon and the number set in serif. A mobile-only logo sits at the hero's top-left on small screens and scrolls away with the banner.

## §4 Opening statement and the house

Immediately below the hero, a centred serif statement at about 2.1rem on a narrow measure: "In the middle of the old town there is a place where time seems to stand still for a moment — a sounding monument, a piece of living city history." Generous padding above and below.

Then "The House" section on the paper background: a sixteen-column row with the heading block starting around column 3 spanning six columns — gold eyebrow "HALLOWAY HOUSE", serif heading "A house that is more than architecture" with the second phrase in italic — and, offset to the right around column 10 spanning six columns and vertically centred, an image-and-quote pairing: a portrait placeholder photograph of the facade with a small quote card overlapping it reading, in serif italic, "A unique combination of engineering, art and local identity." Two paragraphs of body copy follow in the left measure: the first describes a seemingly typical 1950s post-war block with a clear grid facade, interrupted by a striking blue oriel; the second explains that the oriel houses the famous carillon and has been a listed monument since a stated summer date in 2017. Keep the copy fictionalised in the same register; two paragraphs, no bullet points, no buttons in this section.

## §5 History — sticky steps

The history section is the page's signature scroll sequence. It contains two chapters. On desktop each chapter is a full-height step: text occupies the left half, and a portrait (3:4) photographic visual sticks in the right half at viewport height while the chapter text scrolls past; as the next chapter arrives, its visual replaces the previous one. The active chapter is whichever text anchor is closest to the viewport centre; chapters are marked before/active/after for styling, though the visible effect is simply the sticky image exchange. A faint architectural sketch bleeds in from the left behind the section.

Chapter one: eyebrow "THE 1920s TO THE 1940s", heading "From advertisement to landmark". Three paragraphs: the carillon began in the 1920s at an earlier shop as a modern attention device; its bronze bells, cast in the late 1920s abroad, were dismantled during the war and hidden on farms to save them from melting; after the war, in 1949, it was installed at the rebuilt house on its present street. Placeholder visual: archival photograph of the early shopfront with bells.

Chapter two: eyebrow "THE 1950s TO TODAY", heading "A new beginning and an architectural vision". Three paragraphs: the building was completely rebuilt in 1955/56 during the reshaping of the city centre; the architect designed the distinctive carillon oriel inspired by a famous Venetian clock tower, deliberately projecting from the streetscape as a landmark; the house became an identity-forming place for a city searching for its new centre after wartime destruction. Placeholder visual: the blue mosaic oriel against the grid facade. Use fictional names for people and places throughout; keep dates and the narrative beats.

## §6 The property — dark facts section

A dark marine section with a photographic background (a sunburst or sky image anchored high, mostly covered by the dark ground) and very deep top padding (about 20rem) so the photograph breathes before content begins; bottom padding about 8rem. White text throughout. Left column (from about column 2, spanning six): gold eyebrow "THE PROPERTY", white serif heading "The house at 22 Lantern Street", two short paragraphs — "The house at 22 Lantern Street is no silent monument of stone. It lives, moves and rings. It tells stories — of merchants, of war and rebuilding, of art and engineering, of pride and identity." — and a gold "Request information" button with the same hover inversion as the hero.

Right column (from about column 9, spanning seven), vertically centred: a stats grid of three columns by two rows with large row gaps. Five facts, each an uppercase muted label above a large serif value: "Year built — 1955/56", "Commercial area — 1,900 m²", "Condition — Well maintained", "Commercial units — 10", "Basement & lift — Present". The sixth cell is empty. Below the grid, a closing line in italic serif: "In a time when cities change ever faster, this house remains a place of continuity — a place where history is not only visible, but audible." followed by a small attribution block with a circular portrait placeholder, a fictional name "Daniel Haller" and "Halloway Estates" beneath it.

## §7 The carillon

Back on the paper background, with another faint sketch bleeding from the left. Two columns. Left (from about column 2, spanning seven): gold eyebrow "THE CARILLON", serif heading "A theatre of bronze, sound & movement", then three paragraphs: the heart of the house is the mechanically controlled spectacle of 26 bronze bells, figures and music, sounding a familiar quarter-hour chime and, on the hour, a central miner figure raising his hammer to strike the great bell as a symbol of the region's industrial past; the figure programme was added step by step between 1958 and 1970, making it a unique narrative artwork in public space; then a lead-in line "Particularly remarkable is the union of different disciplines:" followed by a list with small gold square markers — the blue glass mosaic of the oriel designed by the director of a local art school; the miner figure by a named sculptor (fictionalised); the mechanism combining traditional engineering with electromechanical control, a rare survival of historic playing technology. A final paragraph concludes that the house is therefore of great architectural, technical and art-historical significance.

Right column (from about column 9, spanning seven): a vertical image stack with about 1.2rem gaps — one wide landscape placeholder of the figure group at full column width, then a row of two narrower portrait placeholders (the miner figure; a detail of bells and figures). This stack parallaxes gently against the scroll. Captions, if shown, are small muted sans beneath each placeholder.

## §8 Closing essay and footer

A centred closing section on a narrower measure (row maximum about 960px), faint sketch bleeding from the right: centred gold eyebrow "EXPERIENCE HISTORY", serif heading "A monument that rings!", then the essay in centred or left-aligned body copy repeating the house's refrain — not a silent monument of stone; it lives, moves and rings; stories of merchants, war and rebuilding, art and engineering, pride and identity; a place of continuity where history is audible — ending with the line "And perhaps that is its greatest value: that it makes people pause for a moment — in the middle of the heart of the city."

The footer is deep marine. Overlapping its top, a white contact card (maximum width about 1210px, two equal columns, generous internal padding): left, a placeholder photograph of the house offered for sale filling its column; right, centred text — serif heading "Interested in this unique property?", a paragraph inviting enquiries about the listed townhouse with history, character and future, a gold "Request information" button opening the lightbox, the phone number in large serif, and opening hours "Mon – Fri, 9am – 4pm" in small muted sans. Below the card, the footer proper: a row of small links — "Privacy", "Imprint", "Terms" — a copyright line "© 2026 Halloway House. All rights reserved." in muted paper-white, and a "Back to top ↑" link that smooth-scrolls to the top. Footer link hovers shift colour over 200ms.

## §8A Motion Table

Evidence order used: live CDP animation capture at desktop 1440×900 and mobile 390×844 first, then measured stylesheet values, then script literals. Anything not observed in capture is marked "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration / easing | Evidence |
|---|---|---|---|---|
| Page load, looping | Hero slides (4) | Crossfade with slow zoom settle: opacity 0→1 by 5% of cycle, hold, fade out by 30%; scale 1.08→1.0 while visible; slides offset by 0s/6s/12s/18s delays | 24000ms cycle, infinite, linear cycle timing with ease at each keyframe offset | CDP capture, both viewports (4 slides, delays 0/6000/12000/18000ms) |
| Scroll (hero leaving) | Hero slide layer | Vertical parallax, translating from 0 to 40 percent of its height, scrubbed to scroll from hero top at viewport top | Scroll-scrubbed, linear; no fixed ms | Script literal |
| Scroll past ~60px | Fixed header | Transparent→paper background, padding shrinks, text marine, logo variant swap | 400ms ease (background-color, box-shadow, padding-top, logo colour) | CDP capture (desktop) + script threshold |
| Scroll | History chapters | Right-hand portrait visual sticks at viewport height and crossfades (opacity and visibility) as the active chapter changes; chapter text opacity also transitions, inactive text dimming toward 0.25 | 500ms ease-in-out (opacity, visibility) | CDP capture (desktop) |
| Scroll | Carillon image stack and one further photographic layer | Vertical parallax 0→40 percent, scrubbed, starting when the layer top reaches viewport top | Scroll-scrubbed, linear; no fixed ms | Script literal |
| Whole page | Scroll itself | Smooth interpolated scrolling synchronised with the scroll-trigger system | not recorded | Script (library default) |
| Click "Request information" / "Contact" | Contact lightbox | Fades in; panel rises from 24px below to rest; body scroll locked | 350ms ease (opacity and transform) | Stylesheet |
| Click backdrop / close / Escape | Contact lightbox | Fades out, panel returns down, scroll restored | 350ms ease | Stylesheet + script |
| Click hamburger (mobile) | Mobile menu | Panel slides in from the right over a dimmed backdrop; hamburger morphs to an X (outer bars rotate ±45°, middle fades); scroll locked | Panel 400ms cubic-bezier(0.5, 0, 0.2, 1); outer bars 300ms ease (top and transform), middle bar 200ms ease (opacity); backdrop 350ms ease (opacity) | CDP capture (mobile) |
| Hover | Gold primary buttons | Background and text colours invert (gold→white, white→gold) | 250ms ease (background-color, colour) | CDP capture (mobile) |
| Hover | Plain text links | Opacity fades toward 0.6 and back | 250ms ease (opacity) | CDP capture (desktop) |
| Hover | Nav and footer links | Colour shift | 200ms ease (colour) | CDP capture (mobile) |
| Hover | Mobile hamburger button | Slight scale up to 1.05 | 250ms ease (transform) | CDP capture (mobile) |
| Click "Back to top" | Page | Smooth scroll to top via the smooth-scroll engine | not recorded | Script |
| Anchor nav click | Page | Smooth scroll to section | not recorded | Stylesheet smooth behaviour |

No entrance reveal animations (fade-up on scroll) are specified for text blocks; do not add them. No marquee, no cursor follower, no preloader.

## §9 Contact lightbox

A fixed full-screen lightbox, hidden by opacity and pointer-events until opened. A dimmed marine backdrop; centred panel on the paper background, maximum width 560px, width 90%, padding about 4rem, column layout with 1.5rem gaps. A close "×" at the panel's top corner. Content: gold eyebrow "HALLOWAY ESTATES", serif heading "We look forward to your enquiry", a sentence explaining the historic house is now for sale and inviting personal contact, then a definition-style list of contact rows with small uppercase labels: "Contact — Daniel Haller", "Telephone — +00 000 000 00 0" with "Mon – Fri, 9am – 4pm" beneath, "Email — hello@halloway-house.example", "Website — halloway-estates.example". Opening locks body scroll; closing via backdrop, close button or Escape restores it. The lightbox contains no form.

## §10 Mobile menu

At and below the tablet breakpoint the fixed header disappears. Instead: a circular marine hamburger button (56px, fixed top-right, soft shadow, three white bars) and the mobile logo inside the hero. Tapping the button opens a slide-in panel from the right, width min(85%, 360px), full height, paper background, centred column: logo and wordmark at top, the four nav links stacked in large serif, then a contact block — "We look forward to your enquiry", phone number, and the `.example` email. A dimmed backdrop covers the rest. Tapping a link closes the menu and scrolls to the anchor; backdrop tap or Escape also closes. While open, body scroll is locked and the smooth-scroll engine is paused.

## Responsive

Breakpoints measured in the stylesheet cluster around 1400px, 1200px, 1100px, 992px, 991px, 768px, 767px, 480px and 380px; implement the behaviour, not necessarily every query. Above 992px: full sixteen-column rows, fixed header, sticky history visuals, three-column stats. At and below about 991px: header replaced by hamburger plus hero logo; rows gain 2rem side padding; section padding steps down (12rem→7rem, 9rem→6rem); body type 1.1rem/2.1rem; headings scale (h1 about 3.6rem, h2 about 2.6rem); the quote card shrinks; two-column blocks stack with text first. At and below about 767px: body 1rem/1.8rem, h1 about 2.4rem, section padding 5rem/4rem, stats grid collapses to two columns then one, history visuals become static full-width portrait blocks above or below their chapter text (no sticky), the footer contact card stacks with the photograph on top, lightbox padding tightens to about 2.5rem/1.8rem at 92% width. At 390px wide the hero headline, subtitle and the two hero actions must fit without overlap; the gold button and phone link may stack vertically. Nothing may scroll horizontally at any width; sketch artwork stays clipped behind sections.

## What does not exist

No cookie or consent banner. No contact form, newsletter signup or search. No property listings grid, price, floor plans, energy certificate, map or mortgage calculator — the single property's price is never stated. No testimonials, team page, blog, FAQ or social-media feed. No video, audio player or bell sound effect. No language switcher. No preloader, cursor effect, marquee or scroll-progress bar. The only overlays are the contact lightbox and the mobile menu.

## Build

Build as a single page with semantic landmarks: fixed header, main with hero, statement, house, history, property, carillon and closing sections, footer with contact card, plus the lightbox and mobile menu as dialog-style overlays with correct aria-expanded/aria-hidden handling and Escape-to-close. Use CSS custom properties for the seven palette values and the two font stacks. Implement smooth scrolling with a small library or native smooth behaviour, parallax with a scroll-triggered transform (scrubbed, linear, 0→40 percent on the three photographic layers), the hero cycle with CSS keyframes exactly as tabled, and the sticky history with position sticky plus a scroll listener marking the chapter nearest viewport centre. All photographs are labelled placeholder boxes at the stated aspect ratios. Anchor ids: house, history, property, carillon. Keep total custom JavaScript small and dependency-light; everything must work with JavaScript disabled except the lightbox, mobile menu and parallax, and content must remain fully readable in that case.

## Verify

Check at 1440×900 and 390×844. Hero fills the viewport, slides crossfade on a 24-second cycle with six-second offsets, headline and both actions are legible over every slide. Header is transparent at top and solid paper with marine text after scrolling past about 60px. History visuals stick and exchange between the two chapters on desktop and stack statically on mobile. Stats show five facts in a 3×2 grid with one empty cell on desktop. Lightbox opens from every "Request information" button and the header Contact link, closes via backdrop, × and Escape, and locks scroll while open. Mobile menu slides in, morphs its icon, and closes on link tap. No horizontal scrollbar at either size. No real names, addresses, phone numbers or domains appear anywhere; the only email and website shown use `.example`. Reduced-motion preference stops the hero cycle and parallax.
