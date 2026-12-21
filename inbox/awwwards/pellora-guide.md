---
title: Pellora Guide
sourceUrl: https://about.centra.com/
siteType: Fashion & Beauty
author: tole
tags: black, condensed-type, manifesto, fashion-commerce, pill-nav
---

# Pellora Guide

## Role

You are a front-end developer building a two-view brand-guide site for Pellora, a fictional commerce platform built exclusively for fashion labels. The whole experience is a confident black poster that happens to scroll: a floating pill header, an enormous condensed headline asking and answering its own question, a sixty-second preview panel, a teaser for thirteen and a half facts, a wall of client names, one large testimonial, and a footer dominated by the brand name set at architectural scale. A second view carries the full facts list with a spoken-word chapter index and a static player bar. Everything is fictional — brand, labels, people, and copy — and nothing outside this prompt may be added: no pricing, no feature matrix, no blog, no form fields, no chat widget.

## Goal

One self-contained page holding two stacked views, homepage first and facts page second, that reads instantly as a manifesto rather than a product site. The first viewport is almost entirely the headline. Black ground, white type, pill-shaped controls, and centred single-column composition carry the entire identity; there is no photography to lean on, only labelled placeholder panels where media belongs. A visitor should leave remembering the question-and-answer headline, the thirteen-and-a-half device, and the closing joke that the company is not a cult.

## Rules

- Use only the fictional brand, label names, people, and copy written in this prompt.
- Keep the palette to the six measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, placeholder fills, and focus rings. Tints are described in words and mixed from those six colours only.
- Motion must follow the measured values in the motion table. Rendered timings outrank stylesheet values, which outrank script literals. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, the hero headline and every section appear fully settled at once, the pointer image trail never runs, and scrolling is ordinary and instant.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@pellora.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: sixty-second founder preview film".
- The preview panel and the audio player bar are static representations only. No video plays, no audio plays, and no media file is loaded.
- No banner, popup, newsletter prompt, consent strip, or chat widget appears anywhere on either view.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Black #000: the page ground on both views, and text on white pills.
- White #fff: headlines, body text, pill fills, and the hand-drawn outline word on the facts view.
- Near-black panel #191919: raised panels, the player bar surface, and quiet section separation on the black ground.
- Panel grey #252525: the preview-film placeholder panel and the logo-wall cell ground where a cell needs lifting from black.
- Muted grey #787878: small secondary text, chapter durations, captions, and footer meta lines.
- Pale grey #c8c8c8: hairline rules, outlined pill borders, and secondary text that must stay clearly readable on black.

The site is monochrome by conviction. Colour appears nowhere in the interface itself; where client logos would carry their own colours in a real build, this build sets the label names as plain white text, so the wall stays black and white. Placeholder panels are flat panel grey with white label text. Do not introduce an accent colour to "lift" a section — the restraint is the brand.

Typography by character only, never by name. Headlines are a very bold, tall, condensed grotesque sans, set tight with minimal line height, uppercase or title case at poster scale; the hero headline is fluid and enormous, roughly clamp(72px, 17vw, 280px), so the two words fill most of the first viewport width. Sub-headings, nav labels, and pill labels are a plain bold grotesque sans at small sizes with tight leading. Body copy is a plain regular grotesque sans near 16 to 18 px with generous line height, centred in a narrow measure. One word on the facts view breaks the system: the brand name inside the facts headline is drawn as a loose hand-sketched bubble outline, white stroke on black, slightly wobbly as if marker-drawn; reproduce it as an outlined display word with an irregular hand-drawn feel, never as filled type. Corners are fully round on every pill and button, and square or nearly square everywhere else; panels may take a very small radius, nothing soft or card-like.

## Header

A slim header floats over the black ground in three parts and stays visible as the page scrolls. On the left, a small wordmark group reading ".pellora | pellora.example" in bold sans, white, the domain half quieter than the name half. In the exact centre, a black pill with a pale hairline border containing three nav links in small bold sans, white: "Pellora Preview in 60 sec", "13 ½ Pellora Facts", and "Labels on Pellora", separated by generous padding rather than dividers. On the right, a solid white pill reading "Get a demo" in black bold sans. The three centre links anchor to the preview section, the facts teaser, and the label wall on the homepage; the demo pill is a mail link to hello@pellora.example and opens no form. On narrow screens the centre pill drops below the wordmark row or compresses to its three short labels, but the wordmark and the demo pill stay on the first line and never overlap. The header arrives filled and settled; any brief faint or outlined state during load was observed only as an impression and its timing is not recorded, so do not stage a fill-in sequence.

