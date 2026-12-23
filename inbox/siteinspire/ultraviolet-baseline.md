---
title: Ultraviolet Baseline
sourceUrl: https://nclud.com/
siteType: Agency & Studio
author: tole
tags: creative-agency, bold-typography, violet-green, client-list, mouse-parallax
---

# Ultraviolet Baseline

## Role

You are a front-end developer building a one-page homepage for Ultraviolet Baseline, a fictional strategic creative agency. The page is blunt, oversized and typographic: a sticky navigation bar over a full-height photographic hero, a right-shifted manifesto column, three rows of paired work imagery, a huge inline client-name list, and a saturated violet footer. There are no cards, no rounded panels, no testimonials, no statistics band and no contact form on this page.

## Goal

Recreate the confrontational agency feel: black and white ground planes interrupted by electric violet and acid green, enormous bold grotesque type set on a rigid multi-column grid, monospace labels, and imagery treated as labelled placeholder boxes. Motion is sparse and mechanical — a short navigation background fade, a stepped typewriter reveal on a section label, and mouse-driven parallax layers inside the hero. Everything else changes instantly on hover.

## Rules

- Use only the fictional copy, names and labels given here. Every link is inert, pointing to an in-page anchor or an address ending in .example; the only email form allowed is hello@ultraviolet-baseline.example.
- Represent every photograph with a labelled placeholder box stating what the image would show. Do not embed, hotlink or generate real media.
- Do not add a cookie or consent banner, search, filters, a newsletter form, social feeds, chat, pricing or extra sections.
- Keep corners square everywhere except where a radius is explicitly specified below.
- Use only the measured motion values in §8A. Where a duration is marked not recorded, do not invent one.

# Replica Specification

## §1 Palette and type

Measured colours, and the only hex values to use: electric violet #ac2eff for the logo block, client names and footer ground; acid green #1ff042 for hover states, capability links and diagonal accents; black #000 for the hero ground, label blocks and scrolled navigation; white #fff for text on dark grounds; pale grey #eee for light hover fills; and mid grey #ddd for hairline borders where needed. Body copy on the light ground is black; text over the hero and footer is white, with footer address text at half-opacity white.

Type is a tight, bold grotesque sans-serif for everything except labels and the footer address, which use a monospace face. Headlines are weight 700 with letter-spacing around -0.01em and line-height 1. The root font size scales with viewport width on desktop, so the whole grid breathes with the window. Key sizes: hero statement about 3.25em, hero title about 4.5em, section headings about 5em, large body paragraphs about 1.8em with line-height 1.5, client names about 4em, navigation links about 1.15em, and monospace labels at 1em uppercase with letter-spacing of 1ch. Layout sits on a 23-column grid of equal tracks with 4rem page padding on desktop.

## §2 Navigation

A sticky bar pinned slightly above the viewport top so it compresses as the page scrolls, transparent over the hero and turning solid black once the page has scrolled. At the left, a square violet logo block about 4rem across containing a simple white geometric mark as a labelled placeholder; on hover the block turns acid green. Three bold white links sit far to the right, widely separated on the grid: "What we do", "What we're about" and "Work with us". Each link is bottom-aligned in its cell, crossed at mid-height by a thin white horizontal rule. On hover, a 2px acid-green border frames the link cell and a diagonal acid-green stripe, rotated about 18 degrees, appears across it. Link text carries a soft dark shadow so it stays legible over imagery.

## §3 Hero

A full-height header, at least the viewport height minus the navigation allowance, on a black ground with a cover-sized photographic placeholder labelled "Hero photograph — studio team at work, duotone treatment". Two extra copies of that placeholder layer sit above the base image at reduced opacity, one scaled larger and one with a hard-light blend, and both drift in opposite directions as the mouse moves, producing a shallow parallax. Content is left-aligned across roughly the first thirteen grid columns: first a bold statement at about 3.25em, "Bold is our starting point. Strange is our first step. And radical is only where we begin.", then below it the agency title at about 4.5em, "Ultraviolet Baseline — A Creative Agency." No button, no scroll cue and no supporting paragraph appear in the hero.

## §4 Manifesto and capabilities

Below the hero, on white, a small square placeholder image floats at the left on desktop and is hidden on mobile. The text column starts around the ninth grid column and runs to the right edge. Three large paragraphs at about 1.8em read, in fictionalised form: the studio is a strategic creative agency that elevates brands, discovering and analysing before bringing ideas to life; it dissects where clients are and plots where they want to be, integrating senior specialists in strategy, user experience, design and development from inception to completion and beyond; and together with clients it produces work that gets results. Inline words for the agency, brands and each discipline are links without underlines. A final line lists five capability links — Strategy, Branding, User Experience, Design, Development — in acid green, underlined, weight 800, separated by bold multiplication signs.

