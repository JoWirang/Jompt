---
title: Lila Brume — Illustrator Portfolio
sourceUrl: https://sarahfatmi.com/
siteType: Portfolio
author: tole
tags: portfolio, illustration, horizontal-scroll, gsap, one-page
---

# Lila Brume — Illustrator Portfolio

## Role

You are a front-end developer and motion designer building a single-page, storybook portfolio for a fictional illustrator named Lila Brume. The page is not a conventional stacked website with a navigation bar, hero, grid, and footer in the usual order. It is one continuous illustrated scene that the visitor travels through sideways on desktop: a giant hand-drawn name, a parade of small character poses, a lamp-lit biography, a dark frieze wall covered with artwork, and finally a contact room with a frog, an owl, and a door. Every part of the experience — the drifting clouds, the cursor that carries a little "scroll" badge, the parchment note pinned in a corner, the characters that cycle like a flip-book — exists to make scrolling feel like turning the pages of a picture book. Your job is to reproduce that structure, palette, typography character, and motion behaviour faithfully, using entirely fictional names, copy, and placeholder artwork.

## Goal

Build one self-contained page that a visitor can scroll from start to finish and understand, without any menu, that Lila Brume is an illustrator and designer who invents characters and stories, works across editorial, branding, textile design, and typography, and can be contacted by email and social links at the end. On desktop the journey is horizontal: vertical wheel input is translated into sideways travel through a pinned, max-content strip. On mobile the same scenes stack vertically and scroll normally. The page must feel handmade and theatrical — flat colour fields, wobbly hand-lettered display type, paper-like off-white shapes against a soft periwinkle sky and a near-black plum night — while remaining legible, responsive, and honest about being a placeholder-driven replica rather than a copy of anyone's real artwork.

## Rules

- Fictionalise everything: the illustrator, the city she moved to, the collaborator, the typeface credit, the email address, and every social handle are invented. Use only `.example` domains for email and links, for example `hello@lila-brume.example` and `https://social.example/lilabrume`.
- Media are labelled placeholder boxes and simple inline SVG shapes you draw yourself (clouds, a character silhouette, a lamp cone, a frog, an owl, a door). Never hotlink, trace, or reproduce real artwork, logos, or photographs. Each placeholder carries a visible label describing what belongs there, such as `[Placeholder: editorial illustration — fox in a library]`.
- No navigation bar, no hamburger menu, no pricing, no shop, no blog, no form. The only links on the page are the email address and three social links in the final scene, plus two small credit links.
- No cookie banner, consent dialog, newsletter popup, chat widget, or analytics prompt of any kind.
- Colour is flat and limited. Use only the measured palette in §1; do not introduce gradients except for the lamp-light cone, which is a flat translucent shape, and do not add drop shadows to cards or text.
- Typography is hand-drawn in character: an irregular, slightly wobbly display sans with uneven letter heights for the giant name and headings, and the same family at small sizes for body copy. Do not name or load any proprietary typeface; pick a free hand-lettered-style font or draw the giant name as inline SVG letterforms.
- Motion timings come only from the Motion Table in §8A. Where the table says "not recorded", choose a tasteful value but do not claim it was measured. Never invent a millisecond figure and present it as observed.
- The custom cursor is decorative only: it must never hide the native pointer in a way that harms usability, and it must disappear on touch devices.
- Respect `prefers-reduced-motion`: disable the cloud drift, flip-book cycling, elastic letter entrances, and smooth-scroll easing, and present all scenes in their final state.
- Keep the whole experience on one page at one URL. Anchor links are not needed; scrolling is the interface.

# Replica Specification

## §1 Palette and type

Measured homepage palette (homepage HTML plus its own linked stylesheet only; no external page assets merged). At most seven colours are used in the build:

- Periwinkle sky — `#b2a6ff` — the page background for the opening scenes, cloud-shadow shapes, and the door panel in the final scene. This is the dominant field colour; the first screen should read as soft violet-blue, not white.
- Near-black plum — `#0c021c` — the night field: the frieze wall background, the footer room background, the scroll badge blob, the rising bottom panel, and most linework. It is almost black but visibly purple in large areas.
- Paper off-white — `#f5f5ed` — the giant name letterforms, the scroll badge lettering, and light shapes sitting on the plum field.
- Signal orange-red — `#ff4000` — tiny accents only: a character's beak, the frog's mouth line, small marks. Never use it for backgrounds or body text.
- White — `#ffffff` — biography paragraph text on the lamp scene and footer text on plum.
- Pure blue and pure green appear in the source only as mask/debug fills inside individual SVG illustrations; do not use them as interface colours. Describe any additional illustration colours in words (mustard, sage, dusty pink) inside placeholder labels rather than adding new hex values.

