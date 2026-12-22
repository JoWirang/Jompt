---
title: Cassian Rue Portfolio
sourceUrl: https://flayks.com/
siteType: Portfolio
author: tole
tags: portfolio, art direction, interactive design, case studies, dark editorial
---

# Cassian Rue Portfolio

## Role

You are a senior front-end designer and creative developer building a single-page portfolio for a fictional independent art director and digital designer. Work like a design-studio engineer who also codes: oversized condensed display type, a deep green ground that changes mood as the visitor scrolls, project case studies presented as immersive slide decks rather than a thumbnail grid, and motion that is measured, eased, and purposeful. Every colour, size, and timing in this specification is intentional; follow it closely instead of improvising a generic portfolio template with cards in rows.

## Goal

Build one long scrolling page for Cassian Rue, a fictional senior independent designer working worldwide with studios and brands. The page must open with a monumental two-line title naming the discipline, a short positioning paragraph, and a small availability status. It then presents nine full case studies, each with a large title, a one-line subtitle, a paragraph or two of story, a numbered slide deck of placeholder media with a video-style progress control, and a single outbound-style call to action. After the work comes a studio co-founding interlude, a skills and services section split between creative and development columns, a recognition wall of award counts, a long client roster in two columns, and a closing contact section with an enormous invitation headline, an email address, social links, location and availability lines, and a schedule-a-call pill. A fixed wordmark, a fixed section tracker on wide screens, and a floating reach-out pill keep orientation throughout. The visitor should feel they are walking through a dark, warm, gallery-like universe rather than browsing a resume.

## Rules

- Invented content only: the designer name, project names, clients, places, figures, and copy in this brief are fictional. Use them exactly as written; do not substitute real people, real studios, real brands, or real contact details.
- Use only the measured colours listed in section 1, at most seven distinct hex values in the whole build. Do not add gradients with new hues, coloured shadows, or extra accent colours.
- Describe type by character only: a tall condensed grotesque for display lines and a clean geometric-humanist sans for text. Do not load or name any proprietary typeface; system fallbacks with similar proportions are acceptable.
- All imagery and video are labelled placeholder boxes with descriptive captions inside them, for example a box reading "Placeholder: programmable-data dashboard floating over a dark backdrop". Never hotlink photographs, posters, or screencasts.
- Email and external links use a .example address or domain only, such as hello@cassianrue.example. Never use a real domain for mail or outbound links.
- No cookie banner, consent bar, newsletter pop-up, chat widget, age gate, or loading overlay that blocks reading.
- Motion must respect a reduced-motion preference: when the visitor prefers reduced motion, show every element in its final state immediately, stop looping animation, and make slide decks advance instantly without parallax.
- Interactive elements need visible focus states and proper button semantics. Slide controls, the section tracker, and the reach-out pill must be operable by keyboard, and slide position must be announced politely to assistive technology.
- Keep the page a single self-contained document. No external fonts, libraries, trackers, or media are required for it to read correctly.
- Smooth scrolling may soften anchor jumps, but the page must remain fully usable with ordinary native scrolling and must never trap the visitor in a pinned sequence they cannot leave.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum:

- Deep bottle green `#00381c` — the primary page ground, the opening atmosphere, and text on pale surfaces.
- Warm peach cream `#ffe0ce` — the main text colour on green, hairline borders at reduced opacity, and pale panels.
- Coral salmon `#ff8370` — the secondary accent: status dot, small labels, hover states, and one highlighted word at a time.
- Soft violet `#d1adff` — the accent for card outlines, recognition figures, and occasional project details.
- Electric aqua `#55f9ff` — a rare spark used for a single detail, link underline, or progress fill; never a background field.
- Warm charcoal `#272221` — the alternate dark ground that fades in behind later sections and the footer mood.
- Pale sand `#f6e9d9` — a quieter cream for secondary paragraphs, captions, and the lightest placeholder boxes.

