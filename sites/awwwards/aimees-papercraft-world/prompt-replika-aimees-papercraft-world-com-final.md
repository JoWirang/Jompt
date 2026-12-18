# Cinder Press — Papercraft Diorama Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful 3D storybook pages: torn-paper layouts, rounded handwritten type and a draggable CSS 3D room.

## Goal
Build a 1:1 replica of "Mira Tan's Cinder Press World", a fictional creator's seasonal diorama. One `index.html`, one URL, two states: intro and room.

## Rules
- Copy text exactly, including the curly apostrophe and the two exclamation marks in "See full list of credits here!!".
- Scrolling on the intro only reveals "Enter!"; it does not navigate.
- "Info" turns into "Close" with a dotted white border; no credits panel appears and the credit text is not built.
- Wall illustrations and the peeking character are labelled image placeholders, not drawings.
- No loader. Describe colours in words; generic handwritten stack; no external requests.

---

# Replica Specification

## §1 Intro
Four torn-paper quadrants (muted terracotta top-left and bottom-right, sage top-right, dusty blue bottom-left) crossed by a torn white strip. Centre: "Mira Tan’s Cinder Press World" in white rounded handwriting, then "~ Swipe/Scroll to navigate ~". Bottom-centre: "See full list of credits here!!". A small girl's head peeks in from the right edge. After the first scroll a button "Enter!" appears.

## §2 Room
"Enter!" zooms the camera into a diorama room with four season walls, seen from outside so the near walls stay open:
- Red autumn wall (full moon, lanterns, rabbit, pumpkins, bear, cart of mooncakes) with "Feel free to reach out anytime! 拜拜 ~".
- Blue winter wall (cabin, deer, snowman, pines, snow, ice, record player).
- Green spring and summer wall (floor piano keys, green pond).
- Plain cream fourth wall (not described).
A blue sign "Cinder Press". Dragging turns the room.

## §3 Controls
Bottom-centre zoom slider "− ─── +". Top-right "Info" / "Close".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Head peeks from the edge | load | verified |
| 2 | "Enter!" appears | first scroll | verified |
| 3 | Camera zoom into the room | click | verified |
| 4 | Room turns | drag | verified |
| 5 | Zoom slider | drag | verified |
| 6 | Hover effects, credits panel | — | unverified (not built) |

With `prefers-reduced-motion`: no peeking or camera zoom.

## Responsive
Only desktop was observed. On small screens scale the room to the width and allow touch dragging.

## What Does Not Exist
Loader, second page, visible credits panel, login.

## Build
One `index.html`, CSS 3D transforms with `backface-visibility`, pointer drag.

## Verify
- "Enter!" appears only after a scroll; the room turns through all four walls.
- No external requests.
