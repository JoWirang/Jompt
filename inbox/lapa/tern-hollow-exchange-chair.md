---
title: Tern & Hollow — The Exchange Chair Collection
sourceUrl: https://paradox-series.com/
siteType: Landing Page
author: tole
tags: furniture, product, minimal, editorial, chair
---

# Tern & Hollow — The Exchange Chair Collection

## Role

You are a senior front-end engineer and interaction designer rebuilding a quiet, gallery-grade single-page product site for a fictional furniture collection. You care about restraint: large photography, generous negative space, small precise labels, and motion that feels like a held breath rather than a performance. You build with semantic HTML, modern CSS, and a small amount of vanilla JavaScript (an animation library is permitted for scroll-linked reveals, but nothing on the page may depend on a heavy framework to be readable).

## Goal

Build one long, calm landing page that presents a fictional lounge-chair collection built around a single idea: a chair whose parts can be exchanged, so the same form can become a different object over time. The page must move a visitor through five beats in order — a full-screen hero image, a short concept statement, three products each with an image slider and a specification table, a designer profile, and an "explore" strip of related links — then close with a compact footer carrying contact routes. Every product carries a fictional price and an enquiry link; there is no cart, no checkout, and no account system. The finished page should feel like a printed exhibition leaflet that happens to scroll: pale grey ground, near-black ink, hairline rules, parenthesised section labels, and photography doing almost all of the talking.

## Rules

- Fictional content only. The brand is **Tern & Hollow**, the collection is the **Exchange Chair** series, the designer is **Maren Voss** of the fictional studio **Voss & Alder**, and every product name, price, dimension, material note, person, place, and paragraph in this specification is invented. Do not import any real brand, studio, product, or person.
- Contact links use the `.example` suffix only, for example `studio@tern-hollow.example` and `press@tern-hollow.example`. Never use a real-looking domain for email or outbound links.
- All photography is represented by clearly labelled placeholder boxes (for example "Placeholder — lounge chair, three-quarter view, pale studio background"). Do not hotlink, generate, or embed real product photography. Placeholder boxes keep the exact aspect ratios described so layout and motion can be judged without images.
- No cookie banner, consent dialog, newsletter modal, chat widget, or pop-up of any kind.
- Motion is evidence-based: use only the durations, easings, and delays given in §8A. Where §8A says "not recorded", either leave the element static or choose a neutral treatment and label it as your own choice in a code comment — never present an invented timing as measured.
- Respect `prefers-reduced-motion`: when it is set, disable transitions and reveals and show all content in its final state immediately.
- The page must be fully readable with JavaScript disabled: sliders degrade to a stacked list of placeholder boxes, reveals default to visible, and navigation anchors still work.
- Keep the visual system to the seven measured colours in §1. Do not introduce accent colours, gradients, shadows, or rounded "card" styling beyond the small radii specified.
- Type is described by character, not by proprietary name. Use a neutral grotesque sans stack of your choosing that matches the description in §1.

# Replica Specification

## §1 Palette and type

The measured palette is a study in greys with one warm note. Use at most these seven distinct hex values anywhere in the build:

- Primary ground / pale panel grey: `#e0e0e2`
- Secondary text grey: `#75787b`
- Ink / link near-black blue-grey: `#101820`
- Placeholder / hairline grey: `#d0d3d4`
- White: `#fff`
- Deep black for the darkest text and footer details: `#0f171f`
- Warm stone grey for occasional secondary panels and captions: `#c7c0b5`

White and the pale primary grey carry almost every surface; ink sits on top of them; the secondary grey is for captions, counters, and specification labels; the placeholder grey fills image boxes before (and instead of) photography; the warm stone appears sparingly so the page never feels clinical. There are no saturated colours anywhere. If a state needs emphasis — a hovered link, the current language, the active slider position — it is achieved with ink versus grey, an underline, or opacity, never with hue.

Typography is a single neutral grotesque sans throughout: even stroke weight, closed apertures, tabular-feeling numerals, no decorative terminals. Headings and body share the family; hierarchy comes from size, spacing, and grey-versus-ink, not from a second display face. The measured size scale is fluid, clamped between a small floor and a ceiling, and steps roughly as follows (root font-size is set so that 1rem equals 10px, which is why the rem values look large):