Type character: one hand-drawn display family throughout. Letterforms are irregular, with slightly rotated stems, uneven baselines, and playful counters — closer to marker lettering than to a geometric sans. Body size is fluid, roughly `clamp(14px, 2.3vh, 23px)` on desktop, regular weight only; there is no bold hierarchy. The giant name is not live text at all in spirit: it is drawn lettering filling most of the viewport height (about 92vh tall), split into an upper word and a lower word whose letters are separate shapes so they can stagger in from above and below. Small print (credits) is about 11px, centred, and fades in only near the end. Links inherit the text colour with no underline; affordance comes from the custom cursor change and context. Line length for the biography paragraph is short — about 82% of its lamp-scene column — with generous vertical margins, so the text floats inside the light cone rather than filling a card.

Layout primitives: full-viewport scenes (`100vw` × `100vh` equivalents) laid side by side in a max-content horizontal strip on desktop; fixed decorative layers (clouds, parchment note, scroll badge) floating above the strip; a dark panel that rises from the bottom edge behind everything when the journey starts. There are no cards, borders, or rounded rectangles in the interface chrome — shapes are organic SVG blobs and flat colour fields.

## §2 Fixed sky layer — drifting clouds

Three wide cloud bands sit fixed above the scene strip, each wider than the viewport (about `calc(100% + 40vh)`), positioned at different heights, each containing one simple cloud silhouette placeholder labelled `[Placeholder: flat cloud silhouette]`. They drift continuously leftwards at three different speeds, wrapping around when they leave the stage, and their speed responds slightly to scroll velocity so a fast scroll makes the sky hurry. On load they first drop into place from above with an elastic ease (see §8A). One middle cloud band passes behind the giant name once the visitor has scrolled past the name's right edge, creating a simple parallax depth cue; before that point all clouds float in front. The clouds never block clicks: pointer events are disabled on the whole layer. On mobile the clouds still drift but sit higher and smaller so they do not cover the stacked scenes.

## §3 Scene one — the giant name

The first scene is a full-viewport periwinkle field centred on the illustrator's name drawn as enormous off-white letterforms in two stacked words: "LILA" above, "BRUME" below, together about 92vh tall. Each letter is an individual shape. Small diamond (lozenge) marks sit along the seam between the two words, one above each lower letter, like rivets. The entrance choreography is the signature moment of the page: after a short delay the whole name block settles from a slight rotation and reduced scale to rest, the upper letters drop in from above with a vertical squash, the lower letters rise from below with the same squash, staggered letter by letter in opposite directions, and then the two word-halves slide together into their final locked position over a longer, smooth ease. Until that sequence finishes, scrolling is locked; the visitor watches the name assemble, then a small dark blob badge with the word "scroll" in paper-white lettering pops in at screen centre and begins following the cursor (see §7). There is no tagline, button, or menu in this scene — the name is the entire message. Provide an accessible heading with the same name for assistive technology, visually hidden or as the SVG's accessible label.

## §4 Scene two — character parade and lamp biography

The second scene continues sideways. First comes a row of sixteen small character-pose placeholders in a line, each labelled `[Placeholder: character pose 1]` through `[Placeholder: character pose 16]`, showing the same fictional character in successive poses. Only one pose is visible at a time inside a character frame about 53vh tall; the visible pose cycles to the next every 150ms, flip-book style, but only while this scene is within the viewport — it pauses when scrolled away in either direction and resumes on return. Beside the character, a parchment sheet placeholder and a tarot-card placeholder lean at slight angles, with a moon placeholder and a bookshelf placeholder completing a small still-life cluster, plus staircase and rock shapes that slide into place as the scene crosses the centre of the screen.

The biography sits inside a lamp scene: a large flat cone of light (a translucent paper-white polygon) falls from a lamp shape at the top, and inside the cone a short paragraph in white reads, in fictionalised form: "I recently moved to Valbrume and work here as an illustrator and designer. What I love most about my job is inventing new characters and stories! My favourite areas are editorial, branding, textile design and typography." As the visitor scrolls, the lamp and bookshelf drift one way, the staircase and rocks drift the other, and the light cone's clip widens, so the paragraph feels revealed by the lamp rather than merely scrolled past. All of this parallax is scrubbed directly to scroll position with linear easing — the scene moves exactly as much as the visitor scrolls, no more.

