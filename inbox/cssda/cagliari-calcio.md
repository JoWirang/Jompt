---
title: Northport Athletic Club Home
sourceUrl: https://cagliaricalcio.com/en/
siteType: Editorial
author: tole
tags: football club, sports news, fixtures, squad, club store
---

# Northport Athletic Club Home

## Role

You are a front-end developer rebuilding, as a single self-contained page, the homepage of a fictional professional football club. The club is called Northport Athletic, its colours are deep navy and crimson, and its supporters are nicknamed the Harbour Reds. Every name on the page — the club, its opponents, its players, its stadium, its competition, its sponsors, its prices and its headlines — is invented for this build. Do not use any real club, league, player, sponsor or venue name anywhere.

## Goal

Recreate the feel and structure of a top-flight club's official homepage: a tall navy mega-menu header, a full-bleed hero news carousel, a fixtures strip with a live countdown to the next match, a latest-news grid, a club-store jersey rail, a membership banner, a horizontally scrolling first-team squad rail, a partners row, and a dense navy footer. The page must read as an editorial sports product first and a shop second: big condensed uppercase headlines, generous photography placeholders, small uppercase category-and-date labels, and restrained 400ms motion throughout.

## Rules

- One page, no routing. Every link is a placeholder pointing at a `.example` address or an in-page anchor; never link to a real domain.
- All imagery is a labelled placeholder box: a solid navy or grey rectangle with a centred caption such as "Hero photo — squad celebrating" and the intended aspect ratio written inside. No external images, no hotlinked crests, no drawn logos. The club crest is a simple shield outline containing the letters "NA".
- Copy is fictional and written out in full below; use it as given, including the invented headlines, player names, shirt numbers, scorelines and prices.
- Colours come only from the measured palette in §1. Do not introduce any other colour value; where a tint is needed, use opacity over a palette colour.
- Type is described by character in §1. Use locally available sans-serif stacks that match that character; do not load or name a proprietary typeface.
- Motion timings come only from §8A. Anything marked "not recorded" must be built without a claimed duration — use an instant state change or the nearest tabled timing, and do not invent a number.
- No consent or cookie banner of any kind is built, even though such overlays exist on many club sites. Nothing slides in from the bottom on load.
- No autoplay sound, no autoplaying video with audio, no pop-up, no newsletter modal.
- The countdown is computed from a fixed fictional kickoff offset so it always shows plausible values; it never reaches a real fixture.

# Replica Specification

## §1 Palette and type

Measured palette, seven values and no others anywhere in the build:

- Deep navy, the primary brand field for header, footer, buttons and headings on light: #002b49
- Darker navy, the deepest field, used for the footer base, hero overlay gradient end and pressed states: #001d32
- Lifted navy, used for hover fields, card washes over navy and the countdown panel: #0b3b5b
- Crimson, the accent for category labels, the active menu selector, scoreline chips, prices' call-to-action underline and the membership banner: #a52838
- Dark crimson, the accent's hover and shadow partner: #811f2b
- White, text on navy, page background and card surfaces: #fff
- Pale grey, section wash behind the store and news areas and placeholder-box fill on light: #f3f3f3

Black appears only as photographic placeholder shading via opacity, never as a separate colour value. Body text on light is the deep navy at full strength for headings and at roughly eighty percent opacity for paragraphs. Hairlines are the deep navy at twelve percent opacity on light, and white at sixteen percent opacity on navy.

Type character, three voices:

1. Display voice: a condensed grotesque sans, uppercase, tight letter-spacing, used for the mega-menu items, section titles, hero headlines, scorelines and shirt numbers. Weights feel medium to semibold; the condensation is the point — tall, narrow letterforms that let long headlines sit on two lines.
2. Extended voice: a wide, spaced grotesque sans, uppercase, used sparingly for eyebrow labels, the membership wordmark and footer column headings. Letter-spacing is visibly open.
3. Text voice: a geometric-humanist sans, sentence case, medium weight for UI labels and regular for paragraphs, used for news excerpts, dates, buttons, prices and footer links.

