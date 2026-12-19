---
title: Lumora
sourceUrl: https://giolabs.lu/
siteType: Art, Culture & Media
author: tole
tags: immersive-exhibition, ticketing, bright-blue, show-cards, faq
---

# Lumora

## Role

You are a front-end developer building the homepage and ticketing view of Lumora, a venue for immersive exhibitions that blend scenography, technology, and storytelling. The homepage is a long, bright-blue scrolling page: a top bar with the wordmark "LUMORA", the navigation items "WHAT'S ON", "FAQ", and "CONTACT", a "Book your ticket" button, and a language marker "EN"; a full-screen hero image of a fox and a teddy bear in a snowy forest with the show title "The Missing Parcel" at the bottom left; a "What's on" row of three white show cards; a centred introduction, "An experience for all ages.", with a large image below it; a "How does it work?" row of three steps; two large stacked feature cards, "Giants" and "I Hear Colour"; a closed list of six frequently asked questions; and a dark-navy footer carrying the wordmark "LUMORA" at giant size. A second view, reached from "Book your ticket", is the ticketing view: four tabs, "Tickets", "Add-ons", "Your information", and "Confirmation", above a list of four ticket types. There is no shop, no account area, no search, and no form on the homepage.

## Goal

The page should feel like a poster wall for a family exhibition venue: saturated bright blue everywhere, white cards and white type sitting on it, full-colour imagery doing the persuading, and very bold rounded lettering for the wordmark and headings. The hero is a single cinematic image with the current show named over it; below, the page is a simple, generous sequence of cards, steps, and questions that always points back to booking a ticket. The ticketing view is plainer and more functional, a tabbed list of ticket types with price ranges. Every photograph is a labelled placeholder box; no real photography is loaded.

## Rules

- Use only the fictional venue name, show titles, place names, prices, and copy written in this prompt. Invent no further shows, dates, prices, answers, statistics, or contact details.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; the colours inside the placeholder imagery are described in words and mixed from those colours at partial opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The frequently asked questions are a closed list of six questions only. No answers are shown and no opening behaviour is built, because no answer copy is available in this prompt.
- The navigation items "WHAT'S ON", "FAQ", and "CONTACT", the language marker "EN", the footer links, and the four ticketing tabs are static, inert text, because their destinations are not verified here. "Book your ticket" leads to the ticketing view, and a plain "Back to Home" link returns from it; both are build devices for moving between the two views.
- No ticket is ever selected, no booking is completed, and no payment or personal data is requested anywhere.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: fox and teddy bear in a snowy forest".
- No banner, popup, badge, chat widget, or consent prompt appears anywhere on the page.
- Respect reduced-motion preferences: every built animation becomes an instant change to its final state, with content fully visible.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Bright blue-violet #3737f5: the saturated page ground behind the hero caption, the show cards, the introduction, the steps, and the questions.
- Bright blue #2828d7: the deeper blue of buttons and interactive accents on the bright ground.
- Dark navy #09093c: the footer ground and the darkest text tone.
- White #fff: card faces, type on the blue ground, and the giant footer wordmark.
- Black #000: text on the white cards.
- Pale lavender-blue #ebebfe: the faintest tinted panels and quiet separators on white.
- Soft coral #ff6568: a warm accent tone available for small highlights; its exact original role was not isolated, so use it sparingly or not at all.

Colour beyond these values — the snow whites and pine greens of the hero forest, the warm browns of the fox and the teddy bear, the varied hues of the show imagery — is described in words only and mixed at partial opacity; no further hex value is introduced for them. The overall impression is a saturated blue field, white cards, black card text, and full-colour imagery.

Typography by character only, never by name. The wordmark "LUMORA" and the large headings use a very bold, rounded sans-serif, tight and friendly, set large enough to read as signage. Body copy, buttons, labels, prices, and the questions use a plain sans-serif at comfortable reading sizes. Small labels such as dates, venues, and ticket prompts are set in capitals with modest letter spacing. Nothing on the page is set in a serif face. Cards and buttons have only slightly rounded corners; the design is blocky and poster-like rather than soft or pill-shaped.

## Top bar

Across the top of the page sits a single row: the wordmark "LUMORA" at the left in the very bold rounded face, then the navigation items "WHAT'S ON", "FAQ", and "CONTACT" in capitals, then a "Book your ticket" button, and the language marker "EN" at the right. The exact bar height and spacing were not pinned down; as a build decision, give the bar generous vertical padding, keep the wordmark clearly larger than the navigation text, and let the row sit over or directly above the hero on the bright blue ground with white type. "WHAT'S ON", "FAQ", "CONTACT", and "EN" are static, inert text. "Book your ticket" is a link to the ticketing view and is the one element with a measured hover behaviour: its background colour eases over 200 ms, as recorded in the motion table. No other item in the bar changes on hover.

