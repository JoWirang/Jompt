---
title: Aram Velik
sourceUrl: https://riadmammadov.com
siteType: Music, Film & Entertainment
author: tole
tags: pianist-portfolio, oversized-typography, monochrome, scroll-scrubbed, concert-archive
---

# Aram Velik

## Role

You are a front-end developer building a one-page artist site for Aram Velik, a fictional pianist and composer who braids jazz improvisation with a modal folk tradition of his invented homeland. The page is a single long scrolling document with anchor sections only: a minimal fixed top bar, an enormous two-line name over a stack of rotated portrait placeholders, numbered full-height statement panels, a five-image gallery, a black inverted statement section, a black horizontal panel, a biography sequence, a list of six releases, a long concert archive, and a contacts close. Add nothing beyond this specification: no shop, no newsletter form, no tour-map, no press-kit download, no blog, and no separate sub-pages.

## Goal

One self-contained page that reads like a printed concert programme stretched to architectural scale: white ground ruled by fine vertical lines, near-black type, square corners everywhere, and colour carried only by black-and-white photography, which here becomes labelled placeholder panels. Motion is exact where rendered capture measured it — the hero portrait stack drops in photograph by photograph, earlier layers fade away, and the full-screen menu slides down while its icon morphs, all at measured millisecond values. The large scroll-driven movements (pinned portraits, oversized words travelling sideways, characters brightening on black) are paced by the scrollbar itself, so they carry no real-time duration and none may be invented for them. Load nothing external and play no audio.

## Rules

- Use only the fictional artist name, release titles, concert entries, places, and copy written in this prompt. No real person, venue, festival, institution, or social-network name appears anywhere.
- Keep the palette to the measured hex values in the palette section plus a near-black ground described in words; do not add further hex values anywhere, including shadows, gradients, and placeholder fills. Placeholder tonal fields are mixed from the measured greys and white at partial opacity.
- Motion must follow the measured values in the motion table. Rendered capture takes priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, the movement is either paced by scroll position with no millisecond value, or the element rests in its final readable state. Never invent a timing for the horizontal travel, the character brightening, or the row hover.
- Respect reduced-motion preferences: when reduced motion is requested, show the final portrait, every statement at full brightness, and all panels stacked and readable at once, with no stack sequence, no pinning, and the menu appearing instantly.
- All links point to in-page anchors or to addresses ending in .example. Contact addresses are booking@aram-velik.example and management@aram-velik.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: black-and-white portrait at a grand piano, three-quarter light".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these hex values:

- White #fff: the main page ground and the text on near-black panels.
- Cool grey #9ca3af: quiet secondary text, dates, and the resting tone of unbrightened statement characters.
- Pale grey #e5e7eb: the fine vertical rules and hairline dividers.
- Fully transparent #0000: shadow placeholders only; it paints nothing.

The inverted sections and the menu overlay sit on a near-black ground declared in functional notation rather than hex in the measured stylesheet, so no hex is published for it: use a near-black tone described in words and introduce no further hex value for it. There is no accent colour anywhere; all imagery is monochrome, and placeholder panels are tonal fields of the greys above with a label carrying the photographic description.

Typography by character only, never by name. Display type is an elegant, high-contrast face set at enormous sizes: the hero name runs at about 15.556vw across two lines, capped near 220px on very wide screens, and statement words are oversized enough to overflow their panels during horizontal travel. Labels — section numbers, menu entries, dates, genre words — are small uppercase sans-serif with calm tracking. Body copy is plain sans-serif at a comfortable reading size. Corners are square throughout; no border radius is declared anywhere. Side padding is about 5.556vw, widening to about 11.111vw on wide screens, and fine vertical rules in pale grey run the height of the light sections behind the content.

## Top bar and menu

