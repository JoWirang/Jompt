---
title: Marlowe Ember
sourceUrl: https://watson.la/
siteType: Agency & Studio
author: tole
tags: studio, entertainment, typography, minimal, portfolio
---
# Marlowe Ember

## Role
You are a front-end developer and motion designer building a single-page studio homepage where typography is the entire visual system. You work with restraint: one near-white ground, black type at architectural scale, a handful of small image placeholders, and masked line reveals choreographed in strict sequence. Nothing decorative is added that the layout does not need.

## Goal
Build a fictional brand-and-entertainment creative studio homepage for "Marlowe Ember", a studio based in the fictional coastal city of Port Sable. The page must read as a confident, award-winning studio front door: a slim numbered navigation, a giant wordmark hero, one enormous manifesto sentence with underlined linked phrases and small inline image strips, a single "more about us" link, and a footer that mixes an award announcement, a portrait placeholder, a short hiring note, recent-work credits, and contact details. The whole experience is one continuous scroll inside a custom scroll viewport, with every line of text rising out of an overflow mask as it enters view.

## Rules
- Fictional content only: the studio name, city, people, film titles, award, address, phone number, and email addresses in this specification are invented. Do not substitute real brands, real films, or real contact details.
- Email addresses and links use the `.example` suffix only, for example `hello@marlowe-ember.example`. Never use a real-looking domain for fictional contact details.
- Media are labelled placeholder boxes with the stated aspect ratios and captions; do not hotlink stock photography or invent image URLs.
- Use only the measured colours listed in §1. Do not introduce gradients, shadows, or extra accent colours.
- Corners are square everywhere; the measured border radius is 0.
- Type is described by character only: a clean grotesque sans with tight tracking at display sizes. Do not name or load a proprietary typeface; a neutral system grotesque stack is acceptable.
- No cookie banner, consent dialog, newsletter modal, chat widget, or pop-up of any kind.
- Motion durations and delays come only from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value in implementation but do not present it as measured.
- Keep the page to one scrollable column of sections in the order specified; do not add pricing, testimonials, a blog grid, or a services accordion.

# Replica Specification

## §1 Palette and type
The palette is almost monochrome. The page ground is a warm near-white `#fefefe`; primary text and rules are black `#000`; pure white `#fff` appears only as the light token behind panels. Image placeholder wells use two warm bone tones, `#e6e3d9` and `#e8dcd5`, and a soft sand `#dbcabd` is reserved for highlight washes behind hovered or selected text. A single saturated blue `#00f` exists in the token set as the call-to-action background colour, but on this homepage it is essentially unseen; keep it defined as a token and do not splash it across the layout. Secondary text is not a separate grey hex: it is black mixed toward the background at 20, 35, and 50 percent, so captions and numerals feel like diluted ink rather than a second colour.

Typography carries the design. One grotesque sans family in medium weight does everything, with an italic cut used for parenthetical asides such as the city name and "(About)". Tracking tightens as size grows: display lines sit around -0.06em to -0.025em, body text is near normal. The scale is fluid and viewport-driven rather than fixed pixels. The giant hero wordmark is set at roughly 238 fluid units with a 240-unit line height, so six capital letters span nearly the full width of the screen. The manifesto sentence is the next tier down at roughly 136 units over 144, still large enough that only a few words fit per line. Section links such as "More (About) Us" use a 90-unit tier. Footer display text drops to a 26-unit tier on desktop, while contact details and the hiring note use a fixed 16px/18px small tier, and micro labels use 12px/14px. Numerals in parentheses — (1), (2), (3) — are set in the same sans at the size of their neighbouring words, acting as a quiet indexing system across the whole page.

Layout uses an eight-column grid on desktop with wide outer margins and equally wide gutters, both derived from the same fluid unit, so the text block breathes inside generous white space. On narrow screens the grid collapses to six columns. There are no cards, no borders around sections, and no background panels; hierarchy is created purely by type size, vertical spacing, and the occasional small image.

## §2 Navigation
A single slim navigation row sits at the top, aligned to the grid margins. On the left is the wordmark "Marlowe Ember" as a home link. In the centre, three numbered links run in one line separated by commas: "(1) Partnerships, (2) Capabilities, (3) Conversations". Each numeral and each word is its own masked unit so they can rise in sequence. On the right, a single "About" link closes the row. Every link carries an underline element that sweeps in on hover; the underline is a pseudo-element bar, not a text decoration. There is no hamburger button, no dropdown, and no sticky shrink behaviour specified; the row is quiet, small (16px tier), and black on near-white. On mobile the left wordmark and right "About" link are hidden, leaving only the three numbered links centred in the row.

## §3 Hero wordmark
Below the navigation, the hero is almost entirely one word. A small italic city tag, "(Port Sable)", sits above or beside the wordmark at the 90-unit tier, right-aligned toward the end of the word. The wordmark itself, "MARLOWE", is set in capitals at the 238-unit display tier, letter by letter, each letter wrapped in its own overflow mask so the letters can rise one after another with a 60 ms stagger. The word fills the width between the grid margins; there is no hero image, no subheading, no button, and no scroll indicator. The emptiness around the word is the point: the studio name is the poster.

