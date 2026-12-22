---
title: Lantern Decade — A Festival Told in Objects
sourceUrl: https://designup.io/
siteType: Landing Page
author: tole
tags: immersive-scroll, 3d-storytelling, festival, anniversary, dark
---

# Lantern Decade — A Festival Told in Objects

## Role

You are a front-end developer and interaction designer rebuilding a single-page, scroll-driven anniversary microsite for a fictional design festival. You think in scenes, not sections: one fixed full-viewport stage, a sequence of pinned chapters, and copy that drifts in and out of focus as the visitor scrolls. You are comfortable with a WebGL canvas sitting behind DOM copy, with scroll position acting as the master clock for every scene change.

## Goal

Build one long, dark, cinematic page that celebrates ten editions of the fictional Lantern Festival of Making. The visitor does not navigate a menu; they scroll, and the page walks them through the objects that carry the festival's memory — opening drums, badges and lanyards, the people who run it, the food, the speakers, the artefacts, the shirts, the volunteers, and finally an empty chair with a saved seat. The page ends with a quiet invitation to the next edition and a footer of social links. Success means the scroll feels like a single continuous film: copy blurs in line by line, holds while its object performs, then blurs away as the next chapter takes the stage.

## Rules

- One page, one scroll. No router, no menu bar, no card grid, no pricing, no form. The only links are the closing invitation to the next edition and the footer socials.
- Every name, person, place, price and date on the page is fictional. Use the invented copy given below; do not substitute real organisations, real speakers or real social handles.
- Media is represented by clearly labelled placeholder boxes and simple primitive shapes (a drum cylinder, a badge card, a shirt silhouette, a chair, a globe sphere, a trophy cup, a pin disc). Do not fetch external images, models or fonts from a network at runtime.
- Never add a cookie banner, consent dialog, newsletter pop-up or chat widget.
- Motion timings must come from the Motion Table in §8A. Where the table says "not recorded", choose a tasteful value and do not present it as measured.
- Respect `prefers-reduced-motion`: replace blur reveals and scrubbed scene changes with simple opacity fades, and stop the looping scroll hint and name ticker.
- Keep all copy readable over the stage: white text, a bottom gradient scrim in expanded scenes, and no text smaller than 12px.

# Replica Specification

## §1 Palette and type

The page is near-black and white, with colour arriving only inside the staged objects (warm drum skins, coloured badge cards, shirt fabrics, dessert tones). Measured interface colours, and the only hex values to use for chrome and copy:

- Stage background: `#111111`
- Deep scrim black: `#000000`
- Primary text and line work: `#ffffff`
- Softened white for secondary toggles (white at roughly 60% opacity, described in words rather than a separate hex)
- Warm object accent, used sparingly inside placeholder objects only: `#3a1707`
- Signal accent inside objects only: `#ff6a2f`

That is the whole interface palette: six measured values, everything else is opacity of white over black. Do not invent a brand colour for buttons or links; links are white, underlined by an animated rule (see §8A).

Type is a single characterful grotesque sans with slightly condensed, expressive letterforms and optical sizing — the kind of face that stays friendly at large sizes and tightens gracefully. A high-contrast old-style serif italic appears once, as an accent inside a badge scene, and nowhere else. Weights in use: regular 400 for body, medium 500 for toggles, semibold 600 for headings, and an extra-light 200 only for oversized numerals. Letter-spacing is tight throughout: about −0.03em on headings and body, −0.02em on small toggles. Line-height sits near 1.24 for headings and body alike, giving the copy a dense, poster-like stack.

Type scale (fluid, viewport-driven):

- Chapter heading: `clamp(24px, 2.09vw, 36px)`, semibold, −0.03em.
- Chapter subtitle: `clamp(18px, 1.62vw, 28px)`, regular.
- Chapter body: `clamp(14px, 1.39vw, 24px)`, regular, maximum measure around 34 characters per line on desktop so lines reveal as short stacked phrases.
- Mobile stage heading: `clamp(24px, 6vw, 34px)`.
- Small toggle / caption: `clamp(12px, 0.97vw, 16px)`, medium.
- Footer social glyphs: `clamp(24px, 2.2vw, 34px)`.
- Loading percentage: `clamp(14px, 1.6vw, 20px)` with tabular numerals and 0.05em tracking.

