---
title: Velora — Brand Experience Studio
sourceUrl: https://www.cyphr.studio/
siteType: Agency & Studio
author: tole
tags: agency, brand-experience, editorial, marquee, dark-hero
---
# Velora — Brand Experience Studio

## Role
You are a senior front-end developer and interaction designer rebuilding a single-page agency homepage as a faithful visual and motion replica. Build it as one self-contained page with semantic HTML, modern CSS, and vanilla JavaScript (a tween/scroll library may be used if it helps match the timings below). Every brand, project, article, person, place, and line of copy in this specification is fictional; use it exactly as written and invent no real-world names.

## Goal
Recreate the homepage of "Velora", a culture-first technology and brand-experience studio. The page feels like a printed poster system brought to life: a warm off-white ground, pure black blocks, one electric-blue accent used sparingly, enormous tall condensed uppercase headlines, tiny monospace labels in square brackets, and a recurring geometric motif of stepped columns with concave quarter-circle corner notches. Motion is the identity: a choreographed hero load with a typewriter headline, smooth inertial scrolling, line-by-line masked text reveals, parallax case imagery, vertical logo marquees, a draggable article rail, and a scrubbed footer pattern that assembles as it arrives.

## Rules
- One page only: fixed navigation with an overlay menu, hero, intro, latest work, a full-width page button, client logo marquee, insights slider, and footer. No extra routes, sections, forms, or calls to action beyond those specified.
- Use only the measured palette in §1. Do not introduce gradients except the black fade over the logo marquee, and do not add shadows, glows, or rounded "card" styling beyond the small corner radii described.
- All imagery is a labelled placeholder box (for example `[ Image: stadium crowd at dusk ]`) with a flat tonal fill; never hotlink or fabricate photographs. Logo placeholders are simple wordmarks in the display face.
- Links are inert placeholders pointing to `#` unless an email is given; the only email form allowed is `hello@velora.example`.
- Never add a cookie banner, consent dialog, newsletter popup, chat widget, or preloader percentage. The hero load choreography is part of the page, not a blocking loader screen.
- Respect `prefers-reduced-motion`: show final states immediately, stop marquees, and disable smooth scrolling.
- Keep text selectable, keep focus states visible, and make the menu, slider arrows, and article rail keyboard operable.

# Replica Specification

## §1 Palette and type
Measured colours (use these and no others):
- Warm paper ground: `#ecece9` — page background, light sections, menu panel, text on black.
- Ink black: `#000000` — hero visual block, client section, footer, text on paper, borders.
- Electric blue: `#212dd2` — text-selection background and the single accent moment (selection and one small status dot); never a section background.
- Near-white fill: `#f9f9f8` — the rising fill inside page buttons and split buttons on hover.
- Pure white: `#ffffff` — placeholder image highlights and text over photographic placeholders where paper would look grey.

Type, described by character (choose the closest freely available faces; do not name or load proprietary fonts):
- Display: a very tall, narrow condensed grotesque, regular weight, always uppercase, line-height 0.8–0.9, slight positive letter-spacing. Hero headline about 9.125em at desktop; section headlines about 6em; project titles about 2.8125em; menu links about 5.625em; the giant work heading may run to roughly 27em and bleed off both edges.
- Body: a clean, neutral humanist sans, light weight (300), 14px base scaled fluidly with viewport width (the whole layout scales from a 1440px design width), line-height about 1.4. Large intro paragraphs about 1.375em with tight -0.04em tracking and line-height 1.
- Labels: a monospace face, uppercase, 0.625–0.75em, letter-spacing around -0.03em, often wrapped in square brackets such as `[ Intro ]` or `[ Read ]`.
- Layout tokens: page padding 1.125em; gaps of 0.5em, 0.875em, 1.125em, 1.5em, 1.75em, 2em, 2.5em, 3em; hairline 1px black borders; corner radius 0.5em on pattern blocks, 1em in the footer; container maximum width 90em. The scrollbar is hidden; scrolling itself is smooth and inertial (see §8A).

