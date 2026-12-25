---
title: Rowanholt House — A Quiet Guesthouse in the Trees
sourceUrl: https://maisonlesgrandschenes.com/
siteType: Travel & Hotels
author: agot
tags: guesthouse, editorial, serif, forest, booking
---

# Rowanholt House — A Quiet Guesthouse in the Trees

## Role

You are a senior front-end developer building a single-page marketing site for a fictional family-run guesthouse. Work only from this specification. Every name, place, sentence, address, and image in the finished page must be the fictional material defined here or a clearly labelled placeholder. Do not copy a real business, a real person, a real locality, real photography, or real wording from anywhere else.

## Goal

Build one long, calm, editorial homepage that sells slowness rather than luxury. The page opens with a spare header and a large wordmark, drops into a wide cinema-ratio photograph of woodland light, then alternates narrow serif text columns, offset portrait photographs, and two full-height split panels. A round brown booking badge stays fixed at the upper right, tilted at rest, and straightens on hover. The footer is a tall, quiet closing room of its own. Nothing on the page should feel like a hotel-booking portal: there are no room cards with prices, no date pickers, no star ratings, no review carousels, and no sticky sales bar. The persuasion is typographic and photographic only.

## Rules

- One page, semantic HTML, one stylesheet, and a small amount of vanilla JavaScript. A slider library is permitted only for the off-homepage pattern described in the motion table; the homepage itself needs no framework.
- All copy is the fictional English copy supplied in this specification. Do not invent additional claims about a real place, and do not add prices, distances to real landmarks, awards, or guest counts.
- Every photograph is a labelled placeholder block with a caption naming what the image should show, for example a placeholder labelled woodland canopy at dawn. Placeholder blocks must keep the exact aspect ratios specified so the layout can be judged without photography.
- The booking badge, navigation links, and calls to action are inert links to fragment identifiers on the same page, except the contact line in the footer, which uses a placeholder mailbox written as stay@rowanholt.example (placeholder address, never a real mailbox).
- Motion must match the measured values in the motion table exactly. Do not add scroll-reveal fades, parallax, marquee text, custom cursors, page-transition wipes, or hover zoom on photographs, because none of those behaviours belong to this design.
- Honesty note for the builder: this specification was assembled from fetched markup, fetched stylesheets, fetched scripts, and headless rendered-motion capture at desktop and mobile widths. No live interactive browser session was available while it was written, so hover states that could not be triggered headlessly are labelled as measured from code rather than observed, and the motion table says which is which for every row.

# Replica Specification

## §1 Palette and type

The palette is warm paper, near-black green-grey ink, and one deep bark brown. Use these exact values and no others for surfaces and text:

- Paper background: #f0ece6. This is the page background, the header background, the text colour on brown, and the light stop of the underlined-link gradient.
- Ink: #343636. Body text, headings, hairline rules, and the selection background. Selected text is #f0ece6 on #343636.
- Bark brown: #704e32. The booking badge fill, inline call-to-action text, and editorial link text.
- Pale clay: #e0d4c4. Background of the first full-height split panel.
- Taupe: #a69481. Background of the second full-height split panel and of round slider buttons in the off-homepage pattern.
- Stone grey: #959c9c. Sparing secondary detail only; never body text on paper.
- Pure white #ffffff and pure black #000000 appear only inside generic slider chrome that the homepage does not render; do not introduce them into homepage surfaces.
- The hero photograph carries a flat overlay of rgba(0, 0, 0, 0.25) across the whole frame. It is a constant veil, not a gradient, and it does not change on hover in the homepage composition.

Typography is a single serif family doing almost everything, with a typewriter face reserved for tiny labels:

