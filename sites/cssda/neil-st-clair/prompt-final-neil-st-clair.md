# Kestrel Works 81 — Unconnected Domain Placeholder Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who reproduces website-builder system pages exactly, with flat illustrations drawn in inline SVG, and never invents the missing site.

## Goal
Build a 1:1 replica of what the Kestrel Works 81 personal site served when observed: the fictional website builder "Sitebloom"'s "this domain isn't connected" placeholder. The real personal site was never reached, so do not invent any of its content. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`, no `<img>`).

## Rules
- Colours (visual estimates): white background, black text and buttons `#111111`, dark green `#1E5B3A`, pale green `#BFE8C8`, blue `#3D6BFF`, yellow `#FFD84D`, red `#E5483A`, coral `#FF8A73`.
- Type: a wide grotesque sans stack for the H1 and a plain sans stack for body; a serif stack is available but unused here. Generic stacks only.
- Buttons: pill "Create a Website" (outlined) and solid black "Get a Domain"; transitions background-color / color .2s–.3s ease.
- Static page in one viewport: no keyframes, no animation, no footer, no address, phone or email.
- No cookie banner, modal, pop-up, sign-in wall or captcha.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Site "Kestrel Works 81 (Personal Site)", address kestrelworks81.example, no redirect. Tab title "Reconnect Your Domain | Sitebloom". All six observed paths (/, /pricing, /about, /blog, /contact, /careers) show the identical placeholder.

## §2 Header
Bold black wordmark "SITEBLOOM" at the top left; outlined pill button "Create a Website" at the top right.

## §3 Main Message (left column)
H1 "This domain isn't connected to a site". Paragraphs: "If this domain is yours, head to the Domains page in your Sitebloom dashboard." and "Dreaming of your own domain? Claim one now on Sitebloom." Solid black button "Get a Domain".

## §4 Illustration (right column)
Flat shapes: a rounded dark-green square holding a pale-green padlock; a blue wave shape with a white magnifying glass; a yellow square with red globe lines; a pale-green pill containing a padlock icon and the text "WWW.DOMAIN"; a coral circle with a yellow cursor arrow below it.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing |
|---|---|---|---|---|
| 1 | Placeholder page | — | Static (no keyframes in source CSS) | — |
| 2 | Button hover | Hover | Background / colour change | .2s–.3s ease (verified in CSS) |
| 3 | Illustration | — | Static | — |

## Responsive
Two columns on desktop; under 860px the illustration moves below the text and the H1 scales down with `clamp()`.

## What Does Not Exist
No footer, contact details, products, prices, testimonials, video, iframe, images or other headings. No real personal-site content.

## Build
One `index.html` with inline SVG for the illustration; no script is needed.

## Verify
- H1 "This domain isn't connected to a site" is the only heading.
- Two buttons: "Create a Website" and "Get a Domain".
- No external requests, no media tags, no `<img>`.
