---
title: Crimson Orbit — Boutique Digital Studio
sourceUrl: https://www.svz.io/
siteType: Agency
author: tole
tags: dark, agency, marquee, editorial, portfolio
---

# Crimson Orbit — Boutique Digital Studio

## Role

You are an expert front-end designer and developer building a single-page marketing site for Crimson Orbit, a fictional boutique digital studio. Work like a design engineer who cares about typographic scale, rhythm, and restraint: the page is mostly near-black, the type does the shouting, and a single coral-red accent does the pointing. Recreate the structure, proportions, and motion character described below faithfully, with all copy invented for this fictional studio. Do not copy any real studio's name, clients, people, project titles, or wording.

## Goal

Produce one long, dark, editorial homepage that sells a small specialist studio to ambitious technology brands. A visitor should, in order: meet a giant mixed-type hero headline floating over dark geometric shapes and coral-red circles; read a large manifesto statement; see five selected projects; jump through a link hub; absorb proof in the form of investor-backed client totals; pass a testimonials marquee; open a highlighted case study; skim four insight articles; scan three collapsed FAQs; browse a thirteen-entry wall of praise; and land on a big footer call to action. The whole page should feel like a poster that happens to scroll — oversized condensed headlines, small uppercase labels, hairline dividers, charcoal panels, and very little decoration beyond geometry and one accent colour.

## Rules

- Build a single self-contained page. Semantic HTML, modern CSS, and a small amount of vanilla JavaScript for scroll-linked motion and the mobile menu are enough; no framework is required.
- Every brand, person, company, project, and sentence on the page is fictional and written for Crimson Orbit. Contact details use the `.example` domain only, for example hello@crimsonorbit.example. Internal links may point to in-page anchors.
- Use placeholder media boxes everywhere imagery would sit: flat charcoal or light-grey panels with a small uppercase caption describing the intended image, such as "Project still — placeholder". Never hotlink stock photography or real client artwork.
- Do not build a cookie or consent banner of any kind.
- Do not invent animation timings. Use exactly the durations, delays, and easings given in the motion table; where the table says "not recorded", keep the effect subtle and scroll-linked without claiming a measured duration, or leave that element static.
- Keep the palette to the measured values in §1. Do not introduce extra hues; derive tints and shades by opacity over the near-black ground.
- Type is described by character, not by proprietary family name. Choose freely licensed or system faces that match the described character.
- The page must remain fully readable with JavaScript disabled: manifesto text, FAQ questions, testimonials, and project rows are real text in the document, never canvas-drawn.
- Respect `prefers-reduced-motion`: stop marquees, parallax, and word reveals, and show all content in its final state.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no others:

- Near-black ground: `#080808` — the page background, header bar, and hero field.
- Charcoal panel: `#131313` — raised cards, hub panels, project stills, and FAQ rows sitting on the ground.
- Deep panel edge: `#171717` — secondary panels and the geometric hero shapes, one step lighter than the ground so silhouettes read without outlines.
- Coral red: `#ff4848` — the primary accent: hero circles, arrows, index numerals, hover fills, and the repeated call-to-action strip text.
- Signal red: `#fe1e34` — a hotter red reserved for the smallest emphases: the ®-style year marks, active states, and the dot in the wordmark.
- Warm off-white: `#f3efef` — headline and body text on dark, and the fill of the occasional light panel.
- Mid grey: `#969292` — secondary text, captions, hairlines at reduced opacity, and placeholder labels.

Light sections, where they occur, invert to the warm off-white as ground with near-black text; keep them brief so the page stays predominantly dark.

Type character:

- Display headlines: a very large, bold, condensed sans-serif, tight line-height (around 0.95), slight negative letter-spacing, mostly uppercase. Headlines run edge to edge and may break across two or three lines with deliberate ragged alignment.
- Mixed-type device: inside the biggest headlines, selected words switch to a light italic serif at a similar optical size, lowercase, creating a deliberate clash between the condensed sans and an elegant editorial serif. This contrast is the studio's signature — use it in the hero, the manifesto lead-in, and the footer call to action, but not in ordinary section headings.
- Labels and eyebrows: small uppercase sans-serif, wide letter-spacing, regular-to-medium weight. Used for navigation, capability words, tags, captions, and strip text.
- Body text: small regular sans-serif, comfortable line-height around 1.5, mostly in off-white at reduced opacity or mid grey.
- Numerals in the investor block are set in the display face at large size; years and counts elsewhere use the label style.

