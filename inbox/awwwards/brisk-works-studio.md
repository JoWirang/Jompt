---
title: Brisk Works
sourceUrl: https://facilagencia.com/
siteType: Agency & Studio
author: tole
tags: creative-agency, giant-wordmark, collage, project-list, dark-footer
---

# Brisk Works

## Role

You are a front-end developer building the homepage of Brisk Works, an independent creative agency, plus one project view reached from its first project card. The homepage is a single-column scrolling collage. It opens with a small top navigation — "Work", "Manifesto", "Contact", and "Let's work together" — and a one-line introduction: "BRISK is an independent creative agency born in Northhaven." Below that, the giant word "BRISK" fills the screen as a background layer, with project images scattered over it at different sizes and slight angles. Further down come a "What do we do?" service list, a "The latest" collage of fourteen project cards, and a full-width dark footer carrying a contact prompt, an email address, two city names, a giant "BRISK®", and a row of client names. The project view presents one campaign with a headline, a client name, a discipline line, and a short truncated opening sentence. There is no login, no checkout, no form, no search, and no account area anywhere in the build.

## Goal

The page should feel like a poster wall that happens to scroll: a plain white field, one enormous black word doing the work of a hero image, and full-colour project work pinned over it as if by hand. The restraint around the collage is what makes it loud — small plain navigation, a single sentence of introduction, a bare stacked list of four services, and then the work itself, card after card, each with a short name and a one-line tagline. The dark footer flips the scheme completely: near-black ground, white type, lime-green highlights on the contact links, and the agency name repeated at poster scale above a quiet row of client names. Every project image is a labelled placeholder box in a described tone; no real photography, film, logo artwork, or brand asset is loaded.

## Rules

- Use only the fictional agency name, project names, client names, places, and copy written in this prompt. Invent no further projects, clients, services, statistics, team members, awards, or contact details.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; the saturated colours inside the project imagery are described in words only and mixed from those colours at partial opacity, or rendered as flat tones named in words.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The giant wordmark and the scattered project images are present, fully expanded, and settled on arrival. No loading sequence, expanding-letter intro, or scroll parallax is built, because no measured timing exists for either.
- Navigation items, footer contact text, and client names are static, inert text except where this prompt says otherwise. The first project card opens the project view, and a plain "Back to home" link returns from it; both are build devices for moving between the two views.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: fried chicken sandwich, full colour".
- No banner, popup, badge, chat widget, or consent prompt appears anywhere on the page.
- Respect reduced-motion preferences: the single built transition becomes an instant state change under reduced motion.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #ffffff: the homepage ground, the light areas of project imagery, and the footer text.
- Near-black #0a0a0a: the body text, the giant wordmark, and the darkest image grounds.
- Dark grey #1a1a1a: the full-width footer ground, a step softer than the wordmark black.
- Lime green #dcff60: the highlight on the footer contact links, and the single loud accent in the whole design.
- Leaf green #4dc247: a secondary green tone available to placeholder faces that need a fresh, outdoor feel.
- Light grey #dfdfdf: hairlines, quiet placeholder edges, and pale image areas.
- Pale grey #efefef: the faintest panel tint, used where a placeholder face should sit just off the white ground.

Colour beyond these values — the full-colour photography inside the fourteen project cards, with its reds, teals, golds, plums, corals, olives, and blues — is described in words only; no further hex value is introduced for it. The overall impression is a white poster wall, one enormous black word, scattered colour, and then a dark footer lit by a single lime accent.

Typography by character only, never by name. The giant wordmark uses an extremely bold, condensed sans-serif, set so large that the five letters fill the width of the screen and act as a background layer rather than a headline; the same character returns in the footer as "BRISK®" at poster scale. Everything else — navigation, the introduction line, service names, project names and taglines, footer text, and the client row — uses a plain sans-serif. Small text stays small and unadorned; section headings such as "What do we do?" and "The latest" are plain and direct rather than display-sized. A serif character appears only in quiet legal-style footer text if such a line is needed, and no monospace appears in the visible design. Panels and cards are plain rectangles; nothing is rounded, pill-shaped, or softened.