Type character: two families only. Display lines use a tall, condensed grotesque with tight letter-spacing, uppercase or title case, and a line-height near 0.8 so stacked lines nearly touch; individual letters may lean into an italic axis as they reveal. Text uses a clean sans at an 18 pixel base with a 1.2 line-height. Micro-labels are uppercase, small, and widely tracked, roughly 13 to 16 pixels. The fluid display scale is extreme: the hero title runs from about 64 pixels on a phone to several hundred pixels on a wide screen, project titles sit in the 64 to 128 pixel range, section titles in the 56 to 96 pixel range, and the closing headline is again monumental. Content sits in a centred column no wider than about 1800 pixels, with side margins of 20 pixels on phones growing to a fluid 32 to 64 pixels on wide screens, a six-column grid on small screens and twelve columns from tablet width up, and gutters of 16 to 20 pixels. Corners are mostly small: 4, 6, or 10 pixel radii on cards and media, fully round pills and dots, and occasional asymmetric corners on decorative shapes. Vertical rhythm is generous, with section spacing steps roughly from 56 to 240 pixels depending on viewport width.

## Fixed chrome: wordmark, section tracker, reach-out pill

A wordmark sits fixed at the top left, drawn as bold condensed letters rather than an image, starting large over the hero and shrinking to a compact mark once the visitor scrolls past the introduction; the shrink is a transform transition, not a layout jump. On wide screens a vertical section tracker floats at the left edge, listing Intro, Work, Skills, Recognition, Clients, and Contact in small uppercase labels; the active item is fully opaque with its label visible, past items dim, and upcoming items sit quieter still, and clicking an item smooth-scrolls to that section. On phones the tracker is hidden. A reach-out pill floats at the bottom right: a small circular rotating badge with curved text around an arrow, beside a label reading "Available for new projects" and a contact prompt. It slides up into view after the introduction, stays while scrolling, and links to the contact section. A tiny pulsing dot beside the availability text beats gently on a four-second loop. Behind everything, a fixed background layer cross-fades between the deep green ground and the warm charcoal ground as sections change, so the page mood shifts without any section owning a hard-edged background block.

## Introduction

The introduction fills at least the first viewport. At the top, a small status row reads "Currently in a northern studio city (CET)" on one side and "Available for new projects" with the pulsing dot on the other, with a plain "Contact" link. The headline is two enormous condensed lines, "Art Dir–ector" over "& Digital Designer", with the ampersand and a hyphen treated as graphic punctuation and individual letters kerned tightly, some letters sliding or leaning as the title settles. Beneath it, a lead paragraph at large text size: "I am Cassian Rue, a senior independent designer working worldwide with studios and brands, creating bold visual universes and crafting interactive experiences." A second, smaller paragraph follows: "Bridging high-end design with interactive and technical rigour to solve problems and elevate every detail from the initial concept to the final execution." A row of small portrait-style placeholder cards fans near the headline, tilting in three dimensions on hover, each labelled as a placeholder portrait or studio snapshot. The word "Designer" appears twice as a quiet repeated label framing the section. Nothing else competes: no statistics, no logo strip, no scroll arrow button.

## Work: nine case studies

The work section is a sequence of nine case studies, each occupying roughly a full screen or more, separated by generous space rather than rules or cards. Every case study follows the same anatomy. A huge condensed project title, a one-line subtitle in coral or violet, one or two paragraphs of story at reading size, a credit line in small uppercase naming collaborators in fictional terms, an optional row of award notes in small type, and a single text call to action with an arrow, such as "Visit website", "Discover website", "Explore the houses", or "Feel the vibe", pointing at a .example address. The media is a slide deck: a large rounded placeholder stage showing one slide at a time, with a poster slide first, then a run of labelled placeholder slides, numbered dot or numeral controls beneath, and a video-style control bar with a play or pause icon, a time readout starting at 0:00, and a thin progress track that fills as the deck auto-advances. Slides cross-fade and drift with a slight parallax; the incoming slide scales and settles while the outgoing one dims. A soft shadow-card treatment lifts the stage from the ground. Behind each case study, a large illustrative background placeholder sits at low opacity and parallaxes slowly as the visitor scrolls, tinted toward that project's mood but always within the seven-colour palette.