- Primary face: a Garamond-style serif, weight 400 for body and headings, weight 500 only for strong text inside titles, italic for emphasis inside titles. Fall back to a generic serif stack. Enable antialiased smoothing.
- Root size 16px, root line-height 1.25, root colour #343636 on #f0ece6.
- Page title size: 45px on wide screens, 34px at and below 767px. This size is used for the hero heading and for the large editorial headings.
- Small title size: 24px, line-height 1.25. Used for section sub-headings, the booking badge label, and calls to action.
- Editorial paragraph size: 24px. The long reading paragraphs are deliberately large; do not shrink them to a conventional body size.
- Micro label: a Courier-style monospace, 12px, line-height 1.375, uppercase, letter-spacing normal. Used for the baseline under the header, figure captions, navigation items, the language switcher, and the whole footer. Navigation micro labels sit on one line with 30px gaps between items.
- Spacing rhythm inside text blocks: a micro label followed by a title takes an 18px top margin on the title; a title followed by an inline call to action takes an 18px top margin; a page title followed by a paragraph takes a 40px top margin; consecutive editorial paragraphs take an 8px top margin. These small numbers matter because the page is mostly whitespace.

Layout constants used throughout: the content container has 40px side padding, dropping to 18px at and below 1023px. The editorial grid is twelve columns with a 40px gap, dropping to an 18px column gap at and below 1023px. Major sections are separated by a 100px top margin, dropping to 70px on narrow screens. Text measure classes cap width at 800px for the widest block, 590px, 485px, 380px, 275px, and 210px for progressively narrower blocks; use the caps named in each section below rather than inventing new measures.

## §2 Header and booking badge

The header is a paper-coloured bar, position relative, stacking order above everything else on the page, with 13px top and 15px bottom padding on wide screens and 20px vertical padding on narrow screens. Inside the container, a flex row wraps, spreads its children to the edges, and centres them vertically.

On the left sits the inline wordmark: a 238px by 22px block on wide screens, 210px by 20px at and below 767px, rendered as text in the serif face at small-title size rather than as an image, reading Rowanholt House. On the homepage the header wordmark starts hidden, at opacity 0 with visibility hidden, because the large wordmark below the header does that job; keep that behaviour so the top of the homepage feels empty and calm. On any other page pattern it would be visible, but this build is the homepage only.

The navigation is a horizontal list of three micro-label links: The Rooms, The House, and The Valley. Beside it sits a language switcher in the same micro label style reading EN, a slash, then FR, with the current language in ink and the other muted; both are inert fragment links. A decorative 36px spacer balances the row on wide screens.

The booking badge is the one loud object on the page. It is a 120px circle, filled #704e32, label in #f0ece6 at 24px reading Reserve, centred with flex, fixed at top 90px and right 30px, rotated minus 20 degrees at rest. At and below 767px it shrinks to 100px, moves to top 30px and right 10px. When the page has scrolled more than 150px and the viewport is at least 768px wide, the badge moves up to top 20px. On hover it rotates back to 0 degrees. All three changes ride the same 100ms ease-in-out transition described in the motion table. The badge must never cover the hero heading on a 390px-wide screen; the smaller mobile size and offsets above are the measured solution, so keep them.

On narrow screens the navigation and language switcher are hidden until the burger is used. The burger is a 36px by 26px button shown only below the medium breakpoint, with an open glyph and a close glyph stacked in the same box. Activating it adds a state class to the body: the header becomes a full-viewport-height sticky panel, the header wordmark disappears, and the navigation and language switcher display as a vertical stack. Activating the close glyph removes the state. There is no slide-in drawer, no dimmed backdrop, and no staggered link entrance; the panel is simply the header grown tall.

## §3 Wordmark block and hero

Directly under the header, on medium screens and wider only, a wordmark block with 50px top and bottom padding lays out three things across the container: a baseline micro label capped at 210px reading A family guesthouse under old trees, the large wordmark in the centre at 460px by 136px rendered as oversized serif text reading Rowanholt House across two lines, and an empty 210px balance column so the wordmark stays optically centred. This block is hidden below the medium breakpoint; mobile goes straight from header to hero.

The hero is a relative, overflow-hidden frame. Its photograph placeholder uses a cinema ratio: height set by a 56.25 percent bottom padding on wide screens, and a fixed height of 150vw on narrow screens so the image becomes a tall portrait crop on phones. The placeholder image fills the frame with cover fitting, and the rgba(0, 0, 0, 0.25) veil sits above it. Content is absolutely positioned over the full frame, flex-aligned to the bottom, with 50px top and bottom padding on wide screens and 30px on narrow screens, inside the standard container.

