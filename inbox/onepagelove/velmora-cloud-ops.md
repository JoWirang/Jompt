---
title: Velmora Cloud Operations
sourceUrl: https://xiztdevops.com/
siteType: Agency & Studio
author: tole
tags: cloud, agency, gradient, one-page, services
---

# Velmora Cloud Operations

## Role

You are a front-end developer building a single-page marketing site for Velmora, a fictional cloud-operations and platform-engineering agency. Recreate the layout, rhythm, typography scale, colour system, and motion behaviour described below with entirely fictional copy, people, clients, and contact details.

## Goal

Produce one long scrolling page that moves from a video-backed hero, through an about statement, a partner/why-us block with statistics, a sticky full-screen visual interlude, a twelve-item services grid, a gradient capability marquee, stacked case studies, client reviews, and a conversational contact form, ending in a partner-badge footer. The page should feel calm, pale, and premium, with very large light-weight headlines and slow, soft reveal motion.

## Rules

- Fictional content only: invented brand, clients, people, numbers, addresses, and prices. Contact links use `.example` domains only, for example `hello@velmora.example`.
- Media are labelled placeholder boxes or muted looping placeholder video areas; never hotlink real photography, logos, or client marks.
- No cookie banner, consent dialog, marketing popup, chat widget, or newsletter modal.
- Keep the palette to the measured colours in §1; do not add extra accent hues.
- Type is described by character only; use a clean humanist/grotesque sans stack, never a proprietary font name.
- Motion durations below are measured values; anything marked "not recorded" must be implemented with a tasteful default and never presented as measured.
- Respect reduced-motion preferences by disabling scroll reveals, marquee drift, and placeholder video autoplay.

# Replica Specification

## §1 Palette and type

Measured homepage palette, seven colours maximum:

- Near-black ink `#0f0f0f` — body text, headlines, dark circular buttons.
- White `#ffffff` — page background and fixed-header background once scrolled.
- Pale grey `#f6f7f8` — cards, review panels, partner tiles.
- Hero wash starting at `#f0f1f3` and deepening to a slightly darker cool grey — a soft vertical gradient behind the hero video.
- Pastel blue `#89a6d2`, lavender `#beb4dd`, and warm peach `#dec8b3` — used together, in that order, as the signature three-stop gradient for the capability panel, footer rule, and small highlights.

Type character: one light-to-regular grotesque sans throughout, tight line-height on display sizes (about 0.985–1.075), generous letter-spacing only on tiny uppercase eyebrow labels (about 0.485em at 12px). Display scale is dramatic: partner headline about 120px desktop, services and contact headlines about 90px, hero and about statements about 45px, section eyebrows 16–22px, body 16–18px, small print 12–14px. Headline weight stays regular, never bold; emphasis comes from size, opacity (some words at 30% opacity), and indent, not weight. Layout container: maximum width about 1540px, 40px inline padding on desktop, stepping down to 25px then 15px on smaller screens.

## Header and menu

A fixed transparent header sits over the hero: fictional wordmark on the left, a row of text navigation links and a burger control on the right. On scroll it gains a white background and a hairline bottom border, and its vertical padding tightens; background, padding, and the hairlines transition over 300ms ease. The burger is two short lines inside a box whose width transitions over 500ms ease; when the menu opens the lines move to centre and rotate to +45° and −45° to form a close cross, also 500ms ease. The open menu is a full-screen fixed overlay with a muted looping placeholder video background, a small widely-tracked uppercase eyebrow, and a vertical stack of very large navigation links with about 32px gaps, top padding around 230px.

Primary pill buttons ("Start a conversation" style) use a rolling-label hover: the label is duplicated in a clipped column and translates up by 100% on hover while a right-arrow slides in, and a circular fill behind the label scales up; all three parts transition transform over 400ms ease. A filled variant reverses the circle, scaling it to zero on hover.

## Hero

