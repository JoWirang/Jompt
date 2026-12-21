---
title: Pinlight City Lists
sourceUrl: https://itshere.app/
siteType: SaaS
author: tole
tags: city-playlists, spot-discovery, lime-accent, card-fan, waitlist
---

# Pinlight City Lists

## Role

You are a front-end developer building a one-page marketing homepage for Pinlight, a fictional city-playlist product that lets people collect favourite places into shareable lists, import places they have already saved elsewhere, and follow lists made by friends. The page is a warm cream marketing homepage with near-black panels and one vivid lime-green accent running through the buttons, a small pointer-following dot, and the closing email block. In order, it holds: a slim top bar with a wordmark at the left and a sign-in link plus a dark start button at the right; a hero with a two-line chunky headline, one supporting sentence, a start button, and phone-style playlist imagery; a discovery section with a heading, a supporting paragraph, an explore button, and five spot cards that fan out and tilt when their group is hovered; an import section with a heading, a paragraph, a button, and a four-step image sequence; a sharing section with a heading, a paragraph, a button, and four portrait panels decorated with sticker graphics; a category section listing five kinds of places beside playlist-cover imagery; a tall black rounded closing panel with a short centred heading and a start button; an email waitlist block with a heading, a wide outlined email field, and a round arrow submit control; and a dark footer with the white wordmark, social and contact links, legal links, and a copyright line. Add nothing beyond this specification: no pricing table, no testimonial carousel, no app-store badge row, no map embed, no blog strip, and no chat widget.

## Goal

One self-contained page that feels like a friendly printed city guide crossed with a phone home screen: generous cream space, oversized rounded type, colourful photographic panels standing in for real place photography, and a single electric lime accent used sparingly so it always reads as the interactive colour. Every photograph, phone graphic, portrait, and sticker is a labelled placeholder panel describing the image in words, because no real media is embedded. Motion is playful but measured: the five spot cards fan out slowly with an overshoot ease when their group is hovered, each card's inner panel scales gently on its own hover, buttons warm their background on hover, a small lime dot follows the pointer, and sections reveal as they scroll into view. Where a duration was measured, use it exactly; where it was not recorded, the element rests in its final readable state or moves plainly with no invented timing. Load nothing external, play no audio, and submit nothing anywhere.

## Rules

- Use only the fictional brand name, place names, people, ratings, review counts, and copy written in this prompt. The real product, its places, and its people never appear.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, and focus rings. Photographic colour inside placeholder panels is described in words on the label and suggested only by mixing the measured colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals, then observed impression. Where a duration is marked not recorded, keep that element in its final readable state or let it change state plainly; never invent a millisecond value for the pointer dot's travel or any other unrecorded motion.
- Respect reduced-motion preferences: when reduced motion is requested, show every section settled and fully visible at once, keep the spot cards in their resting row with no fan-out or tilt, hide or freeze the pointer dot, and let buttons change colour instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@pinlight-lists.example and the feedback address is feedback@pinlight-lists.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: sunlit bakery counter with pastry shelves and a queue at the till".
- The email waitlist field is a static outlined panel with its label and a round arrow control; it collects nothing, validates nothing, and sends nothing.
- No banner, popup, newsletter prompt beyond the waitlist block specified, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, and no cookie-settings control that opens one.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Warm cream #fffbf7: the page ground from top bar to waitlist block, the resting ground behind every light section, and the pale field inside the outlined email panel.
- Near-black #171717: primary text on cream, the dark start buttons, the tall closing panel, and the footer band.
- Soft black #212121: a slightly lifted dark tone for panel edges, secondary dark surfaces, and the deepest placeholder fields where pure near-black would flatten the label.
- Vivid lime #daff70: the accent — primary call-to-action fills where specified, the pointer-following dot, small sticker shapes, rating stars' backing chips, and the waitlist block's bright field.
- Pale grey #f0f0f0: card grounds behind the spot photographs, quiet panel fills in the import steps, and hairline-adjacent surfaces that need separation from the cream without a border.
- Mid grey #757575: secondary text, category lines under place names, review counts, footer legal links at rest, and other quiet supporting copy.
- White #fff: text on the dark panels and footer, the wordmark in the footer, card label chips sitting over photographic placeholders, and the round arrow control's field.

