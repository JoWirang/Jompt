---
title: Elio Marano — Sail-Away Portfolio
sourceUrl: https://alessiobiscotto.com
siteType: Portfolio
author: tole
tags: portfolio, sail-away, sticker-ui, island-map, webgl-sea
---

# Elio Marano — Sail-Away Portfolio

## Role

You are a front-end developer building a single-page personal portfolio for a fictional freelance software engineer, Elio Marano. Every name, project, place and biographical detail in this specification is invented for the build; do not substitute any real person's name, any real client, any real company or any real domain anywhere in the finished page. The page has two layers that share one visual language. The first, visible on load, is a calm, readable paper page: a sticker-style header, a large illustrated departure card inviting the visitor to set sail, a grid of thirty-three project stickers, and a plain legal footer. The second layer, entered only by pressing the big yellow sail button, is a full-viewport animated sea world: a small boat the visitor steers between project islands, with a heads-up display, a circular minimap, a compass pill, a help chip, an invitation pill near islands, and a tilted island detail card. A visitor who prefers reading never has to enter the world; the sticker grid and a plain list link carry the same projects.

Build exactly that and nothing more: no blog, no pricing, no newsletter form, no testimonial carousel, no shop, no account area, no second built page. Project stickers, navigation items and footer links are anchors to in-page sections or to addresses ending in .example. The only working interactions are the language menu, the sail button entering the world, steering the boat by keyboard, pointer drag or touch joystick, opening and closing the minimap and island cards, toggling sound in the heads-up display, returning from the world to the paper page, and ordinary link hover and press feedback.

## Goal

One self-contained page that feels like a hand-cut paper sticker book about sailing. The ground is warm cream paper. Everything sits inside thick graphite outlines with hard offset shadows — no blur, no soft elevation — so buttons, cards and stickers look like die-cut stickers pasted onto the page. Display type is a heavy, tight, almost poster-weight sans, used for the giant name, headings, buttons and project names; body type is a plain humanist system sans at comfortable weights. Colour is used in flat blocks: sunny yellow for primary actions, sea blue for secondary actions and card headers, small accents of orange and green, pale sky blue only inside the departure-card gradient. The departure card is a wide rounded panel washed with a sky-to-sand gradient, holding a huge outlined name, one short boastful sentence on a translucent cream chip, and an oversized yellow pill button with a blue circular anchor badge.

Motion is short, springy and tactile. Sticker feedback is a 120 ms nudge with its shadow growing or shrinking; the sail button answers hover and press in 150 ms with a slight tilt; menus and cards pop in with an overshooting scale between 180 ms and 450 ms; the sea world itself fades in over 800 ms while the paper chrome fades away over the same span; the minimap target ring pulses once per second. Every timing in §8A comes from rendered capture, measured stylesheet values or measured script literals; anything not recorded there must rest settled rather than acquire an invented animation.

## Rules

- Use only the fictional person, projects and copy written in this prompt. Do not substitute real names, real clients or real places anywhere.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including gradients, shadows, borders, map art and placeholder fills; use opacity variations of those seven colours for intermediate tones.
- Type is described by character only. Do not name or load any proprietary font; use a generic heavy display sans stack for headings and buttons and a generic humanist sans stack for body text.
- Motion must follow §8A, whose timings come from rendered capture in both viewports, measured stylesheet values and measured script literals. Anything not listed there is not recorded and must rest settled — no invented fades, slides, parallax or reveals.
- Every illustration, logo, island and boat is drawn with inline SVG, CSS shapes or canvas, or shown as a labelled placeholder panel. Never embed or hotlink media.
- All links point to in-page anchors or to addresses ending in .example. The one contact address, where needed, is hello@elio-marano.example.
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- The world must never trap the visitor: the paper page remains fully usable without entering it, every world control is reachable and labelled, focus is visible, Escape closes cards and the map, and a clearly labelled control returns to the paper page.
- Respect reduced-motion preferences: when reduced motion is requested, remove sticker, menu, card, world-entry and pulse animations and transitions while keeping every control working and the world navigable.
- Keep counts consistent: the thirty-three project stickers, the thirty-three islands and the minimap points must describe the same thirty-three fictional projects.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Paper cream `#f2eee5` — page ground, sticker faces, translucent chips at reduced opacity, text on blue.
- Graphite `#23252a` — every outline, hard shadow, body text, display text.
- Sunny yellow `#edb32a` — sail button, invitation pill, current navigation item, minimap boat ring and arrow, joystick knob.
- Sea blue `#1e5ba8` — anchor badge, contact button, island-card header, compass disc, deep sea.
- Signal orange `#e2661b` — small accents only: a few island roofs, map markers, one or two sticker details.
- Harbour green `#22744a` — small accents only: island foliage, success-like details, map markers.
- Pale sky `#a9d7e4` — top of the departure-card gradient and the lightest sea wash, always blended toward paper cream.