Corners are square almost everywhere. The only radii are a full pill (999px) on one small chip-like element and 50% circles for dots and the custom cursor. The cursor itself is a small white disc, about 10px across, replacing the pointer over the stage; links restore a normal pointer affordance on hover.

## §2 Loading overlay

Before the film starts, a fixed full-viewport overlay in stage black covers everything. Centred in it: the festival wordmark rendered in white (a labelled placeholder box reading "WORDMARK" is acceptable), a hairline progress track 160–240px wide and 1px tall in white at 20% opacity, and a white fill that grows with load progress. Near the bottom, centred, a percentage readout in tabular numerals counts up. The overlay is a loading state, not content: once assets are ready it fades away and must not block scrolling, and it must never reappear. If loading stalls, the percentage simply holds; do not add spinners, jokes or tips.

## §3 Fixed header, opening stage and scroll hint

A minimal fixed header floats over the stage at all times: the wordmark as a small image-button at the top left (with a tiny flipping element beside it, looping a 6000ms ease-in-out card flip), and one text link at the top right, "Next edition", pointing to `https://tickets.lanternfest.example/`, underlined by the animated rule in §8A. No background bar, no blur panel, no other navigation. The header stays put while chapters pass beneath it.

The first viewport is the stage: a dark scene with a large glassy three-dimensional "10" numeral form as the hero object (placeholder: a translucent extruded "10" or a labelled box reading "GLASS 10 — 3D OBJECT"), lit softly so its edges catch white highlights. No headline competes with it; the festival name appears small, and the only instruction is a scroll hint fixed at the bottom centre: the word "Scroll" above a small downward chevron that bounces gently in a loop (1400ms, ease-in-out, infinite — see §8A). The hint fades out over 500ms once scrolling begins and does not return. The whole page uses smooth, eased scrolling so wheel input glides rather than steps; the stage itself is pinned while chapters pass over it.

## §4 Chapter pattern (applies to every chapter)

Each chapter is a tall scroll segment (roughly one and a half to three viewport heights of scroll travel) with three layers:

1. The stage object for that chapter, centred or offset to the side opposite the copy, performing a slow scroll-scrubbed move: rotating, assembling, or drifting across the frame as the visitor scrolls through the segment. Scene travel durations are listed per chapter in §8A as scroll-space values, not wall-clock animations.
2. A copy block pinned in place while its segment scrolls: heading, subtitle, then one or two short body paragraphs. On desktop the copy alternates sides — left column for some chapters, right column for others, bottom-centre for the gathering chapter — so the eye zig-zags down the page.
3. Reveal behaviour: copy is split into lines (or words for the two big statement chapters). Lines start invisible and blurred (30px blur), then sharpen and fade in one after another with an 800ms duration and 125ms stagger when the block reaches about 80% of viewport height. As the segment ends, the whole block blurs back to 30px and fades out, scrubbed directly to scroll between roughly the 75% and 70% marks, so scrolling back up reverses it exactly.

Some chapters carry a "Read more" style toggle under the body: a small text button with a 10px chevron that rotates over 350ms, expanding extra copy with a grid-rows reveal over 450ms (cubic-bezier(0.4, 0, 0.2, 1)) while opacity follows over 300–350ms, the opening fade delayed by 100ms. Collapsed extra copy is masked with a left-to-right gradient fade (solid to 62%, transparent by 92%) so it looks like text dissolving rather than being cut.

## §5 The chapters, in order

Write the copy exactly as invented here; keep the rhythm of heading / subtitle / body.

