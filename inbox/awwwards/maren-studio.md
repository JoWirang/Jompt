---
title: Maren Studio
sourceUrl: https://www.lamagadan.studio/
siteType: Agency & Studio
author: tole
tags: branding, studio, portfolio, flowers, serif
---
# Maren Studio

## Role
You are a front-end developer building the homepage of Maren Studio, a fictional one-person branding studio, plus one project detail view. Build exactly the sections described below, in order, with the fictional copy given. Do not add pages, sections, or features that are not listed.

## Goal
Recreate a warm, playful studio homepage on a pale warm-grey ground: a floating pill navigation, a huge elegant serif headline surrounded by hand-drawn colourful flowers, a personal introduction, large project cards, tall service and testimonial cards that expand as they come into focus, a four-step process, a questions list, and a black footer — preceded by a brief black loader with a white monogram.

## Rules
- All copy, names, projects, and testimonials are fictional as written here; use the exact text given in each section, in English throughout.
- Photos are labelled placeholder boxes with the captions given; never load real image addresses.
- The only contact address is hello@maren-studio.example. Social links point to https://social.example/maren-studio.
- No award side tab is built.
- Respect reduced-motion preferences by disabling the flower loops and entrance rises.

# Replica Specification

## §1 Palette and type
Measured main colours, used as the whole palette:
- Pale warm grey `#F5F5F5` — page ground.
- Warm off-white `#FFFCFA` — cards and the pill navigation.
- Soft black `#222` — headlines, body text, talk button, footer ground.
- Mustard yellow `#E9BC3C` — flower petals and highlighted cards.
- Mid grey `#8A8A8A` — secondary text and captions.
- Light divider grey `#EAEAEA` — hairlines between rows.
- White `#fff` — text on black and the loader monogram.

The hand-drawn flowers add unmeasured accent colours described in words only: orange, light blue, purple, and teal-green petals with dark outlines.

Typography by character: large headlines use an elegant, high-contrast serif with tight leading; the hero headline is very large and left-aligned. Body text, labels, and buttons use a plain, friendly rounded sans-serif. Eyebrows are small uppercase sans-serif with wide tracking. Buttons are fully rounded pills.

## §2 Loader
On first load, a black full-screen loader shows a white monogram made of three drawn strokes that animate in sequence, then the loader fades away and the hero is revealed. The loader is brief and never blocks interaction once finished; reloading shows it again. Timings are in the motion table.

## §3 Navigation
A floating pill navigation bar sits near the top centre: an off-white rounded bar with small links "Work", "Services", "Process", and "Questions". To its right, a separate black pill button reads "Shall we talk?" and links to hello@maren-studio.example. The bar stays visible while scrolling and shifts slightly as the page moves.

## §4 Hero
On the pale warm-grey ground, the hero headline in huge serif reads: "Every brand begins with a conversation". Around and between the lines sit hand-drawn flowers in orange, mustard yellow, light blue, purple, and teal-green, each with a dark wobbly outline and a simple stem. The flowers pop in one after another, then keep gently floating and wiggling. A short paragraph under the headline reads: "I help small businesses look like the thing they already are — clear, warm, and impossible to confuse with anyone else." A black pill button reads "See the work".

## §5 Introduction
A two-column section: a portrait placeholder box labelled "Portrait of Elena in the studio, holding sketches" on one side, and on the other a large serif quote: "Hello, I am Elena." Body copy follows: "For eight years I have designed identities for bakers, therapists, florists, and one very serious chess club. The work always starts the same way: a long conversation, a short list of true things, and only then a single sketch."

## §6 Projects
A grid of large image cards with generous rounding. Each card is a placeholder box with a project name and a one-line caption:
- "Paper Gardens" — "Identity and packaging for a seed-paper company."
- "Northlight Bakery" — "A warm rebrand for a neighbourhood bakery."
- "Greenhouse Retreats" — "Booking site and printed matter for a retreat house."
- "Fern and Field" — "Naming and signage for a landscape studio."
Cards rise into view with staggered delays, and their images settle from a slight scale and offset. The first card opens the project detail view described in §11.

## §7 Services
Three tall off-white cards stand in a row: "Brand Identity" ("Logos, colour, and type systems that hold together everywhere."), "Visual Direction" ("Photography and illustration guidance for launches and seasons."), and "Launch Design" ("Websites, packaging, and print for the day you open the doors."). As the row scrolls into focus, the card in focus expands while its neighbours narrow, using an animated column layout; on smaller screens the cards stack.

## §8 Process
A horizontal timeline of four numbered steps: "01 Listen" — "A long conversation about the business and the people behind it."; "02 Define" — "We name the audience, the promise, and the three true things."; "03 Design" — "Sketches become a system: mark, colour, type, and voice."; "04 Launch" — "Files, guidelines, and a calm handover you can actually use." The step nearest the centre of the viewport highlights with a background colour change as scrolling passes it.

## §9 Testimonials
A row of four tall coloured cards in orange, mustard yellow, light blue, and teal-green. Each carries a short quote and a fictional name:
- "She heard the business before she drew anything." — Marta, bakery owner
- "Our bookings doubled in one season." — Jonas, retreat host
- "Finally, a logo our customers photograph." — Priya, florist
- "Calm, funny, and ruthlessly clear." — Tomas, chess club founder
Like the services row, the card in focus expands as the row scrolls through the viewport.