## Top navigation and introduction

At the very top of the homepage sits a small navigation row in plain sans-serif: "Work", "Manifesto", "Contact", and "Let's work together". The items are separated by generous space and carry no icons, no underline in their resting state, and no visible change on hover in the build. Their destinations were not verified, so all four render as static, inert text; they open nothing, expand nothing, and navigate nowhere.

Beneath or beside the navigation, in the same plain voice, stands the introduction line, in full: "BRISK is an independent creative agency born in Northhaven." It is one sentence, set at a modest size, and it is the only paragraph of agency description on the homepage. There is no strapline, no statistics row, no client-count claim, and no call-to-action button in this opening area.

## The giant wordmark and scattered project images

The hero is the word "BRISK" itself. The five letters are set in the extremely bold condensed character, black on white, scaled to fill the screen width so the word reads as a background layer for everything placed over it. Project images float over the letters at different sizes and slight angles, like prints pinned across a poster. The exact per-image sizes, rotation angles, and positions were not pinned down, so the following is a build decision: place four project placeholder panels over the wordmark — the first four projects from "The latest" list below — at varied sizes, each tilted by a small static rotation between minus three and plus three degrees, overlapping the letters and occasionally each other, leaving enough of each letter visible that the word still reads instantly. Each panel carries its placeholder label and, beneath or beside it, the project name and tagline in small plain type.

The wordmark is shown fully expanded in its final state on arrival. In the original the page begins blank, a small centred phrase appears, and the letters then expand to fill the screen over several seconds, and while scrolling the letters drift more slowly than the images sliding over them; no measured timing exists for either behaviour, so neither is built. The hero is a still poster: word, scattered images, nothing moving.

## What do we do?

Below the hero collage stands the heading "What do we do?" followed by a stacked list of four services, one per line, in this exact order:

1. Strategy
2. Creativity
3. Production
4. Media

The list is bare: no descriptions, no icons, no numbers, no expandable rows, and no links. Each service name stands alone in plain type with comfortable space between lines, so the section reads as a short manifesto of capabilities rather than a menu of offerings.

## The latest — fourteen project cards

Next comes the heading "The latest" and a collage of fourteen project cards. Each card is a labelled placeholder box in a described full-colour tone with the project name and its one-line tagline in small plain type. Cards vary in size and sit at slight static angles in the same hand-pinned spirit as the hero; the exact sizes, angles, and positions were not pinned down, so arrange them as a loose single-column collage with varied widths and small rotations between minus three and plus three degrees, never as a uniform grid. The fourteen projects, in order, with their taglines, are:

1. Crumb & Co — "Chicken, pickles and mayo. Nothing more, nothing less." Placeholder: a fried chicken sandwich in warm reds and golds.
2. Glowline — "Skin with a story." Placeholder: a skincare portrait in soft neutral tones.
3. Orbita Motors — "Make everyone look." Placeholder: a car under bright studio light.
4. Little Table — "The house of low prices." Placeholder: a restaurant table scene in deep reds.
5. Northfuel — "A new starting point." Placeholder: a bright forecourt scene at dawn.
6. Fieldbrew — "You never leave the field." Placeholder: a green field under a wide sky.
7. Brightcare — "What money cannot buy." Placeholder: a calm clinic interior in pale tones.
8. Stride — "Where it all begins." Placeholder: a sneaker in motion against a bold ground.
9. Outfield — "From outside in." Placeholder: outdoor clothing against a mountain backdrop.
10. Silver Screen — "Which film will you watch today?" Placeholder: a cinema auditorium in dark reds.
11. Royal City — "Follow your heart." Placeholder: a stadium crowd in white and gold.
12. Softstep — "Babies being babies." Placeholder: a baby product scene in soft pastels.
13. Hazelnut House — "In search of the lost loaf." Placeholder: a chocolate spread jar beside sliced bread.
14. Harbor & Sons — "Coastal calm." Placeholder: a harbour at dusk in blues and greys.

