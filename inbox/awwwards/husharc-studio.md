---
title: Husharc Studio
sourceUrl: https://stillness.webflow.io/
siteType: Agency & Studio
author: tole
tags: agency, studio, editorial, branding, portfolio
---

# Husharc Studio

## Role

You are a front-end developer building the single-page website of Husharc Studio, a calm, editorial design studio for brand identities and packaging. The page is one long cream column: a top bar with the studio wordmark, a short tagline, five navigation labels, and one button; a hero with a fan of five tilted photograph panels arched above a huge centred headline, an introductory sentence, and a button; an about section with a fading statement and four statistics; a featured-work list of four projects; a services list; four dated journal entries; four testimonial attributions; a strip of six photograph panels; a centred call to action; and a footer carrying a newsletter field, a copyright line, and two small plain-text badges in the bottom-right corner. Every photograph is a labelled placeholder panel in a flat measured colour or a tone described in words; no real photography, video, or audio is loaded anywhere.

## Goal

The site should feel quiet, warm, and editorial: a cream ground, black text, one rust-orange accent, warm tan and pale-green tones inside the placeholder panels, and very pale grey where the about statement fades away. Type is one plain sans-serif throughout — enormous and bold for the hero headline, medium for section headings, and small, uppercase, and bracketed for labels such as "[ABOUT US]". Motion is restrained and mostly still: the only timings recorded in rendered observation are 400 ms ease transitions of underline offset on links and buttons, a 400 ms ease-out slide of the phone-width menu panel, and 400 ms ease changes on the menu button's corners and the newsletter button's background. The hero fan, the about statement, and the project list are present in their final, settled state; no entrance, scroll fade, pinned showcase, count-up, or looping motion is built, because no duration for any of those was recorded.

## Rules

- Use only the fictional studio, projects, people, statistics, dates, and copy in this prompt. Invent no further projects, clients, journal titles, testimonial quotations, prices, or contact details.
- Keep the palette to the four measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is black, white, or a tone described in words, or one of the four at partial opacity.
- Motion must follow the motion table exactly. Where a duration is not recorded, keep the element settled in its final state, and never invent a timing to make a section feel livelier.
- The five navigation labels, the top-bar button, the hero button, the journal entries, and the call-to-action button are inert, because where they lead was never verified. Build no separate about, work, services, journal, or contact page.
- The journal entries show their date only, with no titles, and the testimonials show names and roles only, with no quotations; neither was transcribed, so neither is invented.
- The newsletter field is inert and its submit button is disabled; nothing is ever submitted, validated, or confirmed.
- Every photograph area is a labelled placeholder panel. Load no real image, logo file, icon font, video, or media file.
- The only contact address allowed is the placeholder address given in the footer section, on an `.example` domain.
- No cookie, consent, privacy, or age prompt of any kind appears, at any width, and no horizontal scrollbar is produced.

# Replica Specification

## §1 Palette and type

Four measured colours, and no others:

- `#ebe0d1` — warm cream. The main page ground from the top bar to the footer, and the palest placeholder panels.
- `#c64900` — rust orange. The single accent: the arrow-like marker on buttons and small highlights; never a full section.
- `#c28755` — warm tan. The dominant tone inside the hero fan panels, the project panels, and the photograph strip.
- `#e0ffcd` — pale green. A rare cool tint for one or two placeholder panels, used sparingly against the warm tones.

Black and white may be used plainly — black for the headline, body text, and strongest labels, white for the newsletter field and the lightest panels. Very pale grey, described in words and mixed from black at low opacity over the cream, is used where the about statement fades and for hairline rules. Any other tone, such as the deeper browns of the fan photographs, is described in words and mixed from the four above or from black and white at partial opacity. Add no further hex for any of them, and build no gradient anywhere.

Type has one character with three registers: a plain, even, humanist sans-serif throughout. The hero headline uses it enormous, bold, and tightly set, centred across most of the page width. Section headings and the call to action use it large and medium-weight with comfortable line-height. Labels, navigation, statistics captions, journal dates, and testimonial roles use it small, with the section labels uppercase, bracketed, and lightly letter-spaced. No proprietary font name is specified; choose a freely available face with that plain, even character and use its regular, medium, and bold weights only.

## Top bar

A slim top bar sits on the cream ground. At the left is the wordmark "• [HUSHARC]™" in the plain sans-serif, beside or beneath it the tagline "Design Studio & Visual Storytellers for Quiet Brands" in small type. Across the middle or right are five small navigation labels in this order: "About", "Work", "Services", "Journal", "Contact". At the far right is a button reading "Book a Call". All five labels and the button are inert and lead nowhere; no destination behind any of them was verified. On hover or focus, the wordmark, the navigation labels, and the button shift their underline offset over 400 ms with ease easing, exactly as recorded; no colour, shape, or size change accompanies it. At phone width the five labels collapse behind a "Menu" control, described under Responsive.