Hero copy, bottom-left, capped at 800px: a micro label reading A family guesthouse in a wooded valley, nudged up by 10px and given an 18px right margin so it sits on the heading line like a figure note, followed by the page-title heading in paper colour reading Rowanholt House, then a 24px paragraph in paper colour: It is in the light movement of the branches and the slow change of light over the meadow that the house welcomes you, for a pause that asks nothing of you. Keep the heading and paragraph in #f0ece6; do not add a button in the hero, because the fixed badge is the only booking affordance.

## §4 Introduction: the forest

The first editorial section is a twelve-column grid inside the container. A small portrait placeholder, ratio five wide to four tall expressed as 125 percent bottom padding, sits in columns four to five on wide screens, full width capped at 275px on narrow screens, with a micro-label caption under it reading Fig. 1, bark study. The text column spans four columns beside it on wide screens and six columns at intermediate widths, then stacks full width on phones.

Text column content: micro label The Forest, then a 24px small title, then a 24px paragraph reading: An original and continuing creation, a space of freedom and wonder, a refuge for living things, the forest is what escapes every attempt to tidy the world; what came before our plans and will outlast them. There is no call to action in this section. The restraint is the point: the first thing the page does after the hero is slow down.

## §5 Editorial block: the house

The next section is separated by a hairline: its inner wrapper has a 1px solid #343636 top border and 100px top padding, 50px on narrow screens, laid out on the twelve-column grid. The text block contains a page-title heading capped at 485px reading The House, a 24px sub-heading capped at 380px reading A place built in conversation with its landscape, a 24px paragraph, and an inline call to action.

Paragraph copy: A calm, timeless building that respects its setting, our guesthouse offers time out of time, an intimate immersion in a landscape that is still allowed to be itself. The inline call to action reads Discover the house, in bark brown at 24px, followed by a small rightward arrow glyph 23px wide and 9px tall drawn as an inline vector shape, with an 18px top margin. On hover the whole link, arrow included, transitions over 100ms; there is no underline animation and the arrow does not slide.

Two portrait placeholders accompany the text: a small one spanning three columns and aligned to the bottom of the row, and a larger one spanning four columns with a 100px bottom margin on wide screens so the pair steps down the page rather than aligning. Both use cover fitting. On narrow screens both span all twelve columns and stack under the text in source order.

## §6 Full-height split: the rooms

The rooms section is a full-bleed split panel. On wide screens it is at least 100vh tall and its two halves are each 50 percent wide: a full-height photograph placeholder on one side and a content half filled #e0d4c4 on the other. The content half centres its text block both ways with flex, with 70px top and bottom padding, 40px at and below 1023px. On narrow screens the halves stack, the photograph half becomes exactly 100vw tall, and the content half follows at natural height.

Content: page-title heading The Rooms, a 24px paragraph reading The guesthouse has four rooms looking over the folded, wooded hills and the green meadow that surround the building, and an inline call to action reading Discover our rooms with the same arrow glyph and hover behaviour as before. Do not list the rooms, do not name them, and do not show occupancy or price information; the homepage deliberately withholds all of that.

## §7 Editorial block: the valley

The valley section returns to the container grid and mirrors the house block with different proportions. A landscape placeholder at 66.66667 percent bottom padding, capped at 275px, sits inside the text column above the heading on wide screens. The text block contains a page-title heading reading The Valley, a 24px paragraph, and an inline call to action reading Discover the valley and its walks.

Paragraph copy: Set in a valley of old stone villages, riverside paths, and market towns, the house is a short drive from cave paintings, a castle town, and a prehistoric museum. Every distance is described in words like that sentence; never print a numeral distance to a named real place. A second, wider landscape placeholder spanning its own grid area sits beside the text. On narrow screens everything stacks, image first, then heading, paragraph, and link.

## §8 Full-height split: wellbeing, and the footer

The wellbeing section repeats the split-panel construction of the rooms section with the second clay tone: content half filled #a69481, photograph half full height on wide screens and 100vw tall on narrow screens, same 70px and 40px content padding. Because the background is darker, keep heading and paragraph in ink #343636 and check contrast by eye; the measured design does not invert to paper text here.

