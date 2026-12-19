---
title: Volar Studio
sourceUrl: https://grubogrubo.com
siteType: Agency & Studio
author: tole
tags: studio, 3d, dark, motion, film
---

# Volar Studio

## Role

You are a front-end developer building a single-page site for Volar Studio, a fictional creative studio making films, animation, interactive work, and small games: a black, theatrical homepage with oversized lettering, a pinned chapter sequence, services, a client marquee, team and founder blocks, and a callback call to action. Add nothing that is not specified.

## Goal

One self-contained page like a dark stage: full-screen hero with tall lettering and a hummingbird motif, five scroll chapters, a manifesto, seven service tiles, a slow client marquee, team and founder blocks, and a closing invitation to leave a phone number. All media is labelled placeholder boxes; load nothing external.

## Rules

- Use only the fictional brand, people, clients, and copy written in this prompt.
- Keep the page on a black ground from top to bottom; colour arrives through tiles, imagery placeholders, and small interface accents.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every chapter, reveal, and marquee in its settled state with no looping movement.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@volar-studio.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: hummingbird render" or "Placeholder: founder portrait".

# Replica Specification

## §1 Palette and type

No measured hex values are available for this design, so colours are described in words only. Do not invent hex values; choose named or clearly described colours that match these descriptions:

- Black: the page background, the hero stage, and the chapter stage.
- White: the main text, the tall hero lettering, chapter titles, and hairline rules.
- Vivid violet-purple: most of the seven service tiles and the main accent moments.
- Orange-red: one service tile, used as the single hot interruption in the grid.
- Teal and warm orange: colours inside the imagery placeholders and the hummingbird motif.
- Pale grey: secondary text, captions, counters, and quiet labels.
- Dark charcoal: raised panels, the language menu, and tile borders at rest.

Typography by character only: hero and chapter lettering is a very tall, condensed, heavy grotesque in tight capitals, letters rising one by one from behind a mask. Headings are large bold neutral grotesque; body copy is a medium neutral grotesque; eyebrows, counters, and labels are small monospace or small-caps with wide spacing. Sizes run from small labels near three quarters of the base to display sizes of six to eight times the base, fluidly clamped at the top. Corners are square or gently rounded; pills are fully round.

## Top bar

A slim fixed bar over the black stage: tall narrow "VOLAR" wordmark on the left; uppercase Work, Studio, Insights, and About Us links, with Work scrolling to the chapter sequence; a pill Contact button and an "EN" language selector at the far right. The selector opens a small dark menu with two or three language rows. A small edge cluster, such as a scroll hint and a recording dot with blinking caret, may sit at the screen edge.

## Hero

The hero fills the first viewport. Enormous tall white capitals spell "SMALL IS NOT OUR SIZE.", cropped by the edges. A hummingbird motif hovers between the letters as a placeholder panel, "Placeholder: hummingbird render", with teal and orange swatches. A thin rule draws under the headline; corner labels read "Creative ideas" and "Visual production"; a scroll hint line loops at the bottom centre; three soft background layers drift in opposite phases. Hummingbird and lettering movement is not recorded; keep both settled.

## Pinned chapter sequence

Below the hero, a pinned sequence presents five chapters, one per scroll step. Each has a monospace index such as "01 / 05", a huge title whose letters rise from below a mask, a rule drawing from the left, a short paragraph, an arrow enter button, and a right panel with a placeholder such as "Placeholder: chapter film still". The fictional chapters are:

1. "Signal" — a launch film for a fictional audio brand, Northline Audio.
2. "Bloom" — a product story for a fictional skincare label, Petal and Post.
3. "Orbit" — an interactive teaser for a fictional space game, Low Orbit.
4. "Harvest" — a short drama series for a fictional streaming label, Fieldnote.
5. "Static" — an artificial-intelligence workshop series for fictional teams.

Under the sequence, one wide line reads "PAST THE FRAME." The scroll-step duration is not recorded; chapter pieces use the measured timings, and the sequence must also work as five stacked panels without pinning or with reduced motion.