The Glowline card's media did not play when observed, so it is built exactly like the others: a labelled placeholder panel with its name and tagline, and no error message, no play button, and no video controls. The Crumb & Co card is the one working link in the collage: choosing it opens the project view described below. The other thirteen cards are inert; choosing them opens nothing, and hovering any card produces no enlargement, lift, or reveal in the build, because no such behaviour could be verified with a measured timing.

## Project view — Crumb & Co

The project view replaces the homepage when the Crumb & Co card is chosen; build it as a second view of the same page, shown and hidden in place rather than as a separate document. It keeps the white ground and plain sans-serif, and presents the campaign in this order:

- The headline: "Chicken, pickles and mayo. Nothing more, nothing less."
- The client name: "Crumb & Co"
- The discipline line: "360 campaigns — Social media"
- The campaign title in capitals: "CRUMB & CO / NOTHING MORE, NOTHING LESS"
- The heading: "WHAT DID WE DO?"
- The opening sentence, truncated exactly as written here and not completed: "The chicken at Crumb & Co needs no dressing up…"

Nothing further is added: the full body text beyond these lines was not recorded, so no paragraphs, results, credits, gallery, or next-project link are invented. A plain "Back to home" link returns to the homepage; it is a build device, set in the same small plain type, and it is the only navigation on this view. No image or video is required here; if a visual is placed, it is a single labelled placeholder box in warm reds and golds, settled and still.

## Footer

The homepage ends with a full-width dark footer: dark grey ground, white plain type, and lime-green highlights on the contact links. Reading down, it contains:

- The prompt "Got a project in mind?" followed by the highlighted contact line "Let's talk".
- The email address "hello@briskworks.example", highlighted in lime green, rendered as inert text.
- The two city names "Northhaven" and "Southport".
- The giant word "BRISK®" in the extremely bold condensed character, white on the dark ground, scaled to fill the footer width in the same poster spirit as the hero.
- A row of client names in small plain type: "STRIDE", "NORTHFUEL", "Crumb & Co", "Royal City", "Fieldbrew", "Softstep", "Silver Screen", "Hazelnut House", "ORBITA", "GLOWLINE", "OUTFIELD", "Little Table", and "Harbor & Sons".