Measured size scale to follow: menu items 1.5rem on wide screens stepping to 1.4rem in the mid range; section titles around 3rem; hero headlines clamp between 2.6rem and 4rem; card headlines 1.3rem to 1.5rem; category labels 1rem to 1.2rem in the display voice, uppercase; body copy 1rem to 1.1rem; small meta 12px to 14px; the giant membership wordmark up to 8rem in the extended voice; shirt numbers up to 6rem in the display voice, often ghosted behind the player placeholder. Line-height is tight on display text, about 1.05, and relaxed on paragraphs, about 1.5.

Geometry measured from the source layout: header height 7.5rem on wide screens, 6rem in the mid range, 4rem on small screens. Side page spacing is 3.5vw, tightening to 2.5vw on small screens. Image and card corner radius is 14px, tightening to 8px on small screens. Pills and circular controls are fully round. Buttons are rectangular with the 14px radius or fully pill-shaped for small calls to action; both forms appear, pills for "Discover more" style links, rounded rectangles for store actions.

## Header and mega menu

A fixed header, deep navy #002b49, full width, 7.5rem tall on wide screens. Left: the shield crest placeholder, about seventy percent of the header height, beside a two-line wordmark in the display voice reading "NORTHPORT" over "ATHLETIC" in white, with "ATHLETIC" in crimson. Centre to right: five primary menu items in the display voice, uppercase, white, 1.5rem — News, Media House, Teams, The Harbour, Tickets — followed by a Store item set apart with a crimson underline, a search icon button, a Museum text link, and a language toggle reading "ENG / ITA" style but fictionalised as "ENG / LOC" with ENG active in crimson.

Hovering or focusing a primary item opens a mega-menu panel directly beneath the header: a navy field slightly lifted toward #0b3b5b, containing a column of submenu links in white display type, each link paired with a small thumbnail placeholder box to its left, and a large feature placeholder image occupying the right third of the panel. Submenu entries for News are: Latest News, First Team, Women's Team, Youth Sector, Harbour World. For Media House: Club TV, Harbour Stories, The Podcast. For Teams: First Team, Women, Youth Teams, Academy. For The Harbour: Club History, Be As One, Partners, Organisation, Club Documents, Summer Camp, Contacts. For Tickets: Tickets, Season Pass, Ticket Office, Harbour Arena, Supporter Liaison.

The signature header motion, rendered and measured, is a selector bar that slides horizontally beneath the menu items to the hovered item in 500ms with a strong ease-out curve, cubic-bezier(0.19, 1, 0.22, 1), while the item's background wash fades in over 400ms with plain ease. Submenu text reveals with a clip-path wipe and a visibility toggle, both 400ms ease-out. The header itself translates vertically over 400ms ease-out when it hides on scroll down and returns on scroll up; build exactly that behaviour — hide after scrolling past roughly one header height downward, reveal on any upward scroll, always visible at the very top.

On small screens the header compresses to 4rem, the wordmark drops to one line, primary items disappear behind a hamburger button at the right, and opening it presents a full-screen navy overlay menu: primary items as large display-type rows, each expanding an accordion of its submenu links, a Back row at the top of each expanded group, then Store, Museum and the language toggle stacked below. The accordion height animation timing is not recorded as rendered evidence; a scripted duration exists in the source bundle but was not observed on this page, so build it with the tabled 400ms ease-in-out family timing and do not claim more.

A search icon opens a full-width navy search bar sliding down from beneath the header with a single large input reading "Search the site" and a close cross. Its slide timing is not recorded; use the 400ms ease-out header family.

## Hero news carousel

Immediately below the header, a full-bleed hero, roughly ninety percent of the viewport height on desktop, built as a carousel of five news slides. Each slide is a full-bleed photographic placeholder box — labelled, for example, "Hero photo — captain leading the team out" — under a navy gradient that deepens toward #001d32 at the bottom left. Over it, bottom-left aligned within the 3.5vw side spacing: a small uppercase label row in white and crimson reading "First Team — 19/12/2026" style, then the headline in the display voice, white, uppercase, up to 4rem, maximum two or three lines, then a pill call to action, white outline, transparent fill, reading "Discover more", which fills crimson on hover.

