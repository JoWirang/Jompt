---
title: Velora Makes — Multidisciplinary Artist Portfolio
sourceUrl: https://sofaknows.com
siteType: Portfolio
author: tole
tags: portfolio, artist, video-hero, monochrome, experimental
---

# Velora Makes — Multidisciplinary Artist Portfolio

## Role

You are a front-end developer and motion designer building a single-screen, gallery-grade artist portfolio. You care about restraint: one moving image, one enormous wordmark, one column of oversized navigation, and almost nothing else. Every element earns its place, and every transition is slow, deliberate, and eased with a long expo-style curve.

## Goal

Build a fictional portfolio homepage for "Velora Makes", a multidisciplinary artist and creative director whose practice spans ink work, moving image, metalwork, and direction for brands. The page is a full-viewport composition: a muted looping video fills the screen, a giant stretched wordmark frames the edges in difference blend mode, an uppercase navigation column sits top-left, a short manifesto paragraph anchors the bottom-left, and small video controls (pause, sound) sit bottom-right. The visitor should feel they have walked into a darkened gallery where the work is already playing.

## Rules

- All brand names, people, copy, and contact details are fictional. Use only the invented content in this specification.
- Media are labelled placeholder boxes or a muted placeholder video panel; never hotlink real photography or footage.
- Email and links use `.example` addresses only, for example `studio@velora-makes.example`.
- No cookie banner, consent dialog, newsletter popup, or marketing overlay of any kind.
- Colours come only from the measured palette in §1. Do not introduce additional hues.
- Type is described by character only; pick freely licensed faces that match the description. Never name or embed proprietary typefaces.
- Motion timings come from the §8A table. Where a timing is marked "not recorded", choose a tasteful value in the same family and do not claim it was measured.
- The homepage fits exactly one viewport height with no page scroll on desktop; content that cannot fit must shrink, not overflow.

# Replica Specification

## §1 Palette and type

Measured palette (homepage only, seven values maximum):

- Paper white `#fff` — page background, loader field, light text over video.
- Ink black `#000` — primary text on light ground, selection background, loader progress bar.
- Mid grey `#c7c7c7` — resting navigation colour before difference blending resolves it.
- Pale grey `#ebebeb` — the giant wordmark layer colour that inverts over imagery.
- Mist grey `#f0f0f0` — a secondary wordmark ghost layer behind the main mark.
- Acid yellow-green `#eef222` — used exactly once, as a highlighter swipe behind the small credit line in the bottom-right corner.
- Warm grey `#a5a3a8` — rare muted detail, such as disabled or secondary labels.

Selection styling inverts: white text on black. The overall impression is strict black-and-white with a single acid accent; the video placeholder supplies the only other colour, and it should be desaturated, warm, and cinematic so the monochrome interface reads as a frame around it.

Type character, three voices:

1. **Display condensed** — a very tall, narrow, uppercase grotesque with tight apertures, used for the navigation column, loader lines, and small uppercase labels. Line-height is 1 or slightly under; letters nearly touch the line above. Navigation is sized in viewport-width units (around 2.65vw on desktop) so it scales with the frame rather than the reader.
2. **Quiet text sans** — a neutral, humanist sans at small sizes (around 0.93vw desktop, never below a readable floor) with line-height 1, used for the manifesto paragraph and the credit line. It should feel like a caption, not a headline.
3. **Footer grotesque** — a medium-weight, slightly tight grotesque at large size (around 4.23vw) for oversized footer links on interior pages, paired with tiny uppercase condensed labels beside each link.

The giant wordmark is not live text: it is a drawn vector shape, stretched non-uniformly to fill the viewport frame, with extremely tall condensed letterforms whose counters are narrow slits. Reproduce it as an inline SVG wordmark using `preserveAspectRatio="none"` so it always touches all four edges.

## §2 Loader sequence