Content: page-title heading Wellbeing, a 24px sub-heading reading A quiet room for rest that lets body and mind settle back into step, a 24px paragraph reading You can swim in the small pool, book a treatment with a visiting practitioner, or join a morning movement class on the lawn. Bicycles are available for slow rides into the village, and an inline call to action reading Discover the wellbeing space.

The footer is a full-height closing panel: height 100vh capped at 850px, minimum height 500px on wide screens, natural height on narrow screens, laid out as a column with space between its parts, all text in the 12px uppercase monospace micro label. The main footer block is centred text with 50px vertical padding, 30px on narrow screens, containing the wordmark Rowanholt House, a fictional postal line reading Fourteen Meadow Lane, a fictional village name, the placeholder mailbox stay@rowanholt.example (placeholder address) as a mail link, and a social link reading Instagram pointing to a fragment. The bottom row spreads three groups across the container: a copyright line with the fictional name and a year written in words or numerals as plain text, a navigation list repeating The Rooms, The House, and The Valley that is hidden below the medium breakpoint, and a credits group reading Identity, Studio North and Site, Studio North, both inert. Do not print a telephone number anywhere; the measured design has one, and this fictional version deliberately omits it.

## §8A Motion Table

Trust order used below: rendered-motion capture first, then values measured in the stylesheet, then values measured in scripts. Durations are milliseconds. Every row names its trigger, element and property, from and to values, duration, delay and stagger, easing, scroll behaviour, the library that produced it with a free alternative, and the reduced-motion fallback to implement. The source stylesheet contains no reduced-motion rules at all, so every fallback below is an addition this build must make, not a behaviour copied from the source.

Row 1, booking badge entrance. Source: rendered capture, confirmed in the stylesheet. Trigger: page load, once. Element and property: the fixed circular badge, opacity and transform rotate. From opacity 0 and rotate 0 degrees at 0 percent, to opacity 1 and rotate 0 degrees at 50 percent, to rotate minus 20 degrees at 100 percent, where it rests. Duration 400ms, delay 1000ms, fill backwards so the badge is invisible during the delay, no stagger, one iteration. Easing: ease-in-out in the stylesheet; the headless capture reported the same animation with a linear timing label, so implement ease-in-out as written in code and treat the capture as confirming name, duration, and delay. Scroll behaviour: none, it plays on load even if the reader has already scrolled. Library: plain CSS keyframes; free alternative is the same CSS, no library needed. Reduced motion: show the badge immediately at rotate minus 20 degrees with no fade.

Row 2, booking badge hover straighten. Source: rendered capture, two transform transitions on desktop and two on mobile, matching the stylesheet. Trigger: pointer enters and leaves the badge. Element and property: badge transform rotate, from minus 20 degrees to 0 degrees and back. Duration 100ms, delay 0ms, easing ease-in-out, no stagger. Scroll behaviour: none; the badge is fixed so it is hoverable at any scroll position. Library: CSS transition on all properties; free alternative is a transform-only transition with identical timing. Reduced motion: swap rotation instantly with no transition.

Row 3, booking badge scroll lift. Source: rendered capture, two top transitions on desktop, driven by a script rule. Trigger: scroll position passes 150px while viewport width is at least 768px; reversing the scroll reverses it. Element and property: badge top, from 90px to 20px. Duration 100ms, delay 0ms, easing ease-in-out. Scroll behaviour: this is the scroll behaviour; the script toggles a scrolled state class on the header and the badge position follows. Library: a scroll listener in vanilla script toggling a class, with the movement itself in CSS; free alternative is an intersection observer on a 150px sentinel with the same class toggle. Reduced motion: move instantly.

Row 4, photograph lazy fade. Source: rendered capture, eight opacity transitions on desktop, matching the stylesheet. Trigger: each lazy photograph finishes loading while near or inside the viewport; the loader is configured visible-only with a zero threshold. Element and property: image opacity, from 0 to 1. Duration 250ms, delay 0ms, easing ease-in-out, no stagger; images fade independently as each loads, which can look like a stagger but is not one. Scroll behaviour: images below the fold stay at opacity 0 until scrolled near and loaded. Library: a lazy-loading script adding a loaded class, fade in CSS; free alternative is native lazy loading plus a load-event class with the same 250ms fade. Reduced motion: images appear at full opacity with no fade.

