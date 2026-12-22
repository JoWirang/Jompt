---
title: Juno Pell
sourceUrl: https://ryanstrzok.com/
siteType: Portfolio
author: tole
tags: portfolio, digital director, acid green, 3d cylinder, radio player
---

# Juno Pell

## Role

You are a senior front-end engineer and motion designer building a single-page personal portfolio for a fictional digital design director. You care about oversized typography, a loud acid-green field, a scroll-driven three-dimensional work cylinder, a playful built-in radio player, and the feeling that the page loops like a record rather than ending like a document. Build the whole experience as one self-contained page; placeholder media boxes stand in for photography and film.

## Goal

Recreate the structure, layout rhythm, typography scale, colour discipline, and motion character of a bold director portfolio homepage: a full-viewport hero with a giant two-line name and role lockup, a huge conversational intro paragraph with a pronunciation gag, a sticky 3D cylinder of five repeated work tiles that rotates as the visitor scrolls, a "more work" tile inside that cylinder, a closing lockup that mirrors the hero with a large year, and a footer strip styled like a finish-line tape with pill links. A fixed header carries a wordmark, a radio trigger, and a mega-navigation trigger that opens a full-screen menu with three enormous links. Every name, project, track, and line of copy below is fictional; use it as written.

## Rules

- Fully fictional identity: the person is Juno Pell, pronounced "pell" as in a bell. Do not introduce any real person, brand, client, product, place, track, or asset name anywhere.
- Palette discipline: use only the measured hex values listed in §1. Do not invent additional hex colours; tints and shades must be opacity variations of those values.
- Type by character only: a clean grotesque sans for most text, an elegant high-contrast serif with light and variable weights for emphasised words and the year, and a mono for small year labels. Do not name or load proprietary typefaces; use system stacks or openly available equivalents with the same character.
- Media are labelled placeholder boxes: each box states what it stands for (for example "Placeholder: project film still, footwear campaign"). No external images, no hotlinked assets, no real logos.
- Links and emails use `.example` addresses only, for example `hello@junopell.example` and `https://junopell.example/work`. Never use a real domain.
- No cookie banner, consent bar, newsletter modal, chat widget, or preloader overlay is replicated. The page opens directly on the hero.
- Motion timings come only from the motion table in §8A. Where the table says "not recorded", choose a tasteful value and do not claim it was measured; never present an invented millisecond figure as observed.
- Respect `prefers-reduced-motion`: the cylinder rotation, tape loop, spinning disc, and letter animations must settle to a static, readable state.
- The page must remain usable with keyboard alone: the mega menu, radio controls, pronunciation button, and view-more control are real buttons with visible focus.
- Do not add sections that do not exist: no services grid, no testimonial carousel, no pricing, no blog list, no contact form on this page.

# Replica Specification

## §1 Palette and type

Measured palette, homepage only, four distinct hex values:

- Acid chartreuse `#cfff49` — the dominant field colour: page background behind the main column, the radio trigger and controls, the "more work" tile fill, and small accents such as the audio-wave glyph. This is the signature colour; the page should feel dipped in it.
- Near-black `#0e0e0e` — all primary text, the em-dash bar, pill borders, the footer play button, and underlines.
- Off-white `#f8f8f8` — the body backdrop visible at the edges and behind sections that sit off the acid field.
- Soft black `#141414` — text inside the acid radio pills, a fraction warmer than the main ink.

Translucent effects are opacity variants of the near-black (roughly 25–60 percent for hairlines, disabled labels, and scrims) and of the acid (roughly 35–45 percent for glows). Selection highlight is transparent with inherited text colour — a deliberate, slightly rebellious detail worth keeping.

Typography character:

- Grotesque sans, regular and medium weights, tight letter-spacing around -0.03em on large text, line-height near 1.0–1.14. This carries the hero name, work headings, navigation, pills, and body copy.
- Elegant serif, light weight with a variable-weight feel around 200–330, used for emphasised words inside headings and the intro (set slightly larger in spirit, letter-spacing tighter, around -1.8px at intro scale), and for the giant year in the closing lockup.
- Mono, medium weight, uppercase, letter-spacing about +0.03em, used only for small labels such as the year beside each work heading and tiny metadata at 11–15px.
- Fluid sizing everywhere with clamp-style scaling: hero display text clamps roughly 60px to 280px, section headings 68px to 252px, work-tile headings 38px to 70px inside the cylinder (42px to 112px in the flat fallback), intro paragraph 30px to 72px, small pill text 11px to 15px. Nothing is fixed at one size except tiny labels at 9–13px.
- Headings mix the sans and serif inside one line: the first word or first letters in sans, an emphasised word in serif, so a heading reads like two voices arguing politely. The first letter of several headings is visually separated, as if it is stepping away from the word.