- Minimum / legal microcopy: clamp from 1.2rem to 1.3rem
- Extra small / labels, counters, navigation: clamp from 1.3rem to 1.5rem
- Small / specification body: clamp from 1.4rem to 1.6rem
- Medium / lead paragraphs: clamp from 1.8rem to 2.8rem
- Large / product names: clamp from 3.2rem to 3.6rem
- Extra large / section statements: clamp from 4.0rem to 4.8rem
- Double extra large / hero-scale words: clamp from 5.2rem to 6.4rem
- Maximum / the single biggest word on the page: clamp from 7.2rem to 12.8rem

Line heights step from 1.0 for display lines, through 1.15 for headings and 1.5 for body, to 1.8–2.0 for the most spacious lead text. Letter-spacing stays near zero for body copy; small uppercase-style labels (rendered in sentence case with parentheses, see below) may take a slight positive tracking. Numerals in prices, counters, and dimensions should align in columns, so enable tabular figures if the chosen face supports them.

Layout is a 12-column grid on desktop with 20px gutters and 20px page padding, collapsing to 8 columns with 10px gutters at tablet widths and 4 columns with 10px gutters on phones. Header and footer bars are each clamped between 40px and 60px tall. Corner radii are minimal: 6px for small elements, 12px for medium, 24px for large, and full circles (50%) only for round controls and dots. Most panels are square-cornered; softness is the exception.

A recurring typographic device: every section label is wrapped in parentheses — "(Concept)", "(Products)", "(Product Details)", "(Designer)", "(Explore)" — set small, in ink, at the top-left of its section. Keep this device exactly; it is the page's quiet signature.

## Header and navigation

A slim fixed header, 40–60px tall, transparent over the hero and settling onto the pale ground as the page scrolls. Left: a small wordmark for Tern & Hollow (text only, grotesque, ink). Centre or right: four navigation items — Concept, Products, Designer, Explore — each an anchor to its section, set at label size, ink on the pale ground, with an underline that grows from the left on hover (timing in §8A). Far right: a two-item language switch, "EN / FR", where the current language is ink and the other is secondary grey; switching language is a visual state only in this replica — both options may point to the same page with a language query parameter, and no translated copy is required. On narrow screens the four nav items collapse behind a round menu button; opening it reveals a full-height pale panel with the same four links set large, the language switch, and a close control. The menu button and header inner shift with a short translate transition when the menu opens and closes (measured on mobile, §8A). The header must never cover section labels when anchor-jumping: give each section scroll-margin equal to the header height.

## Hero

The first viewport is a single full-bleed placeholder box labelled "Placeholder — Exchange lounge chair in a pale, empty room, soft daylight from the left", filling the screen edge to edge with no border and no radius. Over or beneath it, the collection name appears at the maximum type size — one or two words per line, ink, line-height 1.0 — with a one-line strapline at lead size in secondary grey, for example: "One form. Many lives. A chair built to have its parts exchanged." A small scroll cue (a short vertical line or a downward arrow glyph with the word "Scroll" at label size) sits at the bottom edge. The hero image fades in over a full second on load (§8A); nothing else in the hero moves. There is no headline animation, no parallax on the hero image that could be measured, and no video. Keep the hero still and let the photograph placeholder carry it.

## Concept

Section label "(Concept)" at top-left. Below it, a two-column arrangement on desktop: a lead paragraph at medium-to-large size occupying roughly half the grid, and two stacked placeholder boxes (portrait and landscape) on the other half, labelled as detail views of joinery and of a detached arm component. The fictional concept copy runs to three short paragraphs. Suggested text: "The Exchange Chair is assembled from parts designed to be replaced. Swap the arms, the seat, the back, and the same silhouette becomes a different chair — the form stays, the object changes." Then: "Furniture has usually been valued as a finished thing. We value it part by part, so a worn element can leave and a new one arrive without the chair itself ending." Then: "The arms are finished with a deep piano-style lacquer, polished until the surface holds a reflection, so the craft is something you feel with your hand before you understand it with your eyes." Images fade in over one second as they enter the viewport (§8A). On mobile the columns stack: label, lead paragraph, then the two placeholders full-width.

## Products

Section label "(Products)". Three products follow, each in the same repeating composition so the rhythm feels like turning pages of a catalogue:

1. **Exchange Lounge Chair — Lacquered Arm**, fictional price "£4,280 and up, tax included", with the caption "Recommended retail price" and an enquiry link "Ask about purchasing" pointing to `studio@tern-hollow.example`.
2. **Exchange Lounge Chair — Plain Arm**, fictional price "£3,860 and up, tax included", same caption and enquiry link.
3. **Exchange Side Table**, fictional price "£2,540 and up, tax included", same caption and enquiry link.