1. **The Drum Jam** — subtitle "The heartbeat of the festival". Body: "An opening act that unites everyone in one common frequency — energised for the two days of inspiration, conversation and camaraderie ahead." Stage object: a ring of hand drums with warm brown skins and a spiral of paper tickets rising from them. Longest early segment: about 2000 units of scroll travel.
2. **Badges and lanyards through the years** — subtitle "Small objects. Lasting memories." Body: "Every badge and lanyard is designed to reflect its year, turning into a badge of honour for the community — and a canvas for invention." Stage object: a fan of ten badge cards on lanyards, one per edition, each a different colour, slowly rotating as a group. The serif-italic accent appears here, printed on one badge. About 2000 units of travel.
3. **The people who make it possible** — subtitle "Celebrating the partners." Body: a short paragraph thanking the fictional studios and sponsors who keep the lights on, followed by the name ticker described in §6. Stage object: a low plinth of abstract sponsor blocks (labelled placeholders). Travel not separately recorded; use a medium segment.
4. **Food for thought** — subtitle "Because what you eat matters as much as the ideas you ingest." Body: "From cardamom buns to citrus tarts and the beloved saffron milk cakes — the dessert table is a chapter of its own. But the real crown jewel is the queue, where strangers become collaborators." Stage object: a ring of dessert stands with sparkles. About 1500 units of travel.
5. **Ten years, hundreds of voices** — heading set as oversized extra-light numerals and words: "10s, 100s, 1000s", subtitle "Ten years, hundreds of voices, thousands of perspectives from a wonderfully diverse speaker group." This is a word-by-word reveal chapter (800ms, 125ms stagger), copy pinned near the vertical centre. Stage object: a slowly turning globe wrapped in a dotted mask, representing where attendees travel from. About 1500 units of travel.
6. **A gathering of stories** — heading "This is a gathering of the stories, the shared memories, and the people who shaped the festival that shaped a community." Body: "Bringing together the artefacts, the objects and the shared experiences that defined each edition — and collectively shaped the soul of the festival." Stage object: the full collection at once — mountains backdrop, logo form, camera, chair, badges and shirts arranged as a museum shelf. Bottom-centre copy. About 1000 units of travel. A companion "memories" beat of the same length shows a photo-wall placeholder grid labelled "MEMORY WALL".
7. **A wardrobe of memories** — subtitle "Good design you can flaunt". Body: "Our festival kits and tees are never an afterthought. They are thoughtfully crafted collectibles people love to wear, each carrying the year's signature — and they keep popping up in every corner of the world, carried there by our community." Stage object: seven folded and hanging shirts on a stage platform, one iconic look per year. About 1750 units of travel.
8. **Volunteer led, across the decade** — subtitle "Here's to the people who make every edition possible!" Body: "Entirely volunteer led, the festival is built by the hands of its own community. This is the ultimate salute to the hands that built the decade." Stage object: a polished metal pin disc with radiating name strips and a vortex of sparkles; the longest segment on the page, about 3000 units of travel, so the pin assembles slowly.
9. **Take the seat** — subtitle "This milestone belongs to everyone who has shown up — in person or in spirit!" Body: "But the real magic is the ideas, inspirations and lifelong connections you take away. Thousands have shared this journey, and we've saved a seat for you — for the decade ahead." Stage object: a single empty chair under a soft spotlight with drifting sparkles. About 1500 units of travel. A trophy beat with falling confetti (about 1750 units) may precede the chair as a celebration moment; keep confetti inside the stage, never over the copy.

## §6 Name ticker

Inside the people chapter, a full-bleed ticker of invented names scrolls in several horizontal rows, alternating direction per row, each row an endless linear loop. Rows are separated by about 14px, names are set in the body size with tight tracking, and both edges fade into black through angled gradient masks roughly 180–340px wide so names dissolve at the margins instead of clipping. Use invented names only — for example: Mara Ellison, Tomas Lindqvist, Priya Nair, Jonas Feld, Amara Okafor, Felix Braun, Ines Duarte, Kenji Mori, Sofia Almeida, David Osei, Lena Hoffmann, Ravi Menon, Clara Jensen, Yusuf Adeyemi, Nina Petrova, Marco Bianchi, Hana Kimura, Oliver Grant, Tara Walsh, Emil Novak. Repeat the set to fill each row. The ticker is decorative: mark it aria-hidden, pause it under reduced-motion, and never make names clickable. Its loop duration is not recorded; choose a slow, readable pace (a full row cycle in the tens of seconds) and do not claim it as measured.

## §7 Closing invitation and footer

After the chair, the stage settles and a closing block appears: a large line-art animation placeholder (labelled "LINE ANIMATION") above the invitation copy, then a prominent text link, "Join the next edition", pointing to `https://tickets.lanternfest.example/` with the animated underline from §8A (a 0.06em rule scaling from 0 to full width over 350ms ease, origin left). Below, a footer in three zones: left, the wordmark placeholder and a one-line sign-off, "Ten years of looking back. A lifetime of looking forward."; centre, a small column of text links (About, Archive, Contact) using `.example` addresses only, for example `hello@lanternfest.example`; right, a row of social glyph links (labelled placeholders for photo, video, professional and short-post networks) at 85% opacity, rising to full opacity over 350ms on hover. A final hairline and a small copyright line, "© 2026 Lantern Festival of Making — a fictional event", close the page. No newsletter form, no address block, no sitemap columns.

