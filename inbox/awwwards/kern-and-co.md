---
title: Kern & Co
sourceUrl: https://thebranx.com
siteType: Agency & Studio
author: tole
tags: branding, agency, yellow, serif, startups
---

# Kern & Co

## Role

You are a front-end developer building a two-view website for Kern & Co, a fictional branding studio for ambitious software startups. Build a bright homepage and a work view exactly as specified: white top bar, saturated yellow hero with an elegant dark serif headline, a brand collage, a looping logo strip, a nine-project grid, a manifesto, a large client logo grid, testimonials, news, a closing question, and a dark footer with studio statistics. Add nothing that is not specified.

## Goal

A confident editorial agency site selling clarity: complex technology as memorable brands, proved by project cards with funding figures, a client wall, and testimonials. The work view opens with a case carousel, then repeats the grid, testimonials, news, and footer. All media is labelled placeholders; load nothing external.

## Rules

- Use only the fictional brand, clients, people, figures, and copy written in this prompt.
- Keep the light theme throughout. A theme toggle may appear in the top bar as a visual control, but no dark palette is specified, so do not invent one.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- Respect reduced-motion preferences: show reveals settled, pause the logo strip, and keep every card readable without hover.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@kern-and-co.example.
- Placeholder boxes carry a short label, for example "Placeholder: case frame for Plumewing" or "Placeholder: portrait of Ana Serra".

# Replica Specification

## §1 Palette and type

Use these measured colours as the main palette, and no other strong colours:

- Hero yellow #fff085: the full hero background and selected highlights.
- Near-black #050608: headline and body text, the footer ground, and dark panels.
- White #fff: the top bar, page background, and cards.
- Vivid blue #122ff7: the accent dot, small links, and interactive highlights.
- Pale grey #f2f2f4: quiet panels, dividers, and secondary surfaces.
- Warm orange #de8637 and fresh green #51e08a: small accents inside imagery placeholders only.

Typography by character only: hero headline and large statements in an elegant high-contrast serif, large and tight; headings, navigation, and buttons in a clean medium grotesque; body copy in a regular grotesque; eyebrows, tags, and statistics in small uppercase grotesque with wide spacing. Sizes run from small labels to display sizes of five to six times the base, fluidly clamped. Cards are gently rounded, buttons fully round, and the yellow hero meets the white page at a straight edge.

## Top bar

A white bar holds the wordmark "Kern & Co" on the left with a small blue accent dot, centre links reading Services, Work, Lab, and Company, a theme toggle shown as a small circular control, and a dark pill button reading "Start a project" on the right. Navigation items open a dropdown panel with rows of links; on small screens a burger button opens the same panel. The bar hides by sliding up while scrolling down and returns on scroll up. Panel, label, and burger-icon motion uses the measured timings in the table.

## Hero

The hero is a full-width yellow field. A small uppercase eyebrow reads "Brand studio for software teams". The serif headline reads "The branding studio for ambitious software startups", with words rising one by one. Beneath it, the subline reads "We turn tangled technology into brands people remember." A dark pill button invites the visitor to start a project. To the right or below, a collage of labelled placeholder panels suggests recent brand work: a deep blue panel, a white panel with a large serif initial, a pale grey panel, and a small orange-accent panel, each labelled as a placeholder. Small tags under the headline name the specialisms, for example Strategy, Naming, Identity, and Digital, fading in with a stagger. A looping strip of fictional client names runs along the bottom edge of the hero; its loop duration is not recorded, so move it slowly and pause it for reduced motion, or present it as a static row.

## Project grid

Nine project cards in a three-column grid on desktop. Each card shows a labelled case-frame placeholder, a fictional client name, a one-line description, a sector tag, and a funding figure. The fictional projects are: Plumewing, developer tools, $64M raised; Novapay, payments, $120M raised; Careloop, health software, $38M raised; Gridwise, energy data, $52M raised; Talkyard, voice artificial intelligence, $27M raised; SecureNest, security, $81M raised; Fleetmind, logistics, $44M raised; Studybee, education, $19M raised; and Claimly, insurance, $73M raised. Hovering a card is a definite effect: the card background deepens, the logo area changes colour, and an arrow, a stage label, and the case frame fade in together at the measured hover timing. Cards reveal on scroll as tiles with the measured stagger, and the same grid repeats on the work view.

