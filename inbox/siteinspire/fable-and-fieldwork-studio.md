---
title: Fable & Fieldwork
sourceUrl: https://cincodesign.com/
siteType: Agency & Studio
author: tole
tags: brand studio, portfolio grid, oversized typography, fullscreen menu, product design
---

# Fable & Fieldwork

## Role

You are a senior front-end engineer rebuilding, from scratch, the homepage of a fictional brand-and-product design studio, Fable & Fieldwork: a dark typographic hero with floating project imagery, a featured-work mosaic, a client-category index, a giant studio statement, and a saturated colour footer. One self-contained page, semantic HTML, modern CSS, a little vanilla JavaScript; any framework must still match the spacing, type scale, and timings below.

## Goal

Recreate a confident, established design studio. Within one screen the visitor learns it does two things — brand and product — then scrolls through nine pieces of work, a category index, a three-line manifesto, and a bold footer asking them to start a project. Everything is oversized and deliberate: huge tight-tracked headlines, small uppercase pill buttons, generous white space, and saturated full-bleed colour fields. Motion is restrained: hover colour cross-fades, corner-radius morphs on work tiles, a self-recolouring full-screen menu, and line-masked headline reveals.

## Rules

- Fictionalise everything. The studio name is Fable & Fieldwork. Every client name, project title, and link in your build must be invented; do not use any real company, product, or place names anywhere in copy, alt text, or code comments.
- All links are placeholders: use `https://fable-fieldwork.example/...` style URLs or in-page anchors, and any email address must end in `.example` (for example `hello@fable-fieldwork.example`).
- Media is represented by labelled placeholder boxes only. Each placeholder is a flat colour block (or a subtle two-stop gradient between palette colours) with a small centred label describing what would sit there, for example `[Placeholder: hero project film, 3:2]`. Do not hotlink, embed, or imitate real photography, video, logos, or client artwork.
- No cookie banner, consent bar, newsletter modal, chat widget, or pop-up of any kind.
- Use only the seven measured hex values listed in §1. Every other colour must be derived from those (opacity, blending) or described in words without a hex value.
- Do not invent animation durations. Every millisecond figure in §8A is measured; anything marked "not recorded" must be implemented with a sensible default and must not be presented as a measured value.
- Keep the page fully usable with JavaScript disabled: all copy, work tiles, and footer links visible; the menu button may simply anchor to the footer navigation.
- Respect `prefers-reduced-motion`: disable parallax, line reveals, and the menu colour animation, and show all content in its final state immediately.
- Interactive elements need visible focus states: a 0.125rem solid outline in the electric blue, offset by 0.125rem.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values maximum)

- Warm off-white `#fdfcf9` — the light page background, text on dark fields, and the fill of light buttons.
- Deep indigo-black `#07001c` — primary text on light sections, the hero background field, dark buttons, and the default full-screen menu background.
- Electric blue `#005de9` — the primary accent: blue pill buttons, button hover fills, the menu button field, and focus outlines (described, same family).
- Sky highlight blue `#2cb3ff` — the blurred "orb" glow inside the full-screen menu in its default state.
- Bright red `#ff445a` — the full-bleed footer background field and one of the menu recolour states.
- Saturated violet `#811eff` — another full-screen menu recolour state.
- Mid grey `#a4aab0` — client names and other secondary labels on light sections.

Other saturated brights (magenta, lime, mint, mustard, coral) appear in menu orbs and project artwork without hex values here; pick equivalents by eye inside placeholder boxes only, never as UI chrome. The page alternates full-bleed colour fields — dark hero, off-white work/clients/statement, red footer — with a transparent fixed bar whose text flips between off-white and dark per section.

### Typography

Two typefaces, described by character only:

- A variable grotesque sans for almost everything: slightly condensed, editorial, tight apertures, letter-spacing about -0.02em at display sizes, headline weight 475–500 (never bold); button labels weight 700.
- A variable serif, soft and slightly quirky, used sparingly for accent phrases inside sans headlines (work-intro tail, footer call-to-action second line). Weight about 400, line-height 0.75–1.

Measured type scale (desktop, root 16px):

