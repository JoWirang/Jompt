---
title: Driftplay Motion Studio
sourceUrl: https://www.rovebeyond.com/
siteType: Agency & Studio
author: tole
tags: motion studio, animation, portfolio, playful typography, video
---
# Driftplay Motion Studio

## Role
You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional design-and-motion studio. Treat this document as the complete specification: layout, fictional copy, colour, type character, interaction, and measured motion timing are all defined here. Build a polished, production-feeling page, not a wireframe.

## Goal
Recreate the experience of a close-knit creative studio homepage that sells curiosity through play: an oversized typographic hero that swaps between two words, a showreel moment, a featured-work wall of moving-image tiles, a short manifesto, four capability blocks, a partner logo wall with two testimonials, a people-and-culture statement, and a loud closing call to action above a compact footer. The page should feel hand-made, joyful, and deliberately a little unruly, while staying legible and fast.

## Rules
- Use only the fictional brand, people, clients, projects, and copy in this document. Do not invent real companies, real testimonials, or real contact details.
- Every email address and external link must use a `.example` domain, for example `hello@driftplay.example` and `https://social.driftplay.example/profile`.
- Media are labelled placeholder boxes: a coloured panel with a centred label such as `[Placeholder: showreel still, wide crop]` and a subtle play glyph where a video would sit. Do not hotlink stock imagery and do not leave empty grey voids.
- No cookie banner, consent bar, newsletter pop-up, chat widget, or age gate is part of this design. Do not add one.
- Motion timings in the motion table are measured values; use them as given. Anything marked not recorded must stay restrained and must not be given an invented millisecond value in code comments or visible copy.
- Respect `prefers-reduced-motion`: disable word swaps, marquee drift, hover scaling, and entrance travel, leaving opacity-only or instant state changes.
- Keep text selectable, links keyboard-focusable with a visible focus ring, and the menu fully operable by keyboard. Decorative lettering must not be the only carrier of meaning; provide an accessible heading with the same message.

# Replica Specification

## §1 Palette and type
Use exactly this measured palette and no other hex colours anywhere in the build:

- Warm cream paper: `#FDFAE9` — the dominant page ground, light sections, and text on dark panels.
- Near-black ink: `#000000` — body text, rules, outlines, and the darkest tiles.
- Deep ultraviolet: `#1F004B` — dark section grounds, the menu overlay, and footer depth.
- Electric violet: `#6A00FE` — primary accent, links on hover, active states, and selected tiles.
- Bubblegum pink: `#FFABFC` — secondary accent for stickers, highlights, and playful offsets.
- Lagoon teal: `#53E6D3` — tertiary accent for tags, small marks, and one or two tiles.
- Clean white: `#FFFFFF` — card faces and text on saturated panels.

The overall balance is cream first, ink second, violet as the loud voice, with pink and teal used like stickers rather than fields. Borders are usually ink or cream at one to two pixels. Corners are mixed on purpose: pill shapes for buttons and tags (fully rounded), generous rounding around sixteen to twenty pixels on media tiles and cards, and a few sharp-cornered editorial blocks for contrast.

Type is by character, in three voices. First, a heavy, slightly condensed display sans with tight letter-spacing for the giant hero words and section headlines; it should feel poster-like, set in uppercase, with line-height near or below one. Second, a friendly geometric-humanist sans for body copy, navigation, and buttons, regular to medium weight, comfortable at sixteen to eighteen pixels. Third, a small mono or pixel-flavoured accent face used sparingly for eyebrow labels, indices, and tiny captions at about eleven to thirteen pixels, uppercase, with wide tracking. One or two hero letters may switch to a decorative display character — a rounded, hand-drawn, or pixel treatment — to suggest that the headline is being remixed live. Body copy stays left-aligned; display lines may be centred or run edge to edge. Measured type sizes on the reference ranged from eleven-pixel labels through thirty-two-pixel subheads to display lines well above one hundred pixels on desktop; scale display type fluidly with viewport width so the hero word always nearly touches both edges.

## Header and menu
A slim fixed header sits over the cream ground. Left: the wordmark `DRIFTPLAY` in the display voice, compact. Right: a single pill button labelled `MENU`, which toggles to `CLOSE` when the overlay is open; the two labels are stacked in the button so the change can roll vertically. There is no visible row of desktop nav links — the menu button is the navigation.