On first load, a full-screen white loader covers everything. A 2px black progress bar runs along the very top edge, translating in from the left as assets arrive. Below it, an uppercase condensed composition repeats the fictional domain line "VELORA-MAKES.EXAMPLE" in stacked rows: a block of repeated lines at the top, a horizontal strip of small portrait placeholder figures (aspect ratio about 0.86, tightly gapped) in the middle, and another block of repeated lines beneath. The repeated lines are set around 3.3vw on desktop, capped by viewport height so the stack always fits. Figures and lines reveal in sequence rather than all at once; the exact stagger was not recorded, so use a calm cascade in the 600–1000ms family. When loading completes, the loader lifts away and the hero video is revealed underneath, already playing. The loader must never block interaction once dismissed, and it must not reappear on in-page navigation. If assets are instant, the loader may be skipped entirely rather than flashing.

## §3 Hero video stage

The hero occupies exactly 100vw by 100dvh. A muted, looping, autoplaying placeholder video panel covers the whole stage with `object-fit: cover`. The video layer is revealed with a clip-path wipe: it begins clipped fully from the right (`inset(0 100% 0 0)`) and opens to full frame over 1000ms with `cubic-bezier(.16,1,.3,1)`. The layer is pointer-events none so it never intercepts clicks meant for navigation. Over the video, a fixed background frame layer holds small plus marks in the corners (tiny SVG crosses, about 0.53vw), spaced with `justify-content: space-between`, giving the composition a registration-mark, print-proof quality. A custom cursor replaces the native pointer on fine-pointer devices: a difference-blend disc about 5.95vw across whose inner shape is clipped to a circle (`clip-path: inset(50%)` at rest, opening on hover targets). Keep the native cursor available as a fallback and never hide it on touch devices.

## §4 Giant wordmark frame

A difference-blend wordmark layer sits above the video and below the navigation. The vector mark is inset slightly from the viewport edges (about 0.93vw top and bottom, 1.26vw left and right) and stretched to fill that frame, so the letterforms become architecture rather than text. Two layers exist: a mist-grey ghost that scales away vertically from the bottom over 1000ms with `cubic-bezier(.87,0,.13,1)` during the intro, and the main pale-grey mark that inverts against whatever video frame passes beneath it. A thin invisible hover strip along the top of the mark expands the mark's height to full frame over 1000ms with the same curve after a 100ms delay, then settles back; this is a playful "the name fills the room" gesture and must not shift any other layout. The wordmark is decorative: mark it aria-hidden and provide the artist name as real heading text elsewhere.

## §5 Navigation column

Top-left, offset about 5.42vw from the left edge and 2.98vw from the top, sits the navigation in the display condensed voice, uppercase, colour mid grey, mix-blend-mode difference, so it stays legible over any video frame. It consists of a title link (the artist name) followed by a vertical list of section links — for this fictional build: "Index", "About", "Work", "Contact" — each indented in a staggered column, some items pushed right by one character width for rhythm. Each link rests translated down 120% inside an overflow-hidden row and rises into place during the intro. On hover or when active, a link's text stretches horizontally: a duplicated label layer scales on the X axis over 800ms with `cubic-bezier(.16,1,.3,1)` after a 100ms delay, and the active link turns white. The whole nav fades to 20% opacity in its quiet state on interior pages and returns to full opacity on hover over 400ms with `cubic-bezier(.48,0,.52,1)`. Links must remain keyboard focusable with a visible focus treatment that does not rely on blend mode.

## §6 Manifesto caption and video controls

Bottom-left, about 5.42vw from the left and 10.71vw from the bottom, a short manifesto paragraph in the quiet text sans, white, maximum width about 32.94vw, line-height 1. Fictional copy, three to four lines: "Velora Makes is a multidisciplinary artist with no fixed medium. The work lives between disciplines — ink, film, metal, and direction — each project a refusal to stay inside one border." Lines reveal with a masked rise: each line sits in an overflow-hidden wrapper at 1.1 line-height and translates up into view; the per-line duration was not recorded, so use the 800–1000ms expo family with a small stagger. Bottom-right, the video controls: two small uppercase condensed buttons, "Pause Video" and "Unmute", right-aligned in a column with about 0.79vw gaps, white text. Toggling pause swaps the label to "Play Video"; toggling sound swaps "Unmute" to "Mute". These are real buttons with pressed state exposed to assistive technology. In the extreme bottom-right corner, the credit line: small quiet-sans text with the acid `#eef222` highlighter behind it, partially covered by a white overlay panel whose width animates to zero over 1200ms with `cubic-bezier(.16,1,.3,1)` on load and on hover, like a sticker being peeled. Fictional credit: "Site by Studio Fern — hello@studio-fern.example".

