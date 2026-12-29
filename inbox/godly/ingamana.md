---
title: Northloop Build Partners
sourceUrl: https://ingamana.com
siteType: Agency & Studio
author: tole
tags: web-development, portfolio-wall, monochrome, uppercase-type, studio
---

# Northloop Build Partners

## Role
You are a front-end developer building a one-page portfolio site for Northloop Build Partners, a fictional web-development studio that partners with brands, agencies, and designers. The page is mostly a dense, repeating wall of project tiles under a tiny uppercase header, followed by compact text columns for about, services, clients, awards, and contact.

## Goal
Recreate a quiet, confident studio homepage where the work itself is the hero: rows of small project thumbnails with a title, a "../" marker, and a year, scrolling in a tall page (about five viewport heights on desktop). Everything else is small uppercase grotesque type on white, with black text and grey hairlines. Colour comes only from the project imagery, represented here by labelled placeholder panels.

## Rules
- All studio, project, client, and award names are fictional, invented for this build. Never use real brand, project, or people names.
- External links and contact addresses use `.example` destinations only, e.g. `https://northloop.example/work` and `hello@northloop.example`.
- Do not add a cookie banner, newsletter popup, pricing, accounts, search, or checkout.
- Motion values come only from the Motion Table; where it says "not recorded", choose a tasteful equivalent without claiming a measured duration.
- Keep tiles keyboard reachable, honour reduced-motion preferences, and keep the small type legible at every width.

# Replica Specification

## §1 Palette and type
Measured palette (five values): white ground `#fff`, black text and borders `#000`, mid grey for tile hairlines and secondary marks `#a8a8a8`, lighter grey `#bababa`, and pale grey `#dfdfdf` for faint fills and dividers. No other hex values anywhere, including shadows and placeholder fills; placeholder panels use these greys with a text label. Type is a medium-weight grotesque sans with tight letter-spacing (about -0.24px at small sizes), set almost entirely in uppercase. Body and column text is about 12px with 125% line-height, scaling fluidly with viewport width above a 12px floor; tile titles are about 14px at 100% line-height, single-line with ellipsis. The header is about 12px. A larger close label of about 26px appears only in the opened-project state. Corners are square; the only round shape is an occasional circular marker.

## §2 Header
A slim absolute header sits at the top with about 18px top padding. Left: the fictional wordmark "Northloop ©" and a one-line baseline, "We help brands, agencies & designers to make digital things happen". Right: a short descriptor, "Development partner for brands, agencies & designers", a "Latest News" link, and the contact email. On hover the baseline swaps to an alternate line that rises into place (see §8A). On mobile the right side collapses to a single "Contact" button.

## §3 Project wall
Below the header, the bulk of the page is a repeating wall of project tiles arranged in staggered rows. Each tile is a button-like card with a thumbnail area (aspect ratio roughly 354/212), a hairline border, and a footer row reading "Project Name ../ Year" in uppercase, for example "Aurora Bank ../ 2024", "Paperplane ../ 2023", "Kite Festival ../ 2022". Invent about fourteen fictional projects with years between 2021 and 2025, and repeat the set in offset rows so the wall feels like a long, looping index rather than a short grid. Tiles enter as they scroll into view: they start transparent and shifted about 25px sideways, then fade and settle with per-position delays. On desktop hover, the thumbnail scales to about 1.075, any desaturation filter clears, and opacity goes to full, while the tile title shifts slightly. Clicking a tile opens an expanded project state with a centred "✕" close label near the top; the exact expanded layout beyond that close affordance is not recorded, so keep it a simple full-width panel with the project title, year, and placeholder imagery.

## §4 About and services
After the wall, compact text blocks sit in narrow columns with small uppercase headings. "About": two or three short paragraphs in the voice of "We're a web development studio. We partner with brands, agencies, studios & designers. Nice people, the kind we'd have over for dinner. Working globally, Monday to Friday." plus a playful line about time-zone offsets to three fictional cities. "Services": a list of eight offerings — frontend development, backend development, motion & interactions, e-commerce, accessibility, web performance optimisation, search and answer-engine optimisation, and AI/agent integrations — followed by one summary sentence about full-stack development. Keep the columns narrow and left-aligned with generous white space above each block.

