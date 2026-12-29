---
title: Aurora Wingworks — Electrifying Regional Flight
sourceUrl: https://www.heartaerospace.com
siteType: Landing Page
author: tole
tags: aviation, electric-aircraft, video-hero, editorial, investors
---

# Aurora Wingworks — Electrifying Regional Flight

## Role
You are a front-end developer building a single-page marketing site for a fictional maker of hybrid-electric regional aircraft. The page is quiet, editorial and mostly monochrome: full-bleed film, one enormous model wordmark, two short benefit pillars, and two investor logo walls above a black footer. All names, copy, logos and imagery are invented placeholders.

## Goal
Recreate the feeling of a confident deep-tech company homepage. A visitor lands on a full-viewport muted looping film of an aircraft in the sky with one huge headline, scrolls into a sticky oversized model name with a top-down aircraft image gliding over a grey-to-white gradient, reads two paired image-and-text pillars about cost and climate, watches a second full-bleed film, then scans financial and strategic investor logo grids before a compact black footer.

## Rules
- All brand names, aircraft model names, investor names, addresses and copy are fictional. Use labelled placeholder boxes or simple inline SVG silhouettes for the aircraft, film posters and logos; never real artwork or real company marks.
- External links and any contact address use `.example` destinations only, e.g. `https://aurora-wingworks.example/contact` and `hello@aurora-wingworks.example`.
- Do not add a cookie banner, consent dialog, newsletter popup, pricing table, booking flow, accounts or checkout.
- Motion values come only from the Motion Table in §8A; where it says "not recorded", choose a tasteful equivalent without claiming a measured duration.
- Videos are muted, looping and inline, with a visible play/pause badge; honour reduced-motion preferences by pausing autoplay and the sticky glide.
- Keep every control keyboard reachable with a visible focus ring, and keep headline text legible over film with a soft bottom gradient.

# Replica Specification

## §1 Palette and type
Measured palette (seven values maximum): white `#ffffff` for light sections, pure black `#000000` for the footer and primary text, near-black ink `#0a0c0f` for header text on light, slate secondary text `#444a55`, light grey section fill `#f5f5f5`, muted violet-grey `#716e85` at the top of the model gradient, and a deep blue accent `#001489` used sparingly for links and small highlights. Type is a neo-grotesque sans in two cuts: a display cut for headlines and the giant wordmark, and a text cut for navigation, body and footer. The hero headline is clamp(40px, 9vw, 132px) with line-height 1; the model wordmark is clamp(80px, 34vw, 1000px), cropped by the viewport edges. Body copy sits around 16–18px with line-height about 1.55. Corners are square throughout: images, logo cells and buttons have no radius. Layout width caps near 1280px with generous side padding (about 80–96px on desktop).

## §2 Header
A fixed top bar, 80px tall on desktop, transparent-to-solid as it passes over light and dark sections, with a small wordmark logo on the left (about 120×40px) and a right-aligned text nav: Mission, Company, Prototype, AW-36, Newsroom, Careers, Media bank, Contact. Nav links are plain text, no pills or underlines at rest. The header hides on scroll down and returns on scroll up. On mobile the nav collapses behind a two-line hamburger button that opens a full-screen overlay menu. A "Skip to content" link is the first focusable element.

## §3 Hero film
A 100svh section with a full-bleed muted looping film (16:9 source, poster frame of the aircraft in flight) and a bottom gradient darkening from transparent to the violet-grey of the next section, so the two sections melt together. Bottom-left sits the single H1, "Electrifying regional air travel", in white display type across two or three lines. Top-right, below the header, a small circular badge with a dot and the label "Play video" toggles to "Pause video" while the film runs; clicking it pauses or resumes the film. No subheading, no call-to-action button, no scroll indicator.

## §4 Model wordmark slide
Directly under the hero, a tall section with a vertical gradient from violet-grey at the top to white at about 65% height. Inside, a sticky block pinned just below the header holds the model name "AW-36" in gigantic white display letters that overflow both viewport edges, with a large top-down aircraft image (twin nacelles, straight wing) centred over the letters. As the visitor scrolls, the sticky composition holds while the gradient lightens beneath it, then releases into the next section. The aircraft image is the only colour and detail; there is no copy in this section.

## §5 Benefit pillars
A white editorial section with two stacked rows. Each row pairs a 600×400px image (front view of the aircraft in row one, side view in row two) with a short pillar: a bold title and one sentence. Row one: "Cost" — "A fundamentally lower-cost model for aviation." Row two: "Climate" — "Zero CO₂ emissions on all-electric routes." Images and text alternate sides between rows on desktop and stack on mobile. No buttons, stats or cards; whitespace does the work.