## §7 Interior page patterns (for linked routes)

The homepage links to interior routes; if you build them, keep the same frame, nav, and wordmark, and follow these measured patterns. An about page opens on a white field at least one viewport tall, with the same bottom-left caption position, a hidden-until-hover gallery layer inset about 2.31vw top and bottom, and a tall portrait placeholder (about 135vw tall on desktop) that scrolls beneath. A work index uses a padded grid (about 0.6vw side padding, 0.66vw top) of placeholder tiles; hovering one tile blurs and fades its siblings to 50% opacity with a blur of about 0.53vw, transitions in the 600ms family. Category rows show a small square marker and a title with a count. The footer, shared by interior pages, is a three-column row of oversized grotesque links (for example "Instagram", "Email", "Back to top") each preceded by a tiny uppercase condensed label; hovering a footer link grows a solid block behind the text over 800ms with `cubic-bezier(.16,1,.3,1)`, scaling from the outer edge, while a small cap piece fades in. A centred small-print line sits beneath. Page transitions between routes use stacked full-screen panels that translate in from the left in offset slices; a rendered panel transform of 3500ms with `cubic-bezier(.16,1,.3,1)` was observed on desktop, so transitions are slow and theatrical rather than snappy — but never trap the visitor: content must be reachable if a transition is interrupted.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and no duration has been invented.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Route change / intro | Full-screen transition panel | Translate X across viewport | 3500ms | cubic-bezier(.16,1,.3,1) | Rendered, desktop |
| 2 | Page load | Credit highlighter overlay (::after) | Width collapses to reveal acid swipe | 1200ms | cubic-bezier(.16,1,.3,1) | Rendered, mobile (two instances) |
| 3 | Page load / hover strip | Giant wordmark layer | Height expands to full frame | 1000ms | cubic-bezier(.87,0,.13,1) | Rendered, mobile |
| 4 | Continuous | Plus-mark SVG | Blink cycle (opacity steps at 49%/50%) | 1000ms, infinite | linear | Rendered, mobile; stylesheet keyframes |
| 5 | Intro | Hero video layer | Clip-path wipe from right | 1000ms | cubic-bezier(.16,1,.3,1) | Measured stylesheet |
| 6 | Intro | Ghost wordmark layer | Scale Y to zero from bottom | 1000ms | cubic-bezier(.87,0,.13,1) | Measured stylesheet |
| 7 | Hover / active | Navigation link label | Scale X stretch, 100ms delay | 800ms | cubic-bezier(.16,1,.3,1) | Measured stylesheet |
| 8 | Hover | Footer link block | Scale from outer edge | 800ms | cubic-bezier(.16,1,.3,1) | Measured stylesheet |
| 9 | State change | Imagery / gallery tiles | Opacity fade with filter blur | 600ms | cubic-bezier(.16,1,.3,1) and cubic-bezier(.48,0,.52,1) | Measured stylesheet |
| 10 | Hover / quiet state | Navigation column | Opacity to 20% and back | 400ms | cubic-bezier(.48,0,.52,1) | Measured stylesheet |
| 11 | Hover | Text links | Colour change | 300ms | default ease (not further recorded) | Measured stylesheet |
| 12 | Layout change | Grid gap adjustment | Gap transition | 180ms | default ease (not further recorded) | Measured stylesheet |
| 13 | Intro | Manifesto lines, nav rows | Masked rise from 120% translate | not recorded | not recorded | Structure measured; timing unobserved |
| 14 | Load | Loader lines and portrait strip | Sequential reveal, progress bar translate | not recorded | not recorded | Structure measured; timing unobserved |
| 15 | Pointer move | Custom cursor disc | Follow with clip-path opening on targets | not recorded | not recorded | Structure measured; timing unobserved |
| 16 | Script-driven tweens | Various | Transform tweens built in script | 800ms literal present | cubic-bezier(0.16, 1, 0.3, 1) literal present | Script literal |

