---
title: Elsewhere Design Co.
sourceUrl: https://theotherdesign.co
siteType: Agency & Studio
author: tole
tags: design-studio, royal-blue-hero, selected-work-grid, design-principles, testimonial-bands
---

# Elsewhere Design Co.

## Role

You are a front-end developer building a one-page site for Elsewhere Design Co., a fictional small senior-led design studio. The page is a single scrolling column: a minimal top bar, a saturated royal-blue hero with an oversized statement headline, a selected-work grid of fifteen colourful project tiles, a blue about block, six large design-principle rows, two bands of client testimonial cards, a white closing call to action, and a footer with studio locations over an oversized wordmark. There is no second page: the only outbound routes are an email link and a scheduling link, repeated in the top bar and the closing call to action. Add nothing beyond this specification — no services grid, no team page, no pricing, no blog, no contact form, and no case-study pages behind the project tiles.

## Goal

One self-contained page that reads like a confident studio calling card: vivid royal blue carrying the hero, about, and principles, white surfaces carrying the testimonials and closing invitation, and the work itself supplying the colour through fifteen multicoloured tiles. Every project image, clip, and portrait is a labelled placeholder panel described in words, because no real photography, video, or logos are embedded. Copy is short, plain, and personality-led. Motion is recorded honestly in the motion table: where a timing was measured in rendered capture it is used exactly, and where nothing was measured the element rests in its final readable state. Load nothing external and play no audio or video.

## Rules

- Use only the fictional studio name, client names, people, organisations, places, and copy written in this prompt. No real brand, client, person, or place name appears anywhere in the build.
- Keep the palette to the two measured hex values in the palette section; every other colour is named in words only. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show the hero, tiles, principle rows, and headings settled and sharp at once, stop every marquee list in place, and apply no reveal travel and no hover shift.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@elsewhere-design.example, and the scheduling control points to an .example address.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: brand identity boards for a health platform, teal and coral".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these two hex values:

- Royal blue #155dee: the hero ground, the about block, and the principles ground — the dominant colour of the page.
- Black #000: near-black text on the white testimonial and closing surfaces, and quiet secondary text.

Everything else is colour in words only: white text on the blue, translucent white principle cards and hairlines over the blue, a whitesmoke ground behind the testimonial bands, and the fifteen project tiles in flat named tones — tomato, gold, medium sea green, slate blue, dark orange, teal, crimson, orchid, steel blue, lime green, coral, medium purple, sea green, sky blue, and indian red — standing in for project imagery. Do not convert any of those named tones into hex values.

Typography by character only, never by name. A bold grotesque sans-serif carries the hero statement, the principle headings, and the footer wordmark, set large and tight. A small clean sans-serif carries labels, body text, tile captions, and testimonial copy. A mono-flavoured small sans may be used for tiny meta labels such as locations and the copyright line. Inline text runs from about 12 px labels through roughly 18 px body text and 24–48 px section headings up to hero type at the 64–76 px steps on wide screens, scaling down on narrow ones. Corners are lightly rounded — project tiles and panels around the 8 px and 12 px steps — and fully round on the pill links.

## Top bar

A slim top bar sits over the blue hero: the studio wordmark "Elsewhere Design Co." at the left, and two small pill links at the right, "Write to us" (the .example email address) and "Book a call" (the .example scheduling address). Nothing else stands in the bar — no navigation menu, no social icons, no search. The bar is part of the blue field, not a separate white strip.

## Hero

A full-width royal-blue hero holds an oversized left-aligned statement headline about being the design partner for companies that have outgrown the ordinary — write it in that spirit, for example "A design partner for teams leaving ordinary behind." Beneath or beside it, a narrow supporting paragraph says the studio deliberately stays small and senior-led, embedding directly with client teams instead of handing work over a wall. The hero type was observed revealing on load and again after reload; its timing is recorded in the motion table and must not be invented if marked not recorded. No hero image, video, badge, or scroll indicator is built.

## Selected work

Fifteen rounded project tiles in a wide multi-column arrangement, each a flat named-colour placeholder panel with a short label describing the imagery that belongs there and the fictional client name beneath or over the panel. Rendered capture shows the page's list elements translating steadily sideways in infinite linear marquees (see the motion table); give the tile list the longest recorded marquee duration so the work drifts slowly past, duplicated once for a seamless loop, pausing on hover or focus. Tiles were also observed scaling and shifting subtly under the pointer; that hover timing was not measured and is marked not recorded in the motion table, so keep tiles at rest under the pointer apart from the marquee pause. No tile opens a case-study page, and no clip plays — the reference tiles include muted looping clips that never autoplay, so every tile here is a still labelled panel. The fifteen fictional clients, in order, with their tile tones:

1. Northbeam Health — tomato — placeholder: product screens for a care platform.
2. Perchline — gold — placeholder: leasing dashboard and brand boards.
3. Trailmark — medium sea green — placeholder: growth-marketing site on a phone.
4. Cerulean Records — slate blue — placeholder: patient-record interface panels.
5. Harborview University — dark orange — placeholder: research programme identity.
6. Inkwell AI — teal — placeholder: dark developer-tool landing page.
7. Foundry Bank — crimson — placeholder: mobile banking cards and app screens.
8. Meritly — orchid — placeholder: digital credential certificates.
9. Halt! Studio — steel blue — placeholder: bold campaign posters.
10. Farewell Flowers — lime green — placeholder: gentle memorial-service website.
11. Liquidline Agency — coral — placeholder: agency portfolio spreads.
12. Quinn & Co. — medium purple — placeholder: finance app onboarding.
13. Saint-Alban Cheese — sea green — placeholder: cheese packaging and labels.
14. Panoptic — sky blue — placeholder: panoramic photo tool interface.
15. HomeTeam Collective — indian red — placeholder: community housing campaign.

## About

A blue about block headed "The people behind the work", with two paragraphs: the first on a decade of blending craft with practicality for well-known fictional clients — name three invented ones, such as a national insurer, a search giant's foundation arm, and a youth-support charity, all clearly fictional — and the second on personality-led design that is built to last rather than to chase trends. White text on the royal blue, generous spacing, no portrait photography; if a visual is needed, use one labelled placeholder panel describing a small studio table covered in printed proofs.

## Design principles

A principles section on the royal-blue ground, headed "How we design", holding six full-width rows separated by translucent white hairlines. Each row is a large counted heading over a short explanation, and rows and headings were observed revealing as they scrolled into view, with timing recorded in the motion table. The six fictional principles, in order:

1. "Beauty with a job to do" — form earns its place by making the product clearer, not by decorating it.
2. "People before pixels" — every decision starts with the person using the thing, not the screen showing it.
3. "Stay curious" — keep testing, sketching, and asking what else it could be.
4. "Work with intent" — fewer, sharper moves beat busywork; smart effort over sheer hours.
5. "Show up, every day" — consistency and care, applied daily, compound into quality.
6. "Keep the long view" — design for where the product and the team are heading, not only for launch day.

## Testimonials

Two bands of white testimonial cards on a whitesmoke ground, nine cards per band, eighteen in total, each band a horizontally drifting marquee list at its recorded duration from the motion table, duplicated once for a seamless loop and pausing on hover or focus so a quote can be read. Each card carries a short paraphrased-style quote in your own fictional wording, a person's name, their role, and their organisation — all fictional. Quotes praise clarity, speed, senior attention, and design that shipped. The eighteen fictional endorsers, in order: Mara Ellison, Head of Content, Northbeam Health; Dev Okafor, VP Growth, Trailmark; June Castellano, Creative Director, Liquidline Agency; Theo Lindqvist, Digital Marketing Specialist, Saint-Alban Cheese; Priya Nair, Product Marketing, Searchlight; Rosa Delgado, Senior Product Manager, Bastion; Sam Whitaker, Co-Founder and CEO, Northbeam Health; Ana Beltrán, Director of Marketing, Foundry Bank; Chris Donnelly, Co-Founder and CTO, Reflex Labs; Erin McAllister, Program Manager, Harborview University; Felix Moreau, Co-Founder and COO, Northbeam Health; Dana Whitfield, VP of Product Management, Perchline; Lena Fischer, Clinic Manager, Beyond Wellness; Owen Hartley, Marketing Producer, Liquidline Agency; Adaeze Obi, Operations Specialist, Cerulean Records; Grace Adeyemi, Founder and CEO, Farewell Flowers; Rob Callahan, Marketing Director, Meritly; and Nina Sorensen, Product Manager, Cerulean Records. No portrait photographs — initials in a plain circle or no avatar at all.

## Closing call to action

A white closing section headed with a small label, "Start a conversation", over a large heading, "Whenever you're ready." A short playful invitation follows — in the spirit of "Bring us the brief nobody else could crack" — then the same two pill links as the top bar: "Write to us" and "Book a call", both .example addresses. Near-black text on white, plenty of air, no form fields.

## Footer

A footer row with the copyright line "© 2025 Elsewhere Design Co.", the two fictional studio locations "Port Meridian and Durham Vale", and beneath them an oversized footer wordmark, "Elsewhere Design Co.", set in the bold grotesque at display size, spanning the width. No footer link columns, no social row, no newsletter field.

## §8A Motion Table