## §2 Fixed navigation and overlay menu
A fixed bar sits inset 1.125em from the top, left, and right edges, above everything, in `mix-blend-mode: difference` with paper-coloured content so it inverts over black and light sections alike. Left: the wordmark "VELORA" in the display face, about 1.5em. Centre: a small bracketed status label reading `[ home ]` flanked by bracket glyphs. Right: a `MENU` button in monospace with a small plus/close glyph built from two crossing lines. On load the whole bar starts translated up out of view and slides down as the final step of the hero choreography. On scroll down it hides in three pieces (logo slides left, centre label slides up, button slides right, once the scroll delta passes about 25px); scrolling up brings all three back.

Clicking `MENU` opens a panel fixed to the right edge: about 27.5em wide, inset 0.5em from the top, right, and bottom, paper background, 1px black border, 1em radius, generous top padding (about 4.5em), with a dimmed overlay behind it. Inside, five enormous uppercase display links stack vertically — Work, About, Insights, AI Visibility, Contact — each clipped so its characters slide in from the left with a 10ms per-character stagger, while secondary items (a copy-email row reading `hello@velora.example`, social links, and a small copyright line) rise 2em and fade in with a 30ms stagger. A solid black highlight block sits behind the current page's link and, on hover, flips smoothly to whichever link is hovered (a FLIP-style move, §8A); leaving the list returns it to the current link. The close glyph's two lines rotate and slide on hover. Closing reverses the panel off to the right and fades the overlay.

## §3 Hero
The hero is exactly one viewport tall (100svh), paper ground, top padding about 4.2em, a flex column with space between. Most of its height is a single black visual block with 0.5em rounded corners and hidden overflow. Inside that block, an abstract pattern of vertical columns is built from stacked rectangles in paper colour: four column groups of differing widths (one double-width), each block separated by concave quarter-circle notches cut into its corners — small radial-gradient masks at each corner so the black shows through as a scalloped bite. The pattern reads as a stepped, architectural skyline of off-white slabs on black. A small paper square near the top-right scales in during load.

Below/overlapping the block's lower edge sits the headline in the display face, uppercase, two lines: "SHAPING THE FUTURE" / "OF BRAND EXPERIENCE", set so wide it nearly touches both page edges. It is not present at first paint: after the pattern assembles, the headline types itself character by character with a blinking `|` cursor, at a random 10–80ms per character, then the cursor fades out. During load the black block grows from 50svh to 95svh max-height while rising into place, the columns un-stretch from a 3x horizontal scale, one wide column expands to 250% width, corner notches scale in with a 3ms stagger, and the navigation drops in last. As the user scrolls away, the whole pattern reverses under scrub: columns settle back, the wide column returns to 100%, and notches scale to zero by the time the hero bottom reaches about a quarter of the viewport height. No subheading, no button, no imagery in the hero — type and pattern only.

## §4 Intro
A full-viewport-height light section. A monospace eyebrow `[ Intro ]` sits at the top-left. Two columns of large text (about 1.375em, tight leading) occupy the middle band, left-aligned, each column roughly a third of the width with a wide gutter, and two tall portrait placeholder images are interleaved — one rising near the centre, one lower right — each labelled, for example `[ Image: fans filming a live show ]` and `[ Image: studio team reviewing a wall of screens ]`, with 0.5em radius and a slow parallax drift as the section scrolls. Copy, verbatim in spirit:
- Column one: "Brand experience has never been more critical or more complex. With journeys fragmenting across channels and expectations constantly evolving, the brands that thrive do not just sell products — they create genuine connections that transcend individual touchpoints and turn customers into lifelong advocates."
- Column two: "Velora is a culture-first technology and experience studio leading brands to winning outcomes. We decode what makes audiences move, then design platforms, products, and AI-powered experiences that give clients an advantage in experience, ownership of their data, community, and their future — using technology to deepen human connection rather than replace it."
Paragraphs reveal line by line: each line sits in an overflow-hidden mask and translates up into place when it enters the viewport (§8A). A custom cursor label (small black pill, monospace uppercase, 1px paper border, following the pointer with a soft lag) appears over interactive zones reading, for example, "View" or "Drag"; it is invisible otherwise.

