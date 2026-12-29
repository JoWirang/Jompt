---
title: Puddle Club Pocket Guide for Parents
sourceUrl: https://maggie-app.com
siteType: Landing Page
author: tole
tags: parenting app, local activities, playful landing, pastel, mobile app
---

# Puddle Club Pocket Guide for Parents

## Role

You are a front-end builder recreating a playful, single-page marketing site for a fictional free mobile app that helps parents and carers find nearby, no-cost activities for young children. Build the page as a faithful design replica in structure, colour, typography character, spacing rhythm and motion, while using only the fictional brand, people, places and copy given in this specification. Every photograph, phone screen, illustration and sticker is a clearly labelled placeholder box; do not hotlink, generate or invent real imagery, and do not add accounts, search, maps, booking, payments or any working app functionality behind the marketing page.

## Goal

The finished page should feel like a cheerful pocket guide that has been tipped out onto a kitchen table: deep teal ink on warm cream, candy pastel panels, enormous rounded uppercase headlines, handwritten margin notes, tilted photo tiles, phone-screen placeholders and a scatter of small everyday-object stickers. A visitor should understand within one screen that the fictional app finds free local things to do with small children, feel the joke about how fast a toddler can undo a tidy room, see how the app screens look, absorb the mission of lightening the mental load of parenting, meet the two fictional founders in a short story block, and reach a final download call to action without ever hitting a form, a price or a sign-up wall.

## Rules

- Use only the fictional name Puddle Club and the fictional copy below. Do not use any real brand, product, person, place, store, social handle or domain name anywhere in the build.
- Contact and outbound placeholders use the reserved `.example` suffix only, for example `hello@puddleclub.example` and `https://puddleclub.example/download`. Never link to a real app store or social network.
- All media are labelled placeholder boxes with a short caption inside, such as `[Photo placeholder: toddler on a park slide]`, `[Phone screen placeholder: activity list]` and `[Sticker placeholder: banana]`. Keep the aspect ratios and tilts described; do not substitute stock photography.
- The app is described as free. Do not invent prices, subscriptions, ratings, download counts, press logos, testimonials with real-sounding names, or a live activity database.
- Do not build a cookie banner, consent dialog, newsletter popup, geolocation prompt, chat widget or age gate. None of those belong in the replica.
- Keep the page to one scrolling landing page with in-page anchors for the navigation labels. Secondary destinations named in the header and footer are plain placeholder links to `.example` addresses, not extra built pages.
- Motion must follow the Motion Table in §8A. Where the table says "not recorded", use a plain, instant state change rather than inventing a duration.
- Respect `prefers-reduced-motion`: disable entrance travel, sticker drift and hover lift, and show every element in its final position immediately.

# Replica Specification

## §1 Palette and type

Measured homepage colours, recomputed from the homepage document and its own inline styles only, are limited to the following seven values in this specification. Deep teal `#03594d` is the ink, the header text, the outline colour and the dark panel colour; it appears far more often than any other colour and should carry almost all text. Warm cream `#f9f8f4` is the page background. Mint green `#82eda6` is the primary cheerful panel and button-adjacent accent. Pale lemon `#ffff94` is a highlighter panel behind big claims. Soft pink `#fccddc` and lilac `#f6bbfd` are secondary pastel panels and sticker fields. Powder blue `#aefbff` is the coolest accent, used sparingly for map-like and screen-adjacent tiles. Black appears only inside placeholder artwork outlines and tiny interface details; describe it in words rather than adding another hex value. Pastel panels sit flat on the cream with thin deep-teal outlines; there are no gradients, no glass effects, no drop-shadow cards in the modern SaaS sense, and no dark mode.

Typography has three voices. The display voice is a chunky, rounded, slightly condensed sans used in uppercase at very large sizes with tight line height around 80–90 percent and almost no letter spacing; individual words and even individual letters are stacked, staggered and occasionally rotated a degree or two, so headlines read like cut-out poster letters rather than tidy paragraphs. The text voice is a clean, neutral grotesque sans for navigation, body copy, captions and buttons, mostly sentence case, with small uppercase labels for navigation and section eyebrows. The third voice is a casual handwritten script used only for margin notes, checklist scrawls and small asides, always in deep teal and always slightly rotated. Do not name or load a proprietary typeface; choose freely available faces that match those three characters. Body text is left-aligned or centred depending on the block, never justified, and line lengths stay short.