## Hero

The hero opens with a fan of five tilted placeholder panels arched in a shallow arc above the headline, each panel rotated a few degrees against its neighbours and overlapping slightly, captioned in order "Photograph: hands wrapping a paper parcel in warm light", "Photograph: a studio table with printed proofs", "Photograph: a founder portrait against a cream wall", "Photograph: stacked packaging in tan and rust", and "Photograph: a quiet shopfront at dusk". The panels use the warm tan, the cream, the pale green, and tones described in words. Beneath the fan, centred, the headline reads "We Are Husharc" in the enormous bold sans-serif. Below it, centred and narrower, the introduction reads: "Design that whispers before it speaks. We shape brand identities and packaging that make the right people pause, look closer, and feel something." Beneath that sits one button reading "See the Work", carrying the rust accent marker; it is inert. The fan, headline, introduction, and button are all present in their final visible state on load — no fade, slide, or staggered entrance is built, because no duration for an entrance was recorded. Hovering the button changes no colour or shape; only its underline offset transitions over 400 ms with ease easing, as recorded.

## About

The section opens with the bracketed label "[ABOUT US]" in small uppercase type. Beneath it, a large statement reads: "We are a small design studio working with founders, teams, and independent labels who believe the strongest design is…" The sentence is deliberately left unfinished, its final words fading into very pale grey at low contrast against the cream, exactly as specified; do not complete it and do not raise its contrast. Below the statement, four statistics stand in two columns, each a large number above or beside one short sentence, rendered as final static values and never counted up: "9+ — Shaping considered brands for the better part of a decade."; "140+ — Identity and packaging projects delivered across three continents."; "46 — Founders and independent labels we have worked alongside."; and "5 — Honours for brand design and visual communication." The statement and statistics are simply present as the section is reached; no scroll fade is built, because no duration for one was recorded. No image, button, or link belongs to this section.

## Featured Work

The heading reads "Featured Work" in large medium type. Four projects follow as a calm vertical list, each with a wide placeholder panel in the warm tan or a tone described in words and its label set beside or beneath it, in this order: "[01] VISUAL IDENTITY DESIGN — Saltmarsh Skincare", captioned "Photograph: amber glass bottles on a salt-white shelf"; "[02] Morning Apiary", captioned "Photograph: honey jars catching early light"; "[03] BRAND IDENTITY — Clay and Thyme", captioned "Photograph: hand-thrown ceramics beside fresh herbs"; and "[04] Harbourlight Collective", captioned "Photograph: a harbour café interior in morning haze". The list is static: no project pins to the screen, no background blurs or scales as the page scrolls, and no project opens anything when clicked, because the pinned showcase behaviour and its timing were never recorded in a form that can be rebuilt honestly. The panels and labels are present in their final state throughout.

## Services

The heading reads "Considered services for modern, growing brands" in large medium type. Four services follow in a four-column row on a wide screen, each a single line of type with a hairline rule: "Brand Direction", "Visual Identity", "Campaign Design", and "Creative Counsel". No descriptions, prices, icons, numbers, or links accompany the four services; keep them as four calm lines of type, simply present, with no hover change and no entrance motion.

## Journal

The section opens with the bracketed label and heading "[JOURNAL] Notes & Observations". Four journal entries follow as a list of rows separated by hairlines, each row showing only its date, "[ 14 MAR 2026 ]", in small uppercase type. No entry titles are shown, because none were transcribed and none are invented; the rows carry no summary, image, or category. Each row is inert and opens nothing. On hover or focus, a row's underline offset transitions over 400 ms with ease easing, as recorded for journal items; nothing else about the row changes.

## Testimonials

Four testimonial attributions stand in a quiet grid or list, each a name in medium type with its role in small uppercase type beneath: "Mara T. / FOUNDER, HARBOURLIGHT COLLECTIVE"; "Jonas L. / CREATIVE DIRECTOR, CLAY & THYME"; "Priya N. / CEO, WREN & CO."; and "Theo S. / HEAD OF MARKETING, FIELDNOTE STUDIO". No quotation text accompanies any attribution, because none was transcribed and none is invented. No portraits, star ratings, logos, or links appear; the four names and roles are simply present, with no carousel, rotation, or reveal motion.

## Photograph strip

