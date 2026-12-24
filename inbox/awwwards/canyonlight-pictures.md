---
title: Canyonlight Pictures
sourceUrl: https://monument.tv/
siteType: Music Film & Entertainment
author: tole
tags: television, production-company, video-hero, editorial, casting
---

# Canyonlight Pictures

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page marketing site for a fictional independent television production company. Work from this specification alone. Treat every brand name, person, programme, place, address, and line of copy below as invented placeholder content for the fictional company Canyonlight Pictures.

## Goal

Build one long, cinematic, scroll-driven homepage that sells a production company through scale and confidence rather than through dense explanation. The page opens on a full-viewport video hero with an enormous condensed headline, then moves through a client-logo band, a manifesto, a landscape-rooted about chapter, a numbered team roster, a press and stories chapter, and a contact chapter offering three doors: general contact, pitching an idea, and casting. A footer closes the page. The feeling is bold, warm, and theatrical: deep red fields, cream type, hot orange accents, oversized narrow lettering, layered landscape imagery, and constant small motion — underlines drawing themselves, circular play and drag cursors swelling under the pointer, images easing as they enter, and a slow marquee of partner marks.

## Rules

- Build a single self-contained page. No external images, fonts, videos, or libraries are required; every visual is a labelled placeholder box, a CSS gradient, or inline SVG you draw yourself.
- Use only the fictional copy supplied here. Do not invent real programme titles, real networks, real people, or real places.
- Media placeholders must be visibly labelled boxes with a short caption such as "Placeholder: hero showreel video, desert ridge at dusk". Never hot-link media.
- Links are dummy anchors or addresses on a `.example` domain, for example `hello@canyonlight.example`. Never use a real-looking domain.
- Do not build any cookie banner, consent dialog, privacy-preference panel, or marketing popup. None of that belongs in the replica.
- Respect `prefers-reduced-motion`: disable the marquee, parallax, and reveal movement, and show all content in its final state.
- Keep the page usable with a keyboard: visible focus states, real buttons for play/pause and form openers, and a skip link to the main content.
- Motion timings must match the Motion Table. Where the table says "not recorded", choose a tasteful value but do not present it as measured.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Deep oxblood red `#760000` — the page background and the dominant field colour.
- Warm cream `#eee3d1` — primary text on red, and light panel backgrounds.
- Flamingo orange `#f85e34` — the loading/intro field and high-energy accent.
- Near-black `#020202` — text on cream, dark panels, footer depth.
- Signal red `#ce1f1a` — vector-grid linework and small emphatic details, often at reduced opacity.
- Muted teal blue `#3b758b` — secondary chapter background and calm contrast panels.
- Tan orange `#f8a351` — circular cursor badges, highlights, and warm secondary accents.

Use the oxblood and cream pairing as the default. Alternate chapters between oxblood, cream, near-black, and teal so the long scroll feels like a sequence of distinct scenes. Orange is seasoning, never the main course, except in the brief intro moment.

Typography is described by character only; pick close system or generic equivalents and do not name proprietary faces:

- Display face: a very condensed, tall, narrow grotesque sans, uppercase, tight letter-spacing, used at enormous sizes for headlines. Lines stack tightly with line-height near 0.95. This face carries the whole identity, so headlines should feel like posters.
- Text face: a clean neo-grotesque sans for body copy, navigation, buttons, and form labels. Regular weight, slightly tight tracking, line-height around 1.2.
- Accent face: a warm, slightly old-style serif used sparingly for italic-feeling emphasis words, pull quotes, and chapter kickers, giving a human counterpoint to the poster type.

Fluid sizing: the root font size scales with viewport width, stepping up at tablet and desktop widths, so rem-based spacing and type grow proportionally. Headlines use clamp-style fluid sizes reaching well over 8rem on desktop. Global page padding is small on mobile and grows on desktop; content boxes use a larger inset padding of about 3rem on wide screens.

Recurring furniture in every chapter: a small meta row repeating a fictional time-zone label and the tagline, for example "GMT -6 — Crafting TV that moves you", set in small uppercase text; thin rules; arrow glyphs after links; and an underline that draws itself from left to right on hover.

## §2 Intro and navigation

