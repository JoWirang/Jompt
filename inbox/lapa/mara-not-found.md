---
title: Mara Not Found
sourceUrl: https://emilylonetto.com/
siteType: Portfolio
author: tole
tags: farewell, single-page, metrics, photo-collage, playful
---

# Mara Not Found

## Role

You are a front-end developer building a one-page farewell site for Mara Ellison, a fictional former community lead at Loopframe, an invented website-building platform, signing off after three and a half years with the company. The page is a single long scrolling document with no header, no navigation menu, and no internal sub-pages. Its only links are an email pill, three short social links, and a small studio credit in the closing block. The page opens directly on an enormous condensed headline with a bright blue pill, a cut-out portrait covered in hand-drawn marks, and a horizontal strip of photographs. Below that sit a short farewell statement, a thank-you letter to the team, a long two-column list of numbered life-and-work metrics and anecdotes with small photographs and scribbles interleaved, a dense photo collage, and a closing block set on a black-and-white checkerboard. Add nothing beyond this specification: no navigation bar, no about page, no services grid, no contact form, no newsletter block, no footer columns, and no second page.

## Goal

One self-contained page that reads like a love letter pinned to a studio wall: an off-white ground, black type, bright sky blue, hot pink, soft peach, and a great many multicolour photographs, all held together by enormous condensed uppercase display type, small plain body text, and handwritten-style scribble annotations. The tone is playful and grateful rather than corporate — the headline borrows the language of a missing-page error, the metrics count jokes alongside achievements, and the closing block announces that a new chapter is loading. Motion is deliberately slight and exact where it was measured: small eyebrow-style links ease their colour over 300 ms, and the closing social links turn hot pink over 200 ms. Everything else rests in its final readable state; where a duration was not recorded, do not invent one. Every photograph is a labelled placeholder panel, because no real photography is embedded. Load nothing external and play no audio.

## Rules

- Use only the fictional person, company, colleagues, places, numbers, and copy written in this prompt. Do not substitute real names, real companies, or real social handles anywhere.
- Keep the palette to the measured colours listed in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, and the checkerboard. Photographic colour inside placeholder panels is described in words on the label and suggested only by mixing the measured colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state with no invented timing — in particular, do not invent a load fade, a scroll reveal, or a marquee for the photo strip.
- Respect reduced-motion preferences: when reduced motion is requested, every element is simply present and readable, and hover colour changes apply instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@mara-ellison.example. The three social links are inert text links pointing at .example addresses.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: cut-out portrait of Mara laughing, pink scribbled star over one eye".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- Hand-drawn marks — stars, hearts, arrows, underlines, circles — are drawn as inline SVG strokes in the measured pink and blue, slightly wobbly, never as emoji and never as a tidy icon set.

# Replica Specification

## §1 Palette and type

Measured colours, and only these hex values:

- Off-white #fafafa: the page ground from the hero down to the collage.
- White #fff: the light squares of the closing checkerboard, the text on the blue pill, and the fill of the email pill.
- Black #000: all primary type, the dark squares of the checkerboard, hairline rules between metric rows, and the outline of the email pill.
- Bright sky blue #0f87ff: the hero pill carrying the error-code label, and occasional hand-drawn arrows and underlines.
- Hot pink #ff0062: the scribbled star over the portrait, hearts, circles around metric numbers, and the hover colour of the closing social links.
- Soft pink #ff98c7: gentler scribbles, tape-like accents on placeholder panels, and secondary annotation strokes.
- Soft peach #ffdede: quiet tinted panels behind a few anecdote blocks and some placeholder fills.
- Pale yellow #fff25d: highlighter-style swipes behind single words in the farewell statement and the team letter.
- Warm grey #888680: small captions, the studio credit, and other quiet secondary text on the off-white ground.

The colour inside each photograph — office parties, conference stages, group selfies, city skylines, cakes, costumes — is photographic and is described in words on the placeholder label; do not introduce extra hues to paint it. If a panel needs a tonal field behind its label, mix the measured colours above at partial opacity so neighbouring panels read as distinct tones, and let the label carry the colour story.

Typography by character only, never by name. Three voices share the page. First, an enormous condensed sans-serif in uppercase for display headings: tight letter-spacing, very large relative to the viewport, stacked in short lines, used for the hero headline, the farewell statement, the section headings, and the closing lines. Second, a monospace-style face for body text, labels, metric descriptions, and the playful code line: small, even, typewriter-like, with comfortable line-height. Third, a plain neutral sans-serif for the longer paragraph text of the team letter and the anecdotes: small and quiet so the display type and the photographs do the shouting. Handwritten-style marks appear only as drawn scribbles and short annotations, never as a text face for paragraphs. Corners are mostly square; the hero pill and the email pill are fully rounded, and placeholder panels keep sharp corners like printed photographs taped to a wall.