## Hero

The hero fills the first viewport, black edge to edge, centred. The headline is two words at poster scale: "Pellora? Pellora!" — question, then answer, same word twice, set in the tall condensed sans so the line spans nearly the full width and dominates the screen. Beneath it, in plain sans, the subtitle: "The definitive guide to the commerce platform for fashion." Beneath that, a centred row of controls: a solid white pill "Get a demo", then three outlined pills "Pellora Preview in 60 sec", "13 ½ Pellora Facts", and "Labels on Pellora", anchoring to their sections. A final quiet line under the controls reads "pellora.example" in muted grey. There is no hero image, no product screenshot, no scroll cue, and no statistics row; the headline is the imagery.

One playful behaviour belongs to this hero: as the pointer moves across the headline on a fine-pointer device, small fashion-editorial image cards trail behind the cursor, each scaling and fading in, lingering, then fading out, spaced along the pointer path. The cards are labelled placeholder panels in this build — "Placeholder: editorial lookbook frame" — in panel grey with white labels, small enough to read as clippings rather than a gallery. Their measured timing is in the motion table. The trail never runs on touch devices, never under reduced motion, and never blocks the controls beneath it. The headline itself is presented settled; a fast fade-and-scale entrance was seen on load, but no element-specific timing was recorded for it, so either present it settled or fade it plainly with no invented duration — never stage a letter-by-letter reveal, because none was verified.

## Preview section

Below the hero, centred, sits the preview block. Its heading reads "Pellora Preview in 60 sec — 60 seconds with our founder." Under it, a wide sixteen-by-nine placeholder panel in panel grey labelled "Placeholder: sixty-second founder preview film", with a centred white circular play button carrying a black triangle and a small duration chip reading "1:00" in a corner. The panel is inert: activating it does nothing in this build, because no film is supplied and none may be embedded or hot-linked.

Under the panel, three short feature statements stack in the centred column, each a bold line with a plain supporting line where given. First: "Meet the platform" over "Pellora is a headless commerce platform built exclusively for fashion labels." Second, standing alone at larger size: "Global, from day one." Third, also standing alone: "Built for fashion, not adapted to it." Keep the rhythm sparse — large gaps, no icons, no cards, no columns. The confidence comes from whitespace on black.

## Facts teaser

The next section teases the facts view. Its heading reads "13 ½ Pellora Facts — Fashion labels keep switching to Pellora for a reason. Here are 13 ½ of them." set in the condensed sans at section scale. Beneath it, an outlined pill link "Read all 13 ½ facts" anchors to the facts view further down the page. Beneath that, the first three facts are listed as a numbered stack in large bold sans, each on its own line with its number in muted grey: "1 — The Pellora lore." then "2 — Pellora is for fashion." then "3 — We are just built different (than any other platform)." The list stops at three on purpose; the remaining ten and a half live on the facts view, and the teaser must not summarise or preview them.

## Label wall

A section headed "Labels on Pellora" in condensed section type presents the client wall: a centred grid of fictional fashion label names set as plain white wordmarks in bold sans, varied slightly in weight and case so the wall feels like logos rather than a list, on the black ground with hairline separation only where needed. The names, in order, are: VELDT, Marisol Kane, NORTH LOOM, Atelier Brum, KOVA, Sable & Rue, OSTARA, Fenwick Grey, LUMIÈRE NOIR, Casa Verano, BRYN, Halden Studio, MIREILLE, Tomo Works, ALDER & ASH, Petit Marché, RONDO, Isolde, VANTAGE ROW, and Noor Atelier. Twenty names, no links, no hover cards, no case-study captions. On desktop the grid runs four or five names across; on mobile it collapses to two across without shrinking the names below comfortable reading size. The wall appears as one settled block; a staggered sequence was impressionistically noticed on scroll but never measured, so do not invent a stagger — present it settled, or reveal it plainly with no claimed timing.

## Testimonial

One testimonial section follows, centred and quiet. A single large quote in the condensed sans, white, spanning most of the column width: "We stopped fighting our platform and started dressing it. Pellora is the first system that feels like it was cut for fashion, not altered to fit." Beneath it, attribution in small muted sans: "Mara Lindqvist, Head of Digital, VELDT". No portrait, no logo, no star rating, no carousel, and no second quote. The section earns its place by scale and isolation, with deep black space above and below.

