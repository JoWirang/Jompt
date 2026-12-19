---
title: Pepper Lantern
sourceUrl: https://www.malaproject.com/
siteType: Food & Drink
author: tole
tags: restaurant, video-homepage, bilingual-nav, press-list, cycling-lines
---

# Pepper Lantern

## Role

You are a front-end developer building the homepage and About view of Pepper Lantern, a restaurant brand serving modern pepper-and-chilli cooking. The homepage is one fixed full-screen frame that does not scroll: a shifting multicolour wash fills the screen, a single row of small red bilingual navigation runs across the top with the restaurant wordmark at its centre, a large wordmark sits in the middle of the screen on arrival, a small music-note mute button rests at the bottom left, a rounded gallery thumbnail rests at the bottom right, and a yellow-outlined bilingual line cycles through four short phrases at the bottom centre. The About view keeps the same coloured wash behind a centred column: a large red vertical band carrying black serif text, two photographs, a bright pink press list of ten entries, and a footer, with a fixed yellow-outlined line overlapping the content at the bottom centre as the column scrolls. There is no menu page, ordering flow, reservation form, login, or checkout in this build.

## Goal

The page should feel like a glowing lantern held up in a dark room: saturated red type and a hot pink press band against a slow, blurry wash of peach, blue, green, and deep blue, with yellow-outlined phrases drifting at the bottom like subtitles. The design is bilingual throughout — every navigation item pairs an English word with Chinese characters — and that pairing is the identity as much as the colour is. The navigation is tiny and plain, while the About text is set huge in black serif on red, clipped by its own band. Every photograph and the moving background itself are labelled placeholder boxes; no real photography or video is loaded.

## Rules

- Use only the fictional restaurant name, phrases, press outlets, headlines, and copy written in this prompt. Invent no further dishes, locations, prices, people, or contact details.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; the peach, deep blue, yellow outline, and hot pink tones are described in words and mixed from those colours at partial opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The homepage is one fixed viewport with no scrolling. The About view is a second view of the same page, shown and hidden in place; only its centred column scrolls.
- Respect reduced-motion preferences: under reduced motion the cycling line shows its first phrase settled, the background wash and placeholders appear without fading, and the rotating footer seal stands still.
- All links point to in-page anchors only. "About" leads to the About view and the centre wordmark leads back home; every other navigation and footer item is static, inert text because its destination was not verified.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: shifting colour wash".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Signal red #f1001e: the small navigation text, the wordmark lettering, the mute button, and the great red band behind the About introduction.
- Deep red #c00000: the darker red paired with the signal red in the wordmark and at the shaded edges of the red band.
- Black #000000: the serif About text, the press headlines, and the black strokes inside the brush-style wordmark.
- Pale lilac-pink #eedaf6: the lightest pink tone, used for the pale areas of the press band and soft placeholder faces.
- Bright leaf green #96f08c: the green passages drifting through the background wash.
- Cornflower blue #5281c3: the blue passages of the background wash.
- Soft violet #ab9bff: the violet haze where the wash's blue and pink passages meet.

Colour beyond these values — the peach glow, the deep blue depths, the yellow outline of the bottom-centre phrases, and the full hot pink of the press band — is described in words only and mixed at partial opacity; no further hex value is introduced for them. The overall impression is red type and black serif over a luminous, slowly morphing wash, cut through by one band of red and one band of pink.

Typography by character only, never by name. The navigation uses a small plain sans-serif in red, each English word followed by its Chinese characters in the same small size. The wordmark, centre and top, uses brush-style, hand-drawn-looking lettering in red and black, with the Chinese characters in the same gestural hand. The About introduction and the press headlines use a large black serif, set big enough that the introduction is clipped by the edges of its red band. Press outlet names and dates use small plain sans-serif capitals. The bottom-centre phrases use outlined lettering — hollow letterforms edged in yellow — in both their English and Chinese lines. Nothing on the page is set in a monospace face.

## Home view — the colour wash background

