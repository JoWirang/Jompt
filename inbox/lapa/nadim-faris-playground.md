---
title: Nadim Faris — Playground
sourceUrl: https://karim-saab.com/
siteType: Portfolio
author: tole
tags: portfolio, design-engineer, experiments, dark, playground
---

# Nadim Faris — Playground

## Role

You are a front-end developer building a one-page portfolio playground for Nadim Faris, a fictional design engineer based in Lyon who designs products and interfaces, shapes brand identities, and sits on a design-award jury. The page is a dark single column: a slim top bar, a giant two-word hero over a still image panel, a short introduction, a strip of award counts, twelve numbered visual experiments, and one featured project presented as an imagined museum of coastal tailoring. Add nothing that is not specified here.

## Goal

One self-contained page that proves range rather than listing client work. The shipped product and interface work is deliberately kept elsewhere; this page holds only visual experiments the visitor can read about, plus one featured project told in full. Every demo surface is a labelled placeholder panel — the page must feel like a working playground index, not a gallery of screenshots, and it must load nothing external.

## Rules

- Use only the fictional person, projects, awards, places, copy, and contact details written in this prompt. No real names, brands, publications, or organisations anywhere.
- Only two hex values are permitted, both in the palette section. Every other colour is named in words only; do not invent further hex values.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- The twelve experiment demos are static placeholder panels with inert controls. Do not build working demos, working form fields, or a working sound player.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@nadim-faris.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: voxel block demo".
- Respect reduced-motion preferences: show every element in its settled state at once and stop any looping motion.
- No cookie banner, consent banner, or privacy notice of any kind, in any language.

# Replica Specification

## §1 Palette and type

Measured colours, and only these two hex values:

- Black #000000: the page ground from top bar to footer, and the darkest text on pale panels.
- White #ffffff: the hero wordmark, headings, and primary text on the black ground.

Everything else is colour words only, with no hex values: pale blue-grey for raised panels and card surfaces; bright accent tiles in orange, green, blue, pink, and yellow, one accent per experiment card in rotation; muted grey-green and warm cream tones inside the featured-project section; soft grey for secondary text, captions, and hairline dividers on black. Placeholder panels sit inside these colours as labelled blocks, each tinted with its card's accent at low strength so the label stays readable.

Typography by character only: a very large, tight, bold grotesque sans for the hero wordmark and section titles; an elegant high-contrast serif used sparingly — one hero word and emphasis inside the featured project; a small monospace-style face for labels, years, tags, counts, and captions; a plain readable sans for body paragraphs. Corners are mostly square with small radii on cards and panels; buttons are fully rounded pills.

## Top bar

A slim static bar on black. Left: a compact wordmark "NF®" in bold sans. Centre-left: a single link, "Playground", anchoring to the experiment list. A small monospace label "LYON" sits in the bar. Right: a white pill button "Book a call" with black text, linking to the contact address. On scroll the bar gathers itself into a floating pill with a soft shadow, its background and shadow easing over 300 ms; the call button's background shifts on hover over 200 ms. No other bar motion.

## Hero

A large still-image panel fills most of the first viewport: a labelled placeholder, "Placeholder: studio portrait still with fine grain overlay", in pale blue-grey with a subtle grain texture drawn over it. Across the panel, the giant wordmark in two parts on one line: "Play" in very large bold sans, immediately followed by "ground" in the serif face at a matching optical size, together spelling the page name. Beneath, a role line "Design Engineer" in bold sans and a small monospace jury label, "Northlight Design Awards — jury member". A short status line in monospace reads "Client portfolio under construction." The hero is a still composition: no loader, no intro sequence, no rotating words.

## Introduction

One short paragraph in large readable sans on black: "I design products and interfaces, shape brand identities, and judge other people's work for a living. Most of what I ship for clients is interface and product design, and it lives elsewhere. This page is the other drawer — visual experiments, half toys and half research. For the real projects, book a call." A second white pill button "Book a call" follows the paragraph.

## Awards strip

