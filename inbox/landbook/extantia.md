---
title: Verdant Forge Capital — Industries, Rebuilt
sourceUrl: https://extantia.com
siteType: Finance
author: tole
tags: climate-venture, corporate, hero-video, orange-marquee, editorial
---

# Verdant Forge Capital — Industries, Rebuilt

## Role

You are a senior front-end engineer rebuilding a single-page climate venture-capital homepage as a faithful visual and interaction replica. Every name, headline, story, person, and link below is fictional; build exactly this fictional version, not any real company.

## Goal

Recreate a bold, editorial investor homepage: a fixed black navigation bar with hover dropdown panels, a full-bleed looping hero video under a huge off-white headline, a black mission banner, a bright orange announcement marquee, a black stories section with image cards, a second full-bleed video band, a scattered photo gallery that flies together on scroll, a black team/careers block, and a pale footer. The page should feel oversized, confident, and print-like, with tight display type and almost no decorative chrome.

## Rules

- Single homepage only; no sub-pages, search, login, forms, or checkout.
- Use only the fictional copy and placeholder links given here. Placeholder destinations use the `.example` domain only, for example `https://verdant-forge.example/about`.
- Do not add a cookie banner, consent dialog, newsletter popup, chat widget, or any marketing overlay.
- Images and video are placeholders: use muted industrial, factory, energy, and team photography from `https://images.example/` style placeholder sources, or CSS/SVG stand-ins with the same aspect ratios. Never hotlink a real brand asset.
- Motion timings must match the Motion Table; where it says "not recorded", do not invent a duration.
- Keep the layout usable with keyboard focus visible and honour `prefers-reduced-motion` by disabling the marquee, fly-in gallery, and headline stepping.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum:

- Warm off-white, page and card background, light text on black: `#ecebe3`
- Signal orange, marquee, pill buttons, icon accents: `#fd5300`
- Black, navigation, hero banner, stories and team sections: `#000000`
- Dark olive green, secondary section accents and borders: `#45432e`
- Pale leaf green, soft graphic accents: `#bfdaa4`
- Pale yellow, occasional graphic accent: `#fbf69a`
- Deep petrol blue, occasional graphic accent: `#263940`

Type: a custom grotesque display family in three cuts — an Extra/Bold cut for headlines, a Book cut for medium text and navigation, and a SemiLight cut for body and buttons — with Impact, then generic sans-serif, as fallbacks. Body text is 1rem, weight 300, line-height 1. The hero headline uses the Extra cut at weight 700, letter-spacing about -2.7px, line-height 87%, sized with a fluid clamp starting at 2.8125rem and growing with viewport width. Section headlines use the same Extra cut, weight 700, line-height about 103%, fluid from 2.5rem. Medium intro text uses the Book cut, fluid from 1.25rem, line-height 112%. Navigation links are 0.9rem Book. Pill buttons are uppercase, 0.875rem, letter-spacing -0.2px. Page side padding is 2.5rem on desktop; the content container caps at 80rem and centres.

## §2 Fixed navigation

A fixed black bar, 3.75rem tall, sits above everything, with 2.5rem side padding. Left: a simple wordmark "Verdant Forge" in off-white. Right of centre: five text links — About, Strategy, Pioneers, Stories, Careers. On desktop (992px and up), hovering a link opens a full-width black dropdown panel directly under the bar: the panel height animates from 0 to 20.1875rem (30rem on screens 2100px and wider) with a 150ms hover-in delay. Inside, a large medium headline on the left (for example "Industries rebuilt, for good." under About, "The future belongs to the brave." under Strategy, "All-in on a cleaner future." under Pioneers) and a vertical stack of sub-links on the right (Who we are / Mission / Journey / Team; Approach / Principles / Work with us; Pioneers / Portfolio; and so on). Sub-links start invisible, shifted up 10px, and fade/slide in staggered; the hovered sub-link stays off-white while its siblings dim to grey, and its small circular arrow icon grows and slides. On smaller screens the links collapse behind a menu button at the top right; opening it shows a full-screen black menu whose link rows fade and rise in staggered.

