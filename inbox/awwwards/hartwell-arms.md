---
title: The Hartwell Arms
sourceUrl: https://www.devonshiresoho.co.uk
siteType: Food & Drink
author: tole
tags: public-house, grill-room, private-dining, split-hero, booking-panel
---

# The Hartwell Arms

## Role

You are a front-end developer building a one-page site for The Hartwell Arms, a fictional public house with an upstairs grill restaurant and private dining rooms on Lantern Row in the invented town of Bramblewick. The page is a long, centred, cream-coloured scroll: fixed small navigation labels at the top, a fixed booking button at the bottom edge, a full-viewport split photographic hero inside a thick green frame, then centred sections for the pub, the restaurant, private dining, menus, hours, careers, gift vouchers, a long question-and-answer band, a mailing-list signup, and a four-column footer. A booking panel slides in from the side when the booking button is pressed. Add nothing beyond this specification: no shop, no news block, no team page, no gallery grid, and no map embed.

## Goal

One self-contained page that feels like a printed menu card from a handsome old inn: cream ground, deep green lettering, bright yellow accents, a dark-red booking button, elegant italic serif paragraphs, and small wide-spaced uppercase labels. Photography is represented by labelled placeholder panels, never by real images. Motion is restrained and exact where measured: a green reveal overlay lifts on load, the booking panel travels by width, and every hover change is instant because no transition was recorded for it. Load nothing external and play no audio.

## Rules

- Use only the fictional house name, street, town, menu names, hours, and copy written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, and placeholder fills. Photographic colour inside placeholder panels is described in words only.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, change state plainly with no invented timing; in particular, never invent a timing for hover changes or for smooth anchor scrolling.
- Respect reduced-motion preferences: when reduced motion is requested, skip the reveal overlay entirely and open and close the booking panel instantly.
- All links point to in-page anchors or to addresses ending in .example. Contact addresses are enquiries@hartwell-arms.example, careers@hartwell-arms.example, and events@hartwell-arms.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: warm pub exterior at dusk, hanging sign and glowing windows".
- No banner, popup, welcome modal, newsletter prompt overlay, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The booking panel and the mailing-list signup are presentational only: no real reservation is taken and no address is submitted anywhere.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Deep green #34533b: primary text, the hero frame and divider, the reveal overlay, the booking panel field, and bordered buttons.
- Bright yellow #f4d96c: accents, hover states, the gift-voucher band, and text set on green.
- Pale cream #fff7d7: the page ground and light text on the darkest band.
- Dark red #941215: the fixed booking button.
- Darker green #133621: the question-and-answer band.
- White #fff: navigation text over the hero photography and the wordmark.
- Mustard #d4922a: a minor warm accent for small rules and the stag motif.

Typography by character only, never by name. Headings, navigation, buttons, and the footer are set in a small, wide-spaced uppercase sans-serif with generous letter-spacing. Body paragraphs, menu buttons, and the street address are set in a large italic serif, centred, with relaxed line height. The question-and-answer text and any small print use a smaller upright serif. The wordmark in the hero is set as text in the uppercase sans-serif, widely tracked, in white over the photography. Corners are square throughout; nothing on the page is rounded.

## Fixed chrome

Three small uppercase labels stay fixed while the page scrolls beneath them, over a dark gradient scrim at the top edge: "Menus" at the top left, "Hours" at the top centre, and "FAQ" at the top right, each linking to its section. A centred dark-red button reading "Book now" stays fixed to the bottom edge of the viewport at all times and opens the booking panel. Hovering a fixed label turns it yellow and gives it a yellow underline, instantly, with no transition. The wordmark is not part of the fixed chrome; it sits in the hero and scrolls away with it.

## Hero

The hero fills the viewport inside a thick deep-green frame. Two photographic panels stand side by side, divided by a thin green rule: the left panel is a placeholder labelled "Placeholder: pub exterior at dusk, hanging sign, glowing sash windows", and the right panel is a placeholder labelled "Placeholder: grill-room table set for supper, candlelight and polished wood". Each panel is one large link — the left to the public house section, the right to the restaurant section — with a centred bordered uppercase call to action, "Public House" on the left and "Restaurant" on the right. Hovering a panel inverts its call-to-action colours instantly. The wordmark "The Hartwell Arms" is centred near the top of the hero in white, and the address "14 Lantern Row, Bramblewick" sits centred near the bottom in italic serif. On load, a full-viewport deep-green overlay covers the hero, holds, and then fades away to expose it, at the measured timings in the motion table.

## Public House