The home view fills exactly one viewport and does not scroll; attempting to scroll does nothing. Behind everything sits a single fixed full-screen moving background: a shifting wash of colour — peach, blue, green, and deep blue — with blurry bright blobs and soft shapes drifting slowly across it, never resolving into a recognisable scene. Build it as a still placeholder panel labelled "Placeholder: shifting colour wash", composed of large soft-edged areas of the measured green, blue, and violet at partial opacity over a deep blue ground described in words, with a peach glow in words only. The panel fades in on arrival with the measured timing in the motion table, then rests settled; the continuous drifting itself is not reproduced, because it is driven by moving imagery whose timing was not recorded. The navigation and bottom bar sit above this panel and remain fully legible and clickable over it.

## Home view — top navigation

Across the top of the frame runs one row of small red text. At the left, four items: "About 关于", "Menu 菜单", "Gift Cards 礼品卡", and "Members 会员". At the centre, the wordmark "PEPPER LANTERN 麻辣灯笼" in red and black brush-style lettering. At the right, four items: "Order 订餐", "Reserve 预定", "Catering 大订单", and "Parties 宴会包场". The row is evenly spread, left group against the left margin, right group against the right margin, wordmark centred between them. "About" is a link to the About view and the centre wordmark is a link back to the home view; "Menu", "Gift Cards", "Members", "Order", "Reserve", "Catering", and "Parties" render as static, inert text in the same style, because their destinations were not verified — they open nothing and navigate nowhere. On hover, the Chinese characters of a navigation item shift very slightly sideways with the measured timing in the motion table; the English word, the colour, and the weight do not change. No underline, background fill, or dropdown appears on hover.

## Home view — centre wordmark

In the middle of the screen on arrival stands a large "PEPPER LANTERN" wordmark in the same red and black brush-style lettering, far bigger than the navigation wordmark, centred both ways over the colour wash. Build it visible and settled in the centre of the home view. Whether it later fades away and returns as part of the cycling system could not be isolated from the rendered evidence — the cycling children recorded in the motion table were not pinned to individual elements — so no disappearance is built; the wordmark simply rests in the centre, and the cycling is carried by the bottom-centre line alone.

## Home view — bottom bar

Three elements share the bottom of the frame. At the bottom left, a small red music-note button labelled "Mute": a note glyph with the word beside or beneath it, in the same small red as the navigation. It is static and inert — no audio exists in the build, so it mutes nothing and its icon does not change when chosen. At the bottom right, a rounded-rectangle gallery thumbnail showing food photographs, built as a labelled placeholder box reading "Placeholder: gallery — food photographs" in warm tones mixed from the measured colours; it fades in with the measured picture timing, gains a soft shadow with the measured button timing on hover, and is otherwise inert. Its exact size was not pinned down; as a build decision, make it a modest landscape rectangle, roughly a sixth of the viewport width on a wide screen, with clearly rounded corners.

At the bottom centre, yellow-outlined hollow lettering cycles through four bilingual phrases, each an English line with its Chinese line:

1. "Welcome to Pepper Lantern" / "欢迎光临麻辣灯笼"
2. "Craving something fiery?" / "馋辣了吗"
3. "♪ And oh, the lantern light ♪" / "♪ 哦，灯笼的光 ♪"
4. "♪ It glows for me ♪" / "♪ 为我而亮 ♪"

The cycle follows the measured system in the motion table: a new phrase takes over every 3000 ms, crossfading in opacity over 2000 ms with ease-in-out while slowly scaling from its natural size toward about a tenth larger over 5000 ms, linear. The phrases are stacked in the same centred position so the outgoing and incoming lines overlap during the crossfade. Under reduced motion, the first phrase shows settled and no cycling occurs. There is no other text on the home view: no headline, strapline, address, opening hours, or scroll cue.

## About view — introduction band