Each product block contains: a large main slider placeholder (landscape, roughly 4:3) with a counter reading "1 / 1" style fractions — in this replica give each slider three placeholder slides so the counter reads "1 / 3", "2 / 3", "3 / 3" — plus "Prev" and "Next" text controls at label size; a row or column of smaller sub-image placeholders (detail views: stitching, timber grain, the steel adjuster, the lacquered arm catching light); the product number set large and quiet ("01", "02", "03") in secondary grey; the product name at large size; the price line; and the enquiry link with the growing-underline hover. Slider images cross-fade over one second when the slide changes or when they first load (§8A); the counter updates instantly with no rolling-digit animation recorded. Prev/Next controls are real buttons, keyboard-focusable, and wrap around at both ends. Arrow glyphs beside Prev/Next may use the small arrow-slide keyframe described in §8A on hover.

Beneath the first product only, insert a longer "About the chair" text block: a sub-heading "About the chair" and two or three paragraphs of fictional philosophy — identity through replacement, materials as assets rather than consumables, value set part by part, the lacquered arm as the tactile proof of craft. This block is text-only, set at body size with generous line-height, constrained to a readable measure of about 60 characters, and it sits between product 01's slider and product 02 so the page breathes before the catalogue rhythm resumes.

## Product details

Immediately after each product's price block (or grouped after the second and third products, matching the catalogue rhythm), a "(Product Details)" specification table: two columns, label in secondary grey at small size, value in ink at small size, hairline rules in placeholder grey between rows. Rows for the chairs: Size (fictional dimensions, e.g. "W 740 × D 790 × H 750 × SH 415 mm"), Materials (seat fabric; solid ash and moulded ply for the timber parts; steel adjusters), Finish (upholstery in a named fictional cloth; clear matte lacquer on timber; mirror-polished lacquer on the lacquered-arm model's arms; chrome on adjusters), Weight (e.g. "18.4 kg"), and Notes (a short fictional safety and care note: do not stand on the chair, check joints periodically, colour may vary by screen). The side table's table lists its own fictional size, a choice of solid ash or cast resin top, steel connectors, weight with the heavier top noted in parentheses, and the same care note shortened. Tables are real HTML tables or definition lists for accessibility, never images of text. On mobile each row stacks label above value.

## Designer

Section label "(Designer)". A portrait placeholder box (portrait ratio, labelled "Placeholder — portrait of the designer in a workshop") beside the name **Maren Voss** at large size, a one-line affiliation "(Voss & Alder)" in secondary grey, and a biography paragraph at body size: a fictional collective founded in 2014 in a fictional harbour city, working between interior design, product design, and material development, with three invented past projects named in passing (a ferry terminal waiting hall, a bakery flagship, a library reading room). The portrait fades in over one second on entry (§8A). No social links in this section; those live in the footer.

## Explore

Section label "(Explore)". A short list of three related-link rows, each a full-width hairline-separated row with a title at medium size, a one-line descriptor in secondary grey, and an arrow glyph at the right edge that performs the small slide-and-fade keyframe on hover (§8A). Fictional entries: "Northlight Furniture Fair 2026 — the collection shown in Hall B", "Voss & Alder — studio site", and "Exchange Chair at the Harbour Design Week". All links point to `.example` addresses. Rows are anchors covering the full row width, with the underline/ink shift on hover.

## Footer

A compact footer on the pale ground, separated by a hairline. Left: the studio name "Tern & Hollow Studio" at label size. Centre or right: two contact blocks — "New business and general enquiries" with `studio@tern-hollow.example`, and "Press enquiries" with `press@tern-hollow.example` — each label in secondary grey, each address in ink with the growing underline. A "Mail magazine" link (pointing to a `.example` address) and three text social links — "Facebook", "Instagram", "X" — set as plain words, not icon fonts, all pointing to `.example` addresses. Bottom-right: a "(Back to top)" link in the parenthesised style that smooth-scrolls to the hero. A final wide, short placeholder strip may close the page (labelled "Placeholder — wide detail of lacquered arm and fabric"), fading in over one second as it enters. Footer height follows the same 40–60px bar logic for its top row, with contact blocks allowed to wrap beneath on mobile.

## §8A Motion Table

