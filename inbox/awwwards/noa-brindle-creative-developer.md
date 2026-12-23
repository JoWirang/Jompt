---
title: Noa Brindle — Creative Developer
sourceUrl: https://kenyzachelin.com
siteType: Portfolio
author: tole
tags: portfolio, creative-developer, menu-panel, typography, mascot
---

# Noa Brindle — Creative Developer

## Role

You are a front-end developer and interaction designer rebuilding a one-screen portfolio landing page for a fictional freelance creative developer. The page is a poster, not a document: almost everything important happens inside a single viewport, with a huge two-word headline anchored to the bottom, a short introduction near the top left, a playful hanging mascot near the top right, a fixed header, and a dark slide-over menu panel that pushes the whole page aside and tilts it. Motion is the product here. Letters rise and settle, rules redraw themselves, small squares rotate, a logo hops letter by letter, and the mascot's pupils follow the pointer. Build it as a faithful, self-contained front-end piece with fictional copy throughout.

## Goal

Produce a single landing page that immediately communicates: this person builds memorable, playful websites for studios and agencies. A visitor should read the role in under two seconds from the giant headline, find the short introduction and availability without scrolling, and discover the menu as the main interactive toy. Opening the menu must feel physical — the paper page slides left and rotates slightly while a dark panel with oversized navigation, language choice, availability, email, and social links is revealed underneath. Every hover state should reward curiosity with a small, springy movement rather than a colour change alone.

## Rules

- Fictional content only: the person is Noa Brindle, based in Lyon, France, available from March 2027, reachable at hello@noabrindle.example. Social links point to https://social.example/noabrindle and https://photos.example/noabrindle. Never use real names, real addresses, or real profile links.
- One screen first: the landing composition fits one viewport height (with a sensible minimum height) and does not depend on scrolling to make sense. There is no project grid, no testimonial wall, and no long article body on this page.
- Media is drawn, not photographed: the mascot, logo letters, glyphs, and squares are inline vector shapes or CSS boxes. Any media placeholder must be a clearly labelled box, for example "Mascot illustration placeholder".
- No cookie banner, no consent dialog, no newsletter modal, no chat widget, and no pop-up of any kind.
- Motion values in §8A are measured values; use them as written and do not invent additional millisecond timings. Where a timing is described as not recorded, choose a restrained equivalent without claiming a measured figure.
- Respect reduced-motion preferences: under `prefers-reduced-motion: reduce`, entrances become short fades or instant states, the mascot stops following, and the menu panel appears without the page tilt.
- Keep the palette to the seven measured colours in §1. Do not introduce gradients as decoration; the only large colour fields are flat paper, flat ink, and the mascot's flat blue and yellow shapes.
- The giant headline is real text, split into per-character spans for animation, with a screen-reader-only full sentence so assistive technology reads it cleanly.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Paper background: `#f4f3ee` — a warm off-white that covers the whole landing surface.
- Ink: `#0e0e0e` — near-black for text, rules, the dark menu panel, and the mascot string.
- Media wash: `#e8e6de` — a slightly deeper warm grey, reserved for placeholder boxes if any are needed.
- Mascot blue: `#0a2fff` — a saturated electric blue used for the mascot head block.
- Mascot yellow: `#ffb703` — a warm amber yellow used for the mascot body arch.
- Accent pink: `#ff9bea` — used sparingly for the small knot where the mascot string meets its head.
- Signal red: `#ff3b14` — reserved for one tiny accent moment, such as a hover glyph or a single highlighted character; never a background field.

Muted text is ink at reduced opacity (about 50–60 percent), inactive large text is ink at about 20 percent, and hairline rules are ink at about 8–12 percent. On the dark panel, text flips to paper, with inactive navigation at about 40 percent paper.

Typography uses two voices. The primary voice is a medium-weight grotesque sans with tight tracking: confident, slightly condensed in feel, used for the headline's first word, navigation, labels, and body copy. The secondary voice is an italic old-style serif at regular weight, used for the headline's second word, the small navigation numerals, and occasional accent words inside sentences. The contrast between the blunt grotesque and the elegant italic serif is the identity; do not replace it with a single family.