Spacing follows an editorial grid: generous side margins on desktop, sections separated by large vertical gaps and occasional hairline rules in mid grey at low opacity. Corners are mostly square or only slightly rounded; pills are reserved for small tags and the header call-to-action buttons.

## §2 Header and call-to-action strip

A slim black header bar sits at the top, containing the wordmark "CRIMSON ORBIT®" at the left in the label style with the signal-red dot, a centred navigation of six links — Capabilities, Enterprise, Projects, FAQs, About, Blog — and two pill buttons at the right: "DISCOVERY CALL" and "GET STARTED". A "MENU" label with a two-bar toggle icon is present for the overlay navigation described in the motion table; on wide screens the inline navigation is primary, on narrow screens the toggle takes over. The header is visually quiet: no shadow, just a hairline beneath it once the page scrolls.

Directly associated with the header is a repeating strip whose items read "DISCOVERY CALL →" in coral red on near-black, set in the label style. The strip is a seamless horizontal marquee: duplicate the item list so the loop never shows a seam, and translate the track by exactly one list width per cycle. Its measured timing is in the motion table (20,000 ms, linear, infinite). The strip may sit above the hero or dock beneath the header; either way it should read as a ticker, not a banner advertisement. Pause it on hover and under reduced-motion preferences.

## §3 Hero

The hero fills the first viewport. Behind the text, giant dark geometric shapes — broad rectangles, a large disc, and diagonal slabs in `#171717` against the `#080808` ground — overlap at low contrast, punctuated by two or three solid coral-red circles of differing sizes placed off-grid, one cropped by the viewport edge. The shapes and circles drift at slightly different rates as the visitor scrolls, a gentle parallax; the exact scroll-linked timing is not recorded, so tie movement directly to scroll position with no easing claims.

The headline is the largest type on the page, mixed-type in the studio manner, for example: a lowercase italic serif "shaping" followed by condensed uppercase "DIGITAL WORLDS", then italic serif "for the" and uppercase "BRANDS OF TOMORROW". Three lines maximum, left-aligned, occupying most of the width. Beneath it, a prompt line in the label style reads "STEP INSIDE →" (invent equivalent wording), and below that a row of six capability words separated by generous space: STRATEGY, BRAND, DESIGN, DEVELOPMENT, PRODUCTION, GROWTH. A location line in small grey text sits at the hero's foot, naming a fictional studio city, for example "Based in Mar Vista, California" — do not add a live clock readout; a static location line is the whole element. There is no loader, intro gate, or hero video; the hero is simply there on arrival, with at most a quiet fade of the headline words.

## §4 Manifesto and capabilities link

Next, a large manifesto statement set at near-display size, regular weight, off-white, spanning most of the column width across many lines. Write six to eight sentences in the studio's voice covering, in order: a small specialist team where engineering and craft meet; strategy setting direction and intent; brand identity built to last across channels; design giving every pixel purpose; full-stack engineering turning concepts into absorbing online worlds; production capturing feeling and story; and growth support that measures, refines, and scales. As the visitor scrolls through the block, the words brighten one by one from mid grey to off-white, a word-by-word reveal tied to scroll progress. The reveal timing is not recorded — drive it from scroll position so the last word completes as the block leaves the centre of the viewport, and ensure the full text is present and readable without JavaScript.

Immediately after the manifesto, a single oversized link line reads "SEE WHAT WE CAN DO" (or equivalent invented wording) in the display face with a coral-red arrow, acting as the gateway to the capabilities story. Give it the button hover treatment from the motion table: colour and background cross-fade over 600 ms.

## §5 Selected projects

Five project rows follow, each a full-width band separated by hairlines. Each row pairs a large placeholder still panel (charcoal box, captioned, roughly 16:10) with the project name in the display face and a year mark in signal red, for example "Northbeam Health ®2025". Invent five fictional clients spanning sectors — an AI assistant company, a media-technology platform, a snack brand, a security firm, and a nonprofit foundation make a good spread — with years between 2024 and 2025. Rows alternate subtly in alignment so the list feels composed rather than templated, but keep one consistent row anatomy: index numeral in coral red, name, sector label in grey uppercase, year. Hovering a row may lift the still panel's brightness slightly; no measured hover timing exists for the rows themselves, so keep any such change within the 600 ms button-style cross-fade or omit it. The rows are links to in-page anchors; there are no separate case-study pages in this build.