## Hero

The page opens with no header and no menu, directly on the hero. Across the top, in the enormous condensed uppercase display face, sits the headline "MARA NOT FOUND", set so large that it nearly fills the width of the viewport, black on the off-white ground. Tucked against the headline, overlapping its baseline like a sticker, is a bright sky blue pill, fully rounded, carrying the white label "404" in the monospace voice. The joke is the whole premise: the person has left the building, and the page is her error message.

Below and slightly overlapping the headline sits a cut-out portrait placeholder panel — a tall panel labelled as a cut-out photograph of Mara laughing against a plain backdrop, edges following her silhouette rather than a rectangle. Over her face, drawn in hot pink SVG strokes, is a loose scribbled star, the kind drawn in one fast gesture, and beside her shoulder a hand-drawn heart outline, also in hot pink, with a small soft-pink arrow curving from the heart toward the headline. The portrait is the only large figure on the page; everything after it is text, numbers, and smaller photographs.

Under the portrait runs a horizontal photo strip: a single row of small rectangular placeholder panels, edge to edge with narrow gaps, each labelled with a different scene — a team dinner, a conference stage, a whiteboard covered in sticky notes, a rooftop at sunset, a costume party, a desk buried in stickers. The strip reads as a film strip of the years being farewelled. It is static; no scrolling or marquee motion was recorded for it, so it simply sits in place, and on narrow screens the panels wrap or shrink rather than sliding.

## Farewell statement

Beneath the strip, a short statement block. First the display line "END OF AN ERA." in the condensed uppercase face, large but clearly smaller than the hero headline. Under it, a paragraph in the monospace voice, paraphrased in spirit as follows: after three and a half years, roughly a million content entries, a few chaotic rebrands, and more sync meetings than any human should endure, Mara is signing off — but not before building one final site, a playful love letter to the community, the teammates, and the projects that made the years what they were. One or two words in the paragraph carry a pale yellow highlighter swipe behind them. A small hot-pink underline, hand-drawn and slightly uneven, sits under the phrase about signing off. The block is left-aligned with generous white space around it; nothing else competes with it.

## Team letter

Next, a thank-you letter to the team, set in the plain sans-serif paragraph voice at a modest reading size, in a column narrower than the full page width so it feels like a letter rather than a banner. Its content, in Mara's voice: thank you for backing every wild idea, for the late-night documents, for every time curiosity won over ego. She is grateful for what the years taught her — the value of heart-led work, of building with purpose, and of laughing through the chaos. She arrived hoping to grow a community, and walked away having gained one. A soft-pink scribbled circle loops around the final sentence. There is no heading on this block beyond, optionally, a small monospace eyebrow label such as "a note to the team"; the letter itself carries the section. Small eyebrow-style links of this kind are the elements whose colour transition was measured in rendered capture, easing over 300 ms when hovered.

## Memories and the metrics that matter

A section heading in the condensed display face reads "Memories", followed by a second display heading, "Moments I Wish I Could Embed Forever". Beneath them sits a playful code line in the monospace voice, styled like a snippet from a script: a tiny goodbye function that returns a heart. Write it as invented code text, for example a function named sayGoodbye that returns a heart symbol, set on its own line with a soft peach tint behind it. It is decoration, not a working control.

Then the heading "Never forget the metrics that matter", again in the display face, introduces the heart of the page: a long list of numbered metrics and anecdotes arranged in two columns on wide screens. Each metric row pairs a large number — set in the condensed display face, black, sometimes circled in hot pink or underlined in sky blue — with a short description in the monospace voice. Hairline black rules separate rows. Small placeholder photo panels and hand-drawn marks are interleaved between rows at irregular intervals, so the list feels like a scrapbook rather than a dashboard. The metrics, as invented data with their descriptions, are:

- 1000% — growth in self-belief, comfort with chaos, and love for the community, all at once.
- 400,000+ — messages sent in the team chat, most of them before coffee.
- 380,000+ — people in the community reached across every platform.
- 1800+ — agency partners welcomed, cheered on, and celebrated.
- 500+ — community gatherings backed, attended, or applauded from the back row.
- 250+ — mentions of the team's three-word motto, "ship it kindly".
- 200+ — so-called quick syncs that ran anything but quick.
- 100+ — tours of the studio office given to visitors, interns, and one lost courier.
- 57 — live streams hosted, only two of them from a cupboard.
- 14 — team offsites planned on too much schedule and too little sleep.
- 12 — printed photos of the office mascot, a cardboard penguin named Biscuit, tucked around the building.
- 2 — team takeovers that brought wonderful new teammates aboard.
- 1 — a partner programme built from scratch and warmly received.
- 6 — rewrites of one deck on the eve of a keynote.
- 2 — attempts to recruit a famously unavailable film star to the community summit.
- 1 — a hacked social account, finger guns and all.
- 1 — a coffee spilled down a shirt moments before stepping on stage.
- 1 — a career chapter to stay proud of.
- ∞ — times the team said they were only just beginning.

