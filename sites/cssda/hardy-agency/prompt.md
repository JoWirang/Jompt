# Tomasz Novak Works — Creative Studio "Coming Soon" Placeholder (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds restrained, typographic holding pages: pure white, one Didone monogram and a single small serif line.

## Goal
Build a 1:1 replica of the Tomasz Novak Works site as it is live today: a fictional international creative studio whose domain currently shows only a one-viewport "coming soon" placeholder. One `index.html`. Browser tab title: "Tomasz Novak Works — coming soon". The earlier agency homepage (greeting, positioning, testimonials, two-city footer) is no longer live and must not be rebuilt.

## Rules
- The only copy on the page is the monogram "tn." and the line "coming soon…" (with a single ellipsis character).
- The monogram is an image-like element with the accessible name "Tomasz Novak Works" and no link.
- Plain white background, black / near-black text. No accent colour, gradient, photography or coloured button. No hex codes or font names were published; use generic serif stacks.
- Fully static: no animation, no hover, no scroll; the layout is identical on reload and after waiting.
- No nav, menu, links, buttons, icons, contact details, cookie banner or footer.

---

# Replica Specification

## §1 Identity
- Studio name: Tomasz Novak Works. Monogram: lowercase "t" and "n" followed by a full stop, "tn.".

## §2 Page (one viewport, no scroll)
- A single centred block on a 100vh white page.
- The monogram "tn." sits slightly above vertical centre: a large high-contrast Didone serif with thin horizontals, very thick verticals and sharp pointed serifs, regular/medium weight, roughly 300px tall at a 1919×998 viewport (about 30vh). The final stroke ends in a small droplet terminal; the full stop is black.
- Below it, with clear spacing, "coming soon…": small lowercase serif, regular weight, about 14–16px, wide letter-spacing.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Whole page | none (static) | n/a | Verified |
| 2 | Reload / waiting 10s | no change | n/a | Verified |

## Responsive
Only desktop was observed. The block stays centred; the monogram scales with viewport height (clamp) so it never overflows narrow screens.

## What Does Not Exist
Navigation, hero copy, services, work grid, about, testimonials, contact form, footer, links, buttons, social icons, video and motion of any kind.

## Build
One self-contained `index.html` with inline CSS only (no script needed). The monogram is live text in a Didone-style generic serif stack with role="img" and aria-label "Tomasz Novak Works". `overflow: hidden` on the page so it cannot scroll. Include a prefers-reduced-motion rule for completeness.

## Verify
- Exactly two visible text elements; nothing is focusable.
- The page does not scroll at 1919×998.