The About view replaces the home view when "About" is chosen; build it as a second view of the same page, shown and hidden in place rather than as a separate document, with the same colour wash placeholder fixed behind it and the same top navigation above. Down the centre runs a column narrower than the viewport. Its first element is a large red vertical band in the signal red, carrying black serif text set so large that the lines are clipped at the band's left and right edges. The text is built exactly as recorded here, clipped marks and all; the missing words are not completed and not invented:

"…is a restaurant brand founded with a mission to deliver joy through modern pepper-and-chilli cooking. From fiery Ember Pot [cut off] … comforting northern classics, [a] place to gather round with friends [and fami]ly."

"The Ember Pot is at the center of any Pepper Lantern order. Choose from endless combinations of meat, se…" (cut off).

The band's exact width and the text size were not pinned down; as a build decision, let the band span roughly the middle half of a wide viewport and set the serif large enough that each line overflows the band slightly on both sides, preserving the clipped, poster-like feel. The text does not move sideways; it rests clipped and settled.

## About view — photographs

Two photographs follow the introduction band, stacked in the centred column at the band's width, each built as a labelled placeholder box that fades in with the measured picture timing:

1. "Placeholder: round table with a pink tablecloth and shared dishes" — warm pink and red tones.
2. "Placeholder: two guests raising cocktails in a toast" — deep blue and violet tones with bright highlights described in words.

No captions accompany them, and they are not links.

## About view — press list

Below the photographs, a bright pink band carries the press list: ten entries, one per row, each with a small-caps outlet name at the left, a date at the right, and a large black serif headline beneath. The band is hot pink described in words, lightened toward the measured pale lilac-pink at its edges. The entries, in order:

1. LANTERN GUIDE — MAR 14 2024 — The Lantern Guide's Point of View
2. LANTERN GUIDE — FEB 02 2024 — Five Bib-Style Spots for a Prosperous New Year Table
3. HARBOR TODAY — JAN 26 2024 — Riverside Restaurants Celebrating the New Year
4. THE PANTRY REVIEW — JAN 19 2024 — Ember Pot, the Recipe
5. FLAVOR LEDGER — JAN 12 2024 — That's the Spirit
6. CITY EATS — JAN 09 2024 — Pepper Lantern Sets an Opening Date by the River
7. TABLEBOOK — JAN 05 2024 — The Guide to Celebrating the New Year, Pepper Lantern Edition
8. NIGHT MARKET NOTES — DEC 22 2023 — Ember Pot for New Year's Eve: Where to Celebrate
9. THE WEEKEND LIST — NOV 21 2023 — The Fourteen Best Tables Open on the Holiday Itself
10. GOLDEN FORK — NOV 14 2023 — The Founder of Pepper Lantern Wants Everyone to Have a Good Time

Beneath the tenth entry stands the line "VIEW ALL PRESS MENTIONS" in the same small capitals. Every entry and that line are inert text; choosing one opens nothing, because their destinations were not verified. No thumbnails, logos, or excerpts accompany the headlines.

## About view — footer

