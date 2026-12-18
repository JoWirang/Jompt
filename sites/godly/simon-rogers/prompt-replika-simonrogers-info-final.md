# Camille Laurent Digital — Designer Portfolio, Single Viewport (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds experimental one-screen portfolios driven by a single continuous typographic motion.

## Goal
Build a 1:1 replica of Camille Laurent Digital (https://camillelaurentdigital.example), the portfolio of a fictional London designer and developer. One `index.html`: a fixed, non-scrolling viewport in which one block of bright blue italic serif text loops around a vertical cylinder in perspective. English copy verbatim.

## Rules
- Copy text verbatim, including "recognised" (British spelling), the ellipsis and the symbols "†", "@", "¶".
- White background, bright blue italic serif for all text (larger for the main paragraph and studio names, smaller for dates). Generic serif stack only (measured faces "Ionic Serif X" and "Waxline" are reference only).
- No header, menu, footer, images, scrollbar or cookie banner. The page cannot scroll.
- The only motion is the continuous cylinder loop: 39s linear infinite. Hover produces no visible change.
- The linked studio site (second page) is external and is not built.

---

# Replica Specification

## §1 Identity
Name "Camille Laurent Digital", portfolio, single fixed viewport, English, no login or age gate.

## §2 Text block (repeated identically three times so the loop is seamless)
"Camille Laurent Digital is a designer & developer who lives and works in London. Engaged in the fields of editorial, publishing, fashion, music and art, his work has been recognised by publications and institutions internationally…" — "†" — "Fenwick Mallory studio" — "May 2019 – May 2022" — "Margin Type Foundry" — "July 2017 – April 2019" — "AYE Studio" — "July 2015 – December 2015" — "@" — "hello@camillelaurentdigital.example" — "¶" — "D&BD —" — "April 2016 –".
Each studio name is a link; the email is a mailto link. Lines are tilted and shrink toward the top and bottom edges; text is clipped at the top and bottom of the viewport as it moves.

## §3 Second page (documented only)
The "Fenwick Mallory studio" link leads to an external studio site (header "Fenwick Mallory studio", nav "Information" and "Work", a row of book covers, gallery and billboard images). Not part of this build.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Whole text block revolves around a vertical cylinder in perspective; the next repeat enters as the previous one leaves | Automatic on load, whole viewport | Verified | 39s linear infinite |
| 2 | Hover on studio links | Hover | Not observed (no visible change) | not recorded |

## Responsive
Only desktop observed. The cylinder scales with the viewport; under 767px the type size drops and the loop continues.

## What Does Not Exist
Header, navigation, footer, images, scrolling, load fade, hover effects, cookie banner, internal second page.

## Build
One self-contained `index.html`, inline CSS and JS. Approximate the cylinder with 3D-transformed text lines (rotateX around a horizontal axis offset in depth) animated as one 39s linear loop. `prefers-reduced-motion` stops the loop and shows the text flat and readable.

## Verify
- `overflow: hidden`; the page never scrolls.
- One loop takes 39 seconds; the three repeats join seamlessly.
- All text and links match verbatim; no external requests.
