---
title: Blockwork Duo — Branding and Interfaces With Friction
sourceUrl: https://dd2.agency/
siteType: Agency & Studio
author: tole
tags: agency, branding, bold typography, portfolio, scroll animation
---

# Blockwork Duo — Branding and Interfaces With Friction

## Role

You are a front-end builder recreating a single-page creative-studio homepage as a self-contained web page. The studio is fictional: **Blockwork Duo**, a two-person branding and interface practice. Every name, project, sentence, date, and contact detail in this specification is invented for the build. Use labelled placeholder boxes for all photography and video; do not hotlink real media, do not reproduce real logos, and do not copy real client work.

## Goal

Build one long, loud, block-built homepage that reads like stacked construction bricks made of type. The page must feel deliberately abrasive and playful at once: a sticky orange header, a three-line shout in enormous uppercase letters sitting on blue rectangular slabs, a showreel link built from the same slabs, a manifesto in blue on deep green, three giant service words broken across offset lines, a stacked selected-works list on a blue field, two oversized closing links, and a footer whose decoration is a grid of blue blocks. Motion is part of the identity: words rise out of clipped masks, coloured slabs slide in from the sides, service previews fade and drift on hover, and work cards stick and stack while scrolling.

## Rules

- One page only. Navigation items may point to in-page anchors or inert placeholder links; do not build sub-pages.
- Square corners almost everywhere. The visual language is rectangles, slabs, and bars — not cards with soft shadows. Only small utility buttons may use a slight radius.
- No gradients as decoration, no drop shadows on the big slabs, no glassmorphism, no rounded pill badges.
- All copy is the fictional copy given here. Do not invent extra client names, awards, statistics, or testimonials.
- Media are labelled placeholder boxes with the exact labels specified, in the specified aspect areas, with object-cover behaviour simulated by a flat fill plus centred label.
- Links and email use the `.example` suffix only, for example `hello@blockwork-duo.example`. Never use a real-looking domain.
- Do not add a cookie banner, consent dialog, newsletter modal, chat widget, pricing table, team grid, testimonial carousel, or FAQ — none of those belong on this page.
- Respect reduced-motion preferences: when reduced motion is requested, show all text and slabs in their final positions with no sliding, rising, or stacking animation.
- Keep every heading readable by assistive technology as a single phrase even when it is visually split across lines or offset slabs.

## Replica Specification

### Overall layout

The page is a single vertical column with no centred max-width container on the hero, services, works, or closing sections — slabs run to the viewport edges and are clipped by horizontal overflow hidden on each section. Horizontal page padding is about 22px on small screens and 40px on large screens where text needs inset, but many slabs deliberately bleed past those insets. Vertical rhythm is large: sections are separated by tall empty green space on desktop (roughly 144px gaps between major blocks) and by about 28px on mobile. The background of the page body is the deep green described in §1; the header and hero top band are orange; most display slabs are blue; the selected-works field is blue with white title bars; the closing links sit on deep-green slabs over blue.

### Header

A sticky header pinned to the top of the viewport, full width, orange background, dark near-black text, about 52px tall on mobile and 64px on desktop, with 22px side padding on mobile and 40px on desktop. On the left, a compact wordmark placeholder box about 76×18px on mobile and 102×24px on desktop, drawn as a simple dark geometric mark plus the word "BLOCKWORK" in bold uppercase; it is decorative and not a link target that leaves the page. On desktop, a horizontal navigation sits to the right of the wordmark with generous spacing: "Studio", "Works (9)", "Services", "Playground", "Contact" — each about 22–24px, bold, uppercase, dark. Beside each label sits a small diagonal arrow glyph (about 26×26px on desktop) that is initially transparent and rotates 45 degrees on hover of its item. At the far right on desktop, a bold uppercase text button "Start a project" at the same size, also with a small arrow glyph. A small circular sound-toggle icon button sits between the navigation and the call to action; it must never autoplay sound. Activating it opens a full-screen overlay on the deep-green field with two enormous display-type choices, "turn on" and "turn off", on green slabs with blue text and a rolling arrow glyph; choosing either closes the overlay, and in the replica no audio actually plays regardless of the choice. On mobile the navigation and call to action are hidden and replaced by a hamburger button at the right: three dark horizontal bars of uneven thickness inside a 32×32px target. Tapping it may open a simple full-width orange menu listing the same five items stacked; closing returns to the header. Header labels rise into place on load from below a clipped mask (see §8A).