The column ends with a footer over the colour wash. Its items, in order: "Inquire 询问", "Subscribe to Lantern Mail <3 订阅灯笼邮件", "Press 媒体提及", "Careers 招聘", "Privacy Policy 隐私政策", "instagram", "facebook", "HarborEats", "©2026 Pepper Lantern.", and "Credits". The footer labels' colour was not recorded; as a build decision, render them in white described in words for legibility over the darker wash, in the small plain sans-serif. All footer items are inert text. A circular seal — ring lettering reading "PEPPER LANTERN • 麻辣灯笼 •" around a small lantern glyph, drawn as a labelled placeholder disc — sits in the footer and rotates continuously with the measured timing in the motion table; under reduced motion it stands still. Fixed at the bottom centre of the About view, overlapping the column as it scrolls, yellow-outlined hollow lettering reads "Remixed in Harbor City" / "旺于港城", settled and not cycling.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, hovering at each scroll step and clicking the non-anchor buttons. On desktop, 84 animations were recorded as started and 64 as cancelled; on mobile, 58 were recorded as started and 40 as cancelled. The home page measured exactly one viewport tall on both sizes — 900 px on desktop and 844 px on mobile — confirming it does not scroll. No intro gate was found on either viewport; the desktop click pass reached the mute switch and the gallery button, and the mobile click pass opened a dialog whose contents were not recorded. The headline finding against the earlier stylesheet-only table is that the cycling line is a measured system after all: on desktop a new cycling child began every 3000 ms (six successive starts spaced almost exactly 3000 ms apart), each crossfading over 2000 ms while scaling over 5000 ms — where the earlier table could only say the phrase changed every few seconds with no recorded timing. Counts below include repeated recordings of the same systems as the capture hovered and clicked; they are evidence of the systems, not a list of distinct elements to build.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Cycling phrase crossfade | Automatic, every 3000 ms | The bottom-centre bilingual phrase | A new phrase takes over: opacity crossfades while the outgoing phrase fades away; recorded seven times on desktop and once on mobile at this duration, with successive desktop starts spaced 3000 ms apart | 2000 ms | 0 ms | ease-in-out | Opacity only; one iteration; fill backwards | Measured in rendered capture; built as specified. One early desktop recording used a stepped easing at the same duration, consistent with the first child settling; the steady-state easing is ease-in-out |
| Cycling phrase slow scale | Automatic, with the crossfade | The bottom-centre bilingual phrase | The phrase scales slowly from its natural size toward about a tenth larger; sampling caught the visible child part-way and a hidden child reaching 1.1 scale at zero opacity; recorded eleven times on desktop and six on mobile | 5000 ms | 0 ms | linear | Scale only, 0% to 100%, both keyframes linear; one iteration; fill none | Measured in rendered capture; built as specified |
| Background wash fade-in | Load | The full-screen colour wash | The wash fades from transparent to fully opaque; sampling caught opacity rising from 0 to 1 on both viewports | 3000 ms | 0 ms | ease (per keyframe; the effect-level easing reads linear) | Opacity, 0% to 100%, both keyframes ease; one iteration; fill both | Measured in rendered capture on desktop and mobile; built on the placeholder panel |
| Picture fade-in | Load | Photographs and the gallery thumbnail | Each picture fades in from transparent; five staggered starts were recorded on each viewport, sampling caught an image rising from 0 toward 1 | 200 ms | 0 ms | ease-in-out | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop and mobile; built on the placeholder boxes |
| Navigation Chinese shift | Hover | The Chinese characters inside navigation items | The characters shift very slightly sideways — sampling caught a shift of about three-quarters of a pixel — recorded ten times on desktop, plus three zero-duration recordings | 100 ms | 0 ms | ease-in-out | Transform only; one iteration; fill backwards | Measured in rendered capture on desktop; not recorded on mobile, where there is no hover; built as a slight sideways shift |
| Mute switch path transform | Continuous and on interaction | The drawn paths of the music-note switch icon | The icon's paths transform repeatedly — the most-recorded system in the capture, dozens of starts on each viewport — settling near their natural scale in sampling; when the switch is hovered or pressed the same transform runs faster | 700 ms; 300 ms when hovered or pressed | 0 ms | cubic-bezier(0.25, 1, 0.5, 1) | Transform only; one iteration; fill backwards | Measured in rendered capture on desktop and mobile, matching the measured stylesheet values; the exact path shapes were not isolated, so the icon is built settled and inert with no invented path motion |
| Gallery button shadow | Hover or click | The gallery thumbnail button | A box shadow eases in; recorded once on desktop during the click pass | 300 ms | 0 ms | ease | Box shadow only; one iteration; fill backwards | Measured in rendered capture on desktop; built as the thumbnail's hover shadow |
| Footer seal rotation | Continuous | The circular footer seal | The seal rotates steadily; sampling on mobile caught it part-way through a turn; it appeared when the mobile dialog opened | 25000 ms | 0 ms | linear | Rotation, 0% to 100%, both keyframes linear; iterations infinite; fill none | Measured in rendered capture on mobile and in the stylesheet; built in the About footer |
| Dialog wipe-in | Click | A dialog opened by a mobile button | The dialog wipes in across twenty-one closely spaced keyframes; its contents were not recorded | 500 ms | 0 ms | ease (per keyframe; the effect-level easing reads linear) | Wipe, 0% to 100% in 5% steps, every keyframe ease; one iteration; fill none | Measured in rendered capture on mobile only; contents not recorded, so no dialog is built |
| Background shadow and card edge | Hover or load | Background and card pseudo-elements | Background-colour and edge changes in the stylesheet | 800 ms | not recorded | cubic-bezier(0.22, 1, 0.36, 1) | not recorded | Measured stylesheet value only; not recorded in the rendered capture — build nothing |
| Dialog wipe-out | Click | The dialog, closing | The dialog wipes out | 500 ms | not recorded | ease | Wipe-out | Measured stylesheet value only; no dialog is built |
| Page background colour | Page change | The page and its background | Background colour eases between pages | 1000 ms | not recorded | cubic-bezier(0.22, 1, 0.36, 1) | not recorded | Measured stylesheet value only; the About view switches plainly with no invented timing |
| Page exit wipes | Page change | The outgoing page container | Vertical wipe down, vertical wipe up, a slant wipe for one page type, and a split-out for the About page type | 800 ms; 700 ms for the split-out | not recorded | ease where recorded | Wipe and split keyframes | Measured stylesheet values only; not recorded in the rendered capture — build no page transition |
| Content intro and marquee | Load | A content element | Intro and marquee animations whose duration variables were unset, falling back to zero; no non-zero duration verified | not recorded | not recorded | linear | Intro and marquee keyframes | Not recorded — build no intro sequence and no marquee |
| Background drifting | Continuous | The colour wash | Blobs and shapes drift and morph slowly | not recorded | not recorded | not recorded | not recorded | Not recorded — driven by moving imagery; the placeholder panel rests settled after its fade-in |
| Gallery photo change | Continuous | The gallery thumbnail | The photograph inside changed between views in the original | not recorded | not recorded | not recorded | not recorded | Not recorded — build one settled placeholder thumbnail |
| Centre wordmark cycle | Load and continuous | The large centre wordmark | The wordmark was visible on first load and absent in some later views of the original; whether it joins the cycling system was not isolated in the capture | not recorded | not recorded | not recorded | not recorded | Not recorded — build the wordmark settled in the centre |