## §5 Selected work

A monospace section label, white uppercase text on a black block with wide letter-spacing, reads "Who we work with" and reveals with the stepped typewriter effect in §8A when it enters the viewport. Beneath it, three rows each hold two large linked placeholder boxes side by side, each about 90 percent of its half-row width, labelled generically, for example "Placeholder — retail website redesign", "Placeholder — finance platform redesign", "Placeholder — electric vehicle campaign", "Placeholder — tool brand campaign", "Placeholder — science institute identity" and "Placeholder — democracy fund website". No captions, dates, categories or descriptions accompany the imagery.

## §6 Client list

A left-aligned column occupying roughly the first seventeen grid columns contains one continuous inline list of about twenty-eight fictional client names set at about 4em, weight 700, in electric violet, each name followed by a full stop and flowing like a paragraph across multiple lines. Invent neutral names in the same spirit, such as Northwind, Helios Bank, Orbital, Fernway, Kite Motors, Atlas Games, Bluefin, Summit Radio, Paperplane, Civic Trust and similar. Some names are links and some are plain text, with no visual distinction until hover, when the trailing full stop or link turns acid green.

## §7 Footer

A tall violet footer, about 52rem high and capped at 72 percent of viewport height, with 4rem padding. A huge bold white heading across the left columns reads "We push. We make you nervous. We get results." followed by an underlined link, "Let's get to work." At the bottom, a monospace uppercase address block at half-opacity white, separated by a hairline top border, lists navigation links (Home, Work, About, Capabilities, Sketchbook, Contact), two fictional city links such as "North City, NC" and "Harbor City, NY", and a services line naming branding, user experience, digital strategy, design, creative and website development agencies. Items are separated by multiplication signs and line breaks, never by columns or icons.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Scroll away from top, and back | Sticky navigation bar | Background colour fades between transparent and black | 150 ms | linear | Rendered capture, desktop and mobile |
| Section label enters viewport | Monospace "Who we work with" label overlay | Black overlay steps rightward one character width at a time, revealing the text like a teletype, after a 1000 ms delay, filling forwards | 3000 ms | step-end / steps(1) per keyframe | Rendered capture, desktop and mobile |
| Mouse move over page | Two hero placeholder layers | Layers translate in opposite directions proportional to cursor offset from viewport centre, scaled 1.4 and 1.2, opacities 0.25 and 0.4 | not recorded — direct cursor tracking | not recorded | Stylesheet and script |
| Hover | Logo block | Background swaps violet to acid green | not recorded | not recorded | Stylesheet |
| Hover | Navigation links | Acid-green border and diagonal stripe appear | not recorded | not recorded | Stylesheet |
| Hover | Capability and client links | Colour shifts to acid green | not recorded | not recorded | Stylesheet |

No other animation is specified. In particular there is no glitch headline, no blinking clock, no loader and no scroll-triggered fade for body copy.

## Responsive

At widths of 812px and below, the base font size steps up for legibility, every grid child spans the full width, the hero minimum height drops to about 38vh, multi-column text collapses to one column, and footer links stack as blocks. At 768px and below the grotesque display face falls back to a plain system sans-serif. At 767px and below the small floating manifesto image is hidden. The navigation links remain visible in a single row on mobile rather than collapsing into a menu button; the client list and work placeholders simply wrap and stack full-width.

## What does not exist

No cookie or consent banner, no menu button or overlay menu, no search, no contact form, no newsletter signup, no testimonial or statistics band, no logo wall of images, no video, no carousel, no pricing, no blog list, no social icons and no copyright line. The work rows have no captions. The hero has no call-to-action button.

## Build

Build one self-contained page with semantic header, nav, main, section and footer elements, a 23-track grid on desktop, the sticky navigation with scroll-state background, the layered hero placeholders with mouse parallax, an intersection-observer trigger for the teletype label, and inert .example links throughout. Keep all imagery as labelled placeholder boxes with the duotone treatment suggested by flat violet and green overlays.

## Verify

Check at desktop and mobile widths that: the navigation turns black on scroll with the 150 ms fade; the section label reveals in discrete character steps over 3000 ms after its delay; hero layers drift opposite each other with the mouse; hover states show the green border, diagonal stripe and colour swaps; the client list flows as one violet paragraph; the footer is violet with the monospace address block; and no banner, form, menu button or extra section appears anywhere.