## Hero

The hero fills the first viewport with one full-bleed image: a fox and a teddy bear in a snowy forest, built as a labelled placeholder box reading "Placeholder: fox and teddy bear in a snowy forest" in snowy whites, pine greens, and warm browns described in words. At the bottom left, over the image, stand three lines of white type: the show title "The Missing Parcel" in large bold rounded lettering, then "STARTING DECEMBER 5TH" in capitals, then "NORTHGATE HALL" in capitals. Nothing else sits on the hero: no paragraph, no button, no scroll cue.

On load, the hero image settles from a scale of about 1.20 down to about 1.10, and the caption block fades in while rising about 40 px into place, both with the measured timings in the motion table. The image must overflow its frame enough that the scale never reveals an edge. After settling, the hero is completely still: no parallax, no slideshow, and no looping movement is built.

## What's on

Below the hero, on the bright blue ground, stands the heading "What's on" in large bold rounded white type, followed by three white show cards in a row. Each card carries an image panel at the top, built as a labelled placeholder box, with black text beneath. The three cards, in order, are:

1. "The Missing Parcel" — "A missing parcel. A fox. A journey through the snowy forest of Northgate." / "Starting December 5th" / "From 5.00€". Its placeholder is labelled "Placeholder: fox and teddy bear in a snowy forest".
2. "I Hear Colour" — "From 10.00€". Its placeholder is labelled "Placeholder: visitor surrounded by coloured light and sound waves". No description line is shown for this card, because none is available in this prompt; do not invent one.
3. "Giants" — "From 10.00€". Its placeholder is labelled "Placeholder: visitors walking between giant long-necked creatures". No description line is shown for this card either.

The exact card proportions were not pinned down; as a build decision, give the three cards equal widths with clear gutters, image panels in a landscape proportion, the title in bold, the description and date in plain text where present, and the price as the last line. The cards are not links and have no hover enlargement, lift, or shadow change, because none was recorded.

## Introduction

Next comes a centred introduction on the blue ground: the heading "An experience for all ages." in large bold rounded white type, then one centred sentence, "We turn ideas into immersive exhibitions, blending scenography, technology and storytelling." Below the text stands one large image, built as a labelled placeholder box reading "Placeholder: families inside a glowing immersive exhibition hall", spanning most of the content width. The exact image proportion was not pinned down; as a build decision, use a wide landscape proportion with the label centred. No further copy, statistics, or logos accompany the introduction.

## How does it work?

Below the introduction stands the heading "How does it work?" in large bold rounded white type, followed by three steps in a row on the blue ground, in white type:

1. "1. Book your ticket"
2. "2. Come to LUMORA"
3. "3. Enjoy the experience"

Each step is a single line of bold text with its number; no icons, illustrations, or explanatory sentences accompany them, because none are available in this prompt. As a build decision, space the three steps evenly across the content width so the row reads as a simple left-to-right journey.

## Feature cards

Two large feature cards are stacked vertically, each a wide image panel with white text over it, built as a labelled placeholder box:

1. "Giants" — "Walk among giants." Placeholder labelled "Placeholder: visitors walking between giant long-necked creatures".
2. "I Hear Colour" — "See colour, feel sound." Placeholder labelled "Placeholder: visitor surrounded by coloured light and sound waves".

The title of each card is set large in the bold rounded face with its short line beneath it. The exact card height and text position were not pinned down; as a build decision, make each card a wide landscape panel, noticeably taller than the show cards, with the text anchored toward the lower left and a soft darkening at partial opacity behind the text so it stays readable. The cards are not links and do not change on hover.

## Frequently asked questions

Below the feature cards, on the blue ground, stands the heading "Frequently Asked Questions" in large bold rounded white type, followed by a single-column list of six questions in white type, in this exact order:

1. "What is LUMORA?"
2. "Is there an age limit?"
3. "Can I book for a group?"
4. "Is the venue accessible?"
5. "How long does a visit last?"
6. "Can I take photos?"

The list is closed and static: choosing a question opens nothing, no answers exist anywhere in the build, and no plus, minus, or chevron behaviour is animated. As a build decision, separate the questions with hairlines in white at partial opacity and give each row generous vertical padding, keeping the column narrower than the full content width so it reads as a quiet list after the large cards.

## Footer

