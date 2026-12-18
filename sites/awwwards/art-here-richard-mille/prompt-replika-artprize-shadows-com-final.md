# Clearway — Art Prize Exhibition Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds still, ceremonial exhibition pages: one fixed screen, very large type and a single pill button.

## Goal
Build a 1:1 replica of the fictional "Art Clearway 25" prize site presented by Galerie Solen. One `index.html` with two views on the same URL. English copy verbatim.

## Rules
- One fixed fullscreen view; scrolling never moves either view.
- Keep "Scroll to know more" even though nothing scrolls.
- No audio, cookie banner, popup or hover effect.
- The latticed dome is a labelled image placeholder. Words for colours, generic sans; no external requests.

---

# Replica Specification

## §1 Home
Pale cream ground. Top-left "Clearway" and "GALERIE SOLEN" with a small emblem. A large round latticed dome in cream and grey in the centre. Across it, very large dark blue "20" "Art Clearway" "25" (the numbers smaller than the words). White pill "Start exploring" with a small diamond at each end, then "Best enjoyed with sound on".

## §2 Second view (same URL)
"The Clearway Art Prize" / "Art Clearway 25 presented by Galerie Solen in partnership with Clearway, celebrates the vibrant dialogue across the GCC, MENA region, and for the first time Japan. The exhibition invites six visionary artists to explore shadow as both presence and metaphor." / "About the Theme" / "The theme Shadows, curated by Lena Moreau, reflects on the beauty of darkness as a space for contemplation and renewal. Across cultures, shadows reveal the invisible. Within this exhibition, shadow becomes material, metaphor, and memory, a reminder that through shade, we find form, through darkness, we invite discovery, and through the fleeting, we encounter what is timeless." / "Scroll to know more". The mark top-left returns home.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Title letters appear one by one (1.2 s is a stand-in) | load | verified |
| 2 | Black fade into the dome | load | unverified (not built) |
| 3 | Light drifting over the dome | time | unverified (not built) |
| 4 | Scroll and hovers | — | no change observed |

With `prefers-reduced-motion`: the title is complete at once.

## Responsive
Only desktop was checked. On narrow screens shrink the title to fit and let the second view's text scroll.

## What Does Not Exist
Scrolling content, sound element, login, cookie banner.

## Build
One `index.html`, inline CSS and JS.

## Verify
- Button opens the second view without changing the page address.
- No external requests.
