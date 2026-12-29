---
title: Rhea Calloway — Design Systems Portfolio
sourceUrl: https://www.manulcosta.com
siteType: Portfolio
author: tole
tags: portfolio, design-system, minimal, monochrome, interactive
---

# Rhea Calloway — Design Systems Portfolio

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page personal portfolio for a fictional lead product designer who specialises in design systems and AI-assisted product work. The page itself is the proof of the pitch: it behaves like a living design system, with a component playground collage in the hero, token-driven theming, and restrained monochrome styling. Build it as one self-contained page with semantic landmarks, real buttons and links, and no external assets.

## Goal

A visitor should understand within one screen that this designer makes complex products legible through tokens, components, templates, documentation and governance — and then be able to scan three recent engagements, a short experience list, and six working principles before reaching a plain contact footer. The tone is confident, dry and specific: short declarative sentences, numbers instead of adjectives, and no marketing superlatives. Every interactive element on the page (theme controls, playground widgets, menu) must actually respond, because the portfolio's argument is that the system works.

## Rules

- Fictional content only: the person, employers, clients, products and city named below are invented. Do not substitute real companies or real people.
- No cookie banner, consent bar, newsletter popup, chat widget or promotional modal of any kind.
- Media are labelled placeholder boxes only (for example "Portrait placeholder" or "Case visual placeholder"); never hotlink images and never draw fake screenshots with text baked in.
- Links use `.example` addresses only, for example `https://social.example/rhea-calloway` and `mailto:hello@rhea-calloway.example`.
- Colour and type come from design tokens (CSS custom properties) so the whole page can re-theme from one place; components must not hard-code one-off colours.
- Respect `prefers-reduced-motion`: entrance staggers and loops collapse to instant state changes.
- Keyboard access is mandatory: visible focus ring, logical tab order, skip-to-content link first, menu button with `aria-expanded`.
- Do not invent motion timings beyond the motion table in §8A; anything marked "not recorded" stays a simple, un-timed state change or is omitted.

# Replica Specification

## §1 Palette and type

The measured palette is strictly monochrome. Light mode: page background `#fafafa`, foreground text `#000`, secondary text `#8f8f8f`, hairline borders `#292929`, card fill `#f0f0f0`, selection background `#000` with white text. Dark mode inverts through the same tokens: background `#0a0a0a`, card fill `#161616`, text near-white, borders unchanged in character. There is no brand accent colour; emphasis is achieved with weight, size, outline text and inversion (black pill on light, white pill on dark), never with hue. Shadows are essentially absent — depth comes from 1px borders and slightly darker card fills.

Typography is a single humanist sans family used for display, body and labels alike, differentiated only by size, weight and tracking. Display headlines are very large, tight-tracked (around −0.03em to −0.055em), with line-height near 1.0; one headline line is rendered as outlined text (transparent fill, roughly 1.5px stroke in the foreground colour) against a solid line above it. Eyebrow labels are small (about 11–14px), uppercase, wide-tracked (0.11em–0.22em). Body copy sits around 15–20px with fluid `clamp()` sizing, generous line-height, and a muted secondary colour for supporting paragraphs. Buttons are pill-shaped by default with a token-driven radius so a theme can square them off; cards use a larger radius (around 16–20px) and small controls around 8px. Layout uses a centred container stepping through standard breakpoints (640 / 768 / 1024 / 1280 / 1536px) with wide side gutters on desktop.

## Header and navigation

A slim sticky header, roughly 72px tall on desktop and shorter on mobile, separated from the page by a hairline border. Left: a small square monogram tile (36×36px, bordered, initials "RC") beside the name "Rhea Calloway" in the display face. Centre/right on desktop: four text links — Work, Experiences, Approach, Contact — each scrolling to its section, fading to about 70% opacity on hover. Far right: a cluster of small ghost icon buttons (theme mode toggle and theme/playground controls, each about 36px, icon-only with accessible labels) and, on mobile, a menu button that opens a simple stacked link panel under the header. The header background matches the page background token so it re-themes with everything else; no blur, no shadow, no logo image.

## Hero with component playground

The hero is a two-part composition. Upper area: a playful collage of working design-system widgets scattered like specimens on a bench — a small "Component playground" card explaining "This portfolio is a living design system. Try creating a theme with AI."; a prompt card labelled "Imagine a new theme" containing sample prompt text ("Make this portfolio feel like a retro arcade. Use a dark background, electric lime, a mono typeface, sharp corners and a subtle grid.") with a primary pill button "Try in AI theme"; a component card with an image placeholder box plus "Details" and "Add" actions and Overview / Specs / Docs tabs; a publish dialog card ("Publish component — Review before shipping to the library") with Cancel and Confirm buttons; a success toast card ("Changes saved — Design tokens updated successfully") with a dismiss cross; a tokens card ("Design tokens — Color · Spacing · Radius"); a miniature month calendar card with weekday initials and day numbers 1–31; and a context-menu card listing Edit props, Duplicate, Rename, Copy as code, Inspect tokens and Delete with keyboard-shortcut hints. These widgets are real, focusable controls where they look like controls (buttons toggle, tabs switch, the toast dismisses, the switch flips), arranged in a loose overlapping grid on desktop and stacked in a tidy column on mobile. A small pill switch labelled "Auto-layout enabled — On" and a numeric badge are part of the collage.

