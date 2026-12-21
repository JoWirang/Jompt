---
title: Selene Vard Studio
sourceUrl: https://yolantabirkhane.com/
siteType: Portfolio
author: tole
tags: wedding-photography, editorial, moon, collage, showcase
---

# Selene Vard Studio

## Role

You are a front-end developer building the site of Selene Vard Studio, a fictional wedding and editorial photography studio. Build two connected views in one long page: first a full-screen black entrance built around a small moon, a scattered black-and-white photograph collage, and a cycling yes-or-no question; then a warm cream showcase index with a centred studio name, a numbered navigation rail down the left edge, a hero photograph with a curated-selection heading, four wedding entries with captions, an account of the photographer, two testimonials, an archive section, a stories section with four further entries, a closing invitation section, and a footer with section links and contact details. Every photograph is a labelled placeholder box in flat tones; no real photograph, logo artwork, video, or audio is loaded. There is no login, no signup, no pricing, no booking form, and no checkout anywhere in the build. Answering the entrance question is the only gesture that carries the reader from the black entrance into the cream showcase; everything after that is reading and scrolling.

## Goal

The page should feel like a threshold crossed at night and then a quiet, sunlit archive opened the next morning. The entrance is black, sparse, and slightly teasing: a moon, fragments of black-and-white photographs scattered without a grid, one line of capital letters, and a question that keeps changing its mind, with only two answers offered. The showcase that follows is warm cream and beige, orderly, and editorial, with the studio name set huge in an elegant high-contrast serif and small plain labels doing the quiet work of captions, numbers, and navigation. Photography carries the emotion; type carries the structure. Almost everything is black and white, so a single blue eye close-up lands as the one true colour accent in the whole piece. Motion, where it is recorded at all, is restrained and atmospheric rather than showy: content blocks settle their position over a short ease, the question cycles, and nothing bounces, spins for decoration, or hurries the reader.

## Rules

- Use only the fictional name, people, venues, places, publications, and copy in this prompt. Invent no further couples, venues, awards, prices, packages, dates, or contact details beyond the single example email in the footer.
- Keep the palette to the seven measured hex values in §1. Add no further hex anywhere, including shadows, borders, gradients, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the §8A motion table, which is built from rendered capture timings first, then measured stylesheet values. Where a timing is not recorded, keep the element settled or change it instantly; never invent a duration, delay, or easing.
- The entrance question cycles through exactly the three questions given, in order, and offers exactly two answers, "Yes" and "No". Answering "Yes" carries the reader into the showcase. The "No" answer never navigates anywhere.
- The numbered left-edge navigation lists exactly seven entries in the order given. Entries whose destinations were not recorded are inert text; do not invent pages for them.
- Four wedding entries appear in the showcase and four further entries in the stories section, with exactly the couples, venues, and captions given. Do not add a monthly archive, a favourites list, or further testimonials.
- No banner, consent prompt, popup, chat widget, login, signup, newsletter form, booking form, or checkout exists in this build.
- Placeholder boxes carry centred labels at partial opacity describing what would sit there, for example "Photograph: bride laughing in hard window light, black and white". Labels are part of the build, not captions beneath it.
- The single blue eye close-up is the only saturated colour photograph in the build. Every other photographic placeholder is black and white or warm neutral in tone.

# Replica Specification

## §1 Palette and type

A small measured palette carries the whole site, split between the black entrance and the cream showcase:

- `#000000` — true black, the ground of the full-screen entrance and the deepest text tone on cream.
- `#111` — soft black, raised panels and secondary dark surfaces against the entrance black.
- `#777` — mid grey, captions, numbers, and secondary labels on the cream ground.
- `#ecb3ad` — pale rose, the soft accent reserved for small highlights and quiet emphasis.
- `#faf8f2` — warm cream, the principal ground of the showcase, archive, and stories sections.
- `#FFFDFD` — near-white, the lightest ground and the text tone on the black entrance.
- `#00b2ff` — clear blue, used only inside the single blue eye close-up placeholder, never for interface elements.

