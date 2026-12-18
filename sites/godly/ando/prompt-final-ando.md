# Draftline House — Studio Holding Page (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding a minimal one-screen studio holding page with total fidelity and no invented content.

## Goal
Build a 1:1 replica of https://draftlinehouse.example: a single centred block on a plain pale grey page, plus the five sub-routes that only return a not-found message. One self-contained `index.html`.

## Rules
- Copy verbatim; capitals as written.
- Colours in words: plain pale grey background, dark text, a small blue line-drawn logo mark.
- Generic sans-serif only; no external fonts, images, `<video>`/`<audio>` or requests. The logo is drawn as inline SVG.
- No header, nav, buttons, footer, loader, cookie banner or pop-up. No motion at all; respect `prefers-reduced-motion` trivially.

---

# Replica Specification

## §1 Identity
Draftline House (Draftline House Studio). Tab title "Draftline House studio". English. Observed 27 Nov 2026 on desktop.

## §2 Homepage
One centred block, page does not scroll:
- Small blue line logo mark: a hat / flying-saucer shape with a brim and two small stars beneath.
- H1 "Draftline House STUDIO".
- Copy "EVERYTHING IS HIDDEN RIGHT NOW. FOR A GOOD REASON."
Nothing else: no buttons, prices, stats or links.

## §3 Sub-routes
/pricing, /about, /blog, /contact and /careers each show a plain white page with only the text {"error":"Not found"} at the top left. No H1, header or footer. The "Pretty-print" checkbox seen above it is browser chrome and is not built.

## §8A Motion Table
| # | Element | Trigger | Behaviour | Duration | Status |
|---|---|---|---|---|---|
| 1 | Page | Scroll | Does not move | 0 transitions in CSS | Verified |
| 2 | Page | Reload | Same content and layout | none | Verified |
| 3 | Logo, H1, copy | Load | No fade or motion | none | Verified |
| 4 | Sub-routes | Load | Plain not-found text | not timed | Verified |
| 5 | HTTP status code | Load | Not shown | — | Not verified |
| 6 | Logo asset type | Load | Inline SVG in raw HTML | — | Not verified visually |
| 7 | Below the fold of sub-routes | Load | Only top viewed | — | Not verified |
| 8 | Reason content is hidden | Load | Not stated | — | Not verified |
| 9 | Links / buttons | Click | None exist | — | Not verified |
| 10 | Loader | Load | None | — | Does not exist |
| 11 | Cookie dialog | Load | None | — | Does not exist |
| 12 | Header / nav / footer | Load | None | — | Does not exist |

## Responsive
Only desktop observed; keep the block centred at any width.

## What Does Not Exist
Header, navigation, footer, buttons, links, prices, loader, cookie dialog, pop-ups, H1 on sub-routes.

## Build
Inline CSS and a tiny hash router: #/ shows the block; #/pricing, #/about, #/blog, #/contact and #/careers show the not-found text on white.

## Verify
Exact copy, centred block, no scroll, no motion, no external requests.