## §4 Manifesto sentence
The main section is one enormous sentence set at the 136-unit tier, broken into masked lines, reading in fictional form: "(Port Sable) is a brand & entertainment (1) creative studio, led by craft (2) — in search of conversation (3)". The city name is italic. Three phrases are links with animated underlines: "brand & entertainment" points to partnerships, "craft" points to capabilities, and "conversation" points to conversations. Each linked phrase is followed by its parenthesised numeral in a smaller raised style, tying the sentence back to the navigation numbering. Lines rise from their masks in reading order with 100 ms delay steps. The sentence is left-aligned to the grid margin and wraps naturally; do not justify it and do not hyphenate.

Two small image strips are embedded in the flow of this section, positioned as quiet interruptions rather than a gallery. The first strip holds three portrait placeholders at a 159×198 ratio, labelled "Campaign still placeholder 1", "Campaign still placeholder 2", and "Campaign still placeholder 3", filled with the bone tones `#e6e3d9` and `#e8dcd5`. The second strip holds three landscape placeholders at a 270×198 ratio, labelled "Key art placeholder 1" through "Key art placeholder 3". Images are square-cornered, object-fit cover in spirit, and small relative to the type — they read as thumbnails pinned into a poster, not as a portfolio grid. There are no captions under the strips and no hover zoom is specified.

## §5 About link
After the manifesto, a single large link at the 90-unit tier reads "More (About) Us →", with "(About)" in italic and the arrow separated by a gap. It is left-aligned, underlined with the same sweeping underline treatment on hover, and rises from its mask when it enters view. It is the only call to action in the middle of the page; do not add buttons beside it.

## §6 Footer: award and portrait
The footer opens with a two-column arrangement. On the left, an uppercase announcement at the 26-unit tier reads "CURRENTLY CELEBRATING OUR GRAND HARBORLIGHT AWARD" across two lines, revealed with a per-line masked rise and a 60 ms stagger. Beneath or beside it, the small italic city tag "(Port Sable)" repeats at the 90-unit tier as a bookend to the hero. A portrait placeholder at a 279×372 desktop ratio (226×302 on mobile), labelled "Award portrait placeholder", fades in from opacity 0 to 1 when it enters view. The portrait is the largest image on the page and still modest; it never spans the full width.

## §7 Footer: note, credits, and contact
On the right of the footer, a text column at the 16px tier begins with the italic aside "(Recently)", then a short fictional hiring note: "We're looking to expand our creative network and capabilities. Get in touch or learn more →", where "Get in touch" is a mail link to `careers@marlowe-ember.example` and "learn more →" is an internal link. A credits sentence follows, entirely fictional: "Recent campaign work includes June Calloway's "The Glass Meridian", Theo Marchetti and Ana Ruiz's "Signal Fire", and North Pier's Harborlight: Part Two." Do not replace these with real films or real people.

Below the note, a contact block is headed by the italic aside "(Contact)" and lists three stacked link groups, each label and value on its own masked line: "New Business:" over `newbusiness@marlowe-ember.example`; "Address:" over "418 Meridian Avenue, Suite 1200" and "Port Sable, PS 90410"; and "Phone:" over "+1 555 014 2280". Each value carries the sweeping underline on hover. The block ends the page; there is no separate legal bar, no social icon row, and no back-to-top button.

## §8A Motion Table
Evidence priority: rendered capture first, then measured stylesheet values, then script literals in the markup, then impression. The masked text rises are script-driven transforms, so their delays and stagger steps are recorded from markup literals while their durations were not captured as stylesheet transitions and are marked "not recorded". Underline sweeps and the portrait fade were captured as rendered transitions with measured durations and easing.

| Element | Trigger | Effect | Duration | Delay / stagger | Easing |
|---|---|---|---|---|---|
| Navigation wordmark and links | Page load, in view | Masked rise, translateY from 110% to 0 inside overflow mask | not recorded | Desktop delays step from 200 ms to 500 ms in 40 ms increments across numerals and words; mobile delays step 0 ms to 200 ms | not recorded |
| Hero city tag | Page load, in view | Masked rise, translateY 110% to 0 | not recorded | 300 ms | not recorded |
| Hero wordmark letters | Page load, in view | Per-letter masked rise, translateY 110% to 0 | not recorded | 60 ms stagger, 0 ms to 300 ms across six letters | not recorded |
| Manifesto lines | Scroll into view | Masked line rise, translateY 110% to 0 | not recorded | 100 ms steps, 300 ms to 900 ms in reading order | not recorded |
| About link | Scroll into view | Masked rise, translateY 110% to 0 | not recorded | 800 ms | not recorded |
| Footer award lines | Scroll into view | Masked line rise with stagger | not recorded | 60 ms stagger | not recorded |
| Footer city tag | Scroll into view | Masked rise, translateY 110% to 0 | not recorded | 1000 ms | not recorded |
| Award portrait | Scroll into view | Opacity fade 0 to 1 | 1000 ms | 1200 ms | cubic-bezier(0.45, 0, 0.55, 1) |
| Footer note paragraph | Scroll into view | Masked line rise with stagger | not recorded | 1200 ms base, 60 ms stagger | not recorded |
| Contact lines | Scroll into view | Masked rise, translateY 110% to 0 | not recorded | 100 ms steps, 100 ms to 800 ms | not recorded |
| Link underlines (navigation, manifesto phrases, about, contact values) | Hover | Pseudo-element bar sweeps across, transform transition | 1000 ms | 0 ms | cubic-bezier(0.19, 1, 0.22, 1) and cubic-bezier(0.22, 1, 0.36, 1) variants |
| Page background layer | Load and scroll attempts | Slow transform drift on the near-white background layer | 3500 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) |