## §10 Questions
A list of question rows separated by hairlines, each with a plus sign at the right. Questions: "How long does an identity take?", "What do you need from me to start?", "Do you work with businesses outside the city?", and "What does a typical project cost?". Opening a row reveals its answer and rotates the plus sign into a cross. The first answer reads: "Most identities take four to six weeks from first conversation to final files." The remaining answers are short paragraphs in the same plain tone, written to match. Only one row needs to be open at a time.

## §11 Project detail view
Opening the first project shows a detail view: a blurred photo placeholder background labelled "Blurred garden photograph", a large white serif title "Paper Gardens", and a project story in three numbered parts — "01 The problem", "02 The idea", "03 The result" — each with a short paragraph. Below are a services list ("Identity, Packaging, Art direction") and a related-projects row reusing the other project cards. The title rises and fades in on arrival.

## §12 Footer
A black footer with very large white serif text: "Tell me about your project." Two pill buttons sit beneath: "Message us" and "Call us", both inert links to hello@maren-studio.example. A small footer row carries "Maren Studio", "Working worldwide from a small sunny room", and https://social.example/maren-studio. A small peach dot trails the cursor in the footer area on devices with a fine pointer.

## §8A Motion Table
All durations below were measured from the rendered page or its styles; anything not measured is marked not recorded and must not be given an invented timing.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Loader monogram strokes (three groups) | Drawn sequence, staggered delays 0ms, 400ms, 800ms | 2800ms | cubic-bezier(0.45, 0, 0.55, 1) |
| Load | Loader overlay | Fades out, then visibility switches after a 700ms delay | 700ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Load | Hero flowers | Pop in from scale 0.2 and rotate -25deg, delays 150ms, 350ms, 550ms | 900ms | cubic-bezier(0.3, 1.5, 0.5, 1) |
| Auto, looping | Hero flowers | Float up 3 percent and tilt -1.5deg, delays 1200ms and 1600ms | 8000ms | ease-in-out |
| Auto, looping | Hero flower | Wiggles rotate 3.5deg to -3.5deg, delay 1400ms | 7000ms | ease-in-out |
| Load | Hero and intro text lines | Rise 0.22em, fade in, and unblur from 6px, delays 50ms to 540ms in 70ms steps | 1100ms | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Scroll (mobile) | Headings, paragraphs, buttons | Rise and fade into view | 1600ms | cubic-bezier(0.22, 0.61, 0.36, 1) |
| Scroll | Project cards | Rise 24px and fade in, delays 150ms to 550ms | 800ms transform, 600ms opacity | cubic-bezier(0.22, 0.8, 0.2, 1) transform, ease opacity |
| Scroll | Project card images | Opacity fades in; translate and scale settle | 1200ms opacity, 900ms translate/scale | cubic-bezier(0.4, 0, 0.2, 1) opacity, cubic-bezier(0.22, 0.8, 0.2, 1) translate/scale |
| Scroll | Service and testimonial rows | Focused card expands as column widths animate | 700ms | cubic-bezier(0.22, 0.8, 0.2, 1) |
| Scroll | Process step highlight | Background colour changes on the centred step | 1000ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll | Testimonial quotes | Opacity fades in | 500ms | ease |
| Click / hover | Question row plus sign | Plus rotates into a cross | 500ms | cubic-bezier(0.65, 0, 0.25, 1) |
| Click / hover | Question row panel | Padding opens as the answer reveals | 600ms | cubic-bezier(0.65, 0, 0.25, 1) |
| Hover | Links | Text colour changes | 400ms | ease |
| Hover | Buttons | Background colour and shadow change | 600ms | ease |
| Scroll | Floating navigation bar | Bar transform shifts with scroll state | 500ms | cubic-bezier(0.22, 0.8, 0.2, 1) |
| Pointer move | Peach cursor dot | Dot resizes and recentres on the pointer (width, height, margins) | 350ms | cubic-bezier(0.22, 0.8, 0.2, 1) |
| Load | Project detail title | Rises 40px and fades in after a 1000ms delay | 1800ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Load | Whole loader, total time on screen | A few seconds observed; exact total not recorded | not recorded | not recorded |

## Responsive
The page was observed rendered at desktop 1440x900 and mobile 390x844. At mobile width the loader, flower pop and loops, staggered text rise, and pill navigation all still run; headings, paragraphs, and buttons use the slower 1600ms rise-and-fade reveal, and project cards keep their staggered rise. The mobile page is slightly taller than the desktop page, consistent with stacked cards. Exact mobile arrangements of the services and testimonial expansion rows were not verified beyond the rendered pass, so stack those cards full-width at small widths and keep the expansion effect for wide screens only.

## What does not exist
- No shop, checkout, blog, or account area.
- No playable video or audio.
- No award side tab.
- No additional project pages beyond the one detail view.
- No contact form; contact is by the example email address and footer buttons only.

## Build
Build one self-contained page with the loader, homepage sections in the order above, and the project detail view reachable from the first project card. Use the measured palette and type character from §1, hand-drawn flower shapes in the accent colours described, labelled placeholder boxes for every photo, and the motion values from §8A exactly where given.

## Verify
Check that the loader sequence plays once and clears; that flowers pop in with their delays and then float and wiggle; that text lines rise in 70ms steps; that service and testimonial cards expand on scroll at desktop width; that question rows open with the rotating plus; that the project view title rises in; that everything reads in English with fictional names only; and that no real brand names, image addresses, or non-example links appear anywhere.