The five fictional slides, in order:

1. Label "First Team — 19/12/2026", headline "Squad list named for the trip to Eastvale", placeholder "Hero photo — training ground, morning session".
2. Label "First Team — 19/12/2026", headline "Press room: the coach looks ahead to Eastvale away", placeholder "Hero photo — press conference backdrop".
3. Label "First Team — 16/12/2026", headline "An open letter to our supporters and to the harbour city", placeholder "Hero photo — supporters' banner in the home end".
4. Label "Latest News — 16/12/2026", headline "Ownership transition completed and new board appointed", placeholder "Hero photo — stadium exterior at dusk".
5. Label "First Team — 10/12/2026", headline "Eastvale away: information for travelling supporters", placeholder "Hero photo — away end flags".

Carousel controls sit at the bottom right: previous and next circular outline buttons and a row of progress indicators. The previous control starts in a disabled state on the first slide; its opacity transition is a rendered, measured 400ms plain ease, and that same fade applies whenever a control enables or disables. Slide change animation itself — whether slides crossfade, slide, or wipe — was not captured as a distinct rendered event and is not recorded; build a 400ms ease crossfade as the conservative family choice and label it as such in code comments only, never as a measured fact in visible copy. Auto-advance timing is likewise not recorded; if autoplay is implemented at all, pause it on hover, focus and touch, and never advance while the tab is hidden. A safer build is manual-only advance.

Above the hero's bottom edge, or directly beneath it on smaller screens, a thin crimson progress rule may indicate slide position; keep it 5px tall, matching the measured progress-bar height token.

## Latest matches and next-match countdown

A white section titled "Latest matches" in the display voice, navy, around 3rem, with a right-aligned text link "All matches" underlined in crimson. The section is a horizontal rail of match cards, each card white with a hairline border and 14px radius, containing: date line in small uppercase meta, venue name, kickoff time or final score in large display type, competition label "Harbour Premier League" with a matchday line such as "Matchday 16", then two rows pairing a small crest placeholder circle with each club name — Northport Athletic against fictional opponents Eastvale, Southmere, Kingsport, Westbrook, Milltown and Ashford Rovers.

The first card is the next match and is visually distinct: navy #002b49 field, white text, labelled "Next match", date "20 December (Sun)", venue "Harbour Arena", time "15:00", and below the pairing a countdown block headed "The match starts in" with four units — days, hours, minutes, seconds — each a large display numeral over a tiny uppercase unit label, separated by hairlines. The countdown ticks every second; the one-second interval is a scripted literal in the source bundle, and the digit change itself has no transition — numerals simply replace. Build the kickoff as a fixed offset a few days in the future from first load so the countdown always reads plausibly, and freeze at zeros rather than going negative.

Played cards show the score in place of the time, for example 0–0, 3–1, 0–1, 2–0, 1–0 and 2–1 across the six fictional results, and a small text link "Relive the match" in crimson. Cards scroll horizontally with native overflow and snap points; drag-to-scroll is optional. Card hover lift or shadow timing is not recorded; keep hover to a border colour change using the 400ms ease family.

## Latest news grid

A pale grey #f3f3f3 washed section titled "Latest news" with a right-aligned "All the news" link. Below, a grid of six news cards, three across on wide screens, two in the mid range, one stacked on small screens. Each card: a 16:9 photographic placeholder box with 14px radius, a label row "First Team — 19/12/2026" in crimson and navy, and a headline in the display voice at 1.3rem to 1.5rem, navy, uppercase, two lines maximum with ellipsis. The six fictional headlines: "Squad list named for the trip to Eastvale"; "Press room: the coach looks ahead to Eastvale away"; "Technical drills under the lights"; "Possession work and small-sided games"; "An open letter to our supporters"; "Preparing for Eastvale: the week in training". Dates descend from 19/12/2026 to 16/12/2026.

