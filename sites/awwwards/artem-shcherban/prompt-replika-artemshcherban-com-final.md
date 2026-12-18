# Loom Works — Line-Drawing Portfolio Intro (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds very quiet intro screens where one drawn SVG line carries the whole idea.

## Goal
Build a 1:1 replica of the intro of Loom Works, a fictional personal portfolio. One `index.html`.

## Rules
- Plain white screen, one thin black line, four small black words. Nothing else.
- No header, menu, portfolio grid, footer, second page, sound or cookie notice.
- Scrolling does nothing; hovering the words changes nothing.
- Generic sans; no external requests.

---

# Replica Specification

## §1 Screen
Words: "ideas" lower left, "concept" upper right, "design" lower centre-right, "result" lower centre-left.

## §2 Line
A thin black line crosses the middle of the page: a large arc from "ideas" up to "concept", then a loop descending past "design" to "result". It is drawn as two paths that grow at the same time over 2 seconds with a smooth in-out ease (measured value). The first word rises in before the line, the last words as it finishes.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Line draws, 2 s, in-out ease | load | verified |
| 2 | Word hover | hover | no change observed |
| 3 | Notice at the bottom | load | static, not built |

With `prefers-reduced-motion`: show the finished line.

## Responsive
Only desktop was checked. Scale the whole drawing to the screen width.

## What Does Not Exist
Navigation, further content, audio, interactive notice.

## Build
One `index.html`, inline SVG with stroke dash animation.

## Verify
- The page cannot scroll; the line ends fully drawn.
- No external requests.