Layout constants: main column padding 30px on desktop, 20px at and below 767px. Media wrappers have a 15px radius (14px on the more-work tile). Pills are fully rounded, roughly 29–41px tall on desktop and 26px on mobile, with a 1px near-black border. Circular buttons use a 50 percent radius. Sections hide overflow except the hero and closing lockup, which are allowed to bleed.

## §2 Fixed header and radio trigger

A fixed header sits over the acid field. Left: the wordmark "Juno Pell" as a link home, set in the grotesque at small size with an expanded invisible hitbox so it is easy to tap. Right: two controls — a pill-shaped radio trigger labelled "Radio" with a small disc glyph, acid fill, near-black border, uppercase 11–15px text; and a mega-navigation trigger at the far right edge, an icon button that opens the full-screen menu described in §3.

Beneath the trigger lives a hidden "walkman" stage: a large circular disc artwork (placeholder box labelled "Placeholder: spinning disc artwork for the radio player"), a track readout showing a fictional track such as "Glass Harbour / Paper Machines" with a duration of "4:12", and three pill controls for previous, play/pause, and next, plus a close control. When the player is open the stage covers the viewport, the disc is centred at roughly min(52vh, 72vw), and the control panel anchors to the bottom with generous padding (about 36–43px desktop, 110px mobile). When closed, only the trigger pill shows. The disc spins while playing; the measured CSS spin is a 300ms linear infinite rotation in the non-WebGL fallback, paused unless playing — see §8A. Exact open/close choreography timing was not recorded; keep it snappy and physical.

The header can also enter an "away" state while scrolling deep into the cylinder, where decorative marks hide and the radio trigger stops receiving pointer events, so the work owns the screen. The precise scroll threshold is not recorded.

## §3 Mega navigation overlay

Activating the navigation trigger opens a full-screen overlay on the acid field: three enormous stacked links — "Work", "About", "Contact" — each set at roughly 22vh on desktop and 23.7vw on mobile, line-height about 1.19, with negative vertical margins so the lines nearly collide. The first letter of each word is separated from the rest, and emphasised letters switch to the serif, so "W ork", "A bout", and "C ontact" read as typographic jokes. The middle line is pulled up by about 54px on desktop (17–19px on mobile). The overlay is hidden by default with opacity and visibility, receives no pointer events while closed, and has no CSS transition of its own — its entrance is script-driven and its duration is not recorded. Links point to `.example` destinations. Closing returns focus to the trigger. Do not add secondary links, social icons, or a footer inside the overlay; the three giant words are the whole menu.

## §4 Hero

The hero is exactly one viewport tall (using large-viewport height units so mobile browser chrome does not crop it), vertically centred, on the acid field. Two elements share the stage:

- A display lockup, bottom-anchored, about 70 percent of viewport width on desktop and full width on mobile, containing the name "Juno Pell" and the role "Digital Director" as two stacked lines at clamp(60px, 13.9vw, 280px). A thick em-dash bar — near-black, roughly 84–392px wide and a few pixels tall — sits between or beside the lines as a graphic pause. On mobile the heading becomes a row, the dash shrinks to about 85px wide and 3px tall with small margins, and the gap between lines grows large (about 170px) so the lockup breathes.
- A wide graphic word-art element (placeholder box labelled "Placeholder: oversized script word artwork") positioned at the right edge, vertically centred around 51 percent, clamp(400px, 46.7vw, 941px) wide on desktop. On mobile it moves to the left, about 82vw wide, centred around 52 percent, overlapping the type.

The hero type mixes sans and serif within words, first letters detached. There is no subheading, no call-to-action button, no scroll indicator, and no portrait photograph in the hero. The emptiness around the type is the design. Entrance choreography for the letters is script-driven; its per-letter timing is not recorded beyond the general stagger values noted in §8A, so implement a confident staggered rise and label it as interpretation, not measurement.

## §5 Intro paragraph with pronunciation gag

Below the hero, a conversational intro block with very generous vertical padding: clamp(130px, 13.2vw, 228px) on top (65px on mobile) and clamp(80px, 9.4vw, 163px) below. One paragraph, clamp(30px, 4.17vw, 72px), letter-spacing -0.03em, line-height 1.03, max-width about clamp(700px, 85.6vw, 1480px), near-black on acid. Fictional copy in the same spirit:

"Hey! What's up? My name is Juno Pell. I am a Digital Design Director with fourteen years of design experience. Skilled in creating strategic design work that effectively conveys brand messaging and drives customer engagement."

Key words — the name, "Digital Design Director", "strategic" — switch to the light serif at weight about 330. One word is an interactive pronunciation gag: the surname is underlined with a 3px rule (2px on mobile) and, on hover or focus, a small pill button rises above it reading "(Pronounced: Pell, like a bell)". The pill starts 12px lower and fully transparent, then transitions opacity and transform over a measured 250ms with a smooth ease-out curve; see §8A. Activating it plays a short spoken-name clip (a placeholder audio element; no real recording) and shows a tiny two-arc audio glyph whose arcs pulse in opacity — measured 1500ms infinite, the second arc delayed 300ms, opacity swinging between 0.4 and 1. When not playing, the arcs rest at low opacity on hover.

## §6 Work cylinder

The centrepiece is a sticky, scroll-driven 3D cylinder of work tiles. The section is very tall — its height is computed from the tile count at roughly 0.6 viewport heights per tile on desktop (0.55 on mobile) plus one viewport — and inside it a full-viewport stage sticks to the top with a perspective of clamp(900px, 97.2vw, 1680px). Tiles are absolutely positioned around a central spin axis with preserve-3d, backfaces hidden, each tile clamp(380px, 40.3vw, 696px) wide on desktop and 70vw on mobile, with about 18–29px vertical padding. Scrolling rotates and rises the cylinder (design tokens suggest a turn factor of 6.5 and rise of 0.52 on desktop, 4 and 0.4 on mobile) so tiles sweep past like cards on a carousel drum; the sequence repeats the five projects four times, giving the impression of an endless loop rather than a list that ends. A WebGL layer may render the tile media in the original; in this build, CSS 3D transforms plus placeholder media are the honest equivalent, and the fallback must still read as a rotating drum, not a flat grid.

Each tile contains:

- A heading at clamp(38px, 4.03vw, 70px) inside the cylinder (33px on mobile), letter-spacing -0.03em, first letter detached, mixed sans/serif, with the year beside it in mono uppercase at 11–15px.
- A media wrapper, 15px radius, overflow hidden, aspect ratio about 1.57:1, holding two stacked placeholder layers: a primary still and a secondary layer that starts transparent and scaled to 1.15. On hover the secondary layer fades in and settles to scale 1 — measured: opacity 350ms, transform 2200ms with a long expo-like ease-out, while the resting return transition is 200ms for both. This slow zoom-settle is the signature hover; do not shorten it.
- An optional "View full case study" affordance on featured tiles, linking to a `.example` case page.

The five fictional projects, in order, repeated four times around the drum:

1. "Stepwell" — 2022 — "Step-in technology for all." Footwear placeholder film stills. Tags: Design Direction, UX & UI.
2. "Lumen Skin" — 2018 — "Skincare on a mission of empathy and self-discovery." Beauty placeholder stills. Tags: Design Direction, Art Direction, UX & UI.
3. "Northpeak" — 2023 — "Reimagining performance through a flagship digital experience." Outerwear placeholder stills.
4. "Fairway Club" — 2019 — "A members' club for people who hate clubs." Golf placeholder stills.
5. "Optic Riot" — 2023 — "Eyewear with the volume turned up." Eyewear placeholder stills.

A final "more work" tile sits in the drum: acid fill, 14px radius, a hairline border at 25 percent ink, large text clamp(18px, 2.08vw, 36px) reading "More work" with underlined "View More" / "View Less" toggle buttons that expand or contract how many repetitions of the drum are shown. Disabled toggle state drops to 30 percent ink. The toggle's effect on drum length is script-driven; its timing is not recorded.

Because the drum loops, the document is effectively endless-feeling; a flat, non-3D fallback (tiles stacked at clamp(620px, 50vw, 1008px) wide, headings clamp(42px, 5.56vw, 112px)) must exist for reduced motion and no-script cases, preserving order, years, and hover behaviour.

## §7 Closing lockup and finish-line footer