Card image placeholders scale very slightly inside their clipped frames on hover in many club builds, but that transform was not captured as a rendered event here and its timing is not recorded. If implemented, use the measured CSS family timing of 400ms ease-in-out — the single most common transition in the source stylesheet — and keep the scale subtle, no more than a few percent. Headline colour shifts from navy to crimson on hover over the same 400ms ease-in-out, which is the measured colour-transition family.

## Club store rail

A light section, centred heading stack: small uppercase eyebrow "Shop online" in crimson, then "Northport Store" in display type around 3rem, navy. Below, three product cards in a row, each a tall portrait placeholder box labelled "Home shirt 26/27 — front view" and likewise Away and Third, on pale grey, with the product name in display type beneath, a price line reading "99.00 EUR" in the text voice, and a pill button "Buy the shirt" in navy with white text that shifts to crimson on hover over 400ms ease-in-out. Prices are fictional and identical across the three shirts, matching the flat pricing pattern observed. Beneath the rail, a centred outline pill link "Official shop".

The home shirt placeholder carries a diagonal crimson sash graphic drawn with CSS over the navy field to suggest a halved shirt design; the away is white with a navy sash; the third is crimson with a white sash. These are flat colour-block suggestions, not garment illustrations, and each box keeps its text label visible.

## Membership banner

A full-width crimson #a52838 banner, generous vertical padding, centred content: a small eyebrow "Discover our membership" in white extended type, then the single word "HARBOURITES" in the extended voice, white, up to 8rem, letter-spacing open, then a white pill button "Discover more" with crimson text. A faint oversized shield outline watermark sits behind the word, white at low opacity, clipped by the banner edges. No motion is recorded for this banner; it is static. Do not add parallax — none was observed.

## First-team squad rail

A navy #001d32 to #002b49 section titled "Teams" as eyebrow and "First Team" as the display heading in white, with a right-aligned link "Discover First Team". The body is a long horizontal rail of player cards, each card a portrait placeholder box in lifted navy #0b3b5b with 14px radius, containing a ghosted giant shirt number in white at low opacity behind a centred silhouette placeholder label such as "Player portrait — goalkeeper", the player's surname in large display type, first name in smaller text voice, the shirt number repeated small in crimson, and two stacked text links: "Check out the stats" and "Buy the shirt", both white with crimson underline on hover.

Use thirty fictional players so the rail feels deep, surnames and numbers in this spirit: Marlow 1, Venn 12, Ostrov 31, Bianchi 24, Ferri 2, Haddad 3, Serra 6, Duarte 15, Kovac 18, Lindqvist 21, Marek 22, Okafor 26, Zeller 28, Iversen 25, Romano 29, Almeida 32, Pintor 23, Brandt 33, Vidal 4, Ndiaye 8, Greco 10, Serravalle 14, Rogan 20, Prato 16, Litov 27, Falco 90, Kilian 9, Felton 17, Beltran 19, Pavone 30. First names are invented single names paired with each surname. The rail scrolls horizontally with snap; previous and next circular controls at the section's top right fade with the measured 400ms ease opacity when they reach their disabled ends, exactly as the hero controls do. Below the rail, a centred outline pill "Go to the team".

Player card hover behaviour beyond link underlines is not recorded; do not invent a lift, tilt or flip.

## Partners and follow row

A white section titled "Our partners" in display type with an "All partners" link, containing a row of eight sponsor placeholder boxes — pale grey rectangles each labelled "Partner logo" with a fictional wordmark beneath in the extended voice, names such as Harbour Bank, Nordwind, Velora, Portside Energy, Alba Foods, Triton Air, Maris Insurance and Kite Mobile. Logos are text only, navy at seventy percent opacity, no drawn marks. Beneath, a "Follow us" row: five circular outline icon buttons labelled with text initials for the usual social channels, navy outline, filling crimson on hover over 400ms ease-in-out. No follower counts, no embedded feeds.

