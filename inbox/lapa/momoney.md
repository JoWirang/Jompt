---
title: Vaultpop Interactive Cash Museum
sourceUrl: https://www.museumofmoney.com
siteType: museum
author: tole
tags: [museum, interactive, tickets, reviews, playful]
---

# Vaultpop Interactive Cash Museum

## Role

You are a front-end builder recreating a loud, playful, ticket-selling homepage for a fictional interactive cash museum called Vaultpop. Build one self-contained homepage that feels like a poster wall inside a vault: thick ink borders, cream paper ground, acid yellow, magenta, purple, orange and electric blue blocks, oversized condensed-feeling display type, handwritten marker accents, mono micro-labels, star ratings, ticket stubs, speech-bubble shapes and a constant push toward booking tickets. Every name, address, review, press outlet and prize in the build is fictional placeholder copy written for this specification; do not copy real-world branding, real reviews, real addresses or real media.

## Goal

The page must sell a visit in one scroll. A visitor should understand within the first viewport that this is a hands-on museum about cash, coins and value, that there is a limited birthday prize promotion tied to online booking, that there are twenty-eight exhibits across two floors, where and when to visit, that other visitors rate it highly, and that groups can host events. The single primary conversion is a ticket booking action repeated in the header, the promotion, the closing block and a persistent mobile bar. Secondary conversions are planning a visit, browsing exhibits, hosting an event and joining an email list.

## Rules

- Homepage only. Do not build exhibit detail pages, checkout, accounts, search, a blog or a shop.
- Fictionalise everything: invented museum name, invented street address, invented press names, invented reviewer names and invented quotes. Placeholder links use the .example domain only, for example https://vaultpop.example/tickets.
- Media is placeholder boxes only: labelled rectangles with a short caption describing the intended photograph or illustration. Never hotlink or invent image URLs.
- No cookie banner, no consent wall, no pop-up, no chat widget, no age gate.
- No proprietary font names. Describe type by role and character only: heavy grotesque display, marker script accent, clean humanist sans body, mono labels.
- Colour values are limited to the measured palette in section 1. Do not introduce additional hex values; tints and shades must be described in words or derived with opacity from the palette.
- Motion durations and easings come only from the Motion Table in section 8A. Anything marked not recorded must be built without a claimed duration, or omitted.
- Keep the thick-border poster system consistent: sections separated by heavy ink rules, cards outlined in ink, hard offset shadows rather than soft blur.
- Accessibility is part of the design: visible focus rings, sufficient contrast on coloured blocks, a skip link, semantic landmarks, alt-style captions on placeholder boxes, and respect for reduced-motion preferences.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used as flat fills with almost no gradients:

- Cream paper ground: #fff5dd — the default page background and the light text colour on ink and purple blocks.
- Ink: #111111 — text, thick borders, hard shadows, the press marquee band and footer ground. Written in the source as a three-digit value; expand it consistently.
- Acid yellow: #f4f242 — primary call-to-action fills, highlights, hover states on dark ground, star and ticket accents.
- Magenta: #b82297 — focus rings on cream, marker accents, badges and playful highlights.
- Deep purple: #451ab0 — signage blocks, hero-adjacent panels and speech-bubble doorways in placeholder imagery.
- Burnt orange: #d35b2b — reception-desk and warm accent blocks, secondary badges and illustration accents.
- Electric blue: #0000f4 — the closing call-to-action section ground with cream text.

A muted green is also present in small status details such as the open-now dot; describe it in words only and keep it tiny, so the seven measured values above remain the whole declared palette. Neutral greys appear in borders, muted text and review chrome; derive them from ink at reduced opacity rather than adding new values. White appears inside cards and on the blue section; treat it as paper white in words.

Type system, four roles:

- Display: an extra-heavy grotesque, uppercase, tight leading, slightly condensed feel, used for the hero statement, section headlines, big numerals and the closing call to action. Headlines are short, punchy and often broken across lines by hand.
- Marker accent: a casual handwritten marker style used sparingly for annotations, arrows, circled words and small asides, usually rotated a few degrees. Never use it for body copy or navigation.
- Body sans: a clean humanist sans in regular, semibold and extra-bold weights for paragraphs, buttons, cards and navigation. Buttons are extra-bold.
- Mono labels: a monospace for eyebrows, section numbers, hours, ticket details, footer microcopy and form labels, often uppercase with wide letter spacing.

Scale: hero display roughly clamp-sized from about 3rem on small screens to well over 6rem on desktop; section headlines roughly 2.5rem to 4.5rem; body 1rem to 1.125rem with 1.6 line height; mono labels 0.75rem to 0.875rem uppercase. Section vertical padding steps up across breakpoints, roughly 3rem on mobile to 6rem or more on large desktop. Content sits in a wide container with generous side padding; several bands bleed full width.

## §2 Header and promotion bar