- Hero / statement display: 9rem, weight 500, line-height 1, letter-spacing -0.02em.
- Menu links: 6rem, weight 500, line-height 0.9, letter-spacing -0.02em.
- Section headline (sans): 4rem, weight 500, line-height 1.1; serif companion also 4rem.
- Work-section intro: 3rem sans at line-height 1.15, with the serif tail at 3rem.
- Category index links: 3rem, weight 500, line-height 1.15.
- Lead paragraph: 2rem, weight 500, line-height 1.15, maximum width about 56rem.
- Footer menu links: 2rem, weight 500, line-height 1.3.
- Project titles: 1.5rem, weight 500; client names above them at 1.5rem, weight 600, in mid grey.
- Secondary menu links (social / contact column): 1.5rem.
- Small footer links: 1rem. Legal line: 0.75rem.
- Pill button labels: 0.75rem, weight 700, uppercase, letter-spacing 0.06em, line-height 0.9.

Layout: content column max-width 90rem centred; side padding 3rem desktop / 1.5rem small; large sections 8rem vertical padding; footer inner column near 1400px, 5rem top / 6rem bottom padding, min-height about 80vh. Radii are a signature: pills fully rounded (10rem), work wrappers animate to 1.25rem on hover, hero imagery 1.25rem, one hero image a full circle (50%).

## §2 Fixed navigation and full-screen menu

A fixed transparent bar spans the top (min-height 4.5rem desktop, 3.5rem small; side padding 3rem / 1.5rem). Left: a simple invented "Fable & Fieldwork" wordmark. Right: a menu button, pulled slightly into the margin, whose two-stroke icon morphs into a close cross when open.

The button opens a full-viewport menu (100dvh, side padding 3rem) starting on the electric blue field: four giant 6rem links — Work, Approach, Studio, Clients — plus smaller 1.5rem links (Careers, Contact, and two generic social links to fable-fieldwork.example). Behind them, bleeding off the left edge, an enormous blurred orb (about 62.5rem, blur about 600px, sky highlight blue) makes a soft luminous wash.

The signature interaction: hovering (or focusing) each giant menu link recolours the whole menu. The menu background, the orb, the link text, and the wordmark all cross-fade together over 800ms with a power2.inOut-style ease. Measured pairings to reproduce: the first link turns the menu warm off-white with a sky-blue orb and dark text; the second turns it bright red with a magenta orb (described, no hex) and off-white text; the third turns it saturated violet with a fuchsia orb (described, no hex); the fourth returns it to deep indigo-black with a deep blue orb (described, no hex). On mouse-leave everything eases back over the same 800ms to the default deep indigo-black background, electric blue orb, and off-white text. On touch devices, tapping a link simply navigates; do not trap the first tap for colour preview.

With the menu closed, the bar's text adapts to the section beneath (off-white over dark/red, dark over light) via an intersection observer swapping two CSS variables; swap timing not recorded, keep it near-instant.

## §3 Hero — brand and product

The hero fills the first viewport on the deep indigo-black field, off-white text, overflow clipped horizontally. The headline is built from three stacked rows of 9rem type with deliberate horizontal offsets, reading (fictionalised copy, keep this structure):

- Row one, indented about 10% from the left: the word "Brand", then a large ampersand, then the word "product". "Brand" and "product" are links (to the work index, filtered by discipline in spirit; here both point to fable-fieldwork.example anchors). The currently active discipline carries a thick underline: a 10px bar in the current text colour, full width under "Brand" and inset by 2.5rem under "product", which scales in from the left. Hovering the inactive word previews the same underline growing from the left; leaving retracts it to the right. The underline transition is 500ms ease-in-out (measured in CSS and confirmed in rendered capture as a 500ms transform transition).
- Row two, pushed to the right with a wide gap: a blue pill button labelled "Our approach" with a small arrow icon, followed by the words "innovation for".
- Row three, indented about 5rem: the words "leaders of next", followed by a second blue pill button, also "Our approach" with an arrow icon, sitting on the baseline row.

Five floating placeholder panels sit behind/between the rows: wide (about 33rem) top, 20% from left; smaller (about 18rem) top-right; circular (about 25rem, radius 50%) mid-left; small (about 17rem) lower-left-of-centre; wide (about 30rem) lower-right, layered above. Radius 1.25rem, pointer-events none, two-speed parallax drift on scroll (distances not recorded; keep subtle, disable under reduced motion). Switching "Brand"/"product" swaps the panel set and moves the underline; cross-fade duration not recorded.

Hero elements fade/slide in on load; per-element delays were not recorded, so use a tasteful staggered fade-up. Initial hidden states must be applied by JavaScript only, never baked into markup.

## §4 Work intro and featured project

Below the hero the page turns warm off-white with deep indigo-black text. A large intro headline at 3rem reads, in fictionalised form: "Creative intelligence, innovation and impact" in the sans, continuing "across brand ecosystems." in the serif accent face on the same visual block. Beneath it, a secondary pill button — transparent fill, 2px solid dark border, dark uppercase label "See all work" with a small arrow icon — which fills dark with off-white text on hover.