Layout rhythm: a centred column with generous cream margins on desktop, full-bleed pastel bands for the big claim and mission sections, and content blocks that alternate between centred poster type and offset clusters of tilted tiles. Corners are mostly square on panels, gently rounded on phone placeholders and photo tiles, and fully pill-shaped only on small buttons and tags. Outlines are thin and consistent, like ink around a sticker.

## §2 Header

A slim header sits at the top of the cream page. On the left is the fictional wordmark "puddle club" in lowercase chunky display letters, deep teal, with a small round mint dot or splash mark as a labelled placeholder. On the right, four small uppercase navigation labels in the clean sans — "Questions", "About", "Add a venue" and "Contact" — spaced evenly, deep teal, no underline at rest. The header has no background panel, no shadow and no sticky behaviour is specified; it simply introduces the hero. On narrow screens the wordmark stays left and the labels compress into a single row of smaller text or a plain menu button placeholder; do not invent a slide-in drawer design beyond a simple stacked list.

## §3 Hero — meet the pocket guide

The hero opens with a greeting in enormous stacked display letters, roughly "meet puddle club", with the words broken across lines and individual letters offset vertically so the line feels hand-set. Beneath or beside it, a short centred statement in mixed display and text sizes reads: "Your pocket guide to getting through parenthood, one small outing at a time." The word "pocket" or "outing" may be picked out in the handwritten script for contrast. Two or three tall phone-screen placeholders stand in a row or slight fan below the statement, each a rounded rectangle with a thin teal outline and a caption inside: `[Phone screen placeholder: home feed of nearby activities]`, `[Phone screen placeholder: map with activity pins]` and `[Phone screen placeholder: activity detail with time and distance]`. A single download button placeholder sits under the phones, a dark teal pill with cream text reading "Download on the app store" and linking to `https://puddleclub.example/download`. Small sticker placeholders — a bottle, a banana, a tiny dress, an apple — peek from the edges of the hero at slight rotations. Nothing in the hero asks for an email address or a postcode.

## §4 The big claim

A full-bleed pastel band, lemon or mint, carries the page's loudest joke in stacked uppercase display type at poster size: "Find free, mood-saving activities faster than your toddler can empty the snack drawer." Break the sentence into short lines, alternate the alignment slightly, set the words "free" and "mood-saving" largest, and let one word, such as "drawer", drop into the handwritten script at a tilt, as if added afterwards. A small handwritten aside in a corner reads "you're welcome!" with an exclamation mark. The band is flat colour with a thin teal rule above and below, no photograph, no button. The humour is the design: keep the type huge, the line height tight and the margins confident.

## §5 What you can do — find activities nearby

A cream section headed in display type "With Puddle Club you can:" followed by one clear promise in large type, "find activities in your local area", with "local area" in script or underlined by a hand-drawn-style rule. Around the promise, arrange a loose cluster of tilted square photo placeholders with captions such as `[Photo placeholder: child on a swing]`, `[Photo placeholder: letter cards on a rug]`, `[Photo placeholder: wooden abacus]`, `[Photo placeholder: paddling pool]` and `[Photo placeholder: park path with prams]`, plus one larger square `[Map placeholder: neighbourhood pins and park shapes]` tile. Tiles have thin teal outlines, small rotations in alternating directions and uneven gaps, like prints pinned to a board. No filters, search box, distance slider or results list is built; the cluster itself communicates browsing. A short supporting line in the clean sans reads: "Parks, playgroups, story times and rainy-day ideas, gathered in one place so the morning plan takes minutes, not a group-chat investigation."

## §6 Mission — lighten the mental load

A pastel panel, pink or lilac, holds the mission statement in mixed display sizes: "Our app is on a mission to help lighten parents' mental load." Set "mission" and "mental load" largest, keep the rest smaller, and centre the block. Beneath it, one sentence in the clean sans: "Because making memories should not become another item on the to-do list." Around the panel edges, scatter a handwritten checklist as if scribbled on the page: "pack the drinks", "breakfast", "ballet class", "snaaacks", "pack the dummy", "mooore snacks", each item rotated slightly and paired with a tiny sticker placeholder. The checklist is decoration and storytelling, not an interactive to-do feature; items are not tickable. Keep the tone warm and self-deprecating rather than clinical, and do not add statistics, partner logos or health claims.