A slim promotion strip sits at the very top, followed by the main header. The strip announces a first-birthday giveaway with a large fictional cash prize for online bookings, a short date range and a "see how" link. Keep it one line on desktop, wrapping to two centred lines on mobile, in ink text on acid yellow or the inverse, with a heavy bottom border. A small ticket-stub graphic may slide or glide beside the text; its measured loop is listed in the Motion Table.

The header carries the fictional wordmark on the left, primary navigation in the centre or right (Exhibits, Visit, Events, About, Contact) and a solid acid-yellow Tickets button with ink border and hard shadow. On dark hero ground the header text is cream and hover states turn acid yellow. A skip-to-content link precedes everything and becomes visible on focus. On mobile the navigation collapses behind a menu button; the opened menu is a full-width panel with large stacked links, opening hours with a pulsing status dot, address summary and a Tickets button. The exact open and close timing of the menu panel is not recorded; build it as a simple, accessible disclosure.

## §3 Hero

The hero is a poster, not a photograph with text on top. A huge display headline states the concept in a few words, equivalent in spirit to naming the place as the city's interactive cash museum, with one word highlighted in acid yellow or magenta and a marker annotation circling or underlining a key word. Supporting copy promises two floors of hands-on exhibits, photo opportunities and games that turn a serious subject into a fun afternoon, and explicitly invites friends, kids and everyone. Two actions sit below: a primary acid-yellow Book Tickets button and a secondary outlined See the Exhibits link.

Placeholder media: one large labelled box for a lobby photograph showing purple signage above an orange reception desk with speech-bubble doorways and a manifesto wall, plus smaller labelled boxes for a cash-shower exhibit moment and visitors playing a laser or vault game. Arrange them as a collage with ink borders, slight rotations and hard shadows, overlapping the headline block on desktop and stacking below it on mobile. A rating chip shows five stars and a fictional review count. A scroll cue with a downward chevron sits at the bottom of the hero; its bounce timing is not recorded.

## §4 Press marquee

Directly under the hero, a full-width ink band with cream text carries an "As seen in" label and an endlessly scrolling row of fictional press and city-guide names separated by dots or stars. The track duplicates its content so the loop is seamless, translating from zero to minus fifty percent over the measured duration in the Motion Table, linear and infinite. Pause or still the marquee under reduced-motion preferences. The band is bordered above and below with heavy ink rules and has modest vertical padding that grows slightly at larger breakpoints. Press names are invented, for example a morning paper, a city magazine, a radio station and a visitors bureau, each rendered in a slightly different type treatment to imitate logos without copying any.

## §5 Numbered sections overview

The body is organised as four numbered chapters with mono eyebrows: 01 What it is, 02 Plan your visit, 03 What visitors say, 04 Get in. Each chapter opens with the number and label in mono, a large display headline, then its content. Alternate cream ground with white cards and one electric-blue closing chapter, keeping heavy ink rules between chapters. This numbering is a wayfinding device, so keep it visible and consistent, and mirror it in any in-page anchor navigation if present.

## §6 Chapter 01 — What it is

Headline in the spirit of "Cash, decoded." Two or three short paragraphs explain that this is the city's only interactive museum of its kind, with two floors of hands-on exhibits, photo opportunities and interactives, suitable for families, dates and competitive friends. A prominent link invites the visitor to see all twenty-eight exhibits. Beside the copy, a grid or collage of labelled placeholder boxes shows exhibit moments: a cash shower, a giant coin, a vault door, a laser room and a photo wall. Include three quick fact chips, for example twenty-eight exhibits, two floors and all ages. Any count-up animation on the numerals is not recorded; render final values statically unless the Motion Table says otherwise.

## §7 Chapter 02 — Plan your visit

Headline in the spirit of a playful local greeting plus "street." Two cards sit side by side on desktop: a Where card with the fictional street address, suite, plaza or landmark line and a directions link opening in a new tab, and a When card with a check-opening-hours action and a plan-your-visit link. A labelled placeholder box holds a stylised map showing the museum pin at a fictional cross-street. Hours are presented as live-feeling status text, for example closed now, opens at noon today, with today's range, plus a small pulsing status dot whose measured loop is in the Motion Table. Do not hard-code real opening hours as fact; present them as editable placeholder content. Cards are white or cream with ink borders, hard shadows and a hover lift described in the Motion Table.

## §8 Chapter 03 — What visitors say

Headline in the spirit of "What our visitors say." A summary block shows a large average score, five stars, a fictional total review count and a note that ratings update daily from a review platform, named generically. Below, four review cards in a grid, each with a short category label such as Photo Moments, Actually Educational, Bring the Kids or Date Night, five stars, a short invented quote and an invented reviewer first name. Quotes praise interactivity, learning without intimidation, staff, laser-room competition and date-night fun. A "see more reviews" button and a "read more reviews" link close the chapter. Card hover behaviour, any carousel behaviour and any reveal-on-scroll timing are not recorded; a static responsive grid with the measured generic hover transitions is the honest build.

