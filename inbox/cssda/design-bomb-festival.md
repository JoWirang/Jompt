---
title: Neon Poster Festival
sourceUrl: https://www.designbomb.it
siteType: Event & Festival
author: tole
tags: festival, poster-typography, neon-palette, lineup-grid, marquee
---

# Neon Poster Festival

## Role

You are a front-end developer and visual designer building a single-page promotional website for a fictional three-day creative festival. You work from this specification alone. Every name, person, venue, partner and date in your build is invented for the fictional event described here; do not research, reference or reproduce any real festival, studio, speaker, city venue or brand. Your job is fidelity to the layout system, colour blocking, typographic scale and motion behaviour described below, not to any external source.

## Goal

Build a loud, poster-like, scrollable festival homepage that sells tickets. The page must feel like a printed gig poster that learned to move: enormous condensed-feeling uppercase headlines at tight line-height, flat saturated colour fields that change from section to section, rounded-corner cards, repeating marquee strips of topic words, a dense speaker lineup, two venue blocks, a partner wall organised by category, and a newsletter footer. A visitor should understand within one screen that this is a three-day design gathering, who is speaking, where it happens, and where the ticket button is. The ticket call to action must be reachable from the fixed navigation at all times.

## Rules

- One page only. Navigation items are in-page anchors or clearly inert placeholder links; do not build programme, workshop, shop or ticket sub-pages.
- All copy is fictional and written by you in English. Invent speaker names, talk titles, venue names and partner names. Never use a real person's name, a real company name or a real place name as a venue.
- All imagery is placeholder boxes: flat colour blocks, simple geometric shapes, halftone or gradient fills, and labelled rectangles such as "Speaker portrait placeholder". Do not hotlink photographs, do not use stock-photo URLs, and do not embed external image files.
- Any email address shown uses the .example domain, for example hello@neonposter.example. Any outbound link that is not an in-page anchor points to an .example address.
- Do not include a cookie banner, consent dialog, privacy pop-up, newsletter modal or any overlay that blocks the page on load. The newsletter signup lives in the footer as a normal form.
- Colour is used as flat fields, not decoration. Each major section owns one dominant background colour from the palette; text on it is either near-black or warm cream, whichever reads clearly.
- Typography carries the design. If a section looks empty, the answer is bigger type, not more ornament.
- Motion must respect prefers-reduced-motion: marquees stop, reveals become instant, and nothing loops.
- The page must work with JavaScript disabled for all reading content; script only enhances motion and the mobile menu.
- No lorem ipsum. Every paragraph is real fictional festival copy, short and confident.

## Replica Specification

### §1 Palette and type

Measured palette, seven values maximum, used as flat fields and text colours:

- Near-black ink: #141414 — primary text on light fields, dark section backgrounds, navigation text.
- Warm cream paper: #f7f6eb — page base, text on saturated fields, card surfaces on dark sections.
- Acid lime: #ceff00 — hero-adjacent accents, ticket button, marquee strip, hover fills.
- Hot pink: #ff3eba — lineup section field or its cards, badges, date chips.
- Signal blue: #09f — venue section field, links on cream, focus outlines.
- Periwinkle violet-blue: #4a60ff — secondary venue field, partner category labels.
- Festival green: #31a362 — workshop or community strip, success state of the newsletter form.

Do not introduce additional hex colours. Tints and shades are made with opacity of the ink or cream over a field, and image placeholders use gradients between two palette colours. Borders are ink at full strength, typically 2px, giving a printed-poster edge. Shadows, where used, are hard offset shadows in ink with no blur, like a misregistered print layer.

Type system: a heavy grotesque display face for headlines, weights 800 and 900, with italic variants used for emphasis words inside headlines; a clean neutral sans for body text at weight 400 and 500. If the exact display face is unavailable, substitute the heaviest grotesque available and keep the metrics below. Headlines are uppercase, letter-spacing about -0.03em, line-height between 0.88 and 0.9. Body copy is sentence case, letter-spacing about -0.01em, line-height about 1.3. Small labels, eyebrows and navigation items are uppercase, 12px, weight 500 to 800, letter-spacing -0.01em to 0.

