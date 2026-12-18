# Arjun Mehta East — Art Director Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds experimental, single-viewport portfolio sites: tiny monospace type, a fullscreen moving background and hard-edged white panels.

## Goal
Build a 1:1 replica of the portfolio of Arjun Mehta East, a fictional art director and designer. One `index.html` with the home view plus hash views `#/work` and `#/contact`. English copy verbatim.

## Rules
- Copy text and casing exactly. The statement is "clarity beats volume. MAKE MEANING, NOT NOISE." — lowercase first half, capitals second half.
- Keep years "2026", "2025", "2024" and "7 ONGOING PROJECTS" as written.
- The home view is one fixed viewport: no page scroll, no footer.
- All 8 work rows are visible at once. Hover swaps the fullscreen background (not a tooltip or modal). Click-and-HOLD switches the view mode (not a single click).
- Do not add sections, popups, cookie banner, newsletter, loader, marquee or large display headline.
- Show every photo and video as a labelled placeholder box; do not draw the artwork. No external requests.
- Colours are visual estimates. Do not name or load fonts; use a generic monospace stack.

---

# Replica Specification

## §1 Identity
Arjun Mehta East — https://arjunmehtaeast.example — portfolio (art director and designer). Awwwards Site of the Day 22 Nov 2026, 7.27/10; Developer Award 7.31/10. Tags: Portfolio, Experimental, Photography, Animation, Microinteractions, Transition, Menu & Navigation, WebGL, Colors.

## §2 Palette and type
Off-white #F1F1F1 (published). Dark moody background, near-black to teal-grey #0F2024–#16292E. Nav card white with near-black text #111111; text over the background is white. No other accent. One type style: small uppercase monospace, regular weight. Corner radius 0, no shadows.

## §3 Layout
Full-bleed background. White card top-left; small statement top-centre; location and live clock top-right; "SELECTED WORK" index in the centre; bottom-left effects hint and socials; bottom-right hold control.

## §4 Background
A fullscreen "video" of a studio that keeps playing: the scene visibly changes about every 3 seconds. First frame: a moody portrait of a designer in a denim jacket and beanie under a lamp. Another scene: a film set with crew silhouettes and a camera dolly. Add a thin dark scrim so text contrast stays stable.

## §5 Nav card (top-left)
In order: "Arjun Mehta East" / "ART DIRECTOR & DESIGNER" / "WORK" / "ALTER-EGO" / "JOURNAL" / "INFORMATION" / "ARCHIVE" / "CONTACT" / "EXPAND" / "7 ONGOING PROJECTS" / "COMMISSIONS" / "hello@arjunmehtaeast.example". No image logo.

## §6 Statement, location, clock
- Top-centre: "clarity beats volume. MAKE MEANING, NOT NOISE." It scrambles on load and always resolves to this readable text. (A later observation recorded a scramble ending "FEELING OVER NOISE."; that conflict is noted, not built.)
- Top-right: "Northmere, Valmarin & Port Ellery" and a live clock ticking every second (Central European time, shown without a zone label).

## §7 Selected Work (centre)
Label "SELECTED WORK". Each row: name, category, year.
1. "MULLION AI" — "SOFTWARE" — "2026"
2. "TALLYARD" — "BUSINESS" — "2026"
3. "A BRIGHTER JUNO" — "HEALTHCARE" — "2026"
4. "CADENCE BREATHWORK" — "WELLNESS" — "2026"
5. "PLOOM PUTTY" — "MUSIC" — "2025"
6. "BASALT STUDIO" — "TATTOO" — "2024"
7. "HUNGRY LYNX" — "FOOD & DRINK" — "2025"
8. "ORO INSTRUMENTS" — "MUSIC INSTRUMENTS" — "2025"

## §8 Bottom bar
Left: "PRESS ESC FOR EFFECTS" and text socials "Instagram", "Behance", "X", "LinkedIn" (no recorded links). Right: a three-dot button with "CLICK AND HOLD TO SWITCH VIEW MODE".

## §9 Expanded grid view
"EXPAND" switches to a three-column grid headed "WORK" / "LATEST ARTICLES" / "LATEST ON BEHANCE"; the button then reads "MINIMIZE" and returns to the hero list. In the grid, scrolling moves the left and right columns while the middle one stays roughly still. Article titles were not recorded: use unlabelled placeholder tiles.

## §10 Work and Contact views
Contents were not recorded. Keep the same chrome and show only "[Content not recorded in observation]". Services, Pricing and Q&A pages were also not recorded.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Hovered work row inverts to a white bar and the background changes to that project | hover | verified |
| 2 | Holding the dots swaps the list for a horizontal strip of project images ("CALM STARTS WITH ONE BREATH" on one); the strip stays after release | click-and-hold | verified |
| 3 | Escape: animated TV static covers the page, background becomes a laptop render with a blue Mullion AI screen; second Escape removes the static | keyboard | verified |
| 4 | EXPAND / MINIMIZE grid view | click | verified |
| 5 | Live clock | time | verified |
| 6 | Background video keeps playing | auto | verified |
| 7 | Statement scramble then settle | load | verified |
| 8 | Hero stays pinned in list mode | scroll | verified |
| 9 | Outer grid columns move, middle stays | scroll in grid | verified |
| 10 | White navigation panel opening | not isolated | unverified (not built) |
| 11 | Scroll reveals, marquees, counters | — | not observed (not built) |

With `prefers-reduced-motion`, show the settled statement, stop background cycling and static animation.

## Responsive
Only desktop was observed. Under 760px let the view scroll vertically: card, statement, clock, index and bottom bar stacked, with no horizontal overflow.

## What Does Not Exist
Footer, forms, CTA buttons besides the hold control, popups, cookie banner, login, cart, pricing on the home view, pagination, filters, search, audio, maps, language or theme toggle, chat widget, back-to-top, preloader.

## Build
One `index.html` with inline CSS and JS, hash views, labelled placeholders, keyboard Escape handling and pointer press-and-hold (also by holding Space or Enter on the button).

## Verify
- All 8 rows show with exact names, categories and years; hover inverts the row and changes the background.
- Holding switches to the strip; Escape toggles static; EXPAND and MINIMIZE swap views.
- No `<video>`, no external requests, no horizontal overflow on a narrow screen.
