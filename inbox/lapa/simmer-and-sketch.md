---
title: Simmer & Sketch
sourceUrl: https://seasoned.koto.studio/
siteType: Editorial
author: tole
tags: cookbook-guides, branding-education, retro-video, spinning-books, playful-editorial
---

# Simmer & Sketch

## Role

You are a front-end developer building a one-page editorial site for Simmer & Sketch, a fictional studio project that teaches brand-making as if it were home cooking. The page presents six illustrated guidebooks about building brands, a small retro video channel, an invitation to request a future guide topic, and — below the main page — one opened guidebook laid out as a stack of reading panels. The whole piece is a joke told straight: strategy is choosing the dish, identity is plating, tone of voice is seasoning, and keeping customers is getting them to ask for seconds. Everything named on the page is invented for this build: the project, the studio, the guidebooks, their titles, the channel programmes, the praise quote, the credits, and every line of copy. Add nothing beyond this specification: no shop, no checkout, no accounts, no blog, no chat widget, and no banner of any kind.

## Goal

One self-contained page that feels like a cheerful retro cookery programme crossed with a design-studio shelf. It opens on a pale sky-blue splash panel with an oversized script wordmark, then moves onto a warm cream ground with brown ink, where a looping retro cooking clip sits beside a huge condensed headline and a slowly presented circular badge. Six colourful guidebook covers stand in a row, four of them turning in three dimensions on long linear loops at different speeds, so the shelf never quite sits still. A tiny indicator dot on a channel card pulses gently, a fine film-grain layer shivers over the whole page in quick stepped jumps, and the main request button wobbles a couple of degrees when hovered. Everything else is calm and readable: scroll-driven drifts, fades, and carousel movement whose timings were not recorded are presented as settled, static layouts rather than invented animation. All video, photography, and cover artwork are labelled placeholder boxes — nothing external is loaded, no audio plays, and no real brand, studio, person, or product is referenced anywhere.

## Rules

- Use only the fictional project name, studio, guidebooks, programmes, credits, and copy written in this prompt. Never substitute a real studio, publication, broadcaster, or person.
- Keep the palette to the measured colours listed in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Tones not in that list are described in words only and mixed from the listed colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the splash panel leaving, a scroll reveal, the cover shelf drifting sideways, the circular badge turning, or the opened guidebook sliding horizontally.
- Respect reduced-motion preferences: when reduced motion is requested, the four guidebooks rest facing the reader, the indicator dot stays lit, the grain layer rests or disappears, and the button wobble is removed.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@simmerandsketch.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: retro kitchen clip, presenter lifting a cloche".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, in any language, and no small floating consent icon either.
- The topic-request panel is inert labelled text and inert controls, never a working form: nothing is typed, chosen, or submitted, and there is no form element anywhere on the page.
- Video panels are still labelled placeholders; they do not play, autoplay, loop, or show controls or sound.

# Replica Specification

## §1 Palette and type

Measured colours, and only these hex values:

- Pale sky blue #90bcf3: the splash panel ground and quiet highlight fields behind the hero.
- Bright broadcast blue #3988e9: channel labels, small markers, and one guidebook cover field.
- Warm cream #fff7e5: the main page ground.
- Soft parchment #fef2d9: alternating panel grounds and the opened-guidebook reading panels.
- Off-white #fffdf1: card faces, cover highlights, and text on dark fields.
- Cocoa brown #572c21: headings, body text, rules, and outlines — the page's ink.
- Tomato red #e23f2c: the primary request button, stamps, and loud cover accents.
- Paprika orange #ff6900: secondary accents, topic markers, and cover fields.
- Mustard yellow #fad006: badge fields, highlights, and cover fields.
- Bubblegum pink #f78da7: cover fields, sticker shapes, and soft accent panels.
- Herb green #67a671: cover fields and small fresh accents.
- Charcoal #313131: small print, captions, and the darkest placeholder shading.

Any further tone — a deeper brown for shadows, a paler blue wash, a muted version of a cover colour — is mixed from the colours above at partial opacity or described in words; never introduce another hex value. Corners are mostly square or gently rounded, like printed cards and book covers; buttons are fully rounded pills. Rules and outlines are thin cocoa strokes. Shadows, where used, are soft and warm, mixed from cocoa brown at low opacity.