No other motion exists in the build: no scroll reveal, parallax, carousel, counter, or page transition. The kinetic character is the slow subtitle cycle — a new phrase every three seconds, crossfading and swelling slightly — over a wash that fades in once and holds still.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. On both sizes the home page measured exactly one viewport tall, the same cycling, wash fade, picture fade, and switch-path systems ran with the same durations and easings, and the mute and gallery buttons were present and clickable. The navigation Chinese shift and gallery shadow were recorded on desktop only, consistent with hover; the dialog wipe-in and footer seal rotation were recorded on mobile only, when a button opened the dialog. Fewer navigation items were hoverable on mobile — three targets against six on desktop — but the exact small-screen arrangement of the eight-item navigation row was not pinned down, and no breakpoint values were recorded, so treat the following as build decisions rather than observed facts. On narrow screens, keep the single fixed frame: let the left and right navigation groups wrap into two short rows beneath the centred wordmark, or shrink to fit on one row if they can, keeping every item legible in the small red type; scale the centre wordmark down to fit the width; keep the mute button at the bottom left, the gallery thumbnail at the bottom right at a smaller size, and the cycling phrase centred above them, allowing its English and Chinese lines to stack. In the About view, let the centred column widen toward the screen edges, keep the introduction clipped by its red band, and stack the press entries with the date beneath the outlet name if the row cannot fit. Nothing scrolls horizontally at any width, and the cycling timings are identical at both sizes.