Type scale, desktop: hero display 112px to 128px; section headlines 80px; sub-headlines and venue names 56px; card titles 40px; lead paragraphs 24px; body 18px; small print and labels 12px to 14px. Mobile scales the display sizes down proportionally so the longest headline word still fits one line width without hyphenation, while body stays at 16px to 18px. Corner radius is 16px on cards, images and buttons that are not pills; pill buttons and chips use a fully rounded radius. Circular badges use a 50 percent radius.

Layout grid: full-bleed sections with generous side padding, roughly 4vw on desktop and 20px on mobile. Content max width is effectively the viewport; this is a poster, not a centred column. Cards sit in grids with 16px to 24px gaps. Sections are separated by colour change and by marquee strips, not by hairlines.

## §2 Fixed navigation

A fixed top bar spans the full width, cream or transparent over the hero, settling to a solid cream background with a 2px ink bottom border once the visitor scrolls. Left: the fictional festival wordmark in heavy uppercase, two stacked words or one word with a lime asterisk-like geometric mark. Centre or right: uppercase links labelled Home, Programme, Workshops, Community Room, Shop. Far right: a pill Ticket button in acid lime with ink text and a 2px ink border; on hover it fills ink and the text turns lime, with the colour change timed in the motion table. On mobile the links collapse behind a Menu button that opens a full-screen ink overlay with the same links at 56px uppercase cream type and the ticket button pinned at the bottom; closing returns focus to the Menu button. The navigation never covers section headlines: sections carry top padding that clears the bar.

## §3 Hero

The hero fills the first viewport on a cream field with a large geometric composition: oversized stacked uppercase words naming the fictional festival, set at 112px to 128px, ink coloured, with one word in italic and one word outlined or filled with a palette colour. A date-and-place line sits under the title as three chips: three invented May dates, an invented coastal city name, and the words "Three days". To one side or behind the type, a large rounded-corner placeholder panel holds an abstract poster composition of overlapping circles, a starburst and diagonal stripes in lime, pink and blue. A short lead paragraph at 24px says the festival is for the whole creative community. Two buttons sit below: Ticket in lime pill form, and Programme as an ink-outline pill. A small rotating circular badge reading "Three days • Many guests •" around a centre dot overlaps the placeholder panel corner; its rotation timing is not recorded, so implement a slow continuous rotation and disable it under reduced motion. The hero bottom edge is a marquee strip.

## §4 Manifesto strip

Directly under the hero, a full-width ink section with cream text. An eyebrow label reads "For the whole community". A 56px to 80px uppercase headline repeats the idea that the festival belongs to everyone who makes things. Below, a 24px paragraph of two or three sentences: three days, many guests, hundreds of people breathing the same air, a gathering that will leave a mark on its city. Keep the paragraph short; the section is a breath between the hero and the lineup, not an essay. A row of three statistics follows in large numerals with small labels: days, speakers, workshops, using invented round numbers. Numbers use the display face at 80px, labels at 12px uppercase.

## §5 Lineup

The lineup is the largest section. Background is cream; the section headline "Lineup" is set at 80px to 128px uppercase ink, possibly repeated or stretched across the full width. Speakers are presented as a grid of rounded 16px cards, three or four across on desktop, two on tablet, one on mobile. Each card has a colour field header in one of the palette colours, a portrait placeholder box with a simple geometric avatar composition, the speaker's invented name at 40px uppercase, and a role line at 18px: for example "Creative partner, Studio North" or "Visual artist". Cards alternate field colours in a repeating sequence of lime, pink, blue, green and violet so the grid reads as a patchwork poster wall. One wide host card spans the grid at the end, ink background, cream text, naming an invented host and their role. Hovering a card lifts it with a hard offset ink shadow and shifts the portrait placeholder shapes slightly; timing is in the motion table. Cards are not links unless they open nothing; keep them as articles so keyboard users are not sent to dead ends. Include at least twelve speaker cards so the grid feels like a festival, and keep role lines varied: agency founder, type designer, illustrator, creative technologist, editorial director, brand designer, motion artist, art director.

## §6 Topic marquees