Everything else is a colour word, never a further hex value. Beige bands, warm stone tones, and photographic greys are described in words only. Text is near-white on black in the entrance and black on warm cream in the showcase, with mid grey for captions and numbers. Sections alternate black, warm cream, and beige in long quiet bands; the entrance is the only fully black passage.

Type works in two voices. The display voice is a huge elegant high-contrast serif with fine hairlines and an italic variant, used very large for the studio name, large for section headings, and in outlined form for the giant entrance letters. The label voice is a small plain sans-serif in regular and medium weights for navigation, captions, numbers, press lines, and footer links, set in capitals with wide letter spacing for the entrance question and its answers. Body paragraphs in the about and testimonial passages sit between the two: modest sans-serif at a comfortable reading size with generous line height. Geometry is mostly square and photographic: straight-edged placeholder boxes, hairline rules, numbered labels, and little or no corner rounding anywhere.

## Entrance — the black threshold

The site opens on a full-screen black entrance. First there is only a small moon image centred on black, rendered as a labelled placeholder box reading "Moon: small pale disc on black". Then the entrance fills out into a scattered collage of black-and-white photographic placeholders arranged without a grid around a central moon — fragments at different sizes and heights, some cropped close, some showing figures at a distance, one of them the single blue eye close-up that carries the build's only saturated colour. Among the fragments sits one line of capital letters: "I CHOOSE THE RISK OF LOVING YOU". On a later return visit the entrance instead shows giant outlined serif letters spelling "SELENE" across the full screen with the small moon among them; build this as the alternate entrance state, with the name set as static outlined type at viewport scale.

At the centre of the collage, beneath the moon, stands the entrance prompt. One question at a time is shown in uppercase label type, cycling in order through three questions: "Have we met before?", "Do you want to see?", and "Is this the one?". Beneath the question stand exactly two answer buttons, "Yes" and "No", in the same uppercase label voice. Answering "Yes" carries the reader out of the black entrance and into the cream showcase below. The "No" button never navigates; hovering it swaps its text for a small moon image, as timed in §8A, and the question simply continues its cycle. A small header sits over the entrance: the studio name on one side and a single "Contact" link on the other, both in near-white, with no colour change recorded on hover. A small moon image also follows the pointer across both the entrance and the showcase as a custom cursor; its movement timing is given in §8A, and the ordinary pointer remains usable beneath it. The collage blocks themselves are not still: their positions settle with the short transform ease recorded in §8A, retriggering as the pointer moves and the page is explored, so the fragments feel loosely hung rather than pasted down.

## Press lines and playlist

Below the entrance, still on the dark ground before the showcase begins, stand two press lines in small label type. The first names the studio among the continent's leading wedding photographers for the coming year. The second records that the work has been shown by two fashion magazines, one from a northern capital and one from a southern harbour city; both magazines are named in the fictional copy as "Velour North" and "Harbour Mode". Beneath the press lines sits a playlist feature: the label "Mood Mixtape" beside the inert text link "Press Play". The link plays nothing and leads nowhere in this build; no audio element, player chrome, or track list accompanies it. The same press lines and playlist return later in the showcase, so the reader meets them twice — once as a promise at the threshold and once as a signature near the close.

## Showcase header and numbered navigation

The showcase opens on warm cream. The studio name "Selene Vard" stands centred at the top in the huge high-contrast serif, with a single "Contact" link at the top right in small label type. Down the left edge runs a numbered navigation rail: seven entries, each a small number followed by a label, in this order — "Enter", "Showcase", "Archive Signature", "Narratives", "Self-Portrait", "Mentoring", "Contact". The rail is quiet and vertical, reading like the contents page of an archive box. Only "Showcase" and "Narratives" correspond to sections in this build; the remaining entries are inert text whose destinations were not recorded, and no pages are invented for them. Hovering the studio name or the "Contact" link produces no obvious colour change, as recorded in §8A. The rail itself could not be hover-tested in the source observation, so it rests unchanged under the pointer.

## Showcase hero

