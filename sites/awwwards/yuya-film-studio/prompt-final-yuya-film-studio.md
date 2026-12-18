# Framehouse — Film Studio Visitor Briefing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, cinematic single-viewport "briefing" screens with hairline grids, wide-tracked capitals and quiet ambient motion.

## Goal
Build a 1:1 replica of the Framehouse site (fictional, https://framehouse.example): a film production company whose home page is a one-viewport "visitor briefing" before entering an explorable 3D studio. One `index.html`, one view, no scrolling. English copy verbatim.

## Rules
- Copy text verbatim, including capitals and dashes: "VISITOR ACCESS / STUDIO TOUR", "PASS V-9768", "STATUS — STUDIO OPEN".
- Colour and type in words only: near-black page, warm off-white text, muted gold accent and warm glow on the right, small green status dot, grey hairlines. Headings and labels: wide-tracked uppercase sans-serif; intro paragraph: serif; small labels: monospace. Generic font stacks only.
- No `<video>`, no external resources, no cookie banner, no navigation menu, no forms.
- The 3D interior behind the ENTER button was never observed: do not invent rooms. ENTER only shows an honest note.
- Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Framehouse (mark "YFS"), a working film production company. Type: company profile presented as a single-viewport visitor briefing for an explorable 3D studio. Observed on desktop 1919×998. Paths /pricing, /about, /blog, /contact and /careers return a plain white platform error page ("This page doesn't exist", "404 NOT_FOUND"), not branded pages.

## §2 Header
Left: small boxed mark "YFS". Centre: "VISITOR ACCESS / STUDIO TOUR". Right: "PASS V-9768". No conventional menu.

## §3 Loader
Three stages over the briefing: "Unlocking the building…" (ENTER disabled) → "Pulling stills from the ÉCLAT edit…" → "Ready. The studio is open." (ENTER enabled). A thin loading bar fills between stages; the status dot pulses once ready.

## §4 Left column — briefing
Eyebrow "VISITOR BRIEFING". Large heading "Framehouse". "STATUS — STUDIO OPEN" with a green dot. "CURRENT PRODUCTION — ÉCLAT / V02 · in review". "BEFORE YOU ENTER" followed by a short serif paragraph: explore the studio, interact with the production process, and follow a film from development to final screening. Button "ENTER Framehouse →". Toggle "AUDIO — OFF". "HEADPHONES RECOMMENDED".

## §5 Centre column — CONTROLS
"MOVE" — W/A/S/D to walk, SHIFT to move faster. "EXPLORE" — mouse to look, E to interact "when the centre dot turns gold", V for "VIEWFINDER — frame the studio like a director", M for "STUDIO MAP". "OBJECTS" — "PICK UP / MOVE — E or hold click · scroll to turn".

## §6 Right column — THE STUDIO [M]
Vertical tour list: "RECEPTION — TOUR START", "01 DIRECTOR ROOM", "02 3D / PREVIS LAB", "03 STAGE 01", "04 VIDEO OS", "05 POST 01", "06 SCREENING 01", "07 SCREENING 02". Note: "The building is laid out as the production pipeline. Follow the gold line."

## §7 Footer row
"A working film production company, built from Framehouse's real projects", with "Esc — pause" on the right.

## §8 Background
Faint diagonal lines like rain or light streaks, plus a warm amber glow on the right.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Three-stage loader | Load | Text changes through three stages, ENTER enabled at the end | dot pulse 2.8s ease-in-out infinite; bar width 0.4s ease | Verified |
| 2 | Briefing panel in | Load | Panel rises and fades in | 1.4s cubic-bezier(.2,.7,.2,1) | Verified |
| 3 | Diagonal streaks + amber glow | Load | Slow drift | not timed | Verified |
| 4 | Scroll effects | Scroll | None | — | Does not exist |
| 5 | AUDIO toggle | Click | Not used during observation | — | Not verified |
| 6 | 3D interior | Click ENTER | Not entered | — | Not verified |
| 7 | Hover | Hover | Background/colour/opacity fades | .2s–.3s | Not verified |

## Responsive
Desktop grid 5fr 4fr 3fr; two columns at ≤900px; one column at ≤720px with the heading at 30px. Only desktop was observed.

## What Does Not Exist
No navigation menu, no conventional footer, no prices, no cookie dialog, no video, no branded inner pages, no visible award badge.

## Build
One self-contained `index.html` with inline CSS and JS, generic font stacks, CSS-drawn background, no external requests.

## Verify
One viewport with no scroll on desktop; loader goes through all three stages; ENTER becomes enabled; all copy matches §2–§7 verbatim; reduced motion stops the drift and pulse.