A single row of five award counts in monospace labels with bold numerals, separated by hairlines, wrapping to two rows on narrow screens: "3× Northlight Design Awards", "3× Frame & Form Awards", "3× Interface Craft Awards", "2× Motion Weekly — featured", "2× Grid Journal — featured". These are plain text facts; no logos, no links, no trophy imagery.

## Experiment list

Twelve numbered experiments in a single column, in this exact order, each a full-width card on a pale blue-grey panel: a monospace index number, a bold sans title, one short description line, two or three monospace tags, a static demo placeholder panel tinted with the card's accent colour, an inert circular replay control that fades in over the panel, and a status label with a small go-arrow chip reading either "Visit demo" or "Coming soon". The cards are grouped under two quiet year headers, "2025" for the first six and "2026" for the last six. The twelve, in order:

1. **Blockfield** (orange) — "Click to drop blocks, click again to light them." Tags: voxels, lighting, canvas. Placeholder: "Placeholder: voxel block demo". Status: Visit demo.
2. **Noir Atelier** (pink) — "A fashion-house site, cut like a garment." Tags: fashion, editorial, layout. Placeholder: "Placeholder: fashion-house homepage demo". Status: Visit demo.
3. **Voice Note** (blue) — "Press and hold, then say something." Tags: audio, input, gesture. Placeholder: "Placeholder: press-and-hold voice demo". Status: Coming soon.
4. **Syncline** (green) — "Sync the hub and pull the data in." Tags: data, dashboard, sync. Placeholder: "Placeholder: data-sync dashboard demo". Status: Visit demo.
5. **Halftone Hero** (yellow) — "A comic-print shader over a portrait." Tags: shader, print, portrait. Placeholder: "Placeholder: halftone shader demo". Status: Visit demo.
6. **Brand Sprout** (green) — "Give it a brand name and watch a printed network grow." Tags: generative, branding, network. Placeholder: "Placeholder: generative brand-network demo". Status: Visit demo.
7. **Flow Steps** (blue) — "Pause any step of the flow with a click." Tags: workflow, diagram, state. Placeholder: "Placeholder: workflow diagram demo". Status: Coming soon.
8. **Leap Lynx** (orange) — "A footwear store built around one jump." Tags: commerce, product, motion. Placeholder: "Placeholder: footwear store demo". Status: Visit demo.
9. **Publish Day** (pink) — "Ship a lookbook, and retry the upload when it fails." Tags: publishing, upload, retry. Placeholder: "Placeholder: lookbook upload demo". Status: Visit demo.
10. **Tile Race** (yellow) — "One lookbook tile pattern, raced at three speeds." Tags: pattern, speed, benchmarking. Placeholder: "Placeholder: tile-pattern race demo". Status: Coming soon.
11. **Vault Code** (blue) — "A read-only code screen; a six-digit code is shown." Tags: code, security, read-only. Placeholder: "Placeholder: read-only code screen". Status: Visit demo.
12. **Archive Atlas** (green) — "An imagined museum of coastal tailoring, 1958 to today." Tags: museum, fashion, story. Placeholder: "Placeholder: museum project cover". Status: Visit demo, anchoring down to the featured-project section below.

No card is a working demo: the replay controls, status labels, and any shown fields are inert text and shapes. Do not add per-card external links. Card micro-motion is real, though: the how-to description line fades over 150 ms, the replay control fades over 200 ms, the demo panel scales very slightly over 400 ms on hover, a demo canvas settles from 0.9 scale and transparent to full over 300 ms transform and 200 ms opacity, and the go-arrow chip rises 4 px while fading in over 180 ms — see the motion table.

## Featured project — Archive Atlas

The twelfth experiment is told in full as the page's closing act, on the muted grey-green and warm cream tones. A project bar opens it: the wordmark "Archive Atlas" on the left; navigation links "Outfits", "Maker", "Rail", "Credits" anchoring to the subsections below; and a return link "Back to 1958" anchoring to the project hero.

The project hero carries a monospace label "Landing in Port Sable", the counted heading "ATLAS, a museum of coastal tailoring" in very large bold sans with "tailoring" in serif italic, and an opening line: "Independence morning, spring 1958 — the harbour was free, and that evening the whole town dressed for a celebration. This museum begins at that moment." A pill button "Play with sound" sits in the hero; it is inert text with small equalizer bars drawn beside it that do not animate and produce no audio. An intro line follows: "Port Sable has dressed boldly since 1958. Step back to that year and walk forward, one outfit at a time."