Rendered capture overturns the older static reading of this page. The desktop capture at 1440 by 900 recorded 3 started animations (and 3 cancellations) and the mobile capture at 390 by 844 also recorded 3 started (and 3 cancellations), with no errors in either pass; page height measured 4417 px on desktop and 3194 px on mobile. Every started animation is the same kind: a list element translating steadily sideways in an infinite, linear, zero-delay marquee — sampled transforms run from rest to a large negative horizontal offset at constant opacity. The two shorter durations belong to the two testimonial bands and the longest to the selected-work tile list; exact band-to-duration assignment beyond that grouping was not resolved, so keep the two testimonial durations as a pair. Some lists were caught paused after scrolling and hovering, consistent with pausing under the pointer. No other animation started in either capture: the hero reveal, tile hover shift, and scroll reveals seen in earlier observation produced no measured timing in capture or in the fetched stylesheet (which declares no keyframes, transitions, or animations at all), so they stay not recorded and those elements rest in their final state. Anything marked not recorded must not be given an invented value.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load / auto | Selected-work tile list | Infinite horizontal marquee drift, duplicated for a seamless loop; desktop value, mobile value in the next row | 141246 ms | linear |
| Load / auto | Selected-work tile list (mobile) | Same infinite marquee at the narrow viewport | 183860 ms | linear |
| Load / auto | Testimonial band one | Infinite horizontal marquee drift of the card row | 50400 ms | linear |
| Load / auto | Testimonial band one (mobile) | Same infinite marquee at the narrow viewport | 94500 ms | linear |
| Load / auto | Testimonial band two | Infinite horizontal marquee drift of the card row | 45360 ms | linear |
| Load / auto | Testimonial band two (mobile) | Same infinite marquee at the narrow viewport | 85050 ms | linear |
| Hover / focus | Marquee lists | Drift pauses so tiles and quotes can be read; lists were caught in a paused state during capture | not recorded | not recorded |
| Load | Hero statement | Type reveal observed on load and reload; no timing measured in capture or stylesheet, so render settled | not recorded | not recorded |
| Hover | Project tiles | Subtle scale and shift observed; no timing measured, so keep tiles at rest apart from the marquee pause | not recorded | not recorded |
| Scroll into view | Principle rows and section headings | Reveal observed while scrolling; no timing measured, so render settled | not recorded | not recorded |

## Responsive

The reference layout steps through phone, tablet, desktop, and wide sizes, with the hero, project grid, principles, and testimonials duplicated across breakpoint variants in the source; observation of the original covered one desktop size, so narrower behaviour is described from the layout structure and from the rendered capture viewports, not presented as separately verified beyond them. On wide screens the tile grid runs multi-column, testimonial cards sit several abreast, and hero type reaches the 64–76 px steps. As width narrows, the tile grid and testimonial bands collapse toward a single column, principle rows stack heading over explanation, the hero type scales down, and the top-bar pills stay reachable without overlapping the wordmark. The footer wordmark scales with width and never forces horizontal scrolling. Choose conservative breakpoints that preserve this hierarchy, keep every control reachable by keyboard, and never rely on hover alone to reveal tile content, since touch screens have no hover.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only, and no clip ever plays.
- No second page, case-study pages, services grid, team page, pricing, blog, or contact form.
- No navigation menu, social icons, search, or footer link columns.
- No real studio, client, person, organisation, or place names, and no real email or scheduling address — .example only.
- No invented motion timing: anything marked not recorded rests in its final state.
- No hex values beyond the two measured colours in the palette section.

## Build

One self-contained page with semantic landmarks: a header holding the wordmark and the two pill links, a main column holding the hero, selected-work grid, about block, principles, testimonial bands, and closing call to action in that order, and a footer with the copyright line, locations, and oversized wordmark. Custom properties for the two measured colours, named colours for everything else, transform and opacity for any animation, and the measured durations from the motion table applied exactly where recorded. Every placeholder panel carries a text alternative, every control is keyboard reachable with a visible focus outline, tile captions are readable without hover, and the page remains fully readable with scripting disabled because all copy, tiles, principles, and testimonials are present in their final state.

## Verify

Check the finished page against this prompt: a slim top bar with the "Elsewhere Design Co." wordmark and "Write to us" / "Book a call" pills over a royal-blue hero; an oversized statement headline with the small senior-led supporting paragraph; fifteen colourful labelled placeholder tiles with the fifteen fictional client names in order and no playing clip; a blue about block headed "The people behind the work" with two paragraphs; six principle rows under "How we design" with the six fictional headings in order; two testimonial bands of nine white cards each with the eighteen fictional endorsers in order; a white closing section with "Start a conversation", "Whenever you're ready.", and the two pills again; a footer with the 2025 copyright line, the two fictional locations, and the oversized wordmark; only the two measured hex values anywhere, all other colours named in words; three infinite linear marquee lists at the recorded desktop and mobile durations (141246 / 183860 ms for the tile list, 50400 / 94500 ms and 45360 / 85050 ms for the testimonial bands), pausing on hover or focus, and nothing invented where marked not recorded; no external media, no real names or places, no addresses other than .example; and reduced-motion mode showing everything settled at once.