Gradients are built only from these: the departure card runs pale sky at the top through a paper-cream midtone to a warm sand made from yellow at low opacity over paper; the sea world runs pale sky and warm sand at the horizon into sea blue, deepened toward graphite at the bottom. Shadows are always solid graphite, offset down and to the right, never blurred: the resting sticker shadow is 4 px right and 5 px down, the lifted hover shadow 5 px by 6 px, the pressed shadow 1 px by 1 px, and large cards use 7 px by 8 px.

Type character: display text is a very heavy, tight-tracked grotesque sans — poster weight, letter-spacing about −0.03 em to −0.045 em, line-height 0.92–1.15 — used for the giant name, section headings, buttons, navigation and project names. Body text is a plain humanist system sans, weight 500–700, line-height 1.35–1.5. Small labels are 12 px, weight 800, letter-spacing 0.12 em, uppercase. The giant name is fluid, roughly 40 px on a small phone to 80 px on desktop, filled paper cream with a thick graphite text stroke and a hard graphite offset shadow, so it reads as cut-out lettering over the sky gradient. Buttons are 13–16 px display type; the sail button is fluid 19–26 px. Project sticker names are 17 px display type. Footer and help text are 13–15 px body type.

Shapes: stickers and small cards have 14 px corners; the island card 20 px; chips and pills are fully round; the sail button is a full pill; badges, the minimap and the joystick are circles. Outlines are 3 px solid graphite almost everywhere, 3.5 px on the sail button, 2 px on small chips and keyboard keys. Touch targets are at least 44 px tall.

## §2 Header

A full-width header bar on paper cream with a 3 px graphite bottom border, padding about 14 px by 16 px, items centred in a wrapping flex row with 10 px by 16 px gaps. At the left, the brand: a 44 px square sticker badge with the initials "EM" in 17 px display type, beside the name "Elio Marano" in display type; the whole brand is one link to the top of the page with an accessible label naming the person. Next, a language menu built as a disclosure: a sticker button showing a tiny two-band flag swatch drawn in SVG, the letters "EN", and a small chevron that rotates 180 degrees when open; the open button face turns yellow, and the menu drops below it as a sticker panel at least 196 px wide with 6 px padding, listing "English" and "Italiano" as plain rows, the current language marked. At the right, the primary navigation as a row of sticker buttons — Work, Skills, Hobbies, List, Contact — each at least 44 px tall, 14 px display type, padding about 10 px by 16 px; the current item, Work, has a yellow face, the rest paper faces. A skip link, "Skip to content", is the first focusable element and appears as a yellow sticker when focused. When the sea world is active the header stays above it, its bar background and border fade to transparent, the navigation is replaced by the world heads-up display described in §5, and the brand gains a paper sticker backing so it stays legible over the sea.

## §3 Departure card

Below the header, main content is padded about 28 px by 16 px and centred in a column no wider than about 64 rem. First comes a centred notice zone that is empty in the normal state; leave it empty rather than inventing a warning. Then the departure card: a wide panel, maximum width 64 rem, 14 px corners, 3 px graphite border, hard 4 px by 5 px shadow, padding about 40 px by 16 px by 44 px, filled with the sky-to-sand gradient, content centred in a grid with 18 px gaps and a maximum inner width of about 36 rem. Inside, in order: the level-one heading "Elio Marano, software engineer" in the giant outlined display type; one sentence on a translucent paper chip with 12 px corners and 8 px by 14 px padding, bold 16–19 px body type, balanced wrapping, reading "Computers hold no secrets from me!"; the sail button; and a quiet alternative line, "Prefer to read? Go to the list", where the second sentence is an underlined link with a 44 px touch height.