## §8A Motion Table

Evidence order used here: rendered observation first, then measured stylesheet values, then script literals, then live impression. A rendered CDP capture at desktop and mobile widths has now been run: rows marked CDP capture carry durations and easings measured from live animation and transition events in the browser, and they supersede the earlier stylesheet-only values where the two disagree. Rows still marked as measured stylesheet values were not contradicted by the capture. Anything not measured is marked not recorded and must not be given an invented millisecond value.

| Element | Trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Press marquee track | Page load, continuous | Translate X from 0 to -50 percent, duplicated content, seamless loop | 60000ms | linear, infinite | CDP capture, desktop; sampled transform moved steadily across the pass |
| Open-now status dot | Page load, continuous | Pulse fade, opacity dipping to about one half at the midpoint | 2000ms | ease-in-out, infinite | CDP capture, desktop; sampled opacity ranged from 0.5 to 1 |
| Promotion ticket graphic | Page load, continuous | Fades in, drops and un-rotates, settles, then fades out | 2800ms | cubic-bezier(0.45, 0.05, 0.35, 1), infinite | Measured stylesheet keyframes |
| Promotion envelope accent | Page load, continuous | Small vertical bump and slight scale near two-thirds of cycle | 2800ms | ease-out, infinite | Measured stylesheet keyframes |
| Promotion ping accent | Page load, continuous | Expanding ping ring | 2800ms | ease-out, infinite | Measured stylesheet keyframes |
| Promotion layer exit | Page load, delayed once | Promotion layer exits after a delay, fill both | 200ms with 4300ms delay | linear | CDP capture, desktop and mobile |
| Generic colour transitions | Hover and focus | Colour, background and border colour change on links and buttons | 150ms to 200ms | ease | Measured stylesheet transitions |
| Button and card lift | Hover | Translate Y upward by a small step with shadow change | 200ms to 300ms | ease-out | Measured stylesheet transitions |
| Transform transitions | Hover and state change | Transform animates with a standard material-style curve | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet transition |
| Opacity fades | State change | Opacity fades in or out | 250ms and 400ms variants | ease | Measured stylesheet transitions |
| Small control transitions | Hover and state change | Short colour or transform change on compact controls | 100ms and 180ms variants | ease | Measured stylesheet transitions |
| Accordion rows | Click | Grid-template-rows and visibility expand or collapse | not recorded | not recorded | Property measured, duration not recorded |
| Hero scroll cue | Page load, continuous | Gentle bounce or pulse | not recorded | not recorded | Not measured |
| Prize amount count-up | Page load or scroll into view | Numeral counts toward the prize figure | not recorded | not recorded | Not measured |
| Review cards reveal | Scroll into view | Cards fade or rise into place | not recorded | not recorded | Not measured |
| Mobile menu panel | Menu button click | Panel opens and closes | not recorded | not recorded | Not measured |
| Header state on scroll | Scroll | Header background colour, border colour and box-shadow change together | 200ms | cubic-bezier(0, 0, 0.2, 1) | CDP capture, desktop and mobile |
| Primary navigation links | Hover | Link colour changes toward the highlight colour | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP capture, desktop |
| Mobile sequence overlay | State change in the mobile pass | Sequence layer opacity fades | 250ms | ease | CDP capture, mobile |
| Mobile dim overlay | State change in the mobile pass | Dim layer and its pseudo-element opacity fade | 400ms | ease | CDP capture, mobile |
| Promotion intro choreography | Page load | Curtain and oversized promotion words translate, scale and fade into place | not recorded | not recorded | Sampled computed transform and opacity changes in CDP capture, desktop and mobile; no event duration recorded |

Reduced-motion rules exist in the measured styles: under a reduced-motion preference, disable the marquee loop, the status-dot pulse, the promotion loops and hover lifts, and present all content statically. Several loops are also gated behind a no-preference media query, so the safe default build is stillness unless motion is welcome.

## §9 Chapter 04 — Get in and closing call to action

The closing chapter sits on electric blue with cream text and a huge display headline in the spirit of "Ready to see cash differently?", with one word repeated or echoed as a graphic device. A large acid-yellow Book Tickets button dominates, with the fictional address repeated beneath it. Supporting tiles or an accordion-style stack summarise Hours, Find us and Got a crew, each expandable or linking onward: hours status, address and directions, and group hosting for birthdays, offsites and field trips with a Host an Event action and copy about booking the whole vault. Accordion expansion timing is not recorded. Keep contrast high: cream on blue, ink on yellow, and focus rings visible against both.

## §10 Email capture and footer