Between the testimonials and the call to action runs a strip of six placeholder panels in a single row on a wide screen, using the warm tan, the cream, the pale green, and tones described in words, captioned in order "Photograph placeholder one", "Photograph placeholder two", "Photograph placeholder three", "Photograph placeholder four", "Photograph placeholder five", and "Photograph placeholder six". The strip does not scroll, loop, or drift sideways, and no panel is a link.

## Call to action

Centred on the cream ground, one large line reads: "Let's make something shaped by quiet and intention". Beneath it sits one button reading "Reserve Your Project", carrying the rust accent marker. The button is inert, because where it leads was never verified; it opens no form, calendar, or page. On hover or focus only its underline offset transitions over 400 ms with ease easing, as recorded for buttons; its colour and shape stay still.

## Footer

The footer carries the newsletter block first: the bracketed label "[OCCASIONAL NOTES]", the line "Slow thinking about design, delivered now and then.", a field labelled "YOUR EMAIL ADDRESS", and a "Submit" button rendered disabled. The field accepts typing but nothing is submitted, validated, stored, or confirmed, and the disabled button never enables. Below, the contact line reads "hello@husharc.example" and the copyright line reads "© 2026 Husharc Studio". In the bottom-right corner sit two small plain-text badges, "Made by Husharc" and "Made with care", rendered as text only and never as links. Footer labels shift their underline offset over 400 ms with ease easing on hover or focus, and the newsletter button's background colour transitions over 400 ms with ease easing, both as recorded; nothing else in the footer moves, and no map, phone number, or social row appears.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Link and button underline shift | Hover / focus | Wordmark, navigation labels, top-bar and hero and call-to-action buttons, journal rows, footer labels | Underline offset shifts while colour, shape, and size stay still | 400 ms | 0 ms | ease | text-underline-offset |
| Phone menu panel slide | Click "Menu" at phone width | Navigation panel holding the five labels | Panel slides down into place from above the top bar, settling at its resting position | 400 ms | 0 ms | ease-out | transform (translateY) |
| Phone menu button corners | Click "Menu" at phone width | "Menu" button | The button's four corner radii change as the panel opens | 400 ms | 0 ms | ease | border radius, all four corners |
| Newsletter button background | Hover / focus | Disabled "Submit" button | Background colour transitions; the button remains disabled throughout | 400 ms | 0 ms | ease | background-color |
| Hero fan and headline entrance | Load | Fan of five panels, headline, introduction, button | Present in final visible state; no entrance is built | not recorded | not recorded | not recorded | not recorded |
| About statement and statistics reveal | Scroll into view | About statement and four statistics | Present in final visible state; no scroll fade is built | not recorded | not recorded | not recorded | not recorded |
| Featured-work pinned showcase | Scroll | Four project panels | Static list; no pinning, blurring, or scaling is built | not recorded | not recorded | not recorded | not recorded |
| Statistics count-up | Scroll into view | Four statistic numbers | Final static values at all times; no count-up exists | not recorded | not recorded | not recorded | not recorded |
| Journal and testimonial reveal | Scroll into view | Journal rows, testimonial attributions | Present in final visible state | not recorded | not recorded | not recorded | not recorded |
| Photograph strip drift | None | Six strip panels | The strip never moves | not recorded | not recorded | not recorded | not recorded |

Notes on the table: the four built timings come from rendered observation at a desktop width of 1,440 by 900 and a phone width of 390 by 844. At both widths the underline-offset transition ran at 400 ms with ease easing and no delay, on the wordmark, navigation, buttons, journal rows, and footer labels alike; a handful of much shorter interrupted transitions were also seen when hover moved on mid-transition, and those are the same 400 ms transition cut short, not separate timings to build. The phone menu's 400 ms ease-out slide, its button's 400 ms corner change, and the newsletter button's 400 ms background change were recorded at the phone width. No rendered animation events at all were recorded for the hero entrance, scroll reveals, or the project showcase, so those stay unbuilt and their durations stay honestly not recorded rather than guessed.

## Responsive

Two widths were exercised in rendered observation, a desktop width of 1,440 by 900 and a phone width of 390 by 844; no exact breakpoint values are claimed, so choose breakpoints that achieve the following layouts and keep every recorded timing the same across widths. On a wide screen, the top bar shows the wordmark, tagline, all five labels, and the button in one row; the fan of five panels arches above the centred headline; the statistics stand in two columns; the services stand four across; the photograph strip runs six across; and the badges sit in the footer's bottom-right corner. On a narrow, phone-width screen, the five labels collapse behind a "Menu" control; clicking it slides the navigation panel down over 400 ms with ease-out easing while the button's corners change over 400 ms with ease easing, and clicking it again closes the panel. The fan panels shrink but keep their arc and tilt, the headline scales down whole and stays centred, the statistics and services stack in one or two columns, the project panels and journal rows run full width, the testimonial attributions stack, the photograph strip wraps to two or three across, and the newsletter field, contact line, copyright line, and badges stack in order. Nothing gains further animation on the narrow screen, no banner or overlay appears at any width, and the page never scrolls sideways.

