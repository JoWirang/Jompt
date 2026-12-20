---
title: Corvella Studio
sourceUrl: https://delarose.webflow.io/
siteType: Agency & Studio
author: tole
tags: creative-agency, bold-headline, services-list, black-panel, marquee
---

# Corvella Studio

## Role

You are a front-end developer building the website of Corvella Studio, a fictional creative agency. The site has two views. The homepage is the primary build: a slim top navigation, a huge bold black headline over four tall labelled photo columns, a tall numbered services list whose highlighted item follows the scroll position, a short work list, a "Get to know us" text section, a full-screen black client-stories panel carrying three testimonials, a footer marquee line with a small portrait panel sitting in the middle of the line, and a simple three-column footer. The second view is an about page, reached from the navigation: an intro statement, a row of five statistics, a five-step process list, a six-person team list, an awards list, and the same footer. No real photography is loaded anywhere: every image area is a labelled placeholder box in a flat tone, and no video or audio element exists.

## Goal

The site should feel like a poster that learned to scroll. A very pale grey ground carries almost everything, black type does the shouting, and the page alternates between airy near-empty stretches and one dense black panel. The hero headline is enormous, bold, and tight, set like a newspaper front page; beneath it four tall photo columns stand in a row, each carrying one word of a four-word phrase, so the columns read as both pictures and a sentence. The services list is the quiet centrepiece: five very large numbered lines, only one of them at full strength at a time, the rest faded back to a fifth of their opacity, the emphasis travelling down the list as the visitor scrolls. Small bright blue numbers and links punctuate the grey, and a single warm orange-gold word glows in the footer marquee where the line passes over a small portrait. Motion is restrained and mostly scroll-driven: the services emphasis crossfades, stacked section wrappers change their stacking order, and on narrow screens the navigation panel slides in from the right. Everything else rests settled and fully readable from the moment it appears.

## Rules

- Use only the fictional studio name, project names, people, places, statistics, awards, and copy in this prompt. Invent no further clients, prices, dates, or contact details.
- Keep the palette to the measured hex values below. Add no further hex anywhere, including shadows, borders, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- Both views render immediately in their final visible state. No blank first paint, no loading screen, and no scroll fade or rise is built.
- The services highlight is the one scroll-driven effect: as the visitor scrolls through the list, the item nearest the middle of the viewport sits at full opacity and the others rest at 0.2 opacity, crossfading over 400 ms with a plain ease. Hovering a services item changes nothing.
- The footer marquee line rests static, repeated across the width, with the small portrait panel in its middle and the word passing over that panel in warm orange-gold. No sideways drift is built, because its timing was not recorded.
- The about-page statistics rest at their final values. No count-up is built, because its timing was not recorded.
- Navigation items other than "ABOUT US", the connect button, the work items, the two text links in "Get to know us", the footer columns, and the social labels are inert and navigate nowhere. The only working movements are opening the about view from "ABOUT US", returning via the logo mark, and, on narrow screens, opening and closing the navigation panel.
- No banner, consent prompt, popup, chat widget, video, or audio element appears anywhere.

# Replica Specification

## §1 Palette and type

Only a small family of measured colours was recorded for this site, all of them blues, plus one red that belongs to form errors rather than to the design:

- `#006aff` — bright electric blue, the principal accent: small numbers, small links, and fine highlights against the pale ground.
- `#0265f0` — a close sibling blue, used interchangeably with the first for the same small-number and link duties.
- `#1069e5` — a slightly deeper blue from the same family, reserved for the quietest of those accents.
- `#aa3131` — a muted brick red recorded in the stylesheet as an error colour. It is listed for completeness and is not used anywhere in this build, because no form exists here to error.

