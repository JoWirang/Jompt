---
title: Vantlo Studio
sourceUrl: https://www.onboxcreative.com/
siteType: Agency & Studio
author: tole
tags: design-studio, giant-wordmark, work-grid, process, testimonials
---

# Vantlo Studio

## Role

You are a front-end developer building the site of Vantlo, a fictional brand, web and product design studio. Build two pages: a long light homepage and a dark Studio page. The homepage runs in this order: a fixed top navigation, a giant wordmark hero with a short tagline beneath it, a one-line intro statement, an eight-item services list, a selected-work grid of six video-led project tiles with a view-all button, a four-step process, three client testimonials with previous and next controls, three featured articles, a repeating call-to-action strip, and a multi-column footer. The Studio page inverts to white type on black: the same fixed header, a large serif headline over scattered team-photo panels, three short notes about partnership, approach and clients, the same four process steps, a full capability list grouped under four heads, a seven-person team roster, a hiring callout, then the same call-to-action strip and footer. Every photograph and every moving project tile is a labelled placeholder box in flat tones; no real photo, logo artwork, video, or audio is loaded. There is no login, no signup, no pricing, and no form anywhere in the build.

## Goal

The page should feel like a poster that learned to scroll. A pale warm-grey ground carries black type at two extremes of scale: a wordmark so large it becomes architecture, filling the full width of the first screen, and small uppercase labels doing the quiet wayfinding between sections. One saturated orange accent appears sparingly — a square that follows the pointer in spirit, a highlighted word, a call-to-action band — so it reads as a signal rather than decoration. The Studio page flips the polarity: black ground, white type, and an elegant high-contrast serif headline floating over scattered portraits, like a gallery wall after hours. Motion is brisk and mechanical rather than dreamy: most changes settle in 300 ms, colour shifts take 200 to 500 ms, link labels roll upward, arrows slide sideways on hover, and a thin white progress fill ticks forward in 100 ms linear steps. Nothing bounces, nothing drifts for its own sake.

## Rules

- Use only the fictional name, people, projects, and copy in this prompt. Invent no further clients, metrics, awards, articles, prices, or contact details beyond the single example email in the footer.
- Keep the palette to the six measured hex values in §1. Add no further hex anywhere, including shadows, borders, gradients, and placeholder fills; every other colour — including the orange accent — is a named colour word, or black or white at partial opacity.
- Motion must follow the §8A motion table, which is built from rendered capture timings first, then measured stylesheet values. Where a timing is not recorded, keep the element settled or change it instantly; never invent a duration, delay, or easing.
- The giant wordmark is shown settled. Its entrance slide-and-scale was observed but never timed, so no intro animation is built.
- The square pointer follower is described for character only; the build uses the normal pointer and builds no custom cursor.
- Work tiles and team photographs are still placeholder panels with centred labels. No moving image plays, and no canvas rendering is reproduced.
- The call-to-action strip is static. Its repeating travel was observed without a measured duration, so the line repeats across the band without travelling.
- Testimonial previous and next controls and the Studio process number buttons are present but inert; all three testimonials and all four process steps are shown in full.
- No banner, consent prompt, popup, chat widget, login, signup, newsletter field, or checkout exists in this build.
- Placeholder boxes carry centred labels at partial opacity describing what would sit there, for example "Project film still: cocktail bar interior, neon sign glow". Labels are part of the build, not captions beneath it.

# Replica Specification

## §1 Palette and type

A small measured palette carries both pages:

- `#ebeae9` — pale warm grey, the homepage ground and the light panels on the dark page.
- `#000` — black, the giant wordmark, homepage text, and the Studio page ground.
- `#fff` — white, Studio page text, card borders, and the thin progress fill.
- `#1a1a1a` — soft black, raised dark surfaces and secondary dark panels.
- `#363636` — dark grey, secondary text on pale grounds and muted rules.
- `#888` — mid grey, captions, inactive labels, and placeholder label text.

Everything else is a colour word, never a further hex value. The single accent is a saturated orange, used for the pointer square in spirit, one highlighted service word in spirit, and the call-to-action band; it is described in words only and given no hex. Placeholder panels are flat tones of the palette above with occasional warm orange, deep green, navy, or burgundy washes described in words. Homepage sections sit on the pale warm grey with black text; the Studio page sits on black with white text and pale grey secondary lines.

