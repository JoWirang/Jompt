---
title: Northfern & Field
sourceUrl: https://scandiwest.framer.website/
siteType: Real Estate & Architecture
author: tole
tags: architecture, studio, minimal, homes, portfolio
---

# Northfern & Field

## Role

You are a front-end developer building the single-page website of Northfern & Field, a warm, minimal design-and-build studio for houses. The page opens with a sticky header over a full-bleed photograph of a dark timber house, a giant semi-transparent studio wordmark stretched across the sky, a calm headline, and a small completed-project card overlapping the bottom of the hero. Below come seven numbered sections in order: an introduction with studio statistics, three completed homes on a near-black band, services, a four-step process, testimonials, a philosophy statement with the two studio heads, and a list of frequently asked questions beside an invitation card. A footer closes the page with a large question, contact details, quiet links, and the studio wordmark set huge. Every photograph is a labelled placeholder panel in a flat measured colour or a tone described in words; no real photography, video, or audio is loaded anywhere.

## Goal

The site should feel quiet, warm, and rooted: pale warm-grey grounds, white cards, black text, and one near-black band carrying the houses, with muted green-grey and dark-timber tones inside the placeholder panels. Type is a clean plain sans-serif throughout — very large and light for the wordmarks, medium for headlines, small and uppercase for the numbered section labels. Motion is slow and gentle where it was recorded: the hero block rises and fades over 1,500 ms after a 1,000 ms delay, heading words arrive one by one over 1,000 ms each with staggered delays, project photograph panels settle from a slight enlargement over 2,400 ms, and small fades and hover changes run over 400 ms, all exactly as set out in the motion table. Nothing loops, autoplays, or moves sideways on its own.

## Rules

- Use only the fictional studio, houses, people, places, statistics, and copy in this prompt. Invent no further projects, clients, dates, prices, or contact details.
- Keep the palette to the six measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is black, white, or a tone described in words, or one of the six at partial opacity.
- Motion must follow the motion table exactly. Where a duration is not recorded, keep the element settled or change it instantly, and never invent a timing to make a section feel livelier.
- The hero project card is an anchor that scrolls within the same page to the second house; it is not a separate page, and no project detail page exists.
- The frequently-asked-questions rows are a static list of questions with no answers; whether they expand was never verified, so build no expanding behaviour and invent no answers.
- Every navigation link scrolls to its section on the same page. The project-start buttons, the question card, and the footer policy and social labels are inert, because where they lead was never verified.
- Every photograph area is a labelled placeholder panel. Load no real image, logo file, icon font, video, or media file.
- The only contact address allowed is the placeholder address given in the footer section, on an `.example` domain.
- No cookie, consent, privacy, or age prompt of any kind appears, at any width.

# Replica Specification

## §1 Palette and type

Six measured colours, and no others:

- `#222224` — near-black. Main text, the dark band behind the houses, and the darkest placeholder panels.
- `#f5f5f5` — light warm grey. The main page ground behind the pale sections.
- `#e3e3e3` — pale grey. Hairlines, quiet panel grounds, and the hover wash on the first process card.
- `#6f6f72` — mid grey. Secondary text, captions, and metadata.
- `#a3a3a5` — pale label grey. Section numbers, small labels, and placeholder captions on dark panels.
- `#645836` — olive-brown. A rare warm accent for small markers and one placeholder tone; never a full section.

Black and white may be used plainly — white for cards and buttons, black for the strongest text — and any other tone, such as the muted green-grey and dark timber of the house panels, is described in words and mixed from the six above or from black and white at partial opacity. Add no further hex for any of them.

Type has one character with three registers: a clean, plain, neutral sans-serif throughout. The hero and footer wordmarks use it very large and light, stretched wide across the page. Headlines use it at a medium size with comfortable line-height, calm rather than shouty. Section labels, statistics, card metadata, navigation, and buttons use it small, with the section labels and numbers uppercase and lightly letter-spaced. No proprietary font name is specified; choose a freely available face with that plain, even character and use its light, regular, and medium weights only.