Between major sections, full-width marquee strips scroll topic words separated by asterisk or star glyphs: editorial, motion, branding, interactive, immersive, art direction, product, illustration, packaging, future of work, digital art, advertising. Each strip has its own field colour: lime with ink text, pink with cream text, blue with cream text. Type is uppercase display weight at 40px to 56px. Two rows may scroll in opposite directions. The marquee is decorative; the same words appear once in visually hidden text for assistive technology, and the moving rows are aria-hidden. Pause on hover and under reduced motion. Exact loop duration is not recorded; choose a steady speed that keeps words readable and state it in a comment.

## §7 Venues

A section headed with an invented question such as "In the city, but where?" at 80px uppercase. Two large venue blocks follow. The first sits on a signal blue field with cream text: venue name at 56px, a paragraph describing a coworking and culture hub where the opening business day happens, the invented weekday and date, and a "Get directions" pill button linking to an .example address. The second sits on a violet-blue or green field: the main stage venue, described as a former commercial hall turned cultural space hosting the weekend days, with its own directions button. Each block includes a wide placeholder panel suggesting a map or building facade made of flat shapes and a dotted route line. Blocks stack on mobile with the placeholder above the text. Keep venue names clearly invented, for example "Harbour Works" and "The Old Customs Hall".

## §8 Partners

A cream section with the headline "Partners" at 80px uppercase and a short paragraph saying the partner list keeps growing and inviting organisations to support the festival, with a "Become a partner" pill button in ink with cream text. Below, partner categories are listed as labelled rows: Presented by, With the patronage of, Cultural partners, Educational partners, Mobility partners, Legend partners, Media partners, Foundry partners, Technical partners. Each row has a 12px uppercase category label and a wrapping row of invented partner wordmarks set in varied weights and cases of the body sans, ink coloured, at 18px to 24px, separated by generous spacing. Wordmarks are text only, no logo images. Rows are separated by 2px ink rules. On mobile each row stacks label above wordmarks.

## §8A Motion Table

Evidence order used for this specification: observed animation behaviour first, then measured stylesheet values, then script literals, then general live impression. Anything not measured is written as not recorded and must not be presented as a precise value in code comments or documentation.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero headline words / text spans | Rise and fade in, staggered (sampled opacity about 0 to 1, translateY about 10px to 0) | 700ms, delays 0ms, 80ms, 160ms, 240ms, 320ms and 400ms | sampled linear() easing curve recorded by CDP | CDP re-capture 26 Dec 2026, desktop |
| Page load | Hero container panels (two elements) | Fade in while rising (sampled opacity 0.001 to 1, translateY 150px to 0) | 1000ms, delay 700ms | linear, plus a sampled linear() easing curve recorded by CDP for the same elements | CDP re-capture 26 Dec 2026, desktop and mobile |
| Scroll into view | Section headlines | Translate up with opacity fade | not recorded | not recorded | live impression only |
| Scroll into view | Speaker cards | Staggered rise and fade | not recorded | not recorded | live impression only |
| Continuous | Marquee strips | Horizontal loop, alternating direction per row | not recorded | linear by construction | stylesheet construction |
| Continuous | Circular hero badge | Slow rotation | not recorded | linear by construction | live impression only |
| Hover | Ticket and pill buttons | Background and text colour swap | 150ms | ease | measured stylesheet transition |
| Hover | Links and small controls | Opacity or colour change | 200ms | ease | measured stylesheet transition |
| Hover | Button | Background-colour transition | 200ms | ease | CDP re-capture 26 Dec 2026, desktop and mobile (CSSTransition background-color) |
| Capture sequence (load, scroll and hover) | Repeated content blocks (six desktop elements) | Web animation, exact visual property not recorded | 800ms | cubic-bezier(0.15, 0.45, 0.15, 1.35) | CDP re-capture 26 Dec 2026, desktop |
| Capture sequence (load, scroll and hover) | Content block | Web animation, exact visual property not recorded | 650ms | sampled linear() easing curve recorded by CDP | CDP re-capture 26 Dec 2026, desktop and mobile |
| Capture sequence (load, scroll and hover) | Repeated content block (two desktop elements) | Web animation, exact visual property not recorded | 400ms | sampled linear() easing curve recorded by CDP | CDP re-capture 26 Dec 2026, desktop |
| Capture sequence (load, scroll and hover) | Repeated content block (two desktop elements) | Web animation, exact visual property not recorded | 300ms | cubic-bezier(0.25, 0.1, 0.35, 1) | CDP re-capture 26 Dec 2026, desktop |
| Capture sequence (load, scroll and hover) | SVG path | Web animation, exact visual property not recorded | 840ms and 150ms (two animations) | ease-out | CDP re-capture 26 Dec 2026, desktop |
| Hover | Speaker card | Hard offset shadow appears, slight lift | not recorded | not recorded | live impression only |
| Click | Mobile menu button | Full-screen overlay opens, links stagger in | not recorded | not recorded | live impression only |
| Submit | Newsletter form | Inline success message replaces form note | not recorded | not recorded | behaviour specification |
| Scroll | Fixed navigation | Background settles to solid cream with bottom border | not recorded | not recorded | live impression only |