A minimal fixed top bar carries the artist name "Aram Velik" at the left and a "Menu" button at the right, the button pairing its label with a three-bar icon. Activating it opens a full-screen near-black overlay with white text holding six large numbered anchor links — 01 Intro, 02 Gist, 03 Background, 04 Listen, 05 Live, 06 Media & contacts — each set large with its number small beside it. The overlay slides down from fully above the viewport at the measured 150 ms timing while the icon morphs: two bars rotate to forty-five degrees in opposite directions and shift sideways, and the third bar fades out, each at the same measured 150 ms. Closing reverses both. Hovering a menu link sends a wave through its characters, each character moving over 100 ms with a delay of its index times 100 ms, and returning the same way when the pointer leaves; that value comes from the page script and was not separately caught in rendered capture. Anchor links jump to their sections; nothing else stands in the bar — no search, no social icons, no language switcher.

## Hero

The hero sets "ARAM" over "VELIK" in two enormous lines across the ruled white ground. Behind and between the lines sits a stack of seven rotated portrait placeholder panels, each labelled as a black-and-white portrait study. On load the stack plays its measured entrance: the seven photographs drop in one after another from above, transparent and rotated at small alternating angles, each settling over 150 ms with delays stepping 0, 300, 600, 900, 1200, 1500, and 1800 ms on an ease-out curve, while six wrapper layers fade out over 700 ms with delays of 900, 1200, 1500, 1800, 2100, and 2400 ms, so the pile thins until a single portrait remains under the name. Beneath the name sits a short role statement in plain text: a pianist and composer from the invented port city of Velmar, writing for solo piano and small ensemble where jazz harmony meets modal folk melody. Nothing else competes in the hero: no call-to-action button, no scroll arrow badge, no date line.

## Intro statement

The first numbered panel, 01 Intro, is a full-height statement section. A portrait placeholder stays pinned while oversized statement words travel horizontally across it as the visitor scrolls; the words carry a short invented statement about listening for the note between two notes. The travel is scrubbed to scroll position — its progress follows the scrollbar, not elapsed time — so build it as scroll-linked movement with no millisecond duration, and let the panel rest fully readable if scripting is unavailable. Statement characters brighten progressively as the panel is scrolled through, again paced by scroll rather than time.

## Second statement and gallery

A second full-height statement panel follows in the same pinned, horizontally travelling manner, its oversized words paraphrasing a thought about improvisation as memory played forwards. Then a gallery of five black-and-white photograph placeholders travels sideways as a horizontal track inside a pinned panel, each panel labelled with its scene: hands over keys in hard light, an empty hall before doors, a piano lid reflecting a window, a rehearsal room with chairs stacked, a night street outside a venue. The track movement is scroll-scrubbed with linear pacing; no real-time duration exists for it.

## Gist — the black section

Section 02 Gist inverts to the near-black ground. A large statement is set in split characters that begin dim and fade and brighten one after another as the visitor scrolls through the pinned panel, ending at full white. The brightening is a scroll-scrubbed timeline, so its pacing belongs to the scrollbar; do not assign it a millisecond duration. At rest, and with reduced motion, the statement stands settled at full brightness. The copy is invented: a short declaration that the folk modes he grew up hearing and the jazz records he found later turned out to be two doors into the same room.

## Jazz and the Long Song

A second black panel, headed "Jazz and the Long Song", travels horizontally under pinning: oversized words and a paragraph of invented copy about stretching a modal melody until it can hold a whole improvisation, passing across the near-black field as the visitor scrolls. Like the other tracks, the movement is linear and scroll-scrubbed with no recorded real-time duration. A light allusions statement panel follows, its characters brightening on scroll in the same manner as the intro, before the page returns to white.

## Background

Section 03 Background pairs a biography with a large portrait placeholder panel in a pinned horizontal sequence. The biography is invented and paraphrased in spirit only: training at a fictional conservatory in Velmar, early years playing in dance bands and radio sessions, a turn toward composing after hearing modal folk singers recorded in the mountains of his invented homeland, and a current life split between touring, teaching masterclasses, and writing for film. Collaborators, institutions, festivals, and countries are all fictional or generic. The portrait panel is a labelled placeholder; no real photograph is embedded.