Everything else is a colour word, never a further hex value. The page ground is a very pale grey, barely darker than white. Text on that ground is black, and cards and placeholder panels are white or flat photographic tones described in words: warm stone, soft sage, dusty rose, muted ochre, and slate. The client-stories panel is solid black with white text. Inactive services items are black at 0.2 opacity, which reads as pale grey against the ground. The single warm accent is an orange-gold, named in words only, carried by one word of the footer marquee and echoed in the portrait panel beside it. Placeholder labels sit centred on their panels in black or white at partial opacity, whichever reads against the tone.

Type works in three voices. The display voice is a bold plain sans-serif with tight letter spacing, used at enormous size for the hero headline, very large for the services lines, and large for section headings. The working voice is a plain sans-serif at small size for body copy, captions, footer columns, and testimonial text. The third voice is a small monospace style used for the tiny numbers that precede services, process steps, and statistics labels, always paired with the bright blue accent or set quiet in black. Navigation labels and the four hero column words are small, uppercase, and plain. Section headings are large but not enormous, left-aligned, and quiet next to the hero. Corners are square everywhere; nothing on the page is rounded except, at most, the connect button, which keeps a modest radius and no shadow. There are no gradients anywhere: every field is flat.

## Header

A slim header sits at the top of both views on the pale grey ground. On the left is a small abstract logo mark, a simple geometric glyph with no wordmark text beside it; it is drawn as a plain black shape and carries no lettering. In the centre are four uppercase navigation items in a row: "ABOUT US", "SERVICES", "PORTFOLIO", and "BLOG". On the right is a single button reading "LET'S CONNECT", rendered once. The header is plain: no search field, no language switcher, no secondary row. "ABOUT US" is the one working navigation item, switching to the about view; the logo mark switches back to the homepage view. "SERVICES", "PORTFOLIO", "BLOG", and "LET'S CONNECT" are inert: clicking them does nothing and navigates nowhere. Hovering any header item produces no recorded change, so labels simply rest as they are, with no colour swap, underline sweep, or rolling-text effect claimed. On wide screens the header does not shrink, stick, or change shape on scroll; it scrolls away with the page like ordinary content. On narrow screens it collapses to the logo mark and a burger button that slides the navigation panel in from the right, as described under Responsive.

## Hero

The homepage opens on the pale grey ground with the headline set huge, bold, and black, spanning most of the width in tight lines: "Where small sparks become brands nobody can forget". The type is the whole event: no eyebrow label above it, no subheading beneath it, no button beside it. The lines break where the width demands, the letterforms stay tight, and the block sits high on the page with generous pale space around it, like a poster pasted on a quiet wall.

Beneath the headline stand four tall photo columns in a row, evenly spaced, each one a labelled placeholder box in a flat photographic tone — warm stone, soft sage, dusty rose, and slate — with its label centred at partial opacity, for example "Hero panel: studio portrait in warm light". Each column carries one word of a four-word phrase in small uppercase lettering: "TURNING", "IDEAS", "INTO", and "MOMENTS", one word per column, so the row reads left to right as a sentence standing on four pictures. All four words stay fully visible; no word is covered by its panel. The columns rest statically: no parallax slide, no drift at differing speeds, and no reveal is built, because none of that timing was recorded. Nothing in the hero is a link or a button, and hovering a column changes nothing. The hero is complete the moment the page paints; there is no load choreography of any kind.

## Services

The services section opens with the heading "Services" in large bold black sans-serif on the pale grey ground. Below it, five very large numbered lines stack with generous vertical spacing, each line a small monospace number in bright blue followed by the service name in the bold display voice:

- "01 Brand Identity"
- "02 Identity Systems"
- "03 Web Design"
- "04 Digital Experiences"
- "05 Creative Direction"