After the cylinder, a closing lockup mirrors the hero: centred display text with the role "Digital Director" and the line "Creating Websites", the script word-art placeholder again (about clamp(283px, 38.5vw, 776px) wide, offset right on desktop, full row on mobile), the em-dash bar, and a giant serif year "2010" at clamp(70px, 11.5vw, 199px), weight about 200, letter-spacing -0.07em, positioned at the right around 48 percent height on desktop and stacking as a column on mobile. A small globe graphic (placeholder circle labelled "Placeholder: wireframe globe") sits centred behind the lockup on desktop and is hidden on mobile. Top margin is clamp(63px, 10.1vw, 174px), 72px on mobile. A "From the top" link returns the visitor to the hero, reinforcing the loop.

The footer is a finish-line strip: a row of pill links with 1px near-black borders, fully rounded, height clamp(30px, 2.36vw, 41px), uppercase 11–17px text — "02 About" and "03 Contact" with small arrow glyphs — flanked by a tape element: a repeating strip that scrolls horizontally in a linear infinite loop. Rendered evidence: the tape animation is paused at rest in capture, with a computed duration of about 10590ms on desktop and 11066ms on mobile, linear, infinite; treat those as viewport-dependent computed values, not a fixed design token, and implement a slow linear tape loop of roughly ten to eleven seconds. A circular near-black play button with an acid glyph sits centred on the strip, about 2.1em across with a soft ring shadow, toggling the tape. The strip's run/time labels rest at 35 percent opacity and fade with a measured 400ms transition; a rendered 400ms fade of the tape's right-edge mask was directly observed on mobile. Edge fades mask the tape ends so it dissolves rather than clips.

## §8A Motion Table

Evidence hierarchy used here: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is "not recorded" and must not be quoted as measured. Consent, spinner, and preloader artefacts: none were present or clicked; nothing was excluded on those grounds. Rendered capture was unusually quiet — most motion is scroll-scrubbed 3D or WebGL, which produces few discrete animation events — so the table leans on measured stylesheet values where capture is silent, and says so.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Load / rest | Footer tape strip | Horizontal linear loop, infinite, paused at rest | about 10590ms desktop, 11066ms mobile (computed) | linear | Rendered |
| 2 | Scroll into footer | Tape run label, right-edge mask | Opacity / mask fade | 400ms | cubic-bezier(0.39, 0.575, 0.565, 1) | Rendered on mobile; stylesheet agrees |
| 3 | Hover / focus | Pronunciation pill above surname | Fade in, rise 12px | 250ms | cubic-bezier(0.39, 0.575, 0.565, 1) | Stylesheet |
| 4 | Playing pronunciation | Two audio arcs | Opacity pulse 0.4 to 1, infinite; second arc delayed 300ms | 1500ms | default ease | Stylesheet keyframes |
| 5 | Hover work tile | Secondary media layer | Fade in; scale 1.15 to 1 settle | opacity 350ms; transform 2200ms | opacity cubic-bezier(0.445, 0.05, 0.55, 0.95); transform cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet |
| 6 | Hover ends | Secondary media layer | Fade out, scale back to 1.15 | 200ms both | cubic-bezier(0.445, 0.05, 0.55, 0.95) | Stylesheet |
| 7 | Hover "see also" link | Underline bar | ScaleX wipe: out to the right, back in from the left (45/55 percent keyframe split) | 900ms | cubic-bezier(0.445, 0.05, 0.55, 0.95) | Stylesheet keyframes, hover-capable pointers only |
| 8 | Radio playing (fallback) | Disc artwork | Continuous rotation, paused when not playing | 300ms per turn, infinite | linear | Stylesheet keyframes |
| 9 | Hover client row link | Row label | Translate X 0 to 8px | 280ms in, 230ms out | cubic-bezier(0.39, 0.575, 0.565, 1) | Stylesheet |
| 10 | Late-loading image arrives | Image | Opacity fade | 400ms | cubic-bezier(0.39, 0.575, 0.565, 1) | Stylesheet |
| 11 | Scroll | Work cylinder drum | Rotation and rise scrubbed to scroll position; sticky stage | not recorded (scroll-scrubbed) | not recorded | Stylesheet geometry; capture produced no discrete events |
| 12 | Load | Hero letters and lockup | Staggered entrance | not recorded | not recorded | Script literals show common durations of 200–1400ms and staggers of 40–110ms, but no hero-specific value was isolated |
| 13 | Click navigation trigger | Mega menu overlay | Full-screen menu entrance; no CSS transition on the overlay itself | not recorded | not recorded | Stylesheet (transition: none); script-driven |
| 14 | Click radio trigger | Walkman stage and disc | Player opens, disc scales in | not recorded | not recorded | Not isolated in capture |
| 15 | Click View More / View Less | Cylinder repetitions | Drum length expands or contracts | not recorded | not recorded | Not isolated in capture |
| 16 | Scroll deep | Header away state | Decorative marks hide, radio trigger inert | not recorded | not recorded | Stylesheet state only |
| 17 | Page transition to About/Contact | Whole page morph | Looping/morphing states hide scrollbars | not recorded | not recorded | Stylesheet state classes only |