## §5 Latest work
A light section headed by a monospace eyebrow and the display headline "Latest work", followed by four case tiles in a wrapping flex grid: the first tile spans the full width, the next two sit side by side at 50% each, and the fourth spans full width again. Each tile is about 50em tall, capped at 90vh, overflow clipped, with a full-bleed placeholder image (`[ Image: … ]`) that parallaxes vertically inside its frame and scales to 1.05 on hover. Overlaid at the top of each tile, in paper colour, a row holds the project title in the display face (about 2.8125em, uppercase) on one side and a short description (max-width about 15em, balanced wrapping) on the other; the second tile mirrors this arrangement. Fictional projects:
1. "Pulsewave" — "Fan engagement strategy that rewards fandom" — `[ Image: crowd with glowing wristbands ]`.
2. "North Fairway League" — "Engagement strategy that rewards fandom" — `[ Image: golfer silhouetted at sunset ]`.
3. "Copper Ranch Spirits" — "Digital experience and membership" — `[ Image: amber bottle on dark wood ]`.
4. "Milo — AI Mixologist" — "AI-powered conversation inspiring cocktail culture" — `[ Image: bartender pouring a smoked cocktail ]`.
Title lines use the masked line reveal on hover/scroll, and the whole tile is one link. Below the grid, a full-width page button about 6.5em tall with a top hairline border centres the label "View all projects" repeated in a row that drifts horizontally; on hover a near-white fill scales up from the bottom behind the text and the text colour inverts.

## §6 Client logo marquee
A black section, paper text, headed by the display headline "In Good Company" (about 6em, uppercase) with a monospace eyebrow. Beneath it, a logo wall about 50em tall (max 90vh) with hidden overflow and a vertical black gradient overlay fading the top and bottom 30% to solid black. Inside, several vertical columns of logo placeholders (each about 16.25em wide by 6em tall, spaced 5em apart, simple display-face wordmarks such as "PULSEWAVE", "FAIRWAY", "COPPER RANCH", "MILO", "ORBITAL", "KESTREL", "HALCYON", "MERIDIAN") scroll continuously — alternating columns travel up and down in a seamless loop. The marquee only runs while the section is in view, pauses off-screen, and reverses direction when the page scroll direction reverses, easing through the change rather than snapping. A small rotating circular badge (a simple smiley/star glyph in a ring) turns a full -360 degrees over 10 seconds, linear, looping, while visible.

## §7 Insights slider
A light section with eyebrow, the display headline "Insights & Opinions", and an introductory paragraph: "Welcome to Insights & Opinions, where we dissect brand experience, decode cultural movements, and explore what happens when commerce, community, and technology collide in the AI era." Below, a horizontal article rail bordered top and bottom with hairlines. Five article slides, each full-height with padding, hold: a date in display numerals split by a dot (for example "27 . 05"), a headline in the display face (about 2.8125em), a two-to-three-line excerpt in body text, a `[ Read ]` monospace label, and a portrait placeholder image about 14em wide with a 1:1.25 aspect ratio and 0.5em radius that zooms to 1.08 on hover. Fictional articles:
1. 27.05 — "From Broadcast to Play-Cast: How Gamified Live Streams Are Rewriting Sport" — excerpt about a match premiering inside a game app rather than on television.
2. 21.05 — "The Secret Sauce: Why Some Digital Fan Experiences Become Cultural Touchstones" — excerpt about forgettable versus beloved fan platforms.
3. 19.05 — "Passion to Participation: Gamified Loyalty in Sports" — excerpt about points schemes giving way to always-on ecosystems and first-party data.
4. 07.05 — "The Fervency Code" — excerpt about fandom as emotion, identity, and belonging.
5. 15.04 — "Game On: How Sports Fans Are Calling the Shots" — excerpt about the communal viewing ritual disappearing.
The rail is draggable with inertia and snap, can be advanced by split arrow buttons (two halves divided by a hairline, arrows sliding out on hover as a near-white fill rises), and by small bracketed bullet buttons beneath. Moving to a slide animates over 725ms with the house easing; the active slide's text rises 2em and fades in with 200ms/300ms delays while its image settles from 0.9 scale. Slide background colour transitions over 250ms on hover/active change. A final full-width page button reads "View all articles" with the same rising-fill hover as §5.

