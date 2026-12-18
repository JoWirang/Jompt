# Sightline Digital — Single-Screen Video Series Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds minimal, canvas-led storytelling sites exactly as observed, without redesigning or adding anything.

## Goal
Build a 1:1 replica of Sightline Digital (sightlinedigital.example), a fictional interview series studio. One `index.html` with two views: the home page (one full-screen black canvas with a fixed header, a faint word-portrait, a centre "INFINITE" label and a bottom episode nav) and a plain white 404 view used for `#/pricing`, `#/about`, `#/blog`, `#/contact` and `#/careers`. English copy verbatim.

## Rules
- Copy text verbatim. Add nothing: no hero copy, prices, statistics, testimonials, footer, forms, loader, cookie dialog or pop-up.
- The home page has no H1. Each 404 view has exactly one H1.
- The words that make up the portrait were not legible; do not transcribe them. Draw the portrait as faint, unreadable word marks.
- Episode names, the canvas description, the "Sound on" label text and the SIGNUP mailing list text were page-text-only; do not build them.
- No episode is marked as selected on load (the selected one was not verified).
- Use generic font stacks only (a monospace stack for labels, a narrow sans-serif stack for the name). No `<video>`, `<audio>` or `<img>` tags and no external requests.
- Respect `prefers-reduced-motion`: show the end state without fades.
- Hex values are visual estimates.

---

# Replica Specification

## §1 Identity
- Name: "Sightline Digital". URL: sightlinedigital.example (no redirect observed).
- Home tab title: "Sightline Digital". Language: English.
- Site type: single-screen home page (full-screen black canvas, video interview episodes) + five 404 sub-pages from the host platform's default template.
- H1 counts: home 0; /pricing, /about, /blog, /contact, /careers 1 each.

## §2 Site Map
- `/` — the full-screen black canvas: header + word-portrait + "INFINITE" label + bottom episode nav.
- `/pricing`, `/about`, `/blog`, `/contact`, `/careers` — identical white 404 pages (see §7).

## §3 Global Design
- Home: solid black (#000000) canvas across the whole viewport; white text; dim grey (#272727 / #252525) for secondary labels; near-white #fcfcfc for the label box.
- 404 pages: white background, black and grey text.
- No border radius anywhere. Mobile breakpoint at max-width 759px.

## §4 Header (fixed, top, z-index above the canvas)
- Top left: "SIGHTLINE DIGITAL" (white, capitals) and below it "SEASON 3" (dim grey).
- Top right: "CLIPSTREAM · PHOTOGRAM · @sightlinedigital" followed by a small speaker icon (button, aria-label "Sound on", aria-pressed true). Link destinations were not verified.
- No other navigation.

## §5 Canvas (the only screen)
- `<canvas id="stage">` fixed, inset 0, black.
- Centre: a faint head-and-shoulders portrait made of tiny words that cannot be read.
- Centre label: "INFINITE" in black text on a small white rectangle.
- After about 5 seconds the portrait fades until it is no longer legible; "INFINITE" stays legible.
- Scrolling changes the address fragment to `#E06`; no new section appears.

## §6 Episode Nav (fixed, bottom)
- Labels in this order: "E01", "E02", "E03", "E04 LIVE", "E04", "E05", "E06", "SIGNUP".
- Each label is a small box with a 1px inset outline (box-shadow inset 1px); the selected style is white background with black text. No label is selected on load.
- Clicks were not verified; keep them inert apart from the selected style.

## §7 404 Sub-pages
- Tab title "404: NOT_FOUND".
- H1 "This page doesn’t exist".
- Copy "It may have been moved, removed, or never existed."
- Code line "404 NOT_FOUND".
- Bottom line "VIEW DOCUMENTATION / COPY DEBUG PROMPT" (host-platform chrome, built as shown).
- The request ID was a session artefact; do not build it.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Faint word-portrait | Load | Portrait of unreadable words on the canvas | drawn by JS; no CSS duration | Verified |
| 2 | Portrait fades, "INFINITE" stays | Load + 5 s | Portrait no longer legible, label still legible | placeholder 1.2s ease | Verified |
| 3 | Scroll sets fragment `#E06` | Scroll | Address changes to `#E06`, no new section | JS, no duration | Verified |
| 4 | "INFINITE" legible again after reload | Load | Same as 1–2 after reload | as above | Verified |
| 5 | Sound toggle | Click | Not verified | no transition | Not verified |
| 6 | Reveal panel on canvas click / Enter | Click | Not verified | translateX(100%) → 0, 375ms cubic-bezier(0.33,1,0.68,1) | Not verified |
| 7 | Header links | Click | Destinations not verified | — | Not verified |
| 8 | Episode nav / SIGNUP | Click | Behaviour not verified | no transition | Not verified |
| 9 | Loader | Load | None | — | Does not exist |
| 10 | Cookie dialog / pop-up | Load | None | — | Does not exist |
| 11 | Hero copy / other sections | Load | None | — | Verified absent |
| 12 | Prices | Load | None | — | Verified absent |

Other measured values: season overlay opacity 300ms; call-to-action opacity 200ms; sponsor clip-path 125ms linear; title/meta colour 120ms.

## Responsive
- Below 760px the header items stack tighter and the episode nav wraps onto two rows; the canvas stays full-screen. Only desktop was observed in detail.

## What Does Not Exist
- No H1, hero copy, prices, statistics, testimonials, footer, form, loader, cookie dialog, announcement bar or pop-up on the home page.
- No footer on the 404 pages.

## Build
- One self-contained `index.html` with inline CSS and JS, hash routing for the five 404 views, the portrait drawn on a `<canvas>` with random short word marks, generic font stacks, no external requests.

## Verify
- Home shows only the black canvas, header, "INFINITE" label and the eight nav labels in order.
- The portrait fades after about 5 seconds; "INFINITE" stays.
- Scrolling sets `#E06`.
- `#/pricing` etc. show the 404 copy verbatim with one H1.
- `prefers-reduced-motion` shows the end state without fades.