The sail button is an oversized yellow pill: 3.5 px graphite border, hard shadow 6 px by 8 px, padding about 18 px by 30 px by 20 px by 22 px, display type fluid 19–26 px, label "Press to set sail". At its left sits a 44 px blue circle with a 3 px graphite border containing a cream anchor glyph drawn as a stroked SVG — a ring at the top, a vertical shaft, a crossbar and a curved fluke arc. On hover the whole button lifts 2 px left and 3 px up, tilts −1 degree and its shadow grows to 8 px by 11 px; on press it drops 4 px right and 6 px down with the shadow shrinking to 2 px by 2 px; focus shows the resting shadow plus a cream ring. Pressing it enters the sea world of §5. On narrow screens the alternative reading line may be hidden and the heading wraps to two or three lines without overflowing.

## §4 Project sticker grid and footer

Under the departure card, a section headed "All the work" in display type, fluid 24–34 px, tight tracking, 16 px below-margin. The projects form an ordered list rendered as a responsive grid: columns repeat automatically with a minimum track of 15 rem, 14 px gaps, no list markers. Each item is one sticker link at least 56 px tall, paper face, 3 px border, 14 px corners, resting hard shadow, padding 12 px by 16 px, the project name in 17 px display type, left-aligned and vertically centred, long names wrapping anywhere rather than overflowing. Hover lifts a sticker 1 px up-left and grows its shadow; press settles it back. The thirty-three fictional projects, in order, are: Harbourlight Booking; Pasta Route Delivery; Odds & Anchors; Verdant Nine; Ticket Pier; Glow Assistant; Sky Cat Rentals; Lakeview Plaza; Festival Atlas; Beauty Beacon; Thread & Timber; Gaggini Garage; Marble Works; Score Current; Clean Harbour; Piano Keys Studio; School Voyage; Atelier Tisa; Alpine Circuits; Exchange Hall; Daruma Diner; Ledger & Co; Signal Assurance; Treehouse Stays; Smart Generation Lab; Paper Mill Museum; Clock Shop; Undone Studio; Founders Circle 1865; Ice Works; Play Blocks Italia; Garden Tools Group; Lathe & Roll. Each sticker links to an in-page anchor for that project or to a .example address; no project opens a built second page.

The footer is a paper bar with a 3 px graphite top border, padding about 22 px by 16 px by 28 px, wrapping flex row, 15 px semibold body type. At the left, three short legal lines: "Elio Marano · Freelance Software Engineer", a fictional tax line "VAT: IT00000000000", and a fictional certified-mail line "Certified mail: elio@pec.example". Then a short link list — Privacy, and "How this site is made" — and a social list with two sticker-free text links, "Chat" and "Profile", each preceded by a 22 px circular SVG glyph in sea blue or harbour green, pointing to .example addresses. A final line reads "© Copyright 2026 · Powered by Elio Marano". When the world is active the footer is hidden from view but returns, focusable, when the visitor comes back to the paper page.

## §5 Sea world

Pressing the sail button replaces the paper page with a fixed, full-viewport sea scene. The scene background is the horizon gradient of §1; a canvas fills the viewport, touch-action disabled, fading from transparent to opaque over 1000 ms once the first frame is ready, with a soft radial vignette darkening the corners using graphite at low opacity. Draw a stylised low-poly sea, a small sailboat with a cream sail and graphite outline near the centre, and thirty-three small islands scattered across the water, each a sand disc with green or orange accents and a tiny building or tree, one island per project in §4. A character figure may wave from the boat; keep it simple, flat and outlined like the stickers. The visitor steers with arrow keys or WASD, by dragging with the pointer, or on touch devices with a virtual joystick: a 120 px translucent paper circle with a 3 px graphite border appearing under the thumb, containing a 52 px yellow knob with its own hard shadow. Sailing near an island shows the invitation pill of §6; pressing Enter or tapping the pill opens that island's card. A visually hidden list of island links mirrors the islands for keyboard and screen-reader users, each link becoming a visible yellow sticker when focused. If the device cannot run the scene, or reduced motion is requested, the sail button instead scrolls to the project grid and focuses its first sticker — the paper page is the fallback, never a dead end.

## §6 World chrome: HUD, compass, help, invitation, minimap, island card

Heads-up display: a fixed row at the top right, 8 px from the top and 16 px from the right, 10 px gaps, holding sticker buttons in the header style — a yellow "List" button returning to the paper grid, a blue "Contact" button with paper text, a paper sound toggle 46 px wide showing a speaker glyph that gains a yellow fill and sound arcs when on and a crossed speaker when off, with pressed state exposed, and a small menu switching between the Work, Skills and Hobbies worlds with the current world on a yellow face. On narrow screens long labels swap for short ones, buttons shrink to 13 px then 12 px type with tighter padding, and the sound button becomes 44 px.

