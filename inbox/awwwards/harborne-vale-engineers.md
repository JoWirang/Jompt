---
title: Harborne Vale Engineers
sourceUrl: https://webbyates.com/
siteType: Business & Services
author: tole
tags: engineering-practice, project-grid, full-screen-hero, low-carbon, serif-headlines
---

# Harborne Vale Engineers

## Role

You are a front-end developer building a two-view site for Harborne Vale Engineers, a fictional award-winning engineering design practice. The homepage is the primary view: a slim header, a full-screen hero photograph with a centred headline and a "Scroll" cue, a staggered two-column grid of ten large project images each with a title and a small tag pill, a short "Climate Emergency" text section, a "News" section with three items, and a wide plain footer. The second view is one project page, "Quarry Heights", with tag pills, an intro, a details list, an award line, and a "More" section naming two further projects. Add nothing beyond this specification: no services grid, no team portraits, no contact form, no newsletter prompt, and no client logo wall.

## Goal

One self-contained page (with the project view reachable from its card) that feels calm, architectural, and image-led: natural-colour photography over a white page, large elegant serif headlines, small plain sans-serif labels, and generous white space between staggered project images. Every photograph is a labelled placeholder panel describing the image in words — grey stone, green fields, brick, blue sky, an office interior — because no real photography is embedded. Motion is exact only where it was measured in rendered capture or in the stylesheet; where a duration was not recorded, the element rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional practice name, project titles, people, places, and copy written in this prompt.
- No measured site hex values were isolated for this design, so describe colour in words only — white page, dark grey to near-black text, white text over the hero photograph, pale cream-beige tag pills with dark text, black pill hover with white text — and do not invent hex values anywhere, including shadows, gradients, borders, and placeholder fills. Photographic colour is carried by the placeholder labels.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: show the hero, project images, and header settled at once, with no fade-ins.
- All links point to in-page anchors or to addresses ending in .example. The contact address is info@harborne-vale.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: loadbearing stone facade against a blue sky".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind, and no cookie-settings control.

# Replica Specification

## §1 Palette and type

Colour in words only, because no distinct site hex was isolated in measurement: a white page ground; dark grey to near-black headline and body text on white; white headline and header text where they sit over the hero photograph; pale cream-beige tag pills with dark text at rest, turning black with white text on hover; natural photographic colour inside the images — grey stone, green fields, warm brick, blue sky — described on placeholder labels rather than painted. The footer is a wide, plain, light block with dark text. Do not introduce invented hex values to approximate any of this; use plain named or system colours that read as white, near-black, and pale cream-beige, and keep placeholder panels in quiet neutral tones mixed at partial opacity so the ten project panels read as distinct lightnesses.

Typography by character only, never by name. A large, elegant serif carries the hero headline, the project titles, the section headings, and the project-page heading. A smaller, plain sans-serif carries the header items, tag pills, news items, details list, and footer text. The practice name in the header is set in spaced capitals. Tag pills are small, fully rounded, and quiet; project titles are large but not shouting; nothing else competes with the photography.

## Header

A slim header runs across the top. On the left, in order: "Menu", "Search", and the language pair "EN" / "ES". At the top right, the practice name "HARBORNE VALE" in spaced capitals. Over the hero the header text is white; once the visitor has scrolled past the hero it sits on a white, slightly translucent bar with dark text. Rendered capture measured the header background-colour change at 250 ms with ease and no delay on both desktop and mobile, the practice-name block height at 500 ms with a 250 ms delay and ease, and the two word parts of the name transforming at 500 ms with ease, staggered 0 ms and 250 ms (the stagger swapping on the return). On desktop the "Search" label colour also transitioned at 200 ms with ease, and small icon paths transitioned fill at 125 ms with ease. All five header items render static and inert in this build — they open no menu, search, or language switch — because their destinations were not recorded.

## Hero

One full-screen photograph fills the first viewport, with the centred serif headline "We are Harborne Vale Engineers" in white over it and a small "Scroll" cue near the bottom. The placeholder panel is labelled "Placeholder: full-screen photograph of a stone building in natural light, grey stone and blue sky". Rendered capture measured the hero headline and hero image fading in by opacity over 750 ms with a 500 ms delay and ease on both desktop and mobile; sampled opacity rose from 0 to effectively 1. A different photograph appeared after reload in earlier observation, suggesting a possible rotation that was never verified and whose timing was not recorded, so build exactly one fixed hero image with the measured fade; there is no rotating hero, no slideshow, and no video.

## Project grid

Below the hero, ten large project images stand in a two-column staggered layout — the columns offset vertically from one another, with generous white gutters — each image followed by its serif title and a small pale cream-beige tag pill with dark text. In order:

1. "Larkspur Yard" — tag "Offices" — placeholder: brick office courtyard in warm daylight.
2. "Mina Court" — tag "Residential" — placeholder: housing block with planted balconies.
3. "Quarry Heights" — tag "Offices" — placeholder: loadbearing stone facade against a blue sky. This card leads to the project view below.
4. "The Meadow" — tag "Education" — placeholder: school building beside a green field.
5. "Riverbank" — tag "Offices" — placeholder: glazed office frontage by water.
6. "The Old Chapel" — tag "Residential" — placeholder: converted stone chapel with new windows.
7. "The Orchard" — tag "Agriculture" — placeholder: sheep grazing in a green field with a low farm building.
8. "The Granary" — tag "Residential" — placeholder: timber-clad barn conversion.
9. "The Foundry" — tag "Offices" — placeholder: mill building in red brick.
10. "The Depot" — tag "Industrial" — placeholder: warehouse shed in pale metal cladding.

Rendered capture measured each of the ten project images fading by opacity over 200 ms with ease and no delay on both desktop and mobile, and the surrounding project figures, headings, and tag rows revealing by opacity over 750 ms with a 500 ms delay and ease as they entered during scroll. On desktop, hovering a project card transitioned its details block (title and tag) in opacity, transform, and visibility over 250 ms with cubic-bezier(0.25, 0.1, 0.25, 1); on mobile only the details opacity transition at the same 250 ms and easing was recorded. Titles and tags stay readable at rest in this build — the transition animates the hover/focus state change, it never hides content behind hover. A large empty white area once appeared below one project image mid-scroll, apparently lazy-loading lag rather than a deliberate effect; do not reproduce it. Hovering a tag pill turns its background black and its text white, the background measured at 250 ms with ease; no separate text-colour timing was recorded. Hovering "Menu" produced no recorded change, so it keeps its resting appearance. Only the Quarry Heights card navigates, to the project view; the other nine cards are presentational in this build.

## Climate Emergency

A quiet text section on white: the serif heading "Climate Emergency" and one line of body text reading "We are committed to addressing the climate emergency…" — the sentence ends with the ellipsis exactly as written; do not complete it, and add no further paragraph, statistic, or call to action.

## News

The serif heading "News" above three items, in order, with no dates:

1. "Harborne Vale Engineers win at the 2026 Bright Futures Awards"
2. "Quarry Heights: A new benchmark for low-carbon stone construction"
3. "New project: Mina Court"

The items are plain text entries; none opens an article in this build.

## Footer

A wide, plain footer block: contact details on the left, links on the right. It carries the practice name "Harborne Vale Engineers", the phone number "+44 (0)20 7946 0318", and the address info@harborne-vale.example. The link labels, in order, are "Find us", "Follow", "Instagram", and "LinkedIn", followed by the copyright line "© Harborne Vale Engineers 2026", then "Privacy Statement" and "Site by Studio Larkfield". Every footer item renders static and inert; there is no map, no social feed, and no cookie-settings control.

## Project view: Quarry Heights

The second view keeps the same header and footer. Its body opens with the large serif heading "Quarry Heights" and a row of nine small tag pills, in order: "Offices", "Residential", "Stone", "Facade", "Low Carbon", "New Build", "Building Services", "Civils", "Structures". Below, one intro line: "A new 2,800m² loadbearing stone building providing 18 homes above lower-level workspace on Hart…" — cut off with the ellipsis exactly as written; do not complete the sentence. A details list follows, label and value separated by an em dash:

- "Client — 214 Hartfield Road Limited"
- "Architect — Fieldwork Studio"
- "Photography — Eleanor Marsh"
- "Project Manager — Calder Projects"
- "Stone Suppliers — Nordstone, Atelier Renard"
- "Size — 2,800m²"
- "Completion — 2027"

Then the award line "2026 Bright Futures Awards — Architecture Gold — Winner". A closing "More" section carries the heading "More" and two project names, "Mina Court" and "Larkspur Yard", as plain entries that open nothing. A labelled placeholder panel for the project photograph stands with the heading block: "Placeholder: loadbearing stone building, homes above workspace, natural light".

## §8A Motion Table