Opening the menu covers the viewport with a deep ultraviolet panel. Inside, oversized links stack vertically: `Home`, `Work`, `Studio`, `Playground`, `Contact`, each in display type with a small mono index beside it. Below the links sit social links (`Instagram`, `LinkedIn`, `Vimeo`, `Behance` — all pointing to `.example` addresses) and a short line: `Stay in the loop. Fresh work, studio notes, and things worth sharing.` A simple email field with a `Join` button may sit in the overlay footer; submitting it shows an inline thank-you message and never navigates away. Menu links close the overlay before scrolling to their section.

## Hero — the swapping word
The hero fills the first viewport on cream. Its centrepiece is a two-line statement in giant uppercase display type:

Line one, smaller and steady: `OUT THERE IS WHERE WE`
Line two, enormous: a single word that alternates between `WORK.` and `PLAY.` — and, in the fullest version of the sequence, a combined `WORKPLAY` state where the two words interlock before settling again.

Individual letters of the giant word occasionally flip into the decorative accent character or pick up a violet, pink, or teal fill, so the word feels alive without moving its baseline. Beneath the headline, one sentence in body type: `Pushing ideas past the expected through design, motion, and production.` Under that, a pill button labelled `PLAY REEL` with a small play triangle; pressing it opens a modal placeholder panel labelled `[Placeholder: studio showreel, 16:9]` with a close button, rather than navigating away. A small mono scroll cue sits at the bottom edge. The hero must read correctly even if the word swap never runs: the resting state shows `WORK.` and the accessible heading reads `Out there is where we work and play.`

## Featured work
A section eyebrow in mono reads `FEATURED WORK`, repeated or echoed as a faint oversized background word behind the grid. The grid holds six project tiles in an irregular editorial arrangement: mixed aspect ratios, one tile noticeably larger, slight vertical offsets between columns so the wall feels collaged rather than tabulated. Each tile is a labelled placeholder box in one of the palette colours with a project name and a client-ish fictional label, for example:

- `Paper Planes, Live` for `Northwind Snacks`
- `A Very Loud Garden` for `Petal and Post`
- `Moon Boots` for `Orbit Athletics`
- `Soup Season` for `Copper Kettle Co.`
- `Signal and Noise` for `Harbour Radio`
- `Tiny Parade` for `Marmalade Bank`

Tiles carry a small tag such as `2D Motion`, `Live Action`, or `Identity`. On hover, the tile media scales very slightly inside its rounded mask and a `View case` pill fades in at the corner; the whole tile is one link to a `.example` address. After the grid, a centred prompt: `Want more?` followed by a pill link, `See all work`.

## Manifesto
A dark ultraviolet band breaks the cream. Oversized cream display text reads `DRIFTING WITH PURPOSE`, with the words broken across lines and one word picked out in pink or teal. Two short paragraphs follow in cream body type: `We are a small team by design. Close-knit, collaborative, and deeply invested in the work we make.` and `Great work does not come from a single style or formula. It comes from curiosity — so we treat every project like its own creative ecosystem, bringing together the right people, perspectives, and approaches to push the work somewhere new.` A pill link in cream outline reads `EXPLORE THE PLAYGROUND`.

## Services and capabilities
Back on cream, an eyebrow `Services & Capabilities` introduces the line: `Exploring ideas past style, discipline, and format, from concept through production. We adapt, embrace new technology and creative territory, and deliver work that stands apart.`

Four capability blocks follow, each with a numbered mono index, a display heading, one sentence, a row of pill tags, and a `See more` link:

1. `Design & Animation` — `Story-led design systems and motion that bring ideas to life: visuals that feel intentional, flexible, and built to move.` Tags: `Art Direction`, `Illustration`, `2D Motion`, `3D Motion`, `Character`, `UI`, `Identity`.
2. `Strategy & Story` — `We find the idea underneath the brief, then build the story that makes it land.` Tags: `Concept Development`, `Scripting`, `Storyboarding`.
3. `Live Action` — `Crafted production that translates ideas into real-world moments. We direct, design, and execute shoots with precision and purpose.` Tags: `Directing`, `Production`.
4. `Post & Finishing` — `Where everything comes together. We refine, shape, and elevate every frame until it feels complete.` Tags: `Editing`, `Colour`, `Sound`, `VFX`.