One featured project spans the content width: media placeholder in a 3/2 wrapper, then client name in mid grey (1.5rem semibold) and title (1.5rem medium, narrow 16–19rem measure so it wraps short). Invent both, e.g. "Northbeam Athletics" / "A problematic system, rebuilt at global scale." A "See project" pill floats bottom-right inside the media, transparent until hover/focus; choose light or dark variant per tile for contrast.

## §5 Work mosaic — eight further projects

After the featured piece, eight more projects flow in a wrapping flex mosaic with 1.5rem row gaps. On desktop (min-width 768px) the tile widths follow a repeating eleven-step rhythm; with eight tiles you will use the first eight steps: 50%, 50%, 40%, 60%, 33.33%, 33.33%, 33.33%, then 25% for the eighth (the rhythm continues 25%, 25%, 25% if more tiles are added). Each tile has padding of 0.75rem sides and 3rem bottom, so the mosaic feels airy rather than gridded. The 60% tile is special: it lays out as a row, media beside a details column about 30rem wide aligned to the top.

Media aspect ratios also follow the rhythm: tiles 1, 5, and 8 are square (1/1); tiles 4, 6, 9, and 11 are portrait (4/5); the rest default to 3/2. Every media wrapper clips its contents, transitions border-radius over 400ms, and on hover its corners round to 1.25rem (one measured variant rounds to 0 instead; pick the rounding-up behaviour consistently). Some tiles carry a hover state where a still poster swaps to a moving loop; represent this with a second placeholder layer that cross-fades in on hover, duration not recorded, and never autoplay anything with sound.

Each tile's text block repeats the featured pattern: invented client name in mid grey, invented one-line project title beneath, and the floating "See project" pill at the media's bottom-right on hover. Suggested fictional pairings (invent your own equivalents): a toolmaker with "Trust that doesn't flinch.", a software company with "Builds well with others.", a lighting brand with "Built to go.", a luggage label with "A travel experience meant to move.", a sportswear event with "All-star weekend, reimagined.", a knife maker with "Just take my wallet.", a data platform with "Where everything connects.", and a health-tech brand with "A powerful story of living better." Keep titles short, confident, and free of real brand references.

Close the section by repeating the "See all work" pill.

## §6 Clients and categories

A two-column grid (equal columns, 4rem gaps) on the off-white field. Left column: a lead paragraph at 2rem, maximum width about 56rem: "From start-ups to household names, we build enduring brands across categories." Right column: a vertical index of five category links at 3rem — Lifestyle, Outdoor, Sport, Gaming, Technology — each with a small arrow icon that sits beside the word, followed by a sixth link, "See all clients", in the same style. Hovering a category link shifts its colour toward the electric blue family (exact hover colour described, no additional hex) and nudges the arrow; the nudge distance and duration were not recorded, so keep it small and quick without claiming a measurement. The whole section carries extra bottom margin (about 12rem on desktop, 6rem on small screens) to separate it from the statement below.

## §7 Studio statement and footer

### Studio statement

Three more rows of 9rem display type on off-white, mirroring the hero's construction: "Great design" on the first row; the second row indented about 15% containing a secondary pill button labelled "Our studio" followed by "moves us"; the third row "all forward" followed by another "Our studio" pill. The buttons behave exactly like the hero pills but in the secondary (outlined) style, filling dark on hover. Headline lines reveal with a masked line rise when scrolled into view (see §8A).

### Footer

The footer is a full-bleed bright red field with off-white text and a huge blurred orb (about 75rem, deep blue family, described without hex) bleeding off the lower-left, echoing the menu. Inside, a grid of two columns (roughly 2fr / 0.5fr) with a large 12rem bottom margin: left, a call to action at 4rem reading "We partner with brands working" in the sans and "to shape what comes next." in the serif accent, followed by a secondary pill button labelled "Start a project" (off-white outline on red; hover fills off-white with dark text, or electric blue — both variants were measured in CSS; choose the off-white fill for the footer). Right, two stacked link lists: primary links at 2rem (Work, Approach, Studio, Clients) and smaller 1rem links (Careers, Contact, and the two generic social links), all pointing at fable-fieldwork.example placeholders.

Footer link hover is a group effect, measured in both CSS and rendered capture: hovering anywhere in the footer link area fades every footer link to 50% opacity over 300ms, except the one actually hovered, which stays at full opacity. Implement with a `:has()` selector or a small script, and make sure keyboard focus produces the same emphasis for the focused link.