## §3 Hero video and mission banner

The hero is 83vh tall, overflow hidden, filled edge-to-edge by a muted, looping, autoplaying background video of heavy industry being rebuilt — furnaces, robotics, wind hardware — object-fit cover, anchored to the top. Over it, absolutely positioned 9.25rem from the top and 2.5rem from the sides, an enormous off-white headline in two lines: "Industries," then "Rebuilt." On scroll into view the headline arrives in three instant horizontal steps from off-canvas right (see Motion Table), giving a stuttered, poster-like entrance. Directly beneath the video, a black banner 17vh tall holds a small lowercase label "mission" and one medium-size paragraph: "We back founders finding new paths to growth, for good. Rebuilt industries make a faster, cheaper, cleaner future." Keep generous empty black space around that text; nothing else lives in the banner.

## §4 Orange announcement marquee

A 4rem-tall signal-orange strip, overflow clipped, carries an endless horizontal marquee of announcement links separated by wide gaps (96px between slides): items such as "Annual gathering 2026", "The other climate gap", "New investment: Northloop Robotics", "New investment: HelioGrid". Text is black, single line, never wrapping. The strip moves at a constant linear speed, loops seamlessly, cannot be dragged, and does not pause on hover. External items carry a small pill button at their right end; internal items do not.

## §5 Stories

A black section with very large top padding (about 27vw), so the giant off-white headline "Stories" sits low with a decorative line-drawn graphic and a wide image overlapping the top right. Under it, a line of category filters — Reports, Deep dives, Announcements, Insights, News — and a grid of story cards with 2.5rem gaps; some cards span wider than others in an irregular editorial rhythm. Each card is a rounded (1.25rem) image with a dark gradient at its foot and an off-white content block below the image: a date, a small category label such as "1 · FINANCE", a two-line truncated title (invent titles about factory robotics, energy-transition finance, battery density, wildfire resilience, fertiliser decarbonisation), and a small circular arrow button. The content block is about 12vw tall with a 10rem minimum. Hovering a card scales its image to 1.05 inside the rounded mask. A centred orange pill button "All stories" closes the section. Behind the cards, several thin line drawings drift vertically at different rates as the section scrolls (parallax scrub), and one large outlined SVG drawing strokes itself in when the section is about 10% into the viewport.

## §6 Video band

A second full-bleed 16:9 muted looping video band (founders and factory floors), with centred off-white text overlaid near the top: a headline "Backing the founders changing industry." and below it an orange pill button labelled "Pioneers" with the circular arrow icon. The button icon reacts on hover: the circle scales to 1.1 while the arrow slides right; on press the arrow slides fully to the edge.

## §7 Team gallery and careers block

A pale section headed by a small label "THE TEAM" and a large headline "Get to know us.", with a small "about" pill button. Below, a 100vh stage holds four rounded (1.25rem) 3:2 photographs scattered at different positions and sizes — stage talks, team portraits, site visits. When the stage reaches the centre of the viewport, each photo fades in while flying in from a different direction (from lower-right, lower-left, upper-left, upper-right respectively) and settles into the collage; this plays once. Under the gallery, a black block with a mountain-silhouette edge carries off-white text: "Become part of the clean industrial revolution." plus a short paragraph inviting people who want work with real impact, for their career and the planet, to browse openings across the portfolio, and an orange "careers" pill button.

## §8 Footer

A pale off-white footer with 2rem vertical padding and very large vertical rhythm. Top area: link columns headed Links, Resources, and Connect (Media kit; Careers; Pitch us, Contact us, and two social links), set in grey with small headlines. Below, two small badge-like marks labelled "Recipient of" and "Signatory of", then a legal row: a copyright line for the fictional firm, and small links — Imprint and Privacy, ESG and SFDR, Investor Login. No newsletter field, no social icon row beyond the text links.

## §8A Motion Table

Evidence order: live capture first, then measured CSS, then measured script literals. Anything not observed is marked "not recorded".

