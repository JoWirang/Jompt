---
title: Marmalade Peel Sticker Kit
sourceUrl: https://www.sandstudio.shop/
siteType: Shopping & Retail
author: tole
tags: sticker-kit, floating-stickers, bento-grid, manifesto, pastel-cards
---

# Marmalade Peel Sticker Kit

## Role

You are a front-end developer building a one-page product promo for a fictional design studio and its first sticker kit. The studio is called Peel Parade, the kit is the Confetti Corner Sticker Kit, and every name, price, playlist, line of copy, and sticker slogan on the page is invented for this build. The page is a single scrolling sheet with five movements: a slim top bar, a centred hero where ten bright sticker shapes float around a product pack, a bento grid of five pastel cards introduced by a wide letter-spaced heading, one enormous manifesto sentence that darkens as the reader scrolls, and a dark footer with social labels and a vinyl-record playlist card. There is no second page, no checkout flow, no account area, and no form. Purchase links are inert labelled links pointing to .example addresses. Add nothing beyond this specification: no pricing table, no size picker, no quantity stepper, no review section, no newsletter field, no chat widget, and no banner of any kind.

## Goal

The page should feel like opening a cheerful envelope on a clean white desk. The ground is plain white described in words, the ink is a warm near-black, the cards are soft pastel fields in tan, peach, pale green, and pale blue with one pink-red accent, and the stickers themselves carry the loud colours — pink, flame orange, bright blue, green, and yellow — as flat shapes with short labels. Type is a clean rounded sans throughout, with a small eyebrow line over a large product name in the hero, wide letter-spaced small-caps section headings, and a huge light manifesto line that begins pale grey and fills in dark phrase by phrase as the page scrolls. Motion is springy and brief: the hero text, the product pack, and the ten stickers arrive on load with staggered spring entrances at the measured durations in the motion table, text spans in the lower sections fade and rise as they enter view, and card-like containers tilt very slightly on hover. Everything else rests still. All photography and sticker artwork are labelled placeholder boxes and plain named-colour shapes; nothing external is loaded, no audio plays, and no real brand, person, product, or slogan is referenced anywhere.

## Rules

- Use only the fictional studio name, product name, price, playlist name, sticker labels, and copy written in this prompt. Never substitute a real studio, shop, product, or person.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, and sticker shapes. Pure white, pure black, bright blue, yellow, and green are described in words only and rendered as named colours or opacity mixes of the measured colours.
- Motion must follow the measured and rendered values in the motion table. Rendered timings take priority, then measured stylesheet and site-data values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the manifesto colour fill, the custom cursor change, link hovers, or any continuous sticker bobbing.
- No sticker loops forever. Every recorded entrance runs once and settles; do not add an infinite bobbing, floating, spinning, or pulsing loop to the stickers, the vinyl card, or anything else.
- Respect reduced-motion preferences: when reduced motion is requested, every entrance, reveal, and hover transform is removed, the manifesto renders fully dark, and all content rests in its final readable state.
- All links point to in-page anchors or to addresses ending in .example. The studio link points to studio.peelparade.example, the purchase links point to shop.peelparade.example, and the contact address is hello@peelparade.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: product pack photograph, front of envelope".
- No banner, popup, discount prompt, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, in any language, and no small floating consent icon either.
- There is no form anywhere on the page: no email input, no search field, no checkout fields.
- Use the default cursor. A custom cursor existed on the reference page, but its timing was not recorded and it is not built here.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Warm ink #2b2926: headings, body text, the dark footer ground, and the darkest state of the manifesto line.
- Warm off-white #f3f1ee: quiet panel fields, the checklist card ground, and soft backing panels behind placeholder imagery.
- Tan #c6b3a2: the beige card field, sticker outlines where a soft edge is wanted, and muted decorative shapes.
- Pink-red #ea4467: the loudest card accent, the heart sticker, and small emphasis marks such as checklist ticks.
- Pale peach #ffe5d8: one bento card field and warm backing panels in the hero.
- Pale green #e7fec7: one bento card field and the globe sticker's land shapes at partial opacity.
- Pale blue #e2eeff: one bento card field and the oval sticker's field.