Compass pill: centred near the top of the scene, a paper sticker pill with a 30 px blue circular badge containing a cream needle glyph, bold 14 px display text naming the nearest island, and a smaller muted distance or "docked" note. It hides while the map or an island card is open, and drops lower on small screens so it never collides with the HUD.

Help chip: bottom left, a paper sticker chip, semibold 13 px body text, reading "Drag or use the arrow keys to sail" on pointer devices and "Drag your finger to sail" on touch, with the arrow keys shown as small keyboard caps — white faces, 2 px graphite borders, 6 px corners, 2 px hard shadows, 11 px display glyphs. Its width leaves room for the minimap.

Invitation pill: centred 20 px above the bottom edge, a yellow sticker pill, 16 px display type, with a small round badge glyph, reading "Visit {island name}" for the nearest island; it appears with the pop described in §8A, and when the boat is too far it is shown disabled — shadow collapsed, shifted 3 px by 4 px, default cursor — rather than removed. On small screens it moves to the lower left above the help chip at 14 px type.

Minimap: bottom right, a 150 px circular sticker — 108 px on small screens — showing a radial sea-blue disc with faint paper rings, one sand-coloured point per island, a yellow ring and arrow marking the boat, and a pulsing yellow target ring on the selected island. Above it, a bar holding a yellow travel label naming the destination and a paper "Map" button with a keyboard cap hint. Opening the map shows a dimmed blue overlay with a large circular chart, up to 820 px across, 3 px border, 7 px by 8 px shadow, island points and labels, a 44 px round close button overlapping its top right, and a yellow "Sail to {island}" pill centred at the bottom; choosing a destination closes the chart and sets the compass and travel label to that island.

Island card: a paper sticker card, width the smaller of 430 px and the viewport minus 32 px, 20 px corners, 7 px by 8 px shadow, tilted −1.5 degrees, vertically centred against the right edge on desktop and docked to the bottom with no tilt on small screens. Its header band is sea blue with paper text: a small uppercase eyebrow naming the project kind, the project name in fluid 21–38 px display type, a 56 px white logo placeholder panel with 12 px corners and a label, and a 40 px round close button. The body scrolls internally: one paragraph of fictional project description in 16 px body type, a row of white pill tags with 2 px borders naming the role — for example "design + development", "solo", "online today" — and a "Technologies" label over white pills each with a 20 px placeholder glyph. The footer holds one yellow sticker button, "Open the project", linking to a .example address. Only one card is open at a time; Escape and the close button dismiss it and return focus to the scene.

## §8A Motion Table

Evidence order: rendered capture first, then measured stylesheet values, then measured script literals. Durations are milliseconds. "Not recorded" means no timing was observed or measured; leave that element settled.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover / press | Navigation, language and HUD sticker buttons | Lift 1 px up-left, shadow grows 4×5 to 5×6; press settles | 120 ms | ease | Capture, both viewports |
| Hover / press | Project stickers | Lift 1 px up-left, shadow grows; press settles | 120 ms | ease | Capture, both viewports |
| Hover / press | Sail button | Lift −2 px/−3 px, tilt −1°, shadow 6×8 to 8×11; press +4 px/+6 px, shadow 2×2 | 150 ms | ease | Capture, both viewports |
| Open | Language menu | Fade in, rise from 6 px above | 180 ms | ease-out | Capture, both viewports |
| Toggle | Language chevron | Rotate 180° | 150 ms | not recorded | Stylesheet |
| Enter world | Sea scene container | Fade in | 800 ms | not recorded | Stylesheet |
| Enter world | Canvas | Fade from transparent to opaque | 1000 ms | not recorded | Stylesheet |
| Enter world | Departure card | Border and shadow fade out; gradient wash fades; card fades and hides | 800 ms border/shadow/wash, 600 ms opacity/visibility | not recorded | Stylesheet |
| Enter world | Header bar and brand backing | Background and border fade; backing sticker fades in | 800 ms | not recorded | Stylesheet |
| World ready | Help chip, minimap, map bar | Fade in after a delay | 600 ms, delay 300 ms | not recorded | Stylesheet |
| World ready | Compass pill | Fade in | 400 ms | not recorded | Stylesheet |
| Near island | Invitation pill | Fade in, rise 14 px, overshoot settle | 450 ms | cubic-bezier(.2,1.5,.35,1) | Stylesheet |
| Open | Island card | Fade in, scale from 0.92, overshoot settle | 450 ms | cubic-bezier(.2,1.5,.35,1) | Stylesheet |
| Open | Map overlay | Fade in | 250 ms | not recorded | Stylesheet |
| Open | Map chart | Fade in, scale from 0.92, overshoot settle | 350 ms | cubic-bezier(.2,1.4,.35,1) | Stylesheet |
| Open | Travel label | Fade in | 300 ms | not recorded | Stylesheet |
| Idle | Minimap target ring | Pulse opacity to 0.6 and scale to 1.35, looping | 1000 ms per cycle | ease-in-out | Stylesheet |
| Return | Paper page after world | Return state held, then cleared | 8000 ms hold | not recorded | Script literal |
| Steering, boat bobbing, water, island approach | Boat and sea | Continuous scene motion | not recorded | not recorded | Unobserved in capture |
| Sound toggle, card close, map close | HUD and overlays | State change | not recorded | not recorded | Unobserved |