The nine fictional projects, in order, are: first, "Lumen Ledger", subtitled "Fun and striking programmable data", about making data programmable rather than merely stored, with a mischievous rule-breaking brand personality and six slides. Second, "Atelier Brume", subtitled "Refined showcase for elegant set design", a minimalist portfolio for a production designer working across film, beauty, and luxury, with five slides. Third, "Northbeam Compute", subtitled "Vibrant platform for machine resources", about affordable on-demand computing with bold branding, six slides. Fourth, "The Alder Journey", subtitled "An ode to nature and technology", a narrative walk through a forest that asks visitors to slow down, with award notes reading "3x international design gallery, 1x interactive honour, 1x craft award" and a call to action "Live the experience". Fifth, "Forge and Field", subtitled "Elevating metalwork artistry", elegant refined branding for metal and wood craft, five slides. Sixth, "Strideform", subtitled "Elevated footwear, refined performance", an editorial redesign of a shoe store with stronger typography, two slides, and a note that it was featured in design galleries. Seventh, "Houses of Light", subtitled "A photography and travel journey", a personal project documenting homes with character, colourful branding, unconventional navigation, six slides, and the call to action "Explore the houses". Eighth, "Velvet Static", subtitled "Welcome to your new favourite noise", a quirky warped graphic universe for an electronic music project with a continuous floating television motif, and the call to action "Feel the vibe". Ninth, "Barrow and Vale", subtitled "A minimal yet innovative portfolio", a creative studio site built on an infinite grid concept with smooth interactions. After the ninth, a closing line invites the visitor to "Discover more work on" a fictional curation profile, with the words split across two lines and an arrow.

## Studio interlude

Between work and skills, a single centred panel introduces a co-founded boutique studio. The copy reads, in substance: for projects with broader ambitions, the designer co-founded a small studio bridging two continents, blending design culture and modern technology to turn campaigns, film, and digital craft into full-scale, multi-sensory brand universes. A single call to action, "Explore the studio", sits beneath, and a wide placeholder box labelled as a studio showreel still anchors the panel. The panel is quieter than the case studies: no slide deck, no progress bar, just type, one link, and one image placeholder, so it reads as a breath before the skills section.

## Skills and services

The skills section opens with a huge two-line title, "Skills &" over "Services", letters revealing with the same leaning-letter treatment as the hero. Two columns follow. The first, headed "Creative", lists Art Direction, Concept, Web Design, Product Design, UX/UI Design, Mobile Design, Animation and Interactions, and Photography, each row separated by a hairline and flipping or rolling its label on hover. The second, headed "Development", opens with a paragraph: "I design with a developer's perspective and code with a designer's eye, building interactive interfaces across modern front-end stacks." Beneath it, a stack list in small uppercase: HTML/CSS, JavaScript and TypeScript, component frameworks, animation libraries, and headless content systems, described generically rather than by product name. Decorative outlined shapes — circles, ellipses, and rectangles in violet — draw themselves in with a stroke animation as the section enters, and a three-dimensional flip card motif echoes the portrait cards from the introduction. On phones the two columns stack, creative first.

## Recognition

The recognition section title is another monumental condensed word, "Recog–nition", split across lines with the hyphen as punctuation. A lead paragraph states that the work has been recognised, featured, and awarded throughout the industry for attention to detail and production quality. Below, a grid of ten award cells, each showing a large count such as "1X" or "3X" in display type above a small uppercase label naming a fictional honour: international design gallery, interactive honour, design index, webby-style honour, craft award, gallery of the day, land-book style index, creative coding showcase, communication arts feature, and mindsparkle-style curation. Cells are separated by hairlines, counts may pulse subtly or flip on hover, and the whole grid reveals in a stagger as it enters the viewport. No real award logos or badges are drawn; type alone carries the section.