Type works in three voices. The display voice is a very heavy, bold, condensed sans-serif with tight letter spacing, used at enormous size for the wordmark — the letters span the full width of the screen — and large for section headings, service names, and the call-to-action line. The serif voice is an elegant, light, high-contrast serif with fine hairlines, reserved for the Studio headline, testimonial voices, and article titles, where it softens the otherwise blunt sans-serif system. The label voice is a small uppercase sans-serif with wide letter spacing for navigation, eyebrows, step numbers, topic labels, and footer heads; body copy is a regular-weight sans-serif at a comfortable reading size. Geometry is mostly square and poster-like: hairline rules between list rows, slightly rounded cards and buttons, and generous empty space around the largest type.

## Navigation

A fixed header sits at the top of every page. On the left is the wordmark "VANTLO" in heavy condensed capitals. On the right, in order, are five small uppercase links: "Work", "Studio", "Journal", "Careers", and "Contact". Only "Studio" leads anywhere in this build, to the Studio page; the other four are inert text links whose destinations were not recorded. On the homepage the header is black type on the pale ground; on the Studio page it is white type on black. The header hides while the reader scrolls down and returns at the top, translating and changing its background over 300 ms as timed in §8A. Each link label uses the rolling treatment: the label sits in a clipped column with a duplicate beneath it, and on hover the column rolls upward over 300 ms so the duplicate takes the first label's place. At narrow width the five links give way to a menu button at the top right; the opened menu itself was not recorded, so it is a plain full-width list of the same five links.

## Hero

The hero is the wordmark itself. "VANTLO" stands in very heavy black condensed capitals at a size that fills the full width of the first screen, edge to edge, on the pale warm-grey ground. Beneath it, in small uppercase letter-spaced type, runs the tagline "Brand, web and product design for founders with a point of view." Nothing else competes with it: no photograph, no button, no scroll cue. On first load, and again on every reload, the giant wordmark was observed sliding and scaling in across the screen for a few seconds before settling into this hero; that entrance has no recorded duration, so the build shows the settled wordmark only, arriving already in place. A black square was observed tracking the pointer across the page, turning orange over some elements and scaling over links; no timing was recorded for it, and the build keeps the normal pointer.

## Intro statement

Beneath the hero, a single large statement introduces the studio in the display sans-serif at a size well below the wordmark but well above body copy: the studio partners with ambitious teams who want a sharper identity, a website people remember, and products that feel inevitable. The line sits in a wide column with generous space above and below, and it is the only text in its section. It arrives settled; any scroll reveal for it was observed in general terms across the page but carries no recorded timing, as noted in §8A.

## Our Services

A section heading, "Our Services", in large heavy type opens a list of eight services, set as large display words in a loose stack separated by hairline rules: Brand Identity, E-Commerce, Website Design, Packaging, Product Design, Pitch Decks, Development, and Product MVP. The list reads like a poster index rather than a set of cards — no icons, no descriptions, no prices. One service word was observed highlighted in orange, but which word could not be identified from the recorded styling, so no service is highlighted in this build; all eight stand in black at equal weight. Hovering a service row shifts its supporting caption colour over 300 ms where a caption is present, as timed in §8A, but the service words themselves rest unchanged.

## Selected work

A grid of six project tiles follows, each tile a large still placeholder panel with a project name and a one-line caption beneath it. Four of the six tiles stand in for silently looping project films and two for still campaign imagery; all six render as labelled still panels in flat tones, and nothing plays. The six fictional projects are:

- "Northbeam Systems" — a solid brand foundation built for a machine-infrastructure company's next decade. Placeholder label: "Project film still: dark server hall, one orange light".
- "Bar Meridian" — a fresh definition of the neighbourhood cocktail bar. Placeholder label: "Project film still: cocktail bar interior, neon sign glow".
- "Alder & Vance Capital" — a wealth brand that makes no promise of calm. Placeholder label: "Project still: printed annual report, black on pale grey".
- "Lumen Assistant" — outside design partner for a widely used everyday assistant product. Placeholder label: "Project film still: phone on a desk, morning light".
- "Harbour Strength Club" — building a community around a beloved strongman-turned-coach. Placeholder label: "Project still: gym portrait, chalk dust in the air".
- "Parallel Wellness" — an investment house and media studio shaping a new era of wellbeing content. Placeholder label: "Project film still: sunrise over still water".

