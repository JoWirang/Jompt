# Julian Weber Nine — 3D Disc Film Library (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds tactile catalogue experiences: physical objects on a quiet stage, editorial serif type and one hand-made mark.

## Goal
Build "Julian Weber Nine", a fictional experimental film library where each title is a disc. One `index.html` with these states: preloader, Films disc row, film detail, Television and a 404 randomiser.

## Rules
- This is a reconstruction from gallery descriptions, not from a live observation: mark every unknown with a visible bracketed label.
- No film titles, years, credits or critic quotes are known. Discs read "[Film title — not verified]" or "[Television title — not verified]".
- The only recorded sentence: "An experimental, non-commercial project reimagining Julian Weber Nine's filmography through a 3D disc-based experience built around discovering its standout titles."
- Do not present it as an official studio site. Add no accent colours, sections or invented menu items.
- Disc art and film stills are labelled image placeholders, not drawings. No audio. Generic serif and sans; no external requests.

---

# Replica Specification

## §1 Identity
Julian Weber Nine — https://julianwebernine.example. Site of the Day 26 Oct 2026, 7.65/10; Developer Award 7.41/10. By Rowan Kessel.

## §2 Stage
A clean off-white ground and dark ink only. Small quiet uppercase labels "FILMS" and "TELEVISION" and a "LIST VIEW" switch. Titles, credits and quotes in an editorial serif.

## §3 Preloader into hero
A short two-phase preloader: one disc spins, then the row slides in.

## §4 Films disc row
Large physical discs in a horizontal row, each carrying its art placeholder. Scroll, drag, swipe or arrow keys flip through them like records in a crate. The active disc is ringed by a hand-drawn ink circle that draws itself, with a "SELECTED" label and a focus ring.

## §5 Film detail
The chosen disc expands into a full-bleed still placeholder with a dark scrim; serif title, "[Credits — not verified]" and "[Critic pull quote — not verified]" settle in. "CLOSE" and Escape return.

## §6 Television
The same disc and detail pattern with television placeholders.

## §7 404
Same off-white and serif language: "404" and one action that opens a random title.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Preloader to hero | load | listed by the gallery |
| 2 | Disc row slides | scroll, drag, keys | second-hand |
| 3 | Ink circle draws itself | selection | second-hand |
| 4 | Disc expands to still | open | listed by the gallery |
| 5 | Randomiser | 404 | tagged by the gallery |

With `prefers-reduced-motion`: replace sliding and expansion with simple fades.

## Responsive
Not verified. On phones keep discs tappable, swipe horizontally and let the detail view scroll.

## What Does Not Exist
Any verified film list, accent colour, store, login, forms or cookie banner.

## Build
One `index.html`, CSS discs, SVG ink circle, hash states, keyboard support and a plain list view.

## Verify
- Arrow keys move, Enter opens, Escape closes.
- No invented titles; no external requests.