## Idea statement and competences

Heading "THE IDEA LEADS.", then two short paragraphs: start with one strong idea, then choose film, animation, code, or play to serve it; complex subjects become clear, memorable experiences. A competence list follows in hairline rows: direction, design, animation, three-dimensional work, development, sound, production, each revealing on scroll.

## Services grid

Seven large tiles in an uneven grid, six vivid violet-purple and one orange-red, each with a number, title, one line of description, and a corner arrow: Advertising films; Social and digital; Animation; Short dramas; Product and computer-generated imagery; Web, apps, and games; Artificial-intelligence workshops. Playful motifs decorate some tiles: blinking recording dot and caret, bouncing characters, a floating heart, a stepped game drop with blinking start prompt, and a projector flicker on hover. Hover changes border and arrow colour and shifts the arrow at the measured timing.

## Client marquee

A slow marquee carries fictional client names in one row — Northline Audio, Petal and Post, Low Orbit, Fieldnote, Harbor Bank, Museum of Light — each with a labelled logo placeholder, looping by translating half its width. Logos fade and names change colour on hover at the measured timing; names stay readable with animation disabled.

## Team and founder

A team block with kicker, heading, lead paragraph, two biography paragraphs, a counter, an awards label, and award entries, all revealing with the shared stagger. Portraits are placeholders with fictional names, for example "Placeholder: portrait of Mara Voss, creative director". A founder block follows: large portrait placeholder, signature-style name label, and a thin progress bar filling with scroll. Portrait hover uses the measured timing.

## Articles

A small insights row shows three article cards with labelled cover placeholders, fictional headlines such as "Why small teams make loud work", "A field guide to playable advertising", and "Notes on directing a hummingbird", plus a date and a reading-time label on each card. Covers scale and filter slightly on hover with the measured timing. The cards are anchors to .example addresses.

## Contact call to action