## §6 The hub

A section headed "THE HUB" in the display face contains five link panels in a grid — two columns on desktop with the fifth spanning, collapsing to one column on mobile. The panels are charcoal `#131313` rectangles with a large label, a one-line description in grey, and a coral-red arrow in a corner. Label them, in order: PORTFOLIO, CAPABILITIES, How we work, CULTURE, and CRIMSON ORBIT FOR ENTERPRISE. Each panel is a link; on hover its background and text cross-fade using the measured 600 ms ease, and the arrow's chip uses the faster 300 ms treatment. Keep panel text short so the grid reads as a directory, not as five essays.

## §7 Investor-backed clients

A proof section opens with a heading along the lines of "The teams we back are funded by fifty-plus leading venture firms" (invented wording, display face, two lines). Beneath it, four stat blocks in a row: a huge display numeral — $12B, $14B, $8B, $4B — each with a caption such as "7 portfolio companies supported", "9 portfolio companies supported", "5 portfolio companies supported", "7 portfolio companies supported" respectively. Hairlines separate the blocks. A text link beneath invites the visitor to meet every investor the studio supports. These figures are part of the fictional brief; present them plainly without logos, since real investor marks must not appear. If logos are wanted, use grey placeholder wordmarks with invented firm names in the label style.

## §8 Testimonials strip and case-study highlight

A full-width marquee strip repeats the single word "TESTIMONIALS" in outlined or off-white display type, scrolling continuously. Unlike the header ticker, this strip's timing is not recorded — choose a slow, even pace, duplicate content for a seamless loop, and do not claim a measured duration. It acts as a divider with attitude between the proof section and what follows.

Below it, a case-study highlight: a wide placeholder panel (the largest media box on the page) beside or above a heading about empowering a fictional foundation, two sentences of summary, and a "READ CASE STUDY" pill button with the 600 ms hover cross-fade and a 300 ms arrow chip. Keep the layout asymmetric — panel bleeding toward one edge, text column narrower — to break the grid rhythm before the blog cards.

## §9 Insight articles

Under a heading such as "Latest articles", four article cards in a row on desktop (two-by-two on tablet, stacked on mobile). Each card: a placeholder still, a small coral-red tag reading "INSIGHT", a two-line invented headline, and a grey date or read-time line. Suitable invented topics: how an AI prototype already behaves like a business system; a security checklist for sites after a certificate incident; hardening a CMS against shell uploads; and why AI search engines know a studio's name but rarely recommend it. A text link below the grid leads to all articles. Cards are links; hover treatment stays within the measured cross-fades.

## §10 FAQs

A heading invites questions, followed by three collapsed FAQ rows. Each row shows an invented question — which platforms leading web studios build on; whether the studio works with international or remote teams; how long a typical web design project takes — with a "+" mark at the right. Rows are charcoal panels with hairline separation. The expand behaviour's timing was measured in rendered capture: the card's transform and opacity transition over 200 ms with ease, settling from a very slight scale-down and reduced opacity (around 0.75) to full. Implement the accordion so opening and closing a row uses that 200 ms ease on transform and opacity, write short invented answers, and keep only the question text visible when collapsed. Keyboard users must be able to toggle rows with Enter or Space, with `aria-expanded` kept truthful.

## §11 Wall of fame

Headed "WALL OF FAME" in the display face, this is a list of thirteen short testimonials. Each entry: a one-sentence invented quote summary in off-white, then the author's invented name, role, and fictional company in grey label style — marketing heads, founders, product leaders, an art director, a chief executive; companies across search, travel, ocean data, foundations, consumer brands, developer tools, security, and health. Present them as a clean stacked list or two-column masonry of charcoal cards; a subtle drag-to-scroll affordance is optional and its timing is not recorded, so a plain, fully readable list is equally faithful. Do not reproduce any real person's name or any real quotation. Thirteen entries exactly — the abundance is the point.

## §12 Footer call to action