Motion was reconciled from three evidence tiers, in this order of trust: rendered animation events captured in a real browser at desktop (1440×900) and mobile (390×844) sizes; the homepage's own measured CSS transitions and keyframes; and timing literals in the page's JavaScript. The dominant easing everywhere is a soft, long-tailed curve, `cubic-bezier(0.104, 0.204, 0.492, 1)`, and the dominant durations are 250ms for interface state changes and 1000ms for image fades. Nothing on the page loops, bounces, or springs.

| Element / trigger | Property | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|
| Hero image, on load | opacity 0 → 1 | 1000ms | 0ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Rendered event, desktop and mobile |
| Concept, designer, footer and product slider images, on entering viewport / on load | opacity 0 → 1 | 1000ms | 0ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Rendered events (30 on mobile, incl. slider slides) |
| Image placeholder veil, while its image loads | opacity | 500ms | 250ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Rendered events; loader artifact — replicate only as a plain placeholder fade, or omit |
| Navigation / language link, hover and active state | color | 250ms | 0ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Rendered events, both viewports |
| Language item container, state change | opacity | 250ms | 0ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Rendered event, desktop |
| Header inner and mobile menu button, menu open/close and scroll state | translate | 350ms | 0ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Rendered events, mobile |
| Round header control (menu circle), state change | scale | 250ms | 0ms and 250ms variants | cubic-bezier(0.104, 0.204, 0.492, 1) | Rendered events, mobile |
| Header mark, menu open/close | opacity + visibility | 250ms | 0ms / 250ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Rendered events, mobile |
| Generic reveal blocks (text and panels), entering viewport | opacity + visibility | 250ms | 0ms, 150ms, or 250ms stagger variants | cubic-bezier(0.104, 0.204, 0.492, 1) | Measured CSS |
| Sliding panels / menu items | translate | 250ms (some 350ms, one 500ms) | 0ms or 150ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Measured CSS |
| Image zoom on hover (slider sub-images) | scale | 250ms (one 350ms variant) | 0ms or 250ms | cubic-bezier(0.104, 0.204, 0.492, 1); the 350ms variant uses cubic-bezier(0.472, 0.04, 0.526, 1) | Measured CSS |
| Link colour change | color | 250ms (one 350ms variant) | 0ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Measured CSS |
| Small fade (tooltips / minor states) | opacity | 150ms | 0ms | linear | Measured CSS |
| Arrow glyph on link hover ("move arrow right") | translate 0 → 50% while fading out, teleport to −50%, return to 0 fading in; keyframe stops at 0%, 49.999%, 50%, 100% | 350ms, once, forwards | 0ms | cubic-bezier(0.472, 0.04, 0.526, 1) | Measured CSS keyframes |
| Diagonal arrow variant (top-right links) | same pattern on both axes: 0,0 → 50%,−50% → −50%,50% → 0,0 with matching opacity | 350ms, once, forwards | 0ms | cubic-bezier(0.472, 0.04, 0.526, 1) | Measured CSS keyframes |
| Slow image treatment (one hero-adjacent block) | opacity + filter | 1000ms | 0ms | cubic-bezier(0.104, 0.204, 0.492, 1) | Measured CSS |
| All-properties utility transition | all | 200ms; one 350ms variant delayed 350ms | 0ms / 350ms | ease-out | Measured CSS |
| Loading sequence (logo draw-in, progress count, spinner) | stroke / opacity / rotation | 250ms–1000ms steps, 500ms spinner step | staggered | power1.inOut / sine equivalents | JavaScript literals only; loader artifact — do not replicate a loading screen |
| Scroll-to-section after nav click | scroll position | not recorded | — | custom curve in script, exact feel not recorded | JavaScript literal; use native smooth scrolling |
| Slider slide change (transform of track) | translate | not recorded | — | not recorded | Only the image opacity fade (1000ms) was rendered; no track transform was captured |
| Hero text entrance, parallax, pinned scroll chapters | — | not recorded | — | — | Not observed; desktop capture reported a single-viewport page height, so any pinned sequence could not be traversed or timed |
| Counter digit change | — | not recorded | — | — | Treat as instant |

Implementation notes: use the 250ms interface duration and the 1000ms image duration as the two global tokens; apply the 150ms/250ms delay variants only as gentle stagger between siblings, never as a cascade longer than half a second total. Reveals trigger once, when roughly a fifth of the element is visible, and never re-hide on scroll-up. The arrow keyframe runs once per hover entry, not in a loop.

## Responsive