## §7 Story — two friends and one big idea

A cream section tells the origin in a few short beats. An eyebrow or opening line in the clean sans reads: "Puddle Club started with two friends, a kitchen table, and one big idea:" followed by the display headline "parenting should feel lighter", with "lighter" largest and possibly in mint or outlined teal. A paragraph follows: "It is for every parent who has ever felt overwhelmed, isolated, or simply out of ideas by nine in the morning." Beside or below the text sits a wide photo placeholder captioned `[Photo placeholder: the two fictional founders laughing at a kitchen table]`, tilted very slightly, with a handwritten caption such as "us, before the snack drawer incident". A text link "Read more about our story" points to `https://puddleclub.example/about`. The founders are fictional and unnamed in the build; do not add biographies, job titles, investor names or a timeline.

## §8 Coverage count and final call to action

A centred block announces scale without inventing a precise database figure in the replica copy: the display line "More than a pocketful" sits above the sentence "of free activities and child-friendly parks, gathered suburb by suburb." If a number is shown at all, render it as a labelled placeholder such as `[Count placeholder]` rather than a fabricated total. The reassurance line "Puddle Club has you covered" appears in display type, followed by the closing joke "turn chaos into chuckles" with "chuckles" in script. The download button placeholder from the hero repeats here, same dark teal pill, same `.example` destination, so the page ends on the same single action it began with. No email capture, waitlist form or referral mechanic is added.

## §8A Motion Table

Evidence priority used for this table: rendered capture first, then measured styles, then script literals, then general impression. Anything not observed is marked "not recorded" and must not be given an invented duration. | Trigger | Element | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---:|---|---|---|
| Page load | Hero greeting letters and stacked headline words | Rise a short distance into place while fading from near-transparent to fully opaque, letter by letter | 1550 ms | Staggered in small steps, with the main hero sequence beginning after roughly 3000–3600 ms | Spring-like ease-out sampled as a long linear curve; settle gently, no hard bounce | Rendered |
| Page load | Hero statement and supporting lines | Fade and rise into place after the greeting | 650–720 ms | About 3500–3600 ms | Soft ease-out | Rendered |
| Page load, then scroll | Phone-screen and photo tiles | Fade in while travelling upward into their tilted resting positions | 890 ms | First tiles at about 4000–4300 ms on load; later tiles with no added delay when scrolled into view | Linear in the rendered timing, with the travel itself providing the softness | Rendered |
| Scroll into view | Section headline words, checklist scrawls and small blocks | Short fade-and-rise reveal, one word or item after another | 400 ms | 75 ms stagger steps (0, 75, 150, 225, 300, 375 ms and onward) | Spring-like ease-out | Rendered |
| Scroll / load | One large rising background element | Very slow upward drift across the section | 10000 ms | 0 ms | Linear | Rendered |
| Hover | Photo tiles, sticker placeholders and small interactive elements | Slight lift, scale or rotation settle with a playful overshoot | 300–400 ms | 0 ms | Overshoot curves equivalent to cubic-bezier(0.15, 0.45, 0.15, 1.35); a stronger variant equivalent to cubic-bezier(0.68, -0.6, 0.32, 1.6) appears on a few elements | Rendered, corroborated by script literals |
| Hover | Navigation labels and download button | Colour or underline state change | not recorded | not recorded | not recorded | Not observed as a timed animation |
| Tap / click | Download button and navigation links | Plain link activation; no timed press animation specified | not recorded | not recorded | not recorded | Not observed |
| Route change | Whole page | Circular-mask page transition with a spring settle | 500 ms | 0 ms | Spring, ease equivalent to cubic-bezier(0.27, 0, 0.51, 1) | Script literal only; not rendered in this single-page replica, so omit unless secondary pages are ever built |
| Ambient loop | Stickers and checklist items | No continuous looping animation is specified; items rest at their tilts after entering | not recorded | not recorded | not recorded | Not observed |