The dominant easing family is the long expo curve `cubic-bezier(.16,1,.3,1)`; the symmetric `cubic-bezier(.48,0,.52,1)` handles fades, and the sharp `cubic-bezier(.87,0,.13,1)` handles the wordmark's mechanical height and scale moves. Nothing on the page moves faster than 180ms except instantaneous state swaps, and the signature moves take a full second or more.

## Responsive

Both a desktop viewport (1440×900) and a mobile viewport (390×844) were captured, and separate desktop and mobile stylesheets were measured, so the responsive behaviour is grounded rather than guessed. The composition survives the narrow screen by scaling, not rearranging: navigation, caption, controls, and wordmark keep their corners, type sizes switch to larger viewport-width units on mobile (navigation-scale text around 3.59–6.41vw, display sizes up to about 10.26vw), and the loader stack is capped by viewport height. The hero remains exactly one screen tall on mobile with no scroll. Touch targets for the video controls must be padded to a comfortable size even though the visible text is small. The custom cursor and hover-stretch effects are fine-pointer enhancements only; on touch, links simply navigate. Honest limitation: intermediate widths (tablet, small laptop) were not captured, so interpolate the viewport-unit scaling smoothly and verify the caption never collides with the controls at those widths. Landscape phones were likewise not captured; the height-capped loader and one-screen hero should hold, but check the manifesto does not overflow.

## What does not exist

- No cookie or consent banner, and no marketing popup.
- No hero headline in live text; the wordmark is vector artwork and the only paragraph is the small manifesto caption.
- No scroll on the homepage; no sections below the fold, no testimonials, no pricing, no shop, no newsletter form.
- No colour beyond the seven measured values and the placeholder video's own tones.
- No social icon row on the homepage; contact routes live in the navigation and interior footer.
- No hamburger menu; the navigation column is always visible.
- No autoplay sound; the video starts muted and only unmutes on explicit button press.

## Build

Build a single-page application or static page with: a loader overlay component (progress bar, repeated domain lines, portrait placeholder strip); a hero stage with a muted looping placeholder video panel revealed by clip-path; a corner plus-mark frame; a difference-blend SVG wordmark with ghost layer and hover expansion; an uppercase condensed navigation column with masked-rise intro and horizontal stretch hover; a bottom-left manifesto caption with masked line reveals; bottom-right pause and sound toggle buttons wired to the video element; an acid-highlight credit line with peeling overlay; and a difference-blend custom cursor on fine pointers. Use CSS custom properties for the seven palette values and the three easing curves. Respect `prefers-reduced-motion` by replacing wipes, rises, and the blink with instant states and pausing the video. Keep the video muted, inline, and looping, with a poster placeholder so the frame is never blank. All copy, names, and addresses are the fictional ones in this specification.

## Verify

- Homepage fits one viewport height at 1440×900 and 390×844 with no scroll and no overlap between caption, controls, and navigation.
- Loader shows progress bar, repeated lines, and portrait strip, then dismisses and never blocks clicks afterwards.
- Video panel wipes in over about 1000ms, plays muted and looping, and pause/sound buttons toggle labels and state correctly.
- Wordmark touches its frame on all sides, inverts over the video, ghost layer scales away, hover strip expands it smoothly.
- Navigation links rise in, stretch horizontally on hover, active link is white, and keyboard focus is visible.
- Credit highlighter reveals over about 1200ms; acid colour appears nowhere else.
- Only the seven palette values are used; selection is white on black.
- Plus marks blink on a 1000ms linear cycle and stop under reduced-motion.
- No consent banner, popup, or real brand, person, or contact detail appears anywhere.