Typography by character only, never by name. Headlines use a large, bold, condensed display sans-serif, set tight and uppercase-leaning, poster-sized in the hero and still commanding at section level. The wordmark uses a flowing retro script face, very large on the splash panel and smaller in the footer. Body text is a small, plain, neutral sans-serif at a modest reading size, with occasional passages in a bookish serif for the opened-guidebook panels, as if lifted from the printed page. Small labels — station numbers, topic tags, credits, footer strip items — use a chunky monospace face with a slightly retro broadcast feel, set in uppercase with generous letter spacing. Nothing is set in a delicate or high-fashion face; the mood is friendly, printed, and a little theatrical.

## Splash panel

The page opens with a full-screen pale sky-blue panel carrying nothing but the wordmark "Simmer & Sketch" in the flowing retro script, set enormous and centred, in cocoa brown. A small monospace line beneath reads "A FIELD GUIDE TO MAKING BRANDS, SERVED WARM". The panel is a static opening section at the top of the page: it does not block the rest of the content, does not need dismissing, and carries no button, spinner, or progress indicator. No timing for a splash panel appearing, holding, or leaving was recorded, so it simply rests as the first screen and the reader scrolls past it. Do not invent a fade, slide, or timed dismissal for it.

## Hero and video channel

Below the splash, on the warm cream ground, the hero pairs a wide video panel with oversized type. The video panel is a labelled placeholder reading "Placeholder: retro kitchen clip — presenter in a checked apron presenting a finished dish to camera", framed like an old broadcast still with a thin cocoa outline. In one corner of the panel sits a small monospace station label reading "STATION 01", and near the panel a circular badge — a mustard-yellow disc with a cocoa outline and curved-feeling stacked text reading "FRESH GUIDES · SERVED WEEKLY ·" — rests beside the headline. The badge is static in this build: a slow turn was observed on the reference page but no duration was recorded, so do not rotate it on an invented timing.

The hero text carries a small uppercase eyebrow, "THE BRAND-MAKING KITCHEN", above the condensed headline "Bring it to the boil." A short invented paragraph follows: some brands are thrown together from whatever was in the cupboard, while the memorable ones are planned like a good dinner — a clear idea of who is coming, what they are hungry for, and how the evening should feel. A rounded tomato-red pill button reading "Browse the shelf" anchors down to the guidebook row; it is one of the wobbling buttons described in the motion table.

Beneath the hero, a channel strip presents four smaller video cards in a row, labelled "STATION 01" through "STATION 04" in the monospace face, each a still placeholder panel with an invented programme title beneath: "Tasting the brief", "Plating the identity", "Seasoning the words", and "Seconds, please". The first card carries a tiny round indicator dot, about eight pixels across, in its top corner; the dot pulses by fading fully out and back on a 2000 ms linear loop, repeating infinitely, as recorded in the motion table. The other cards have no dot. No card plays video, shows controls, or makes sound.

## Introduction

A centred introduction block on the cream ground carries a short invented manifesto in the serif-leaning reading voice: whether you are plating your first brand or sharpening a craft you have practised for years, there are many ways into this kitchen. What matters is decent raw material, a handful of core skills, and a loose sense of how they fit together — the rest is tasting as you go. Keep the block narrow, generously spaced, and free of buttons or imagery; it is a breath between the broadcast hero and the bookshelf.

## The guidebook shelf

The shelf section opens with the heading "This season's shelf" and a line explaining that six short, tasty guides are ready to help readers find their footing in brand-making. Below, six guidebook covers stand in a horizontal row, each a tall portrait panel with a cocoa outline, a coloured field, the guide title in the condensed display face, a small monospace volume label, and a labelled placeholder area for cover artwork. The six fictional guides, in order, are:

1. "First, decide the dish" — volume one, on the bright broadcast blue field, artwork placeholder of an empty plate with a question mark.
2. "A big idea, well spiced" — volume two, on the bubblegum pink field, artwork placeholder of an oversized chilli.
3. "Tell it like a menu" — volume three, on the mustard yellow field, artwork placeholder of a handwritten menu card.
4. "Make it look edible" — volume four, on the paprika orange field, artwork placeholder of a glossy plated dessert.
5. "Never serve it lukewarm" — volume five, on the herb green field, artwork placeholder of steam curling from a bowl.
6. "Get them back for seconds" — volume six, on the tomato red field, artwork placeholder of an empty chair pulled up to a table.