Row 5, link and navigation colour change. Source: rendered capture, six colour transitions on desktop during pointer movement, matching the stylesheet rule shared by header links, navigation links, language links, footer links, text links, and calls to action. Trigger: hover and focus. Element and property: link colour, from ink #343636 to bark brown #704e32 for editorial links, and the reverse emphasis for navigation. Duration 100ms, delay 0ms, easing ease-in-out. Scroll behaviour: none. Library: CSS transition on all properties; free alternative is a colour-only transition. Reduced motion: instant colour swap, keeping a visible focus outline.

Row 6, header and badge state transitions generally. Source: stylesheet measurement; the header, badge, navigation links, and footer links all carry the same all-properties 100ms ease-in-out transition, and the capture confirms the badge instances. Trigger: any state change, including the burger panel opening on mobile. Element and property: header height and background, badge position, link colours. From and to values are the state values defined in the header section. Duration 100ms, delay 0ms, easing ease-in-out. Scroll behaviour: the scrolled state in row 3 is one instance. Library: CSS; no alternative needed. Reduced motion: all state changes instant.

Row 7, image overlay veil. Source: stylesheet measurement only; the veil is present on the hero, but no hover change was triggered in capture, so do not invent one. Trigger: none on the homepage. Element and property: the overlay pseudo-element over overlay images, background rgba(0, 0, 0, 0.25), constant. It carries a 50ms ease-in-out all-properties transition in code, which would animate any future state change, but this build defines no state change for it. Duration 50ms if ever triggered, delay 0ms. Scroll behaviour: none. Library: CSS. Reduced motion: not applicable, and keep it that way.

Row 8, expandable text pattern, not on the homepage. Source: stylesheet measurement; no expandable block exists in the homepage markup. Trigger: clicking an expand head on other page types. Element and property: expand content height and opacity via an all-properties transition, duration 100ms, delay 0ms, easing ease-in-out. Scroll behaviour: none. Library: CSS plus a class toggle; free alternative is the native details element styled to match. Reduced motion: instant open and close. Build note: do not add an expandable block to this homepage; the row exists so the timing is recorded if the pattern is ever reused.

Row 9, room slider pattern, not on the homepage. Source: script and stylesheet measurement; the homepage contains no slider. Trigger: previous and next buttons on a rooms page. Configuration: one slide per view, zero space between slides, looping, lazy loading of neighbouring slides, no autoplay, no pagination on the homepage pattern. Slide movement uses the slider library default transition; pagination bullets, where present elsewhere, transition opacity over 300ms and bullet position over 200ms, both with default easing. A circular preloader spins rotate 0 to 360 degrees over 1000ms linear infinite while a slide image loads; that spinner is a loading artefact, not a design animation, and must not be reproduced as decoration. Library: a touch slider library; free alternative is a scroll-snap strip with buttons scrolling by one slide width. Reduced motion: instant slide change and no spinner animation. Build note: do not add a slider to this homepage.

Row 10, burger panel. Source: script measurement plus mobile capture of the badge during the same interaction; the panel itself has no dedicated keyframes. Trigger: tapping the burger open and close glyphs below the medium breakpoint. Element and property: header height to 100vh and back, navigation display none to block, wordmark display to none. Duration: the header carries the shared 100ms ease-in-out transition, so height animates over 100ms while display changes are instant. Delay 0ms, no stagger. Scroll behaviour: the open panel is sticky at the top; closing returns the reader to the same scroll position. Library: class toggle in vanilla script; free alternative is a checkbox toggle with the same classes. Reduced motion: instant panel change.

Explicitly absent motion: no scroll-triggered reveals, no parallax, no hero zoom or Ken Burns drift, no marquee, no custom cursor, no preloader curtain, no page transition, and no animated counters. If a section appears to need entrance motion, the correct implementation is stillness.