The legal row closes the page at 0.75rem: a fictional copyright line such as "© Fable & Fieldwork 1998 — 2026", a "Privacy policy" link, and "All rights reserved", spread across the width. The footer block is tall — minimum height around 80vh — so the red field feels like a final full screen, not a strip.

## §8A Motion Table

Evidence hierarchy used: rendered capture events first, then measured CSS, then script literals, then live impression. Anything not observed is marked "not recorded" and must not be given an invented millisecond value in the build.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover / focus | Pill buttons (all variants) | Background, text, and border colours cross-fade; blue buttons darken, outlined buttons fill | 200ms | ease | Rendered capture (repeated 200ms colour/background/border transitions) + CSS `transition: all .2s` |
| Hover | "See project" pill inside work tiles | Colour cross-fade as it appears over the media | 200ms | ease | Rendered capture |
| Hover | Work tile media wrapper | Corner radius morphs up to 1.25rem (all four corners) | 400ms | ease | Rendered capture (400ms radius transitions, desktop) + CSS `transition: border-radius .4s` |
| Hover | Footer links (group) | All links fade to 0.5 opacity except the hovered/focused one at 1 | 300ms | ease (CSS shorthand, no easing named) | Rendered capture (300ms opacity transitions; sampled opacity 1 → 0.5) + inline CSS |
| Hover / focus, and active state | Hero "Brand" / "product" underline bar | Bar scales horizontally from 0 to 1, origin left on entry, right on exit; 10px thick desktop, 4px tablet/mobile, 2.25px at 320px | 500ms | ease-in-out | CSS `transition: transform 0.5s ease-in-out` + rendered capture (500ms transform, ease-in-out) |
| Hover / focus | Giant menu link | Menu background, blurred orb, link text, and wordmark all recolour together to that link's palette pairing | 800ms | power2.inOut | Script literal (animation library tween, duration 0.8s) |
| Mouse-leave | Giant menu link | Menu colours ease back to default dark field, electric blue orb, off-white text | 800ms | power2.inOut | Script literal |
| Scroll into view | Statement / intro headline lines | Lines rise from below inside a mask (translateY 100% → 0) while fading in, staggered per line | 1200ms per line, 200ms stagger | power1.out | Script literal (split-text line animation, duration 1.2s, stagger 0.2s, scroll trigger at viewport centre) |
| Click | Page-transition links (menu and primary navigation) | Navigation is delayed briefly to let an exit transition play | 500ms delay | not recorded | Script literal (500ms timeout before location change) |
| Open / close | Full-screen menu container | Height animates as the menu opens/closes | 500ms | not recorded (CSS shorthand) | Measured CSS `transition: height .5s` |
| Hover | Category index links and arrows | Colour shift toward electric blue; arrow nudge | not recorded | not recorded | Live impression only |
| Hover | Work tile poster → loop swap; "See project" pill fade-in | Cross-fade of media layers; pill opacity 0 → 1 | not recorded | not recorded | CSS initial opacity 0 observed; no timed event captured |
| Scroll | Hero floating panels | Two-speed parallax drift (fast and slow layers) | not recorded | not recorded | Class names / live impression only |
| Load | Hero headline rows and button groups | Staggered fade-up entrance from transparent | not recorded | not recorded | Initial opacity 0 in CSS; per-element timing not captured |
| Scroll | Fixed navigation bar | Text colour flips between off-white and dark as light/dark sections pass beneath | not recorded | not recorded | Script literal (intersection observer swapping variables) |
| Always | Loading spinner (if any) | Rotation loop | 800ms | linear, infinite | Measured CSS keyframes; only keyframe animation in the stylesheet — do not add decorative loops elsewhere |

Notes: no bounce/elastic/spring easings were measured; the stylesheet's single cubic-bezier(.645, .045, .355, 1) belongs to a minor max-width transition — do not generalise it. Smooth scrolling was present via a library; parameters not recorded, keep native anchors and reduced-motion intact.

## Responsive

Measured breakpoints: 1440px, 1280px, 992px, 768px, 479px, plus a 320px underline adjustment. Capture covered 1440×900 and 390×844.