The world-entry rows are stylesheet-measured: in rendered capture the sail button was reached and pressed but the animated scene did not start in the capture environment, so no scene timing is claimed from capture. Reduced motion removes every animation and transition above.

## Responsive

Breakpoints measured in the stylesheet cluster at 980 px, 900 px, 720 px, 520 px, 420 px, 380 px and 360 px, plus a coarse-pointer query and a hover-capable query. At 1440×900 the header is one row, the departure card is a wide centred panel, the project grid runs four stickers across, and the footer is one wrapping row; in the world the island card floats right, the minimap is 150 px and the help chip sits bottom left. At 390×844 the header compresses — brand badge and name shrink, navigation buttons drop to 13 px then 12 px type with tighter padding and may hide behind the HUD pattern in world mode — the departure heading wraps large, the sail button stays full and tappable, the alternative reading line may hide, and the project grid collapses to one sticker per row with the page scrolling to roughly three and a half viewport heights. In the world on mobile the compass drops below the HUD, the invitation pill moves lower-left above the help chip, the minimap shrinks to 108 px, the map chart fits the smaller viewport dimension, and the island card docks to the bottom edge untilted with its body scrolling. Nothing may overlap the HUD, clip the sail button, or force horizontal scrolling at either size; long project names wrap inside their stickers.

## What does not exist

No consent or cookie banner, no newsletter or email capture, no pricing or plans, no testimonials, no client logo wall beyond the fictional project names, no blog or article list, no search box, no account or login, no chat widget, no award badges, no video, no photographic hero image, no dark-mode toggle, and no second built page. Skills, Hobbies, List and Contact are navigation labels pointing to anchors or .example addresses, not built pages in this build. The notice zone above the departure card stays empty. If an element is not named in this specification, it does not appear.

## Build

Build one self-contained page with semantic landmarks: skip link, header with brand, language disclosure and primary navigation, main containing the departure section and the project list navigation, and the footer. Use CSS custom properties for the seven palette values, the 3 px border, and the three shadow steps, and reuse one sticker class for every button, menu, chip and project link so feedback is identical everywhere. Draw the flag swatch, anchor, speaker, compass needle and social glyphs as inline SVG. Implement the world as a canvas scene layered fixed over the page, entered from the sail button, with keyboard, pointer-drag and touch-joystick steering, island proximity detection, the HUD, compass, help chip, invitation pill, minimap with overlay chart, and the island card, all as labelled, focusable controls; keep a visually hidden island link list in sync. Gate the scene behind capability and reduced-motion checks with the paper grid as fallback. Honour §8A exactly, remove all motion under reduced-motion, and keep every link on an in-page anchor or a .example address.

## Verify

Check at 1440×900 and 390×844: header, departure card, thirty-three stickers in order and footer render with no overlap or horizontal scroll; the language menu opens with the 180 ms rise and its chevron rotates; sticker hover lifts in 120 ms and the sail button tilts in 150 ms; pressing sail enters the world with the 800 ms scene fade and 1000 ms canvas fade, or falls back to the grid when the scene cannot run; steering by keys, drag and joystick moves the boat; approaching an island raises the invitation pill in 450 ms with the overshoot curve; the island card pops in at 450 ms, closes with Escape and returns focus; the minimap ring pulses every 1000 ms, the chart opens in 350 ms and choosing a destination updates compass and travel label; the sound toggle exposes its pressed state; returning restores the paper page and footer; reduced motion removes all animation while every control still works; keyboard-only use reaches every control with a visible focus ring; and no banner, popup or unlisted element appears anywhere.