Entrance states before animation are near-transparent and offset downward — headline letters by roughly a line-height fraction, tiles by a larger travel — and every animated element ends fully opaque at its described resting position and tilt. Animations run once, not in a loop. On narrow screens the same durations apply, with fewer letters animating at once because the headlines stack more narrowly; the hero statement reveal there measured 1000 ms after about 3300 ms. Do not shorten the long hero delays into an instant load: the greeting, statement and first tiles arriving in sequence over the first few seconds is part of the character, but content must never be permanently hidden if animation is disabled.

## §9 Footer

The footer is a deep teal band or a cream strip with a teal rule, kept deliberately small. It contains the lowercase wordmark again, a copyright line reading "© 2026 Puddle Club", a single uppercase link "Policies" pointing to `https://puddleclub.example/policies`, the download button placeholder once more if space allows, and two plain text social placeholders labelled "Instagram" and "TikTok" linking to `https://puddleclub.example/social`. No address, phone number, company registration, newsletter field or sitemap columns are included. The footer closes the page quietly after the loud sections above it.

## Responsive

Measured breakpoints divide the page into three bands: up to about 810px, from about 810px to about 1440px, and 1440px and above, with a further adjustment inside the middle band around 1200px. On desktop the hero greeting and the big claim use the full width, phone placeholders stand three across, photo tiles form a wide scattered cluster and the mission checklist items sit around the panel edges. In the middle band the same composition holds with smaller display type and tighter tile gaps. On narrow screens everything stacks in reading order — wordmark and navigation, greeting, statement, one phone placeholder at a time or a shrunken row, download button, big claim, promise and tiles in two columns, mission panel with checklist items above and below rather than beside, story text then photo, coverage block, final button, footer. Display type scales down but stays uppercase, tight and stacked; rotations on tiles and stickers reduce slightly so nothing clips the viewport edge, and horizontal scrolling must never occur. Touch targets for navigation and the download button stay comfortably tappable, and hover-only effects must not hide any content on touch devices.

## What does not exist

There is no working activity search, map, filter, account, login, booking, payment, subscription, review system, comment thread, blog, press page, careers page, venue dashboard or admin area in this replica. There are no real photographs, real phone screenshots, real app-store badges, real social feeds, real founder names, real suburb names, real activity listings, prices, ratings or download statistics. There is no cookie banner, consent dialog, newsletter popup, geolocation prompt, chat bubble, countdown timer, carousel control, video player or audio. Secondary pages named in the header and footer are placeholder links only and are not built. If a detail is not described in this specification, leave it out rather than inventing it.

## Build

Build one static landing page with semantic landmarks: a header, a main element containing the hero, big claim, nearby-activities, mission, story and coverage sections in that order, and a footer. Use the seven measured colours in §1 and no others except black described in words for tiny outlines. Set display headlines in a chunky rounded uppercase sans with tight line height, body copy in a clean grotesque sans, and asides in a casual handwritten script; do not name proprietary typefaces in code comments or visible text. Every image position is a labelled placeholder box with its caption visible, the correct aspect ratio, a thin teal outline and the specified tilt. All links use `.example` destinations, and the only repeated call to action is the download button placeholder. Implement motion exactly as the §8A table states, honour `prefers-reduced-motion`, keep focus states visible in deep teal, give every placeholder an accessible label, and ensure the page is fully readable with animations disabled and with placeholder boxes empty of any real imagery.

## Verify

Check the finished page at a wide desktop width, a middle width and a narrow phone width. Confirm the header shows only the wordmark and four labels; the hero greeting, statement, three phone placeholders and download button appear before any other section; the big claim band is flat pastel with stacked poster type and the handwritten aside; the nearby section shows the promise plus tilted photo and map placeholders with captions; the mission panel carries the checklist scrawls as decoration; the story block names no real people; the coverage block invents no precise total; and the footer is small with a policies link and `.example` destinations throughout. Search the build for any real brand or domain wording outside the source reference, any non-`.example` external link, any price, and any colour value beyond the seven measured ones, and remove anything found. Finally, replay the entrance and scroll motion against the §8A table, confirm reduced-motion shows the final layout immediately, and confirm no banner, popup or prompt of any kind appears.