A centred uppercase heading "Public House", one large italic serif paragraph describing a wood-panelled bar room pouring well-kept cask ales and a short list of classic mixed drinks, with standing room at the counter and a handful of snug tables, and below it a wide placeholder panel labelled "Placeholder: a freshly poured dark stout settling on the bar". Nothing else stands in this section.

## Restaurant and Grill Room

A centred uppercase heading "Restaurant & Grill Room", one large italic paragraph describing the upstairs dining room, its open ember grill, and produce sourced from named-in-fiction farms and day boats, and a wide placeholder panel labelled "Placeholder: upstairs grill room, open hearth and rows of linen-set tables".

## Private Dining Rooms

A centred uppercase heading "Private Dining Rooms", one large italic paragraph describing four panelled rooms above the bar that together seat up to sixty guests for feasts, tastings, and small celebrations, and a wide placeholder panel labelled "Placeholder: private dining room with a long oak table and low lamplight". The paragraph ends with the events contact address, events@hartwell-arms.example.

## Menus

A centred uppercase heading "Menus" above a vertical stack of nine bordered italic serif buttons, each a plain in-page anchor with an instant hover colour change: "Bar Snacks", "Lunch", "Supper", "Sunday Roast", "Puddings", "Wine List", "Cocktails", "Feasting Menus", and "Children's Menu". No menu documents open; the buttons are presentational.

## Hours

A narrow centred column headed "Hours". First a subheading "Pub" with two-column day-and-time rows: Monday to Saturday, 11.00–23.00; Sunday, 11.00–22.00. Then a subheading "Kitchen" in the same row format: Monday to Saturday, first sitting 12.00 and last sitting 22.00; Sunday, first sitting 12.00 and last sitting 21.00. Rows are separated by hairlines in deep green at partial opacity.

## Join the team

A centred uppercase heading "Join the team" and one italic line inviting applications from cooks, bartenders, and floor staff, ending with the careers contact address, careers@hartwell-arms.example.

## Ember-grill band

A full-width placeholder band labelled "Placeholder: cuts of meat and whole fish cooking over glowing embers", sitting between the careers section and the voucher band with no heading and no caption.

## Gift Vouchers

A bright yellow band with a centred uppercase heading "Gift Vouchers", one italic line noting that vouchers are available in increments of ten pounds and can be spent in the bar or the dining room, and a bordered button reading "Buy a voucher" with an instant hover inversion. The button is a plain in-page anchor.

## Frequently Asked Questions

A darker-green band with pale-cream text. The heading "Frequently Asked Questions" is stacked across three centred lines. Below it, one long static column of questions and short answers in upright serif — no accordions and no expanding controls. Cover, in paraphrased fictional terms: how far ahead tables can be booked and when new dates are released; the largest party that can book online; feasting menus for bigger groups; Sunday roast serving times; whether the terrace takes bookings; the set lunch menu; prams and pushchairs; whether the pub itself takes reservations; bar snacks at the counter; dogs in the bar but not the dining room; laptops in the bar during quiet hours; step-free access; private hire of the whole house; spending gift vouchers; joining a waiting list for fully booked services; children in the bar in the evening; dress code; corkage for special bottles; and vegan options on every menu. Keep each answer to two or three sentences.

## Keep me posted

A small stag motif drawn in mustard line work, a centred uppercase heading "Keep me posted", one italic line promising occasional news of menus and events, a centred email field with an italic prompt, and a bordered button reading "Sign up". The field and button are presentational: submitting does nothing and no address leaves the page.

## Footer

Four left-aligned uppercase columns in small wide-spaced type: the address block for 14 Lantern Row, Bramblewick; section links to the pub, restaurant, private dining, menus, and hours; legal and social links as plain in-page anchors; and the enquiries address, enquiries@hartwell-arms.example. Footer links change colour instantly on hover.

## Booking panel

Pressing the fixed "Book now" button opens a fixed full-height deep-green panel that travels in by width at the measured 500 ms timing, holding a close control and three presentational fields labelled "Date", "Time", and "Party size", with a short italic note that reservations are confirmed by the house. Links inside the panel transition at the measured 300 ms. The close control returns the panel to zero width at the same 500 ms. No third-party widget is embedded, no calendar is functional, and no booking is submitted.

## §8A Motion Table