Full-viewport-feeling opening over the pale hero gradient, with a muted, looping, autoplaying placeholder video absolutely centred and covering the whole hero (object-fit cover, focal point slightly right of centre). Content sits above the video in the container: top padding about 117px. A 16px eyebrow names the practice area. Then a very large empty interval (the content block begins roughly 309px below the eyebrow on desktop) so the video breathes. The lower row splits: left column (max about 607px) holds a 12px uppercase widely-tracked kicker, a 45px statement headline with tight leading, and the pill call-to-action; right column holds a short supporting line ("automation within a few days" in spirit, fictional wording) and a scroll cue — a small down-arrow icon beside two stacked words, "Scroll / to explore" in fictional copy. A duplicated oversized slogan line ("Progress — At Every Turn" style, one word dimmed) appears as a graphic band at the hero foot. Hero video playback rate and any parallax on scroll: not recorded.

## About statement

White section, about 60px top and 100px bottom padding. A small section label runs vertically (writing-mode vertical, flipped) along the left edge on desktop and becomes a horizontal, half-opacity label above the text on small screens. The statement itself is a 45px paragraph, first line indented about 1.9em, with selected phrases dimmed to 30% opacity and the rest full ink. Words/lines start transparent and translated down, then settle to full opacity and zero offset with a 1000ms ease transition when the section enters the viewport. A circular arrow button (dark disc, white arrow) sits with the block; its entrance uses a springy 700ms cubic-bezier(0.62, 1.68, 0.73, 0.91) transition. An accompanying placeholder image panel also fades/slides over 1000ms ease.

## Partner / why-us and statistics

Section padding about 100px top, 72px bottom, overflow hidden. Eyebrow label, then the giant 120px headline built from split letters ("Your Partner" pattern) where each letter is an inline block starting 50px to the right and transparent, settling over 1000ms ease with per-letter delays stepping by 70ms; a following line asks why to choose the fictional agency, with one word dimmed. Three numbered reasons (01–03) list quality control, round-the-clock support, and certified experience, in fictional wording. Below, three pale-grey rounded tiles (40px radius, 20px padding) alternate direction: even tiles reverse column order so image and title swap. Tiles start scaled to 0.8 horizontally and pushed 125px down, settling to natural size over 1000ms ease transform; tile images transition transform over 1400ms ease, tile titles over 1000ms ease. A header button beside the headline starts transparent and offset, arriving with a 750ms ease transition delayed 500ms; eyebrow letter spans use 900ms ease, suptitle spans 750ms ease.

Statistics row: fictional figures for years in market, certified experts, completed projects, plus two review-platform rating badges shown as labelled placeholder boxes. The statistics wrapper starts translated down and transparent, settling over 1000ms ease when active; a small rotated arrow icon precedes the row. Exact count-up behaviour of the numerals: not recorded — do not claim a counting animation; a simple reveal is acceptable.

## Sticky visual interlude

A tall scroll runway about 400vh with a sticky full-width visual pinned below the header (sticky top about 72px, height viewport minus 72px, overflow hidden) containing a placeholder canvas/video area. As the visitor scrolls through the runway the visual stays pinned while its content changes; the precise scrub mapping, crossfade timing, and frame sequence are not recorded, so implement a gentle opacity/scale crossfade between three labelled placeholder scenes tied to scroll progress, and label it as an interpretation.

## Services grid

Section padding about 120px vertical. Eyebrow "how we can help you" in spirit, then a 90px split-letter headline ("Services We Offer" pattern) with an inline rounded placeholder image chip (about 1.09em wide, 0.74em tall, radius about 0.19em) embedded between the words. Letters start 25px right, horizontally squashed to zero, and transparent; they settle over 800ms ease, and the image chip rotates from −45° to 0° over 800ms ease. A supporting paragraph's spans reveal over 1000ms ease; the section button arrives over 800ms ease with a 500ms delay.

Below, a four-column grid (each item roughly a quarter width minus gutter) of twelve numbered services with fictional-but-generic names: cloud platforms, containers and orchestration, continuous delivery, configuration management, databases, messaging services, monitoring, infrastructure provisioning, web development, data analytics, cloud migration, and process automation. Each item has a hairline top rule that draws in from the left (scaleX 0 to 1, transform-origin left) over 1000ms ease, a title whose inner spans reveal over 1000ms ease, and a short tool list in small text revealing over 1000ms ease. Item top padding about 19px. Hover states for service items: not recorded.

## Gradient capability panel