### Hero shout

Immediately under the header, a hero section about 985px tall on desktop and about 173px on mobile, overflow hidden horizontally. An orange band spans the full width across the top portion — about 715px tall on desktop, 126px on mobile — behind the type. The headline is three stacked lines of enormous bold uppercase grotesque type, about 338px on desktop and 59px on mobile, line-height about 0.87, slight positive tracking, dark near-black letters printed on blue rectangular slabs. The fictional lines are:

1. "MAKE" — pushed toward the right, preceded on its left by a blue slab segment so the blue field starts before the word.
2. "IT LOUD" — offset left-to-right differently from line one, with extra thin blue bars floating above and beside it like misregistered print layers.
3. "LOUDER" — starting further left, its blue slab extending off the left edge of the viewport.

Each line's blue slab is only as tall as the cap height block (about 294px per line on desktop, 52px on mobile) with a few pixels of top padding so letters sit tight against the slab edges. Around the words, scatter thin blue bars of varying widths (roughly 316–483px long and 16–34px thick on desktop; about 55px by 3–6px on mobile) at irregular offsets above, below, and to the sides of the lines, some bleeding off-canvas. These bars are pure decoration and must be hidden from assistive technology. The whole headline block is sticky within its tall section on desktop so it holds while the orange band scrolls away, and the three lines drift horizontally at slightly different rates as the user scrolls (scroll-linked, spring-smoothed; see §8A). On mobile the same composition scales down proportionally rather than reflowing into a different layout.

### Showreel strip

Below the hero, a second slab composition about 468px tall on desktop (minimum about 81px on mobile). A single link labelled "showreel" in lowercase bold display type — the same display scale as the section headings, about 208px on desktop and 36px on mobile — sits on a blue slab with a blue square to its right containing a large diagonal arrow glyph. The text colour on the slab is the deep green, so the word reads as a green cut-out on blue. Thin blue bars again float above and to the right, some extending beyond the viewport edge, and a blue block anchors the left. The whole strip slides in from the side when it enters the viewport. The link points to an in-page anchor for a placeholder video area; do not embed an actual autoplaying video. If a video placeholder is shown, label it "SHOWREEL PLACEHOLDER — 16:9".

### Manifesto and studio introduction

Next, a manifesto block on the deep-green background. Two lines of bold uppercase blue text at about 74px on desktop and 16px on mobile, line-height 1.2, tight tracking: the first line is left-aligned with a right inset, the second line is indented far to the right (about 129px left padding on mobile, proportionally more on desktop), creating a staggered diagonal reading path. Fictional copy, exactly:

Line one: "WE BUILD BRANDS AND INTERFACES THAT CARRY HEAVY TASTE AND NERVE,"
Line two: "BACKED BY SERIOUS CRAFT AND DELIBERATE FRICTION."

Every word rises from below a clipped mask in sequence when the block enters the viewport. Under the manifesto, an introduction area: a large placeholder image box labelled "STUDIO PORTRAIT PLACEHOLDER" about 424px tall on mobile and roughly half the viewport width on desktop, then a small uppercase blue caption "since 2012", then a paragraph of blue uppercase semibold body text (about 19px desktop, 12px mobile, line-height 1.2, tight tracking) with a first-line indent of 50 percent. Fictional paragraph, exactly: "We are Blockwork Duo, a creative pair specialising in identity and strong web projects. Pairing pedantry with a rebellious streak, we make brands, websites, and digital products that are thoughtfully designed, vivid, and built to stay relevant for years. Behind the screens, two opposing forces are at work: cool-headed calculation and genuine verve." Words in this paragraph also rise from clipped masks. Two further placeholder image boxes follow — one wide box labelled "WORKSHOP DETAIL PLACEHOLDER" and one smaller square box labelled "DESK OBJECT PLACEHOLDER" aligned to the right — at staggered widths (about a third and about a sixth of the viewport on desktop; 88 percent and 44 percent on mobile).