The client row is text only — no logo artwork is loaded — and every name in it is inert. The contact lines are likewise inert text in the build; their destinations were not verified. There is no newsletter field, no social icon row, no address block beyond the two city names, and no copyright line beyond what a quiet legal-style line in serif character might carry if one is needed; when in doubt, leave it out.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering at each scroll step and a click pass over non-anchor buttons. On desktop, 5 animations were recorded as started and 2 as cancelled; on mobile, 0 were recorded as started and 0 as cancelled. Every recorded animation was a CSS transition of background colour on a button element; no CSS keyframe animation and no script-driven animation was running at any snapshot on either viewport, and sampling of computed opacity and transform showed no changes at all. The page measured about 4173 px tall on desktop and about 3760 px tall on mobile, confirming a long scrolling collage on both sizes. No intro gate was found on either viewport. Three of the five desktop recordings fired at load on small buttons belonging to controls that are not part of this build, so they are recorded below for honesty and built nowhere. The remaining two fired later in the capture on a large button, consistent with the footer's large contact control, and that single transition is the only motion built. Notably, hovering the navigation and project links recorded no underline, transform, or opacity transition on either viewport, and neither the expanding-letter intro nor the scroll parallax produced any timed animation in the capture; both remain unmeasured.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Large contact button background | Hover or focus, presumed; the exact trigger was not isolated in the capture pass | The large footer contact control | Its background colour eases between the dark footer tone and the lime highlight, with no movement and no text change; recorded twice on desktop | 300 ms | 0 ms | ease-out | Background colour only; one iteration; fill backwards | Measured in rendered capture on desktop; not recorded on mobile; this is the only motion built |
| Small button background at load | Load | Three small buttons belonging to controls outside this build | Background colour eased once as the page settled; recorded three times on desktop at load | 300 ms | 0 ms | ease-out | Background colour only; one iteration; fill backwards | Measured in rendered capture, but the controls are not part of the build — built nowhere |
| Expanding-letter intro | Load | The small centred opening phrase and the giant wordmark | In the original the page starts blank, a small centred phrase appears, and the giant letters expand to fill the screen over several seconds; no timed animation for it was recorded and no measured stylesheet rule exists for it | not recorded | not recorded | not recorded | not recorded | Not recorded — build the wordmark fully expanded and settled on arrival |
| Scroll parallax | Scroll | The giant letters and the project images over them | In the original the letters move more slowly than the images sliding over them; no timed animation for it was recorded and no measured stylesheet rule exists for it | not recorded | not recorded | not recorded | not recorded | Not recorded — build the wordmark and cards in their final arrangement |
| Navigation and link hover | Hover | The navigation items and project links | Hovering recorded no visible change and no transition on either viewport, despite measured stylesheet rules for link underlines of 50 ms and 200 ms with cubic-bezier(0.23, 1, 0.32, 1) and a check-mark transform of 200 ms with cubic-bezier(0.25, 0.46, 0.45, 0.94) | not recorded | not recorded | not recorded | not recorded | Stylesheet values only, contradicted by rendered capture — build navigation and links static with no hover change |
| Cursor-follow target | Pointer movement, presumed | A cursor-follow element | A measured stylesheet rule gives a transform transition of 500 ms with cubic-bezier(0.165, 0.84, 0.44, 1), but no cursor-following behaviour was observed and nothing matching it was recorded | 500 ms | not recorded | cubic-bezier(0.165, 0.84, 0.44, 1) | Transform only | Measured stylesheet value only; not observed — build no cursor follower |
| Person card hover | Hover | A person card's image holder and name | Measured stylesheet rules give a filter transition of 200 ms ease-out on the holder and an opacity transition of 200 ms ease-out on the name, but no person card appears in the observed sections and nothing matching was recorded | 200 ms | not recorded | ease-out | Filter and opacity only | Measured stylesheet values only; not assigned to any element — build no person cards |
| Framed link and carousel span | Hover | A framed link's inner span | Measured stylesheet rules give a transform transition of 100 ms in a link context and 600 ms in a carousel context, but neither element occurs on the observed pages and nothing matching was recorded | 100 ms / 600 ms | not recorded | ease-out in character | Transform only | Measured stylesheet values only; not assigned to any element — build no framed links and no carousel |
| Marquee | — | No element | A measured stylesheet rule describes an 8000 ms looping marquee, but no marquee element exists on the observed pages and none was recorded | 8000 ms | not recorded | not recorded | Looping; iterations infinite | Measured stylesheet value only; not assigned to any element — build no marquee |
| Project card hover | Hover | The fourteen project cards | No enlargement, lift, reveal, or selection behaviour was recorded for the cards | not recorded | not recorded | not recorded | not recorded | Not recorded — build the cards static, with only the first card acting as a link |
| Page transition between views | Choosing the first card or "Back to home" | The homepage and the project view | No transition between the two views was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — switch views plainly with no invented timing |

No other motion exists in the build. There is no scroll reveal, no counter, no carousel, no auto-playing media, and no smooth-scroll behaviour to reproduce; the page's whole kinetic character is one quiet 300 ms background easing on the large footer contact control, against an otherwise completely still poster wall.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. On both sizes it was a long scrolling page — about 4173 px tall on desktop and about 3760 px on mobile — and the same navigation items were present and hoverable; on mobile the wordmark itself also appeared among the hoverable elements at the top of the screen. The large-button background transition was recorded on desktop only, and no breakpoint values were recorded, so the exact small-screen arrangement of the scattered collage was not pinned down. Treat the following as build decisions rather than observed facts. On narrow screens, keep the single-column collage: scale the giant wordmark to the screen width so all five letters still read, let the scattered placeholder panels shrink and overlap more tightly rather than wrapping into a grid, keep the small rotations, and stack the navigation, introduction, service list, and fourteen cards in the same order with comfortable margins. In the footer, keep the dark ground, the lime highlights, the two city names, and the giant "BRISK®" scaled to fit, and let the client row wrap onto several centred lines. The project view keeps its single column at every width. Nothing scrolls horizontally at any width, and under reduced-motion preferences the one built transition becomes an instant change.

