---
title: Harrowfield Arts College
sourceUrl: https://vcass.vic.edu.au/
siteType: Education
author: tole
tags: education, arts school, editorial, menu, events
---

# Harrowfield Arts College

## Role
You are a front-end developer building a single-page marketing homepage for a fictional specialist secondary arts college. Reproduce the structure, rhythm, palette, and motion described below with entirely fictional copy, names, and imagery.

## Goal
Present a school where serious academic study and pre-professional arts training sit side by side: a bold typographic hero, a statement about community, four discipline pathways, upcoming performances, a media showcase, latest news, and a practical footer with enrolment calls to action.

## Rules
- Fictional brand and copy only; never use any real institution name, address, phone number, or credential.
- All links point to placeholder routes such as `https://harrowfield.example/about` and any email uses an `.example` domain, e.g. `hello@harrowfield.example`.
- Media are labelled placeholder boxes (e.g. "Placeholder: rehearsal photograph, 16:9"), never hot-linked images or video.
- No cookie banner, consent dialog, loader, or spinner is built.
- Respect `prefers-reduced-motion` by disabling entrance and hover animation.

# Replica Specification

## §1 Palette and type
Measured colours (homepage styles): warm bone `#E6E5DD` as the dominant ground, marigold `#F59D21` as the single saturated accent, white `#FFFFFF`, near-black ink `#1A1A1A`, deep amber `#EB8900` for accent hover states, and soft paper `#FAF9F2` for raised panels. Type is a condensed grotesque for oversized display headlines and labels (tight tracking, uppercase for the hero), paired with a humanist sans for body copy and a larger expressive display face used sparingly for section titles. Corners are generously rounded: cards and media frames use roughly 14–16px radius, pills and buttons are fully rounded (100px), and small chips use 8px.

## Header and navigation
A slim top bar on the bone ground: college wordmark at left, primary links (The School, Programs, What's On, News, Auditions & Enrolment) across the centre-right, and a round search button at the far right. Two links open dropdown panels: "The School" lists About, Principal, Our Story, Wellbeing, Facilities, Leadership, Pathways; "Programs" lists Overview, Academic, Dance, Music, Theatre Arts, Visual Arts. Dropdown items are numbered with small two-digit indices (01, 02, …) and carry an animated underline/stroke fill on hover. A "menu" toggle appears at smaller widths and opens a full overlay repeating the same grouped links.

## Hero
Full-viewport opening on bone: an enormous condensed uppercase headline stacked over two to three lines, "LEARNING MEETS THE ARTS", with a short supporting sentence beneath — a fictional line about nurturing the next generation of dancers, musicians, artists, and thinkers. A wide rounded media placeholder (labelled rehearsal/performance imagery, with a video variant) sits below or beside the headline, clipped into its rounded frame with an inset reveal on load. A marigold pill button invites visitors to auditions and enrolment.

## Community statement
A large editorial paragraph block, display type at reading size, stating that beyond stage and studio a single campus fosters community and belonging, and that students never choose between high-level arts training and academic excellence — they achieve both. Generous white space, left-aligned, maximum measure around two-thirds of the container.

## Our approach — four disciplines
Section heading "Our approach" followed by four large linked rows or cards: Music, Dance, Theatre Arts, Visual Arts. Each entry pairs a numbered label, the discipline name in display type, a one-line fictional description, and a rounded media placeholder. Hovering shifts the row content slightly and fills an accent stroke; the whole row is one link to a placeholder program page.

## What's on
Heading "What's On" with a list of three fictional performance/event entries (date, title, venue line) separated by hairline rules, plus an "All performances & events" pill link. Rows highlight on hover with the marigold accent.

## In action
Heading "Harrowfield in action": a wide media band of labelled placeholder boxes (photographs and one video tile) in rounded frames, arranged as an asymmetric grid. Tiles reveal with a fade-and-rise as they enter the viewport.

## Latest news
Heading "Latest news" with three fictional news cards (rounded image placeholder, date label, headline, short excerpt) and an "All news" pill link. Cards lift subtly on hover.

## Footer
Ink-dark or bone footer with the college name in large display type, a fictional street address and phone number, quick links (Policy Page, Contact Us, Student Portal Login, Privacy Policy, Terms and Conditions), and a small accreditation line written generically. A final marigold call-to-action repeats the auditions invitation.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero description / intro text | Fade in while rising 10px | 700ms | ease | Measured CSS keyframes |
| Page load | Hero media frame | Opacity 0→1 with clip-path inset 5%→0, rounded | 700ms | ease | Measured CSS keyframes |
| Page load | Staggered hero elements | Spring-like fade/rise, delays 700–1000ms | 700ms | spring (JS literal) | Measured JS literals |
| Load / scroll | Web-animated spans | Fade/transform entrance, one at 500ms delay | 500ms | cubic-bezier(0, 0.65, 0.45, 1) | Rendered capture |
| Scroll into view | Section blocks | Fade/rise entrances | 600ms, 880ms, 1000ms | not recorded | Rendered capture |
| Hover | Submenu links | Transform shift | 500ms | cubic-bezier(0.32, 1.51, 0.36, 0.97) | Rendered capture |
| Hover | Menu link stroke/underline fill | Stroke draw | 200ms | ease | Rendered capture |
| Hover | Dropdown panel | Visibility + opacity toggle | 200–300ms | ease / ease-in-out | Rendered capture |
| Hover | Nav links | Colour change | 200ms | ease | Rendered capture |
| Hover | Cards / rows | Transform nudge | 250–300ms | ease | Rendered capture |
| Idle | Glitch-style image layers | Clip-rect slicing, alternate-reverse loop | 2000ms and 3000ms | linear | Measured CSS keyframes |
| General | Interactive elements | Shared transition token | 350ms | ease-out | Measured CSS variable |
| General | Quick state changes | Shared quick token | 200ms | ease | Measured CSS variable |

Anything not listed above — including mobile-specific timings and menu-overlay choreography — was not recorded; do not invent values for it.

## Responsive
Measured breakpoints cluster at 480px, 768px, 1024px, 1280px, and 1440px. Below 1024px the primary links collapse behind the menu toggle and dropdowns become grouped lists inside the overlay. Below 768px the hero headline scales down fluidly, discipline rows and news cards stack in one column, the media grid becomes a single column, and footer columns stack. Keep tap targets at least 44px and preserve the rounded-frame language at every size.

## What does not exist
No cookie or consent banner, no age gate, no pop-up newsletter modal, no chat widget, no carousel autoplay, no pricing table, no login form on the homepage (only a portal link), and no real photography, crest, or accreditation badge — placeholders only.

## Build
Build one semantic page: header with nav and two dropdowns, main with hero, statement, disciplines, events, media band, and news sections, then footer. Use CSS custom properties for the palette, radius, and the 350ms/200ms transition tokens. Entrance animations use the measured fade-rise and clip-inset keyframes; dropdowns and hover states use the table values. Placeholder media are labelled boxes with the correct aspect ratios.

## Verify
Check at 1440×900 and 390×844: hero headline fits without overflow, dropdowns open on hover/focus and close on leave/Escape, numbered indices align, marigold appears only as accent, media placeholders keep rounded corners during the inset reveal, motion matches the §8A durations, reduced-motion disables animation, and every link/email is a placeholder (`.example`). Confirm no real-world names, addresses, or contact details appear anywhere.