The colour inside each photographic placeholder — a bakery's warm interior, a rooftop at dusk, a green market hall, a blue-tiled bathhouse — is described in words on its label; do not introduce bakery-brown, dusk-orange, market-green, or tile-blue hex values to paint it. If a panel needs a tonal field behind its label, mix cream, near-black, lime, and the two greys at partial opacity so neighbouring panels read as distinct tones, and let the label carry the colour story. Lime is an accent, never a ground for long text: it appears as button fills with near-black text, as small shapes, and as one bright waitlist field whose text stays near-black.

Typography by character only, never by name. Headlines are set in a chunky, rounded, tightly spaced sans-serif at large sizes, with short line lengths and a slightly hand-printed warmth; the hero headline runs to two lines and dominates its section. Supporting text is a friendly plain sans-serif at comfortable reading sizes, with headings in the same chunky display character stepping down through the sections and body copy kept plain and warm. A serif italic accent appears in small touches only — a word or two inside a heading, a caption under a portrait, a handwritten-feeling note beside a sticker — never for body copy and never for buttons. Buttons and labels use the plain sans-serif in a semibold weight, sentence case, with calm tracking. Ratings and review counts are small plain-sans figures; the star itself is a simple glyph, not an icon font. Corner rounding is generous throughout: large rounding on panels, cards, and the black closing block; medium rounding on buttons and chips; fully round on the arrow submit control, the pointer dot, and small sticker discs. Shadows, where used at all, are soft and derived from near-black at low opacity; nothing on the page is sharp-cornered except placeholder label chips that sit flush over a panel edge.

## Announcement marquee

Above everything sits a full-width near-black announcement bar, about three and a quarter rem tall, carrying a continuously scrolling marquee line in cream text: "Pinlight is in early access. You are early — tell us what your city needs." repeated so the line loops seamlessly, with a small lime dot separating repetitions. The whole bar is one wide button-like strip whose background warms slightly on hover at the measured 300 ms timing in the motion table; in this build it leads nowhere beyond an in-page anchor. The marquee scrolls endlessly and linearly — it is the one looping animation on the page — and under reduced-motion preferences it rests as a single static line of the same text, truncated gracefully on narrow screens.

## Top bar

Below the announcement bar, a slim top bar sits at the very top of the cream page, holding the Pinlight wordmark at the left — the name in the chunky display character with a small lime dot after it, acting as a link back to the hero — and two controls at the right: a plain text "Sign in" link and a dark near-black pill button reading "Start free". The bar carries no centre navigation, no city picker, no search field, and no download button; the two right-hand controls are the whole of it. The start button warms its background on hover at the measured button timing in the motion table, and the sign-in link simply darkens or underlines plainly, with no separate recorded timing. On narrow screens the wordmark and the two controls stay on one row, shrinking their gaps rather than stacking, so the hero headline begins immediately below.

## Hero

The hero pairs oversized type with phone-style playlist imagery on the cream ground. The headline runs to two chunky lines — "Your city," then "in good lists." — with the word "good" picked out in the serif italic accent. Beneath it, one supporting sentence in the plain sans-serif: "Pinlight turns the places you love into tidy city lists you can share with anyone, anywhere." Below the sentence sits a single lime pill button with near-black text reading "Start free", large enough to be the obvious first action, warming on hover at the measured button timing. Beside or below the type stands the phone imagery: a tall rounded phone-shaped placeholder panel labelled "Placeholder: phone showing a city list with a map header, place rows, and lime save buttons", flanked by smaller playlist-cover placeholder cards leaning at slight angles, each labelled with the cover it stands for — a noodle bar at night, a rooftop garden, a record shop window. The hero contains no rating strip, no avatar cluster, no press logos, and no secondary "watch the film" control; type, one button, and the phone group are the whole composition. A small lime dot overlay floats above the page from this point on and follows the pointer across the whole homepage; its exact follow timing was not recorded, so it tracks the pointer plainly or rests as a static lime circle where tracking is not implemented, and it never intercepts clicks. A large floating badge — a round sticker-like placeholder panel about sixteen rem across, labelled "Placeholder: round lime badge inviting visitors to start a list", fixed toward the lower right of the viewport — appears only on wide screens, rests rotated a few degrees, and rotates further on hover at the measured 500 ms timing; on narrow screens it is scaled away entirely and never covers content.