### Services — three broken giant words

A services section headed by the words "We do" in blue display type (about 208px desktop, 36px mobile) at the left with 40px inset on desktop. Then three service links, each a giant word broken across two offset lines on orange slabs with dark text, at the same display scale, line-height about 0.87:

1. "iden" / "tity" — first line shifted left off-canvas, second line shifted right, with thin orange bars floating around the break.
2. "ux/ui" / "design" — first line indented, second line further right, with a diagonal arrow glyph in an orange block at the end of the second line.
3. "develop" / "ment" — first line shifted right, second line shifted left, arrow block again at the end.

The slabs are wide — several extend well beyond the viewport and are clipped — and the broken halves never align into a tidy column; the misalignment is the design. On desktop, hovering a service reveals a preview placeholder box about 298×374px centred over the second half of the word, on a blue backing: it fades in, and its inner image area drifts about 30px left and 32px down with a short delay, giving a misregistered-print feel. Labels: "IDENTITY PREVIEW PLACEHOLDER", "INTERFACE PREVIEW PLACEHOLDER", "BUILD PREVIEW PLACEHOLDER". The preview is pointer-events-none and hidden on mobile. Each service link is inert or points to an in-page anchor; the accessible name is the full unbroken service name.

### Selected works

A blue field section with 22px side padding, generous top padding, containing the heading "Selected works" in deep-green display type (about 208px desktop, 36px mobile), words rising from clipped masks. Below, three project entries stacked with a sticky stacking effect: each entry sticks near the top of the viewport as the next scrolls over it, and earlier entries scale down slightly and darken as they are covered. Each entry is a full-width media placeholder box (video-shaped, muted, no autoplay sound) above a white title bar with the project name in bold uppercase blue-black type at about 74px desktop / 16px mobile, a short white tab extending below the bar on the left, and the discipline list in small uppercase text overlaid at the bottom-left of the title area. Fictional projects, exactly:

1. "Marlowe Swim Club" — media label "MARLOWE SWIM CLUB FILM PLACEHOLDER", disciplines "Identity, UX/UI Design, Development", taller media area (about 378px on mobile, proportionally taller on desktop).
2. "North Pier Bakery" — media label "NORTH PIER BAKERY FILM PLACEHOLDER", disciplines "Identity, UX/UI Design", shorter media area (about 193px on mobile).
3. "Casa Verde Hotels" — media label "CASA VERDE HOTELS IMAGE PLACEHOLDER", disciplines "UX/UI Design, Development", shorter media area.

The bottom edge of the stack is clipped with a stepped notch: the clip path cuts a rectangular step out of the lower-right of the stack container. No prices, years, locations, or client logos on the cards.

### Closing links

Directly under the works, still on blue, a deep-green slab pushed to the right containing the link "All works" in blue display type with a diagonal arrow, sliding in from the side; its colour transitions on hover over about 200ms. Below it, a second deep-green slab, offset left, containing the two-line link "start the" / "project" in blue display type with a diagonal arrow after "project". Thin blue and green bars separate and offset these slabs so they look like the hero slabs reassembled. Both links are inert placeholders; "start the project" may point to a `mailto:hello@blockwork-duo.example` link.

### Footer

A footer on the deep-green background. Its decoration is a grid of blue blocks: on desktop a two-column grid (about 660px plus the remainder) with four rows of unequal heights (about 180px, 37px, 85px, 219px), blue blocks occupying alternating cells and sliding in from the left; on mobile the same idea at about 183px plus remainder, rows about 33px, 7px, 16px, 41px. A large wordmark placeholder sits within or below this block grid. The bottom row is small uppercase blue semibold text: left "© Blockwork Duo 2026", centre "Privacy Policy", right "Terms & Conditions", arranged in three columns on desktop (roughly 2.1fr / 1fr / 1fr) and stacked centred on mobile with the copyright last. Each footer word rises from a clipped mask on entry. No social icons row, no address block, no newsletter form.