On first load, show a brief full-screen intro: a flamingo-orange field whose top edge is a jagged, multi-point clip-path silhouette like a mountain skyline. The silhouette rises in stages while a percentage counter and the word "Loading" sit in cream type, and the company wordmark fades in at centre. The whole intro then clears to reveal the hero. Keep it short and skippable on click or keypress; never trap the visitor behind it. This intro is decorative chrome, not content, and its spinner-like elements should not be treated as page animation.

The fixed navigation sits above everything: wordmark at left, and links labelled Work, About, Team, Casting, and Press, each followed by a small right-arrow glyph, plus social links labelled with generic names such as "video channel", "photo feed", and "professional network" (plain text, no brand names). On narrow screens the links collapse behind a two-line "toothpick" hamburger button that opens a full-screen menu with the same links at poster size. A "scroll for more" hint appears near the bottom of the first viewport. Navigation links use the drawing-underline hover described in the Motion Table.

## §3 Hero — showreel and headline

The hero fills the viewport. Behind everything, a labelled placeholder box stands in for a looping showreel video: "Placeholder: 15-second showreel loop, canyon light, crews at work, families laughing". A custom circular cursor badge in tan orange follows the pointer over the hero, labelled PLAY; clicking toggles to PAUSE, and the badge text and icon cross-fade and scale as they swap. The badge is decorative for mouse users only; provide a real, focusable play/pause button as well.

The headline, in the condensed display face at poster size, reads:

"Ready for
canyonlight tv?"

It appears twice in the hero choreography: once over the video and again as the chapter settles, with a supporting paragraph between: "Canyonlight is where great stories meet great storytelling. From first spark to final cut, we craft unforgettable television." Split-text reveal: words and lines rise from behind clipped masks as the hero enters. The meta row (time zone plus tagline) anchors the hero's lower edge. A faint red vector grid — thin wavy lines that bend gently, as if reacting to the pointer — overlays parts of the hero and later chapters; draw it with canvas or SVG paths in signal red at low opacity.

## §4 Manifesto and client band

Next, a manifesto chapter on a contrasting field. Headline stacked in three lines:

"Major
stories
well-told."

Body copy: "We chase the stories that matter and craft them with precision, creativity, and care. From script to screen, we believe storytelling is not just an art — it is a force that shapes perspectives, inspires action, and leaves a lasting impact. Great stories change everything, and great TV reaches everyone." A rectangular outline button labelled "See Our Work" with an arrow follows; on hover its background fills and its width eases slightly.

Below or beside the manifesto, a client band: a header row and a marquee of partner marks. Use invented partner names as text wordmarks in the display face — for example Northbeam, Harvest Channel, Bluepine, Solstice Media, Family Hour, Redrock, Open Range, and Larkspur — set in cream or near-black depending on the field. The marquee scrolls continuously and loops seamlessly; pause it on hover and under reduced motion. Behind the band, layered landscape placeholder imagery (three stacked layers labelled background ridge, mid ridge, foreground ridge) creates a parallax diorama as the visitor scrolls.

## §5 About — imagined in the high desert

An about chapter rooted in landscape. Kicker in the serif accent face: "imagined in the high desert". Headline and copy: "Rooted in a legendary landscape, we craft stories that stand the test of time." Then a longer paragraph: "The desert is not just where we live — it is how we think. Its contrast, beauty, and grit shape the way we tell stories: daring, distinct, and grounded in something real. This company could only come from here — born from a landscape as bold and towering as the stories we tell." A button labelled "About Canyonlight" with an arrow leads onward. Layered ridge placeholders and the red vector grid return here, and the meta row repeats. One text link in this chapter is a full paragraph styled as a link with the drawing underline, showing that long copy can be interactive.

## §6 Team — great stories require great teams

A team chapter with a five-line stacked headline:

"Great
stories
require
great
teams"

Six roster entries, each with a number, a portrait placeholder box labelled "Placeholder: portrait, studio light", a fictional name, and a role:

1. Mara Ellison — President
2. Jonah Reyes — SVP, Development
3. Priya Nair — CFO
4. Daniel Okafor — VP, Production
5. Sofia Lindqvist — Post Production Supervisor
6. Tomas Ellison — Co-founder

Portraits ease with a small transform as they enter and on hover. A counter reads "01 — 03" beside a link labelled "get to know the team", suggesting a paged or draggable roster; implement either a horizontal drag strip with a circular DRAG cursor badge or a simple paged grid with previous/next buttons. The drag badge behaves like the play badge: it swells with an overshoot ease under the pointer.

## §7 Stories — big stories, big buzz

