---
title: Menu Pattern Vault
sourceUrl: https://nav.supply/
siteType: Tech & SaaS
author: tole
tags: menus, patterns, library, dark, index
---

# Menu Pattern Vault

## Role

You are a senior front-end engineer rebuilding a single-page pattern library for website menus as a faithful, self-contained web page. Work from this specification alone. Recreate the near-black stage, the oversized lowercase display word in the hero, the mirrored decorative wave panels at the hero edges, the quiet count line, and the long two-column index of fourteen menu patterns, each pairing a text entry with a wide preview still or loop placeholder and small blue action links. All brand names, people, products, and copy in this specification are fictional placeholders: use them exactly as written and do not substitute real-world names.

## Goal

Build one long scrolling page for a fictional resource called "Menu Pattern Vault", a free library of reusable website-menu patterns maintained by a fictional designer, "Tomas Hale". The page should feel like a dark showroom wall: almost everything is black, white, and one electric blue, type is small and calm except for one enormous word, and the pattern previews carry all of the visual energy. The result is a single HTML file with embedded CSS and JavaScript, no build step, no external fonts, no external images, and no network requests of any kind.

## Rules

- One page only. Pattern demo and video actions may point to in-page anchors or to placeholder destinations ending in `.example`; never link to a real external site.
- Every preview still and loop is a labelled placeholder box: a dark rounded rectangle carrying a short centred label such as "Preview still — Centered Pop-out" or "Loop placeholder — Mobile Menu". Do not hotlink, embed, or generate photographic media, and do not use real video elements with external sources.
- Email addresses and profile links use the `.example` suffix only, for example `hello@menupatternvault.example`.
- Colour comes only from the measured palette in section 1. Do not introduce extra accent colours, coloured gradients, or tinted surfaces. The only gradients permitted are the black fade masks over the hero wave panels described later.
- Typography uses two characters only: a clean grotesque sans-serif for everything functional, and a high-contrast display face reserved for the single giant hero word. No other display treatment, no italics for emphasis, no uppercase eyebrow labels.
- No cookie banner, consent dialog, newsletter modal, chat widget, search overlay, or pop-up of any kind.
- No cards with shadows, no pills, no badges. Preview boxes have a modest 10px corner radius and a faint translucent white fill; that is the only rounding on the page.
- Motion must follow the measured durations in the motion table. Where a duration is marked "not recorded", choose a restrained equivalent and do not present it as measured. Never invent a millisecond figure and claim it was observed.
- Respect `prefers-reduced-motion`: show the hero wave panels at full opacity immediately and remove the link colour transition.
- The page must work with JavaScript disabled for reading: all fourteen pattern entries, their labels, and their action links present in the markup, with nothing hidden behind a script-driven reveal.

# Replica Specification

## §1 Palette and type

The palette is a black stage with white type and one blue. The page background and the hero wave panels are plain black `#000`. Primary text is plain white `#fff`. Secondary text — pattern metadata, separators, and the quieter half of each entry — is white at half opacity, `rgba(255, 255, 255, 0.5)`. Preview placeholder wells are white at eight percent opacity, `rgba(255, 255, 255, 0.08)`, over the black, with their labels in the half-opacity white. The single accent is an electric blue `#09f`, used exclusively for the small "Demo" and "Video" action links beside each pattern title and for nothing else: no blue buttons, no blue headings, no blue rules. A mid grey, described in words only, appears in a handful of muted footer marks. That is the complete colour vocabulary: `#000`, `#fff`, `#09f`, half-opacity white, and eight-percent white. Nothing else.

Functional type is a neutral grotesque sans-serif in regular weight, set at a 16px base with a 1.1 line-height for entry text and 1.15 for slightly larger lines. Pattern titles and the hero tagline sit around 24px on desktop; small metadata sits around 16px to 18px. Letter-spacing is tight only on the giant word, about -0.04em; body text keeps normal spacing. The giant hero word is the one exception to every rule: a high-contrast display face with bracketed serifs and a fashion-editorial character, lowercase, set at roughly 526px on a wide desktop so the four-letter word spans most of the viewport width, line-height exactly 1. It scales down fluidly with the viewport rather than stepping at breakpoints, remaining the dominant object on the page at every size. Links inherit white except the blue actions; underlines are absent at rest. Lists have no bullets and no indent.