## What does not exist

- No cookie, consent, privacy, or age banner or prompt, at any width.
- No separate about, work, services, journal, or contact page; the navigation labels are inert.
- No hero entrance, scroll fade, pinned project showcase, background blur or scale, statistics count-up, carousel, ticker, marquee, parallax, or looping ambient motion.
- No journal entry titles, summaries, or categories, and no testimonial quotation text, portraits, or ratings.
- No working destination behind "Book a Call", "See the Work", "Reserve Your Project", the journal rows, or the footer badges; all are inert, and the badges are plain text.
- No newsletter submission, validation, confirmation, or enabling of the disabled "Submit" button.
- No completed version of the about statement; it ends unfinished and fading, exactly as specified.
- No horizontal scrollbar at any width.
- No video, audio, autoplay media, search, account area, or shop anywhere.
- No invented services descriptions, prices, statistics, or biographies beyond what is specified.
- No real photography, logo files, or icon fonts; every image area is a labelled placeholder panel.
- No contact details beyond the single `.example` placeholder address, and no phone number or map.
- No colours beyond the four measured hex values, black, white, and tones described in words, and no gradients.

## Build

Build one self-contained page with plain scripting and no page reload: top bar, hero, about, featured work, services, journal, testimonials, photograph strip, call to action, and footer, in that order, on the cream ground. Placeholder panels are flat fills in the measured colours or in tones described in words, each with a centred caption naming the photograph it stands for, and they never load real media. Implement the recorded motion exactly: underline offset transitions over 400 ms with ease easing and no delay on the wordmark, navigation labels, buttons, journal rows, and footer labels on hover and focus; at phone width the menu panel slides down over 400 ms with ease-out easing and the menu button's corners change over 400 ms with ease easing; the newsletter button's background colour transitions over 400 ms with ease easing while it stays disabled. Everything else is present in its final state from the start, with scripting disabled as well as enabled; under a reduced-motion preference the four transitions become instant and all content is present at once. Every inert control is a real, focusable element with a visible focus state that simply does nothing when activated, the menu control reports its open and closed state to assistive technology, and the disabled submit button is genuinely disabled. Use semantic landmarks, one top-level heading, alt-style captions for placeholders, and keep the four measured hex values as the only hex in the stylesheet.

## Verify

- The page opens on the cream ground with the top bar — "• [HUSHARC]™", the tagline, the five labels "About", "Work", "Services", "Journal", "Contact", and the inert "Book a Call" button — above the fan of five tilted, captioned panels arched over the centred headline "We Are Husharc", the introduction, and the inert "See the Work" button, all already settled with no entrance motion.
- Hovering or focusing the wordmark, a navigation label, a button, a journal row, or a footer label shifts only its underline offset over 400 ms with ease easing; no colour, shape, or size changes.
- The about section shows "[ABOUT US]", the unfinished statement fading into very pale grey, and the four statistics "9+", "140+", "46", and "5" as final static values that never count up.
- Featured Work lists the four projects in order with their labels and captioned panels as a static list; scrolling pins nothing, blurs nothing, and scales nothing.
- Services shows its heading and the four service names with no descriptions or prices.
- The journal shows "[JOURNAL] Notes & Observations" and four rows each dated "[ 14 MAR 2026 ]" with no titles, and the testimonials show the four names and roles with no quotations.
- The photograph strip shows six captioned panels that never move, followed by the centred call to action and the inert "Reserve Your Project" button.
- The footer shows "[OCCASIONAL NOTES]", its line, the "YOUR EMAIL ADDRESS" field, the disabled "Submit" button, "hello@husharc.example", "© 2026 Husharc Studio", and the plain-text badges "Made by Husharc" and "Made with care" in the bottom-right corner; submitting is impossible.
- At a phone width of 390 by 844 the labels collapse behind "Menu", clicking it slides the panel down over 400 ms with ease-out easing while the button's corners change over 400 ms, and the sections stack as specified; at 1,440 by 900 the wide layouts hold, with identical timings at both widths.
- No banner, form submission, video, ticker, parallax, horizontal scrollbar, real media, extra colour, gradient, or invented copy appears anywhere, and the only hex values in the build are the four measured ones.