Notes: a single 1000 ms transform transition with cubic-bezier(0.76, 0, 0.2, 1) was also rendered in both viewports, consistent with a cover or page-transition layer; its exact element is not recorded, so treat it as an optional cover wipe rather than a required behaviour. No looping, pulsing, marquee, parallax-rate, or scroll-jacking values were recorded. Reduced-motion handling was not recorded; implement a sensible prefers-reduced-motion fallback that shows all masked content statically.

## Responsive
The single main breakpoint is 800px. Above it: eight-column grid, navigation shows wordmark, numbered links, and About; display tiers use their large fluid values (hero about 238 units, manifesto about 136 units, section links about 90 units); footer award text uses the 26-unit tier; the portrait placeholder uses the 279×372 ratio. At or below 800px: the grid becomes six columns with the same fluid margins; the navigation hides the wordmark and About link, keeping only the three numbered links; display tiers step down (the largest tier becomes about 90 units over 75, the next about 60 over 50, then 26 over 22 and 22 over 19); footer award text grows relative to the screen at about 40 units over 45 so it stays poster-like; the portrait uses the 226×302 ratio. Small text stays at fixed 16px/18px and micro labels at 12px/14px in both ranges. Aspect-ratio media queries also adjust the fluid unit on very wide and very tall screens so type scales with the smaller dimension; replicate this with a min(vw, vh)-style fluid unit. A landscape-phone guard exists: short landscape viewports are asked to rotate the device. Exact intermediate behaviour between 801px and large desktop widths was not separately verified beyond the fluid scaling; do not invent additional breakpoints. Hover underline sweeps have no touch equivalent recorded; on touch, links simply navigate.

## What does not exist
There is no hero image or video, no carousel, no portfolio grid, no client logo wall, no services list, no pricing, no testimonial, no blog or news section, no newsletter signup, no search, no language switcher, no dark mode toggle, no social media icon row, no cookie or consent banner, no chat widget, no modal, no accordion, no tabs, and no back-to-top button. There are no cards, drop shadows, gradients, rounded corners, or coloured section backgrounds. The only images are the six small manifesto placeholders and the one footer portrait placeholder. The only interactive elements are links: navigation, the three manifesto phrases, the about link, the hiring-note links, and the contact values.

## Build
Build one static page with semantic landmarks: a nav, a header for the hero wordmark, a main section for the manifesto and about link, and a footer with the award column and the note/contact column. Wrap every animated line, word, numeral, and hero letter in an overflow-hidden mask element with an inner element that starts translated down by 110 percent. Use an intersection observer to trigger each group once when it enters view, applying the delays and staggers from §8A; script-driven transform animation with a strong ease-out curve is appropriate, since the recorded rises are script-driven rather than stylesheet transitions. Implement underlines as pseudo-element bars that scale or translate across on hover over 1000 ms with the recorded easing variants. Define the palette as custom properties using only the §1 hex values, derive secondary text by mixing black toward the background, and set the fluid type scale with viewport-relative units and the 800px breakpoint. Placeholder boxes carry visible labels and the bone-tone fills. All fictional emails use the `.example` suffix and all internal links may point to `#` fragments named for their sections. Keep the custom scroll feel simple: normal document scroll is acceptable if masked reveals still trigger in order; do not add scroll-jacking.

## Verify
Check that the navigation shows the wordmark, three numbered comma-separated links, and About on desktop, and only the numbered links at or below 800px. Confirm the hero wordmark spans nearly the full grid width with the italic city tag, and that letters rise in sequence on load. Read the manifesto sentence and confirm the three underlined phrases carry numerals (1), (2), and (3) matching the navigation. Confirm six small placeholders in two strips of three with the stated ratios and labels, the single "More (About) Us →" link, the award announcement, the portrait placeholder fading in, the hiring note, fictional credits, and the three contact groups with `.example` email. Hover every link type and confirm the underline sweep takes about one second. Resize through 800px and confirm the grid, type tiers, and portrait ratio change as specified, with square corners and no horizontal scrolling. Finally, confirm nothing from the "What does not exist" list has crept in, and that no real brand, film, person, address, or domain appears anywhere on the page.