## Footer

A deep navy #001d32 footer. Top area: the crest placeholder and wordmark at left, then five link columns mirroring the mega menu — News, Media House, Teams, The Harbour, Tickets — each column headed in the extended voice, white, with submenu links in the text voice at white eighty percent opacity, shifting to full white and a crimson underline on hover over 400ms ease-in-out. A language row offers "English / Local" as text links. A legal row carries Privacy Policy, Cookie Policy and Accessibility links as plain text links only — these are footer links, not banners, and nothing about them pops up. The base line reads "Copyright © 2026 Northport Athletic FC" with a fictional registration line and a Credits link. Footer layout stacks to two columns, then one, on small screens, with column headings becoming accordion rows only if space demands; accordion timing follows the header family note above.

## §8A Motion Table

Evidence order applied: rendered capture first, then measured stylesheet values, then scripted literals, then visual impression. Unobserved items are marked "not recorded" and carry no invented duration. Consent-overlay animation events were excluded from the genuine count and are not specified for rebuild; a small number of such events, plus their close control, appeared in capture and are deliberately omitted from this specification. No spinner, loader or zero-duration artefacts were counted.

| Element / trigger | Property | Duration | Easing | Evidence |
|---|---|---|---|---|
| Menu selector bar sliding to hovered item | transform | 500ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered, desktop |
| Menu item background wash on hover | opacity | 400ms | ease | Rendered, desktop |
| Submenu text reveal | clip-path | 400ms | ease-out | Rendered, desktop and mobile |
| Submenu text show/hide | visibility | 400ms | ease-out | Rendered, desktop |
| Header hide on scroll down / show on scroll up | transform | 400ms | ease-out | Rendered, desktop and mobile |
| Carousel previous/next control enable-disable | opacity | 400ms | ease | Rendered, desktop and mobile |
| Generic height change, accordion family | height | 400ms | ease-in-out | Rendered once on desktop; also the dominant measured stylesheet pattern |
| Colour changes, links and buttons | color | 400ms | ease-in-out | Measured stylesheet, most common family |
| General property transitions | all | 400ms | ease-in-out | Measured stylesheet, most common family |
| Secondary transitions | various | 300ms | ease / ease-out | Measured stylesheet, second most common |
| Small control transitions | bottom / transform | 300ms | ease-out | Measured stylesheet |
| Quick fades | opacity | 200ms | ease | Measured stylesheet, minor family |
| Mid transitions | various | 250ms, 350ms, 500ms | ease-in-out | Measured stylesheet, minor families |
| Scripted tween durations in bundle | various | 300ms, 400ms, 500ms, 600ms, 800ms, 1000ms, 1200ms | power-family easings | Scripted literals only; individual homepage triggers not all observed |
| Accordion corner-radius tween | border-radius | 600ms | not recorded | Scripted literal only |
| Countdown tick | text replacement | 1000ms interval | none | Scripted literal |
| Hero slide change | not recorded | not recorded | not recorded | Not captured as a distinct rendered event |
| Hero autoplay interval | not recorded | not recorded | not recorded | Not observed |
| News card image zoom | not recorded | not recorded | not recorded | Not captured |
| Squad rail scroll animation | not recorded | not recorded | not recorded | Native scroll assumed |
| Search bar slide | not recorded | not recorded | not recorded | Not captured |
| Membership banner motion | none observed | — | — | Static in capture |
| Page-load entrance choreography | not recorded | not recorded | not recorded | No entrance sequence captured |

Rendered genuine started events behind this table: 27 on desktop and 14 on mobile after excluding consent-overlay events from raw started counts of 31 and 16 respectively. The dominant rendered signature is unmistakable: almost everything is 400ms, the menu selector alone runs 500ms on its strong ease-out curve, and there is no long cinematic choreography anywhere on the page. Build motion to that restraint. Respect reduced-motion preferences by removing the header hide/show translation, the selector slide and any carousel crossfade, leaving instant state changes.