Measured type scale (desktop): label 0.9375rem, body 1.125rem, introduction 1.25rem with −0.01em tracking, accent 1.875rem, navigation 4rem with −0.045em tracking, hero headline 16.375rem with 0.8 line-height and −0.07em tracking. The serif word in the headline uses −0.04em tracking. Base line-height is 1.35; tight display leading is about 1.04 and the headline leading is 0.8. Layout uses a 12-column grid with 1.875rem page margins and 1.25rem gutters on desktop.

## §2 Landing sequence

On first load there is a brief landing state before the composition settles. A small label in the bottom-left corner shows a parenthesised word, "( Loading )", set in the label size with a tiny ink square before it; when the page is ready the word swaps character by character to "( Landing )" and then fades away. The square slowly turns while waiting. Behind this, the paper surface is revealed and the header, introduction, mascot, and headline arrive in a staggered sequence: header cells fade in, the introduction lines rise from behind a clip mask, and the headline characters rise one by one (see §8A for measured timings). The whole arrival should feel like a curtain lifting on a stage that is already set, not like content loading piece by piece. If assets are slow, the label remains; there is no progress bar, no percentage counter, and no spinner ring. Once landed, the label disappears completely and never returns during the session. Navigating away and back within the site replays a shorter exit-and-arrive sequence: revealed lines slide up and out, then the new page's lines rise in.

## §3 Header

A fixed header sits 2rem from the top, spanning the grid margins, laid out on the 12-column grid with vertically centred cells and a minimum height of 1.25rem. From left to right:

- Logo, occupying roughly columns 1–3: the name "noa" drawn as small vector letterforms about 3.72rem wide and 0.875rem tall, inside a touch target at least 44px tall. On hover, the letters hop one after another — each letter jumps up, squashes slightly on landing, and settles, staggered left to right.
- Role cell: "— Creative developer" in label size, with the leading dash and role at full ink and any secondary part muted.
- Location and clock cell: "Lyon, France" followed by a live local clock in the form "— 14:32", the time rendered at about 50 percent opacity. Before the clock initialises it shows "— --:--". The clock updates every minute and uses tabular numerals so it never jitters.
- Menu button, right-aligned in the last column: the word "Menu" beside a small 0.4375rem ink square. The button is a masked two-line label — a duplicate "Menu" sits below the visible one — so on hover the label rolls upward and the duplicate, in the contrasting colour, takes its place while a coloured fill sweeps in behind and the square rotates 90 degrees and scales slightly. The button's minimum height is 34px on desktop with generous negative-margin padding so the visual size stays small while the hit area stays honest.

Header cells fade in on arrival with individual delays. The header stays fixed above the paper surface but below the dark menu panel's close control; when the menu opens, the header travels with the sliding page because it belongs to the paper sheet, not to the panel.

## §4 Hero composition

The hero fills at least the viewport height (minimum about 40rem) and clips overflow so the mascot string and headline never cause scrollbars. Three elements share the stage:

Introduction block, top left: positioned about 11.875rem from the top at the left grid margin, width the smaller of 20.625rem or 40vw, above the headline layer. It opens with a small parenthesised label, "( Introduction )", in muted label type, followed by one paragraph at 1.25rem: "Freelance creative developer in Lyon, building websites that leave a mark, for studios and agencies." The paragraph's lines rise from a clip mask on arrival. Keep the copy to two or three lines; it is a caption to the headline, not an essay.

Giant headline, bottom: "Creative" in the grotesque sans followed by "dev" in italic serif, set at 16.375rem, anchored 3.5rem above the bottom edge and spanning between the grid margins, on one line on desktop, not selectable. Each character is its own span, initially translated down 100 percent and transparent inside a clip mask; on arrival the characters rise and fade in with a 30ms stagger, the serif characters continuing the same stagger count after the space. A screen-reader-only heading reads "Noa Brindle, freelance creative developer". The headline is the largest thing on the page by far — roughly a quarter of the viewport height — and nothing may overlap its letterforms except the mascot string passing well above it.