Four of the six guidebook objects turn continuously in three dimensions around their vertical axis, rotating from a three-quarter back view through a full turn — from 270 degrees to 630 degrees of Y rotation — on linear infinite loops, exactly as recorded in the motion table: one completes a turn in 8000 ms with no delay, one in 9000 ms starting 7000 ms into its cycle, one in 10000 ms with no delay, and one in 12000 ms starting 11000 ms into its cycle, so the four are never in step and the shelf always has a cover mid-turn, showing its spine or back. Which four covers carry the turn was not mapped to titles, so assign the four timings to four of the covers in shelf order and let the remaining two rest facing the reader. Give each turning book a simple spine and back panel in a deeper mix of its cover colour so the rotation reads as a physical object, and keep titles readable whenever a cover faces front. Under reduced motion all six rest facing the reader.

On the reference page, scrolling also drifted the covers sideways with the centre cover enlarging; no duration for that drift was recorded, so the shelf here is a settled row — do not add scroll-linked sliding, scaling, or tilting on invented timings. Hovering a cover produced no recorded change, so covers stay still on hover beyond their continuous turn.

## What the guides are for

A quieter section on the soft parchment ground explains the service behind the shelf, still in cooking language: the studio behind the project helps teams cook up brands of their own, and the guides are the recipes it is happy to share. A scrolling-feeling list of topic labels runs down or across the section in the monospace face, each with a small paprika-orange marker: "The cooking process", "Words and naming", "Screens and sites", "Looking after clients", "Making and production", and "Something else entirely". The list is static text; no marquee timing was recorded, so do not scroll it on an invented loop. A short paragraph notes that every guide is short enough to read over lunch and practical enough to argue with.

## Fresh thinking section

A large condensed heading, "New flavours in brand-making", introduces a short editorial block: tastes change, ingredients change, and the kitchens that stay interesting are the ones that keep tasting. Two or three short invented paragraphs follow, arguing that a brand is not a logo with garnish but the whole meal — the welcome, the pacing, the seasoning, and the reason people book again. A wide labelled placeholder photograph sits beside or beneath the text: "Placeholder: studio table covered with printed covers, colour swatches, and coffee cups". No reveal or fade timing was recorded for this section, so text and image rest in place.

## Request a guide

The closing call-to-action carries the heading "Room for seconds?" and an invented line: these guides do not write themselves, so if there is a topic you are hungry for, tell the kitchen and it might just get cooked. A rounded tomato-red pill button reading "Request a topic" sits beneath; like the hero button, it wobbles on hover over 500 ms with ease-in-out, rocking a couple of degrees each way, as recorded in the motion table.

Below the button, the request panel is presented as inert labelled text, styled like a paper order ticket with a dashed cocoa outline on off-white. It shows a topic selector as a row of six inert topic chips matching the topic list above, a confirmation line reading "Order noted!", and three inert pill controls reading "Send the ticket", "Close", and "Submit". None of these accept input, open anything, or submit anything; there is no text field, no dropdown behaviour, and no form element. Small print on the ticket, in invented words, jokes that a service charge of curiosity applies, that voting for topics closes at the end of the season, and that readers may pop back any time. The panel is part of the page layout, not a popup, and it never appears or disappears on a timing.

## Footer

The footer sits on the cream ground under a thin cocoa rule. A repeating-feeling strip of monospace items runs across it, rendered once as a static row: "FREE TO BROWSE", "NO MEMBERSHIP", "NO SUBSCRIPTION", "HELLO@SIMMERANDSKETCH.EXAMPLE", and "FOLLOW THE KITCHEN". Beneath, the script wordmark repeats at small size beside invented credits in the monospace face: "Cooked up by Paprika Lane Studio", "Built by the Night Shift", and "Est. 2025". Two inert policy links, "The Privacy Notes" and "The House Rules", sit alongside plain navigation labels for the shelf, the channel, and the request ticket, all pointing to in-page anchors or .example addresses. A small copyright line names the fictional project. No banner, floating icon, or settings popup is built, whatever the link labels say.

## The opened guidebook

Below the footer of the main page — or, if the page is split, as the linked reading view — the first guide, "First, decide the dish", is presented opened, as a stack of reading panels on the soft parchment ground. On the reference page these panels slid sideways as the reader scrolled; no duration for that slide was recorded, so here they stack vertically in reading order and rest still.