Beneath the centred name stands a large hero photographic placeholder in black and white, labelled "Hero photograph: couple crossing a marble hall, motion blur on the dress". With it sits a heading announcing a hand-picked set of wedding photographs — a curated selection rather than a complete archive. Two quiet lines follow in smaller type. The first describes wedding photography in a documentary editorial style, carried by a quiet intensity. The second speaks of editorial structure with an untouched core: the day is shaped like a story but never staged into one. The hero passage is tall and unhurried, with generous cream space around the image and text, and it sets the terms for everything below: selection over completeness, structure over performance, feeling over polish. The press lines from the entrance return here in small type, with a third line added recording membership of a fictional wedding directory, "The Vow Index".

## Wedding entries

Four wedding entries follow, each a photographic placeholder or a small group of them with a caption naming the couple and the venue. They are presented as an index rather than a gallery grid: large images, small grey captions, long cream gaps between entries. The four entries, in order, are:

- "Mara and Ellis" at "Villa Lume", a villa on a southern island — caption describing a noon ceremony in white stone and hard shadow, the party spilling into a lemon grove by evening.
- "Celia and Andre" at "Hotel Aurelia", a palace hotel in a lakeside town — caption describing ballroom formality loosened by lake light, a first dance watched from a marble stair.
- "Josefa and Jonas" at "The Northern Opera House", in a northern capital — caption describing gilt, red seats, and a couple photographed like performers taking a bow they never rehearsed.
- "Tova and Jesse" at "The Old Sessions House", in a river capital — caption describing panelled rooms, tall windows, and a party that outlasted the building's dignity.

A fifth couple, "Theo and Ed", appears only inside image captions as a party photograph from the river capital; they have no entry of their own and none is invented for them. Captions stay factual and brief — names, venue, one line of atmosphere — in mid grey label type beneath each placeholder.

## About the photographer

An about passage follows, set as plain paragraphs on cream with a portrait placeholder beside or above them, labelled "Portrait: photographer backstage, camera lowered, watching". The copy tells a single arc. Photography came after close to twenty years performing in the circus, in a northern country and in a lake city across the ocean. The move felt natural; her father has spent his whole life in the circus. What began as something done for fun backstage became the work itself. Her eye goes to flawless surfaces and to flaws, to elegance and to disorder — to the shot worth framing and to the one taken a heartbeat later, once the camera has been forgotten. Part watcher, part provocateur: she lets things unfold and steps in only when direction could make a moment stranger, lovelier, or more playful — instinct first, always. The passage closes on a single line: one photograph can return you to a moment you never knew you had forgotten, a small journey through time, and that is why she does this work.

## Testimonials

Two testimonials stand beneath the about passage, set as quiet quoted paragraphs with small grey attributions. The first, from the fictional wedding directory "The Vow Index", describes a photographer based in a northern country whose editorial polish meets unfiltered documentary moments, and whose circus past gives her a sharp eye for contrast — light against shadow, structure against spontaneity — in work full of artistry and depth. The second, from a fictional wedding planner, "Maren L., wedding planner", values not just the finished photographs but the trust and teamwork behind them: the photographer thinking fast and always exactly where the moment needs her, working with her partner so smoothly and quietly that the day flows without interruption, trusted completely with couples and behind the scenes alike, and always genuinely excited to learn they will be part of a wedding. No star ratings, logos, or further testimonials accompany the two.

## Archive Signature

The archive section opens with the heading "Archive Signature" in large serif, followed by the sub-heading "Not everything is kept here". The section is a statement of selection: the archive is signed by what it refuses as much as by what it holds. A small group of black-and-white photographic placeholders stands beneath the headings with no captions, spaced widely on the cream ground, suggesting frames kept back from the main index. No counts, dates, or monthly lists accompany them; the section says its piece through the two headings and the restraint of the selection itself.

## The Narratives

The stories section opens with the heading "The Narratives" in large serif and the sub-heading "Whole stories, documentary and editorial". Two lines of small type follow: one about editorial structure held together with documentary spirit, and one about work built on contrast — light and shadow, guidance and observation held in balance. Four narrative entries follow, each a photographic placeholder with a caption naming the couple and venue, presented as full stories rather than single frames:

- "Josefa and Jonas" at "The Northern Opera House" — the whole day told from dressing room to final bow.
- "Mara and Ellis" at "Villa Lume" on the southern island — noon stone to lemon-grove evening, told in sequence.
- "Celia and Andre" at "Hotel Aurelia" in the lakeside town — ballroom, lake light, and the stair.
- "Lena-Marie and Daniel" at "Villa Serra", a villa above a river valley — a garden ceremony and a long table under string lights.

The section closes with the call-to-action heading "Ask About Your Wedding" in large serif. It is a heading only: no form, date picker, or address field follows it, and the example contact in the footer is the build's only contact detail.

## Love Made Manifest

The closing section opens with the heading "Love Made Manifest" in large serif. A line of small type invites the reader into the photographer's stream of consciousness — the notes, fragments, and frames that never become entries. Two inert text links follow, one to a fictional newsletter, "Letters from the Darkroom", and one to a fictional visual board, "The Manifest Board". A further line speaks of unlocking a visual manifest: a private board of references shared with couples before the day. The playlist feature returns at the foot of the section — "Mood Mixtape" beside the inert "Press Play" text — closing the loop opened at the entrance. Nothing in this section loads, plays, subscribes, or unlocks; every link is inert text.

## Footer

The footer is a quiet cream band ruled off by a hairline. It carries section links in small label type — "Legal", "Privacy Policy", and "Site Credit" — all inert text. A credit line names the fictional design studio "Plain Sight Studio". The example contact "hello@selenevard.example" appears in small grey type. Along the bottom runs the copyright line "© 2026 SELENE VARD STUDIO, All rights reserved" in small capitals. No newsletter field, social icons, address, or further small print accompany the footer.

## §8A Motion Table

Rendered capture evidence governs this table. At the wide size, 1906 animations started, and every one of them belonged to a single family: a 200 ms transform transition on the ease curve with no delay. Almost all of them — 1904 starts — ran on the entrance's content blocks, retriggering again and again as the pointer moved, hovered, and the page was explored, so the collage fragments continually re-settle their position in small increments rather than moving once and stopping. The remaining two starts ran on the moon cursor as it entered its hover state, on the same 200 ms ease. Eight of the content-block transitions were already running at first load. At the narrow size, no animations started at all, even though the entrance question and both answer buttons were present and reachable. No other duration, delay, or easing was rendered at either size: the entrance assembly, the question cycle, the giant outlined letters, section reveals on scroll, and slow image arrival were all observed in the source but carry no measured timing, and they stay "not recorded" below rather than borrowing the one measured value.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Content block settle | Load, pointer move, hover, scroll | Entrance collage blocks and content blocks | Block position settles by transform, retriggering repeatedly as the page is explored; eight already running at load | 200 ms | 0 ms | ease | not recorded |
| Moon cursor hover | Hover | Small moon cursor | Cursor transform settles as it enters its hover state | 200 ms | 0 ms | ease | not recorded |
| Entrance assembly | Load | Moon, then scattered collage | Small moon on black fills out into the collage around a central moon | not recorded | not recorded | not recorded | not recorded |
| Giant outlined name | Load, return visit | Outlined serif letters and moon | Full-screen outlined name stands as the alternate entrance | not recorded | not recorded | not recorded | not recorded |
| Question cycle | Time | Entrance question | Question wording cycles through the three questions in order | not recorded | not recorded | not recorded | not recorded |
| Answering Yes | Click | "Yes" button | Reader is carried from the entrance into the showcase | not recorded | not recorded | not recorded | not recorded |
| No-button swap | Hover | "No" button | Button text swaps for a small moon image; no navigation | not recorded | not recorded | not recorded | not recorded |
| Moon cursor follow | Pointer move | Small moon cursor | Moon image follows the pointer across entrance and showcase | not recorded | not recorded | not recorded | not recorded |
| Section reveal | Scroll | Showcase sections | Sections reveal as they are reached | not recorded | not recorded | not recorded | not recorded |
| Image arrival | Load | Showcase photographs | Images arrive slowly, blank cream showing while they load | not recorded | not recorded | not recorded | not recorded |
| Header link hover | Hover | Studio name and "Contact" link | No obvious colour change | not recorded | not recorded | not recorded | not recorded |
| Navigation rail hover | Hover | Numbered left-edge rail | Not hover-tested in the source observation; rests unchanged | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the entrance renders assembled with the collage settled, the question stands static on its first wording, content blocks and the moon cursor change position instantly with no 200 ms settle, the "No" button keeps its text, and every showcase section arrives settled.