A rendered capture pass ran for this prompt on desktop (1440×900) and mobile (390×844): 630 animation events on desktop (537 started) and 241 on mobile (205 started), every started event a single-iteration CSS transition, with no capture errors and no clicks made. The table below lists the design-relevant transitions; transitions belonging to interface chrome that this specification does not reproduce are excluded. Rendered timings below take priority over the earlier visual impressions and over the unmapped stylesheet shorthand durations (125 ms, 200 ms, 250 ms, 500 ms, 750 ms, 1000 ms), which are not borrowed as stand-ins anywhere. Shorter fractional durations in the raw capture were interrupted reversals of the full transitions listed, not separate timings. Where a row says not recorded, build that element in its final readable state or change state plainly.

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Load | Hero headline and hero image | Opacity fade-in, sampled from 0 to effectively 1, on desktop and mobile | 750 ms | 500 ms | ease |
| Load | One unidentified hero pseudo-element | Opacity transition recorded twice per viewport but not mapped to a named element; do not invent a separate element for it | 250 ms | 750 ms | ease |
| Load | Hero photograph | A different photograph appeared after reload in earlier observation, suggesting a possible rotation, never verified; build one fixed hero image, no rotation | not recorded | not recorded | not recorded |
| Scroll | Header bar | Background colour changes from transparent over the hero to the white, slightly translucent bar, desktop and mobile | 250 ms | 0 ms | ease |
| Scroll | Practice-name block in header | Height transition as the header state changes | 500 ms | 250 ms | ease |
| Scroll | Two word parts of the practice name | Transform transition, staggered between the parts, stagger swapping on the return | 500 ms | 0 ms / 250 ms | ease |
| Scroll | Project images (all ten, desktop and mobile) | Opacity fade as each image enters | 200 ms | 0 ms | ease |
| Scroll | Project figures, section headings, tag rows, news items | Opacity reveal on entering during scroll | 750 ms | 500 ms | ease |
| Scroll | Project grid below one image | A large empty white area appeared mid-scroll in earlier observation, apparently lazy-loading lag, not a deliberate effect; do not reproduce | not recorded | not recorded | not recorded |
| Hover / focus | Project card details block (title and tag), desktop | Opacity, transform, and visibility transition on card hover; content remains readable at rest | 250 ms | 0 ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Hover / touch | Project card details block, mobile | Opacity transition only; no transform or visibility transition recorded on mobile | 250 ms | 0 ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Hover / focus | Tag pill | Background turns black (text turns white; no separate text-colour timing recorded) | 250 ms | 0 ms | ease |
| Hover / focus | "Search" label, desktop only | Colour transition; not recorded on mobile | 200 ms | 0 ms | ease |
| Hover / scroll | Small header icon paths | Fill transition | 125 ms | 0 ms | ease |
| Hover | "Menu" | No change was recorded; keep the resting appearance | not recorded | not recorded | not recorded |
| Auto | Any element | No looping animation, marquee, count-up, or auto-advance was recorded; every started transition ran a single iteration | not recorded | not recorded | not recorded |


## Responsive

Rendered capture ran at desktop 1440×900 and mobile 390×844, both completing with no errors, and the same core motion was measured at both sizes: hero fade 750 ms after a 500 ms delay, header background 250 ms, practice-name height and word-part transforms 500 ms, project-image opacity 200 ms, scroll reveals 750 ms after a 500 ms delay, and tag-pill background 250 ms. Two differences were recorded: the "Search" label colour transition (200 ms) appeared on desktop only, and the project details block transitioned opacity, transform, and visibility on desktop but opacity only on mobile. The mobile pass used a mobile variant of the hero image. Exact breakpoint widths were not recorded and must not be presented as measured. On narrow screens let the staggered grid collapse to a single column of full-width project images in the same order, titles and tag pills beneath each image. The layout must hold at narrow widths without horizontal scrolling: the header keeps its left items and right-hand practice name reachable, the hero headline stays centred and readable over its placeholder panel, and the footer stacks contact details above links. Choose conservative breakpoints that preserve this hierarchy, and never rely on hover alone to reveal content — the card-details and tag-pill hovers are decorative, and every title and tag is readable at rest.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, chat widget, or cookie-settings control anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only.
- No rotating hero or slideshow; exactly one hero image in its final visible state.
- No working menu, search, or language switch; "Menu", "Search", "EN", "ES", and the practice name render inert.
- No article pages behind the news items, no project pages beyond Quarry Heights, and no destinations behind the footer labels or the "More" entries.
- No completion of the two cut-off sentences, no news dates, and no invented statistics or testimonials.
- No looping animation, marquee, count-up, or auto-advance of any kind beyond what the motion table records.

## Build

One self-contained page with semantic landmarks: a header holding the five header items, a main region holding the hero, the project grid, the Climate Emergency section, and the News section, the Quarry Heights project view as its own section or view, and a footer. Use transform and opacity for all animation, with the measured durations from the motion table applied exactly. The Quarry Heights card is a real link to the project view and a plain way back exists; every other control is presentational and must not pretend to navigate. Every placeholder panel carries a text alternative, every interactive element is keyboard reachable with a visible focus outline, tag pills respond to focus as they do to hover, and the page remains fully readable with scripting disabled because all copy, titles, tags, and placeholder labels are present in their final state.

## Verify

Check the finished page against this prompt: header with "Menu", "Search", "EN" / "ES" at the left and "HARBORNE VALE" at the right, all inert; one full-screen hero placeholder with the centred headline "We are Harborne Vale Engineers" and the "Scroll" cue; ten project cards in the recorded order with their titles, tags, and placeholder labels in a staggered two-column grid, only Quarry Heights navigating; tag pills pale cream-beige at rest and black with white text on hover and focus; the "Climate Emergency" heading with its single cut-off line; three undated news items in order; the plain footer with the fictional phone number, the .example address, and inert labels; the Quarry Heights view with its nine tags, cut-off intro, seven detail rows, award line, and "More" entries; colour described in words with no invented hex values; motion matching the motion table exactly, with nothing invented where a duration is not recorded; no external media, no real practice, project, or people names, and no addresses other than .example; and reduced-motion mode showing everything settled at once.