The cover panel repeats the guide title at poster size on the bright broadcast blue field, with the invented subtitle "For the cook who has no idea where to start" and a praise line in invented words — called the standout starter guide of the season by one happy reader — attributed simply to "A reader". An introduction panel follows: before any design or writing begins, settle on the outcome you want; making that plan is where the real work starts. A definitions panel defines two terms in invented words: a plan is a course of action drawn up to reach a distant goal, and a brand plan is a course of action that steers how people see and think about a business.

An analogy panel pictures being hungry and about to cook without knowing what to aim for — hard to choose, harder to shop for. Four inert food-choice chips appear: "Salad", "Fish", "Pasta", and "Meat". A line notes that in this kitchen, work starts by asking a standard set of questions to gather the makings of a dish that works. Three numbered questions follow: who is this meal for, what makes it special, and how should it make people feel.

A method panel, headed "Turning the idea into a meal", argues that a strong brand plan tells a deliberate, flattering story about a business, then gives three steps: understand the business — immerse yourself in what it offers, its category, its customers, and its culture; look far and wide — the deeper the understanding, the stronger the concept, speaking to everyone from investors to staff; and shape the story — take the chosen idea and turn it into a tale about the business that feels alive.

A frameworks panel notes that frameworks come in all shapes and sizes, shows four large framework words — "Purpose", "Personality", "Positioning", "Proposition" — and explains in invented words that frameworks change with what a business needs but are often built from why it exists, what it does differently, and how it carries itself day to day. A line adds that the best plans fit in words anyone in the company can grasp and feel fired up by: one sharp idea can outweigh a hundred-page deck. A word-cloud panel scatters the words "Planning", "Story", "Naming", "Marketing", "Operations", "Values", "Culture", and "Design" at varied sizes, with a line explaining that planning matters because it is the starting point for every part of a brand's expression, keeping it coherent and deliberate. A closing panel invites the reader to the next guide and back to the shelf, as inert anchor links. No motion timing was recorded for the opened guidebook; every panel rests static.

## Grain overlay

A fine film-grain layer sits over the entire page: a fixed, full-screen, pointer-transparent overlay with a subtle repeating noise pattern mixed from cocoa brown and off-white at very low opacity, so text and covers remain perfectly readable beneath it. The grain shivers by jumping its background position in stepped increments on a 200 ms loop with steps(10) easing, repeating infinitely, exactly as recorded in the motion table — a quick, mechanical flicker rather than a smooth drift. It never intercepts clicks, never dims the page, and under reduced motion it rests still or is removed entirely. Build the noise from a tiny repeating pattern drawn in code; load no image file.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Delay | Easing | Keyframes / notes | Status |
|---|---|---|---|---|---|---|---|
| Continuous | Four guidebook objects on the shelf | Rotate around the vertical axis from 270 degrees to 630 degrees, showing cover, spine, and back | 8000 ms, 9000 ms, 10000 ms, and 12000 ms (one per book) | 0 ms, −7000 ms, 0 ms, and −11000 ms respectively, so the books start out of step | linear, infinite | Confirmed in rendered capture at the desktop size; which titles carry the turn was not mapped, so assign in shelf order | Rendered |
| Continuous | Indicator dot on the first channel card | Opacity fades fully out and back, a gentle broadcast pulse | 2000 ms | 0 ms | linear, infinite | Confirmed in rendered capture at the desktop size; sampled opacity reached both 0 and 1 | Rendered |
| Continuous | Film-grain overlay | Background position jumps in stepped increments, a quick mechanical shiver | 200 ms | 0 ms | steps(10), infinite | Confirmed in rendered capture at both captured sizes; overlay is fixed and pointer-transparent | Rendered |
| Hover | Primary pill buttons ("Browse the shelf", "Request a topic") | Rock a couple of degrees each way and settle, a playful wobble | 500 ms | 0 ms | ease-in-out | Confirmed in rendered capture at the desktop size on hover | Rendered |
| Load | Splash panel | Rests as a static opening screen; reader scrolls past | not recorded | not recorded | not recorded | A splash held for a few seconds on the reference page; no duration measured, so invent no timed dismissal | Not recorded |
| Scroll | Guidebook shelf | Settled row; no sideways drift or centre enlargement | not recorded | not recorded | not recorded | Scroll-driven drift observed; no measured duration | Not recorded |
| Continuous | Circular badge beside the hero | Rests static | not recorded | not recorded | not recorded | A slow turn was observed; no duration recorded | Not recorded |
| Scroll | Sections and text blocks | Rest fully visible; no fade-in | not recorded | not recorded | not recorded | Fade-in on scroll observed; no measured duration | Not recorded |
| Scroll | Opened-guidebook panels | Stack vertically in reading order | not recorded | not recorded | not recorded | Sideways slide on scroll observed; no measured duration | Not recorded |
| Continuous | Hero and channel video panels | Still labelled placeholders; nothing plays | not recorded | not recorded | not recorded | Looping muted clips exist on the reference page but are not built as video | Not built as video |
| Hover | Guidebook covers, channel cards, topic chips, footer links | No visible change beyond the covers' continuous turn | not recorded | not recorded | not recorded | No hover timing recorded for these elements | Observed still |
| Click | Request-ticket controls | Inert; nothing opens, closes, or submits | not recorded | not recorded | not recorded | The ticket is labelled text, never a working form | Not recorded |