Above or inside the footer, an email block promises first dibs on what is coming, occasional emails and the very rare free ticket. It contains an email address field, a Sign up button and a hidden honeypot field labelled to be left blank, which must remain visually hidden and excluded from tab order. Submission behaviour, validation messages and success states are not recorded; build a plain accessible form posting to a .example endpoint placeholder.

The footer itself is ink ground with cream text: wordmark, short navigation (Exhibits, Visit, Host an event), follow links rendered as text or simple icons, a star-rating line, the giveaway legal microcopy in small mono type stating no purchase necessary, void where prohibited and see official rules, and a copyright line with the fictional name and current year. A persistent bottom bar on mobile repeats Book Tickets, hours status, find-us and group hosting shortcuts; on desktop this condenses into the footer or a slim sticky strip. The bar must never cover the email form or footer legal text; add bottom padding to the page when it is present.

## Responsive

Honest limits: this specification is based on the homepage markup and its own linked styles, with breakpoints measured in the stylesheet, plus a rendered CDP capture at desktop and mobile widths for motion evidence. Treat exact pixel behaviour between breakpoints as unverified and re-check before shipping.

Measured breakpoint families include small phones around 360px and 421px, then roughly 40rem, 48rem, 58rem, 64rem to 65rem, 80rem to 81rem and 96rem, with hover-capable and reduced-motion variants. Build mobile-first: single column, stacked cards, full-width buttons, persistent bottom booking bar and a disclosure menu on small screens. From roughly 40rem, section padding and marquee gaps grow. From roughly 48rem to 58rem, review cards move to two columns and the visit cards sit side by side. From roughly 64rem upward, the hero collage overlaps the headline block, chapters use multi-column grids and the header shows full navigation. At the widest steps, container padding and display type reach their maximum and the closing headline spans the full measure. Headlines must wrap by hand-tuned line breaks that degrade gracefully; never allow horizontal scrolling except inside the marquee band, which clips its overflow. Placeholder boxes keep fixed aspect ratios at every width so layout does not shift.

## What does not exist

- No checkout, cart, account, login or ticket-selection flow on this homepage; booking is a link out to a .example placeholder.
- No exhibit detail content beyond counts, labels and placeholder imagery.
- No search, filtering, blog, news list, shop or pricing table on the homepage.
- No cookie banner, consent wall, pop-up, chat widget, age gate or newsletter modal.
- No real photographs, real logos, real press names, real reviews, real address or real prize terms; everything is fictional placeholder content.
- No video player, audio, canvas game or 3D scene is specified; interactive exhibit claims are copy and imagery only.
- No verified rendered timings beyond the Motion Table; scroll reveals, count-ups, menu timing and header scroll behaviour are explicitly not recorded.
- No dark mode toggle; the ink, cream and blue bands are fixed section grounds, not a theme switch.

## Build

Build a single static homepage with semantic landmarks: skip link, header with promotion strip and navigation, main with hero, marquee and four numbered chapters, email capture, footer and mobile booking bar. Use one stylesheet with custom properties for the seven palette values, the four type roles described in words, thick ink borders, hard offset shadows and the measured motion values from the Motion Table. Implement the marquee by duplicating the press list once, marking the duplicate aria-hidden, and translating the track to minus fifty percent. Implement the status dot, promotion ticket glide and envelope accents as small keyframe loops, all disabled under reduced motion. Buttons and links share hover and focus treatments: colour change to acid yellow on dark ground, small upward lift on cards and primary buttons, and a magenta or yellow focus ring offset from the element. Forms use real labels, autocomplete for email, and the hidden honeypot. All links point to .example placeholders. Placeholder media boxes carry visible captions and role-appropriate labelling so the page reads complete without any real assets. Keep the document valid, keyboard navigable in visual order, and free of horizontal overflow at 360px wide.

## Verify

- Check the fictional name, address, press names, reviewers and prize appear consistently and no real-world branding remains anywhere except the source reference in the frontmatter.
- Check only the seven declared palette values appear as hex in the build, and every other colour is opacity-derived or described in words.
- Check every duration and easing in the build matches the Motion Table exactly, and nothing marked not recorded has been given an invented timing.
- Check the marquee loops seamlessly, pauses or stills under reduced motion, and its duplicate content is hidden from assistive technology.
- Check keyboard order, visible focus on cream, ink, yellow and blue grounds, skip link behaviour, menu disclosure semantics and form labels including the hidden honeypot.
- Check layout at a small phone width, a tablet width and a wide desktop width for overflow, overlapping collage behaviour and the mobile booking bar not covering footer content; rendered motion capture exists at desktop and mobile widths, but compare layout against this specification rather than assumed pixels.
- Check star ratings have text equivalents, placeholder boxes have captions, and the legal microcopy is present and legible.
- Motion rows marked CDP capture are rendered-measured; the rest of this specification remains a stylesheet-measured reconstruction, not a pixel-verified replica.