On hover, a tile's image panel scales very slightly — to just past its resting size — over 500 ms, while its caption colour and a small arrow shift as timed in §8A; the arrow beside a tile or button label slides sideways over 300 ms. Beneath the grid sits a single wide button, "View All Work", in black with white text and a small arrow; it is inert text in this build. A thin white progress fill, 100 ms linear steps, ticks across the top of the active tile area as recorded in §8A, suggesting film progress without any film playing.

## From Vision to Reality — process

The process section opens with the heading "From Vision to Reality" in large heavy type. Four numbered steps follow in a vertical list, each with a small uppercase number, a step name in display type, and a paragraph of body copy:

1. 01 Discovery — strong work begins with good questions. The team digs into the brand, its goals, its audience, and its challenges, surfacing insights, aligning on objectives, and setting the foundation for everything that follows.
2. 02 Strategy — an idea is only as strong as the plan behind it. Findings from the first phase become practical roadmaps — positioning, messaging, and creative direction — so every move is deliberate and sets up a strong result.
3. 03 Concept — the phase where concepts form. Working in cycles with the client, the team explores bold directions, tests the edges of the brief, and delivers considered concepts that fit the vision, sharing early and often as ideas become concrete work.
4. 04 Production — with the direction settled, the work is brought to life: visuals crafted, interfaces designed, final assets developed, with precision and care, aiming for deliverables that perform and make a strong impression.

The step names deepen in colour over 500 ms as the reader moves through the section, as timed in §8A. No step is hidden behind a control on the homepage; all four descriptions stand open in reading order.

## Featured Clients

A heading, "Featured Clients", introduces three testimonials. Each is set in the light serif voice at large size, with the speaker's name, role, and company in small uppercase type beneath it, and previous and next arrow controls at the side. The controls are present but inert in this build; all three testimonials are shown. The three fictional voices are:

- A client praises the consistently high standard of the work, from identity to website, the team's patient and considered approach, and a process that stays enjoyable from start to finish. — Mara Ellison, Founder, Harbourline Tennis Club.
- Another client says the studio treats every assignment as if it were its own venture, feeling like an embedded teammate rather than an outside supplier. — Tomas Rey, Verdant Pantry.
- A third client notes excellent delivery and exacting standards in both the visual and the functional sides of the work. — June Okafor, Director of Communications, Loopback Recycling.

Hovering a testimonial control slides its arrow sideways over 300 ms, and the arrow's colour shifts with it, as timed in §8A.

## Featured articles

A heading, "Featured articles", introduces three article entries. Each carries a small uppercase topic label and a serif title; no dates, summaries, or thumbnails were recorded, so none appear. The three fictional entries are:

- Process — how discovery sessions prepare a brand and its website for launch.
- News — a studio project selected for an online design showcase.
- Process — the moment a brand project finds something true, and what happens next.

Article titles shift colour over 200 ms on hover, and the article cards — white-bordered panels that lift their background to white at slight opacity on hover — change colour and border colour over 500 ms with the background following over 200 ms, as timed in §8A. The entries are inert text; no article page exists in this build.

## Call-to-action strip

A full-width band in saturated orange, edged with black rules above and below, carries one repeated line in large heavy type: "Work with us — Get in touch", repeated across the band so the phrase fills the width several times over. The line was observed travelling as a marquee, but its travel has no recorded duration, so the build renders the repetitions as a static strip. Hovering the band shifts its background colour over 200 ms on a linear curve, and its label uses the same 300 ms rolling treatment as the navigation. The strip appears at the foot of both pages, directly above the footer.

## Footer