Between the metrics, at irregular points, sit five short anecdote blocks in the plain paragraph voice, each on a soft peach or plain off-white field with a small scribble beside it. Their invented content: taking a community programme from first sketch to a global launch, powered by celebration and more spreadsheets than anyone admits; a dare issued during the big game that turned into one all-nighter, two new sites, five-plus hours of filming, and twenty-two expensed bags of a film star's coffee brand; building a programme from nothing alongside brilliant colleagues, then planning a whole summit in eight weeks with four named fictional teammates — Priya, June, Marta, and Theo; meetings booked to talk go-to-market strategy that turned into horoscope readings, calendar puzzles, and a debate over whether a pop star counts as business-to-business; and four conferences in a row around the world, plus a television bought late at night in a strange city in case the venue lacked one. Keep the anecdotes warm, specific, and clearly fictional; no real people, brands, or events are named.

## Photo collage

After the metrics, the page gives itself over to photographs: a dense collage of placeholder panels in a tight grid, many columns wide on desktop, panels of varying heights packed with narrow gaps, like a contact sheet or a bedroom wall. Each panel is labelled with a scene — group selfies, stage talks, workshop tables, city skylines, birthday cakes, matching jumpers, a dog in a bandana, a whiteboard of in-jokes. Hand-drawn marks in hot pink, soft pink, and sky blue are scattered over the grid: stars, hearts, arrows pointing at particular panels, a circle around one face. There is no caption column and no filtering; the collage is abundance for its own sake, the visual equivalent of emptying a camera roll onto the page. Panels are static placeholders; no hover zoom or lightbox behaviour was recorded, so none is built.

## Closing checkerboard block

The page ends on a full-bleed block whose background is a black-and-white checkerboard, drawn with the measured black and white only, squares large enough to read as a chequered flag rather than a texture. Centred on it, in the condensed display face, sit two headings: "Until we meet again." and, below it, "New chapter loading soOn", keeping that playful mixed casing exactly, with the capital O suggesting a loading spinner caught mid-turn. Under the headings, a short line in the monospace voice invites the reader to stay tuned and to keep building a web worth loving. Text on the checkerboard sits on whichever squares it crosses, so give the headings and line a solid off-white or white backing panel, or set them in a field where the contrast holds; the effect should stay bold and legible, never muddy.

Below the line sits the email pill: a fully rounded white pill with a black outline carrying the monospace label "email me", linking to hello@mara-ellison.example. Beside or beneath it, three short social links in the monospace voice — "X", "IG", and "LI" — pointing at .example addresses. Hovering these social links turns them hot pink over 200 ms, the one hover behaviour confirmed both in measured stylesheet values and in observation. At the very bottom, in small warm-grey monospace text, a studio credit line reads along the lines of "Made with Loopframe by Studio Nocturne" and a copyright line "© 2026 Mara Ellison". The checkerboard runs to the bottom edge of the page; there is no footer beyond this block.

## §8A Motion Table

Motion on this page is slight. Rendered capture at desktop size recorded six animation starts, every one of them the same event: a colour transition on a small eyebrow-style link, 300 ms, easing cubic-bezier(0.16, 1, 0.3, 1), fired during the hover pass, with opacity and transform constant throughout. At mobile size no animation started at all. The remaining rows come from measured stylesheet values and from observation without measured timing; anything not measured is marked not recorded and rests in its final state.

| Trigger | Element | Effect | Duration | Delay | Easing | Status |
|---|---|---|---|---|---|---|
| Hover | Eyebrow-style small links (monospace labels) | Colour eases to its hover colour; opacity and transform unchanged | 300 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture: six starts at desktop size, all this transition |
| Hover | Closing social links "X", "IG", "LI" | Link colour turns hot pink #ff0062 | 200 ms | 0 ms | cubic-bezier(.19, 1, .22, 1) | Measured stylesheet value; hover colour change observed |
| Hover | "email me" pill button | Colour, background colour, and border colour are transitioned in the stylesheet; no visible change was observed on hover | 300 ms | 0 ms | cubic-bezier(.19, 1, .22, 1) | Measured stylesheet value; build may carry the transition, but the resting and hover states look the same |
| On load | Page content | Content was observed to fade in after a brief blank screen | not recorded | not recorded | not recorded | Observed only; no measured values, so the build shows content directly |
| Scroll | Metric rows and photographs | Rows and photos were observed to reveal while scrolling | not recorded | not recorded | not recorded | Observed only; no measured values, so the build shows them statically in place |
| On load (reload) | Page | No loader or intro sequence on reload | not recorded | not recorded | not recorded | Observed only |
| Any | Photo strip and collage panels | No marquee, zoom, or lightbox motion | not recorded | not recorded | not recorded | Nothing recorded; panels are static |