A header row with a 22px suptitle preceded by a short 38.5px hairline, and a pill button on the right. Below, a large rounded panel (40px radius, about 60px vertical padding) filled with the signature gradient at 102 degrees (blue 7.34%, lavender 67.59%, peach 102.98%). Inside, two duplicated rows of capability phrases ("platform engineering", "data analytics consulting", "managed support", "security testing", "site reliability", and similar fictional-generic terms) drift as a marquee; the duplication implies a seamless loop, but marquee speed and direction timing are not recorded — use a slow linear loop and label it an interpretation. Panel and header button start at 50% scale and transparent, settling to full size and opacity over 1000ms ease; suptitle letters slide in from the side over the same reveal. A "View our cases" pill button anchors to the cases section.

## Cases

Section bottom padding about 100px. Oversized split-letter heading ("Our Cases" pattern). Case entries stack as sticky cards (each card sticky at top 0) so the next case slides over the previous. Each case shows an index number, a large title, a fictional client description, and expandable-looking sub-blocks labelled Challenge, Solution, and Functionality with short bullet lists; three fictional projects per flagship case are acceptable. Card title and text transition over 800ms ease, description paragraphs fade over 800ms ease, list items transition over 800ms ease, and index/logo fade over 1000ms ease. Arrow-down buttons toggle the detail blocks; exact expand/collapse timing beyond these transitions is not recorded. All client names, industries, and outcomes are invented; use labelled placeholder logo boxes.

## Reviews

Section padding about 75px vertical, overflow hidden. Eyebrow plus split-letter headline ("What Our Clients Say" pattern), letters revealing over 1000ms ease. Review cards sit in a row: pale-grey, 40px radius (32px then 26px at smaller widths), padding about 20px sides and 50px bottom, each with a star row, a short fictional quote, a placeholder portrait/logo box, a fictional name, role, company, and city. Cards start 100px to the right and transparent, settling over 700ms ease; card images transition over 800ms ease. Duplicate the set so the row can loop or scroll; carousel mechanics and autoplay timing are not recorded.

## Conversational contact form

Section padding about 75px top, 150px bottom. A 90px headline ("Hey! We are ready to consult you" in spirit) whose strong words start 40px down and transparent, settling over 1000ms ease with the second word delayed 200ms. The form reads as a sentence with inline fields: "My name is [first and last name] and I'm interested in [service name]. My project budget [chips: under 5k, 5–10k, 10–20k, 20–50k, over 50k in fictional currency]. Please contact me at [email]. Optionally, I'm sharing more: [project details]." Budget chips are selectable pills; form items change colour over 200ms ease, chip spans scale/fade in over 800ms ease, and inputs fade in over 1000ms ease with a 200ms delay. Inputs are borderless inline fields with placeholder text; the details field is a textarea. Submit is the rolling-label pill button. No real submission endpoint; on submit show a fictional confirmation message. Validation behaviour: not recorded.

## Footer