A press chapter, visually inverted (cream field, near-black text) for contrast. Headline in two lines: "big stories." / "big buzz." Sub-copy: "The latest from Canyonlight — news, press, and behind-the-scenes stories worth talking about." Four story cards, each a draggable-feeling card with an image placeholder, a fictional headline, and a date:

- "Renovation Host Shares a Life-Changing Diagnosis" — 07.10.2026
- "Broken Homes Premieres This Autumn" — 02.09.2026
- "Ready, Set, Serve!" — 01.09.2026
- "Stand Up and Do Something Receives a Daytime Award Nomination" — 28.08.2026

Cards sit in a horizontal strip with the DRAG cursor badge; each card is also a normal link for keyboard users. Card images scale subtly on hover. Dates use small uppercase text-face type.

## §8 Contact — three doors, plus forms

A contact chapter with three large list items, each a full-width row with a poster-size word, a supporting line, and an arrow:

- "contact" — "Get in contact with us" — button "Contact us"
- "Pitch us" — "Your ideas are welcome" — button "pitch us"
- "Casting" — "want to be on television?" — button "CAST ME ALREADY"

Each opens a form panel (overlay or expanding section) with fields Your name, Your email, Message, and a send button. Two extra themed casting calls may appear as additional form variants with invented copy, for example a home-renovation rescue call ("Broken. Beyond repair? If your renovation went completely sideways, tell us your story — and let us help fix the mess.") and a family kindness competition ("Can your family win with kindness? Doing good is the game."). Forms are front-end only: validate required fields, show a thank-you state ("Thank you for reaching out" / "We are looking forward to hearing from you."), and never submit anywhere. A circular CLOSE cursor badge appears over open panels, with a real close button too. Contact email shown as `hello@canyonlight.example`.

## §9 Footer

The footer returns to a dark or oxblood field with the vector grid. It contains: a fictional address block, for example "418 Canyon Rim Road, Suite 100, Cedar Flats"; an Explore column repeating Work, About, Team, Casting, Press; a Follow column with the generic social labels; the wordmark at large size; a copyright line "Copyright © Canyonlight 2026"; a Privacy link; and "Say hello" with the `.example` email. The meta row appears one final time above the footer content.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be invented.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Link underline, hover | Background-size underline draws left to right | 300 ms (compact links) to 500 ms (default) | cubic-bezier(0.45, 0, 0.55, 1) | Rendered capture and stylesheet |
| Pseudo-element rule / width accents, scroll and hover | Width grows to full | 350 ms | cubic-bezier(0.5, 1, 0.89, 1) | Rendered capture |
| Images entering / hover | Small transform settle | 300 ms | cubic-bezier(0.5, 1, 0.89, 1) | Rendered capture |
| Visibility toggles on links, images, badges | Visibility flips with the accompanying transition | 250–300 ms | cubic-bezier(0.5, 1, 0.89, 1); badge variant cubic-bezier(0.11, 0, 0.5, 0) | Rendered capture |
| Play/pause circular badge, hover and toggle | Scale swell | 350 ms | cubic-bezier(0.34, 1.56, 0.64, 1) overshoot | Rendered capture |
| Play/pause icon and label swap | Scale and opacity cross-fade | 350 ms | cubic-bezier(0.76, 0, 0.24, 1) | Rendered capture |
| Drag circular badge, hover | Scale swell | 350 ms | cubic-bezier(0.34, 1.56, 0.64, 1) overshoot | Rendered capture |
| Clip-path reveals on icons | Clip-path opens | 250 ms | cubic-bezier(0.5, 1, 0.89, 1) | Rendered capture |
| Client marquee | Continuous horizontal loop | 30000 ms per loop, linear, infinite | linear | Stylesheet keyframes |
| Buttons and generic hovers | All-property ease (fill, gap, scale, colour) | 250–350 ms | cubic-bezier(0.5, 1, 0.89, 1) or cubic-bezier(0.45, 0, 0.55, 1) | Stylesheet |
| Opacity fades | Fade in/out | 200–500 ms | cubic-bezier(0.76, 0, 0.24, 1) or cubic-bezier(0.45, 0, 0.55, 1) | Stylesheet |
| Long translate settle (panel-like elements) | Translate with matching delay | 1250 ms duration, 1250 ms delay | cubic-bezier(0.25, 1, 0.5, 1) | Stylesheet (consent-panel instance excluded from the replica; timing kept as a panel reference only) |
| Scroll chapter reveals, split-text lines | Rise, fade, and settle in sequence | Script literals cluster at 850, 1100, 1250, 1350, 1500, 1600, 1750, and 2000 ms | Quadratic and quartic ease-in-out families dominate the script literals | Script literals; exact per-element mapping not recorded |
| Intro skyline clip-path stages | Silhouette rises through staged polygon points at 25/50/100 percent | 500 ms, 650 ms, 750 ms stages | not recorded | Script literals (intro chrome) |
| Intro percentage counter | Counts to loaded value | 500 ms per update | not recorded | Script literals (intro chrome) |
| Intro text fade | Opacity 0 to 1 | 350 ms | not recorded | Script literals (intro chrome) |
| Vector grid waves | Lines undulate and react to pointer | Continuous; period not recorded | not recorded | Script structure only |
| Smooth scrolling | Eased page scroll | not recorded | not recorded | Presence inferred from stylesheet hooks |
| Menu open/close | Full-screen menu reveal | not recorded | not recorded | Not observed in capture |
| Form panel open/close | Panel reveal | not recorded | not recorded | Not observed in capture |
| Team/story drag physics | Drag with momentum | not recorded | not recorded | Not observed in capture |