The footer is a multi-column band on the pale ground for the homepage and on black for the Studio page, carrying the same content in both places. Link columns stand under small uppercase heads: "Info" with "The Archive", "Careers", and "Contact Us"; "Connect" with three social profile links labelled by platform type rather than by name — "Photo Journal", "Professional Network", and "Portfolio Showcase" — all inert text. The example contact "hello@vantlo.example" appears in small type; no phone number is shown. Two location lines read "Based in Harbourline City" and "Working globally". Along the bottom runs the mark "VANTLO 2026" in small uppercase type. No newsletter field, social icons, or further small print accompany the footer.

## Studio page

The Studio page keeps the same fixed header, now white on black, and opens with the headline "Ideas, given a shape worth keeping." in very large light serif type, spread across the width of the screen. Behind and around the headline stand five scattered team-photo placeholder panels at varied sizes and offsets, like prints pinned to a dark wall, each labelled at partial opacity, for example "Team photograph: two designers reviewing printed proofs". The panels fade in from transparent over 300 ms when the page opens, as timed in §8A; a brief pixelated transition was observed on arrival but carries no separate timing, so the plain fade stands in for it.

Beneath the headline, three short notes in body copy introduce the studio. The first says the studio partners with brands at turning points — asking the right questions, refining what it learns, and turning ideas into considered design and strategy that brings clarity, impact, and lasting connection. The second describes an approach resting on close partnership, open collaboration, and mutual trust: the team moves fast, embeds itself in the client's team and day-to-day routines, and, when things feel uncertain at a pivotal moment, takes the leap together, sharing ideas early and often and carrying the vision forward with the client. The third notes that clients range from large companies and well-known public figures to e-commerce pioneers, and that together the studio builds toward the future, turning ambition into momentum and vision into something real.

## Our Process — Studio

Under the heading "Our Process", the same four steps from the homepage appear again with the same descriptions: 01 Discovery, 02 Strategy, 03 Concept, and 04 Production. Number buttons 01 to 04 sit beside the steps; on the live page they switch which description is shown, but that switching was not timed, so this build shows all four steps with their descriptions as a static list and the number buttons rest inert. Step names deepen in colour over 500 ms as recorded in §8A.

## How we help — capabilities

A heading, "Our Services", with the supporting line "How we help", introduces the full capability list, grouped under four small uppercase heads and set as plain text rows with hairline rules:

- Brand: Brand Strategy and Positioning, Naming, Logotypes and Brand Marks, Storytelling and Tone of Voice, Art Direction.
- Design: Visual Design, Campaigns, Packaging, Printed Materials, Signage and Wayfinding, Editorial Design, Illustration, Photography.
- Digital: Website Design, Website Development, E-Commerce, Product Design, Motion, Newsletter Design.
- Technology: Storefront Platforms, Visual Site Builders, Component Frameworks, Headless Content Systems, Custom Content Management.

No prices, packages, or enquiry form accompany the list. Row captions shift colour over 300 ms on hover where present, as timed in §8A.

## Our Team

Under the heading "Our Team" stands a roster of seven people, each a placeholder portrait panel in flat tones with a centred label, a name, and a role:

- "Ines Halvorsen — Director / Partner"
- "Callum Reid — Design Director / Partner"
- "Priya Nair — Creative Director"
- "Jonas Beck — Creative Director"
- "Sofia Marchetti — Senior Designer"
- "Elif Demir — Designer"
- "Rowan Ashe — Designer"

Portrait panels shift transform and background colour over 300 ms on hover, as timed in §8A, without any recorded change of image. Beneath the roster, a hiring callout invites designers to join the studio, with a single inert button, "Join our team", whose label rolls on hover over 300 ms and whose arrow slides sideways. The same orange call-to-action strip and the same footer close the page.

## §8A Motion Table