## Header

A sticky header sits over the top of the hero photograph. On the left is the wordmark "Northfern & Field" in the plain sans-serif; across the middle or right are six small links in this order: "Houses", "Services", "Process", "Voices", "Philosophy", "Questions", each scrolling to its numbered section on the same page. At the far right is a pill-shaped button reading "Begin a House"; it is inert and leads nowhere. Over the hero the header text is white with no visible bar behind it. After scrolling down past the hero it becomes a solid white bar with black text, the two states cross-fading over 400 ms as recorded in the motion table. The header stays present for the whole page; build no disappearing or reappearing behaviour in the middle of the page. No hover change is specified for the links or the button beyond the ordinary cursor; keep them visually still on hover.

## Hero

The hero is a full-bleed placeholder panel standing for a photograph of a dark timber house among tall trees under a pale sky, captioned "Photograph: a dark timber house beneath tall conifers at dusk". Across the upper part of the panel, in the sky area, the word "Northfern" is set enormous in the light sans-serif, semi-transparent white, spanning nearly the full width. Lower on the panel sits the headline "Quiet houses, grown from the ground they stand on." in large white type. Overlapping the bottom edge of the hero is a white card reading, in three lines, "Completed 2024", "Kestrel Bay House", and "Kestrel Bay, Alder Coast"; the whole card is one anchor that scrolls down the same page to the second house in the houses section. On load, the hero text block rises into place while fading in — starting transparent and about 150 pixels low, arriving settled and fully opaque over 1,500 ms after a 1,000 ms delay, with the soft sampled ease-out curve recorded in the motion table. Two smaller hero elements fade in over 400 ms, one after a 1,000 ms delay and one after a 2,000 ms delay, so the card and headline settle in sequence rather than all at once. With scripting disabled, the hero is simply present in its final state.

## About — /01

The section opens with the label "About" at the far left and "/01" at the far right, both small and uppercase, with generous pale space around them. The heading reads "Design and building, held in one pair of hands." Beneath it, three statistics sit in a row: "14 years of practice", "42 houses completed", and "Alder Coast & Fern Valley". A short paragraph follows: "Northfern & Field is a Fernwick-based design and build studio making considered houses across the Alder Coast and the Fern Valley." The heading's words arrive one by one as the section enters view, each word fading in while rising about 10 pixels over 1,000 ms, successive words delayed in small staggered steps as recorded in the motion table; the statistics and paragraph are simply present. No image, button, or link belongs to this section.

## Houses We Have Shaped — /02

The label "Houses We Have Shaped" sits at the far left with "/02" at the far right, and below it a near-black band carries three houses in a vertical stack. Each house is a full-width placeholder panel standing for a wide photograph, with a white card overlapping its bottom-left corner and a narrow strip of small thumbnail placeholders running down the right edge. The three houses, in order, are: "Emberwood Barn — Hartfield Hollow, Fern Valley — 2,040 sq ft", captioned "Photograph: a converted barn with a dark standing-seam roof"; "Kestrel Bay House — Kestrel Bay, Alder Coast — 2,310 sq ft", captioned "Photograph: a low timber house above a quiet shoreline", and this second house is the anchor target of the hero card; and "Juniper Ridge House — Stonepine, Fern Valley — 1,860 sq ft", captioned "Photograph: a pale house among juniper and stone". The white card on each panel carries the house name, place, and floor area exactly as written here. As each panel enters view it settles from slightly enlarged and lowered — about 1.2 times its size and 100 pixels low — to its final position over 2,400 ms with cubic-bezier(0.16, 1, 0.3, 1) easing, while its opacity arrives over a companion 400 ms fade; the white cards rise with their panels. The cards are not links and open nothing.

## Services — /03

The label "Services" sits at the far left with "/03" at the far right. The heading reads "What We Make", with the subheading "Houses shaped by light, landscape, and the rhythm of daily life." beneath it. Three services follow as large quiet rows or columns: "Architectural Design", "Custom House Construction", and "Interior Planning". No descriptions, prices, icons, or links are specified for the three services; keep them as three calm lines of large type with hairline rules between them, the heading words arriving with the same staggered 1,000 ms word-by-word fade as the other headings.