Inspection-only values that must not be built: a delayed slide transition belonging to a consent dialog that is never built on this page, and any small interface transitions that were never tested. Do not build a dialog of any kind, and do not borrow those values for any element above.

## Responsive

Only two viewport sizes were captured for this specification: a desktop size of 1440 by 900 and a mobile size of 390 by 844. Claim nothing beyond those two. At the desktop size the layout is as described: splash panel, hero pairing video and headline, four channel cards in a row, six covers on the shelf, and the opened guidebook stacked below. At the mobile size the capture confirmed the page, the grain overlay, and the station labelling, but the full mobile layout — how the shelf, channel cards, and ticket rearrange — was not verified in detail. Build the mobile view as a sensible single-column stack: splash wordmark scaled to fit, hero text above its video panel, channel cards and covers in a single column or a swipeable row with the four turning books keeping their recorded timings, topic chips wrapping, and the ticket full width. Present that stacking as a build convenience, not as an observed layout, and claim no intermediate breakpoints or tablet arrangement.

## What does not exist

- No consent or cookie banner, popup, dialog, or floating consent icon, in any language.
- No working form, text field, dropdown, checkout, shop, price, login, or account area; the request ticket is inert labelled text.
- No playing, autoplaying, or looping video, and no audio, controls, or sound toggle.
- No loader, progress bar, timed splash dismissal, scroll-jacking, or horizontal scrolling section.
- No blog, news feed, careers page, newsletter signup, or chat widget.
- No real studio names, publication titles, broadcaster names, credits, or copy from any existing project; everything is fictional and written for this build.
- No award badge, countdown timer, exit-intent prompt, or social feed embed.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no scripts loaded from elsewhere, and no network calls of any kind. Use generic font stacks chosen by character — a bold condensed sans for headlines, a flowing script generic for the wordmark, a plain sans for body, a bookish serif for reading panels, and a chunky monospace for labels. Draw the badge, markers, chips, spines, and book backs with plain shapes and the listed colours; every video still, photograph, and cover artwork area is a labelled placeholder box using only the listed colours at full or partial opacity. The four guidebook turns, the indicator pulse, the grain shiver, and the button wobble use exactly the durations, delays, and easings in the motion table; everything marked not recorded rests still or changes state plainly. Links point only to in-page anchors or .example addresses. The page must remain fully readable with motion disabled, with the books facing front, the dot lit, and the grain resting.

## Verify

- Check that the only hex values anywhere in the build are the twelve listed in the palette section.
- Check that four guidebooks rotate from 270 to 630 degrees on linear infinite loops of 8000, 9000, 10000, and 12000 ms with delays of 0, −7000, 0, and −11000 ms, and rest facing front under reduced motion.
- Check that the indicator dot pulses over exactly 2000 ms linear infinite, the grain shivers over 200 ms with steps(10), and primary buttons wobble over 500 ms ease-in-out on hover, with no other invented durations anywhere.
- Check that no banner, dialog, popup, form, playing video, audio, loader, or chat widget exists in the build, and that the request ticket is inert.
- Check that every name, title, credit, and line of copy is the fictional one written in this prompt, and that the only email address ends in .example.
- Check the layout at 1440 by 900 and at 390 by 844, and make no claim about any other size.
- Check that all placeholder boxes carry descriptive labels and that the page reads coherently with placeholders unfilled and motion disabled.