The page closes with a giant mixed-type heading, for example condensed uppercase "BRIDGING THE GAP" woven with italic serif "between technology and artistry" (invent equivalent wording in the same spirit). Beneath it, a large "DISCOVERY CALL" pill button with the measured hover cross-fade, the contact address hello@crimsonorbit.example in the label style, and a footer navigation repeating the six header links. Social links are plain text labels (for example "Instagram" and "LinkedIn" as platform names, pointing to in-page anchors). The final line is a small grey copyright notice for the fictional studio with a year range. No sitemap columns, no newsletter form, no cookie notice — the footer stays as spare as the header.

## §8A Motion Table

Evidence order: rendered capture first, then measured stylesheet values, then script literals, then live impression. Durations below are the rendered, measured values; "not recorded" means the effect exists but no trustworthy timing was captured, so none may be invented.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Call-to-action colour cross-fade | Hover / focus | Pill buttons and large link lines (colour + background-color) | 600 ms | 0 ms | ease | Rendered capture, repeated many times on desktop |
| 2 | Arrow-chip cross-fade | Hover / focus | Small circular arrow chips inside buttons and panels (colour + background-color) | 300 ms | 0 ms | ease | Rendered capture, repeated on desktop |
| 3 | Custom cursor fade | Pointer move | Small cursor follower dot (opacity) | 200 ms | 0 ms | ease | Rendered capture on desktop; omit the follower entirely on touch devices |
| 4 | FAQ card settle | Click / tap toggle | FAQ row card (transform + opacity, from slight scale-down and ~0.75 opacity to full) | 200 ms | 0 ms | ease | Rendered capture on both desktop and mobile |
| 5 | Header ticker marquee | On load, infinite | "DISCOVERY CALL →" strip track (translateX to −100% of one list width) | 20,000 ms | 0 ms | linear | Rendered capture on mobile; runs continuously once started |
| 6 | Menu toggle bars | Click / tap | Two-bar menu icon (transform into a close glyph) | 600 ms | 0 ms | cubic-bezier(0.65, 0, 0, 1) | Rendered capture on mobile, repeated |
| 7 | Menu items stagger in | Menu open | Overlay navigation items (transform + opacity) | 600 ms | 50–300 ms, staggered per item | cubic-bezier(0.625, 0.05, 0, 1) | Rendered capture on mobile |
| 8 | Menu panel expand | Menu open | Overlay container (grid-template-rows) | 600 ms | 0 ms | cubic-bezier(0.625, 0, 0, 1) | Rendered capture on mobile |
| 9 | Menu backdrop fade | Menu open | Dark backdrop behind overlay (opacity + visibility) | 700 ms | 0 ms | cubic-bezier(0.5, 0.5, 0, 1) | Rendered capture on mobile |
| 10 | Hero shapes parallax | Scroll | Geometric shapes and coral-red circles | not recorded | not recorded | not recorded | Observed live impression only; scroll-linked, no measured timing |
| 11 | Manifesto word reveal | Scroll | Manifesto words brightening in sequence | not recorded | not recorded | not recorded | Observed live impression only; scroll-linked, no measured timing |
| 12 | Testimonials strip marquee | On load | Repeated "TESTIMONIALS" strip | not recorded | not recorded | not recorded | Observed live impression only; pace unmeasured |
| 13 | Wall-of-fame drag | Drag | Testimonial list | not recorded | not recorded | not recorded | Optional; a static readable list is acceptable |

Notes on applying the table: rows 1–9 are exact — implement those durations, delays, and easings literally. Rows 10–13 must not be given invented millisecond values in code comments or documentation; drive them from scroll position or a plainly-chosen loop and describe them as unmeasured. There is no page loader, no intro gate, and no autoplaying video anywhere in the design. Hovering ordinary navigation links produced no dramatic change, so keep nav hover to a simple colour shift within row 1's timing or none at all.

## Responsive

Only two viewports were verified in rendered capture: desktop at 1440×900 and mobile at 390×844. Design fluidly between and beyond them, but claim fidelity only for those two sizes.

At 1440×900: the header shows inline navigation and both pill buttons; the hero headline spans most of the width in three lines with shapes and circles bleeding off-edge; projects, hub panels, stat blocks, and article cards use their multi-column arrangements; the manifesto column is wide with large type.

