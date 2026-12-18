# Lina Bergstrom 43 — Password-Gated Personal Portfolio (1:1 Replica Prompt)

- **URL:** https://linabergstrom43.example
- **Site type:** personal portfolio; all content sits behind a password gate
- **Observed:** 26 Nov 2026 (live desktop browser) + terminal inspection 27 Nov 2026 (HTTP 401 — only the gate page is fetchable)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds sites 1:1 — copy, layout, type and motion — without adding, changing or "improving" anything.

## Goal
Rebuild the password gate (home, /about and /contact all show the same gate), its footer and the shared 404 page. Do not invent any portfolio content behind the gate.

## Rules
1. Copy text verbatim, including the curly apostrophes in "I’ll" and "can’t".
2. No navigation menu: the header is only the "Lina Bergstrom 43" link at top left.
3. No prices, video, cookie banner, popups, modals, carousels, marquees, counters or typing effects.
4. The password form never unlocks anything in the replica — show a clear "Password required" state on submit.
5. The word "CARE" flashing on a dark screen before the 404 is an unverified transition, not a named loader.
6. Use the measured durations in §8A; anything else stays "not recorded".

---

# Replica Specification

## §1 Identity
- Title: "Lina Bergstrom 43".
- Colours (visual estimate): white background #FFFFFF, main text #1A1A1A, secondary text #6E6E6E. Conflict: terminal tokens show text #dbd6d0 on dark #1e1f1f, cream #f5eee6 and panel #313231 — record both.
- Type: very large display sans for H1 (10.4vw desktop, 14.18vw mobile, line-height 1); plain sans body; Japanese sans for the footer name.
- Container max-width 1280px.

## §2 Header
Only the link "Lina Bergstrom 43" at top left.

## §3 Password gate (home, /about, /contact)
- H2 "Private work"
- H1 "Type the magic word"
- Sub-text: "Some projects here are unreleased or confidential. Contact me and I’ll send the password."
- Form: label "Password", input placeholder "Password required", button "ENTER".

## §4 Footer
"リナ・ベリストロム" · "M : hello@linabergstrom43.example" (with "Copy email address") · "IN" · "X" · "IG" · "©2006–2026" · "Back to top" (↑).

## §5 404 (/pricing, /blog, /careers)
H1 "404", H2 "Page can’t be found", button "GO HOME". Preceded once by a dark screen with the word "CARE" (loader words cycle CRAFT / SYSTEMS / TASTE / CARE via script).

## §8A Motion Table
| # | Motion | Trigger | Duration / Easing | Status |
|---|---|---|---|---|
| 1 | H1 line reveal on load | load | 1400ms cubic-bezier(.32,.94,.6,1) | verified |
| 2 | Block rise / fade on scroll (form, footer) | scroll | 1400ms ease (opacity + transform) | verified |
| 3 | Page transition out | navigation | 400ms cubic-bezier(.4,0,.68,.06) | measured |
| 4 | Link / button hover (colour, background, opacity) | hover | 250ms | measured, not tested |
| 5 | Spinner | — | 800ms linear infinite | measured |
| 6 | "CARE" word flash before 404 | first load | not recorded | unverified |

## Responsive
Only desktop observed. Breakpoints in CSS: 991 / 767 / 640 / 479px max-width; 1680 / 1920px min-width. The source has 13 prefers-reduced-motion rules — honour them.

## What Does Not Exist
No nav menu, portfolio, services, testimonials, pricing, video, cookie banner, popup, modal, carousel, marquee, counter or typing effect.

## Build
Self-contained index.html (gate + footer, with a hidden 404 view reachable by hash), inline CSS/JS, generic font stacks, no external requests.

## Verify
Compare the gate copy, H1 scale and footer line by line; confirm the form never reveals content.