Rendered capture evidence governs this table. On desktop, 965 animations started; on mobile, 1036 started. The overwhelming majority at both sizes are one repeated motion: a thin white progress fill changing width in 100 ms linear steps, starting hundreds of times as it ticks forward. Around that metronome, the site's character is a family of 300 ms changes — header translation, rolling labels, sliding arrows, fading panels — with colour shifts at 200 ms and 500 ms for cards, titles, and step names. Fractional and zero durations in the raw capture are interrupted reversals of these same transitions and are not separate timings. The giant wordmark entrance, the square pointer follower, the section scroll reveals, the looping project films, and the call-to-action travel were all observed without a measurable duration and are recorded as not recorded rather than estimated.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Wordmark entrance | Load and reload | Giant hero wordmark | Wordmark slides and scales in across the screen before settling as the hero | not recorded | not recorded | not recorded | not recorded |
| Pointer square | Pointer move and hover | Square follower | Black square tracks the pointer, turns orange over some elements, scales over links | not recorded | not recorded | not recorded | not recorded |
| Header hide and return | Scroll | Fixed header | Header translates away while scrolling down and returns at the top; background changes with it | 300 ms | 0 ms | cubic-bezier(0.645, 0.045, 0.355, 1) for transform; linear for background colour | not recorded |
| Link label roll | Hover | Navigation, call-to-action, and button labels | Duplicated label column rolls upward so the copy beneath takes its place | 300 ms | 0 ms | cubic-bezier(0.645, 0.045, 0.355, 1) | not recorded |
| Arrow slide, label | Hover | Button and tile label text | Label text slides sideways as its group is hovered | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Arrow slide, icon | Hover | Small arrow icons | Arrow icon slides further sideways than its label | 300 ms | 0 ms | cubic-bezier(0, 0, 0.2, 1) | not recorded |
| Progress fill tick | Continuous | Thin white progress fill | Fill width advances in small repeated steps | 100 ms | 0 ms | linear | not recorded |
| Tile image scale | Hover | Work tile image panel | Panel scales to just past its resting size | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Tile image fade | Load | Work tile image panel | Panel opacity settles as imagery arrives | 300 ms | 0 ms | cubic-bezier(0, 0, 0.2, 1) | not recorded |
| Caption colour shift | Hover | Service and capability row captions | Caption colour deepens under the pointer | 300 ms | 0 ms | ease | not recorded |
| Step name deepen | Scroll | Process step names in serif | Step name colour deepens as the section is read | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Page ground shift | Scroll | Main page ground | Ground and text colours cross-fade between pale and dark passages | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Article card hover | Hover | Article cards | Card colour and border colour shift; background lifts to white at slight opacity | 500 ms colour and border; 200 ms background | 0 ms | ease | not recorded |
| Article title shift | Hover | Serif article titles | Title colour shifts under the pointer | 200 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Call-to-action band shift | Hover | Orange strip | Band background colour shifts on a linear curve | 200 ms | 0 ms | linear | not recorded |
| Button colour shift | Hover | Wide filled buttons | Button background and text colour shift together | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Studio photo fade | Page open | Five scattered team-photo panels | Panels fade in from transparent over the black ground | 300 ms | 0 ms | ease-in-out | not recorded |
| Team panel shift | Hover | Team portrait panels | Panel transform and background colour shift together | 300 ms | 0 ms | cubic-bezier(0.645, 0.045, 0.355, 1) for transform; linear for background colour | not recorded |
| Section scroll reveal | Scroll | Page sections | Sections reveal as they enter view | not recorded | not recorded | not recorded | not recorded |
| Project film loop | Autoplay | Four work tile films | Films play silently in a loop behind their captions | not recorded | not recorded | not recorded | not recorded |
| Call-to-action travel | Continuous | Repeated strip line | Line travels as a marquee band | not recorded | not recorded | not recorded | not recorded |
| Testimonial switch | Click | Previous and next controls | Testimonial changes; controls were not activated in observation | not recorded | not recorded | not recorded | not recorded |
| Process number switch | Click | Studio process buttons 01 to 04 | Shown process description changes | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the wordmark stands settled with no entrance, the header holds its place, labels swap instantly without rolling, arrows and tiles rest unscaled, the progress fill stands at its final width, colour shifts apply at once, and the Studio photo panels appear already opaque.

## Responsive