## Listen

Section 04 Listen lists six releases as full-width rows, each row holding a square cover placeholder, the title, a genre word, and a month-year date. The six fictional releases, newest first: "Salt Meridian" (solo piano, March 2026), "Velmar Nights" (trio, October 2024), "The Long Song Book" (solo piano, May 2023), "Harbour Static" (ensemble, November 2021), "Modes for a Small Room" (duo, June 2020), and "First Weather" (solo piano, February 2018). Hovering or focusing a row inverts it instantly to the near-black ground with white text and an underline; no transition is declared for this, so the change is immediate with no invented timing. Rows link to in-page anchors or .example addresses only, and no audio player is embedded.

## Live

Section 05 Live is a concert archive of dated rows — date, event title, venue and city — in the same row treatment as Listen, inverting instantly on hover. The archive is long: well over a hundred dated entries reaching back several years, revealed five at a time behind a "Show more" button. Build the eight most recent fictional entries and keep the show-more control present; entries read, for example, "14 Nov 2026 — Salt Meridian, solo — Hall of Tides, Velmar", with the remaining seven invented in the same pattern across fictional halls and cities, in descending date order. Do not invent a reveal animation for the additional entries; none was recorded.

## Media & contacts

The close, 06 Media & contacts, holds three subheadings. Under "Booking", the address booking@aram-velik.example. Under "Management", management@aram-velik.example. Under "On social networks", four plain text links with generic labels — Video channel, Streaming profile, Photo journal, Short-form clips — pointing to .example addresses, with no platform logos or brand names. A small credit line ends the page, naming a fictional design studio and the year. There is no contact form, no map, and no mailing-list field.

## §8A Motion Table

Rendered capture takes priority, then measured stylesheet values, then script literals. Desktop capture at 1440 by 900 and mobile capture at 390 by 844 each recorded 25 started animations, all CSS transitions; the page measured about 34,784 px tall on desktop and about 26,516 px on mobile. Both captures logged a load-event timeout at sixty seconds yet still recorded the full transition set and the menu opening, so the timings below are measured, while anything the capture could not time stays not recorded. The headline findings: the hero stack genuinely plays a staggered drop-and-thin sequence, and the menu overlay and icon move together at 150 ms. The pinned horizontal travel and character brightening produced no timed events because they are scroll-scrubbed; their pacing is the scrollbar, and no millisecond value may be invented for them.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Seven hero portrait photographs | Each drops from above, transparent and rotated at a small alternating angle, settling into the stack; delays step 0–1800 ms in 300 ms increments | 150 ms | cubic-bezier(0, 0, 0.2, 1) |
| Load | Six hero stack wrapper layers | Wrappers fade out in sequence so the pile thins to one portrait; delays step 900–2400 ms in 300 ms increments | 700 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Full-screen menu overlay | Overlay slides down from fully above the viewport to cover the page, and back up on close; sampled travelling the full viewport height at both captured sizes | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Menu icon bars | Two bars rotate to ±45 degrees and shift sideways while the third bar fades out, forming a close mark | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Menu link characters | A wave passes through the link text, each character delayed by its index times 100 ms, returning on pointer-leave; script literal, not caught in rendered capture | 100 ms per character | not recorded |
| Scroll | Pinned portrait and oversized statement words | Portrait pins while words travel horizontally across it; progress follows the scrollbar | not recorded | not recorded |
| Scroll | Statement characters, light sections | Characters brighten progressively through the pinned panel; scroll-scrubbed pacing | not recorded | not recorded |
| Scroll | Gist statement characters on near-black | Characters fade and brighten one after another to full white; scroll-scrubbed pacing | not recorded | not recorded |
| Scroll | Gallery, black panel, background, and live horizontal tracks | Tracks travel sideways inside pinned panels with linear scroll pacing | not recorded | linear (scroll pacing) |
| Hover / focus | Listen release rows and Live concert rows | Row inverts instantly to near-black ground, white text, and underline; no transition declared | not recorded (instant) | not recorded |
| Click | Live "Show more" button | Further archive entries are revealed five at a time; no reveal timing recorded | not recorded | not recorded |
| Auto | Any looping or automatic animation | None recorded in either capture; nothing moves without load, click, hover, or scroll | not recorded | not recorded |