## Responsive

Breakpoints measured in the stylesheet: 1279px, 1024px minimum and 1023px maximum as a pair, 768px minimum and 767px maximum as a pair, and 374px maximum for very small phones. Apply them as follows.

At and below 1023px: container side padding drops from 40px to 18px, grid column gap drops from 40px to 18px, split-panel photograph halves become 100vw tall and stack above their content halves, split content padding drops from 70px to 40px, and the introduction image and text re-span as described in their sections. The hero remains cinema ratio until the phone breakpoint.

At and below 767px: page titles drop from 45px to 34px, the booking badge shrinks to 100px and moves to top 30px right 10px, the hero frame becomes 150vw tall, hero content padding drops to 30px, the inline wordmark shrinks to 210px by 20px, editorial wrapper top padding drops from 100px to 50px, section separation drops from 100px to 70px, and the footer becomes natural height with 30px main padding. The wordmark block and footer navigation are already hidden below the medium breakpoint, and the burger appears there.

At and below 374px: keep the same layout and let the 24px editorial paragraphs and 34px titles wrap naturally; do not introduce a smaller type scale, because the measured design does not. Verify at 390px wide that there is no horizontal scrolling, that the badge does not cover the hero heading, and that the burger panel navigation is reachable and closable. Desktop verification width is 1920px, where the page is long and mostly paper; that emptiness is correct and must not be filled with extra modules.

## What does not exist

There is no price, rate table, availability calendar, date picker, guest selector, or booking form on this page; the badge is a link, not a checkout. There are no room names, room photographs with captions naming rooms, occupancy icons, or amenity lists. There are no testimonials, ratings, review scores, press logos, award badges, or social proof counters. There is no newsletter signup, no cookie banner in this build, no chat widget, no map embed, no video anywhere on the page, and no audio. There is no search, no filter, no blog index, and no second page; navigation links are fragment placeholders. There is no dark mode and no theme switcher; the language switcher is decorative text. Anything in this list that a template might normally add must stay out.

## Build

Build in this order. First, the document skeleton with header, wordmark block, hero, four editorial or split sections, and footer, using the exact fictional copy above. Second, the stylesheet: palette variables with the hex values from the first section, the serif and monospace stacks, container, twelve-column grid, measure caps, image ratio blocks, split panels, badge, burger panel states, and the shared 100ms ease-in-out transition. Third, placeholder blocks for every photograph with visible labels and the specified ratios, so the page reads correctly with no image files at all. Fourth, the small script: burger open and close toggling one body class, a scroll listener that toggles the scrolled header state past 150px when the viewport is at least 768px wide, and lazy-image handling that adds the loaded class so the 250ms fade runs. Fifth, the reduced-motion media query implementing every fallback in the motion table, plus visible focus styles for every link and the burger button. Keep the whole build self-contained in as few files as possible, with no external fonts, no external images, and no network requests of any kind.

## Verify

Check each item and fix failures before calling the build done. Header: wordmark hidden on the homepage, three navigation links and language switcher present on desktop, burger only below the medium breakpoint, panel opens to full height and closes. Badge: 120px circle at top 90px right 30px rotated minus 20 degrees after a 1000ms delay and 400ms entrance, straightens on hover over 100ms, lifts to top 20px after scrolling past 150px on desktop, 100px at top 30px right 10px on a 390px screen. Hero: cinema ratio on desktop, 150vw tall on phones, constant dark veil, bottom-left paper-coloured copy capped at 800px. Sections: hairline above the house block, split panels half and half at 100vh minimum on desktop with #e0d4c4 and #a69481 content halves, stacking with 100vw photograph halves on narrow screens. Type: 45px titles dropping to 34px, 24px editorial paragraphs, 12px uppercase monospace labels. Motion: lazy images fade over 250ms, links change colour over 100ms, and nothing else moves; scroll the whole page and confirm no reveal animations fire. Content: fictional names only, placeholder mailbox only, no telephone number, no prices, no real place names. Finally, enable reduced motion in the operating system or browser and confirm the badge appears instantly, images appear without fading, and the burger panel changes instantly.
