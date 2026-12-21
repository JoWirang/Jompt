---
title: Plainspoken Folks — Event Studio in Saturated Colour
sourceUrl: https://www.weareordinaryfolks.com
siteType: Agency & Studio
author: tole
tags: event-studio, colour-blocks, logo-marquee, oversized-type, fixed-footer-reveal
---

# Plainspoken Folks — Event Studio in Saturated Colour

## Role

You are a front-end developer building a one-page site for Plainspoken Folks, a fictional event studio in a fictional northern city. The page is a stack of full-bleed saturated colour blocks with no site header and no menu: a vivid pink hero carrying the studio logo, an oversized three-line headline, one supporting line and one pill button; a slim client-logo band whose marks scroll sideways forever; a bright orange statement block; an orange services block with a four-item capability list; a strong yellow section of four tall service cards that are really email links; a pink editorial statement set partly in a light serif; and a black footer that sits fixed behind the scrolling page and is revealed at the end, carrying an invitation, an email pill button, the address itself and a full-width wordmark. Add nothing beyond this specification: no navigation bar, no portfolio grid, no case studies, no pricing, no team section, no testimonials, no newsletter and no contact form.

## Goal

One self-contained page that shouts politely. The whole persuasion is scale and colour: three lines of extra-bold display type filling the first screen, then orange, yellow and pink grounds each carrying one large statement, with black text throughout until the black footer flips to white. Motion is exact where rendered capture measured it: the hero supporting line and button rise and fade in over 420 ms after delays of 140 ms and 230 ms; the client-logo track scrolls sideways on a 44000 ms linear infinite loop and pauses while hovered; pill buttons wipe a fill across over 420 ms while their text colour eases over 150 ms after a 140 ms delay; and the four service cards darken slightly over 200 ms on hover. Nothing else moves on a timer. Logos, card visuals and the footer wordmark are labelled placeholder panels or plain text, never embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional studio, clients, year, address and copy written in this prompt. Every name is invented; the five client names below are fictional companies.
- Keep the palette to the six measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills. Tints and hover darkening are mixed from the measured colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, the hero entrance and the logo marquee switch off entirely and every element rests settled and readable; hover colour changes may remain but must not be required to read anything.
- All links are email links to addresses ending in .example, or in-page anchors. The studio address is hello@plainspoken-folks.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: square visual for brand activations".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- The service cards send nothing themselves; they are ordinary mail links with prefilled fictional subjects. No form exists anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Vivid pink #fe99d9: the hero ground and the editorial statement ground.
- Bright orange #ff6502: the statement block and the services capability block.
- Strong yellow #fbcb04: the four service cards' section ground.
- Green #1f9540: the accent fill of the footer email pill button.
- Black #000: all text on the coloured grounds, card outlines, the client-band borders and the footer ground.
- White #fff: footer text, the footer wordmark and the resting fill of pill buttons on coloured grounds.

Hover darkening on the yellow cards is black at about five percent opacity laid over the yellow, never a seventh colour. Hairline borders are solid black at full strength; this design does not do translucent grey dividers. There are no drop shadows except the cards' inset one-pixel black outline, which reads as a drawn border.

Typography by character only, never by name. Display lettering is extra-bold and condensed-feeling, set uppercase with an extremely tight line height of about 0.66, so the three hero lines nearly touch. Hero type is fluid, clamped between about 70 px and about 320 px depending on viewport width, and the statement blocks use the same display voice at a step down. Labels, the capability list and card titles use a bold clean sans-serif at ordinary reading sizes. The pink editorial section breaks the pattern with a light, elegant serif for its large statement, giving that one block a magazine voice against the poster voice elsewhere. Body and supporting lines are a regular-weight neutral sans-serif, centred in the hero and footer, left-aligned inside the service cards. Corners are square everywhere except the pill buttons, which are fully rounded. Sections butt directly against each other with no page margin and no gaps; colour changes are the only dividers.

## Hero