## Five outfits

The counted heading "FIVE OUTFITS. SIXTY YEARS. ONE COAST." introduces five outfit rows. Each row: a large year numeral, a name, a two-sentence story, a small monospace detail label, a place line, and a labelled placeholder panel for the outfit photograph. In order:

- **1958 — Wrap and blouse.** Detail: zip. Place: Harbour Steps. "The coast's first fashion designer came home from abroad in 1958 and gave the traditional wrapper a zip. Suddenly the celebration outfit could be worn all day, and danced in all night." Placeholder: "Placeholder: 1958 wrap and blouse photograph".
- **1977 — Wax print.** Detail: beads. Place: Market Square. "A bandleader laughed off the necktie — no jackets sweating under the harbour sun — and chose bold patterns, beads, and an open shirt. The whole dance floor copied him within a month." Placeholder: "Placeholder: 1977 wax-print outfit photograph".
- **2012 — Second-hand cool.** Detail: shades. Place: Cloth Market. "Young Port Sable tore up every dress code: second-hand leather, little tinted glasses, coloured hair, rules left at the door. The market stalls became the runway." Placeholder: "Placeholder: 2012 street-style photograph".
- **2017 — The shirt.** Detail: sleeve. Place: on the ferry. "The 2017 national-team shirt vanished from the web store within minutes. Its feather print honours the harbour gulls, and a museum abroad keeps one under glass." Placeholder: "Placeholder: 2017 team shirt photograph".
- **2021 — Handwoven cloth.** Detail: lapel. Place: Weavers' Row. "Handwoven celebration cloth closed the season abroad: a Port Sable-born designer carried it to the 2021 shows, and the final model walked out wearing home." Placeholder: "Placeholder: 2021 handwoven outfit photograph".

## The maker

The counted heading "WORN IN PORT SABLE." with one line: "Every outfit here starts at a sewing machine. Buy cloth at the market, hand it to a maker, and hope it is finished before the celebration." Three numbered steps in a row: "01 Cloth — measured out by the yard at the Cloth Market." "02 Maker — measured, cut, and stitched, always a little late." "03 Celebration — the whole family dressed in matching cloth."

## The rail

A wide static panel labelled "Placeholder: three-dimensional garment rail" showing the five outfits and three garments as simple hanging shapes in the section's tones. Beneath it, the label "Drag to turn" and a hint line "or use the arrow keys". The panel is a still graphic: dragging and arrow keys do nothing, and no 3D scene is built.

## Closing and credits

The counted heading "Now the seams make sense." with one line: "The next zip you spot on a wrapper has a story now." The five outfit placeholders repeat in one row, followed by the year list "1958 · 1977 · 2012 · 2017 · 2021". Credits in small monospace text: "Archive Atlas is an imagined museum of coastal tailoring, 1958 to today, built for a design challenge. The outfits, people, and photographs are fictional; the garments and soundtrack are described, not real. Type, image, and code by the author." A project footer holds the "Back to 1958" return link and an inert "Sound off" toggle label.

## Page closing and footer