## §8 Footer
A black footer whose inner column is one viewport tall. The top two-thirds is another pattern visual like the hero's — stepped paper columns with concave corner notches at a larger 1em radius — which assembles under scroll scrub as the footer enters: columns slide in from -115% horizontally, notches scale up, corner radii morph between square and rounded, and the whole pattern settles with a slight 0.96 vertical squash at the end. Below it, a row of small monospace links (Privacy Policy, Cookie Policy, Terms & Conditions) with underline-wipe hovers, social links (Instagram, LinkedIn, a music playlist), and a final line in tiny uppercase monospace: "© 2026 Velora Studio Ltd — All rights reserved", with the year updating automatically. Footer top padding grows from the page padding to about 4em under scrub as it arrives. No newsletter form, no big call-to-action headline.

## §8A Motion Table
Evidence priority: rendered capture first, then measured stylesheet values, then script literals. The house easing is cubic-bezier(0.65, 0.01, 0.05, 0.99) and the house default duration is 725ms; the load easing is cubic-bezier(0.6, 0.01, 0.05, 1). Anything not listed here is "not recorded" — do not invent timings for it.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero pattern columns | Un-stretch from 3x horizontal scale; block grows 50svh→95svh and rises | 500ms per step | cubic-bezier(0.6, 0.01, 0.05, 1) | script literal |
| Page load | Hero wide column / corner notches | Width to 250%; notches scale in, 3ms stagger | 500ms | cubic-bezier(0.6, 0.01, 0.05, 1) | script literal |
| Page load | Hero headline | Typewriter, one character at a time, `\|` cursor | 10–80ms per character, random | none (linear steps) | script literal |
| Page load | Typewriter cursor | Fade out and remove | 500ms | cubic-bezier(0.6, 0.01, 0.05, 1) | script literal |
| Page load | Fixed navigation | Slides down from -200% vertical | 500ms | cubic-bezier(0.6, 0.01, 0.05, 1) | script literal |
| Scroll (scrub) | Hero pattern | Columns, wide column, and notches reverse to rest state | scrubbed, nominal 1000ms timeline | linear | script literal |
| Scroll | Whole page | Inertial smooth scrolling | 1250ms | exponential out, 1 − 2^(−13t) | script literal |
| Scroll direction change | Nav logo / centre / button | Slide out sideways/up once delta passes ~25px, return on scroll up | 725ms default | power4-style out | script literal |
| Click MENU | Menu panel + overlay | Panel slides in from 120% right, overlay fades in | 725ms default | cubic-bezier(0.65, 0.01, 0.05, 0.99) | script literal |
| Click MENU | Menu link characters | Slide in from -100%, 10ms stagger, 100ms offset | 725ms default | cubic-bezier(0.65, 0.01, 0.05, 0.99) | script literal |
| Click MENU | Menu secondary items | Rise 2em and fade in, 30ms stagger | 725ms default | cubic-bezier(0.65, 0.01, 0.05, 0.99) | script literal |
| Hover menu link | Highlight block | FLIP move behind hovered link | 500ms | cubic-bezier(0.65, 0.01, 0.05, 0.99) | script literal |
| Leave menu list | Highlight block | FLIP return to current link | 400ms | cubic-bezier(0.65, 0.01, 0.05, 0.99) | script literal |
| Hover close glyph | Close lines / inner bars | Lines rotate 135deg; bars slide through with 0/100ms delays | 550ms | cubic-bezier(0.65, 0.01, 0.05, 0.99) | rendered capture |
| Scroll into view | Masked text lines | Translate up from 110% inside overflow mask | 500ms | cubic-bezier(0.65, 0.01, 0.05, 0.99) | rendered capture |
| Hover case tile | Case background image | Scale to 1.05 | 625ms | cubic-bezier(0.65, 0.01, 0.05, 0.99) | rendered capture |
| Hover zoom target | Article / intro images | Scale to 1.08 | 725ms | cubic-bezier(0.65, 0.01, 0.05, 0.99) | rendered capture |
| Hover page/split button | Rising fill / arrow | Fill scales Y 0→1 from bottom; arrow slides out -100% | 500ms | cubic-bezier(0.65, 0.01, 0.05, 0.99) | rendered capture |
| Hover footer / text link | Underline pseudo-element | Scale X wipe, origin flips left/right | 400ms | cubic-bezier(0.65, 0.01, 0.05, 0.99) | rendered capture |
| Hover article slide | Slide background | Background-colour change | 250ms | ease | rendered capture |
| Click arrow / bullet / drag | Article rail | Move to slide with inertia and snap | 725ms | cubic-bezier(0.65, 0.01, 0.05, 0.99) | script literal |
| Slide becomes active | Slide text / image | Text rises 2em, fades in (200/300ms delays); image 0.9→1 scale | 400ms | cubic-bezier(0.65, 0.01, 0.05, 0.99) | measured CSS |
| Section in view | Logo marquee columns | Seamless vertical loop, alternating direction; reverses with scroll direction | computed from column height and speed factor 20; exact loop ms not recorded | none (linear) | script literal |
| Section in view | Rotating badge | Rotate -360deg, looping | 10000ms | none (linear) | script literal |
| Scroll (scrub) | Footer pattern | Columns slide from -115%, notches scale, radii morph, 0.96 squash | scrubbed, nominal 1000–2000ms timeline | linear | script literal |
| Pointer move | Cursor label pill | Follows pointer with lag; opacity fade on zone enter/leave | fade 200ms; follow lag not recorded | ease for fade; power3-style for follow | measured CSS + script literal |
| Hover heading lines | Single lines in masked heading | Lines rise from 110% on hover | 500ms | cubic-bezier(0.65, 0.01, 0.05, 0.99) | measured CSS |