## Clients

The clients section title is the single huge word "Clients". A lead paragraph reads, in substance: for over a decade, ambitious brands, technology companies, renowned studios, and institutions have trusted this practice to bring their digital visions to life without compromise. The roster is a two-column list of about twenty-eight rows; each row shows a fictional client or studio name in uppercase on the left and a small type-and-place label on the right, such as "Studio (USA)", "Agency (FR)", "Brand (CH)", "Football Club (FR)", "Institution", "Bank (FR)", or "AI platform". Names are invented in the same spirit: Northbeam Studio, Antinomy-like fictional studios, harbour agencies, a watch brand, a wine estate, a football club, a media house, a car marque, a crypto ledger, a blockchain network, cultural institutions, a city authority, a museum, a tourism board, a bank, and a tennis federation, all clearly fictional. Rows flip their name label on hover with a rolling three-dimensional effect, and hairlines separate rows. On phones the list collapses to one column with the type label beneath each name.

## Contact and footer

The contact section closes the page on the charcoal ground. Its headline is three monumental lines, "Step into a bold" over "new universe", with letters leaning as they reveal. A paragraph follows: "From concept to production. Whether it is for a collaboration, an interactive website, or a complete digital universe. Reach out and tell me what you are building." The email address hello@cassianrue.example appears large, with a hover underline sweep. A row of text links follows: Design curation, Photos, LinkedIn-style profile, short-form social, and photo social, each labelled generically and pointing at .example addresses. The status lines repeat: "Currently in a northern studio city (CET)" and "Available for new projects" with the pulsing dot. A pill button reading "Schedule a call" sits prominently, and the rotating circular badge from the reach-out pill returns at larger size, turning slowly on a sixty-second loop. The footer proper is minimal: the wordmark, a copyright line with the fictional name and year, and a back-to-top link. There is no form, no map, and no newsletter field.

## §8A Motion Table

Timings below are measured values only, in priority order: live capture first, then stylesheet values, then script literals. Anything not observed is written as not recorded rather than estimated. Excluded from this table: consent or cookie controls (none were clicked and none are replicated), loading spinners, skeleton screens, and zero-duration transitions, which were discarded as non-motion. Repeated identical transitions fired many times during scrolling and hovering are listed once at their measured duration.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load and scroll | Background placeholder image behind each case study | Transform parallax drift | 400 ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Scroll into view | Section tracker label | Opacity fade | 300 ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Scroll into view | Wordmark and small labels | Transform settle | 300 ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Slide change | Case-study slide stage | Transform slide and scale settle | 750 ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Slide change and hover | Shadow-card media placeholder | Transform long settle | 1200 ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Hover | Portrait and flip cards | Transform three-dimensional flip | 1000 ms | cubic-bezier(0.76, 0, 0.24, 1) |
| Scroll into view | Monumental title letters | Transform rise with italic lean, staggered | 2000 ms | cubic-bezier(0.76, 0, 0.24, 1) |
| Scroll into view | Title letter stagger step | Delay between letters | 150 ms | not recorded |
| Scroll into view | Typewriter label characters | Opacity step-in | 200 ms | irregular ease, exact curve not recorded |
| Scroll into view | Hero and contact blocks | Opacity and transform long reveal | 1600 ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Scroll into view | Case-study content slide | Transform settle | 850 ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Hover | Client and skill row labels | Colour, background, and border colour shift | 300 ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Hover | Links and calls to action | Colour shift | 400 ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Scroll into view | Reach-out pill | Opacity and transform slide-up | 800 ms | cubic-bezier(0.76, 0, 0.24, 1) |
| Scroll into view | Decorative outlined shapes | Stroke draw-in | 1750 ms | cubic-bezier(0.76, 0, 0.24, 1) |
| Ambient loop | Availability dot | Pulse scale and inset shadow | 4000 ms | cubic-bezier(0.76, 0, 0.24, 1) per keyframe |
| Ambient loop | Rotating circular badge | Full rotation | 4000 ms | linear |
| Ambient loop | Large rotating emblem in contact | Slow counter-rotation | 60000 ms | linear |
| Scroll into view | Jump-cut letter reveal | Stepped visibility cut | 10 ms | steps, count per letter |
| Anchor click | Smooth scroll to section | Eased scroll travel | 1600 ms | not recorded |
| Slide deck auto-advance | Progress track fill | Linear progress | not recorded | linear |
| Hover | Project title | Colour shift | 600 ms | cubic-bezier(0.76, 0, 0.24, 1) |
| Section change | Fixed background layer | Opacity cross-fade between grounds | 500 ms | not recorded |