Footer strip, very bottom: a single row 1.5rem from the bottom between the grid margins, at about 50 percent opacity, space-between aligned. Left side may hold a small availability note such as "Available March 2027"; right side holds "©2027". Keep it whisper-quiet; it is a baseline, not a footer menu.

## §5 Hanging mascot

Near the top right, at about 78 percent of the viewport width and 10.375rem from the top, hangs a simple geometric mascot built from flat shapes, about 15rem wide and 18.75rem tall, rotated by a slight tilt and pivoting from its top centre as if suspended. Its parts:

- A thin vertical string, about 0.1rem wide in ink, running from above the mascot down to its head, with a small pink knot square (0.625rem) where string meets head.
- A square blue head block, 7.25rem on each side, containing a simple face: two eyes with pupils that translate a few pixels toward the pointer, following it around the viewport with a smooth lag. The pupils are the only part that moves continuously; the head itself stays still apart from the whole mascot's gentle tilt.
- A yellow body below the head: a 15rem wide, 7.5rem tall arch with fully rounded top corners (7.5rem radius) and square bottom corners, like a rising sun or a bell. This arch is the only large radius on the page; everything else is square-cornered.
- The mascot is decorative: hidden from assistive technology, non-interactive, and it never blocks the menu button. If a drawn mascot is not feasible, use a labelled placeholder box reading "Mascot illustration placeholder" in the media wash colour, keeping the same footprint and position.

On smaller screens the mascot scales to about 62.5 percent, moves slightly left and up, and its string shortens; it must never cover the introduction text or the headline.

## §6 Menu panel

The menu is the centrepiece interaction. Behind the paper page sits a full-viewport ink-dark layer. The navigation panel itself is 35rem wide, fixed to the right edge, full height, paper-coloured text on ink, padded 2rem top and bottom, 2.5rem right, 4.5rem left, arranged as a column. It is hidden (visibility) until opened.

Opening behaviour: clicking "Menu" slides the entire paper sheet — header, hero, mascot, footer — left by 35rem while rotating it −2.5 degrees around its top-right origin, casting a soft shadow (about 1.5rem horizontal offset, 5rem blur, ink at low opacity) onto the dark layer. The sheet's background shrinks by a hairline so its edge reads crisply. The panel's contents then arrive: navigation links slide in from 1.875rem to the right while fading, staggered; the information blocks follow with a longer delay. Closing reverses the motion; the panel's visibility switches off after the sheet returns. Clicking the exposed tilted sheet also closes the menu. Focus moves into the panel on open and returns to the menu button on close; Escape closes it.

Panel contents, top to bottom:

- Top bar: a "Close" button at the right, label plus the same small square, the square rotating 90 degrees on hover. On mobile the logo also appears in this bar.
- Navigation, starting about 9.875rem from the top, column with 1.375rem gaps: three oversized links at 4rem — "Home 01", "Work 02", "About 03". Each link's word is split into character spans; the numeral is small (1.25rem) italic serif at 50 percent opacity, offset 1.125rem after the word. Inactive links sit at about 40 percent paper; the current page and any hovered or focused link are full paper. Before the word, a glyph block of zero width expands to 1.375rem on hover or focus, pushing the word right with a springy ease; the current page's glyph is already expanded. On hover, the word's characters hop in sequence, each rising about 0.16em at its peak, staggered by 35ms, briefly taking an accent colour.
- Information grid at the bottom, two columns, 1.625rem row gap and 1.25rem column gap, pushed to the panel's foot: "Language" with "EN / FR" (current language bold, the other at 45 percent opacity); "Availability" with "March 2027"; "Say hello" with the underlined email hello@noabrindle.example; "Elsewhere" with two social links, "X" and "Instagram" as fictional labels pointing to the .example addresses above. Labels are definition terms at 50 percent opacity; values are plain. Social links carry an underline rule that swaps: the existing line slides out to the right while a fresh line slides in from the left, on hover and focus.

## §7 Rules, links, and small details