## §1 Palette and type

Measured palette — use only these colours, no others:

- Burnt orange, the primary field colour for the header, hero band, and service slabs: `#E7642C` (converted from the measured primary colour token).
- Mid cornflower blue, the slab and manifesto colour: `#6391CC`.
- Deep bottle green, the page background and cut-out text colour: `#00351C` (converted from the measured background colour token).
- Near-black, body and display text on orange and blue: `#111111`.
- White, work title bars: `#FFFFFF`.
- Pale ice tint, reserved for browser chrome tinting only, not for page surfaces: `#F0FCFF`.

Do not introduce greys for text, hairlines, or placeholders; placeholder boxes use the blue or green fields with near-black or white labels so the palette stays closed. Opacity variations of the near-black are acceptable for the darkening of covered work cards.

Type character: two sans-serif voices. The workhorse is a clean, neutral humanist sans with a full weight range, used at semibold for uppercase body text and bold for headings; it should feel plain and engineered, not geometric or rounded. The display voice for the hero shout is a heavier, tighter grotesque sans used only at bold weight, uppercase, with line-height near 0.87 so lines lock together like bricks. Navigation is bold uppercase at about 22–24px. Section display headings are about 208px on desktop and 36px on mobile. Manifesto and work titles are about 74px desktop / 16px mobile, bold, uppercase, tight tracking, line-height 1.2. Body copy is uppercase semibold at about 19px desktop / 12px mobile — note that even the paragraph is uppercase; do not switch it to sentence case. Letter-spacing is slightly tight (about −0.02em) on headings and body, slightly open (about 0.03em) on the hero shout.

## §8A Motion Table

Motion evidence was reconciled in this priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are only those actually measured; anything not measured is marked not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Header nav labels and call to action | Rise from translateY(100%) inside clipped masks to rest, staggered with delays stepping roughly 100ms to 600ms across items; arrow glyphs fade in | 700ms | ease-out |
| Page load / scroll | Hero headline lines and decorative bars | Horizontal drift at different rates per line, spring-smoothed (stiffness 60, damping 20) | scroll-linked, no fixed duration | spring |
| Enter viewport | Showreel strip, closing slabs, footer blocks | Slide in horizontally from offset to rest | 900ms | ease-out |
| Leave viewport | Sliding slabs | Slide out to their exit offset | 1200ms | ease-in |
| Enter viewport (about half visible) | Manifesto, paragraph, heading, and footer words | Each word rises from translateY(100%) inside a clipped mask | 700ms rendered (900ms in script literals; rendered value wins) | ease-out |
| Scroll | Selected-works entries | Stick, stack, scale down slightly and darken as covered | scroll-linked, no fixed duration | spring (stiffness 60, damping 20) |
| Hover (desktop) | Service preview box | Opacity 0 to 1 | 300ms | ease-out |
| Hover (desktop) | Service preview inner image | Translate about −30px horizontally and +32px vertically, after a 300ms delay | 500ms | ease-in-out |
| Hover | Navigation arrow glyphs | Rotate 45 degrees; opacity to full | 150ms default transition | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | "All works" link | Colour transition | 200ms | not recorded |
| Press | Header buttons | Scale to 0.97 while pressed | not recorded | not recorded |
| Load | Wordmark mark | Partial horizontal slide of a duplicated mark segment, delayed about 1000ms | 700ms | ease-out |
| Hover | Rolling arrow glyphs in large links and the sound overlay | Glyph rolls vertically out of its mask and a copy rolls in | 700ms | cubic-bezier(0, 0, 0.2, 1) |
| Click sound toggle | Sound overlay and its two choices | Overlay fades/scales in; choices spring in over roughly 1800ms of sampled spring motion, then exit on choice | 300–400ms overlay; about 600ms exit | cubic-bezier(0.36, 0.66, 0.4, 1) in; ease-in out |