The page ground is plain white and the hero pill link is plain black; both are described in words and never given a hex value in this build. Bright sticker colours beyond the list — flame orange, saturated blue, grass green, and sunny yellow — appear only as named colours in shape fills described in words, or as opacity mixes of pink-red, pale blue, and pale green, never as new hex values. The manifesto line starts as pale grey, mixed from warm ink at low opacity over white, and fills toward full warm ink as the reader scrolls. Cards have generously rounded corners, around twenty-four pixels, and sit on the white ground with a wide sixteen-pixel gap between them; shadows, if any, are extremely soft and mixed from warm ink at low opacity. The hero pill link is fully rounded. Sticker shapes are circular, oval, or die-cut silhouettes with a thin white edge described in words, like real stickers with a peel border.

Typography by character only, never by name. Everything is set in one clean, rounded, friendly sans-serif family character: headings bold and tight, body text small and plain with comfortable line height. The hero carries a small eyebrow line above a large bold product name. Section headings are set in wide letter-spaced small caps, spread far enough apart that the words read as a spaced-out banner rather than a normal headline. Bento card headings are medium bold sans at a modest size, and card body text is small plain sans. The manifesto is the typographic event of the page: a huge, light-weight line, roughly four and a half times the root size with a line height of one, wrapping across many lines, with small inline sticker icons sitting between phrases at text height. The footer invitation and playlist label return to small plain sans, with the copyright line smallest of all. Nothing is set in a serif, monospace, or handwritten face anywhere.

## Header

A slim top bar sits on the white ground with no visible rule beneath it. On the left is the wordmark "Peel Parade" in the bold rounded sans, plain warm ink, with no logo mark required beyond the words themselves; a small pink-red dot sticker shape may sit after the wordmark as punctuation. On the right, three links in a row in small plain sans: "Inside the pack", "Manifesto", and "Buy the kit". The first two are in-page anchors jumping to the bento grid and the manifesto section; the third is an inert purchase link to shop.peelparade.example. Hovering these links produced no obvious visual change in observation, so keep them visually still on hover; do not invent an underline sweep, colour swap, or lift for the header. The bar is not required to stick; it may scroll away with the page. At the captured mobile size the header collapses to the wordmark and a menu button; the opened menu's contents were not verified, so render the button and, if it opens anything, a plain stacked list of the same three links with no invented panel animation and no recorded timing.

## Hero

The hero fills roughly the first screen on the white ground and is centred in every respect. At its centre, stacked vertically: a small eyebrow line reading "Confetti Corner", then the large bold product name "Sticker Kit", then a black pill link reading "Grab a pack" in white text, then the invented price "149 credits" in small plain sans beneath or beside the pill. The pill is an inert link to shop.peelparade.example, not a button element in spirit; it carries no visible hover change. Below the text stack sits the product pack: a labelled placeholder panel reading "Placeholder: product pack photograph, sealed envelope with stickers peeking out", rendered as a warm off-white rounded panel with the product name set on it, wide enough to anchor the composition. Around the pack and text, ten sticker shapes float at scattered positions and slight rotations, described in the next section. The hero text and pill arrive together as one block on load, the pack arrives shortly after, and the stickers spring in around them in staggered waves; the exact measured durations, delays, and starting states are in the motion table and must be followed. Nothing else lives in the hero: no rating stars, no review count, no shipping note, no countdown, and no secondary call to action.

## Floating sticker field

Ten sticker shapes float around the hero pack, each a flat named-colour shape with a thin white peel edge described in words and a short invented label where the shape carries text. The ten, in any scattered arrangement that keeps the central text readable, are: a pink-red heart; an orange flame; a small pixel-style hippo in grey and pink; a rectangular name-tag sticker reading "Maker"; a blue oval sticker reading "quiet in person, loud on paper"; a globe with pale green land on a pale blue sea; a yellow starburst reading "new"; a green speech bubble reading "hi hi"; a peach circle with a simple smiling face; and a tan postage-stamp rectangle with perforated edges. Each sticker rests at a slight final rotation, a few degrees either way, so the field feels hand-scattered rather than gridded. On load each sticker springs in from half scale, near-invisible, and fifty pixels below its resting place, settling into its rotation; delays are staggered in four waves as recorded in the motion table. After settling, the stickers rest completely still: a gentle continuous bobbing was impressionistically observed on the reference page, but no loop duration was measured and no infinite repeat exists in the recorded data, so no bobbing loop is built. The stickers are decorative; they are not links, they carry no hover behaviour, and they must not cover the eyebrow, product name, pill link, or price at either captured size. At the captured mobile size fewer stickers may be visible at once and they sit closer to the pack, but the same ten shapes and the same entrance timing apply.