## Discovery section

The discovery section introduces the spot cards. A chunky heading reads "Spots worth crossing town for", followed by a short supporting paragraph: "Browse lists made by people who actually go — bakers, bartenders, booksellers, and the friends who always know a place." An outlined pill button reading "Explore places" sits with the text, warming on hover at the measured button timing. Below or beside the text, five spot cards stand in a horizontal row that deliberately overflows the column edge, so the fifth card is partly cropped by the section boundary on wide screens and the row reads as continuing beyond the page. Each card is a tall photographic placeholder panel with rounded corners, a place name in the display character, a category line on some cards, a star rating, and a review count. The five fictional cards, in order:

1. "Marigold Bakery" — category "Bakery · Old Town" — rating 4.9, 312 reviews — placeholder labelled "Placeholder: sunlit bakery counter with pastry shelves and a queue at the till".
2. "The Lantern Room" — category "Cocktail bar · Canal Side" — rating 4.8, 204 reviews — placeholder labelled "Placeholder: low-lit cocktail bar with paper lanterns over a marble counter".
3. "Fern & Folio" — no category line — rating 5.0, 98 reviews — placeholder labelled "Placeholder: bookshop interior with plants between tall wooden shelves".
4. "Noodle Window No. 9" — category "Noodles · Market District" — rating 4.7, 521 reviews — placeholder labelled "Placeholder: steaming noodle counter seen through a street-facing window".
5. "Rooftop Fig" — category "Garden bar · North Hill" — rating 4.8, 167 reviews — placeholder labelled "Placeholder: rooftop garden bar with fig trees and city lights beyond".

Hovering anywhere over the card group makes all five cards fan out — rising upward out of the row and tilting a degree or two — over the long measured duration with the overshoot ease in the motion table, so the row opens like a hand of cards and settles with a slight spring. Hovering an individual card additionally scales its inner panel up gently at the shorter measured timing. Leaving the group returns the cards to their resting row at the same long timing. The cards are not a carousel: there is no auto-advance, no arrows, no dots, and no drag; the fan-out on group hover is the entire interaction, and on touch screens the cards simply rest in their row, fully readable, with the row allowed to scroll sideways within itself rather than widening the page.

## Import section

The import section explains bringing existing saved places into Pinlight. Its heading reads "Bring your saved places with you", with a supporting paragraph: "Already have a map full of stars? Pinlight gathers your saved pins into lists you can tidy, name, and share in minutes." A dark pill button reading "Import my places" sits with the text and warms on hover at the measured button timing. Beside the text, a four-step image sequence shows the flow as four rounded placeholder panels in a row or a two-by-two grid, each with a small numbered chip and a one-line caption beneath:

1. Placeholder labelled "Placeholder: phone map crowded with unsorted saved pins" — caption "Connect your saved places".
2. Placeholder labelled "Placeholder: pins being sorted into named piles by neighbourhood" — caption "We sort them into lists".
3. Placeholder labelled "Placeholder: a tidy list with cover photo and place rows" — caption "Name it and add a cover".
4. Placeholder labelled "Placeholder: a share sheet sending the list to a friend" — caption "Share it with anyone".

The sequence is static imagery with captions; it does not auto-play, step through on a timer, or respond to clicks, and no step carries a recorded timing of its own. Text and imagery alternate sides relative to the discovery section on wide screens and stack on narrow ones, text first.

## Sharing section

The sharing section is about profiles and people. Its heading reads "Lists look better with faces", with a supporting paragraph: "Follow friends, bakers, and night owls. Their lists land in your pocket, and yours travel just as easily." A lime pill button with near-black text reading "Create my profile" sits with the text, warming on hover at the measured button timing. Beside the text stand four portrait placeholder panels in a loose row, each decorated with sticker graphics — small lime discs, starbursts, and wavy-edged badges described in words on the panel label — and each carrying a fictional first name and a one-line list title beneath:

1. "Mina" — "Sunday bakeries, ranked" — placeholder labelled "Placeholder: smiling portrait with a lime starburst sticker at the corner".
2. "Theo" — "Bars with good ice" — placeholder labelled "Placeholder: portrait in a record shop with a wavy badge sticker".
3. "Ana" — "Bookshops that smell right" — placeholder labelled "Placeholder: portrait among bookshelves with a round lime sticker".
4. "June" — "Rooftops after rain" — placeholder labelled "Placeholder: portrait on a rooftop with a small star sticker".

The sticker graphics tilt or shift slightly on hover at the short measured sticker timing in the motion table; the portraits themselves do not move, open, or link anywhere. No follower counts, no like buttons, and no comment threads appear in this section — faces, names, list titles, and stickers are the whole of it.

## Category section

The category section lists the kinds of places a list can hold. A heading reads "Every kind of favourite", and beside or below it five category rows stand in a clean list, each row a plain-sans label with a small lime marker and a quiet count of fictional lists:

1. "Bakeries and coffee" — 1,240 lists.
2. "Bars and late nights" — 986 lists.
3. "Bookshops and galleries" — 743 lists.
4. "Markets and street food" — 1,512 lists.
5. "Parks, rooftops, and views" — 658 lists.

Playlist-cover placeholder imagery stands beside the list — a small stack of rounded cover panels labelled "Placeholder: playlist covers for bakeries, bars, and bookshops, fanned in a stack" — so the section pairs the tidy list with the colourful covers it produces. The rows are plain list entries: they do not expand, filter anything, or open category pages in this build, and they carry no recorded hover timing.

## Closing panel

After the category section, a tall black rounded panel spans the column width with generous corner rounding, holding centred content: a short chunky heading in white reading "Start your first list tonight", one quiet supporting line in pale grey — "Free to start. Your places, your lists, your city." — and a lime pill button with near-black text reading "Start free", warming on hover at the measured button timing. The panel is mostly empty black space by design; the heading, line, and button sit in its middle with room to breathe above and below. Nothing else lives inside it: no phone image, no rating, no fine print, and no second button.

## Waitlist block

Below the closing panel, the email waitlist block pairs a heading with the capture field on the bright lime field. The heading reads "Be first in your city" in near-black display type, with one supporting line: "Pinlight opens city by city. Leave an email and we will write when your streets go live." Beneath sits a wide outlined email field — a static rounded panel on the cream ground with the label "Email address" and quiet placeholder wording in mid grey — and at its right end a round near-black arrow control with a white arrow glyph. The arrow control scales slightly on hover at the short measured timing in the motion table. The field is inert: it accepts no input in this build, validates nothing, and sends nothing; it exists so the layout, label, and control read exactly as specified. No privacy fine print, no checkbox, and no success message appear with it.

## Footer

The footer is a dark near-black band closing the page. At its top sits the Pinlight wordmark in white with its lime dot. Below, stacked link groups in plain sans-serif: a social link labelled "Instagram" pointing to an .example address, a "Contact" link to hello@pinlight-lists.example, a "Send feedback" link to feedback@pinlight-lists.example, and legal links labelled "Terms" and "Privacy" pointing to in-page anchors, since the legal pages themselves are linked destinations and are not built here. A copyright line in mid grey closes the band: "© 2026 Pinlight Lists. Made for people who always know a place." The footer carries no newsletter field of its own, no address block, no language picker, and no cookie-settings control; the links and the copyright line are the whole of it.

## §8A Motion Table