Layout rhythm is built from a 20px gutter unit: page side padding of 20px, gaps of 20px between columns and entries, section padding in multiples of 20px up to 100px at the hero, and a content column capped near 1200px on wide screens. Preview boxes are wide rectangles, about 570px across on desktop, with a 10px radius.

## §2 Top bar

A slim top bar sits over the black stage at the very top of the page, full width, with 20px side padding and a height in the low tens of pixels. On the left is a small square logo placeholder box, roughly 16px to 24px, in white, acting as the home link. The bar carries no menu of its own — fittingly, the library of menus has almost no chrome — no search field, no sign-in button, no call to action. On the right, at most a small muted mark. The bar is static in the measured layout rather than a heavy fixed header; if you make it sticky, keep it transparent over black with no border, no blur panel, and no shadow, and do not describe stickiness as observed. Its links use the standard 200ms colour transition described in the motion table.

## §3 Hero: giant word, tagline, and wave panels

The hero occupies at least the full viewport height on desktop. Two decorative wave panels flank it, one at the left edge and one at the right, mirror images of each other: the right panel is flipped both horizontally and vertically relative to the left. Each panel is a black rectangle containing a fine, pale sine-wave line drawing — implement it as an inline SVG path or a small canvas-free SVG pattern of stacked horizontal sine curves — masked by a vertical black gradient that fades the drawing out toward the top and bottom edges, so the waves dissolve into the stage. The panels begin at near-zero opacity (measured initial opacity 0.001, inside a 1200px perspective wrapper) and fade in over 2000ms with the page's signature easing when the page loads; that fade is the hero's only entrance motion. The panels are decorative: mark them aria-hidden, keep them pointer-transparent, and never let them overlap the tagline text on narrow screens — on mobile they shrink to slim edge strips or sit behind the type at reduced presence.

Centred in the hero, the giant lowercase display word reads "menus" — five letters in this fictional version, set as large as the viewport allows, white on black, tight -0.04em spacing, line-height 1. Above or beside it, in small sans-serif, sits a year mark, "2026", and the library name in plain text, "Menu Pattern Vault". Beneath the giant word, the tagline in roughly 24px white sans-serif reads: "High-quality menu patterns for your websites. Made by Tomas Hale." The designer's name is a white link to a `.example` profile placeholder. Nothing else competes: no button, no email field, no scroll arrow, no statistics row in the hero itself. The composition is one enormous word, one sentence, and the two dissolving wave panels.

## §4 Count line

Directly under the hero, a quiet count line states the size of the library in the same calm sans-serif: the library name repeated small, then "14 Patterns" and "08 Videos", separated by generous space rather than dividers, dots, or badges. The numbers use a leading zero on the video count, exactly as written. This line is the transition from showroom to index: it tells the visitor the whole catalogue fits on this one page. Keep it left-aligned with the entry column, 20px side padding, and modest vertical padding — about 20px above and 40px below — so the first pattern entry follows without ceremony. No filter chips, no sort control, and no search box accompany it; the catalogue is short enough to read whole.

## §5 Pattern index: overall structure

The body of the page is a single index of fourteen pattern entries in a fixed curated order. On desktop each entry is a two-column row inside the roughly 1200px content column: the text block on the left, the wide preview placeholder on the right, separated by a 20px gap, entries stacked with consistent vertical rhythm and hairline-free separation — whitespace and the preview boxes themselves divide the rows. The preview column is the wider presence, its boxes about 570px across with a 10px radius and the eight-percent white fill. Some previews are stills and some are loops; in this build both are labelled placeholder boxes, loop boxes carrying a small "Loop" note in their label. Roughly half the entries have a loop, matching the "08 Videos" count. On mobile the rows collapse to one column: title and actions first, preview box full-width beneath, and the page grows taller — measured page height is about 4585px at 1440×900 and about 5284px at 390×844, so expect a long, calm scroll in both cases.

Entries do not animate in on scroll in any way that was recorded: no stagger, no rise, no fade was observed for the rows during rendered capture, which scrolled the full page in both viewports. Keep them simply present. Hovering an entry does not lift, scale, or shadow it; the only hover response on the page is the colour transition on links.

## §6 Pattern entry anatomy