The page ends with a full-width dark-navy footer. Inside it, in white type, stand the lines "Follow us", "Immersive Experiences", "Northgate Hall", and "Bramblewick" — the last being the fictional town — followed by the footer links "Contact", "Privacy", "Terms", and "Legal Notice", which are static, inert text, and the line "© 2025 LUMORA. All rights reserved." Dominating the footer is the wordmark "LUMORA" set at giant size in the very bold rounded face, spanning most of the footer width like signage. The exact arrangement of the small lines around the giant wordmark was not pinned down; as a build decision, place the small lines in a row or short stack above the giant wordmark, keep the copyright line small at the very bottom, and let the wordmark be the last and largest thing on the page. No address beyond the town, no email, no phone number, and no social icons are shown.

## Ticketing view

Choosing "Book your ticket" replaces the homepage with the ticketing view, built as a second view of the same page, shown and hidden in place rather than as a separate document. At the top stand four tabs in a row: "Tickets", "Add-ons", "Your information", and "Confirmation". They are static, inert text; choosing one changes nothing, because no booking flow is built. Below them stands the heading "Ticket types", then the prompt "PICK ANY TICKET TYPE TO CONTINUE" in capitals, then a list of four ticket types, each a row giving the name and its price:

1. "THE MISSING PARCEL From 5.00€ to 7.00€"
2. "GIANTS EXHIBITION From 10.00€ to 17.00€"
3. "I HEAR COLOUR From 10.00€ to 17.00€"
4. "GIFT AN EXPERIENCE ! 17.00€"