The first screen is solid vivid pink, filling the viewport height. There is no header, no menu and no navigation anywhere on the page; instead the studio logo sits inside the hero near the top, centred, as a placeholder panel labelled "Placeholder: Plainspoken Folks logo" in black on the pink. Beneath it, the headline occupies most of the screen in three stacked uppercase display lines, centred, black on pink, along the lines of "GATHERINGS", "PEOPLE" and "REMEMBER", each line as large as the fluid clamp allows. The lines are plain text, present and readable from the first paint; no entrance animation is recorded for the headline itself or for the logo, so neither may fade, slide or scale in.

Under the headline sits one centred supporting line in regular sans-serif, balanced across at most two lines, paraphrasing the offer in fictional terms: strategy, creative and production for technology gatherings, executive occasions and brand moments, delivered end to end. Below it, one pill button labelled along the lines of "Begin a project", white fill, black text, fully rounded, generous padding, linking to hello@plainspoken-folks.example. These two elements carry the page's only entrance: on load, the supporting line rises about 8 px while fading in over 420 ms after a 140 ms delay, and the button wrapper does the same over 420 ms after a 230 ms delay, both on the soft ease-out curve in the motion table and both resting fully opaque afterwards. With scripting disabled or reduced motion requested, both are simply present. Nothing else stands in the hero: no scroll indicator, no social row, no date, no photograph.

## Client-logo band

Directly under the hero, a slim bordered strip about 76 px tall on desktop, growing slightly on wider screens, holds the client marks. Five fictional client names appear as simple black wordmark-style text marks — for example "Northwind Search", "Streamly", "PixelForge", "Harbor Media" and "Northern Broadcast" — each repeated three times along a single track so the row can loop seamlessly. The track scrolls sideways continuously on a 44000 ms linear infinite loop, travelling by exactly one repeated group plus its gap before jumping back invisibly; hovering the band pauses the scroll, and leaving resumes it. The marks are decorative text placeholders, not links, and carry no hover effect of their own. On wide screens a small note at one end of the band records the fictional founding year, along the lines of "Est. 2019"; on narrow screens that note is omitted rather than squeezed. Under reduced motion the track rests still, showing one full set of the five marks. The band's ground stays light and neutral against the pink above and orange below, separated by black hairlines top and bottom.

## Orange statement

The next block is solid bright orange, generously padded, centring one very large display statement in black, paraphrased in fictional terms: the studio believes the best rooms are built on purpose, and that a gathering people remember is engineered long before the doors open. Keep it to two or three short lines at display size; it is a poster, not a paragraph. A screen-reader-only heading may precede it for document structure, but nothing else is visible in the block: no button, no image, no supporting paragraph, no statistics. The statement rests statically; no scroll reveal timing was recorded for it, so it must never wait hidden for a scroll trigger.

## Orange services

The orange continues into a services block, again with a screen-reader-only heading along the lines of "What we do" and a visible four-item capability list in bold sans-serif, black on orange. The four fictional capabilities run along these lines: technology events and industry gatherings; executive occasions and client hospitality; brand activations and live experiences; and strategy, partnerships and seamless delivery. Present them as a clean stacked list with hairline black separators or as four even columns on wide screens collapsing to a stack on narrow ones; either way the words themselves are the content, with no icons, numbers or descriptions attached. Nothing here is a link and nothing animates; the list is readable in full from the moment it scrolls into view, with no staggered reveal.

## Yellow service cards

A strong yellow section follows, headed by a large display heading along the lines of "Plan your gathering", black on yellow. Beneath it, four tall cards stand in a row on wide screens and stack on narrow ones. Each card is about 374 px tall on desktop, outlined with an inset one-pixel black border, padded evenly, and laid out as a column with its parts pushed to opposite ends: a square visual placeholder near the top, labelled for its service — for example "Placeholder: square visual for technology gatherings" — and a bold label near the bottom naming that service, matching the four capabilities above in the same order. The whole card is one email link to hello@plainspoken-folks.example with a fictional prefilled subject naming the service, so the card is a single large tap target with a visible focus outline.

On hover or keyboard focus, a card's ground darkens slightly — black at about five percent opacity over the yellow — easing over 200 ms on the standard curve in the motion table; leaving returns it over the same timing. The visual, label and outline do not move, scale or lift. No price, duration, arrow icon or descriptive sentence appears on any card; the label and the visual are the whole card. Rendered capture confirmed this hover transition on the cards at exactly 200 ms, and no entrance or scroll reveal was recorded for them, so they rest settled.