Footer wrapper padding about 50px top, 40px bottom, topped by a 2px hairline in translucent ink overlaid by a gradient segment covering about 41.45% of the width. Partner/certification badges appear as labelled placeholder boxes that scale from small and transparent to full over 800ms ease when the footer enters view. Contact column: fictional street address, fictional phone number, `hello@velmora.example`, and a social link placeholder. Bottom line: fictional copyright range and "All rights reserved."

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then impression. A rendered capture at desktop and mobile sizes confirmed the transition set below: the dominant measured durations were 1000ms, 800ms, 400ms, 750ms, 900ms, 300ms, 700ms, and 1400ms, all ease except the springy circular-button curve, with split-letter delays stepping in 70ms increments. No loader, spinner, or consent artifacts were present in the capture.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Scroll | Fixed header | Background white, border appears, padding tightens | 300ms | ease |
| Click | Burger lines | Move to centre, rotate ±45° into a cross; box width changes | 500ms | ease |
| Hover | Pill button label | Rolling label translates up 100%, arrow slides in, circle fill scales | 400ms | ease |
| Page change | Main layout | Opacity crossfade | 1000ms | ease |
| Scroll into view | About statement spans, image | Fade and rise to place | 1000ms | ease |
| Scroll into view | About circular button | Springy entrance | 700ms | cubic-bezier(0.62, 1.68, 0.73, 0.91) |
| Scroll into view | Split-letter headlines | Letters slide from +50px X, fade in, 70ms delay steps | 1000ms | ease |
| Scroll into view | Partner tiles | ScaleX 0.8 / +125px Y to natural | 1000ms | ease |
| Scroll into view | Partner tile images | Transform settle | 1400ms | ease |
| Scroll into view | Partner header button | Fade/rise, delayed | 750ms after 500ms delay | ease |
| Scroll into view | Statistics wrapper | Rise and fade | 1000ms | ease |
| Scroll into view | Services headline letters | From +25px X, scaleX 0, transparent | 800ms | ease |
| Scroll into view | Services headline image chip | Rotate −45° to 0° | 800ms | ease |
| Scroll into view | Service item top rules | scaleX 0 to 1 from left | 1000ms | ease |
| Scroll into view | Gradient panel and its button | Scale 0.5 and transparent to full | 1000ms | ease |
| Scroll into view | Case title/text, description, list items | Fade/settle | 800ms | ease |
| Scroll into view | Case index and logo | Fade | 1000ms | ease |
| Scroll into view | Review cards | From +100px X, transparent | 700ms | ease |
| Scroll into view | Review card images | Transform settle | 800ms | ease |
| Scroll into view | Contact headline words | From +40px Y, transparent; second word delayed 200ms | 1000ms | ease |
| Scroll into view | Contact inputs | Fade in, delayed 200ms | 1000ms | ease |
| Hover/focus | Contact form items and input text | Colour change | 200ms | ease |
| Scroll into view | Footer partner badges | Scale and fade in | 800ms | ease |
| Continuous | Capability marquee rows | Seamless horizontal drift | not recorded | not recorded |
| Scroll | Sticky interlude visual | Pinned scene change over 400vh runway | not recorded | not recorded |
| Continuous | Hero and menu placeholder video | Muted loop playback | not recorded | not recorded |

## Responsive

Measured breakpoints cluster at 1600, 1366, 1180, 1124, 991, 900, 800, 768, 656, 565, 465, 424, and 376px, plus a short-viewport rule at 600px height. Container padding steps 40px → 25px → 15px. Partner headline steps 120px → 90px → 80px → 11vw; hero title 45px → 40px → 7vw; services/contact headlines scale down from 90px; review card radius steps 40px → 32px → 26px and padding tightens; services grid columns widen per item as width shrinks and should collapse to two then one column on phones; partner tiles stack; the about label turns horizontal; hero right column wraps under the left and the large hero interval shrinks (content margin about 180px at mid widths). Both desktop (1440×900) and mobile (390×844) rendered captures succeeded and showed the same reveal system at both sizes, with the page growing taller on mobile as sections stack; intermediate widths between the measured breakpoints were not individually captured.

## What does not exist

No pricing table, no blog, no careers page, no login, no search, no language switcher, no cookie or consent banner, no chat widget, no newsletter modal, and no separate inner pages — everything lives on this one scrolling page with anchor navigation. No dark mode. No real client logos, photography, or video; all media are labelled placeholders.

## Build

Build as a single static page (semantic sections, one stylesheet, small vanilla script for IntersectionObserver reveals, menu toggle, case toggles, budget-chip selection, and the sticky interlude crossfade). Add the `animate`-style class when a section first enters the viewport so the measured transitions run once. Split-letter headlines are generated by wrapping each letter in a span with a 70ms per-letter delay step. Keep total distinct colours to the seven in §1. Ensure keyboard focus is visible on the burger, buttons, chips, and inputs, and that the menu traps focus while open and closes on Escape.

## Verify

Check at 1440×900 and 390×844: header turns white on scroll; burger becomes a cross and the overlay menu opens; hero video placeholder covers without stretching text; split letters settle once; service rules draw left to right; gradient panel scales in; case cards stack stickily; review cards slide in; contact sentence fields align inline and wrap cleanly on mobile; footer gradient rule covers roughly two-fifths of the width. Confirm no real brand names, domains, people, or client marks appear anywhere, all emails use `.example`, and every duration claimed as measured matches §8A.