## Footer

The homepage closes with a footer that is mostly typography. The word "PELLORA" spans the full width in the tall condensed sans, white, cropped by nothing, at the largest size the viewport allows. Beneath it, centred, the line "We are not a cult. Promise." in plain sans. Beneath that, a quiet meta row in muted grey: "Back to top ↑" as an anchor returning to the hero, and "Copenhagen / Paris / Seoul" naming the fictional studio cities. No sitemap columns, no social icons, no legal paragraph beyond a single small line if needed, and no newsletter field. The joke and the giant wordmark are the footer.

## Facts view

The second view begins below the homepage in the same page, on the same black ground, with the same floating header above it. Its headline reads "13 ½ facts about PELLORA", with the final word rendered as the loose hand-drawn bubble outline described in the type section — white marker stroke, slightly irregular, unmistakably sketched next to the clean condensed type of the rest of the line. Under it, the intro: "What sets Pellora apart from those other commerce platforms? You have come to the right place." Then a smaller bold line: "A necessary introduction."

Next comes a spoken-word chapter index, presented as a list of four chapters with number, speaker, role, and duration in tabular rows separated by hairlines: "1 — June Okafor, Chief Brand Officer, 17:42"; "2 — Theo Marchetti, VP of Partnerships and Expansion, 16:26"; "3 — Priya Raman, Customer Support Lead, 17:35"; "4 — Alba Sørensen, Marketing Director, 19:41". Durations sit right-aligned in muted grey. The rows are inert text; selecting one changes nothing in this build.

Then the facts themselves, a numbered stack of large bold headings in the condensed sans, each with generous space around it, in this order: "1. It started with a spreadsheet and a grudge." "2. Pellora is for fashion, only fashion, always fashion." "3. We are just built different (than any other platform)." "4. We are not just an e-commerce platform." "5. Our vision: be the number-one operating system for the world's fashion labels." "6. Drops, not catalogues, are the unit of fashion." "7. Your storefront should load like a runway light cue." "8. We do not do themes." "9. Returns are a fitting room, not a failure." "10. Think of us as your margin bodyguard." "11. Markets are a setting, not a project." "12. The roadmap is public and the comments are open." "13. Support answers from people who have run a stockroom." And finally, set slightly apart as the punchline: "13 ½. No, we are not a cult." No body paragraphs are specified under the headings; the headings carry the view, and inventing supporting essays would dilute the poster rhythm.

At the bottom of the facts view sits a static player bar: a near-black panel spanning the column width with a white circular play button, the current chapter shown as "June Okafor — Chief Brand Officer", a time readout "0:00", a thin progress track in pale grey with no fill, and a speed label "1x" at the right end. It is a representation only — no audio loads, the button toggles nothing audible, and the readout never advances. Label it for assistive technology as a placeholder player.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. Delays are part of the effect where listed. Anything marked not recorded must stay still or change state plainly; do not invent a value for it. Rendered capture at desktop and mobile sizes confirmed the link and button transitions below on the mobile pass; the desktop pass produced no started CSS animations, because the page's larger movements are script-driven rather than stylesheet-driven, so those movements keep their script-literal or not-recorded status honestly.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / focus | Nav links, pill buttons, and text links | Colour, background colour, border colour, and outline width ease together; the only hover feedback, with no movement or scaling | 300 ms | ease |
| Pointer move | Hero headline image trail cards | Each card fades and scales in from nothing at the pointer position, spaced along the path with smoothing | 400 ms in | power2 |
| Pointer move | Hero headline image trail cards | Each card fades out after lingering, beginning one second after it appears | 800 ms out, delay 1000 ms | power2 |
| Page load | Hero headline | Fast fade-and-scale entrance, under about a second by impression; no element-specific timing recorded | not recorded | not recorded |
| Page load | Floating header pills | Pills briefly faint or outlined before filling in on first load; timing not recorded, build filled and settled | not recorded | not recorded |
| Scroll | Sections as they arrive | Fade-and-rise into view, fast, under about a second by impression; no element-specific timing recorded | not recorded | not recorded |
| Scroll | Label wall and section headings | Appear in sequence by impression; no rule or timing recorded, build settled | not recorded | not recorded |
| Activate | Preview film panel | No film is supplied or played in this build; panel stays static | not recorded | not recorded |
| Activate | Facts player bar | No audio is supplied or played in this build; bar stays static | not recorded | not recorded |