## Bento introduction

Below the hero, the bento section opens with a single wide heading set in letter-spaced small caps reading "Come sit with us", spread across the width of the grid with generous space above and below it. There is no supporting paragraph, no eyebrow, and no link in this introduction; the heading alone announces the grid. Text spans in this lower part of the page were rendered in capture fading in and rising ten pixels over 400 ms with small staggered delays of 0 ms, 75 ms, and 150 ms as they entered view; apply that recorded reveal to the heading's words and to card text lines entering the viewport, and to nothing else. Under reduced motion the heading and card text simply rest in place.

## Bento card: inside the envelope

The first bento card sits on the warm off-white field and carries the heading "Inside the envelope" above a checklist header reading "16+ hand-cut pieces" in bold. Four checklist lines follow, each with a small pink-red tick mark, in invented words: a tear of joy from the person who packed it; a pocketful of confetti energy; good weather for your laptop lid; and a gentle note reminding you to peel slowly and stick once. The card is text-led with no photograph; a small labelled placeholder strip at its foot may read "Placeholder: fanned sticker sheet detail" if the grid needs visual weight, but the checklist is the content. Corners are rounded to the shared card radius, padding is generous, and the card rests still apart from the shared text-span reveal and the gentle hover tilt described in the motion table.

## Bento card: sticks with a story

The second card sits on the pale peach field and carries the heading "Sticks with a story" above a short invented paragraph explaining that these stickers were made to travel with their owner — onto notebooks, bottles, instrument cases, and the corners of mirrors — and that good design should go wherever its person goes. A labelled placeholder panel inside the card reads "Placeholder: laptop lid covered in stickers, top-down photograph". The card's tone is warm and personal rather than salesy; there is no price, no button, and no link inside it.

## Bento card: weatherproof and unbothered

The third card sits on the pale blue field and carries the heading "Rainproof. Grump-proof." above a short invented paragraph about a matte waterproof finish that shrugs off drizzle, coffee rings, and bad moods alike, so a sticker placed in spring is still bright by winter. A small row of named-colour droplet and sun shapes may decorate the card's corner, drawn as flat shapes with white peel edges. No durability statistics, test claims, or guarantee language appear; the card stays playful and brief.

## Bento card: made for actual humans

The fourth card sits on the pale green field and carries the heading "Made for actual humans" above a short invented paragraph about the small fictional studio team — illustrators, printers, and one very opinionated studio dog — and the everyday moments they design for. Two labelled placeholder panels sit inside the card: "Placeholder: instant-photo print of the studio table" and "Placeholder: globe sticker on a travel journal". A tan name-tag sticker shape reading "est. recently" may overlap the card's corner at a slight rotation. No real people are named or pictured; the placeholders stay labelled and empty.

## Bento card: the wide image card

The fifth card spans the full width of the grid and is image-led with no heading of its own. It holds one wide labelled placeholder panel reading "Placeholder: overhead photograph of the full sticker sheet beside scissors and a mug", set on a tan field with rounded corners matching the other cards. A single short invented caption line may sit beneath the panel inside the card, reading "Every sheet is cut, checked, and packed by hand." Nothing else belongs in this card: no button, no price repeat, no logo strip.

## Manifesto

Below the bento grid, a small section label in letter-spaced small caps reads "Peel Parade Manifesto", followed by the enormous manifesto line itself. The invented sentence reads: "Small bright things change the rooms we live in, so we draw with curiosity, cut with care, and make objects that help people say who they are without raising their voice." Small inline sticker icons — a heart, a flame, a globe, a starburst, each a tiny flat shape — sit between phrases at text height, interrupting the sentence like stickers pressed onto a poster. The line is set huge and light, wrapping across many lines, and begins in pale grey mixed from warm ink at low opacity. As the reader scrolls through the section, the text fills in dark progressively, phrase by phrase, until the whole sentence rests at full warm ink; the fill is tied to scroll position rather than to a clock, and no duration, delay, or easing was recorded for it, so none may be invented — implement it as a plain scroll-linked colour progression, and under reduced motion render the sentence fully dark from the start. The manifesto is one continuous block of text, not a set of separate headings, and it carries no link, button, or signature beneath it.