Rendered capture confirmed the 700ms ease-out word and header rises in both desktop and mobile viewports, the rolling-arrow hover transitions on desktop, and the sound overlay sequence in both viewports. Scroll-linked slab drift and works stacking are spring-driven and have no fixed millisecond duration.

Do not add parallax to the manifesto images, marquee tickers, cursor followers, page-transition wipes, or looping idle animations; none are part of this specification. The only looping element permitted is none — every animation either settles or is tied to scroll or hover.

## Responsive

The single meaningful breakpoint is 1024px: at and above it, the "laptop" composition applies (full navigation, 338px hero type, 208px section headings, hover previews, three-column footer row, 40px insets); below it, the mobile composition applies (hamburger header, 59px hero type, 36px section headings, 22px insets, stacked footer, no hover previews). The mobile layout is a proportional scale-down of the same slab composition, not a reflow into cards: slabs still bleed off-canvas, words still break across offset lines, and the works still stack. Intermediate widths between 390px and 1024px were not verified live; scale display type fluidly between the mobile and desktop sizes in that range and keep the 1024px switch for navigation and hover behaviour. Verify at 1440×900 and 390×844 that no horizontal scrollbar appears, that the hero lines remain clipped rather than wrapping, and that tap targets in the header are at least 32px.

## What does not exist

- No cookie or consent banner, and no privacy modal.
- No pricing, plans, or rate card.
- No team portraits with names, no client logo wall, no awards list, no statistics counters.
- No testimonial quotes, no blog or news section, no FAQ accordion.
- No contact form fields on this page; the only contact affordance is the "start the project" link and the fictional email.
- No search box, no language switcher visible in the header composition, no dark-mode toggle.
- No rounded cards, soft shadows, gradients, or pill buttons.
- No autoplaying audio; the sound toggle is decorative in the replica.
- No footer social icon row and no street address.

## Build

Build a single self-contained page with semantic landmarks: header, main with labelled sections, and footer. Implement the slab compositions with absolutely positioned decorative bars inside relatively positioned, overflow-hidden sections; mark every decorative bar aria-hidden. Implement word-rise reveals by wrapping each word in an overflow-hidden inline block with an inner span translated down 100 percent, animated to rest over 700ms ease-out when the block is about half visible, once only. Implement slab slide-ins with the 900ms ease-out entry and 1200ms ease-in exit from §8A. Implement hero drift and works stacking as scroll-linked transforms smoothed by a spring with stiffness 60 and damping 20, or a close equivalent; if no animation library is available, a requestAnimationFrame lerp toward the scroll target is acceptable. Service previews are desktop-only, pointer-events-none, and follow the hover timing in §8A. All media are labelled placeholder boxes. The fictional email is `hello@blockwork-duo.example`. Keep the palette closed to §1 and the type character as described; do not load the original site's fonts or assets.

## Verify

- Header is sticky, orange, with five nav items and the call to action on desktop; hamburger only below 1024px.
- Hero shows three lines — "MAKE", "IT LOUD", "LOUDER" — in near-black on blue slabs over an orange band, clipped at the edges, with thin decorative bars.
- Showreel strip, manifesto with the exact fictional copy, indented uppercase paragraph, and three labelled image placeholders are present in order.
- Services read "identity", "ux/ui design", "development" as broken offset words on orange; hover on desktop fades and drifts the preview with the §8A timing; no preview on mobile.
- Selected works shows the three fictional projects on blue with white title bars, discipline lists, sticky stacking, and the stepped clip at the bottom of the stack.
- Closing "All works" and "start the project" slabs and the block-grid footer with copyright, privacy, and terms are present.
- Only the six §1 colours appear; no other hex values anywhere in the build.
- No cookie banner, form, pricing, testimonials, or social row exists.
- Reduced-motion mode shows everything at rest with no sliding or rising.
- At 1440×900 and 390×844 there is no horizontal scrollbar and no wrapped hero line.