At 390×844: the inline navigation gives way to the MENU toggle, and the overlay navigation becomes the primary wayfinding — this is where motion rows 6–9 apply, including the 50–300 ms item stagger. The hero headline stacks taller with the same mixed-type device; capability words wrap into two rows; project rows, hub panels, stat blocks, article cards, and testimonials collapse to a single column; the ticker strip and testimonials marquee keep running at the same measured pace. Touch targets for buttons, FAQ rows, and the menu toggle stay at least 44 px tall. Nothing may overflow horizontally except the intentional marquee tracks and cropped hero geometry, both clipped by their containers.

Intermediate widths are unobserved: use sensible breakpoints so grids step down gracefully, but do not present any tablet layout as measured or canonical.

## What does not exist

- No cookie or consent banner, in any language, at any scroll depth.
- No loader, preloader, intro gate, or "enter" splash screen; the hero is immediate.
- No autoplaying background video, hero film, or showreel embed; media are placeholder stills.
- No contact form, newsletter signup, or input fields of any kind; contact is a `.example` email link and call-to-action buttons.
- No live clock or local-time readout beside the location line.
- No separate Projects page, case-study pages, blog index, or article pages in this build — one homepage only, with in-page anchors.
- No client or investor logos from real companies; placeholder wordmarks with invented names only.
- No real people's names, roles at real companies, or genuine quotations in the testimonials.
- No lightbox, gallery viewer, carousel, or slider; the wall of fame is a list, not a slideshow.
- No chat widget, popup, exit-intent modal, or announcement bar beyond the header ticker strip.
- No search, filtering, sorting, or pagination controls.
- No custom scrollbar styling requirement and no scroll-jacking: native scrolling throughout, with parallax as decoration only.

## Build

Build one self-contained page: semantic landmarks (`header`, `main`, `section`, `footer`), a single stylesheet, and a small script for the menu overlay, FAQ accordion, scroll-linked parallax, and manifesto reveal. Use CSS custom properties for the seven measured colours and reuse them everywhere; any additional tone must be an opacity of an existing colour over the ground. Implement the marquee tracks by duplicating list content in markup (marked `aria-hidden` on the duplicate) and animating translateX from 0 to −50% of the doubled track, which equals one list width; the header ticker's cycle is exactly 20,000 ms linear infinite. Menu overlay markup lives in the header, hidden by the grid-template-rows technique so row 8's transition can run, with the backdrop as a sibling element for row 9. FAQ answers are present in the document and revealed by toggling a class that runs row 4's 200 ms ease. Placeholder media boxes carry a caption and a subtle diagonal or grid texture in charcoal so the layout reads as designed, not broken. All interactive elements are real links or buttons with visible focus states in coral red. Honour `prefers-reduced-motion` by disabling marquees, parallax, and reveals while keeping every word visible.

## Verify

Before calling the build done, check each of the following at 1440×900 and 390×844:

1. The hero headline uses the mixed condensed-sans and italic-serif device, sits over dark geometry with coral-red circles, and is fully visible without scrolling or clicking anything.
2. The header ticker loops seamlessly at a 20,000 ms linear cycle with no visible seam or jump, and pauses under reduced-motion settings.
3. Button and large-link hovers cross-fade over 600 ms ease; arrow chips over 300 ms ease; no other hover timing appears anywhere.
4. The mobile menu opens with the 600 ms bar morph, 600 ms panel expand, 700 ms backdrop fade, and items staggering in with 50–300 ms delays, all with the specified cubic-bezier easings; it closes cleanly and returns focus to the toggle.
5. Each FAQ row toggles with the 200 ms ease transform-and-opacity settle, updates `aria-expanded`, and works from the keyboard.
6. The manifesto is complete, readable text with JavaScript disabled, and brightens word by word on scroll when JavaScript is enabled.
7. Counts match the brief exactly: six navigation links, six capability words, five projects, five hub panels, four stat blocks, four article cards, three FAQs, thirteen testimonials.
8. Only the seven measured hex values appear in the stylesheet; no extra hues, no proprietary font names, and no real brand, client, or person is named anywhere.
9. The only contact address uses the `.example` domain, all media are captioned placeholder boxes, and no cookie banner, form, video, loader, or live clock exists.
10. No horizontal scrollbar appears at either verified viewport, text contrast on the near-black ground stays legible, and the page remains fully usable with reduced motion enabled.