After the featured project, back on black: one short closing line in large sans, "That is the drawer. The shipped work is one call away.", and a plain footer reading "Lyon, 2026" with the contact address hello@nadim-faris.example. Nothing else: no newsletter form, no social icon row, no sitemap.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Scroll | Top bar | Bar gathers into a floating pill; background colour and box shadow ease | 300 ms | ease |
| Hover | Top-bar "Book a call" pill | Background colour shift | 200 ms | ease |
| Hover | Introduction "Book a call" pill | Background colour shift | 200 ms | ease |
| Hover / reveal | Experiment card how-to line | Opacity fade | 150 ms | ease |
| Hover / reveal | Experiment card replay control | Opacity fade in | 200 ms desktop; 110 ms recorded once on mobile | ease |
| Hover | Experiment card demo panel | Very slight scale-up of the panel media | 400 ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Card entry | Experiment demo canvas panel | Fades in while scaling from 0.9 to 1 | 200 ms opacity; 300 ms transform | cubic-bezier(0.23, 1, 0.32, 1) opacity; cubic-bezier(0.24, 1.34, 0.38, 1) transform |
| Hover | Card go-arrow chip | Fades in while rising 4 px | 180 ms opacity and transform | ease opacity; cubic-bezier(0.23, 1, 0.32, 1) transform |
| Hover / press | Small controls inside demo panels | Colour and background shifts on the inert controls | 150–200 ms | ease or cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Load | Hero wordmark | No entrance or word-swap motion recorded; render settled | not recorded | not recorded |
| Load / scroll | Experiment cards as a whole | No card-entry keyframe recorded; only the panel and label transitions above | not recorded | not recorded |
| Sound toggle | Featured-project equalizer bars | No bar animation recorded; bars are drawn still | not recorded | not recorded |
| Drag / arrow keys | Featured-project rail | No rail motion recorded; the panel is static | not recorded | not recorded |
| Any | Page-wide looping or ambient animation | None recorded | not recorded | not recorded |

All recorded motion is short interface transitions — nothing on the page loops, parallaxes, or runs longer than 400 ms. Reduced-motion preferences remove the pill gathering, fades, and scales, showing every element settled.

## Responsive

Rendered and measured at 1440 by 900 desktop and 390 by 844 mobile; the page runs about 5,000 px tall at both sizes, so the single column simply lengthens rather than reflowing into a different layout. At mobile size the top bar still gathers into its pill on scroll (300 ms), demo canvas panels still fade and settle from 0.9 scale (200 ms opacity, 300 ms transform), and the replay control is present with a 110 ms fade recorded once. The hover-only card transitions — how-to fade, panel scale, go-arrow rise — were recorded on desktop only, so on touch devices treat them as tap or focus states or omit them; do not claim they were verified on mobile. Keep the hero wordmark on one line by fluid type scaling, award counts wrapping to two rows, experiment cards full-width in one column, the five outfit rows stacked with placeholder above text, maker steps stacked, and the rail panel full-width. Exact mobile spacing and type sizes beyond this were not verified; do not claim pixel-level mobile fidelity, and never allow horizontal scrolling at 390 px.

## What does not exist

- No working experiment demos: all twelve cards are static placeholder panels with inert play controls and status labels; no canvas, shader, voice input, upload, or code screen actually runs.
- No working form fields anywhere — no brand-name input, no code entry, no contact form, no newsletter signup.
- No sound: the "Play with sound" button and "Sound off" toggle are inert labels; there is no audio file and no equalizer animation.
- No real 3D rail: the rail is a still labelled panel; drag and arrow keys do nothing.
- No separate client-work portfolio, case-study pages, about page, or journal; everything is this one page plus its anchors.
- No real photography, logos, award badges, or external media of any kind; placeholders only.
- No cookie banner or consent notice, no loader or intro sequence, and no rotating hero words.
- No invented timing for anything marked not recorded in the motion table.

## Build

One self-contained page, semantic landmarks, sections in the order given. Custom properties for the two measured colours, colour words implemented as the builder's nearest flat tints for panels and accents, fluid clamp display type so the hero wordmark scales without overflow, and a single-column card list throughout. Placeholder panels are labelled blocks with text alternatives. Visible focus states on every link and button. Reduced-motion preferences show the settled page with no looping motion.

## Verify

Hero wordmark reading "Play" in bold sans plus "ground" in serif over a grain placeholder panel; role line and jury label present; introduction paragraph and both "Book a call" pills; five award counts in one strip; twelve experiment cards in the exact order given, grouped 2025 then 2026, each with index, title, description, tags, accent placeholder, inert replay control, and status label; featured project with its bar, counted headings, five outfits with years 1958, 1977, 2012, 2017, 2021, maker steps, static rail with "Drag to turn", closing heading, year list, and credits; closing line and "Lyon, 2026" footer; only the two permitted hex values in the whole build; no external media, no real names, .example contact only; motion exactly as the table states, nothing invented; narrow layout without horizontal scrolling.