- At and below 991px: display type steps down (hero/statement from 9rem toward 5rem, menu links from 6rem to 3rem, section headlines from 4rem to 3rem, intro from 3rem to 1.5rem, category links from 3rem to 1.5rem, lead paragraph from 2rem to 1.5rem); the hero underline thins from 10px to 4px and its product-side inset shrinks from 2.5rem to 1rem; the menu orb shrinks to about 50rem and shifts further off-canvas; large section padding reduces from 8rem to 6rem.
- At and below 767px: the work mosaic collapses to a single column — every tile 100% wide, alternating side padding (even tiles padded right, odd tiles padded left, details blocks padded to match) so the column zig-zags slightly instead of forming a straight stack; the eleven-step width/aspect rhythm no longer applies. Page side padding drops to 1.5rem, the navigation bar minimum height to 3.5rem, and the clients grid and footer grid stack into one column.
- At and below 479px: keep the single-column layouts, ensure the 5rem display lines wrap without horizontal scrolling (the hero already clips overflow-x), and keep pill buttons on one line with their labels un-truncated.
- At 320px: hero underline thins to 2.25px; nothing else changes structurally.
- Touch: hover-only affordances (the "See project" pill, poster-to-loop swap, footer group fade) must not hide information — tiles remain fully tappable links with visible client and title text at all times.

## What does not exist

- No cookie/consent banner, privacy pop-up, or preference centre (the original has one; it is deliberately excluded from this replica).
- No newsletter signup, email capture form, chat widget, or exit-intent modal.
- No search, filtering UI, or pagination on the homepage; the work mosaic is a fixed editorial selection.
- No pricing, services table, testimonial carousel, logo wall, statistics band, or team grid on this page.
- No blog/news section, no social feed embed, and no map.
- No dark-mode toggle; colour fields are fixed per section.
- No real photography, video, client logos, or brand artwork — placeholders only.
- No account, login, cart, or checkout functionality of any kind.

## Build

Build a single page (one HTML file with embedded or linked CSS/JS is fine) structured as: fixed navigation with full-screen menu overlay; hero header; work section (intro, featured tile, eight-tile mosaic, closing button); clients/categories section; studio statement section; red footer with legal row. Use semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1` for the hero headline, and heading order that matches the visual hierarchy.

Implementation notes: define the seven palette values as CSS custom properties; the navigation bar's adaptive colours are two variables swapped by an intersection observer. Menu recolour via 800ms CSS colour transitions driven by per-link data attributes, or a small tween helper. Line reveals: line spans in overflow-hidden wrappers, translated 100% down with opacity 0 (applied from JavaScript only), animated to rest over 1200ms with 200ms stagger at viewport centre. Mosaic: flex wrap with the §5 rhythm inside min-width 768px, single-column zig-zag below. Footer fade: pure CSS `:has()` plus `:focus-visible` equivalent. Placeholders are labelled boxes with role="img" and aria-labels, palette-derived colours varying per tile. Links point to `https://fable-fieldwork.example/` paths; contact email is `hello@fable-fieldwork.example`. No external fonts, images, scripts, or trackers are required — system grotesque/serif stacks with tight letter-spacing suffice.

## Verify

Check at 1440×900 and 390×844:

1. Hero: three offset rows of 9rem (desktop) type, active "Brand" underline, two blue "Our approach" pills, five floating labelled placeholders (one circular), dark field, no horizontal scrollbar.
2. Menu: full-viewport, four 6rem links, blurred orb off the left edge; hover recolours background, orb, text, and wordmark together over about 800ms and restores on leave; Escape closes and returns focus.
3. Navigation bar text flips off-white/dark as sections pass beneath.
4. Work: serif-tailed intro, outlined "See all work" pill filling on hover, full-width featured tile, eight tiles in the 50/50/40/60/33.33/33.33/33.33/25 rhythm with specified aspect ratios; corners round to 1.25rem over about 400ms and the "See project" pill appears on hover.
5. Clients: two columns desktop (lead paragraph; five 3rem category links plus "See all clients"), stacked on mobile.
6. Statement: three hero-mirroring rows, two outlined "Our studio" pills, masked line rise about 1200ms with 200ms stagger.
7. Footer: red field, blurred orb, 4rem call to action with serif second line, "Start a project" pill, link lists with 300ms group fade to 50% (hovered/focused at full), 0.75rem legal row.
8. Motion audit: buttons 200ms, tile radius 400ms, footer fade 300ms, hero underline 500ms ease-in-out, menu recolour 800ms; no other millisecond values presented as measured.
9. Content audit: all names/titles/links fictional, fable-fieldwork.example links, .example email, no cookie banner or modal, only the seven §1 hex values in code.
10. Accessibility: full keyboard path with visible focus, labelled placeholders, static reduced-motion mode, complete page with JavaScript disabled.