## §8A Motion Table

Trust order used to build this table: rendered capture first, then measured stylesheet values, then script literals. "Not recorded" means the motion exists but no trustworthy number was captured; do not invent one.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Loading bar fill | Width grows with progress | 150ms per update | linear | Measured stylesheet |
| Page load, looping | Scroll-hint chevron | Gentle vertical bounce | 1400ms, infinite | ease-in-out | Measured stylesheet |
| First scroll | Scroll hint | Fades out, does not return | 500ms | ease | Measured stylesheet |
| Chapter copy reaches ~80% viewport height | Copy lines (split per line) | Blur 30px → 0, opacity 0 → 1, staggered | 800ms, 125ms stagger | not recorded | Script literal |
| Chapter copy reaches ~80% viewport height | Statement-chapter words | Blur 30px → 0, opacity 0 → 1, staggered | 800ms, 125ms stagger | not recorded | Script literal |
| Scrolling past chapter end (~75% → 70% marks) | Whole copy block | Blur 0 → 30px, opacity 1 → 0, scrubbed to scroll, reversible | scroll-scrubbed | linear (scrub) | Script literal |
| Scroll through chapter segment | Stage object (drums) | Rotate / assemble, scrubbed | ~2000 scroll units | linear (scrub) | Script literal |
| Scroll through chapter segment | Stage object (badges) | Fan rotates, scrubbed | ~2000 scroll units | linear (scrub) | Script literal |
| Scroll through chapter segment | Stage object (desserts) | Ring turns, sparkles drift | ~1500 scroll units | linear (scrub) | Script literal |
| Scroll through chapter segment | Stage object (globe) | Globe turns, scrubbed | ~1500 scroll units | linear (scrub) | Script literal |
| Scroll through chapter segment | Stage object (artefact shelf / memory wall) | Collection assembles, scrubbed | ~1000 scroll units each | linear (scrub) | Script literal |
| Scroll through chapter segment | Stage object (shirts) | Shirts parade across stage, scrubbed | ~1750 scroll units | linear (scrub) | Script literal |
| Scroll through chapter segment | Stage object (trophy) | Confetti falls, scrubbed | ~1750 scroll units | linear (scrub) | Script literal |
| Scroll through chapter segment | Stage object (metal pin) | Pin and name strips assemble in a vortex, scrubbed | ~3000 scroll units | linear (scrub) | Script literal |
| Scroll through chapter segment | Stage object (chair) | Spotlight settles, sparkles drift, scrubbed | ~1500 scroll units | linear (scrub) | Script literal |
| Tap / click "Read more" | Extra copy block | Grid rows 0fr → 1fr expand | 450ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Tap / click "Read more" | Extra copy opacity | Fades in, delayed | 350ms after 100ms delay (open); 300ms (close) | ease | Measured stylesheet |
| Tap / click "Read more" | Toggle chevron | Rotates to point up | 350ms | ease | Measured stylesheet |
| Chapter expands (mobile stage) | Bottom gradient scrim | Height 40% → 100% of viewport | 450ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Hover | Invitation link underline | ScaleX 0 → 1, origin left | 350ms | ease | Measured stylesheet |
| Hover | Footer social glyphs and credit link | Opacity 0.85 → 1 | 350ms | ease | Measured stylesheet |
| Hover | "More" toggle text | Colour brightens toward white | 200ms | ease | Measured stylesheet |
| Always, in people chapter | Name ticker rows | Endless horizontal loop, alternating direction | not recorded | linear | Observed structure; duration not recorded |
| Chapter exit (some scenes) | Copy block | Blur to 30px with accelerating fade | not recorded | power2.in (script easing name) | Script literal, duration not recorded |
| Always, looping | Small header flip element (logo mark) | Card-style flip through keyframed stops | 6000ms, infinite | ease-in-out per keyframe | Rendered capture |
| Ambient | Sparkles, confetti, object idle drift | Slow particle motion | not recorded | not recorded | Observed structure only |