## Responsive

At wide widths, around 1440 pixels and above, the twelve-column grid, side margins near 64 pixels, vertical section tracker, and the largest display sizes apply, and case-study media stages are wide with the story text in a narrower column beside or above them. From about 992 pixels the two-column skills and clients layouts hold, while below that the contact title wraps and centres. From 768 pixels the grid becomes twelve columns with 20 pixel gutters; below 768 pixels it is six columns with 16 pixel gutters and 20 pixel side margins, the section tracker disappears, skills and clients stack into one column, the contact block becomes a single centred column, and display type scales down fluidly while staying condensed and stacked. At 390 by 844 the hero title still fills the width in two lines, status rows wrap without overlap, slide decks keep their numbered controls and progress bar reachable by thumb, the reach-out pill remains at the bottom right without covering the contact pill, and no horizontal scrolling occurs at any width. Hover-only effects such as card flips and row rolls must have tap or focus equivalents, and nothing essential may be hidden behind hover on touch devices.

## What does not exist

There is no conventional top navigation bar, no hamburger menu, no search field, no language switcher, and no theme toggle. There is no thumbnail grid of projects, no filter or category tabs, no project detail pages, and no pagination. There is no blog, no news list, no testimonial carousel, no pricing table, and no services price list. There is no contact form, no map, no newsletter signup, and no chat widget. There are no real client logos, no award badge images, no social feed embeds, and no video that must play for the page to make sense; every media slot is a labelled placeholder. There is no cookie or consent banner of any kind.

## Build

Build a single self-contained page with semantic landmarks: a header for the fixed wordmark and tracker, a main element containing introduction, work, studio interlude, skills, recognition, clients, and contact sections in that order, and a footer. Use the seven measured colours only, the two type characters described, fluid clamp-based display sizes, the six-to-twelve column grid, and the measured motion table with its exact durations and easings. Implement slide decks as accessible tab-like controls with numbered buttons, a progress track, pause on hover or focus, and reduced-motion support. Implement the background cross-fade, shrinking wordmark, section tracker active state, and reach-out pill reveal from scroll position without scroll-jacking. Every image and video slot is a labelled placeholder box with its caption visible. All links point at in-page anchors or .example addresses.

## Verify

Check that the hero shows the two-line monumental title, status rows, both positioning paragraphs, and the tilting placeholder cards with nothing else competing. Scroll the full page and confirm nine case studies in order, each with title, subtitle, story, credits, slide deck with numbered controls and progress bar, and one call to action. Confirm the studio interlude, two-column skills, ten-cell recognition grid, two-column client roster, and contact section with large email, generic social links, availability lines, and schedule-a-call pill. Confirm the wordmark shrinks on scroll, the tracker highlights the current section on wide screens and is absent on phones, the reach-out pill appears after the introduction, and the background cross-fades between green and charcoal. Spot-check motion against the table: 400 ms parallax drift, 750 ms slide settle, 1000 ms card flip, 2000 ms title-letter reveal, 4000 ms availability pulse, and 60000 ms emblem rotation. Confirm no more than seven hex colours appear, every media slot is a labelled placeholder, every external link uses a .example address, no consent banner exists, keyboard focus is visible everywhere, reduced motion shows final states immediately, and the layout holds without horizontal scrolling at 1440 by 900 and 390 by 844.