Loader spinner rotation and dash animations, and any consent-panel movement, were excluded from the genuine motion evidence and must not be replicated as content animation.

## Responsive

Breakpoints measured in the stylesheet: small screens below 600 px, a mid step at 600 px, and the main desktop step at 1025 px, with most layout rules switching at 1025 px. Below desktop, chapters stack in a single column, the navigation collapses to the hamburger, headline sizes shrink fluidly with the root font size, the team roster and story cards become swipeable strips, and the contact rows stack their word, line, and button. The intro stacks its content vertically on small screens and switches to a row on desktop; its centred wordmark roughly doubles in size on desktop.

Honest limits: the rendered capture verified the desktop layout through a full scroll and the mobile viewport only at the top of the page, so mobile chapter-by-chapter behaviour below the fold is inferred from the stylesheet breakpoints rather than directly observed. Treat mobile stacking as a faithful interpretation, not a measured fact.

## What does not exist

- No cookie banner, consent dialog, preference panel, or marketing popup of any kind.
- No real video files, photographs, network logos, or programme artwork — placeholders only.
- No working form submission, account system, search, shop, or checkout.
- No sub-pages: Work, About, Team, Casting, and Press are anchors or dummy links on this one page.
- No real social profiles; social entries are generic text labels.
- No pricing, schedules, episode guides, or streaming player beyond the hero play/pause placeholder.
- No map, despite the address block.

## Build

Build one page with semantic landmarks: header with navigation, main with one section per chapter in the order hero, manifesto and client band, about, team, stories, contact, then footer. Use CSS custom properties for the seven palette colours and the fluid root sizing. Implement the intro as a dismissible overlay with a staged clip-path skyline and counter, removed from the accessibility tree once finished. Implement split-text headline reveals with clipped line masks and staggered rises using the script-literal duration cluster. Implement the marquee with duplicated content translating by half its width over 30000 ms linear infinite. Implement circular cursor badges that follow the pointer within hero, drag strips, and open panels, scaling with the overshoot ease, while keeping real buttons for every action. Draw the vector grid on canvas with gently undulating red lines that bend near the pointer, throttled and disabled under reduced motion. Forms validate locally and swap to a thank-you state. All placeholder media are labelled boxes with role-appropriate alt text or aria labels.

## Verify

- Page loads with the intro, which clears without trapping focus and can be skipped.
- Hero headline, manifesto, about, team, stories, contact, and footer appear in order with the fictional copy above and no real brand, person, network, or place names anywhere.
- Only the seven palette colours are used; type is condensed display, grotesque text, and serif accent by character.
- Underline hovers run 300–500 ms, badge swells 350 ms with overshoot, image settles 300 ms, marquee loops at 30000 ms linear.
- Play/pause, menu, drag strips, and all three contact forms work by keyboard as well as pointer; forms show thank-you states and submit nowhere.
- No cookie or consent UI exists in the build.
- At 390 px wide the layout stacks, navigation collapses, and nothing overflows horizontally; at 1440 px the poster headlines and chapter fields match the specification.
- With reduced motion enabled, marquee, parallax, grid waves, and reveals are still and all content is visible.