## What does not exist

- No loading sequence, blank opening, centred opening phrase, or expanding-letter intro; the settled wordmark shows directly.
- No scroll parallax; the letters and cards sit in their final arrangement.
- No hover change on navigation, links, or project cards, and no cursor follower.
- No video, audio, play button, or media controls of any kind, including on the Glowline card.
- No real photography, logo artwork, or brand assets; every image is a labelled placeholder box and the client row is plain text.
- No form, login, signup, checkout, search, or newsletter field.
- No carousel, marquee, counter, scroll reveal, or page transition.
- No banner, popup, badge, chat widget, or consent prompt.
- No statistics, awards, team section, testimonials, or service descriptions beyond the four service names.
- No body copy on the project view beyond the recorded lines, and the truncated opening sentence is never completed.
- No rounded or pill-shaped elements, and no monospace type, anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic plain sans-serif stack for all small text and an extremely bold condensed sans-serif character for the two giant wordmarks, with the seven measured colours only. Lay the homepage out as a single scrolling column: the small inert navigation — "Work", "Manifesto", "Contact", "Let's work together" — the introduction line "BRISK is an independent creative agency born in Northhaven.", the giant black "BRISK" filling the screen width with the first four project placeholder panels scattered over it at varied sizes and small static rotations, the "What do we do?" heading with its four stacked services, the "The latest" heading with all fourteen project cards in order, each a labelled placeholder box with its name and tagline, and finally the dark footer with "Got a project in mind?", "Let's talk", "hello@briskworks.example", "Northhaven" and "Southport", the giant white "BRISK®", and the client name row. Build the Crumb & Co project view as a second view switched in place, carrying only its headline, client name, discipline line, capitalised campaign title, "WHAT DID WE DO?" heading, truncated opening sentence, and a "Back to home" link. Implement the single measured motion exactly: the large footer contact control eases its background colour over 300 ms with ease-out, no delay, one iteration, fill backwards, on hover or focus, becoming instant under reduced-motion preferences. Build nothing else that moves.

## Verify

- The homepage opens settled: small navigation, the one-sentence introduction, and the giant black "BRISK" filling the screen width with four labelled placeholder panels scattered over it at slight angles, with no intro sequence and no parallax on scroll.
- "What do we do?" lists Strategy, Creativity, Production, and Media, stacked, with nothing else in the section.
- "The latest" shows all fourteen project cards in the specified order, each a labelled placeholder box with its exact name and tagline, arranged as a loose collage rather than a uniform grid.
- Choosing the Crumb & Co card switches in place to the project view with its headline, client name, discipline line, capitalised title, "WHAT DID WE DO?" heading, and truncated sentence exactly as written; "Back to home" returns, and every other card, navigation item, footer contact line, and client name is inert.
- The footer is a full-width dark block with lime-green contact highlights, the example email address, the two city names, the giant white "BRISK®", and the client row as plain text.
- Hovering or focusing the large footer contact control eases its background colour over 300 ms with ease-out, and nothing else on the page moves, dims, underlines, or changes on hover.
- Only the seven measured hex values appear in the build, type follows the described characters, and no real artwork is loaded.
- No loading sequence, parallax, video, carousel, marquee, cursor follower, banner, popup, form, or external request appears anywhere.
- At 390 px wide the collage remains a single column with the wordmark scaled to fit, the client row wrapping, nothing scrolling horizontally, and under reduced motion the one transition changes state instantly.