## Responsive

Both viewports were captured: desktop at 1440×900 with a page height of about 6562px, and mobile at 390×844 with a page height of about 8418px, so the stacked mobile layout is verified as substantially taller, with the same section order. The principal measured breakpoint is 899px: at and below it the header drops to its small form, side spacing tightens from 3.5vw to 2.5vw, image radius tightens from 14px to 8px, and multi-column grids collapse. Mid-range bands at 1024–1279px and 1024–1680px step the header to 6rem and menu type to 1.4rem; a wide band from 1681px upward restores the full 7.5rem header and larger display sizes. A very small band at 340px and below further shrinks display type so headlines never overflow.

Section behaviour across widths: hero headline clamps down and the label row wraps; match cards, store cards and player cards remain horizontal rails at every width rather than wrapping, with card widths growing proportionally on mobile so roughly one and a quarter cards show, signalling scrollability; the news grid goes three, two, one; the membership wordmark scales with viewport width so it never clips; partner boxes wrap to two per row on mobile; footer columns stack. The mega menu exists only above 899px; below it the full-screen overlay menu replaces it entirely, and submenu clip-path reveals were still rendered on mobile, indicating the overlay groups animate with the same 400ms ease-out family.

Honest limits: tablet portrait behaviour between 744px and 899px is inferred from the breakpoint structure rather than separately captured; landscape phone behaviour is not recorded; the exact card widths inside rails at intermediate widths are not recorded and should be chosen so the next card always peeks into view.

## What does not exist

- No consent banner, cookie notice, preferences dialog or bottom slide-in of any kind.
- No real club, league, player, sponsor, stadium or broadcaster name, crest or logo.
- No live scores, real fixtures, league table, or data feed; every scoreline is fictional and static.
- No ticket purchase flow, seat map, basket, checkout or account login.
- No video player, audio player or podcast embed, despite media menu labels.
- No newsletter modal, exit-intent pop-up, app-install banner or push-notification prompt.
- No parallax scrolling, scroll-jacking, pinned sequences or page-load preloader.
- No dark-mode toggle; the navy-and-white scheme is fixed.
- No comments, forum, chat widget or supporter wall.
- No language actually switches; the language toggle is a visual placeholder.

## Build

Build one self-contained page with semantic landmarks: header with nav, main containing hero, matches, news, store, membership, squad and partners sections in that order, and footer. Use CSS custom properties for the seven palette values, the three header heights, side spacing and radii, switching them at the 899px breakpoint and the mid and wide bands. Implement the mega menu with hover and focus-within on desktop and a button-driven overlay below 899px; the selector bar is a single absolutely positioned element translated to the active item. Implement rails with overflow-x auto, scroll snap and hidden scrollbars, plus previous/next buttons that scroll by one card and toggle their disabled opacity with the 400ms ease. Implement the countdown with a one-second interval against a stored fictional offset. All placeholder boxes are divs with role img and an aria-label matching their visible caption. Links use `.example` addresses, for example https://tickets.northport.example/ and mailto:hello@northport.example where an email is needed. Keep total motion inside §8A; where the table says not recorded, prefer instant changes.

## Verify

Check the finished page at 1440×900 and 390×844. Confirm the header is 7.5rem tall on desktop and 4rem on mobile, hides on scroll down and returns on scroll up over 400ms ease-out, and that the menu selector slides in 500ms on its cubic-bezier curve while submenu text wipes in over 400ms. Confirm carousel controls fade over 400ms ease at their disabled ends, the countdown ticks each second without transition, and no consent banner, modal or pop-up appears at any point. Confirm only the seven palette values appear as colour values in the code, no proprietary typeface is named or loaded, every image is a labelled placeholder, every name and price is fictional, and every link resolves to a `.example` address or an in-page anchor. Confirm the news grid reflows three-two-one, rails peek their next card on mobile, the membership wordmark never clips, and reduced-motion settings remove translation and crossfade motion. Finally, confirm nothing on the page claims a timing that §8A marks not recorded.