Responsive behaviour was captured at two sizes only, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. The page is taller at the narrow size — roughly 8773 pixels against 7353 at the wide size — as the same content stacks into a single column. The same animation families run at both sizes with identical durations and easings: the 100 ms linear progress ticks dominate both captures, the header translates over 300 ms, labels roll over 300 ms, arrows slide over 300 ms, captions shift over 300 ms, step names and the page ground cross-fade over 500 ms, and article cards and titles shift at 500 ms and 200 ms. Two differences are recorded. At narrow width the navigation links give way to a menu button at the top right, and a slim fixed header bar translates over 300 ms in place of the full header behaviour. The tile image scale on hover was recorded at the wide size only, as expected where no pointer hover exists. The narrow layout itself was not visually verified beyond this animation evidence and page height, so the stacking that follows is a build adaptation, not a claimed replica: at narrow width the wordmark still spans the full width at a smaller absolute size, the services list and process steps run full-width in reading order, work tiles stack one per row, testimonials and articles stack with their controls beneath, the capability groups stack under their heads, the team roster becomes one portrait per row, and the footer columns stack above the copyright mark. Nothing exists at one size that is absent at the other.

## What does not exist

- No banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; every project film and photograph is a labelled placeholder box in flat tones, and no canvas rendering is reproduced.
- No login, signup, pricing, checkout, newsletter field, or form of any kind; "Work", "Journal", "Careers", "Contact", the view-all button, the article entries, and the footer links are inert text.
- No custom cursor in the build, no timed wordmark entrance, and no travelling marquee; the wordmark stands settled and the call-to-action strip stands still.
- No highlighted service word, because which word carried the orange could not be identified.
- No phone number, street address, prices, metrics, awards, client logos, or named social platforms.
- No testimonial switching and no process-description switching; all testimonials and all four process steps are shown in full.
- No further hex colours beyond the six measured values, and no proprietary typeface names.

## Build

Build two pages — the long pale homepage and the black Studio page — sharing the fixed header, the orange call-to-action strip, and the footer. Use the six measured hex values exactly as given and colour words for everything else, including the orange accent. Set the wordmark and headings in a very heavy bold condensed sans-serif with tight letter spacing, the Studio headline, testimonials, and article titles in a light high-contrast serif, and navigation, eyebrows, numbers, and footer heads in small uppercase letter-spaced sans-serif. Render the six work tiles, five scattered Studio photo panels, and seven team portraits as labelled placeholder boxes. Implement only the recorded motion: the 300 ms header hide and return, 300 ms rolling labels, 300 ms sideways arrows, the 100 ms linear progress ticks, the 500 ms tile scale, 300 ms caption shifts, 500 ms step-name and page-ground colour cross-fades, 500 ms and 200 ms article card and title shifts, the 200 ms call-to-action band shift, 300 ms button colour shifts, the 300 ms Studio photo fade on open, and 300 ms team panel shifts. Leave the wordmark settled, the strip static, the pointer normal, and every control inert. Honour reduced motion by rendering everything settled with no roll, scale, or fade.

## Verify

Check that the header carries the "VANTLO" wordmark and the five links in order, hides and returns over 300 ms on scroll, and rolls each label over 300 ms on hover; that the hero is the giant wordmark spanning the full width with the tagline beneath and no entrance animation; that the intro statement follows alone; that "Our Services" lists the eight services with no orange highlight; that the work grid shows the six named fictional projects as labelled still panels with the "View All Work" button beneath, tiles scaling over 500 ms on hover, arrows sliding over 300 ms, and the white progress fill ticking in 100 ms linear steps; that the process shows all four numbered steps with their descriptions under "From Vision to Reality"; that "Featured Clients" shows the three fictional testimonials with inert previous and next controls; that "Featured articles" shows the three topic-labelled entries with titles shifting colour over 200 ms; that the orange strip repeats "Work with us — Get in touch" without travelling and shifts background over 200 ms on hover; and that the footer carries its columns, the example contact, the Harbourline City line, and the "VANTLO 2026" mark. On the Studio page, confirm the serif headline over five fading photo panels, the three partnership notes, the four process steps with inert number buttons, the four capability groups, the seven named team members, and the "Join our team" callout. At a narrow width, confirm the menu button replaces the links, the same timings run, and everything stacks in reading order. Confirm no banner, form, price, phone number, invented client, or extra hex colour appears anywhere.