Rendered capture at 1440 by 900 and at 390 by 844 each recorded three started animations, and all three belonged to an embedded third-party booking widget rather than to the page itself: a stage enter effect at 350 ms, a placeholder shimmer at 1000 ms, and a progress line at 800 ms. The page's own stylesheets declare no keyframe animations at all, which the capture confirms — no scroll-triggered reveals, no parallax, and no looping motion were recorded at either size, on a page roughly thirteen and a half thousand pixels tall on desktop and eleven and a half thousand on mobile. Because the widget is not rebuilt, its internal animations are recorded here for honesty and are not to be built. The buildable motion comes from measured stylesheet values and script literals, in that order of trust after rendered evidence. Anything marked not recorded must change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Full-viewport green reveal overlay | Overlay holds at full opacity, then fades away to expose the hero; script-literal timings | 1000 ms hold, then 750 ms fade | not recorded |
| Click | Booking panel | Panel opens and closes by width between zero and full panel width; measured stylesheet value | 500 ms | not recorded |
| Hover | Links inside the booking panel | Colour change; measured stylesheet value | 300 ms | not recorded |
| Hover | Fixed Menus, Hours, and FAQ labels | Label turns yellow and gains a yellow underline; no transition declared, so the change is instant | not recorded | not recorded |
| Hover | Hero panel calls to action | Colours invert; no transition declared, so the change is instant | not recorded | not recorded |
| Hover | Menu buttons, voucher button, footer and address links | Colour changes; no transitions declared, so each change is instant | not recorded | not recorded |
| Click | In-page anchor links | Page scrolls smoothly to the section; smooth scrolling is declared with no millisecond value | not recorded | not recorded |
| Load / scroll | Page sections | No scroll-triggered reveal, parallax, or looping animation recorded in either rendered capture | not recorded | not recorded |
| Widget only — do not build | Embedded booking widget stage | Enter effect recorded in rendered capture at both sizes | 350 ms | ease per keyframe |
| Widget only — do not build | Embedded booking widget placeholder | Shimmer recorded in rendered capture at both sizes | 1000 ms | ease per keyframe |
| Widget only — do not build | Embedded booking widget progress line | Loading line recorded in rendered capture at both sizes | 800 ms | ease-in-out per keyframe |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and the page is a long single column at each. On wide screens the hero panels stand side by side with a vertical divider; on narrow screens they stack in two halves with a horizontal divider, the wordmark and fixed labels shrink, section padding reduces, and the footer columns stack. The fixed top labels and the bottom booking button remain in place at both sizes, and the booking panel covers more of the width on narrow screens. Exact breakpoint widths beyond the wide/narrow divide were not separately verified in rendered capture, so choose one conservative breakpoint that preserves this hierarchy, keep every control reachable by keyboard, and never rely on hover alone to convey state.

## What does not exist

- No consent or cookie banner, floating consent icon, welcome popup, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only.
- No embedded third-party booking widget and none of its internal animations; the booking panel is presentational.
- No working reservation flow, calendar, mailing-list submission, or menu documents.
- No accordion behaviour in the question-and-answer band; it is one static column.
- No scroll-triggered reveals, parallax, carousels, or looping animation of any kind.
- No shop, news block, team page, gallery grid, or map embed.

## Build

One self-contained page with semantic landmarks: a header for the fixed labels, a main element holding the hero and each centred section in order, the question-and-answer band and voucher band as their own sections, a footer with the four columns, and the booking panel as a dialog that traps focus while open, closes on Escape and on its close control, and returns focus to the booking button. Custom properties for the seven measured colours, square corners throughout, and the measured durations from the motion table applied exactly: the reveal overlay holds 1000 ms and fades over 750 ms once on first load, the booking panel travels by width over 500 ms, and panel links transition over 300 ms. Hover states are instant. Every placeholder panel carries a text alternative, every control is keyboard reachable with a visible focus outline, and the page remains fully readable with scripting disabled because all content rests in its final state and the reveal overlay simply never appears.

## Verify

Check the finished page against this prompt: fixed Menus, Hours, and FAQ labels over a top scrim and a fixed dark-red "Book now" button at the bottom edge; a full-viewport split hero inside a thick green frame with two labelled placeholder panels, bordered calls to action that invert instantly on hover, the wordmark near the top, and the Lantern Row address near the bottom; a green reveal overlay holding 1000 ms and fading over 750 ms on load only; centred pub, restaurant, and private-dining sections each with one italic paragraph and one placeholder panel; nine bordered menu buttons; hours rows for pub and kitchen with the stated times; a careers line; a full-width ember-grill placeholder band; a yellow voucher band; a darker-green question-and-answer band with a three-line heading and a static column of answers; a stag motif, signup heading, and presentational email field; a four-column footer; a booking panel travelling by width over 500 ms with presentational date, time, and party-size fields and a working close control; only the seven measured hex values anywhere; no external media, no real house, street, or town names, and no addresses other than .example; and reduced-motion mode showing the hero settled with no overlay and the panel opening instantly.