## §5 Scene three — the frieze wall of work

The third scene is a long near-black plum wall, offset from the previous scene by a margin of about 14vh, carrying roughly fifty artwork placeholders of varied sizes and aspect ratios arranged as an irregular frieze rather than a tidy grid: tall posters, square spots, wide spreads, small cards, a few SVG-shaped pieces. Each placeholder is labelled with a fictional project type, for example `[Placeholder: editorial spot illustration]`, `[Placeholder: textile pattern repeat]`, `[Placeholder: book cover]`, `[Placeholder: branding mascot]`, `[Placeholder: poster]`. There are no captions, titles, dates, filters, or click-to-enlarge behaviours — the wall is a visual torrent meant to be travelled past. As each piece enters from the right it arrives slightly rotated and offset, settling toward level as it crosses the screen, then tilts and drifts the opposite way as it leaves to the left; the rotation and offset are randomised per piece within a fixed range (about ±20 degrees, ±50px vertical, a tenth of the viewport width horizontal) and scrubbed to scroll. Entering this scene stops the cloud drift, so the sky freezes while the visitor is inside the dark gallery, and leaving back the way they came restarts it. The wall has no heading; its darkness against the periwinkle sky is the heading.

## §6 Scene four — contact room and credits

The final scene is a full-viewport plum room. A large hand-lettered placeholder reads `[Placeholder: hand-lettered "let's collaborate" sign]`, beneath which a short contact block in white says "Meet me here:" followed by the fictional email `hello@lila-brume.example`, then "and there:" followed by three fictional social links labelled Instagram-style, Twitter-style, and LinkedIn-style, pointing at `https://social.example/lilabrume`, `https://social.example/lila_brume`, and `https://social.example/in/lila-brume`. To one side stands a tall periwinkle door shape with a dark frame; a wide chalice-or-table shape crosses the foreground carrying a small frog character whose body and arms rise into view as the room arrives, and whose hand scales up last. Hovering the frog makes it duck back down; leaving it lets it rise again. An owl shape nearby keeps its eyes closed until hovered, when the eyelids open; leaving closes them again. A large organic shape sweeps across the room as it enters, and the page background behind everything turns fully dark at that point. Finally, a single line of 11px credits fades in centred at the bottom: "2026, designed and coded by Lila Brume and Theo Marchetti hand in hand, typography in a hand-drawn style by the Papillon collective." — with the collaborator and collective names as fictional links to `.example` addresses. The credits fade out again if the visitor scrolls back.

## §7 Fixed furniture — scroll badge, parchment note, custom cursor

Three fixed elements float above the journey. First, the scroll badge: a dark plum blob, wider than it is tall, containing the word "scroll" in small paper-white hand lettering. It appears at screen centre after the name assembles, then follows the cursor with a soft lag — the blob trailing slightly faster than its lettering, so the word sloshes inside the blob. The moment scrolling begins, the badge shrinks to nothing while rotating a quarter turn; scrolling back to the very start brings it back with the reverse spin. Second, the parchment note: a small parchment-sheet placeholder pinned near a corner, initially tucked partly off-stage. Once scrolling starts it slides into view; hovering it reveals a companion speech-note shape beside it, and moving away hides the note again. Clicking the parchment smoothly auto-scrolls the visitor to the end of the journey over several seconds, with the duration proportional to the distance remaining. Near the final room both parchment and note slide away. Third, the custom cursor: a small hand-drawn pointer shape replaces the arrow, and a second variant appears over links. On touch devices none of the cursor-following behaviour exists; the badge simply does not appear, and the parchment is shown statically after the intro.

## §8A Motion Table

Evidence priority: rendered capture events first, then measured stylesheet transitions, then script timing literals, then live impression. Anything not observed is marked "not recorded" and must not be presented as measured. Rendered capture summary: desktop produced 31 genuine started transition events (42 raw events including 11 cancellations, which are reversals of the same transitions, not separate animations); mobile produced 6 genuine started events (6 raw, no cancellations). No loader, spinner, or consent artifacts were present in either capture; every genuine event was a parchment-note, speech-note, credits, or rising-panel transition. Script-driven tweens (the name assembly, cloud drift, flip-book, parallax) do not surface as CSS transition events, so their timings below come from script literals and are labelled as such.

| # | Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Parchment note + speech note, scroll start / hover / scene changes | Slide/visibility toggle into and out of view | 500ms | cubic-bezier(0.9, 0, 0.1, 1) | Rendered capture (desktop + mobile), repeated |
| 2 | Rising bottom panel behind scenes, journey start | Translate from 100% below to rest | 500ms | cubic-bezier(0.9, 0, 0.1, 1) | Rendered capture (desktop) + measured CSS |
| 3 | Credits line, entering final room | Opacity 0 → 1 (and reverse) | 200ms | ease | Rendered capture (desktop + mobile) + measured CSS |
| 4 | Giant name block, page load after ~1000ms delay + 300ms | Rotation 4deg → 0, scale 0.8 → 1 | 2000ms | power4.out | Script literal |
| 5 | Upper name letters, load | Drop from -80% Y, scaleY 0.5 → 1, stagger -110ms per letter | 1200ms | elastic.out(1.4, 1) | Script literal |
| 6 | Lower name letters, load | Rise from +80% Y, scaleY 0.5 → 1, stagger +110ms per letter | 1200ms | elastic.out(1.4, 1) | Script literal |
| 7 | Name word-halves, after letters land | Slide together to locked position; scroll unlocks on complete | 1900ms | power4.out | Script literal |
| 8 | Cloud bands, load after ~1100ms delay | Drop to resting Y, stagger 100ms | 2000ms | elastic.out(1.4, 1) | Script literal |
| 9 | Cloud bands, continuous | Leftward drift at three speeds, wrap-around, scroll-velocity influence | continuous | linear (ticker) | Script literal; exact px/frame not recorded as a duration |
| 10 | Character flip-book, scene in view | Next pose every 150ms, pauses out of view | 150ms interval | stepped | Script literal |
| 11 | Scroll badge, first scroll / return to top | Scale to 0 + rotate 90deg (reverse: from -90deg) | 500ms | power2.inOut | Script literal |
| 12 | Scroll badge following cursor | Blob lag / lettering lag (two different lags) | 500ms blob, 600ms lettering | power4 | Script literal |
| 13 | Horizontal strip travel, desktop scroll | Strip X scrubbed 1:1 to scroll, pinned | scrubbed | none (linear) | Script literal |
| 14 | Name scene skew, early scroll | SkewX to -80deg scrubbed over one viewport width | scrubbed | none (linear) | Script literal |
| 15 | Lamp / bookshelf / staircase / rocks / light cone | Opposing X drift + clip widening, scrubbed over one viewport width | scrubbed | none (linear) | Script literal |
| 16 | Frieze pieces entering / leaving | Random rotation ±20deg, Y ±50px, X ∓10vw, scrubbed over 25vw each way | scrubbed | power2.out in, power2.in out | Script literal |
| 17 | Final-room sweep shape | X to 100% scrubbed over 50vw; background turns dark on enter | scrubbed | none (linear) | Script literal |
| 18 | Frog body + arms, room arrival | Rise from 54% / 76% Y to rest | 500ms | power4.out | Script literal |
| 19 | Frog hand, overlapping frog rise | ScaleY 0 → 1, starting 400ms before frog finishes | 200ms | power4.out | Script literal |
| 20 | Owl eyelids, hover in / out | ScaleY 0 → 1 after 200ms pause (reverse on leave) | 200ms | power4.out | Script literal |
| 21 | Parchment click, auto-scroll to end | Smooth scroll, duration proportional to remaining distance (max ~4000ms) | up to 4000ms | power2.inOut | Script literal |
| 22 | Mobile character scene, load | Fade/slide in after 1300ms delay; parchment appears at 1300ms | 600ms | power3.out | Script literal |
| 23 | Smooth wheel scrolling, desktop non-touch | Eased catch-up toward wheel target | not recorded | not recorded | Script present; no measured duration |
| 24 | Link hover state | Cursor variant swap only; no colour/underline change | not recorded | not recorded | Measured CSS (no transition declared) |

There are no CSS keyframe animations in the measured stylesheet; all continuous motion is script-driven. Hover passes over links and images produced no additional rendered transition events beyond the parchment and credits behaviour above.

## Responsive

Desktop (above 767px, verified at 1440×900): the horizontal pinned strip, cursor-following scroll badge, hover reveals (parchment note, frog duck, owl eyes), smooth wheel easing, and scrubbed parallax all apply. The name fills about 92vh; body type scales with viewport height.