## Process — /04

The label "Process" sits at the far left with "/04" at the far right. The heading reads "A Steady Way Forward". Four white boxes stand in a row, each holding a step name, one sentence, and its step number: "Listen — We learn your land, your priorities, your budget, and your hopes. Step /01"; "Sketch — Early ideas test how house, landscape, and light might meet. Step /02"; "Draw — Architecture, materials, and interiors become one clear plan. Step /03"; and "Build — Our own crew raises the house with careful, daily oversight. Step /04". Hovering or focusing the first box, "Listen", washes it pale grey and turns its text white over 400 ms; the other three boxes stay white and still on hover. The boxes are not links and open nothing.

## Voices — /05

The label "Voices" sits at the far left with "/05" at the far right. The heading reads "In Their Own Words". Three testimonials follow, each a short quotation with its attribution: "Having design and construction under one roof made the whole journey feel calm and clear." — June Halloway, Emberwood Barn; "They understood how we wanted the house to feel long before we could say it ourselves." — Priya & Tomas Lindqvist, Kestrel Bay House; and "They taught us to read the land first, then shaped a home that feels as if it grew there." — Ruth & Elias Moreau, Juniper Ridge House. No portraits, star ratings, logos, or links accompany the quotes; keep them as large quiet text with small attributions, the heading words arriving with the staggered 1,000 ms fade.

## Philosophy — /06

The label "Philosophy" sits at the far left with "/06" at the far right. The heading reads "Our Philosophy", with the small sub-label "Team" beneath it. The section's centre is one large quotation: "We do not begin with a style. We begin with the ground, the light, and the life a house must hold." — attributed to "Wren Okafor & Silas Brandt, Heads of Northfern & Field". A wide placeholder panel may sit beside or below the quotation, captioned "Photograph: the two studio heads walking a wooded building site", settling with the same 2,400 ms panel movement as the house panels if used. No biography, team grid, or further copy is specified.

## Questions — /07

The label "Questions" sits at the far left with "/07" at the far right. The heading reads "Before We Begin". On the left, seven questions stand as a static list with hairline rules between them, in this order: "Which areas do you work in?", "Do you handle both design and construction?", "Can you help with land we have not bought yet?", "What kinds of houses do you design?", "How long does a typical house take?", "Do you only build new houses?", and "What budget range do you usually work within?" The rows do not expand, no answers are shown, and none are invented. On the right sits a white card reading "Ask a Question" with one calm line inviting a first conversation; the card is inert and opens no form.

## Footer