## What does not exist

- No menu, ordering, reservation, gift-card, membership, catering, or parties page; those navigation items are inert text.
- No dialog or overlay menu, despite the measured mobile wipe; its contents were not recorded.
- No audio of any kind; the mute button is settled and inert, and its icon does not animate.
- No moving background imagery; the wash is a still labelled placeholder that fades in once.
- No gallery slideshow or photo change; one settled thumbnail placeholder.
- No centre-wordmark disappearance or return; it rests in the centre.
- No page transition, exit wipe, intro sequence, or marquee between views.
- No form, login, signup, checkout, search, or newsletter field; the subscribe line is inert text.
- No captions under the About photographs and no excerpts or logos in the press list.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography; every image is a labelled placeholder box.
- No monospace type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use generic sans-serif and serif stacks with a brush-style display treatment described in words, and the seven measured colours only, mixing the peach, deep blue, yellow, and hot pink tones at partial opacity. Lay the home view out as a single fixed viewport with no scrolling: the colour wash placeholder filling the screen and fading in over 3000 ms with ease; the top navigation row in small red text — "About 关于", "Menu 菜单", "Gift Cards 礼品卡", "Members 会员" at the left, the "PEPPER LANTERN 麻辣灯笼" wordmark at the centre, "Order 订餐", "Reserve 预定", "Catering 大订单", "Parties 宴会包场" at the right; the large centre wordmark settled over the wash; the red music-note "Mute" button at the bottom left, inert; the rounded gallery thumbnail placeholder at the bottom right, fading in over 200 ms with ease-in-out and gaining its shadow over 300 ms with ease on hover; and the bottom-centre yellow-outlined phrases cycling every 3000 ms, crossfading over 2000 ms with ease-in-out while scaling toward a tenth larger over 5000 ms, linear. Build the About view as a second view switched in place: the same wash and navigation, the red introduction band with the clipped black serif text exactly as written, the two labelled photograph placeholders, the hot pink press band with the ten fictional entries and "VIEW ALL PRESS MENTIONS", and the footer with its inert items, the rotating seal turning once every 25000 ms, linear and infinite, and the fixed "Remixed in Harbor City" / "旺于港城" line overlapping at the bottom centre. "About" and the centre wordmark switch between the views; everything else is inert. Under reduced motion, show the first phrase settled, skip every fade, and hold the seal still.

## Verify

- The home view fills exactly one viewport with no scrolling: colour wash placeholder, red bilingual navigation with the wordmark centred, large centre wordmark, mute button bottom left, gallery thumbnail bottom right, cycling phrase bottom centre, and nothing else.
- The wash fades in over 3000 ms with ease on arrival, then rests settled; no drifting, video, or audio plays.
- A new bottom-centre phrase takes over every 3000 ms, crossfading over 2000 ms with ease-in-out while scaling slowly toward a tenth larger over 5000 ms, linear, through all four bilingual phrases in order.
- Hovering a navigation item shifts its Chinese characters slightly sideways over 100 ms with ease-in-out and changes nothing else; hovering the gallery thumbnail eases its shadow in over 300 ms with ease.
- Choosing "About" switches in place to the About view: red band with the clipped serif text exactly as written, two labelled photograph placeholders, hot pink press band with ten entries and "VIEW ALL PRESS MENTIONS", footer with inert items and the seal rotating once every 25000 ms, and the fixed "Remixed in Harbor City" line overlapping at the bottom centre.
- Choosing the centre wordmark returns home; every other navigation item, press entry, and footer item is inert, and the mute button does nothing.
- Only the seven measured hex values appear in the build, and no real photography, logo, or artwork is loaded.
- No dialog, page transition, marquee, form, banner, popup, or external request appears anywhere.
- At 390 px wide the home frame still fits one viewport with legible navigation and the same cycling timings, nothing scrolls horizontally, and under reduced motion the first phrase shows settled with no fades and a still seal.