Measured breakpoints: a primary collapse at 64em (1024px) and a phone breakpoint at 52.125em (834px), plus a portrait-phone variant of the latter and a short-landscape variant (max-height 40em). Grid columns step 12 → 8 → 4 with gutters and page padding stepping 20px → 10px → 10px as described in §1. At and below 1024px, two-column concept and designer arrangements narrow; at and below 834px everything stacks to a single column, the header nav becomes the round-button menu, product sliders go full-width with sub-images in a horizontal strip beneath, and specification rows stack label over value. Type clamps handle most scaling; do not add extra font-size breakpoints beyond the measured ones.

Honest limits: the desktop rendered capture reported a page height of exactly one viewport (900px), which suggests the desktop experience may pin or chapter its scrolling in a way the capture could not traverse; only five rendered animation events were observed on desktop, versus sixty-seven on mobile where the full page (about 8900px tall) scrolled normally. The mobile behaviour is therefore the well-evidenced one, and this specification describes a normally scrolling page at every size. If a pinned desktop chapter sequence exists on the original, its timing is not recorded and must not be invented. Tablet widths between the two breakpoints were not separately captured; the 8-column intermediate grid is from measured CSS only.

## What does not exist

- No cart, checkout, payment, or account functionality; purchasing is an email enquiry only.
- No search, filtering, sorting, or product configurator, despite the exchangeable-parts concept.
- No video, canvas scene, 3D model viewer, or WebGL element in the rendered page.
- No cookie or consent banner, newsletter modal, chat widget, or pop-up.
- No blog, news list, or article pages; the explore rows are outbound links only.
- No testimonials, ratings, reviews, or social-proof strips.
- No dark mode or theme toggle; the pale grey system is fixed.
- No loading screen in this replica, even though script literals hint at one on the original; content must appear immediately.
- No translated copy: the language switch is a visual state, and all replica text is English.
- No real photography, logos, or icon fonts; placeholders and text labels only.

## Build

Build a single static page: one HTML file, one stylesheet, and one small script. Structure it as header, main with five sections (hero, concept, products, designer, explore), and footer, using the parenthesised labels as real heading text. Define the seven colours, the two motion tokens (250ms interface, 1000ms image), the shared easing curve, and the fluid type scale as CSS custom properties. Implement reveals with an intersection observer adding a visible class; default state in CSS must be visible, with the hidden pre-reveal state applied only when JavaScript has run (for example via a class on the root element), so no-JS and reduced-motion visitors see everything. Sliders: three placeholder slides each, Prev/Next buttons, a fraction counter, cross-fade via opacity at 1000ms, wrap-around, and arrow-key support when a slider has focus. The mobile menu is a button toggling a panel with the 350ms translate and 250ms opacity/visibility transitions, closing on link click and on Escape, with focus moved sensibly. Anchor navigation uses native smooth scrolling with scroll-margin for the fixed header. Placeholder boxes carry visible labels and the placeholder grey fill, with aspect ratios set in CSS so layout never shifts. Keep total JavaScript small and dependency-free; an animation library is allowed but unnecessary given the measured motion is almost entirely CSS transitions.

## Verify

- Header check: the file begins with the required front matter, the title is fictional, and the source URL is the only place any real address appears.
- Colour audit: search the stylesheet for hex values; at most the seven measured values from §1 appear, and no gradients or shadows sneak in.
- Motion audit: every transition duration in the build is one of 150ms, 200ms, 250ms, 350ms, 500ms, or 1000ms, with the shared easing curve except where §8A specifies linear, ease-out, or the arrow curve; the arrow keyframes match the 0% / 49.999% / 50% / 100% stops.
- Content audit: three products with fictional names and prices, each with slider, counter, Prev/Next, enquiry link, and a specification table; designer and explore sections present; all emails and outbound links end in `.example`.
- Responsive check at 1440×900, 1024px, 834px, and 390×844: grid steps 12/8/4 columns, nav collapses to the round menu button at phone width, nothing overlaps the fixed header, and section labels stay visible after anchor jumps.
- Accessibility check: full keyboard path through nav, menu, sliders, and footer; visible focus states; alt-equivalent labels on placeholder boxes; `prefers-reduced-motion` shows final states instantly.
- No-JS check: disable scripting and confirm all copy, prices, tables, and placeholder boxes are present and readable in order.
- Leakage check: search the finished page for any real brand, studio, designer, product, or domain words; the only match allowed is inside the source URL in the front matter.