Implement reveals with an intersection observer adding a class; elements start visible if scripting is unavailable, so add the hidden state from script only. Never hide content behind an animation that might not run.

## §9 Newsletter footer

The footer is an ink section with cream text. A huge uppercase headline at 80px to 112px announces that the festival is here, possibly repeated across lines. Below, a sentence invites visitors to subscribe to hear news first, followed by an email input and a lime pill subscribe button in one row on desktop, stacked on mobile. Small print at 12px explains that subscribing means receiving updates, with a Privacy Policy link to an .example address. A bottom row carries: "Proudly presented by" plus an invented organiser name, a social link labelled Instagram pointing to an .example address, a contact email at hello@neonposter.example, and a fictional VAT-style number clearly invented. Footer links underline on hover with the 200ms ease transition from the motion table. Form validation is native email validation plus a scripted inline success message in festival green; no data leaves the page.

## Responsive

Desktop at 1440px wide: hero type at the top of the scale, lineup four cards across, venue blocks side by side with their placeholder panels, partner rows horizontal, navigation fully expanded. Tablet around 834px: lineup two to three cards across, venue blocks stack, hero placeholder moves below the title, marquee type steps down to 40px. Mobile at 390px wide: navigation collapses to wordmark, ticket pill and menu button; hero headline scales so the longest word fits the padded width; statistics stack or sit in a tight row of three with smaller numerals; lineup one card per row with the colour header shorter; venue text follows its placeholder; partner labels sit above wordmarks; newsletter input and button stack full width. Touch targets are at least 44px tall. No horizontal scrolling at any width; marquee overflow is clipped by its strip. Images and placeholder panels keep their aspect ratios and never distort text.

## What does not exist

- No cookie or consent banner, modal, pop-up or age gate.
- No real speaker, partner, venue, city or organiser names, and no real logos or photographs.
- No programme timetable, workshop booking flow, shop, cart or checkout; those navigation labels are anchors or inert placeholders.
- No map embed, video embed, social feed embed or third-party widget.
- No dark-mode toggle; colour blocking is fixed by section.
- No search, account, login or language switcher.
- No countdown timer unless you add it as a clearly fictional enhancement; the specification does not require one.

## Build

Build one self-contained page with semantic landmarks: header for navigation, main with one section per numbered part above, footer for the newsletter block. Use CSS custom properties for the seven palette values and the type scale. Use CSS grid for the lineup, statistics and partner rows, and flexbox for navigation, buttons and the newsletter row. Placeholder panels are divs with layered CSS gradients and simple inline SVG shapes; speaker portraits are geometric compositions, not silhouettes of people. Marquees duplicate their word list in markup for a seamless loop and translate by half their width. Script is small and dependency-free: mobile menu toggle with focus management, intersection-observer reveals, navigation background on scroll, and newsletter submit handling. Keep total script under a few hundred lines. All interactive elements are reachable by keyboard with a visible focus outline in signal blue offset from the element.

## Verify

Check the finished page at 1440 by 900 and 390 by 844. Confirm: the ticket button is visible without scrolling at both sizes; the longest hero word fits its line; the lineup grid shows at least twelve cards with rotating field colours and no two adjacent cards sharing a colour in the same row; marquee words are readable and pause under reduced motion; venue and partner sections contain only invented names; the newsletter form validates an empty and a malformed address and shows the green success message for a valid one; no cookie banner or modal appears; no external image, font file from a real brand, or non-.example outbound link is present; text contrast passes on every colour field; and the page remains fully readable with scripting disabled.