## Pink editorial statement

The colour story returns to vivid pink for one editorial block. A large statement in the light serif voice, black on pink, paraphrases the studio's philosophy in fictional terms: ordinary rooms, carefully lit and honestly hosted, are where people actually meet each other. Beneath it, one short supporting line in regular sans-serif adds a quieter sentence about working with a small senior team from first sketch to final load-out. This is the calmest block on the page — no button, no list, no image — and its serif type is the deliberate contrast with the condensed display lettering everywhere else. It rests statically with no recorded reveal.

## Black footer and its fixed reveal

The footer is solid black with white text, and its behaviour needs care. In the served layout the footer is fixed to the bottom of the viewport, sitting behind the scrolling page, while every section above it is opaque and stacked over it. The scrolling content carries a bottom spacer exactly the footer's height, so as the visitor reaches the end of the pink editorial block, the content slides up and uncovers the footer beneath, like a curtain lifting; the footer itself never scrolls. Implement it exactly that way: footer fixed at the bottom with a lower stacking order, main content opaque with a higher stacking order and a bottom margin equal to the measured footer height, recalculated if the footer height changes at narrow widths. The footer must never cover readable content mid-page, its links must become clickable only once uncovered, and keyboard focus must still reach them in document order. If that layering cannot be guaranteed in some environment, fall back to an ordinary static footer after the editorial block rather than a fixed one that traps content.

Inside the footer, centred, sits an invitation heading in display type along the lines of "Start something", one short supporting line inviting a conversation about the next gathering, and a green pill button labelled along the lines of "Write to us", linking to hello@plainspoken-folks.example. Beneath the button, the address itself appears as plain white text, hello@plainspoken-folks.example, so it can be copied without clicking. The footer's base is a full-width wordmark: the fictional studio name set enormous across the entire width, white on black, as a placeholder panel labelled "Placeholder: full-width Plainspoken Folks wordmark" or as oversized text cropped by the edges. No social icons, legal menu, copyright wall or back-to-top control appears; the invitation, button, address and wordmark are the whole footer.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. The desktop rendered capture at 1440 by 900 recorded 31 animation events and the mobile capture at 390 by 844 recorded 5; the page measured about 4173 px tall on desktop and about 5199 px tall on mobile. The headline findings: the hero supporting line and button rise and fade in over 420 ms with 140 ms and 230 ms delays on both viewports; the client-logo marquee runs a 44000 ms linear infinite loop on both viewports; pill buttons wipe their fill over 420 ms while text colour eases over 150 ms after a 140 ms delay; and service cards darken over 200 ms on hover. No scroll-reveal timing was recorded anywhere, so every section below the hero rests settled. Anything marked not recorded must stay in its final state; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load | Hero supporting line | Rises about 8 px while fading in, once, resting opaque | 420 ms after a 140 ms delay | cubic-bezier(0, 0, 0.2, 1) |
| Page load | Hero pill-button wrapper | Rises about 8 px while fading in, once, resting opaque | 420 ms after a 230 ms delay | cubic-bezier(0, 0, 0.2, 1) |
| Page load, continuous | Client-logo marquee track | Scrolls sideways by one repeated group plus its gap, looping seamlessly; pauses while the band is hovered | 44000 ms, infinite | linear |
| Hover or focus | Pill buttons, hero and footer | Fill wipes across the pill while text colour changes | 420 ms fill; 150 ms colour after a 140 ms delay | cubic-bezier(0.65, 0, 0.35, 1) fill; ease colour |
| Hover or focus | Four yellow service cards | Ground darkens slightly, black at about five percent over yellow | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scrolling | Statement, services, cards, editorial block | No reveal recorded; content rests settled and readable | not recorded | not recorded |
| Page load | Hero logo and three headline lines | No entrance recorded; present from first paint | not recorded | not recorded |
| Scrolling to the end | Fixed black footer | Uncovered as opaque content slides up past it; the footer itself does not move or animate | not recorded | not recorded |