The image trail's spacing behaviour is part of its character: cards spawn only after the pointer has travelled a clear distance from the last card, and their positions ease toward the pointer with heavy smoothing rather than snapping to it, which is what makes the trail feel like drifting clippings instead of a stampede. Implement that feel with the measured in and out timings above; do not add rotation, physics, or click behaviour to the cards, because none was verified. Equally, do not borrow generic framework transition values for the hero, header, or section reveals: those entrances were seen but never pinned to an element, and an honest settled build is closer to the reference than an invented one.

## Responsive

The layout was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844. At desktop size the page is a long centred column, roughly six thousand pixels tall, with the headline filling the first screen and the label wall spreading four to five names across. At mobile size the same column compresses to roughly four thousand pixels: the headline still spans the width across its two words, the control pills wrap onto successive lines, the label wall drops to two names across, the chapter rows keep number, speaker, and duration on one line by truncating the role if necessary, and the player bar keeps its play button, name, readout, and speed label without overlap. The 300 ms link and button transitions were confirmed rendered on the mobile pass, so they apply at every width; the pointer image trail is a fine-pointer enhancement only and must be absent on touch. Preserve the hierarchy at every width: header wordmark and demo pill on the first line, headline dominant, sections in the same order, footer wordmark full-bleed. Exact small-screen spacing, headline line breaks, and wall cell sizes beyond those rendered observations were not verified; make conservative choices that keep the order above, avoid horizontal scrolling at 390 px wide, and do not claim pixel-level small-screen fidelity.

## What does not exist

- No pricing, plans, feature matrix, comparison table, or return-on-investment calculator.
- No product screenshots, dashboard mockups, or integration logos.
- No blog, newsroom, careers page, or press section.
- No contact form, demo form, newsletter field, or chat widget; the demo pill is a mail link only.
- No real photography, real client logos, real people, or external media; labelled placeholders and fictional names only.
- No playable video and no playable audio; the preview panel and player bar are static representations.
- No carousel, slider, accordion, tab set, or modal anywhere on either view.
- No accent colour, gradient wash, or light-mode section; the page is black and white throughout.
- No banner, popup, or consent strip.
- No additional facts beyond the thirteen and a half, and no body essays under the fact headings.

## Build

One self-contained page with semantic landmarks: a header, a main region holding the homepage sections in order, a second labelled region for the facts view, and a footer. Custom properties for the six measured colours, fluid clamp sizing for the poster headlines, and transform and opacity for all animation. The centre nav pill and hero control pills are real anchors; the demo pill is a mail link; the preview panel and player bar are labelled static figures, not buttons that pretend to play media. The image trail is an enhancement layered over the hero that never intercepts clicks, is removed entirely under reduced motion and on touch, and leaves the headline fully readable with scripting disabled. Every placeholder carries a text alternative, every control is keyboard reachable with a visible pale focus outline, and the page works with scripting disabled as a settled black poster with both views readable in sequence.

## Verify

Check the finished page against this prompt: black ground edge to edge on both views; floating three-part header with wordmark, centred bordered nav pill, and white demo pill; hero headline "Pellora? Pellora!" at poster scale with subtitle, four control pills, and quiet domain line; pointer image trail of labelled placeholder cards easing in over 400 ms and out over 800 ms after a one-second linger, absent on touch and under reduced motion; preview section with inert labelled film panel, play button, duration chip, and the three feature statements; facts teaser listing exactly three numbered facts with a pill link to the facts view; label wall of the twenty fictional names as plain white wordmarks; single large testimonial with fictional attribution; footer with full-width PELLORA wordmark, the not-a-cult line, back-to-top anchor, and studio cities; facts view with hand-drawn outline brand word, intro lines, four-chapter spoken-word index, thirteen and a half fact headings ending in the punchline, and a static labelled player bar; link and button colour transitions at 300 ms ease and no other invented timings; only the six measured hex values anywhere; no external media, no real brand or people names, no addresses other than .example; reduced-motion mode showing everything settled with no trail; and a 390 px wide layout with no horizontal scrolling, wrapping pills, two-across label wall, and both views fully readable.