Hairline rules are a recurring motif. Where a rule link appears — a row with a top hairline, label left, muted value or arrow right, at least 44px tall — the hairline draws itself from left to right on arrival by scaling from 0, and retracts toward the right on page exit. A forward arrow inside such a row slides 0.5rem right on hover; a back arrow slides 0.5rem left. Underlined text links use the swapping underline described in §6 rather than a static underline, except the email address, which keeps a simple underline offset by about 0.1875rem. Press states scale the pressed element to about 94 percent at reduced opacity for a very short measured press duration. Selection colour, focus rings, and scrollbar styling should stay quiet and ink-on-paper; focus must always be visible, using the glyph expansion and full-opacity states in the panel and a clear outline elsewhere.

## §8A Motion Table

All durations below are measured from the page's own styles and rendered behaviour. "Not recorded" means the value was not observed; do not substitute an invented figure.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page arrival | Headline characters | Rise from translateY(100%) inside clip mask, opacity 0 to 1, 30ms stagger per character, fade offset +200ms | 1600ms | cubic-bezier(.19, 1, .22, 1) |
| Page arrival | Introduction and revealed lines | Rise from translateY(100% + 0.25em) inside clip mask | 810ms | cubic-bezier(.6, 0, .3, 1) |
| Page arrival | Header cells | Opacity 0 to 1 with per-cell delay | 600ms | cubic-bezier(.6, 0, .3, 1) |
| Page arrival | Hairline rules | ScaleX 0 to 1, origin left | 810ms | cubic-bezier(.7, 0, .2, 1) |
| Page exit | Revealed lines and rules | Slide up and out / retract to scaleX 0, origin right | 405ms | cubic-bezier(.22, 1, .36, 1) |
| Hover | Logo letters | Hop: rise, squash on landing (scale about 1.12 / 0.88), settle; 80ms stagger | 600ms | cubic-bezier(.7, 0, .2, 1) |
| Hover | Menu button label and fill | Label rolls up one line, fill sweeps in | 500ms | cubic-bezier(.7, 0, .2, 1) |
| Hover | Menu and close squares | Rotate 90 degrees (menu square also scales to 1.15) | 500ms | cubic-bezier(.3, 1.6, .5, 1) |
| Click Menu | Paper sheet | Translate left 35rem, rotate −2.5deg, shadow grows | 900ms | cubic-bezier(.7, 0, .2, 1) |
| Menu opens | Navigation links | Fade in, slide from translateX(1.875rem), delay 300ms + 80ms per link | 400ms opacity / 700ms transform | cubic-bezier(.3, 1.6, .5, 1) |
| Menu opens | Information blocks | Fade in, slide from translateX(1.875rem), delay 300ms + 80ms per block after the links | 400ms opacity / 700ms transform | cubic-bezier(.3, 1.6, .5, 1) |
| Hover / focus | Navigation glyph | Width 0 to 1.375rem, margin grows to 1.125rem | 400ms | cubic-bezier(.3, 1.6, .5, 1) |
| Hover | Navigation word characters | Hop to translateY(−0.16em) at 40 percent, 35ms stagger | 550ms | cubic-bezier(.3, 1.8, .5, 1) |
| Pointer move | Mascot pupils | Translate a few pixels toward pointer | 550ms | cubic-bezier(.7, 0, .2, 1) |
| Hover / focus | Social link underline | Old rule exits right, new rule enters from left, 100ms offset between them | 1000ms | cubic-bezier(.19, 1, .22, 1) |
| Hover | Rule-link arrow | Translate 0.5rem toward its direction | 675ms | cubic-bezier(.3, 1.8, .5, 1) |
| Press | Buttons and links | Scale to about 0.94, opacity about 0.6 | 80ms | not recorded |
| Landing label | "( Loading )" to "( Landing )" character swap | Characters rise out / in through a mask | 500ms | cubic-bezier(.22, 1, .36, 1) |
| Reduced motion | Entrances and panel | Short opacity fades only | 150ms | ease |