## §5 Clients and awards
"Clients": a plain multi-column list of about twenty fictional client names (invented brands, studios, and designers), no logos. "Awards": rows pairing an award name with a count, right-aligned, e.g. "Site of the Day ×19", "Developer Award ×14", "Mobile Award ×7", plus a "Nominations" sub-list. All names and counts are fictional placeholders in the same spirit; do not reproduce any real organisation's name.

## §6 Contact and credits
"Contact": the email address and a phone number set with wide letter-spacing, character by character, followed by two social links with a "↗" arrow, a short hiring note ("Are you a developer? We're on the lookout for driven, team-oriented individuals from across the globe.") with a "Let's Talk ↗" link, and a small "Website credits" block listing fictional design, development, motion, and copywriting credits. All links point to `.example` addresses.

## §8A Motion Table
Evidence order: rendered capture first, then measured stylesheet values, then script literals. Anything else is "not recorded".

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load / scroll into view | Project tiles | Opacity 0→1 | 500 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Load / scroll into view | Project tiles | Transform settle from ~25px offset | 800 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Load / scroll into view | Tile rows | Per-position stagger delay | 100–500 ms delay | — |
| Load / character reveal | Split characters in headings | Transform settle per character | 300 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Hover (desktop) | Tile thumbnail | Scale to ~1.075, filter clears | 750 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Hover (desktop) | Tile thumbnail | Opacity to full | 500 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Hover (desktop) | Tile title | Transform shift | 600 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Hover | Header baseline | Alternate line fades/rises in, 200 ms delay | 400 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Load | Header | Opacity fade-in | 800 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Open/close | Small modal / news panel | Opacity fade | 700 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Open project | Close label | Opacity 700 ms, transform 200 ms | 700 / 200 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Page transition | Main wrapper | Opacity fade | 350 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Scroll | Section imagery | Transform drift | 600–800 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Script-driven reveals | Grouped elements | Stagger between items | 75 ms stagger | expo.out (script literal) |
| Ambient / looping motion | — | not recorded | not recorded | not recorded |
| Cursor-follow effects | — | not recorded | not recorded | not recorded |

Reduced-motion preferences disable these transitions so everything rests settled and fully opaque.

## Responsive
Desktop (1440×900): multi-tile staggered rows, full header with descriptor, news link, and email; text blocks in offset narrow columns. Mobile (390×844): tiles stack in a single column at full width, the header reduces to wordmark plus a "Contact" button, tile entrance keeps the same 500 ms fade / 800 ms settle with 100–200 ms delays, and hover effects do not apply. Breakpoints sit near 48em and 64em; type scales fluidly with viewport width above its floor. Page height is roughly 4,900–5,050px in both captures.

## What does not exist
No hero headline block, no pricing, no testimonials, no blog index, no search, no account or checkout flow, no newsletter form, and no cookie banner. There is no footer beyond the contact and credits block.

## Build
One self-contained page with inline styles and script. Project thumbnails are labelled grey placeholder panels (for example "Placeholder — Aurora Bank, 2024") using only the palette greys; load no external images, fonts, or libraries. Implement tile entrance with an intersection observer applying the measured fade, settle, and per-position delays; implement hover scale on pointer-capable devices only; implement the baseline swap, the contact button, and a simple opened-project panel with the "✕" close label. Smooth scrolling behaviour beyond native scroll is not recorded — do not claim a measured easing for it.

## Verify
Check at 1440×900 and 390×844: header contents and baseline hover swap; tile wall density, footer format "Name ../ Year", entrance fade/settle with stagger, desktop hover scale; about/services/clients/awards columns; contact block with spaced email and phone; only the five palette hex values present; all links end in `.example`; no real names anywhere; reduced-motion shows everything settled; keyboard focus reaches every tile and link.
