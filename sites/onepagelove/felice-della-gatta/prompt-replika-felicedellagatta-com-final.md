# Dispatch Press East — Founder Personal Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds quiet, text-first personal pages 1:1: one narrow centred column on pure black, light-weight white type and a playful custom cursor.

## Goal
Rebuild the Dispatch Press East personal page (https://dispatchpresseast.example), the founder of a relationship-first design consultancy, as one self-contained `index.html`. The second page seen during observation (the consultancy site) is external and is not built.

## Rules
1. Copy text verbatim, including the trailing comma in "Hi, my name is Dispatch Press East," and the capitals in "MORE ABOUT ME:".
2. No header, no navigation, no footer, no cookie banner, no modal, no `<h1>` on the source (a visually hidden one is fine).
3. Measured CSS: body background #000000, white text, weight 300, letter-spacing 0.2px, line-height 1.5, body size about 22px (1.38rem), content width 645px. Links are underlined white. Generic font stacks only: a clean grotesque sans for text and a casual handwritten `cursive` for the signature.
4. The portrait is a small round greyscale photo, 64px wide, fully rounded, aspect 1:1. Draw it with CSS gradients (no image file).
5. Custom eye cursor (desktop, fine pointer only): the system cursor is hidden; a white 38×25px ellipse with `mix-blend-mode: difference` follows the mouse with lag 0.28 per frame; a black 10px pupil sits inside, offset up to 8px (x) / 5px (y), and grows to 15px over links while the ellipse narrows to `ellipse(50% 42%)`. Hidden at ≤991px or on coarse pointers, where the normal cursor returns.
6. Load: the page starts black; content then fades in (measured `fadeIn` 2s, fill both, about 300ms delay; portrait, closing paragraph and signature use `fadeInUp` 1s). Not verified mid-transition, so keep it subtle. With `prefers-reduced-motion`, show everything at once and keep the normal cursor.
7. No video, no audio, no external files or fonts.

---

# Replica Specification

## §1 Identity
Dispatch Press East — founder and principal of a design consultancy for early-stage companies. English. Single page; light-on-dark only.

## §2 Portrait
Small round black-and-white portrait at the top of the column, left-aligned.

## §3 Intro
- "Hi, my name is Dispatch Press East,"
- "I am the founder and principal of dispatchpresseast.example, where we help early-stage companies build brands that attract customers and funding — and break through design bottlenecks." ("dispatchpresseast.example" is an underlined link.)
- "Dispatch Press East is a relationship-first design consultancy built around what our clients feel the most: clear communication, steady momentum, and a calm path through complexity."
- "Have a project for us? Reach out." ("Reach out." is a link to the email.)

## §4 More about me
- "MORE ABOUT ME:" (small bold capitals)
- "My work combines strategy, identity design, creative direction, and web design. I facilitate, research, write, design, and build practical systems that help teams communicate with more clarity and move with less friction."
- "My interest in systemic change has led me to contribute to projects with global reach, including The Climate Ledger and KINDBIDS, in collaboration with Rowan Pell. I also collaborate with Fundación Lira Vaso in Costa Verde, working alongside Lira Vaso, recognized by Meridian Centroamérica as one of its 50 Mujeres Poderosas 2026, to support Indigenous women and youth in co-designing a better future for their communities and the world."
- "Along the way, I've been fortunate enough to learn from mentors such as Oren Halvard and Tomas Riquelme. I continue to explore how design, creative leadership, and entrepreneurship can help bring about positive change through my founder and CXO interview series, and my writing."
- "At the center of it all is a simple idea: doing good work with good people."

## §5 Sign-off
Handwritten signature "Dispatch Press East", then smaller underlined links "hello@dispatchpresseast.example" and "Connect on LinkedIn".

## §6 External second page (documented only)
Light page with "dispatchpresseast.example©" (cut at the right edge), "Work", "Why us", a white pill button and "Our website is better than our competition." Not built.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Measured values |
|---|---|---|---|---|---|
| 1 | load / reload | page content | black screen, then content appears | not caught mid-transition | `fadeIn` opacity 0→1, 2s, fill both, ~300ms delay; `fadeInUp` 1s on portrait, last paragraph and signature |
| 2 | pointer move / link hover | custom eye cursor | white ellipse follows the mouse; pupil grows over links | observed as an instant swap | clip-path 0.16s ease-out, pupil 0.14s, left/top 0.1s, follow lag 0.28, wrapper opacity 0.12s |

## Responsive
Only desktop was observed. The column is fluid below 645px with 24px side padding; the custom cursor is off at ≤991px or coarse pointers (source CSS).

## What Does Not Exist
Header, navigation, footer, cookie banner, newsletter, social icons, images other than the portrait, video, audio.

## Build
One `index.html`, inline CSS and JS. The cursor runs on `requestAnimationFrame`; the eye blinks occasionally (source has an `is-blinking` state) by squashing the ellipse to `ellipse(50% 8%)`.

## Verify
All nine paragraphs verbatim; signature in a cursive stack; two sign-off links; black background; cursor hidden only on fine pointers wider than 991px; no external requests.