## Responsive

Responsive behaviour was captured at two sizes only, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. At the wide size the entrance fills the viewport, the question and both answers sit at its centre, and the 200 ms ease content-block settle retriggers throughout exploration, with 1906 animation starts recorded. At the narrow size the entrance also fills the viewport and the question with its "Yes" and "No" answers is present and reachable, but no animations started there at all — no content-block settle and no moon-cursor motion was recorded at that size. The narrow layout itself was not visually verified beyond this evidence, so the stacking that follows is a build adaptation, not a claimed replica: at narrow width the collage fragments shrink and thin out around the central moon while the question and answers stay centred and tappable, the giant outlined name scales to the viewport width, the centred studio name wraps over two lines, the numbered rail becomes a horizontal row of small numbered labels above the hero, wedding and narrative entries run full-width one at a time in reading order, the about portrait stacks above its paragraphs, testimonials stack, and the footer links stack above the copyright line. Hover-only behaviour — the "No"-button moon swap and the moon cursor — does not occur at the narrow size. Nothing exists at one size that is absent at the other.

## What does not exist

- No banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; every photograph, the moon, and the portrait are labelled placeholder boxes in flat tones, and the playlist's "Press Play" is inert text.
- No login, signup, newsletter form, booking form, checkout, pricing, or packages; "Enter", "Archive Signature", "Self-Portrait", "Mentoring", the footer links, and the closing-section links are inert text.
- No monthly wedding archive, no favourites list, and no further testimonials beyond the two given; the fifth couple appears in captions only.
- No prices, metrics, star ratings, or named real publications, directories, platforms, or venues.
- No recorded hover colour change on the studio name or "Contact" link, and no navigation from the "No" answer.
- No further hex colours beyond the seven measured values, and no proprietary typeface names.

## Build

Build one long page in two movements: the black entrance — moon, scattered black-and-white collage with its single blue eye, capital line, cycling three-question prompt with "Yes" and "No" answers, alternate giant outlined-name state, small header, moon cursor — and the cream showcase — centred name, numbered seven-entry left rail, hero with curated-selection heading and its two quiet lines, returning press lines with the directory line, four wedding entries, about passage, two testimonials, archive section, narratives section with four entries and its call-to-action heading, closing manifest section with returning playlist, and the ruled footer. Use the seven measured hex values exactly as given and colour words for everything else. Set the name and headings in a huge elegant high-contrast serif with an italic variant, and navigation, captions, numbers, and labels in a small plain sans-serif, uppercase with wide letter spacing for the entrance prompt. Render every photograph, the moon, and the portrait as labelled placeholder boxes. Implement only the recorded motion: the 200 ms ease transform settle on content blocks, retriggering as the page is explored, and the same 200 ms ease on the moon cursor's hover state; where a timing is not recorded, keep the element settled or change it instantly. Honour reduced motion by rendering the entrance assembled, the question static on its first wording, and every section settled.

## Verify

Check that the entrance opens black with the small moon, fills into the scattered collage around a central moon with the capital line and the single blue eye, and cycles exactly the three questions in order above "Yes" and "No"; that collage blocks re-settle their position over 200 ms on the ease curve as the pointer moves; that "Yes" carries the reader into the cream showcase and "No" never navigates, swapping its text for a moon on hover; that the alternate entrance shows the giant outlined name; that the press lines and inert playlist appear at the threshold and return near the close; that the showcase centres the studio name with "Contact" at the top right and the numbered rail lists its seven entries in order; that the hero carries its heading and two quiet lines; that the four wedding entries, about passage, two testimonials, archive headings, four narrative entries with the call-to-action heading, closing manifest section, and footer all carry exactly their given copy including the example contact. At a narrow width, confirm the question and both answers remain centred and reachable, no settle motion runs, and everything stacks in reading order. Confirm no banner, form, price, invented entry, or extra hex colour appears anywhere.