Inspection-only measured values, recorded in the stylesheet but not separately observed as motion in rendered capture, and therefore not to be built as timed behaviour: an active-state pill fill duration of 180 ms, and reduced-motion switches that turn the hero entrance, marquee and pill fill off. These are documented for honesty; the visible page must not depend on them beyond the reduced-motion behaviour already required in the Rules.

## Responsive

The layout is a single stack of full-bleed colour sections at every width; only the internal arrangements change. Measured breakpoints sit near 600 px, 810 px and 1200 px, with additional hover-capable and reduced-motion rules. Hero type is fluid between about 70 px and about 320 px, so the three lines shrink gracefully rather than wrapping; the client band holds about 76 px tall and grows slightly on wider screens, dropping its founding-year note on narrow ones while the marquee keeps looping. The four yellow cards stand in a row on wide screens and stack full-width on narrow ones, keeping their tall outlined shape, square visual and bottom label; the capability list likewise collapses from columns to a stack. Rendered capture at 390 by 844 measured the page at about 5199 px tall against about 4173 px at 1440 by 900, and recorded the same hero entrance and marquee timings on mobile, so both behaviours carry to phone width unchanged; hover darkenings simply have no hover to answer on touch, and the cards remain plain mail links. The fixed footer reveal must be re-measured at phone width: the footer is taller there because its invitation, button, address and wordmark stack, so the content's bottom spacer must equal that taller height, or the footer will either peek out early or never fully uncover. Intermediate widths between the two captured viewports were not separately rendered; follow the breakpoint rules above without inventing new layouts, and verify the footer spacer at each breakpoint.

## What does not exist

- No cookie or consent banner of any kind, and no privacy popup.
- No header, menu, navigation bar or hamburger control anywhere on the page.
- No portfolio, case studies, project grid, photography gallery or client stories; the client band is names only.
- No pricing, packages, booking calendar, availability checker or contact form; every call to action is an email link.
- No team section, testimonials, statistics, awards row or press logos beyond the five fictional client marks.
- No scroll-reveal choreography, parallax, count-ups or looping animation beyond the single logo marquee.
- No second page in the build; the whole site is this one scrolling stack.
- No real names, companies, places or addresses anywhere; every identity is fictional and every address ends in .example.

## Build

Build one self-contained page with no external resources: no webfonts, no images, no audio, no video, no iframes and no network calls. The logo, four card visuals and footer wordmark are labelled placeholder panels in the measured colours, and the client marks are plain text repeated three times along the marquee track. Sections stack full-bleed with no page margin: pink hero, client band, orange statement, orange services, yellow cards, pink editorial, then the fixed black footer behind an opaque content column whose bottom spacer equals the footer height at every breakpoint. The hero entrance, marquee, pill wipe and card darkening use exactly the measured timings in the motion table; reduced motion switches the entrance and marquee off and rests everything settled. All links are mail links to hello@plainspoken-folks.example, the cards carrying fictional prefilled subjects. Keep every heading, label and statement readable with scripting disabled; motion is an enhancement over a complete static page, never a gate in front of the content.

## Verify

Check the finished page against this specification point by point. Confirm there is no header or menu, the logo sits inside the pink hero, and the three headline lines, supporting line and pill button fill the first screen. Confirm the client band loops five fictional marks repeated three times and pauses on hover, the orange statement and four-item capability list follow, the four yellow cards stand about 374 px tall with square visuals above bottom labels and act as mail links, and the pink editorial block speaks in the light serif. Confirm the palette uses only the six measured hex values, with hover darkening mixed at partial opacity. Confirm the motion table timings exactly: hero entrance 420 ms after 140 ms and 230 ms delays; marquee 44000 ms linear infinite; pill fill 420 ms with colour 150 ms after 140 ms; card darkening 200 ms; and everything marked not recorded resting settled. Confirm the fixed footer stays hidden behind opaque content until the final scroll, uncovers fully at desktop and phone widths with a correctly sized spacer, and its green pill, address and full-width wordmark are reachable and clickable once revealed. Confirm reduced motion stills the marquee and entrance. Finally, confirm no consent banner, no form and no real identity appears anywhere on the page.