The list is tall: each line is given room to breathe, so scrolling through the section feels like reading a table of contents one entry at a time. Exactly one item is emphasised at any moment. The emphasised item sits at full opacity, solid black; the other four rest at 0.2 opacity, pale grey ghosts of themselves. As the visitor scrolls, the emphasis travels: the item nearest the middle of the viewport takes full strength while the previously emphasised item fades back, and every change crossfades over 400 ms with a plain ease, opacity only, with no movement, scaling, or colour shift. When the section first arrives, "02 Identity Systems" is the emphasised item. The emphasis follows scroll position, never the cursor: hovering any item, including "04 Digital Experiences", produces no visible change at all, and clicking an item does nothing. No body copy, icon, image, or expandable detail accompanies any line; the five names and their numbers are the entire section. Under reduced motion the emphasis still follows scroll position but swaps instantly, with no crossfade.

## Our Work

Below the services, still on pale grey, the heading "Our Work" introduces a short work list of four projects. Each project is a plain panel in a flat photographic tone with its label set out in full beneath or across it, a project name, a dash, and the discipline, in small plain lettering:

- "HALCYON — Brand Identity"
- "BRISKLINE — Digital Campaign"
- "VELDT — Art Direction"
- "ORISON — Brand Strategy"

The panels are labelled placeholders, for example "Work panel: identity artwork in ochre and black", and carry no dates, tags, award badges, or client logos. The list rests fully visible; panels do not fade, rise, zoom, blur, or tilt on scroll or hover, and clicking a panel does nothing — no project view opens from here. The restraint is deliberate: after the travelling emphasis of the services list, the work simply sits still and lets its four names do the talking. Stacked section wrappers around this part of the page change their stacking order as the visitor scrolls, with that stacking change transitioning over 200 ms with a plain ease; the effect is structural rather than visual, and nothing on the surface moves, fades, or resizes because of it.

## Get to know us

The next section opens with the heading "Get to know us" in large bold black sans-serif. Beneath it, two short paragraphs in small plain text introduce the studio. The first reads: "We are Corvella, a creative studio based in Valmere, working with brands all over the world." The second reads: "Design is not only how a thing looks. It is how it feels, how it moves, and how long it stays with you." Two text links follow, "Let's talk" and "Explore our portfolio", set small and plain with the bright blue accent; both are inert and navigate nowhere. A closing line rounds the section off: "Our recent work — Bold thinking, quietly made." The section is otherwise empty: no portrait, no office photograph, no map, no list of capabilities. It reads as a short letter from the studio, placed between the work list and the black panel so the visitor meets the people in words before hearing from their clients. Nothing here animates on arrival, on scroll, or on hover.

## Client stories

The client-stories section is a full-screen black panel, the one dark field on the homepage, opening with the heading "Client stories" in large bold white sans-serif. Inside it, three testimonials sit as white text on black, each a short quoted sentence followed by the speaker's name in smaller lettering:

- "They did not just build us a website. They gave us a brand people actually remember." — Marta Ellison
- "Working with Corvella changed how we think about design. Every detail feels considered." — Tomas Reyes
- "Our brand finally looks the way it feels. Clear, bold, and built to last." — Ingrid Halvorsen

The panel rests statically: it does not pin while cards drift across it, no testimonial photographs slide at differing speeds, and no quote fades or rotates into the next. All three testimonials are present and readable at once, arranged with generous black space around them so the panel feels like a dark room with three voices in it. No star ratings, company logos, job titles, or portrait photographs accompany the quotes; the names stand alone. Nothing in the panel is clickable, and hovering changes nothing. The black field ends as abruptly as it begins, handing the visitor back to the pale grey ground for the footer.

## Footer marquee and footer

Above the footer proper runs the marquee line: the phrase "Something good is about to begin, so let's talk ↗" repeated across the full width in large bold black lettering, cropped by both edges of the screen so it reads as a fragment of a longer repeating line. In the middle of the line sits a small portrait placeholder panel, labelled in plain words, for example "Portrait panel: studio founder in warm light", and the word of the phrase that passes over that panel — "Something" — is set in warm orange-gold while every other word stays black. The line rests static exactly as composed: a slow continuous sideways drift was observed on the reference, but its timing was not recorded, so no drift is built and the phrase never moves. The arrow is part of the phrase and points nowhere; the whole line is inert and clicking it does nothing.