Script-literal context, for character only: the bundle leans on sine and expo easings (sine-out and expo-out most frequent, some elastic for playful pops), with literal durations clustering at 200, 300, 350, 400, 500, 800, 900, 1100, and 1400ms and staggers at 40, 55, 65, 75, 80, and 110ms. Use these as a palette for the "not recorded" rows; do not attach any single one to a specific element as if measured there.

## Responsive

Measured breakpoints: the dominant switch is max-width 767px (37 rules), with secondary adjustments at max-width 959px and 830px, large-screen refinements at min-width 1441px and 2016px, hover-only rules gated behind hover-capable fine pointers, and reduced-motion rules. Tablet behaviour between 768px and 959px is breakpoint-inferred from those rules, not separately rendered; treat it as desktop layout with the 959px adjustments.

At and below 767px: main padding drops to 20px; hero heading becomes a row with a large inter-line gap and the word-art moves left at 82vw; intro top padding drops to 65px and its underline thins to 2px; cylinder tiles widen to 70vw with 33px headings and gentler turn/rise factors; the closing lockup stacks heading, word-art, then year as a column and hides the globe; radio pills shrink to 26px tall with 9px text and the player panel gains 110px bottom padding; mega-menu links scale by viewport width (23.7vw) instead of height. Both desktop (1440x900) and mobile (390x844) were rendered in capture; the mobile pass produced the single directly observed discrete animation event (the 400ms tape fade), while desktop produced none — an honest reflection of how much of this page's motion is scroll-scrubbed rather than event-driven.

## What does not exist

No cookie or consent banner. No preloader percentage counter. No services, pricing, testimonials, client-logo wall, blog, newsletter form, contact form, map, or social feed on this page. No portrait photo in the hero. No secondary navigation inside the mega menu. No prices anywhere. No real audio file, real project imagery, or real client names — placeholders and fictional copy only. About and Contact are separate destinations; this specification covers the homepage only, and their interiors are not recorded here.

## Build

Build one self-contained page. Structure: fixed header (wordmark, radio trigger, navigation trigger, hidden walkman stage), mega-menu overlay, main column on the acid field containing hero, intro, work cylinder, closing lockup, and finish-line footer. Implement the cylinder with CSS 3D transforms and a scroll handler mapping scroll progress to drum rotation and rise; repeat the five tiles four times plus the more-work tile; keep the sticky stage at one viewport tall. Provide the flat fallback list for reduced motion and no-script. Placeholder media are labelled boxes with the 1.57:1 ratio and 15px radius, using opacity tints of the palette — never external assets. The radio player toggles a placeholder audio element and the disc spin; the pronunciation pill toggles its placeholder clip and arc pulse; the footer play button toggles the tape loop. All interactive elements are real buttons or links with `.example` destinations, visible focus, and aria labels where the visible text is only an icon. Keep the acid field dominant: if a screenshot of the build does not read as chartreuse first and typography second, it is wrong.

## Verify

Check, in order: the hero fills exactly one viewport at desktop and mobile sizes with no scroll indicator; the intro paragraph's serif emphasis and pronunciation pill behave on hover, focus, and tap, with the 250ms rise; the cylinder rotates smoothly under scroll, tiles never show mirrored backfaces, and the sequence feels endless; tile hover produces the slow 2200ms scale settle with the 350ms fade, and leaving the tile returns in 200ms; the more-work toggle changes drum length and disables correctly at its limits; the mega menu opens to three giant links and closes with focus restored; the radio stage opens, the disc spins only while playing, and track controls update the readout; the footer tape loops linearly at roughly ten to eleven seconds, pauses and resumes from its play button, and its labels rest at 35 percent opacity; at 390px wide nothing overlaps the word-art and headings stay inside the 20px padding; with reduced motion enabled the drum, tape, and disc are still and all content is reachable; keyboard-only traversal reaches every control in a sensible order; and a text search of the build finds no real brand, person, domain, or asset name, no invented hex colours beyond the four in §1, and no consent banner.