Each entry's text block contains exactly three elements. First, the pattern title in white sans-serif at about 24px, regular weight, line-height 1.1 — for example "Centered Pop-out". Second, on the same line or the line directly beneath, the action links in electric blue `#09f` at body size: "Demo" for every pattern, and, where a walkthrough exists, a middle-dot separator, "·", in half-opacity white, then "Video", with a comma used as the separator in some entries' punctuation. Both actions are plain text links, no underline at rest, no arrow glyph, no button chrome. Third, nothing: no description paragraph, no difficulty rating, no tag row, no date. The restraint is the design — a name, one or two blue words, and a preview.

The fourteen fictional entries, in order, are: Centered Pop-out (Demo, Video); Simple Dropdowns (Demo, Video); Dropdowns to Accordion (Demo, Video); Nested Dropdowns (Demo, Video); Desktop Menu (Demo, Video); Mobile Menu (Demo, Video); Side Scroll (Demo, Video); Appear on Scroll (Demo, Video); Circular Overlay (Demo only); Fixed Popover (Demo only); Full Overlay (Demo only); Sliding Sidebar (Demo only); Mobile Menu Transitions (Demo, Video); Expand at Top (Demo only). That gives fourteen demos and eight videos, matching the count line. Every Demo and Video destination is a placeholder ending in `.example`, distinct per entry, for example `https://centered-popout.menupatternvault.example`. Preview labels repeat the title, for example "Preview still — Circular Overlay" or "Loop placeholder — Side Scroll", centred in half-opacity white inside the box.

## §7 Footer

The page ends as quietly as it began. After the last entry, a footer zone with generous top padding — up to 100px — carries a single credit line in white sans-serif: "By Tomas Hale", linking to the same `.example` profile placeholder as the hero tagline, accompanied by a small square logo placeholder box like the one in the top bar. A final muted line in mid grey may carry a short platform credit in words, for example "Built with a website builder", set small. There is no sitemap, no newsletter form, no social icon row, no legal small print, no back-to-top button, and no second call to action. The credit line is the footer.

## §8 Link behaviour everywhere

Every link on the page — the logo mark, the designer's name, the fourteen Demo links, the eight Video links, and the footer credit — shares one behaviour: a colour transition of 200ms with the signature easing `cubic-bezier(0.44, 0, 0.56, 1)`. White links shift in colour on hover and focus; blue action links shift likewise. The exact hover colour values were not recorded, so choose a restrained shift — white toward half-opacity white, blue toward white — and do not present the chosen values as measured. This 200ms colour transition is, by count, the most frequent motion on the page: rendered capture recorded it repeatedly as links were hovered in both viewports. Focus states must be at least as visible as hover states: keep the colour shift and add a visible outline in white or blue for keyboard users, since colour alone is a weak focus indicator on black.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is marked "not recorded" and must not be quoted as measured. Rendered capture of the homepage recorded, on desktop, 27 raw animation events of which 19 were genuine started animations with duration above zero (12 link colour transitions, 6 reports of the two hero wave-panel fades including re-reports of the finished animations, and 1 long linear animation on a wave panel), and on mobile 78 raw events of which 55 were genuine (50 link colour transitions, 4 wave-panel fades, and 1 long linear animation). The remainder were cancellations and zero-duration artifacts, excluded from the genuine counts. No click targets and no intro-gate targets were exercised in either viewport — the page has no non-anchor buttons to click — and no consent or cookie control exists on the page and none was clicked. No loader or spinner artifact contributed to the counts. The measured stylesheets contain no CSS keyframe animations and only one declared duration family; the script literals contain no motion timings.

| Element / trigger | Effect | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|
| Hero wave panels, left and right, on page load | Opacity fade from 0.001 to full, inside a 1200px perspective wrapper; right panel mirrored | 2000ms | None recorded | cubic-bezier(0.44, 0, 0.56, 1) | Rendered capture in both viewports (script-driven animations on both panels) plus measured initial opacity |
| Hero wave panel, long linear animation | A single 10000ms linear script animation on one wave panel, cancelled almost immediately and replaced by the 2000ms fade | 10000ms declared, cancelled at start | None | Linear | Rendered capture, one instance per viewport; treat as an entrance-setup artifact, do not reproduce as visible motion |
| Any link, hover or focus (logo, designer name, Demo, Video, footer credit) | Colour transition | 200ms | None | cubic-bezier(0.44, 0, 0.56, 1) | Rendered capture: 12 instances desktop, 50 mobile, all colour transitions on anchor elements |
| Pattern entries entering the viewport on scroll | No entrance effect observed during full-page scroll capture | Not recorded | Not recorded | Not recorded | Absence in rendered capture in both viewports; keep entries static |
| Preview placeholder hover | No scale, lift, or shadow observed | Not recorded | Not recorded | Not recorded | Absence in rendered capture across 47 desktop and 40 mobile hover targets |
| Loop previews | Looping preview motion inside the box | Not recorded | Not recorded | Not recorded | Media replaced by labelled placeholders in this build; no timing measured |
| Page scroll | Ordinary document scroll, no pinning or scroll-jacking observed | Not recorded | None | Not applicable | Rendered capture scrolled the full measured height in both viewports |