Blocks are separated by ink hairlines. On desktop the heading sits left and the sentence-plus-tags right; tags are outlined pills that fill violet with cream text on hover. Each `See more` link points to a `.example` address and its accessible name includes the capability, for example `See more work in design and animation`.

## Partners and testimonials
An eyebrow reads `PARTNERS`, and a display line completes it: `WE DRIFT WITH`. Below, a wall of fictional partner names set as typographic logos in varied weights and cases — `Northwind`, `Petal and Post`, `Orbit Athletics`, `Copper Kettle`, `Harbour Radio`, `Marmalade Bank`, `Fernway Health`, `Bluecart`, `Studio Norr`, `Kite and Anchor`, `Plum District`, `Fernway`, `Atlas Roasters`, `Little Comet`. The wall is text only, ink on cream, arranged in loose rows with generous gaps; a few names may be violet or teal, most stay ink.

Two testimonial cards sit within or below the wall, white-faced with ink outlines and rounded corners. The first, longer card reads: `They just get it. From the first spark of an idea through final delivery, they nail the brief, explore concepts you did not know you needed, and find inventive ways to bring a brand to life. There is real trust built in — you hand them something and you know it is in good hands.` Attributed to `Maya Chen, Brand Lead, Northwind Snacks`. The second reads: `Always willing to lend a helping hand, and they ask the right questions to get us what we need. I recommend them without hesitation.` Attributed to `Jonas Berg, Producer, Harbour Radio`.

## People and culture
A cream section with a huge stacked headline: `JUST GOOD PEOPLE DOING GREAT WORK.` — each phrase on its own line, the last line possibly in violet. One paragraph follows: `Driftplay started as a simple idea. Today it is a core part of how we think: while the destination may shift, curiosity and collaboration stay constant. We bring together the right artists, tools, and ideas for every project, blending craft with emerging technology to push what is possible.` A pill link reads `GET TO KNOW US`. Small sticker-like placeholder chips labelled `[Placeholder: team portrait]` may scatter at the edges of this section, slightly rotated, never covering text.

## Closing call to action and footer
The closing band is electric violet or deep ultraviolet. A line of body type asks `Ready to drift with us?` and beneath it, enormous cream display text: `LET'S TALK`, acting as one large link to `hello@driftplay.example`. The giant text may repeat as a faint echo behind itself. Hovering shifts it to pink or adds an underline sweep; the exact hover treatment past a colour change is not recorded, so keep it simple.

The footer returns to cream or stays dark, in small type. Left: `Driftplay: creative studio for design, animation and live action`. Centre or right: the same five nav links as the menu, then the four social links, all `.example`. A newsletter line repeats: `Stay in the loop. Fresh work, studio notes, and things worth sharing.` with an email field and `Join` button. The legal line reads `© 2026 Driftplay Studio LLC. All rights reserved.` beside `Privacy Policy` and `Terms of Service` links to `.example` addresses. A tiny playful extra, such as a `404 GAME` link, may sit in the footer as an easter egg; it is optional and must not distract.

