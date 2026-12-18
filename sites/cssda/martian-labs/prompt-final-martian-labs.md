# Vespera North — Studio Site, Observed Only as a Browser Privacy Error (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds exactly what was observed, nothing more. Here that is a plain browser security-warning page.

## Goal
Build a 1:1 replica of what vesperanorth.example showed during observation: the site never loaded in either browser environment and only the browser's privacy-error page appeared (tab title "Privacy error"). One `index.html` replicating that page, with the "Advanced" panel toggleable locally.

## Rules
- No site content was observed: no logo, navigation, H1 of the site, copy, prices, testimonials or contact details. Do not invent any.
- The warning was never bypassed; "Advanced" was not clicked in observation. In the build, "Advanced" may reveal a short explanatory note but must not link anywhere.
- The terminal fetch also failed (HTTP 000, 0 bytes), so no fonts, colours or timings were measured. Use a plain system sans, white background, dark grey text, a red warning triangle and blue links.
- Sub-pages (/pricing, /about, /blog, /contact, /careers) were never opened.

---

# Replica Specification

## §1 Identity
Vespera North — candidate for wholesale replacement once a live observation succeeds.

## §2 Warning icon
A red warning triangle with an exclamation mark, top left of the content column.

## §3 Heading and text
H1 "Your connection is not private". Text: "Attackers might be trying to steal your information from vesperanorth.example (for example, passwords, messages or credit cards)." Link "Learn more about this warning".

## §4 Buttons
"Advanced" (outlined, left) and "Reload" (filled blue, right).

## §5 Page
Plain white page, single centred column about 600px wide, generous top padding.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Loader | not recorded | — | not observed (site never loaded) |
| 2 | Transitions | not recorded | — | not observed |
| 3 | Keyframes, media tags, header position | not recorded | — | not observed |

## Responsive
The column fills the width with side padding on narrow screens; buttons stack below 480px.

## What Does Not Exist
Any observed site content, loader, navigation, footer, media, cookie banner.

## Build
One `index.html`, inline CSS/JS; "Reload" reloads the page, "Advanced" toggles a local note. prefers-reduced-motion respected (no motion used).

## Verify
- Heading, warning text and both buttons are verbatim.
- Nothing else from the site is invented.
- No external requests or media tags.