Below the marquee, on the pale grey ground, sits the footer. It carries the line "Bold thinking, quietly made." in plain black text and the email address "hello@corvella.example" in small lettering with the blue accent. Three columns of small plain links follow. The first column is headed "MAIN PAGES" and lists "About us", "Portfolio", "Services", "Blog", and "Contact". The second is headed "UTILITY PAGES" and lists "Licenses", "Style guide", "Changelog", "Instructions", and "404 page". The third is headed "FOLLOW US" and lists "Photo Feed", "Portfolio Board", "Design Journal", "Social Page", and "Short Posts". Every item in all three columns is inert and navigates nowhere, and hovering changes nothing. The footer closes with the copyright line "© 2026 Corvella. All rights reserved." There is no newsletter field, no address block, no map, and no back-to-top control. The page ends the way it began, on pale grey, with small plain type.

## About intro and numbers

Opening "ABOUT US" replaces the homepage with the about view, keeping the same header, the same pale grey ground, and the same footer. The view opens with a large bold statement in the display voice: "We combine strategy, design, content, and digital thinking to turn ideas into polished results." Beneath it, a smaller plain line sets the tone for the figures that follow: "Numbers do not lie. We are the studio that proves its work with results, not just vibes."

Five statistics follow, each a large bold figure with a small uppercase label, the small numbers and labels carrying the bright blue accent:

- "$84M REVENUE UNLOCKED"
- "2.9x AVERAGE ROI"
- "$9M+ SINGLE CAMPAIGN LIFT"
- "97% CLIENT SATISFACTION"
- "41+ INDUSTRIES SERVED"

The figures rest at these final values from the moment the view appears. No count-up from zero is built, because that timing was not recorded; the numbers simply stand there, large and plain, doing their persuading without theatre. Nothing in this section is clickable, and no chart, graph, or supporting paragraph accompanies the figures.

## Our Process

Below the numbers, the heading "Our Process" introduces a numbered list of five steps in large plain text, each on its own line with a small monospace number in bright blue and generous vertical spacing:

- "01 DIRECTION & DISCOVER"
- "02 PLAN THE STRUCTURE"
- "03 CREATE THE CONCEPT"
- "04 REFINE THE DETAILS"
- "05 LAUNCH WITH CONFIDENCE"

The steps carry no body copy, icons, or expandable detail; the list is exactly five lines and nothing more. Unlike the services list on the homepage, nothing here highlights as the visitor scrolls: all five steps rest at full strength, hovering a step changes nothing, and clicking does nothing. The echo of the services format is intentional — the same numbered grammar, first as a travelling spotlight, here as a plain table of contents for how the studio works, from understanding a brief to launching it.

## Our Team

The team section opens with the heading "Our Team — The faces behind every bold idea" in large bold black sans-serif. Six people follow as plain panels with their names and roles set out in full, the role in small uppercase lettering:

- "Elena Marlowe — CREATIVE DIRECTOR"
- "Julian Hart — BRAND STRATEGIST"
- "Clara Voss — ART DIRECTOR"
- "Noah Bergstrom — UX/UI DESIGNER"
- "Luca Moretti — MOTION DESIGNER"
- "Anders Holm — HEAD OF PRODUCTION"

Each panel is a labelled placeholder in a flat photographic tone, for example "Team panel: portrait in soft daylight", with the name and role beneath it. The panels rest fully visible: no hover swap, no biography overlay, no social links, and clicking a panel does nothing. The six names are the whole section; no further staff, freelancers, or advisors are listed.

## Awards & Achievements

The about view closes with the heading "Awards & Achievements — Recognition that reflects our passion" and a short awards list grouped by year, set in small plain text with the years in the monospace voice:

- "2026 — Studio Index, Craft Circle, Design Annual"
- "2025 — Gallery Honours, Screen Craft Awards"