Note the space before the exclamation mark in the fourth row, exactly as written. The rows are inert: choosing one selects nothing and advances nothing. The ticket list is shown directly and completely; no loading bars, shimmer, or skeleton state is built before it. A plain "Back to Home" link returns to the homepage; it is a build device, styled quietly so it does not compete with the ticket list. The exact ticketing layout was not pinned down beyond the tabs, heading, prompt, and rows; as a build decision, keep the view on white with dark text, the tabs as a simple underlined row with "Tickets" marked current, and each ticket type as a full-width row separated by hairlines in the pale lavender-blue.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling stepwise through the whole page, hovering visible links and buttons at each step, and clicking the one non-anchor button in the top bar. On desktop, 18 animations were recorded as started and 14 as cancelled; on mobile, 25 were recorded as started and 24 as cancelled. Almost everything recorded was a script-driven web animation with a sampled spring-like easing curve; the only stylesheet transitions recorded were three background-colour transitions on desktop. No animation was running at any of the load, after-scroll, or final snapshots on either viewport, so nothing loops. The page measured 6328 px tall on desktop and 8645 px tall on mobile. The counts below include repeated recordings of the same systems; they are evidence of each system, not a list of distinct elements to build. This rendered evidence supersedes an older stylesheet-only reading that found only generic transition utilities and no hero or scroll motion: the hero settling, the caption rise, and the scroll reveal below are all real, measured behaviour.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Hero image settle | Load | The full-screen hero image container | The image scales down from about 1.20 to about 1.10 and stays there; opacity constant at 1; recorded identically on desktop and mobile | 800 ms | 150 ms | Sampled spring-like curve, recorded as a many-point linear() easing with linear keyframe easing | Scale only; one iteration; fill both | Measured in rendered capture on both viewports; built |
| Hero caption rise | Load | The hero caption block with the show title | The caption fades from opacity 0 to 1 while rising from about 40 px below its final position to none; recorded identically on desktop and mobile | 800 ms | 1000 ms | Sampled spring-like curve, recorded as a many-point linear() easing with linear keyframe easing | Opacity and transform; one iteration; fill both | Measured in rendered capture on both viewports; built |
| Scroll reveal | Scrolling a section into view | A large content block, recorded once per viewport | The block fades from near opacity 0 to 1 while rising from about 156 to 160 px below its final position to none, driven by two simultaneous animations; which duration belongs to opacity and which to transform was not isolated | 1050 ms and 1450 ms as a pair | 0 ms | Sampled spring-like curves, recorded as many-point linear() easings with linear keyframe easing | Opacity and transform; one iteration each; fill both | Measured in rendered capture on both viewports; built, with the shorter duration assigned to opacity and the longer to transform as a build decision |
| Image panel settle | Scrolling an image panel into view | One full-size image panel lower on the page | The panel scales down from 1.20 to 1.10, the same settle as the hero image; recorded once per viewport | 800 ms | 150 ms | Sampled spring-like curve, recorded as a many-point linear() easing with linear keyframe easing | Scale only; one iteration; fill both | Measured in rendered capture on both viewports; built for the large introduction and feature image panels |
| Button background | Hover | The "Book your ticket" button and the top-bar button | Background colour eases between its resting and hovered blues; recorded three times on desktop and not at all on mobile | 200 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Background colour only; one iteration; fill backwards | Measured in rendered capture on desktop; built for the "Book your ticket" button |
| Menu overlay | Clicking the top-bar button | A full-screen bright-blue overlay, its six list items, and a rotating icon layer | The overlay fades in over 500 ms; six list items fade and rise about 12 px with staggered delays of 0, 60, 120, 180, 240, and 300 ms; an icon layer rotates and fades through two 300 ms animations; recorded identically on both viewports | 500 ms overlay and items; 300 ms icon | 0 to 300 ms stagger on items | ease-out throughout | Opacity and transform; one iteration each; fill both | Measured in rendered capture, but the overlay's contents are not part of the specification in this prompt, so no overlay is built and the top bar stays as specified |
| Mobile gradient and giant-type fades | Scrolling, mobile only | A bottom gradient layer and a large bottom-anchored type layer | Repeated 600 ms fades and scale changes were recorded ten times on mobile and never on desktop; sampling caught a gradient layer reaching opacity about 0.6 and a type layer scaling from near 0; the exact elements and trigger were not isolated | 600 ms | 0 ms | Sampled spring-like curve, recorded as a many-point linear() easing with linear keyframe easing | Opacity and transform; one iteration each; fill both | Measured in rendered capture on mobile only; not assigned to any element in this prompt and not built |
| Generic transition utilities | Various | Unassigned stylesheet utility classes | Colour, background, border, height, transform, and opacity transitions at a 150 ms default, with 100 ms and 150 ms duration utilities also present in the stylesheet | 100 ms, 150 ms | not recorded | not recorded | not recorded | Measured stylesheet values only; not recorded running on any element in this prompt and not built beyond the 200 ms button background above |
| Spinner | — | No element | A stylesheet rule describes a 1000 ms linear infinite rotation, but no element using it exists on the homepage or the ticketing view and none was recorded | 1000 ms | not recorded | linear | Rotation to 360 degrees; iterations infinite | Measured stylesheet value only; build no spinner |
| Ticketing accordion icon | Click | An accordion toggle icon in the ticketing stylesheet only | A transform change on the toggle icon; this rule does not exist in the homepage stylesheet and no opening was recorded | 300 ms | not recorded | cubic-bezier(0.25, 0.8, 0.5, 1) | Transform only | Measured stylesheet value in the ticketing view only; the questions list stays closed and static |
| Ticketing loading bars | Load | The ticketing view | Grey shimmering skeleton bars were once seen before the ticket list appeared after several seconds; no timed animation for the shimmer was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — the ticket list shows directly with no loading state |
| Show card hover | Hover | The show cards | Hovering produced no recorded change on the cards | not recorded | not recorded | not recorded | not recorded | Not recorded — build the cards static with no hover change |
| View switch | Choosing "Book your ticket" or "Back to Home" | The homepage and ticketing views | No transition between the two views was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — switch views plainly with no invented timing |

The sampled spring-like curves were recorded as long many-point linear() easings; the exact point lists are not reproduced here, so build each spring-like animation with a smooth, fast-starting ease-out that settles gently, keeping the measured durations and delays exact. No other motion exists in the build: no parallax, no carousel, no counter, no marquee, no auto-playing media, and nothing loops. The page's kinetic character is a slow, confident settle on arrival — image first, caption a beat later — then large blocks rising into place as the visitor scrolls, against an otherwise still blue field.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. The hero image settle, the hero caption rise, the scroll reveal pair, the image panel settle, and the menu overlay timings were identical at both sizes; the button background transition was recorded only on desktop, where hovering exists; and the repeated 600 ms gradient and giant-type fades appeared only on mobile. The page measured 6328 px tall on desktop and 8645 px tall on mobile, consistent with the multi-column rows stacking into a single column on the narrow screen. The capture verified timings, page height, and the presence of the same top-bar controls at both sizes; it did not verify the exact small-screen arrangement of the show cards, steps, feature cards, or footer lines, and no breakpoint values were recorded. Treat the following as build decisions rather than observed facts. On narrow screens, keep the top bar to the wordmark, the "Book your ticket" button, and the language marker on one row, letting the three navigation items drop below or hide rather than overflow; keep the hero full-screen with its caption at the bottom left; stack the three show cards and the three steps into a single column; keep the feature cards full width; and let the giant footer wordmark scale down to fit the width. Nothing scrolls horizontally at any width, and every built animation keeps its measured duration and delay at both sizes.