No keyframe animation belongs to any element on the page: the single measured keyframe rule in the stylesheet drives a spinner element that does not exist in the page, so it is not built. There is no parallax, no pinned sequence, no scroll-jacking, and no automatic playback of anything. With reduced motion requested, the two hover colour changes apply instantly and everything else is unchanged, since everything else is already still.

## Responsive

The page was captured rendered at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844. At desktop size the document is very tall — roughly fifteen thousand pixels of scrolling — with the metrics in two columns and the collage in a wide grid. At mobile size the document rendered noticeably shorter, roughly ten and a half thousand pixels, and no animation fired during the mobile pass; the detailed mobile arrangement of individual sections was not recorded beyond that. Build responsively and honestly from the structure: the enormous headline scales down with the viewport while staying uppercase and condensed; the portrait and photo strip stack and wrap; the two metric columns collapse to a single column with the number above or beside its description; the collage grid reduces its column count while keeping panels packed; and the closing checkerboard, headings, email pill, and social links centre and stack. There is no mobile menu to reproduce, because there is no navigation at any size. Do not claim any specific breakpoint behaviour beyond this stacking; exact breakpoint values were not recorded.

## What does not exist

- No header, navigation menu, or mobile menu at any viewport size.
- No internal sub-pages; the site is one page, and the only outward links are the email pill, the three social links, and the studio credit.
- No contact form, newsletter signup, search field, or any input element.
- No video, canvas, or embedded frame content anywhere on the page.
- No lightbox, gallery filter, carousel controls, or hover zoom on the photographs.
- No loader, intro gate, or enter button; content is simply there, and a reload shows the page directly.
- No consent or cookie banner, popup, award badge, or chat widget.
- No footer columns, sitemap, or legal links beyond the studio credit and copyright line inside the closing block.
- No real photography: every image is a labelled placeholder panel, and no image carries meaningful alternative text beyond its placeholder label.

## Build

Build one self-contained page with no external assets, fonts, scripts, or images. Structure it in order: hero with headline, blue "404" pill, cut-out portrait placeholder with pink scribbled star and heart, and the horizontal photo strip; the farewell statement; the team letter; the Memories headings with the playful code line; the metrics list in two columns with interleaved placeholder panels, scribbles, and the five anecdote blocks; the dense photo collage; and the closing checkerboard block with its two headings, invitation line, "email me" pill, "X" / "IG" / "LI" social links, studio credit, and copyright line. Use only the nine measured hex values in the palette section, mixing them at partial opacity for placeholder tones and never introducing another colour. Set display headings in a condensed uppercase sans-serif character, labels and metric descriptions in a monospace character, and letter and anecdote paragraphs in a plain sans-serif character; name no proprietary typeface. Draw every scribble — stars, hearts, arrows, underlines, circles, highlighter swipes — as inline SVG strokes in the measured pink, soft pink, blue, and pale yellow. Implement exactly the motion in the table: eyebrow-link colour easing over 300 ms with cubic-bezier(0.16, 1, 0.3, 1), social-link colour to hot pink over 200 ms with cubic-bezier(.19, 1, .22, 1), and optionally the email pill's 300 ms colour transitions with identical resting and hover appearance. Everything else is static and present on first paint. All links resolve to in-page anchors or .example addresses, with hello@mara-ellison.example as the contact address.

## Verify

- The headline reads "MARA NOT FOUND" with a sky-blue pill labelled "404" overlapping it, and no header or menu appears above it.
- The portrait placeholder carries a hot-pink scribbled star and heart, and a static horizontal photo strip sits beneath it.
- The farewell statement, team letter, Memories headings, code line, and all nineteen metrics with their anecdotes appear in order, in two columns on desktop and one column on mobile.
- The collage is a dense packed grid of labelled placeholder panels with scattered hand-drawn marks and no lightbox or filtering.
- The closing block is a black-and-white checkerboard carrying "Until we meet again.", "New chapter loading soOn" with its mixed casing, the "email me" pill, and the "X", "IG", and "LI" links.
- Hovering an eyebrow-style link eases its colour over 300 ms; hovering a social link turns it hot pink over 200 ms; nothing else moves, fades, slides, or autoplays.
- Only the nine measured hex values appear anywhere in the build, including shadows, borders, and placeholder fills.
- No real person, company, or handle is named; every link ends in .example or points in-page, and no consent or cookie banner exists.
- With reduced motion requested, the page is fully readable at once and hover changes apply instantly.
