# Atelier Nord Group — Product Designer Desktop-OS Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds single-screen, desktop-OS-style portfolio sites with a dock, a live clock and scroll-driven typographic effects.

## Goal
Build a 1:1 replica of the Atelier Nord Group site (fictional, https://ateliernordgroup.example; browser title "Atelier Nord Group — Digital Product Designer"): a digital product designer's portfolio presented as one desktop-OS screen. One `index.html`. It is a single-page app: /pricing, /about, /blog, /contact, /careers all show the same screen — build no extra pages and no 404.

## Rules
- Copy text verbatim. Do not add sections, project grids, footers or forms that are not visible.
- Colours (visual estimates): off-white #FAFAF8 page, black #000000 (loader, timeline text, edge tab), very pale grey-white #EDEDEA giant hero letters (deliberately low contrast). Dock icons: About red-orange #FF5A2A, Gallery purple #8B5CF6, Reel pink #EC4899, Experience blue #3B82F6, Awards orange-yellow #F59E0B, Book teal #14B8A6, Collaborations/Portfolio light blue #7DD3FC, Contact green #22C55E.
- Type in words: huge bold uppercase sans-serif hero, slightly blurred edges; small sans-serif header. Generic font stacks only.
- No `<video>`, no carousel, no external resources.

---

# Replica Specification

## §1 Identity
Atelier Nord Group — portfolio of a digital product designer, one desktop-OS-style screen (SPA). Desktop 1919×998.

## §2 Loader
Black loader: large outlined "Atelier Nord Group" / "PRODUCT DESIGNER", "88%" and "Loading project data…" with a thin progress bar. It holds at 88% for a moment, then disappears (duration not recorded; use about 1.6 s).

## §3 Header
Black-outlined square logo "A" top left. Top right: LinkedIn, Dribbble and Medium icons and a live date/time reading such as "Fri Nov 27" and "04:01AM". Top centre: a pill timeline — 1992 "My first computer", 1998 "Started to learn coding", 2007 "Got my first job as a designer", 2026 "Present day" (filled black dot, current), 2077. Left edge: a black vertical tab reading "W." with "Honors" written vertically below.

## §4 Hero
Four lines of huge bold uppercase sans-serif in very pale grey-white on white, filling the viewport: "Atelier Nord Group" / "Atelier Nord Group" / "PRODUCT" / "DESIGNER". No other headline, paragraph or CTA. Scrolling drives a slow zoom/blur: the letters grow and blur more, and small, very blurred colourful shapes (blue, yellow and orange lines) in the centre grow very slowly. Scrolling reveals no new sections.

## §5 Dock
Bottom centre: a rounded white desktop-style dock with eight glossy app icons — About (red-orange, "A"), Gallery (purple, image), Reel (pink, play), Experience (blue, document), Awards (orange-yellow, medal), Book (teal, book), Collaborations/Portfolio (light blue, folder), Contact (green, envelope). To its right a separate round white button "Ask Atelier Nord Group" (shown as "…" with a faint rainbow glow). After scrolling, dock labels hide and the button shows only as "…". Dock apps were not opened; icons are non-functional.

## §6 Hidden in markup (not visible)
The page data contains a footer ("A" logo, "↑ Desktop", repeated social links, date/time) and five project links — "Halo OS", "Drive OS", "Aubrey", "Metaform", "Synthwave" — but none was visible at any scroll position. Do not show them.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Loader | Holds at 88%, then disappears | Verified | not recorded |
| 2 | Load | Clock/date | Live update | Verified | every second |
| 3 | Scroll | Hero letters and blurred shapes | Slow zoom and blur | Verified | continuous |
| 4 | Click | Dock app | Window opens | Not verified | 250 ms ease-out |
| 5 | Click | Timeline years / project links | Not clicked | Not verified | — |
| 6 | Load | Video / carousel | Does not exist | Absent | — |

## Responsive
Desktop only observed; keep the single-screen layout and scale type with viewport width.

## What Does Not Exist
No separate pages, no 404, no visible project grid, footer or contact block, no video, no carousel.

## Build
One self-contained `index.html`, inline CSS/JS, CSS icons, live JS clock, `prefers-reduced-motion` support.

## Verify
Loader shows 88% then hides; clock ticks; scroll only zooms/blurs the hero; dock shows eight icons plus "Ask Atelier Nord Group".