The list is plain text: no badge artwork, no trophy imagery, no links out to the awarding bodies, and no descriptions of the winning work. It sits above the same footer as the homepage, with the same static marquee line, the same three inert columns, and the same copyright line. The logo mark in the header returns the visitor to the homepage view, instantly, with no page transition of any kind.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. The desktop rendered capture at 1440 by 900 recorded 33 started animations and the mobile capture at 390 by 844 recorded 10, on pages roughly 16,648 and 18,558 pixels tall respectively, with no errors and no infinitely looping animation in either capture. The headline finding overturns the older reading, in which every timing was unrecorded: the services highlight is a real measured effect, an opacity crossfade of 400 ms with a plain ease between 0.2 and full opacity, started eighteen times on desktop as the emphasis travelled down the list. Stacked section wrappers change stacking order over 200 ms with a plain ease, started fifteen times on desktop and nine on mobile. On mobile, the navigation panel slides in from the right over 500 ms. No marquee drift, hero parallax, pinned-panel drift, scroll reveal, hover effect, or count-up started in either rendered capture, so none of those is built with an invented timing; the elements concerned rest in their final state. Measured stylesheet durations that never appeared in the rendered captures are not built as separate effects.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Services highlight crossfade | Scroll | Services list items | The item nearest the middle of the viewport fades to full opacity while the others rest at 0.2 opacity; opacity only, no movement | 400 ms | 0 ms | ease | not recorded |
| Stacked wrapper restacking | Scroll | Stacked section wrappers | Stacking order changes as sections pass one another; structural only, nothing on the surface moves or fades | 200 ms | 0 ms | ease | not recorded |
| Mobile navigation slide | Tap | Navigation panel on narrow screens | Panel slides in from the right edge and settles; closing reverses the slide | 500 ms | 0 ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | not recorded |
| Scroll fade and rise of sections | Scroll | Sections | Observed in the older reading as a fast fade and rise; no timing was recorded and nothing started in the rendered captures, so sections render in their final visible state | not recorded | not recorded | not recorded | not recorded |
| Hero photo parallax | Scroll | Four hero photo columns | Observed in the older reading sliding at differing speeds over their labels; no timing was recorded, so the columns rest statically with all four words visible | not recorded | not recorded | not recorded | not recorded |
| Client-stories pinned drift | Scroll | Black client-stories panel and testimonials | Observed in the older reading pinned while cards drifted; no timing was recorded, so the panel rests statically with all three testimonials readable | not recorded | not recorded | not recorded | not recorded |
| Footer marquee drift | Load, continuous | Footer marquee line | Observed in the older reading sliding sideways continuously, the word over the portrait panel turning orange-gold; no timing was recorded, so the line rests static with that word in orange-gold | not recorded | not recorded | not recorded | not recorded |
| About statistics count-up | Scroll | About view statistics | Observed in the older reading counting up from zero as the figures entered view; no timing was recorded and the about view was not in the rendered captures, so the figures rest at their final values | not recorded | not recorded | not recorded | not recorded |
| Services item hover | Hover | Services list items, including "04 Digital Experiences" | No visible change; the emphasis follows scroll position, never the cursor | not recorded | not recorded | not recorded | not recorded |
| Header, work, and footer hover | Hover | Navigation items, connect button, work panels, footer links | No visible change recorded across the hover pass; labels and panels rest as they are | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the services emphasis swaps instantly with scroll position, the mobile navigation panel appears and disappears without sliding, and everything else already rests in its final state.

## Responsive