Mobile (767px and below, verified at 390×844): the strip un-pins and scenes stack vertically in the same order — name, character and biography, frieze wall, contact room — scrolling normally with touch. The name letters fade in as well as dropping/rising, the character scene fades in after the intro, and the parchment note appears on a timer rather than on scroll. There is no cursor badge following a pointer, no hover behaviour, and the frog/owl interactions are static final states. The frieze becomes a vertical column of placeholders at varied widths rather than a sideways wall. The rendered mobile page was substantially taller than desktop, consistent with stacking. Exact intermediate breakpoints between 768px and desktop widths, tablet-specific layouts, and landscape-phone behaviour were not verified; do not claim them. A window resize on desktop reloads the page to recompute scene positions — replicate that only if needed for the pinned-strip maths, and never reload on mobile scroll (browser chrome show/hide must not trigger it).

## What does not exist

- No navigation bar, menu, logo link, or page links of any kind — one page, scrolled.
- No hero headline, tagline, call-to-action button, or "scroll down" arrow graphic beyond the cursor badge.
- No portfolio grid with titles, categories, filters, case-study pages, or lightbox; the frieze pieces are unlabelled in the interface and not clickable.
- No about page, services list, client list, testimonials, awards, or pricing.
- No contact form, booking widget, shop, cart, newsletter signup, or social feed embed.
- No cookie banner, consent dialog, age gate, or intro gate requiring a click; the intro plays automatically and unlocks scrolling when done.
- No footer columns, sitemap, legal links, or back-to-top button; the contact room is the footer.
- No dark-mode toggle, language switcher, search, or accessibility toolbar.
- No video, audio, or animated GIF media; all motion is transform/opacity/clip on shapes and placeholders.

## Build

Build a single HTML page with one stylesheet and one script. Structure: a fixed cloud layer (three bands), a fixed scroll badge (blob + lettering), a fixed parchment note plus speech note, a rising bottom panel, then the scene strip containing four scenes — name, character/biography, frieze, contact room — and the credits line. Use a GSAP-style tween engine with a scroll-trigger plugin, or equivalent hand-rolled requestAnimationFrame code, for: the load timeline (delay, name assembly with opposing letter staggers, cloud drop, scroll unlock), the pinned horizontal scrub on desktop, per-scene scrubbed parallax, the flip-book interval gated by scene visibility, cursor-following with two lag values, and hover/click behaviours on the parchment, frog, and owl. Gate all desktop-only behaviour behind a `min-width: 768px` check and a non-touch check; below that, render the stacked layout with the mobile intro timings. Draw the giant name, clouds, lamp cone, door, frog, and owl as inline SVG with flat fills from the §1 palette; use labelled placeholder boxes with flat muted fills for all artwork and character poses. Keep total hex usage to the §1 list. Add `prefers-reduced-motion` handling that skips the intro lock, drift, cycling, and easing. Ensure the email and social links are real, focusable links with visible focus styles even though hover has no visual change, and give the name scene an accessible heading.

## Verify

- Load at 1440×900: periwinkle field, clouds drop in elastically, name letters stagger in from above and below with squash, halves lock together, scrolling unlocks, scroll badge pops in and follows the cursor with a sloshing lag.
- Scroll slowly through the whole journey: badge shrinks and spins away, parchment slides in, strip travels sideways 1:1 with scroll, character flip-book cycles only while its scene is visible, lamp cone widens over the biography, frieze pieces tilt in and out, clouds freeze inside the frieze, final room sweeps dark, frog rises, credits fade in at 200ms.
- Hover the parchment (note appears), the frog (it ducks), and the owl (eyes open); click the parchment from mid-journey and confirm a smooth auto-scroll to the end.
- Scroll back to the top: badge returns with reverse spin, credits and parchment states reverse, clouds resume.
- Load at 390×844: scenes stack vertically, name letters fade-drop in, no cursor badge, parchment appears after the intro, frieze is a vertical column, contact links are tappable.
- Check the palette against §1 (no extra hex values), confirm every media element is a labelled placeholder, every link uses a `.example` domain, and no real names, artwork, or copy appear anywhere.
- Enable reduced motion and confirm the page is fully readable with no drift, cycling, or scroll lock.
- Confirm there is no menu, form, banner, popup, or additional page reachable from anywhere on the site.