Rendered capture at a desktop viewport of 1440 by 900 recorded 132 started animations on a page about 6709 px tall, and at a mobile viewport of 390 by 844 recorded 63 started animations on a page about 5879 px tall. The headline findings go beyond the older static reading in three ways. First, the announcement bar is a true infinite marquee: its scroll animation loops linearly with a full cycle of about 202800 ms at desktop width and about 107467 ms at mobile width, the cycle shortening with the narrower track. Second, the scroll reveal is timed after all: section blocks reveal as scripted web animations of 600 ms ease-out, staggered with delays of 0, 100, 200, and 300 ms across a group, with smaller 150 ms and 200 ms ease-out companions and one longer 1400 ms ease-out reveal at each size. Third, the sticker and cursor-shape colour work is busy in practice — sticker transforms at 200 ms ease-in-out fired dozens of times across both captures, and the pointer dot's shapes transition their fill at 500 ms. The card fan-out was confirmed on desktop hover with its overshoot easing on the translate and rotate properties, its 1200 ms duration supplied by the measured stylesheet. One navigation wait timed out in each capture while the page itself rendered and animated, so timings above come from the rendered page as captured. Rendered timings take priority, then measured stylesheet values, then script literals, then observed impression.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover over the card group | Five spot-card wrappers in the discovery section | Cards fan out, shifting sideways and tilting in alternating directions, settling with a slight overshoot; leaving the group returns them to the resting row | 1200 ms | cubic-bezier(0.34, 1.3, 0.64, 1) |
| Hover | Inner panel of each spot card | Inner panel scales up gently while its card is hovered | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Primary and secondary call-to-action buttons | Button background warms in emphasis under the pointer | 400 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Sticker graphics on the four portrait panels | Stickers tilt or shift slightly; measured in the stylesheet, not separately observed in rendered capture | 200 ms | ease-in-out |
| Hover | Round arrow control in the waitlist block | Arrow control scales slightly; measured in the stylesheet | 200 ms | not recorded |
| Hover | Wordmark and email field outline | Quiet all-property emphasis; measured in the stylesheet | 400 ms | not recorded |
| Pointer movement | Small lime dot overlay | Dot follows the pointer across the page; its travel timing was not recorded, so it tracks plainly or rests as a static lime circle, while its shapes change fill at the recorded 500 ms | not recorded | not recorded |
| Scroll into view | Headings, cards, and section blocks | Blocks reveal from a hidden offset state as they enter the viewport at the rendered 600 ms ease-out timing below; content must also read correctly fully visible with no reveal | 600 ms | ease-out |
| Auto | Spot-card row | No automatic advance or carousel travel; the fan-out happens only on group hover, and the marquee is the page's only looping animation | not recorded | not recorded |
| Load | Hero and top bar | No recorded load-in sequence beyond the scroll reveal; hero type, button, and phone group rest readable from the start | not recorded | not recorded |

| Auto, looping | Announcement marquee track | Line scrolls sideways endlessly and linearly, looping seamlessly; the only infinite animation on the page | 202800 ms per cycle at 1440 px wide, about 107467 ms per cycle at 390 px wide | linear |
| Scroll into view | Headings, cards, and section blocks | Blocks reveal from a hidden offset state as scripted web animations, staggered within each group | 600 ms, delays 0 / 100 / 200 / 300 ms | ease-out |
| Load / scroll | Small companion reveal elements | Shorter scripted reveals accompanying the main 600 ms group | 150 ms and 200 ms | ease-out |
| Load / scroll | One large reveal block at each size | A single longer scripted reveal, element not separately identified, so apply it to the hero imagery group only | 1400 ms | ease-out |
| Pointer movement | Shapes inside the lime pointer dot | Shape fill colour transitions as the dot travels | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Floating badge, wide screens only | Badge rotates further from its resting tilt | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Announcement marquee bar | Bar background warms under the pointer while the line keeps scrolling | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |

Two measured stylesheet artefacts are deliberately not built as motion: a pair of snackbar keyframe definitions that nothing on the page references, and a one-millisecond smooth-scroll library timing. A carousel wrapper timing rule also exists in the measured styles but its element appears nowhere on the page, so no carousel is built. Anything marked not recorded must stay in its final readable state or change state plainly; do not invent a value for it.

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, with the page standing about 6709 px tall at desktop width and about 5879 px tall at mobile width — a long single column of sections at both sizes. The announcement marquee runs at both widths, its loop cycle shortening from about 202800 ms on desktop to about 107467 ms on mobile as the track narrows. The top bar keeps the wordmark at the left and its controls at the right at both sizes. Feature sections pair text and imagery in two columns on wide screens and stack on narrow ones, text first; the import steps move from a row to a stacked or two-by-two arrangement; the four portraits wrap rather than shrink below readability. The spot cards step down in size on narrow screens and their row scrolls sideways within itself, never widening the page; the group-hover fan-out is a wide-screen, hover-capable behaviour, and on touch screens the cards rest readable in their row. The large floating badge appears only on wide screens and is scaled away entirely on narrow ones, so it never covers the waitlist field or footer links. The black closing panel and lime waitlist block span the column at both sizes, the email field staying wide with its round arrow control at the right end. Measured stylesheet breakpoints sit at five min-width steps with hover-capable and coarse-pointer queries; exact behaviour between the two captured widths was not separately verified, so choose conservative breakpoints that preserve this hierarchy, keep every control reachable by keyboard, and never rely on hover alone to reveal content.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, award badge, or chat widget anywhere, and no cookie-settings control that opens one.
- No real photography, video, audio, logos, maps, or external media; labelled placeholder panels and text only.
- No carousel, auto-advance, arrows, dots, or drag on the spot-card row; the group-hover fan-out is its only interaction.
- No pricing table, testimonial strip, press logos, avatar cluster, app-store badges, or download button in the top bar.
- No working sign-in, import flow, profile creation, or email submission; every control is presentational and the waitlist field is inert.
- No terms or privacy page content; those footer links are destinations noted by label only.
- No follower counts, like buttons, comments, or social feed inside the sharing section.
- No invented timing for the pointer dot's travel or any other motion marked not recorded.
- No real brand, place, person, rating, or address from the reference product; every name and figure here is fictional, and every address ends in .example.

## Build

One self-contained page with semantic landmarks: a header holding the wordmark, sign-in link, and start button; a main column holding the hero, discovery, import, sharing, and category sections, the black closing panel, and the waitlist block in that order; and a footer band with the white wordmark, link groups, and copyright line. Custom properties for the seven measured colours, transform and opacity for all animation, and the measured durations from the motion table applied exactly: the card fan-out at 1200 ms with its overshoot ease, the inner-card scale at 300 ms, button warming at 400 ms, sticker tilt and arrow scale at 200 ms, the marquee looping linearly at its width-dependent cycle, and the floating badge rotating at 500 ms on wide screens only. The lime pointer dot is a fixed, click-transparent overlay that tracks the pointer plainly where scripting allows and rests as a static circle otherwise. Scroll reveal runs at 600 ms ease-out with 0 to 300 ms stagger delays, starts from fully visible content, and only enhances; with scripting disabled every heading, card, portrait, and list row is present and readable in its final state. Every placeholder panel carries a text alternative through its label, every control is keyboard reachable with a visible focus outline drawn from the measured palette, the card fan-out also responds to keyboard focus within the group, and reduced-motion mode settles everything at once with the cards resting in their row.

## Verify

Check the finished page against this prompt: a cream page with near-black panels and one vivid lime accent, using only the seven measured hex values anywhere; a black announcement marquee looping linearly above a slim top bar with the wordmark at the left and only a sign-in link and dark start button at the right; a two-line chunky hero headline with a serif italic accent word, one supporting sentence, one lime start button, and phone-style placeholder imagery; a discovery section whose five fictional spot cards — Marigold Bakery, The Lantern Room, Fern & Folio, Noodle Window No. 9, and Rooftop Fig, with their ratings and review counts — fan out and tilt at 1200 ms with the overshoot ease on group hover and scale their inner panels at 300 ms on individual hover, with no carousel behaviour; an import section with four captioned step placeholders; a sharing section with four named portrait placeholders and stickers tilting at 200 ms; a category list of five rows with counts beside stacked cover placeholders; a tall black rounded closing panel with centred heading and lime button; a lime waitlist block with an inert outlined email field and a round arrow control scaling at 200 ms; a dark footer with the white wordmark, .example contact and feedback addresses, terms and privacy labels, and the copyright line; buttons warming at 400 ms on hover; the lime pointer dot travelling with no invented timing while its shapes change fill at 500 ms, sections revealing at 600 ms ease-out with their stagger, and the announcement marquee looping linearly at its width-dependent cycle; no external media, no real names or addresses, and no banner of any kind; and reduced-motion mode showing the whole page settled with the cards at rest.