Scroll-driven motion on this one-screen page: not recorded. Mascot body sway beyond its static tilt: not recorded. Clock tick animation: none — the digits simply change.

## Responsive

The single measured breakpoint is 767px and below; above it, the desktop composition scales with the grid margins. At or below 767px:

- Grid margins shrink to 1.25rem and gutters to 0.75rem. Navigation type becomes 3.5rem, title type 5.5rem, and the index numeral 1.875rem.
- The header becomes a wrapping flex row 1.25rem from the top, minimum height 2.75rem: logo left, menu button right (44px minimum height), and the role and location/clock cells drop to full-width rows beneath, stacked with small gaps.
- The headline wraps onto two lines — "Creative" above "dev" as a block — with 0.9 line-height, inset 0.875rem from the sides and 3.75rem from the bottom. It must remain the dominant element and never overflow horizontally.
- The introduction narrows to 11.875rem wide and moves to 11.5rem from the top.
- The mascot scales to 62.5 percent, sits at about 76 percent width and 9.875rem from the top, with a shorter string.
- The menu panel becomes full width with 1.25rem side padding and 2.5rem bottom padding; its logo appears in the top bar; navigation starts 4.5rem from the top with 1.125rem gaps; the current link's glyph is 1.125rem; information blocks may span both columns where needed. Opening the menu slides the paper sheet left by 110 percent instead of 35rem, keeping the −2.5 degree tilt.
- Hover-only effects (label roll, glyph expansion, character hops, pupil following) must not be required to understand or operate anything on touch; tap targets stay at least 44px.

Between 768px and large desktop widths, keep the one-line headline by allowing it to scale with viewport width rather than wrapping, and keep the introduction clear of the mascot at all widths.

## What does not exist

- No project list, case-study cards, or image gallery on this landing page; work lives behind the menu's "Work" link.
- No about section, biography, services list, pricing, or client logos on this page.
- No contact form; contact is the email link inside the menu panel only.
- No cookie or consent banner, no newsletter capture, no chat widget, no modal pop-ups.
- No photographic imagery, video background, or canvas particle field; the only illustration is the flat geometric mascot and the vector logo.
- No scroll-jacking, pinned sections, or horizontal scroll; the page is one screen with a slide-over menu.
- No dark-mode toggle; the dark surface exists only as the menu layer.
- No footer navigation beyond the quiet baseline strip.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one small script) with fictional copy exactly as specified. Structure: a dark under-layer; a paper sheet containing the fixed header, main hero (introduction, mascot, headline), and footer strip; and the menu panel as a sibling above the dark layer. Split the headline and navigation words into character spans in markup or script, preserving screen-reader text. Implement the clock with a minute interval, the pupil following with pointermove throttled by animation frames, and the menu as a class toggle on the root that drives the sheet transform, panel visibility, staggered link delays, focus management, and Escape/click-sheet-to-close. Use CSS custom properties for the palette, type scale, easings, and durations so the measured values in §8A appear once and are reused. Honour `prefers-reduced-motion` and `hover: none` by disabling hops, rolls, and pupil tracking. No external fonts, images, or libraries are required; use system grotesque and old-style serif stacks that match the described character, or embed licensed equivalents.

## Verify

- At 1440×900 the headline sits on one line at the bottom, the introduction is clear of the mascot, and nothing scrolls.
- At 390×844 the headline wraps to two lines, header cells stack, the mascot is scaled down, and the menu panel is full width.
- Opening the menu slides and tilts the paper sheet, staggers the three links then the four information blocks, and closing reverses it; Escape and clicking the sheet both close it, and focus returns to the menu button.
- Hovering the logo hops its letters in sequence; hovering a navigation link expands its glyph and hops its characters; the mascot pupils follow the pointer and settle smoothly.
- The clock shows real local time within a minute of load and never changes width.
- With reduced motion enabled, content is fully visible without waiting for entrances and the panel opens without tilt.
- Keyboard-only use can reach the menu button, every panel link, the email, and the close button, with visible focus at each step.
- No real names, addresses, or profile links appear anywhere; the only email and social addresses use .example domains.