Rendered-capture confirmation (desktop 1440×900): the scroll-hint bounce (1400ms, ease-in-out keyframes), the hint fade (500ms ease), the link-underline sweep (350ms ease) and a 6000ms ease-in-out flip loop on a small header element were all observed running in the rendered page. The page is very tall — roughly thirty viewport heights of scroll travel. Mobile rendered capture did not complete (the heavy 3D page timed out), so mobile behaviour below rests on the measured stylesheet breakpoints and per-device stage values, stated honestly rather than presented as captured.

## Responsive

Breakpoints are at 1024px (tablet) and 768px (mobile), measured from the stylesheet; behaviour between them is inferred from those rules and from per-device stage scaling values, not from a separate tablet capture, so treat tablet layout as breakpoint-inferred. Rendered motion capture completed on desktop only; the mobile pass timed out on this heavy 3D page, so mobile motion claims rest on the measured stylesheet, not on a mobile capture. On desktop (above 1024px) copy sits in left or right columns beside the stage object, type uses the fluid clamps in §1, and stage objects render at their smallest relative scale with the richest particle counts. On tablet (769–1024px) the same alternating layout holds but objects scale up relative to the frame and particle counts step down. On mobile (768px and below) each chapter becomes a full-height stage (100svh) with copy anchored to the bottom: heading `clamp(24px, 6vw, 34px)`, generous bottom padding (roughly 160–240px) so copy clears the object, a bottom gradient scrim behind the text, and a tap-to-expand behaviour where the scrim grows to full height and extra copy reveals with the 450ms grid-rows motion. Stage objects scale up most on mobile so they read at arm's length, sparkle and confetti counts drop, and the name ticker keeps its edge fades with narrower masks. The custom disc cursor and hover states are desktop-only; touch devices get normal tapping, and the scroll hint remains. Nothing on the page may scroll horizontally at any width.

## What does not exist

There is no navigation menu, no header bar, no search, no account or login, no ticket price list or checkout on this page, no speaker directory with photos or bios, no schedule grid, no sponsor logo wall with real logos, no blog or news section, no FAQ accordion beyond the small read-more toggles, no newsletter signup, no comment section, and no cookie or consent banner. There are no cards, no drop shadows on copy, no rounded-corner panels, and no light mode. If a component is not described above, do not add it.

## Build

Build a single static page (one HTML file with embedded style and script is fine; a small component framework is equally acceptable). Structure: loading overlay, fixed stage canvas container, a scroll container holding the nine chapter segments plus ticker and footer, and the fixed scroll hint. Implement the stage with a lightweight WebGL or canvas renderer using primitive placeholder geometry per chapter, cross-fading or morphing between chapter objects as scroll progress passes segment boundaries; a 2D canvas with layered shapes is acceptable if the scrubbed rotation and assembly reads clearly. Split chapter copy into lines at runtime for the blur reveal, or pre-wrap lines in spans; either way the 800ms / 125ms stagger and the scrubbed blur-out must match §8A. Pin copy blocks with sticky positioning inside their segments rather than fixed positioning, so reverse scrolling is naturally symmetric. Use smooth eased scrolling on desktop, native scrolling on touch. All links use `.example` destinations; all names and copy are the fictional text supplied above. Keep the whole page self-contained: no external requests of any kind.

## Verify

- Scroll top to bottom at 1440×900: loading overlay clears, glass "10" stage appears, scroll hint bounces then fades on first scroll, and all nine chapters reveal line by line (800ms, 125ms stagger) and blur away scrubbed to scroll; scrolling back up reverses every reveal.
- Check each chapter's object matches its copy (drums, badges, people ticker, desserts, globe, artefact shelf, shirts, metal pin, chair) and that the pin chapter feels like the longest segment.
- Toggle every "Read more": expansion takes about 450ms with the specified easing, chevron rotates, collapsed copy shows the gradient mask.
- Hover the invitation link and footer glyphs: underline sweeps in over 350ms, glyphs brighten from 85% opacity.
- Resize to 390×844: chapters become bottom-anchored full-height stages with gradient scrims, tap-to-expand grows the scrim, no horizontal scrolling, type stays at or above 12px.
- Enable reduced-motion: ticker and bounce stop, reveals become plain fades, page remains fully readable.
- Confirm no external network requests, no real names or brands anywhere, and every link or email ends in `.example`.