Responsive behaviour was verified only at the two captured sizes, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. The build keeps a single-column flow that holds up at narrow widths: the hero headline scales down while staying huge, bold, and tight; the four hero photo columns wrap into two rows of two, keeping their four words in reading order; the services lines shrink but keep their numbers, their spacing, and the travelling 400 ms emphasis; the work panels, the "Get to know us" paragraphs, and the three testimonials stack in reading order inside their sections; the black client-stories panel stays full-width; the marquee line stays cropped at both edges with its portrait panel and orange-gold word in place; and the footer's three columns stack above the copyright line. On the about view, the five statistics wrap into a loose grid, and the process steps, team panels, and awards list stack in order. The one verified narrow-screen behaviour is the header: at 390 wide it collapses to the logo mark on the left, the connect button, and a burger button on the right, and tapping the burger slides the navigation panel in from the right over 500 ms with the easing cubic-bezier(0.455, 0.03, 0.515, 0.955), the panel starting off-screen to the right and settling flush; tapping again, or choosing "ABOUT US", slides it back out. Nothing else is hidden on narrow screens, and no content exists at one size that is absent at the other.

## What does not exist

- No cookie banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; all photography is still labelled placeholder panels.
- No blank first paint and no loading screen; both views render immediately in their final visible state.
- No scroll fade or rise, no hero parallax, and no pinned client-stories drift; those timings were not recorded, so the sections rest settled.
- No marquee motion; the footer line rests static and cropped, with its orange-gold word in place.
- No count-up on the about statistics; the figures rest at their final values.
- No hover effect anywhere: services items, navigation items, the connect button, work panels, and footer links all rest unchanged under the pointer.
- No navigation behind "SERVICES", "PORTFOLIO", "BLOG", "LET'S CONNECT", "Let's talk", "Explore our portfolio", the work panels, the footer columns, or the social labels; they are inert.
- No body copy under the services lines or process steps, no job titles or logos beside the testimonials, and no biographies under the team panels.
- No prices, client logos, star ratings, newsletter field, map, or contact form anywhere.
- No further hex colours beyond the measured values, the recorded error red is not used, and no proprietary typeface names.

## Build

Build two views in one page: the homepage and the about view, switching between them when "ABOUT US" or the logo mark is activated, instantly, with no page transition. Use the three measured blues exactly as given, colour words for everything else, and never use the recorded error red. Set the headline, services lines, and section headings in a bold plain sans-serif with tight spacing, body copy and captions in a small plain sans-serif, and the small numbers in a monospace style with the blue accent. Render every image area as a labelled placeholder box in a flat photographic tone with its label centred at partial opacity. Implement only the recorded motion: the services emphasis following scroll position with a 400 ms ease opacity crossfade between 0.2 and full opacity, "02 Identity Systems" emphasised on arrival; the 200 ms ease stacking-order change on stacked section wrappers; and, on narrow screens, the navigation panel sliding in from the right over 500 ms with cubic-bezier(0.455, 0.03, 0.515, 0.955). Keep every other element settled in its final state — hero columns static with all four words visible, black panel static with three testimonials readable, marquee line static with its orange-gold word, statistics at their final values — and honour reduced motion by swapping the emphasis and the navigation panel instantly.

## Verify

Check that the header carries the logo mark, "ABOUT US", "SERVICES", "PORTFOLIO", "BLOG", and one "LET'S CONNECT" button; that the hero shows the huge headline over four labelled columns reading "TURNING", "IDEAS", "INTO", "MOMENTS"; that scrolling the services list moves the full-opacity emphasis from item to item over 400 ms while the rest rest at 0.2 opacity, and that hovering changes nothing; that the four work panels, the "Get to know us" paragraphs with their two inert links, and the static black client-stories panel with its three testimonials follow in order; and that the static marquee line with its portrait panel and orange-gold "Something", the tagline, the example email, the three inert footer columns, and the copyright line close the homepage. On the about view, check the intro statement, the five statistics resting at their final values, the five process steps at full strength, the six team panels, the two award years, and the shared footer, with the logo mark returning home. At a narrow width, check that the burger slides the navigation panel in from the right over 500 ms and back out again. Confirm no banner, video, audio, extra hex colour, hover effect, marquee drift, count-up, or invented copy appears anywhere.