## Footer

The footer is a dark band in warm ink with white and off-white text. On the left, an invented invitation line in small plain sans reads "Come and see what else the parade is making", above a plain text link reading "Visit the studio" pointing to studio.peelparade.example. A row of social labels follows as inert text links to .example addresses: "Instagram", "TikTok", and "YouTube", rendered as small circular outline badges or plain words, never as real platform links. On the right sits the vinyl playlist card: a rounded square panel in a slightly lighter ink tone holding a circular record shape with a pink-red centre label, captioned "Now spinning… Peel Parade Packing Playlist" in small text, with a tiny play triangle drawn as a shape. The card is decorative; it does not play audio, embed a player, or link anywhere real, and the record does not spin — no rotation loop was recorded. The footer's last line is the invented copyright notice "© 2026 Peel Parade & Co. All rights reserved." in the smallest text on the page, alongside a contact link reading hello@peelparade.example. No newsletter field, legal link farm, or payment badges appear in the footer.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Delay | Easing | Keyframes / notes | Status |
|---|---|---|---|---|---|---|---|
| Load | Hero text and pill block | Fades and rises into place from opacity 0.1, scale 0.9, 40 px below rest | 1000 ms | 0 ms | Spring, bounce 0.2 | Measured in the site's own entrance data and confirmed in rendered capture at both captured sizes | Measured and rendered |
| Load | Ten floating stickers | Each springs in from opacity 0.001, scale 0.5, 50 px below rest, settling at its slight final rotation | 400 ms | 100 ms, 300 ms, 600 ms, or 1000 ms in four staggered waves | Spring, bounce 0.2 | Measured entrance data; rendered capture confirmed the same durations and delays at both sizes | Measured and rendered |
| Load | Product pack panel | Springs in from opacity 0.001, scale 0.75, 40 px below rest | 400 ms | 500 ms | Spring, bounce 0.2 | Measured entrance data and rendered capture agree | Measured and rendered |
| Load, mobile size only | Hero text container and pack image container | Containers fade in around the hero block and pack | 1100 ms to 1200 ms depending on property | 0 ms for the text container, 500 ms for the image container | Spring-like curve | Rendered capture at the mobile size only; not present at the desktop size | Rendered |
| Scroll into view | Text spans in the bento introduction and card text lines | Fade from near-invisible and rise 10 px into place | 400 ms | 0 ms, 75 ms, or 150 ms staggered | Spring-like curve with slight overshoot | Rendered capture at both sizes; sixteen spans recorded | Rendered |
| Hover | Card-like containers in the lower page | Very slight scale and tilt shift, settling back on leave | 400 ms | 0 ms | Spring-like curve | Rendered capture during the hover pass; exact element identity beyond card-like containers not recorded, so keep the effect subtle | Rendered, restrained |
| Scroll | Manifesto sentence | Pale grey text fills in dark phrase by phrase, tied to scroll position | not recorded | not recorded | not recorded | Observed fill; no measured duration exists, so implement as scroll-linked progression only | Observed, untimed |
| Scroll | Bento cards as whole panels | Cards are present as the reader arrives; only their text spans carry the recorded reveal above | not recorded | not recorded | not recorded | No separate card-panel reveal timing was measured; invent none | Not recorded |
| Hover | Header links, hero pill link, footer links | No visible change | not recorded | not recorded | not recorded | Hovered in observation and capture with no obvious change beyond the card tilt above | Observed still |
| Hover over links | Cursor | Default cursor throughout; a custom cursor existed on the reference page but is not built | not recorded | not recorded | not recorded | No cursor timing was measured | Not built |
| Continuous | Floating stickers after settling | Rest completely still; no bobbing loop | not recorded | not recorded | not recorded | Gentle bobbing was impressionistically observed, but no loop duration was measured and every recorded animation runs exactly once | Not built as a loop |
| Continuous | Footer vinyl record | Rests still; never spins | not recorded | not recorded | not recorded | No rotation was recorded | Not built |

