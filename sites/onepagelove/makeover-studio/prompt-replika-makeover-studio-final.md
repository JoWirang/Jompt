# Kern & Measure Plus — Studio "Coming Soon" Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds quiet, single-viewport placeholder pages 1:1 with precise typography and nothing extra.

## Goal
Rebuild Kern & Measure Plus (https://kernmeasureplus.example), a design studio's one-screen "coming soon" notice, as one self-contained `index.html`. English copy verbatim.

## Rules
- Build exactly one narrow centred column in one viewport: logo mark, heading, two paragraphs, one pill button, two footnotes. No nav, no sections, no footer, no cookie banner, no JS required.
- Measured tokens: paper #fcfcfb, ink rgb(36 36 36), muted rgb(36 36 36 / 72%), faint rgb(36 36 36 / 36%); dark mode paper #111 and ink rgb(245 245 243). Root font-size 112.5% (18px); H1 2rem, weight 600, line-height 1.1; body 1rem; footnotes 14px; letter-spacing -.009em; line-height 1.5; reading width 720px.
- Font: system-ui / Arial / Helvetica sans stack only.
- Button: black pill, radius 999px, padding 12px 20px, 16px, weight 500, with an X mark; hover opacity .86 over 0.2s (subtle). Logo: fixed top-centre 32×32 three-leaf mark, hover scale 1.08 over 0.24s cubic-bezier(.22,1,.36,1). Links underline on hover (offset 4px). Reduced motion: no transitions.
- The X profile link goes to the fictional handle x.example/kernmeasure; the second page (X) is not built.

---

# Replica Specification

## §1 Identity
Kern & Measure Plus — an interface, brand and product design studio, temporarily showing a notice before its new site.

## §2 Logo
Small black three-leaf / clover mark fixed at the top centre, linking to the home page ("Kern & Measure Plus").

## §3 Heading
H1 "A new version of<br>Kern & Measure Plus is on its way¹".

## §4 Body
- "We're preparing to release the next version of Kern & Measure Plus: a new site, a clearer way to work together, and a few things we've been building quietly in the background."
- "Until then, the studio is open. If you're working on an interface, a brand, or a product and want experienced, hands-on design help, we'd love to hear what you're building²."

## §5 Button
Black pill "Reach out on X" with an X mark, centred.

## §6 Footnotes (small, faint)
"¹ Yes, Kern & Measure Plus is getting a Kern & Measure Plus." / "² DMs are open at x.example/kernmeasure." (link).

## §8A Motion Table
| # | Trigger | Element | Status |
|---|---|---|---|
| 1 | Load | No loader | none |
| 2 | Hover | Button opacity .86 / logo scale 1.08 / footnote underline | underline observed; others too subtle, durations not recorded |
| 3 | Scroll | Single viewport, nothing scrolls | none |
| 4 | — | Video, slideshow, clock, mouse-follow, sticky | none |

## Responsive
Below 47.99rem the side edge shrinks from 24px to 16px; everything stays centred.

## What Does Not Exist
Navigation, sections, footer, forms, cookie banner, loader, scripts, the X profile page.

## Build
One `index.html`, inline CSS only, `prefers-color-scheme: dark` tokens, `prefers-reduced-motion` respected.

## Verify
One viewport; exactly one button and two footnotes; superscripts ¹ ² kept; no external requests.