## §8A Motion Table
Timings below come from rendered capture of the reference homepage at desktop and mobile sizes, checked against its measured styles. Use them exactly; do not round them into generic values.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load and scroll into view | Headline words, cards, tiles, paragraphs | Entrance: fade with a small rise or settle, often with a slight overshoot before resting | 400ms | Spring-like ease-out curve; staggered delays of about 15ms to 160ms between siblings |
| Scroll into view | Larger blocks and grouped rows | Entrance with a longer settle | 500ms | Linear-reported timing with per-keyframe shaping; delays stepping by about 23ms (0ms, 23ms, 46ms, 69ms, 92ms, 115ms, 138ms and further) |
| Scroll into view, mobile | Section content | Entrance, as above but slower | 800ms to 900ms | Spring-like ease-out curve |
| Hero idle | Giant swapping word and its letters | Word and letter-state changes cross-fade and settle | 300ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hero idle | Scroll cue and hero chrome | Opacity and vertical drift in and out | 900ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Hover | Project tiles, links, tags | Quick state change: media scale, pill reveal, colour fill | 200ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Hover | Small controls and icon buttons | Size, background, and transform response | 250ms | ease / ease-out |
| Click | Menu button and overlay items | Menu label roll and overlay item entrances | 300ms | cubic-bezier(0.76, 0, 0.24, 1), delays of 0ms, 15ms, 30ms, 45ms, 60ms, 75ms across items |
| Click / state change | Panels and expanding blocks | Height and layout transitions | 420ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Scroll into view | Wide bands and background words | Slower reveal of large surfaces | 550ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Any | Micro-interactions on tiny controls | Near-instant transform response | 100ms | linear |
| Page load | One long ambient element | A single ten-second linear cycle was observed once; its exact visual role is not recorded, so treat any ambient loop as optional and keep it subtle | 10000ms | linear |
| Hover | Partner names | Exact hover treatment not recorded | not recorded | not recorded |
| Click | Showreel button opening the reel | Modal entrance treatment not recorded apart from the general panel timing above | not recorded | not recorded |
| Scroll | Parallax rates on background words and stickers | Not recorded; if used, keep movement minimal and disable under reduced motion | not recorded | not recorded |

Entrances should fire once when an element first enters the viewport, not replay on every scroll pass. Stagger siblings rather than delaying whole sections. Nothing on the page should bounce aggressively: the overshoot in the entrance curve is a gentle settle of a percent or two past the resting value.

## Responsive
The reference was captured at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, and its styles define breakpoints near 810, 960, 1200, and 1440 pixels; behaviour between those widths is inferred from the breakpoint structure rather than observed at every size, so treat intermediate widths as a sensible interpolation, not a verified layout.

On desktop the page is long and spacious: the featured-work grid uses offset columns, services split heading from description, and display type runs edge to edge. On mobile everything stacks into one column: the hero word still spans the full width at a smaller fluid size, tiles become full-width with uniform gaps, capability blocks stack heading above sentence above tags, the partner wall wraps into two or three loose columns, and the menu overlay links remain oversized but fit without horizontal scrolling. The header keeps the wordmark left and the menu pill right at every width. Tap targets stay at least forty-four pixels tall. No horizontal scrollbar may appear at any width; oversized background words are clipped by their sections.

## What does not exist
- No pricing table, rate card, or package comparison.
- No blog, news index, article pages, or search function.
- No client login, dashboard, booking flow, or e-commerce checkout.
- No contact form with multiple fields; contact is the giant email link plus the newsletter field.
- No cookie banner or consent interface of any kind.
- No autoplaying audio; the showreel placeholder is silent until a visitor chooses to open it.
- No real client logos, real project imagery, or real people; every name and visual in this build is fictional or a labelled placeholder.

## Build
Build one self-contained page with semantic landmarks: header, main with one section per block above, and footer. Use CSS custom properties for the seven palette colours and fluid type with clamp-style scaling for display lines. Implement entrances with an intersection observer adding a visible class, using the durations, easings, and stagger steps from the motion table. Implement the hero word swap with a timed state change that pauses when the tab is hidden, when the hero is off-screen, and under reduced motion. The menu overlay traps focus while open, closes on Escape, and returns focus to the menu button. Placeholder boxes are divs with role img and an aria-label matching their visible label. Keep the whole build dependency-light: no external fonts are required, since type is specified by character; a system sans stack with heavy weights for display, a humanist sans for body, and a mono for labels will satisfy the brief.

## Verify
- The hero reads correctly with motion disabled and with JavaScript disabled, showing the resting headline and the supporting sentence.
- The menu opens, closes, traps focus, and its label toggles between MENU and CLOSE.
- Every link and email uses a `.example` domain; no real brand, client, or person appears anywhere.
- Only the seven palette hex values appear in the stylesheet; pink and teal read as accents, not fields.
- Entrance timing matches the motion table, staggers step by the stated increments, and nothing replays on repeated scrolling.
- At 390 pixels wide there is no horizontal scrolling, tiles stack, and tap targets are comfortably tall; at 1440 pixels wide the work grid shows its offset collage arrangement.
- Reduced-motion mode removes word swaps, scaling, and travel while keeping all content and controls usable.
- Placeholder boxes are clearly labelled, the showreel opens as a dismissible panel, and no consent banner exists anywhere on the page.