Below the collage, the statement block: an eyebrow "Lead Product Designer · Design Systems · AI", then the two-line headline "I make complex products" (solid) / "make sense." (outlined). A short paragraph follows: "I work on the parts of a product most people never see: tokens, components, templates and the docs that explain them. When those are clear, teams build faster and AI stops guessing." Two actions: a solid pill "Explore selected work" scrolling to the work section, and a plain text link "Social profile" pointing at a `.example` address. Underneath, a three-up stat row separated by hairlines: "18 years shaping digital products", "6+ years focused on design systems", "3 recent enterprise engagements", each with the number large and the label small and muted.

## Selected work

Section eyebrow "Selected work", headline "Three recent projects.", and an intro line noting that some details stay vague because of NDAs but the numbers are real. Three large project blocks follow, each with the same anatomy: client name and year, a category tag, a big index number (01 / 02 / 03), a discipline line in tracked uppercase, a headline, a two-to-three sentence summary, a row of small tag chips, and two text links ("Read the approach" and "View full case", both `.example` or in-page anchors). A labelled placeholder box stands in for each case visual.

1. **Northwind AI, 2026** — tag "AI-native workflows"; disciplines "Design systems · Design tool + code · Tooling"; headline "Making the design file match the code." Summary: auditing component libraries against production, fixing what had drifted, and building a plugin plus HTML playgrounds so the checks could be repeated. Chips: Component architecture, Design–code alignment, Library audits, Playgrounds & plugins.
2. **Loopchat, 2025–26** — tag "Mobile platforms"; disciplines "Architecture · Templates · AI readiness"; headline "Getting a design system ready for AI." Summary: reorganising every template library, fixing both mobile platforms against code and rewriting the docs, after which the same prompts stopped inventing components that already existed. Chips: Template libraries, Mobile audit, Documentation template, AI evals.
3. **Alder Education, 2025** — tag "Global rebrand"; disciplines "Foundations · Multibrand · Governance"; headline "One rebrand, six product systems." Summary: a new brand had to reach six product systems at very different stages; shared tokens plus three adoption paths meant no team had to migrate all at once. Chips: Token architecture, Variables, Component hierarchy, Documentation.

## Experiences

A compact list, not cards: five rows, each row a year, a role title and an organisation, separated by hairlines, with the organisation right-aligned on desktop and stacked on mobile. Rows: 2026 — Design System Consultant — Northwind AI; 2025 — Design System Consultant — Loopchat; 2023 — Lead Designer, Design System — TerraMaps; 2023 — Senior Design System Designer — Halcyon Motors; 2022 — Senior Design System Designer — Fern Athletics. The section heading is simply "Experiences". Rows are plain text (not links) and highlight only by a subtle background-token shift on hover.

## Approach — how I work

Eyebrow "How I work", headline "What I do on every project.", intro: "A few habits that have held up across very different teams and systems." Six numbered principles in a grid (two or three columns on desktop, one on mobile), each with a number, a slash, a short category word, a bold claim sentence and a supporting paragraph:

01 / Naming — "Name things by what they're for." Semantic names like surface and on-surface survive a rebrand; colour-ramp names do not. Names are cheap to get right early and expensive to fix later.
02 / Structure — "Make it obvious where things belong." Foundation, component, pattern or template — if a team cannot tell which one they are looking at, they will build their own.
03 / Adoption — "Give teams more than one way in." Some products can take the full toolkit and some can only update their colours; both count as progress.
04 / Accessibility — "Put accessibility in the tokens." When contrast pairs are defined at token level, many accessibility problems never get built in the first place.
05 / Code — "Check production before changing the design file." Look at how a component really behaves first; often it is the design file that is out of date.
06 / AI — "Write docs an AI can follow." The same prompts give better results once docs say when to use a component and when not to; people benefit too.

A closing statement under the grid, set large: "More and more, the design system is what AI builds with — so it has to be written clearly enough for a model to follow, and reviewed by people who know what good looks like."

## Contact and footer

Final section with the headline "Working on a design system?" and two actions: a solid pill "Email" (`mailto:hello@rhea-calloway.example`) and a text link "Social profile" (`https://social.example/rhea-calloway`). Footer below a hairline: name on the left, "Based in Bristol. Open to senior and lead work." on the right (stacked on mobile). No form, no newsletter field, no social icon row beyond the two links, no copyright wall of text.