## Manifesto

A wide white block carries a large serif statement: "Good technology deserves a name people can say, a look people can spot, and a story people can repeat." A short paragraph follows about naming, identity, and launch support for technical founders, ending with an underlined link reading "How we work" pointing to a .example address. Statement words reveal with the word-by-word motion.

## Client logo grid

A heading reads "Trusted by 140+ ambitious brands". Below it, a neat grid of labelled logo placeholders carries fictional names in varied wordmark styles: Plumewing, Novapay, Careloop, Gridwise, Talkyard, SecureNest, Fleetmind, Studybee, Claimly, Harbor Health, Northwind, and Bluepeak. The grid is quiet, mostly near-black names on white and pale grey, with the blue dot appearing once as an accent.

## Services strip

A row of service tiles links to the studio offers: Brand strategy, Naming, Visual identity, Web design, and Launch support. Each tile has a title, a resting description that changes colour on hover, and an arrow that shifts at the measured timing, while the tile background warms gently. These tiles double as jump links to the matching sections.

## Testimonials

Three testimonial cards quote fictional founders. Ana Serra of Plumewing praises a name and identity that finally matched the product. Jonas Feld of Gridwise describes a launch that investors understood in one meeting. Priya Nair of Careloop credits the studio with a brand patients trusted on sight. Each card has a portrait placeholder, the quote, the name, and the role. Cards reveal on scroll and need no hover effect.

## News and insights

Three article cards with labelled cover placeholders carry fictional headlines: "Naming a product nobody can pronounce yet", "What investors actually read in a deck", and "A calmer way to launch in public". Each card shows a category tag, a date, and a reading-time label, and links to a .example address.

## Closing question

A yellow or white closing block asks, in large serif, "Ready to leave ordinary behind?" with a dark pill button reading "Start a project" and the contact address hello@kern-and-co.example beneath it.

## Footer

A near-black footer holds columns of links for Services, Sectors, and Company, a row of language labels, and a statistics band: founded 2020, 140+ brands, $640M+ raised by clients, and a 4.9 average rating. Footer links change colour on hover at the measured timing. A small line repeats the studio name and the fictional city of Alderport.

## Work view