## §6 Full-bleed film
A second edge-to-edge muted looping film, autoplaying when in view, with the same small dot-and-label play/pause badge in its top-right corner. No headline or caption overlays it; it acts as a breathing pause between the pillars and the investor walls.

## §7 Investor logo walls and footer
Two white sections, each with a bold heading, one short paragraph and a logo grid. "Financial investors" — "Top venture investors bring long-term, mission-aligned capital focused on electrification, reindustrialization, and decarbonization." — followed by a grid of fictional fund wordmarks. "Strategic investors" — "Leading airlines are both investors and early customers, while industry leaders provide capital, technical expertise, and strategic support." — followed by a second grid of fictional airline and industry wordmarks. Logo cells are large (about 350×140px on desktop), logos render in muted greyscale and gain contrast on hover. The footer is black with three columns: Navigation (the eight nav links plus Privacy and Cookie policy as plain text links), Follow (LinkedIn, Instagram, Facebook, X as text links to `.example` destinations), and Address (a fictional street address in three lines). A bottom bar carries the small logo left and "© 2026 Aurora Wingworks" right.

## §8A Motion Table
Evidence order: CDP capture first, then measured CSS, then JS literals, then live observation. Unobserved motion is "not recorded"; no duration is invented.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Scroll down / up | Fixed header | Translates out of view / returns | 300ms | ease | CDP (desktop + mobile) |
| Hover | Header nav link | Opacity shift | 150ms | ease | CDP desktop |
| Hover | Investor logo image | Filter contrast shift | 200ms | ease | CDP (desktop + mobile) |
| Hover | Footer link / social link | Colour shift | 200ms | ease | CDP mobile |
| Tap hamburger (mobile) | Mobile menu overlay | Fade/slide in | 200ms | ease | CDP mobile + CSS |
| Page load | Hero film | Muted autoplay loop | not recorded | not recorded | Live / markup |
| Scroll | Sticky wordmark + aircraft | Sticky hold over lightening gradient | not recorded | not recorded | CSS sticky + live |
| Click play badge | Hero / full-bleed film | Pause / resume, label swap | not recorded | not recorded | Live |
| Hover | Buttons and links (general) | Background / colour / border shift | 150–200ms | ease | CSS |
| Route change | Page loader bar | Width fill then fade | 150ms / 300ms | ease | CDP mobile (loader artefact; optional) |

No scroll-triggered reveal animations, parallax libraries or entrance choreography were recorded for the pillar rows or logo grids; do not add staggered fades and claim they were measured.

## Responsive
Breakpoints measured in CSS cluster at 1440, 1280, 1024, 768, 430, 425, 375 and 320px. At 390×844 the header shrinks, the hamburger replaces the nav, the hero headline drops toward its 40px floor, the wordmark still overflows the edges, pillar rows stack image-over-text, and logo cells shrink to roughly half-width so two sit per row. Page height measured about 6407px at 1440×900 and about 5221px at 390×844. Keep side padding fluid below 768px and never let the giant wordmark cause horizontal scrolling (clip it with overflow hidden on its section).

## What does not exist
No cookie or consent banner, no popup, no pricing, no seat booking, no specs table, no range/payload figures, no testimonial carousel, no news cards on the homepage, no newsletter form, no chat widget, and no dark-mode toggle. The homepage carries no statistics band and no call-to-action buttons beyond the two film play badges and the nav.

## Build
Build one static page: semantic header/nav/main/footer, two `<video>` elements with poster placeholders, inline SVG or labelled placeholder boxes for the aircraft views and every logo, and CSS custom properties for the seven palette values. Implement the header hide-on-scroll with a small scroll listener toggling a class, the sticky wordmark with `position: sticky`, and the play badges toggling their film and label. No framework or animation library is required; vanilla CSS transitions cover every measured motion.

## Verify
Check at 1440×900 and 390×844: hero fills the viewport with the headline bottom-left and badge top-right; scrolling hides then reveals the header; the wordmark section sticks, lightens and releases without horizontal scroll; both pillar rows and both logo grids render with fictional names only; footer columns collapse cleanly on mobile; play badges pause and resume each film; keyboard focus reaches skip link, nav, hamburger and badges in order; reduced-motion stops autoplay. Confirm no real brand, model or investor name appears anywhere, and every external link ends in `.example`.