## §8A Motion Table

Evidence priority used: rendered capture first, then measured stylesheet values, then script literals; anything else is "not recorded" and must not be given invented timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover on/off | Nav and header links | Opacity fades to about 70–80% and back | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Hover on/off | Buttons and small controls | Background, border and text colour cross-fade | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Theme switch | Whole page (background, text, cards) | Token colours cross-fade between light and dark | 180ms | ease-out | Rendered capture + measured stylesheet |
| Page load / widget mount | Playground specimen cards | A border ring draws/settles around a highlighted widget | 580ms | linear | Rendered capture |
| Scroll into view | Section blocks and list rows | Staggered entrance, items offset by small delays (about 40–250ms apart); exact per-item duration not recorded | not recorded | ease-out | Rendered capture (delays only) |
| Idle loop | Status/pulse dot | Opacity pulse, infinite | 2000ms | cubic-bezier(0.4, 0, 0.6, 1) | Measured stylesheet |
| Idle loop | Logo/wordmark marquee strip if present | Continuous horizontal translation, infinite, pauses on hover | 32000ms | linear | Measured stylesheet |
| Control state change | Switch thumb / sliding indicator | Transform slide | 240ms | cubic-bezier(0.22, 1, 0.36, 1) | Measured stylesheet |
| Menu open/close (mobile) | Link panel | Reveal/hide | not recorded | not recorded | Not observed with a reliable duration |
| Tab switch in component card | Overview / Specs / Docs panels | Panel swap | not recorded | not recorded | Not observed |
| Toast dismiss | "Changes saved" card | Removal | not recorded | not recorded | Not observed |
| Reduced motion preference | All of the above | Transitions and animations effectively removed | ~0ms | n/a | Measured stylesheet |

Entrance choreography should feel like a quick, confident stagger — never a slow cinematic reveal. Hover feedback is fast and purely tonal (opacity/colour), with no scaling, lifting or shadow growth on cards.

## Responsive

Verified at desktop 1440×900 and mobile 390×844. On mobile the header collapses to monogram, name, theme controls and a menu button; the playground collage stacks into a single column of full-width specimen cards; the headline wraps to three lines with the outlined line intact; stats stack vertically; project blocks become single-column with the placeholder box above the text; experience rows stack year/role/organisation; principles go one per row. Intermediate widths between the two verified sizes were not separately verified — use the standard breakpoint ladder (640/768/1024/1280/1536px) and fluid type so nothing overlaps, but do not claim pixel-parity at untested widths. Touch targets stay at least about 36–44px. No horizontal scrolling at either verified size; the calendar and context-menu specimen cards must shrink rather than overflow.

## What does not exist

No cookie or consent banner. No blog, articles or newsletter. No contact form. No pricing, services packages or booking calendar. No testimonial carousel, client logo wall with real logos, awards strip, or video. No dark-pattern exit modal. No separate case-study pages are specified here — "View full case" is a placeholder `.example` link. No search, no filtering of projects, no language switcher. The AI theme prompt is a front-end demonstration with canned behaviour (applying a preset token set), not a real model call, and it must not send the visitor's text anywhere.

## Build

Build one page with semantic sections (`header`, `main`, `section` per block above, `footer`), a skip link, and token-driven CSS custom properties for background, foreground, secondary text, border, card fill, selection and control radius, with a `[data-mode="dark"]` override set. The theme toggle flips that attribute and persists the choice locally; the "Try in AI theme" button applies one canned alternate token set (dark background, sharp corners, mono-leaning type) to demonstrate re-theming, with a way back. Playground widgets are small self-contained components: switch, tabs, toast, calendar (static grid), context menu (opens/closes, items are buttons), publish dialog card (Confirm shows the toast). Scroll entrances use an intersection observer adding a visible class with per-item transition delay; honour reduced-motion by skipping the stagger entirely. All copy is the fictional copy specified above; placeholder boxes are bordered, labelled divs with the card fill colour. Keep the whole thing dependency-light and fast; no webfont names need to match anything proprietary — pick a clean humanist sans with tabular numerals for the stats and calendar.

## Verify

Check at 1440×900 and 390×844: header collapses correctly, no horizontal scroll, outlined headline line renders, playground widgets are operable by keyboard and pointer, theme toggle re-colours every section including header and footer with the 180ms cross-fade, hover fades run at 150ms, the mobile menu opens and closes with correct `aria-expanded`, focus ring is visible everywhere, reduced-motion removes staggers and loops, all links are `.example` or in-page anchors, and no consent banner, popup or external asset appears anywhere. Confirm the three projects, five experience rows and six principles match the copy above, and that no real person, company or city name appears in the page.