The footer opens with the large heading "Have a place in mind? Let us shape what grows there." and a pill-shaped button reading "Start the Conversation", which is inert. Below are the contact lines "hello@northfernfield.example" and "418 Larkspur Lane, Suite 12, Fernwick", the line "© 2026. All rights reserved.", and four quiet inert labels: "Terms", "Privacy", "Instagram", and "Facebook". Across the very bottom, the word "Northfern" is set enormous in the light sans-serif, echoing the hero wordmark, cropped by the footer's edge if needed. Nothing in the footer animates, and no newsletter form, map, or phone number appears.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Hero block rise and fade | Load | Hero wordmark and headline block | Fades from transparent to opaque while rising about 150 pixels into place | 1,500 ms | 1,000 ms | Long sampled linear() ease-out curve | Opacity and translateY |
| Hero companion fades | Load | Two smaller hero elements, including the project card area | Fade from transparent to opaque in sequence | 400 ms | 1,000 ms and 2,000 ms | Sampled linear() ease-out curve | Opacity |
| Slow hero layer | Load | Hero block layer | A long linear layer recorded running alongside the hero rise; its visible effect was not isolated, so it is recorded only and not built as separate motion | 10,000 ms | 0 ms | linear | Not isolated |
| Heading word-by-word arrival | Scroll into view | Section headings, word by word | Each word fades in while rising about 10 pixels; words are staggered in small steps, with delays running from 0 ms upward in roughly 75 ms increments across a heading | 1,000 ms per word | Staggered, 0 ms upward | Sampled linear() ease-out curve | Opacity and translateY per word |
| House panel settle | Scroll into view | Full-width house photograph panels and the philosophy panel | Panel settles from about 1.2 times its size and 100 pixels low to its final position, with a companion opacity fade | 2,400 ms transform; 400 ms opacity | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) for the transform | Scale, translateY, opacity |
| Header state change | Scroll | Sticky header | White text over the hero cross-fades to a white bar with black text | 400 ms | 0 ms | Sampled linear() ease-out curve | Opacity cross-fade between states |
| First process box hover | Hover / focus | "Listen" process box | Box washes pale grey and its text turns white; the other three boxes stay white | 400 ms | 0 ms | Sampled linear() ease-out curve | Background and text colour |
| Hero card anchor scroll | Click | Hero "Kestrel Bay House" card | Scrolls within the page to the second house; the scroll's own duration was not recorded, so use the browser's native smooth scrolling and claim no number | not recorded | not recorded | not recorded | not recorded |
| Questions expand or collapse | Click | Question rows | Never verified; the rows render as a static list with no answers | not recorded | not recorded | not recorded | not recorded |
| Footer reveal | Scroll | Footer | No separate reveal was distinguishable; the footer simply follows the questions section | not recorded | not recorded | not recorded | not recorded |

Notes on the table: the built timings come from rendered observation at desktop and phone widths, where the same durations and delays held at both — the 1,500 ms hero rise after its 1,000 ms delay, the 400 ms companion and hover fades, the 1,000 ms staggered heading words, and the 2,400 ms house-panel settle. The sampled linear() curves are long spring-like ease-out samplings; reproduce their character with a soft ease-out rather than inventing a different curve, and keep every duration and delay exactly as tabled. The 10,000 ms hero layer is recorded honestly and deliberately not built, because no distinct visible effect could be isolated for it.

## Responsive

Two widths were exercised in rendered observation, a desktop width of 1,440 by 900 and a phone width of 390 by 844, and the recorded timings held identically at both; no exact breakpoint values are claimed, so choose breakpoints that achieve the following layouts and keep every timing the same across widths. On a wide screen, the header shows the wordmark, all six links, and the button in one row; the hero wordmark spans the sky and the project card overlaps the hero's bottom edge; statistics sit three across; house panels are full-width with the white card overlapping the bottom-left and the thumbnail strip down the right edge; the four process boxes stand in a row; the questions list and its card sit side by side; and the footer wordmark spans the full width. On a narrow, phone-width screen, the six links collapse behind a simple menu control that opens and closes a panel listing the same six links, while the wordmark and button remain; the hero wordmark and headline shrink but stay large, and the project card sits below or overlapping the hero's bottom without covering the headline; statistics stack; house cards sit beneath their panels or overlap only slightly, with the thumbnail strip dropped or laid along the bottom; process boxes stack in one column; the questions card moves below the list; and the footer heading, contact lines, and wordmark stack and scale down whole. No banner, prompt, or overlay appears at any width, and nothing gains further animation on the narrow screen.

## What does not exist

- No cookie, consent, privacy, or age banner or prompt, at any width.
- No separate project detail page; the hero card only scrolls within the one page, and the house cards open nothing.
- No expanding questions behaviour and no answers to the seven questions.
- No footer reveal effect; the footer simply follows the questions section.
- No disappearing-and-reappearing header in the middle of the page; the header is sticky throughout and only changes its colours.
- No working destination behind "Begin a House", "Start the Conversation", "Ask a Question", "Terms", "Privacy", "Instagram", or "Facebook"; all are inert.
- No contact form, newsletter signup, search, account area, or shop anywhere.
- No video, audio, autoplay media, ticker, marquee, parallax, or looping ambient motion.
- No invented services descriptions, prices, testimonials, statistics, or team biographies beyond what is specified.
- No real photography, logo files, or icon fonts; every image area is a labelled placeholder panel.
- No contact details beyond the single `.example` placeholder address and the fictional street line, and no phone number or map.
- No colours beyond the six measured hex values, black, white, and tones described in words.