## Responsive
The layout scales fluidly: the root font size is derived from viewport width against a 1440px design width on desktop, re-based at 991px (tablet, 1000px design width), 767px (mobile landscape, 767px), and 479px (mobile portrait, 480px), so em-based sizing shrinks proportionally instead of reflowing abruptly. At and below 991px the display sizes step down (hero headline toward 6em, menu links grow relatively larger at 8em then 6em), the menu panel widens, case-tile captions stack vertically with the description below the title, and hover-only effects are disabled in favour of touch. At and below 767px page padding becomes 1.25em and intro columns stack; at and below 479px the second case tile's caption left-aligns, article images shrink to about 10em by 13em, logo placeholders shrink to 12em by 4.5em, and the marquee runs at half speed at widths of 600px and under. Rendered capture confirmed the page at 1440×900 and 390×844 with no horizontal overflow; mobile capture produced far fewer animation events than desktop (hover-driven transitions do not fire on touch), so mobile hover timings are not recorded and must not be assumed — implement the touch states as instant or tap-triggered equivalents of the desktop ones.

## What does not exist
No cookie or consent banner, no newsletter signup, no contact form, no pricing, no team grid, no testimonials, no statistics counters, no video, no search, no breadcrumb, no back-to-top button, no light/dark toggle, and no footer call-to-action headline. There is no subheading or button in the hero, no description text inside the logo marquee, and no pagination numbers under the article rail beyond the bracketed bullets. Do not add any of these.

## Build
Build a single page with: (1) the fixed difference-blend navigation and right-side overlay menu with FLIP highlight; (2) the 100svh hero with the notched-column pattern, load choreography, typewriter headline, and scrubbed exit; (3) the intro with masked line reveals, two parallax placeholder images, and the lagging cursor label; (4) the four-tile latest-work grid (full, half, half, full) with hover zoom and the repeated-label page button; (5) the black client section with alternating vertical logo marquees, gradient fades, direction reversal, and rotating badge; (6) the draggable insights rail with arrows, bullets, and active-slide text rise; (7) the scrub-assembled footer pattern with link row and auto year. Use the §1 tokens throughout, keep every placeholder labelled, and wire smooth inertial scrolling with the §8A parameters. All copy is the fictional copy given above.

## Verify
Check at 1440×900 and 390×844: hero fills the viewport, headline types in and ends cursor-free, navigation inverts over black sections and hides/reappears with scroll direction, menu opens from the right with staggered characters and a highlight that follows hover, intro lines reveal once, case tiles follow the full/half/half/full rhythm with 1.05 hover zoom, marquee columns move in opposite directions, pause off-screen, and reverse on scroll-up, the article rail drags with snap and its arrows/bullets land on slides in 725ms, the footer pattern assembles under scrub, selection colour is the blue accent, no horizontal scrollbar appears, reduced-motion shows final states, and no banner, popup, form, or extra section exists anywhere on the page.