The second view opens with a case-study carousel. The first case is Plumewing: a large labelled case-frame placeholder, the client name in serif, a short paragraph about renaming a developer platform, sector and funding tags, and previous and next controls with a thin progress bar. The progress-bar fill duration is not recorded; show the bar in a settled state rather than inventing a dwell time. Below the carousel, repeat the nine-project grid, testimonials, news, closing question, and footer from the homepage. Case hero sweep, fade, and cue motion from the measured stylesheet values is listed in the table; apply it only to this opening case block.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, which are marked as measured stylesheet rows.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load or scroll | Headline and statement words | Each word rises and sharpens, opacity and filter settling, delay 35 ms per word | 800 ms transform, 650 ms opacity and filter | cubic-bezier(0.16, 1, 0.3, 1) transform, cubic-bezier(0.4, 0, 0.2, 1) opacity and filter |
| Load or scroll | Large display words | Slower word rise, delays 0 ms and 55 ms observed | 1100 ms transform, 900 ms opacity and filter | cubic-bezier(0.16, 1, 0.3, 1) transform, cubic-bezier(0.4, 0, 0.2, 1) opacity and filter |
| Scroll | Project and content tiles | Tiles rise, opacity settling, delays staggered 160 ms, 240 ms, 320 ms, 400 ms | 1000 ms transform, 800 ms opacity | cubic-bezier(0.16, 1, 0.3, 1) transform, cubic-bezier(0.4, 0, 0.2, 1) opacity |
| Load or scroll | Hero tags | Tags fade in, delays 0 ms, 90 ms, 180 ms, 270 ms | 400 ms opacity | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll | Lead paragraph and service rows | Rise from translateY 24 px to rest | not recorded | not recorded |
| Hover | Project card | Card and logo background change; arrow, stage label, and case frame fade in | 600 ms background and opacity | cubic-bezier(0.65, 0, 0.35, 1) |
| Hover | Service tile | Background warms, arrow shifts, resting description changes colour | 500 ms | cubic-bezier(0.4, 0, 0.2, 1), arrow cubic-bezier(0.16, 1, 0.3, 1) |
| Hover | Navigation links, logo, call to action, theme toggle | Background colour change | 220 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll | Top bar | Slides up out of view and returns | 220 ms transform | cubic-bezier(0.4, 0, 0.2, 1) |
| Click or hover | Navigation panel and sub-panel | Panel expands by grid rows while fading | 400 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Navigation panel labels | Label shifts and changes colour | 400 ms transform and colour | cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Burger icon paths | Paths translate and rotate into a close mark | 120 ms translate, 220 ms rotate | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Footer links | Colour change | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Language items | Colour change | 220 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Outline buttons | Background and colour change | 120 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Pointer move | Cursor cell motif | Cell scales from half size and fades | 120 ms and 220 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Auto | Decorative canvas motif | Canvas fades and settles at reduced scale | 220 ms opacity, 400 ms transform | cubic-bezier(0.4, 0, 0.2, 1), transform cubic-bezier(0.16, 1, 0.3, 1) |
| Auto | Logo strip | Names loop horizontally | not recorded | not recorded |
| Load | Hero layer, measured stylesheet | Layer rises | 800 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Load | Hero title and card, measured stylesheet | Title rises after 300 ms, card rises after 400 ms | 800 ms | not recorded |
| Auto | Hero body swap, measured stylesheet | Rotating hero text swaps | 600 ms | not recorded |
| Load | Case hero, measured stylesheet | Sweep and fade after 250 ms delay | 1800 ms sweep, 1400 ms fade | not recorded |
| Auto | Case hero cue, measured stylesheet | Cue pulses after 2000 ms delay, looping | 2400 ms | not recorded |
| Auto | Case gallery progress bar | Bar fills across the dwell | not recorded | not recorded |
| Auto | Lab progress bar, measured stylesheet | Bar fills, default value | 9000 ms | linear |
| Scroll | Lab feature, measured stylesheet | Feature rises | 400 ms | not recorded |
| Scroll | Images, measured stylesheet | Images rise | 1100 ms | cubic-bezier(0.76, 0, 0.24, 1) |
| Hover | Sign note, measured stylesheet | Note appears | 400 ms | not recorded |
| Hover | Pixel-check cells, measured stylesheet | Cell and on-state change | 220 ms and 120 ms | not recorded |
| Load | Media, measured stylesheet | Media fades in, looping placeholder pulse | 1200 ms | not recorded |
| Auto | Blinking elements, measured stylesheet | Opacity blinks to zero at midpoint | 2400 ms loop | not recorded |

## Responsive

The design was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844. At the mobile size, the burger button, expanding navigation panel and sub-panel, word and tile reveals, tag stagger, and project-card hover values were observed in rendered form; treat hover as tap or focus on touch screens. Measured stylesheet breakpoints sit at 1024 px and 768 px, with hover-only and reduced-motion variants. Below those widths, stack the hero collage under the headline, collapse the project grid and logo grid to fewer columns, keep the statistics band wrapping, and keep the closing question large. Exact mobile spacing and card order beyond those observations were not verified; preserve the section order and hierarchy, and do not claim pixel-level mobile fidelity.

## What does not exist

- No dark theme; the toggle is a visual control only in this build.
- No shop, pricing table, booking flow, or account area.
- No real photography, logos, portraits, or external media; placeholders only.
- No invented loop duration for the logo strip and no invented dwell for the case progress bar.
- No additional projects, testimonials, or statistics beyond the fictional sets above.

## Build

Two views sharing header and footer, semantic landmarks, sections in order. Custom properties for the measured palette, fluid clamp serif display type, transform and opacity for animation. Word reveals via word spans at the measured delay; tile reveals via intersection observer at the measured stagger; navigation panel as an expanding grid-rows region, keyboard-operable. Visible focus states; card hover also on focus.

## Verify

Check the finished site against this prompt: yellow hero with dark serif headline and word-by-word rise; nine project cards with fictional names and funding figures; card hover fading arrow, stage label, and frame in 600 ms; manifesto, 140+ logo grid, services strip, testimonials, news, closing question, and dark footer with statistics; work view opening on the Plumewing carousel; no external media, no real brand names, no addresses other than .example; reduced-motion mode settled; and a 390 px layout with working burger panel and no horizontal scrolling.