Inspection-only values that must not be built: a single 10000 ms linear animation recorded on the hero container in rendered capture whose visual purpose could not be mapped to any visible element, and the entrance library's internal default spring values. Do not add a ten-second effect anywhere, and do not borrow library defaults for any element above. No stylesheet keyframes, transitions, or hover rules were measured on the reference page beyond the values in this table.

## Responsive

Only two viewport sizes were captured for this specification: a desktop size of 1440 by 900 and a mobile size of 390 by 844. Claim nothing beyond those two. At the desktop size the layout is as described: slim header with links at right, centred hero with ten stickers scattered wide around the pack, bento grid in multiple columns with the fifth card spanning the full width, manifesto wrapping across the content width, and footer split between invitation text and the vinyl card. At the mobile size, stack every multi-column region into a single column: header collapses to wordmark and menu button, hero text and pack stack with stickers pulled closer to the pack and some possibly cropped at the edges, bento cards stack one per row with the wide image card still full width, the manifesto wraps into more, shorter lines at a reduced but still oversized size, and the footer stacks invitation, social labels, vinyl card, and copyright vertically. The mobile hero containers carry the extra 1100 ms to 1200 ms fade recorded in the motion table; all other timings are identical at both sizes. No intermediate breakpoints or tablet layout were verified, and the opened mobile menu's contents were not verified, so do not present any as observed; simple fluid stacking between the two captured sizes is a build convenience, not a claim.

## What does not exist

- No consent or cookie banner, popup, or floating consent icon, in any language.
- No form of any kind: no email input, search field, checkout fields, or quantity picker.
- No second page, product variants, pricing table, cart, checkout, login, or account area.
- No reviews, ratings, testimonials, press logos, or social proof counts.
- No blog, news section, careers page, or about page beyond the studio card in the bento grid.
- No autoplaying video, audio, playlist player, loader, intro gate, or scroll-jacking.
- No continuous bobbing, floating, spinning, or pulsing loop on stickers, the vinyl record, or anything else.
- No custom cursor.
- No real brand names, studio names, product names, playlist names, prices, slogans, or copy from any existing product; everything is fictional and written for this build.
- No chat widget, award badge, countdown timer, discount popup, or exit-intent prompt.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no scripts loaded from elsewhere, and no network calls of any kind. Use a generic rounded sans-serif stack chosen by character for everything. Draw the ten stickers, inline manifesto icons, ticks, droplets, social badges, and the vinyl record with inline shapes in the seven measured colours at full or partial opacity plus named colours described in words for white, black, and the bright sticker hues. Every photograph is a labelled placeholder box. The hero entrances, sticker stagger, pack entrance, mobile container fade, text-span reveal, and card hover tilt use exactly the durations and delays in the motion table; the manifesto fill is a plain scroll-linked colour progression with no invented timing; everything marked not recorded changes state plainly or rests still. Links point only to in-page anchors or .example addresses, and the only email address ends in .example. The page must remain fully readable with motion disabled, with the manifesto fully dark and every sticker resting in place.

## Verify

- Check that the only hex values anywhere in the build are the seven listed in the palette section.
- Check that the hero text block enters over exactly 1000 ms, the stickers over 400 ms with delays of 100 ms, 300 ms, 600 ms, and 1000 ms, and the pack over 400 ms after a 500 ms delay, all as springs with bounce 0.2, each running once.
- Check that text spans reveal over 400 ms with delays of 0 ms, 75 ms, and 150 ms, and that card hover tilt settles over 400 ms, with no other invented durations anywhere.
- Check that no sticker, record, or other element loops, bobs, spins, or pulses continuously.
- Check that the manifesto fills from pale grey to full ink with scroll position, carries no timed duration, and renders fully dark under reduced motion.
- Check that no banner, popup, form, video, audio, loader, custom cursor, or chat widget exists in the build.
- Check that every name, price, playlist, slogan, and line of copy is the fictional one written in this prompt, and that all links and the email address end in .example.
- Check the layout at 1440 by 900 and at 390 by 844, and make no claim about any other size.
- Check that all placeholder boxes carry descriptive labels and that the page reads coherently with placeholders unfilled.