The page closes on black with the huge heading "LET'S MAKE IT VOLAR." and the line "LEAVE YOUR NUMBER AND WE WILL CALL BACK". Below sits a single phone-number field with a round submit arrow, presented as a visual call to action; submitting does not send data anywhere. A quiet footer line repeats the studio name, the fictional city of Velmar, and hello@volar-studio.example.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. Delays are part of the effect where listed.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Hero headline text | Letters rise from below a mask, opacity from 0 | 640 ms, headline 760 ms with 100 ms delay | not recorded |
| Load | Hero rule | Rule draws from scaleX 0 | 720 ms, 60 ms delay | not recorded |
| Auto | Three background layers | Slow drift to translate 2 percent, minus 1 percent and back, alternating, delays 0 ms, minus 4000 ms, minus 7000 ms | 13000 ms loop | ease-in-out per keyframe |
| Auto | Scroll hint line | Line grows and shrinks, opacity cycling | 2000 ms loop | ease-in-out |
| Enter or scroll step | Chapter index | Fades in | 500 ms | ease |
| Enter or scroll step | Chapter title letters | Each letter rises from translateY 110 percent, delay 28 ms per letter, observed from 0 ms to 504 ms | 900 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Enter or scroll step | Chapter rule | Draws from scaleX 0, 50 ms delay | 800 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Enter or scroll step | Chapter paragraph and enter button | Rise from translateY 24 px, opacity from 0, delays 300 ms and 400 ms | 700 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll step | Chapter right panel | Panel moves into place while opacity settles | 680 ms movement, 400 ms opacity | cubic-bezier(0.22, 1, 0.36, 1) movement, ease opacity |
| Scroll step | Outgoing chapter index, title, paragraph, enter button | Transform, filter, and opacity settle as the chapter changes | 240 ms transform, 220 ms filter and opacity | ease |
| Scroll | Headings, paragraphs, team and founder blocks | Reveal from translateY 27 px and opacity 0, delays staggered 0 ms, 75 ms, 150 ms, 225 ms, 300 ms | 1000 ms transform, 900 ms opacity and filter | cubic-bezier(0.16, 1, 0.3, 1) transform, ease opacity and filter |
| Auto | Chapter or work video placeholder | Crossfades to the active frame | 700 ms opacity | ease |
| Auto | Recording dot and caret | Hard blink, half the cycle visible | 1000 ms loop | steps(1) |
| Auto | Bouncing characters | Rise and settle, delays staggered roughly 110 ms to 330 ms | 900 ms loop | ease per keyframe |
| Auto | Floating heart motif | Floats up from translateY 6 px, opacity from 0 | 1200 ms | ease-out |
| Auto | Game motif pieces | Drop in seven visible steps | 700 ms | steps(7) |
| Auto | Game start prompt | Blinks after a 900 ms delay | 1000 ms loop | steps(1) |
| Hover | Service tile | Border colour, arrow colour, and arrow transform change | 250 ms | ease |
| Hover | Service tile projector motif | Opacity flickers between full and 0.6 | 160 ms loop | steps(2) |
| Hover | Navigation links, Contact pill, language button | Background and border colour change | 200 ms | ease |
| Click | Language menu | Transform, opacity, and visibility open and close | 220 ms | ease |
| Auto | Client marquee track | Translates to minus 50 percent and loops | 136000 ms loop | linear |
| Hover | Client logo and name | Logo opacity and name colour change | 300 ms | ease |
| Scroll | Viewport interface cluster | Fades as sections change | 450 ms opacity | ease |
| Scroll | Header | Fades between states | 500 ms and 450 ms opacity, measured stylesheet values | not recorded |
| Hover | Team portrait placeholder | Scales gently | 1200 ms | cubic-bezier(0.17, 0.84, 0.18, 1) |
| Hover | Article cover placeholder | Scales and filters | 650 ms transform, 500 ms filter | cubic-bezier(0.18, 0.8, 0.2, 1) |
| Scroll | Founder progress bar | Width follows scroll position, scrubbed with no fixed total | 80 ms smoothing | linear |
| Auto | Hummingbird and three-dimensional lettering | Hovering and scroll-linked movement | not recorded | not recorded |
| Scroll | Chapter sequence step | One chapter advances per scroll step | not recorded | not recorded |

## Responsive

The design was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844. At the mobile size, the reveal motion, the client marquee, the language menu, and the client logo hover values were observed in rendered form, so those behaviours must exist on small screens, with hover treated as a tap or focus state. Measured stylesheet breakpoints sit at 1024 px and 768 px, with hover-only and reduced-motion variants. Below those widths, stack the chapter panel under its title, keep the five chapters readable as stacked panels if pinning becomes unreliable, collapse the services grid to one column, and keep the hero lettering cropped rather than shrinking it into a small headline. Exact mobile spacing, menu layout, and tile order beyond those observations were not verified; make conservative choices that preserve the order and hierarchy above, and do not claim pixel-level mobile fidelity.

## What does not exist

- No separate Work page; Work is an anchor to the chapter sequence.
- No light theme and no theme switch.
- No shop, pricing table, booking flow, or account area.
- No real photography, video, logos, or external media; placeholders only.
- No invented timings for the hummingbird, the lettering, or the scroll step.
- No additional chapters, services, or client names beyond the fictional sets above.

## Build

One self-contained page with semantic landmarks and sections in the stated order. Custom properties for the described colours, fluid clamp display type, transform and opacity for all animation. Chapter sequence as scroll-driven state degrading to stacked panels; reveals via intersection observer at the measured stagger; marquee as a duplicated track translating minus 50 percent. Visible focus states, keyboard-operable language menu, and a real label on the phone field.

## Verify

Check the finished page against this prompt: black ground throughout; hero lettering cropped and dominant; five chapters in order with letter-by-letter titles; seven service tiles with six violet-purple and one orange-red; marquee looping at the measured slow speed; reveal stagger matching the table; language menu opening in 220 ms; no external media, no real brand names, no addresses other than .example; reduced-motion mode showing everything settled; and a 390 px wide layout with no horizontal scrolling and every section still reachable in order.