## What does not exist

- No menu overlay, despite the recorded overlay timings; the top bar is the whole navigation.
- No answers under the six questions, and no accordion opening of any kind.
- No loading bars, shimmer, or skeleton state before the ticket list.
- No spinner, despite the unused stylesheet rule.
- No hover change on the show cards, feature cards, navigation items, or footer links; only the "Book your ticket" background eases.
- No parallax, carousel, slideshow, marquee, counter, or auto-playing media.
- No shop, basket, account, login, search, or form anywhere.
- No completed booking, selected ticket, payment step, or personal-data field.
- No destinations behind "WHAT'S ON", "FAQ", "CONTACT", "EN", the footer links, or the ticketing tabs; they are inert text.
- No description lines on the "I Hear Colour" and "Giants" show cards.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography; every image is a labelled placeholder box.
- No serif type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic very bold rounded sans-serif for the wordmark and headings and a generic plain sans-serif for everything else, with the seven measured colours only. Lay the homepage out as one long bright-blue scrolling page in this order: the top bar with "LUMORA", "WHAT'S ON", "FAQ", "CONTACT", the "Book your ticket" button, and "EN"; the full-screen hero placeholder with "The Missing Parcel", "STARTING DECEMBER 5TH", and "NORTHGATE HALL" at the bottom left; "What's on" with its three white show cards; the centred "An experience for all ages." introduction with its sentence and large image placeholder; "How does it work?" with its three steps; the "Giants" and "I Hear Colour" feature cards; the closed list of six questions; and the dark-navy footer with its small lines, inert links, copyright line, and giant "LUMORA" wordmark. Build the ticketing view as a second view of the same page, switched in place: the four inert tabs, "Ticket types", "PICK ANY TICKET TYPE TO CONTINUE", the four inert ticket rows with their prices, and a quiet "Back to Home" link. Implement the motion exactly as measured: on load, the hero image scales from about 1.20 to about 1.10 over 800 ms after a 150 ms delay, and the hero caption fades in while rising about 40 px over 800 ms after a 1000 ms delay; as each large section block scrolls into view, it fades in over 1050 ms while rising from about 160 px below over 1450 ms, once only; the large introduction and feature image panels scale from 1.20 to 1.10 over 800 ms after a 150 ms delay as they enter; and the "Book your ticket" background eases over 200 ms with cubic-bezier(0.4, 0, 0.2, 1) on hover. Use a smooth, fast-starting ease-out for the spring-like animations, keep every duration and delay exact, and under reduced-motion preferences show every element instantly in its final state. Build nothing else that moves.

## Verify

- The homepage is one long bright-blue page in the specified order: top bar, full-screen hero, three show cards, centred introduction, three steps, two feature cards, six closed questions, and the dark-navy footer with the giant wordmark.
- The hero placeholder is labelled for the fox and teddy bear in a snowy forest, with "The Missing Parcel", "STARTING DECEMBER 5TH", and "NORTHGATE HALL" at the bottom left, and on load the image settles from about 1.20 to about 1.10 scale over 800 ms after 150 ms while the caption fades and rises about 40 px over 800 ms after 1000 ms.
- The three show cards read exactly as specified, with a description only on "The Missing Parcel" and prices "From 5.00€", "From 10.00€", and "From 10.00€".
- Scrolling brings each large block in with the paired 1050 ms fade and 1450 ms rise from about 160 px below, once only, and the large image panels settle from 1.20 to 1.10 scale over 800 ms after 150 ms.
- Hovering "Book your ticket" eases its background over 200 ms; nothing else changes on hover, and the cards, navigation items, language marker, and footer links are inert.
- The six questions are shown closed in order, choosing one opens nothing, and no answers exist anywhere.
- Choosing "Book your ticket" switches in place to the ticketing view with its four inert tabs, "Ticket types", "PICK ANY TICKET TYPE TO CONTINUE", and the four ticket rows at their specified prices, shown directly with no loading state; "Back to Home" returns.
- Only the seven measured hex values appear in the build, type is bold rounded sans for headings and plain sans elsewhere, and no real photography is loaded.
- No menu overlay, spinner, parallax, carousel, banner, popup, form, or external request appears anywhere.
- At 390 px wide the cards and steps stack into one column, the hero stays full-screen, nothing scrolls horizontally, all measured timings are unchanged, and under reduced motion everything appears instantly in its final state.