## Responsive

Both captured sizes — desktop 1440 by 900 and mobile 390 by 844 — show the same single-column sequence, with the document far taller on desktop than on mobile. Measured stylesheet breakpoints sit at minimum widths of 768 px, 1024 px, 1280 px, 1440 px, and 80rem. Side padding holds near 5.556vw and widens to about 11.111vw on wide screens; the hero name scales with the viewport near 15.556vw and caps near 220 px on very wide screens. The fixed top bar and full-screen menu persist at every width, the menu overlay travelling the full viewport height on mobile as on desktop. Statement panels keep their full height on narrow screens, the horizontal tracks shorten, and release and concert rows stack their date and venue lines without horizontal scrolling. Keep every control reachable by keyboard, never rely on hover alone for the row inversion, and let oversized travelling words overflow their panels without widening the page.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only.
- No audio player, streaming embed, or play button behind the release rows.
- No shop, ticket checkout, press-kit download, blog, or separate sub-pages; anchors within one page only.
- No contact form, map, or mailing-list field in the contacts close.
- No social-network brand names or logos; generic labelled .example links only.
- No invented millisecond timing for the pinned horizontal travel, character brightening, gallery track, row hover, or archive reveal.
- No looping or automatically advancing animation of any kind.
- No accent colour and no border radius anywhere; square corners on every panel, row, and button.
- No real artist, venue, festival, institution, or place names, and no addresses other than .example.

## Build

One self-contained page with semantic landmarks: a fixed header holding the name and menu button, the menu overlay as a dialog with six numbered anchor links, and a main column of numbered sections in order — hero, intro statement, second statement, gallery, gist, the black horizontal panel, allusions statement, background, listen, live, and media & contacts. Custom properties for the four measured hex values, with the near-black ground as a word-described tone; transform and opacity for all timed animation, applying the measured durations and delays exactly. Scroll-scrubbed panels pin their portrait or track while scroll position drives the horizontal travel and character brightening, with no millisecond values attached; where scripting is unavailable or reduced motion is requested, every panel rests stacked, settled, and fully readable, the hero showing its final single portrait. The menu dialog traps focus while open, closes on Escape and on its button, and returns focus to the menu button. Every placeholder panel carries a text alternative, every row and link is keyboard reachable with a visible focus outline, and the row inversion responds to focus as well as hover.

## Verify

Check the finished page against this prompt: a fixed top bar with the fictional name at the left and a three-bar Menu button at the right; a full-screen near-black menu overlay sliding down at 150 ms with cubic-bezier(0.4, 0, 0.2, 1) while the icon bars rotate, shift, and fade at the same timing, holding six numbered anchor links whose characters wave on hover at 100 ms per character with index-stepped delays; a hero with the two-line enormous name over fine vertical rules and seven rotated portrait placeholders dropping in at 150 ms ease-out with 0–1800 ms stepped delays while six wrappers fade out over 700 ms at 900–2400 ms delays, leaving one portrait; numbered full-height statement panels with pinned portraits and oversized words travelling horizontally under scroll pacing with no invented duration; a five-panel gallery track; a black gist section whose characters brighten progressively on scroll to full white; a black horizontal panel and a light allusions panel; a background section pairing invented biography with a large portrait placeholder; six fictional release rows and eight fictional concert rows inverting instantly on hover and focus with no transition; a Show more control for the archive with no invented reveal timing; a contacts close with booking and management .example addresses, four generic social links, and a credit line; only the four measured hex values anywhere, the near-black ground carried in words, square corners throughout, and no accent colour; no external media, no real names, no addresses other than .example; and reduced-motion mode showing the final portrait, full-brightness statements, and stacked panels with no pinning or stack sequence.