## Build

Build one self-contained page with plain scripting and no page reload: header, hero, the seven numbered sections in order, and footer, each numbered section showing its name at the far left and its number at the far right. Placeholder panels are flat fills in the measured colours or in tones described in words, each with a centred caption naming the photograph it stands for, and they never load real media. Implement the recorded motion exactly: the hero block rises about 150 pixels while fading in over 1,500 ms after a 1,000 ms delay, its companion elements fade over 400 ms after 1,000 ms and 2,000 ms delays, heading words fade and rise about 10 pixels over 1,000 ms each with staggered delays from 0 ms upward in roughly 75 ms steps as their section enters view, house and philosophy panels settle from about 1.2 times their size and 100 pixels low over 2,400 ms with cubic-bezier(0.16, 1, 0.3, 1) easing plus a 400 ms opacity fade, the header cross-fades between its two states over 400 ms, and the first process box washes pale grey with white text over 400 ms on hover and focus. Elements start transparent or offset only when scripting is active, so with scripting disabled everything is simply visible in its final state; under a reduced-motion preference every movement becomes instant and all content is present at once. The hero card is a real anchor to the second house using native smooth scrolling with no claimed duration; the six navigation links are real anchors to their sections; every inert control is a real, focusable element with a visible focus state that simply does nothing when activated. Use semantic landmarks, one top-level heading, alt-style captions for placeholders, and keep the six measured hex values as the only hex in the stylesheet.

## Verify

- The page opens on the hero placeholder panel with the enormous semi-transparent "Northfern" wordmark, the headline "Quiet houses, grown from the ground they stand on.", and the white card "Completed 2024 / Kestrel Bay House / Kestrel Bay, Alder Coast" overlapping the hero's bottom edge.
- The hero block rises and fades in over 1,500 ms after a 1,000 ms delay, companion elements fade over 400 ms after 1,000 ms and 2,000 ms delays, and nothing loops afterwards.
- The sticky header shows the wordmark, six links in order, and the inert "Begin a House" button; it is white text over the hero and cross-fades over 400 ms to a white bar with black text after scrolling, staying present throughout.
- Clicking the hero card scrolls within the page to the second house, "Kestrel Bay House"; no other page opens.
- The seven numbered sections appear in order — About /01, Houses We Have Shaped /02, Services /03, Process /04, Voices /05, Philosophy /06, Questions /07 — each with its name at the far left and number at the far right.
- Heading words arrive one by one, each fading and rising about 10 pixels over 1,000 ms with staggered delays, then sit settled in black.
- The three houses appear in order on the near-black band with their names, places, floor areas, white overlapping cards, thumbnail strips, and captions; each panel settles from about 1.2 times its size and 100 pixels low over 2,400 ms with cubic-bezier(0.16, 1, 0.3, 1) easing and a 400 ms opacity fade.
- Services shows "What We Make", its subheading, and the three service names with no descriptions or prices.
- Process shows the four boxes in order with their sentences and step numbers; hovering or focusing "Listen" washes it pale grey with white text over 400 ms, and the other three stay white.
- Voices shows the three quotations with their attributions exactly as specified, and Philosophy shows its quotation with the two studio heads named.
- Questions shows the seven questions as a static list with no answers and no expanding behaviour, beside the inert "Ask a Question" card.
- The footer shows its heading, the inert "Start the Conversation" button, the `.example` contact address, the fictional street line, the copyright line, the four inert labels, and the enormous "Northfern" wordmark.
- At a phone width of 390 by 844 the links collapse behind a menu control, statistics and process boxes stack, house cards sit clear of their panels, and the questions card moves below the list; at 1,440 by 900 the wide layouts hold, with identical timings at both widths.
- No banner, form, video, ticker, parallax, real media, extra colour, or invented copy appears anywhere, and the only hex values in the build are the six measured ones.