| Trigger | Element / effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Hover nav link (desktop) | Dropdown panel height 0 → 20.1875rem, 150ms hover-in delay | 300ms | cubic-bezier(0.7, 0, 0.1, 1) | Live + CSS |
| Hover sub-link | Circular icon scales up (to 1.4 in menu, 1.1 on buttons); arrow slides right 32% → 20% | 200ms | ease-in-out | Live + CSS |
| Press sub-link / button | Arrow slides to 0% edge | 100ms | ease-in | CSS |
| Hover story card | Card image scale 1 → 1.05 | 300ms | cubic-bezier(0, 0, 0, 1) | Live + CSS |
| Continuous | Orange marquee wrapper translate, linear, looping, 96px slide gap | 4000ms per cycle step, 1ms autoplay delay | linear | Live + script |
| Hover external-link icon | Arrow moves from bottom-left to centre; press moves to top-right | 300ms | ease | CSS |
| Page navigation | Cross-page fade out / fade in (view transition) | 800ms | ease | CSS |
| Headline enters viewport (top 90%) | Headline jumps x: 100vw → 66vw → 33vw → 0 in instant steps; pause between steps | 0ms per step; pause not recorded | not recorded | Script |
| Hover nav link (desktop) | After 200ms, sub-links opacity 0 → 1, y -10px → 0, stagger amount 200ms; on leave, reverse | 300ms | power2-out in, power2-in out | Script |
| Open mobile menu | Link rows opacity 0 → 1, y -2rem → 0, delay 100ms, stagger amount 400ms / each 200ms; close reverses | 800ms | power1-out | Script |
| Icon group enters viewport (top 85%) | SVG paths fade in and flash through orange, then settle; stagger 100ms between icons | 100ms in, 100ms back after 100ms | not recorded | Script |
| Gallery reaches viewport centre, once | Four photos fade in while flying from (±200–400px, ±200–400px) offsets | 400ms fade, 1200ms move | power4-out (move) | Script |
| Scrolling through stories | Five line drawings parallax y between about -90px and +70px, scrubbed to scroll | not recorded (scrub) | power4-out | Script |
| Stories section 10% into viewport | Outlined SVG stroke draws in; arrow paths fade in | 2000ms | power2-out | Script |
| Hero / video band | Internal video motion, poster behaviour | not recorded | not recorded | — |

## Responsive

Breakpoints at 991px, 767px, and 479px. At 991px and below: side padding shrinks to 0.75rem, the navigation collapses to the menu button with a full-screen black menu, the hero headline moves to 0.75rem from the left, the mission banner becomes auto height with a 20vh minimum, the story grid becomes a single column, and the gallery stage becomes auto height with photos stacked in flow. Headline line-height tightens to 100% at 767px and below; medium text line-height rises to 120%. Fluid clamp type keeps headlines large but inside the viewport at 390px wide. The marquee, pill buttons, and card hover scale remain, with hover effects simply inert on touch.

## What does not exist

No cookie or consent banner, no popup or newsletter capture, no search, no login form, no pricing, no testimonial carousel, no logo wall, no statistics counters, no FAQ accordion, no contact form, no chat widget, and no second page. The only interactive elements are the navigation dropdowns / mobile menu, the marquee links, story cards and filters, and the pill buttons.

## Build

Build one static page with semantic landmarks (header/nav, main, sections, footer), CSS custom properties for the seven palette values, and a small script for the dropdown stagger, headline stepping, marquee loop, gallery fly-in, parallax drawings, and SVG stroke draw — a scroll-trigger library or plain IntersectionObserver plus CSS transitions are both acceptable if timings match the table. Videos are muted, looping, playsinline, with poster fallbacks. Keep all copy fictional as specified and all links on `.example` placeholders.

## Verify

Check at 1440×900 and 390×844: the fixed bar and dropdown heights, hero at 83vh with the banner beneath, the orange marquee looping without a visible seam or drag, story cards in an irregular grid on desktop and one column on mobile with image zoom on hover, the gallery photos flying in once, and the footer legal row. Confirm no consent banner or popup appears, no real brand name or asset is used, timings match the Motion Table, and reduced-motion mode stills the marquee and fly-ins.