There are no looping ambient animations, no parallax, no marquee, no cursor follower, and no scroll-triggered pinning anywhere in the evidence. The motion vocabulary is exactly two things: a slow two-second fade of the hero wave panels, and a 200ms colour shift on links, both sharing the same easing curve. If your implementation adds anything beyond the table, keep it invisible to a casual visitor and never describe it as part of the original.

## Responsive

Three measured breakpoint bands govern the page: wide at 1400px and above, medium from 810px to 1399px, and narrow from 300px to 809px, with a final guard below 300px. In the wide and medium bands the content column caps near 1200px, entries are two-column rows with preview boxes about 570px wide, the giant word sits near its full 526px scale, and the wave panels flank the hero at full presence. In the narrow band entries collapse to a single column — title and blue actions above a full-width preview box — side padding stays at 20px, the giant word scales down fluidly with viewport width while remaining the largest object on screen, the tagline wraps to two or three lines, and the wave panels narrow to edge strips behind the type. The count line keeps its three items on one line if they fit and wraps gracefully if they do not. Hover colour transitions apply at every size but must not be the only affordance on touch: Demo and Video links keep their blue colour and generous tap spacing. The page must remain legible from 320px to ultrawide with no horizontal scrolling; preview boxes use max-width 100 percent and the giant word uses a viewport-relative size with an upper cap.

## What does not exist

There is no search, no filtering, no sorting, no category tabs, no pricing, no checkout, no account system, no testimonial, no client logo wall, no blog feed, no newsletter form, no contact form, no map, no social icon row, no cookie banner, no chat widget, no back-to-top button, no pagination, and no footer sitemap. There are no pattern descriptions, no difficulty ratings, no tag pills, and no dates on entries. There is no light mode and no theme toggle; the stage is always black. There are no keyframe animations, no ambient loops, no parallax, and no scroll-triggered pinning. Do not add any of these.

## Build

Produce a single self-contained HTML file. Use semantic landmarks: a slim header for the top bar, a hero section, a main containing the count line and an ordered list of the fourteen pattern entries, and a footer with the credit line. Define the palette as CSS custom properties: black background, white text, half-opacity white secondary, eight-percent white wells, and the blue accent. Draw the wave panels as inline SVG sine-curve stacks with a black gradient mask, the right panel mirrored with a transform, both aria-hidden and pointer-transparent. Implement the hero fade with a CSS transition or a script-driven animation of exactly 2000ms and the signature easing, starting from opacity 0.001, and skip it entirely under `prefers-reduced-motion` or when JavaScript is disabled, showing full opacity. Set the giant word with a viewport-relative font size capped near 526px, in a high-contrast display serif character from the local system stack. Give every link the 200ms colour transition with the signature easing. All preview boxes are divs with centred labels and a 10px radius; loop placeholders are divs too, labelled as loops, with no media element required. No external requests: no webfonts, no images, no analytics, no libraries.

## Verify

Check the following before considering the build done. At 1440×900 the hero fills the viewport, the giant word dominates in white display type, both wave panels fade in over two seconds and dissolve at their top and bottom edges, and the tagline sits calmly beneath the word. At 390×844 the word scales down without clipping, entries stack title-then-preview, and nothing scrolls horizontally. The count line reads "14 Patterns" and "08 Videos", and counting the index confirms fourteen Demo links and eight Video links, every destination ending in `.example`. Hovering or focusing any link shifts its colour over 200ms; hovering a preview box does nothing. Scrolling the full page triggers no entry animations, no pinning, and no parallax. The footer shows only the credit line and small logo placeholder. With reduced motion enabled, the wave panels appear at full opacity immediately and links change colour instantly. With JavaScript disabled, all fourteen entries and both hero panels are fully visible. No network requests fire, no cookie banner exists, and the only colours on the page are black, white, half-opacity white, eight-percent white, and the single electric blue.
