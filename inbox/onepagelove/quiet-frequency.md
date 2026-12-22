---
title: The Quiet Frequency
sourceUrl: https://new.simplecast.com/
siteType: Landing Page
author: tole
tags: podcast, audio, episodes, minimal, editorial
---

# The Quiet Frequency

## Role

You are a front-end developer building a single-page podcast home page. Work from this specification alone: every colour, size, spacing value and timing below is either measured from the reference or explicitly marked as not recorded. Where a value is not recorded, choose the quietest option that keeps the layout intact and do not invent a measurement to fill the gap.

## Goal

Build "The Quiet Frequency", the home page of a fictional weekly audio show about slow technology, field recording and the sounds people overlook. The page is deliberately sparse: a slim header, a large show title with a short description, a row of listening options, a recent-episodes list, one secondary button, and a muted footer. The whole page should feel like a printed programme note — near-black ink on an off-white ground, hairline rules instead of boxes, generous empty space, and almost no decoration. A visitor should be able to scan the show title, understand the premise in two lines, and reach an episode or a listening app within one screen on desktop and within two screens on a phone.

## Rules

- One page only. No routing, no episode detail pages, no search results page, no account area.
- All copy, names, dates, durations and prices in this specification are fictional. Keep them as written or replace them with equally fictional equivalents; never substitute real show names, real people or real listening platforms.
- Every link is a placeholder pointing at a `.example` address (for example `https://listen.quietfrequency.example/`). Never link to a real service. The contact address is `studio@quietfrequency.example`.
- Media is represented by labelled placeholder boxes: a square box labelled "Show artwork placeholder", small square boxes labelled "Episode artwork placeholder", and wide pill shapes labelled "Listening app badge placeholder". Do not hotlink images, do not generate photographic artwork, and do not use icon fonts from a CDN.
- Icons (play triangle, menu lines, social glyphs, close cross) are drawn as simple inline vector shapes you create yourself.
- No consent banner or dialog, no newsletter pop-up, no chat widget, no autoplaying audio, no sticky audio player bar. The observed page had no working player, so the build has none either; play buttons are visual affordances only.
- Motion is restrained: hover fades and one button state change. No scroll-triggered reveals, no parallax, no marquee, no entrance choreography. Anything not listed in the motion table does not move.
- Respect `prefers-reduced-motion`: under that setting, transitions collapse to effectively instant.
- Keep the page accessible: real heading order, visible focus outlines, link text that makes sense out of context, and tap targets of at least 44px on touch layouts even where the visual element is smaller.

# Replica Specification

## §1 Palette and type

The palette is a warm near-black on off-white, with greys doing all the structural work. Use exactly these measured values and no others:

- Ink (headings, body text, rules at full strength): `#0f0f09`
- Paper (page ground and card surface): `#fffffe`
- Pale wash (subtle panel and hover ground): `#f7f7f5`
- Hairline border (card and teaser outlines): `#e7e7e5`
- Stronger divider (footer top rule, input borders): `#dbdbd9`
- Muted text (footer copy, episode timestamps, secondary meta): `#696964`
- Pure black (logo mark and the most emphatic strokes only): `#000000`

There is no accent colour in the observed light theme. Do not introduce a brand hue: emphasis comes from weight, size and the black-on-paper contrast alone. Alpha variants of the ink are used for softened text and borders in the reference; reproduce that effect with opacity on the ink colour rather than new hex values.

Typography uses three voices, described by character only:

- Display voice: a wide, variable grotesque sans with expanded letterforms and a heavy weight (around 720–730) for the show title and section headings. Letterforms are broad and confident, never condensed. If a variable font is unavailable, use a bold grotesque and add slight letter-spacing rather than stretching.
- Text voice: a neutral humanist sans at regular weight for descriptions, menu links and episode titles. Episode titles and section labels step up to bold in the same voice.
- Mono voice: a plain monospace for timestamps, durations and small uppercase meta labels, always letterspaced slightly and set small.

Measured type sizes (rem values assume a 14px root in the reference, so treat the pixel equivalents as approximate): show title about 48px on wide screens, stepping down to about 32px below the widest breakpoint; show description about 20px with a 32px line height, tightening to roughly 15px/1.4 in the mid range; section heading ("Recent episodes") about 20px bold; episode teaser titles about 16px bold with 1.35 line height; menu links about 16px; body and footer text 14px; mono meta about 12px uppercase; small helper text about 10–12px. Line heights are generous: 1.5 for descriptions, about 1.43 for meta rows.

Geometry tokens measured from the reference: corner radii are small — 2px for artwork and cards, 6px and 8px for buttons and panels, 12px for larger surfaces, fully round for the play button. Spacing follows a 4/8/12/16/24/32/40px scale. The main content column is capped at 800px. Hairlines are 1px; the trailer-style card, if used, takes a 2px border.

## §2 Header

A slim, quiet header sits at the top of the page with no background fill and no shadow. On desktop the layout is split: the primary menu sits at the left, and a small square logo mark sits at the far right, roughly 52px tall including its padding, its right edge aligned with the page padding. The menu is a horizontal row of text links at 16px, each separated by 24px, vertically centred in a band at least 60px tall. Two links are enough for the replica: "Home" and "Episodes". The current page link ("Home") is bold and carries a 2px underline bar in the ink colour sitting flush under the text, full width of the word. Inactive links are set in softened ink (about 80% opacity) and are not underlined. On hover, any header link fades — the measured behaviour is an opacity transition, described in the motion table; the resting state is full opacity and the hovered state is visibly lighter, around 60–90% depending on the element. Do not add a background pill or colour change on hover.

On mobile (below about 550px) the menu row disappears and is replaced by a hamburger control at the top right: three stacked 2px lines inside a tap target of at least 44px. Tapping it may open a simple stacked list of the same two links under the header; the open/close timing was not recorded, so use the standard 200ms fade from the motion table or no animation at all. The logo mark remains visible. There is no search field, no subscribe button and no social row in the header at any width.

## §3 Hero — show introduction

Below the header, the hero is a single left-aligned column inside the 800px content measure, with large vertical breathing room: the block is at least 248px tall from 550px wide, 270px from 700px, 310px from 768px, and 510px from 1100px, vertically centred within that height on wider screens. On the narrowest screens the column reverses so the artwork placeholder sits above the title; from 550px up, title comes first.

Content, in order:

1. A small mono eyebrow line in uppercase muted text: "A WEEKLY AUDIO SHOW · EST. 2024". (This eyebrow is a fictional addition in the spirit of the layout; keep it small and quiet.)
2. The show title, "The Quiet Frequency", in the display voice at about 48px on wide screens and about 32px below 1100px, ink colour, no underline, margin removed so it sits tight to the description.
3. A two-to-three-line description at about 20px/32px: "Conversations about slow technology, field recording, and the sounds most of us walk straight past. One unhurried episode every Tuesday, recorded in a small room with the window open."
4. A byline line in 14px muted text: "Hosted by Mara Ellison and Tom Okafor."

To the right of the text on wide screens — or above it on narrow screens — sits the square show artwork placeholder, labelled "Show artwork placeholder", with 2px corners and a pale wash fill. In the reference the artwork treatment is a flat square with a very faint centred mark at low opacity; reproduce that with a large, pale, simple waveform glyph drawn inside the box at about 5–10% opacity. The placeholder should be roughly 240–320px square on desktop and full column width up to 460px on mobile. No drop shadow, no tilt, no badge overlay.

The hero has no call-to-action button of its own; listening options live in the next section. There is no background image, texture or gradient behind the hero — plain paper ground throughout.

## §4 Listening options row

Directly under the hero text, a row of listening options: on desktop, left-aligned, starting 32px below the description; on mobile, centred with 32px of space beneath. Each option is a wide pill-shaped placeholder badge about 145px wide, labelled "Listening app badge placeholder", with 12px gaps between badges. Provide three badges plus a fourth, smaller "More" button with 8px corners and a hairline border. All badges link to `https://listen.quietfrequency.example/` style placeholder addresses, each with its own path segment (for example `/app-one`, `/app-two`, `/app-three`). Badge artwork is a plain dark rounded rectangle with the label text inside in paper colour; do not imitate any real platform's badge, logo or wording.

If a trailer exists in your fictional content, an optional trailer card may sit under this row: a bordered card (2px hairline border, 8px corners, paper fill, maximum 240px wide, 12px by 16px padding) containing a round play button, the bold 14px line "Listen to the trailer", and a muted 12px duration "1 min". This card is optional; include it only if it does not push the episodes heading below the fold on a 900px-tall desktop viewport.

## §5 Recent episodes

The main body section is headed "Recent episodes" in bold 20px text with 24px of space below it. Under the heading, a vertical list of episode teasers. Each teaser is a horizontal flex row with 24px of vertical padding, separated by 1px hairline rules above and below (adjacent teasers share a single rule; the last teaser keeps its bottom rule unless it is the final element before the button). No card background, no shadow, no rounded container — the list reads as ruled lines on paper.

Each teaser contains, left to right:

- A round play button, minimum 48px wide including its 16px right margin: a circle outline in ink with a centred play triangle. It is a visual affordance only and must not attempt to play audio.
- A text block: the episode title in bold 16px (line height 1.35, 5px bottom margin), a one-to-two-line description in 14px with 1.5 line height and 8px bottom margin, and a mono uppercase meta line at 12px in muted text giving the date and duration, for example "4 MAR 2025 · 38 MIN".
- A small square artwork placeholder at the right edge, 76px wide on narrow screens and 96px from about 550px up, with 16px of left padding separating it from the text, labelled "Episode artwork placeholder" in tiny muted text or with an accessible label if the text will not fit.

On the narrowest screens the teaser description may be hidden, leaving title and meta only; from about 550px up the description always shows. Episode titles are links to placeholder addresses such as `https://quietfrequency.example/episodes/the-hum-beneath-the-city`; they are not underlined at rest and fade on hover like the header links.

Use these four fictional episodes, newest first:

1. "The Hum Beneath the City" — "Mara spends a night with a contact microphone, a bridge, and the low note every city sings to itself." — 4 Mar 2025 · 38 min
2. "A Field Guide to Quiet Rooms" — "What makes a room feel silent? An acoustician, a librarian and a very patient cat help us measure the unmeasurable." — 25 Feb 2025 · 44 min
3. "The Last Payphone in the Valley" — "Tom drives four hours to make one phone call, and comes home with a story about who still answers." — 18 Feb 2025 · 31 min
4. "Tape Loops and Slow Machines" — "A composer who builds instruments from broken cassette decks explains why drift is a feature, not a flaw." — 11 Feb 2025 · 52 min

Important fidelity note: in the observed reference the episode area was in an empty/loading state — no populated episode rows were visible, and a three-dot loading indicator ran for the entire observation. The teaser geometry above comes from measured styles for that list. Build the populated list as specified (a replica with four teasers is the useful artefact), but do not build a loading spinner, skeleton rows or an empty-state illustration; if you want to honour the observed state, the alternative is the heading plus a single muted line, "New episodes are on their way." Choose one; the populated list is preferred.

## §6 All-episodes button

Below the list, centred, with 32px of space above and below, sits a single secondary button: "View all episodes". It is an outlined button — paper fill, 1px ink-softened border, small radius (6–8px), minimum height about 36px, horizontal padding generous enough that the label never touches the edges, label in bold 14px ink. It links to `https://quietfrequency.example/episodes`. Its hover behaviour is the one measured button transition on the page: background colour, box-shadow and outline width all transition together over 200ms (see the motion table). The visual change is subtle — a slightly deeper ground and a soft shadow — never a colour flip. There is no primary filled button anywhere on the page; this secondary button is the strongest call to action present.

## §7 Footer

The footer begins 80px below the content above it, separated by a 1px top rule in the stronger divider colour, with 32px of padding above the footer text. Footer copy is 14px muted text. Structure:

- A short paragraph: "The Quiet Frequency is an independent production of the Ellison & Okafor studio. New episodes every Tuesday." followed by an underlined inline link, "Get in touch", pointing at `mailto:studio@quietfrequency.example`.
- A row of small footer links separated by vertical bar characters with 5px padding either side; the last item has no trailing bar. Suggested fictional items: "About", "Archive", "Press kit", "Privacy", each linking to a `.example` placeholder path. Footer links are muted, not underlined at rest, and fade on hover with the same 200ms opacity transition as the header links.
- A final muted line: "© 2025 The Quiet Frequency. All episodes fictional."

On desktop the footer text column aligns with the 800px content measure; on mobile it spans the padded width. There is no footer logo block, no newsletter form, no social icon row in the footer, and no "powered by" badge. Keep the footer to two or three lines of text in total.

## §8A Motion Table

Only the movements below were measured. Timings come from rendered observation first, then from the page's own style values; anything not listed here was not observed and must not be animated. Loader and consent-related artefacts were excluded from the genuine motion count and are not to be built: a three-dot loading indicator ran continuously in the reference (excluded as a loader), and no consent control was ever activated (excluded entirely). Zero-duration and reduced-motion override values are likewise excluded as artefacts.

| Element | Trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Header logo mark | Hover in / out | Opacity fades between full and about 60% | 200ms | ease-in | Rendered, desktop |
| Menu links ("Home", "Episodes") | Hover in / out | Opacity fades between full and about 60–90% | 200ms | ease-in | Rendered, desktop |
| Mobile menu (hamburger) control | Hover / press | Opacity fades between full and about 60% | 200ms | ease-in | Rendered, mobile |
| Secondary button ("View all episodes") | Hover in / out | Background colour, box-shadow and outline width transition together | 200ms | cubic-bezier(0.4, 0, 1, 1) | Rendered, desktop and mobile |
| Footer paragraph link and footer links | Hover in / out | Opacity fades between full and about 60% | 200ms | ease-in | Rendered, desktop and mobile |
| Generic text links | Hover in / out | Opacity transition | 200ms | ease-in | Style values |
| Fade enter/leave (view swap) | Route or view change | Opacity cross-fade | 400ms | cubic-bezier(0.4, 0, 0.2, 1) | Style values, not observed on this page |
| Slide-fade enter/leave | Panel or view change | Opacity plus transform | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Style values, not observed on this page |
| Collapsible region | Expand / collapse | Height transition | 200ms | cubic-bezier(0.4, 0, 1, 1) | Style values, not observed on this page |
| Modal mask and container | Open / close | All-property transition (fade/scale) | 400ms | ease | Style values, not observed on this page |
| Toast message | Appear / dismiss | Opacity fade | 750ms | ease | Style values, not observed on this page |
| Long-title ticker | Overflow in a compact player row | Horizontal translate of one full width, once | 10000ms | linear | Style values, not observed on this page |

Notes for the builder: the page's timing scale is 200ms (fast), 400ms (normal), 750ms (slow) and 1000ms (slowest), with easing curves cubic-bezier(0.4, 0, 1, 1), cubic-bezier(0, 0, 0.2, 1) and cubic-bezier(0.4, 0, 0.2, 1). On this page only the 200ms step is actually exercised. Hover fades fire in both directions (in on hover, back out on leave), each leg 200ms. No entrance animation, scroll reveal, parallax, marquee or looping decorative animation was observed on the home page; do not add any. If an interaction you need is not in the table — for example the mobile menu opening — its timing is not recorded: use 200ms ease-in or no animation, and say so in a code comment.

## Responsive

Breakpoints measured in the reference styles, in ascending order: 400px, 550px, 700px, 768px, 1100px, 1400px and 1600px, plus a reduced-motion query. The ones that visibly change this page:

- Below 550px (phone, tested at 390×844): single column, 16px page padding. Hamburger control replaces the menu row. Hero stacks with artwork above title, content column capped at 460px, description tightens. Listening badges centre and may wrap. Teaser descriptions may hide; teaser artwork is 76px. Footer spans the padded width. Page height is short — roughly two phone screens.
- 550px and up: hero title moves above artwork, hero block minimum height 248px, main column gains 22px top margin, page padding grows to 32px sides, teaser artwork grows to 96px and descriptions always show. Listening row left-aligns.
- 700px and up: hero minimum height 270px.
- 768px and up: hero minimum height 310px, main top margin 50px, content padding shifts to a wider left gutter (about 32–50px) with the 800px measure preserved.
- 1100px and up (desktop, tested at 1440×900): hero minimum height 510px and full measure width, show title steps up to about 48px, right-side padding increases so the column sits left of centre with open space to its right. The whole page is only slightly taller than one desktop viewport.
- 1400px and 1600px: padding refinements only; the 800px measure and type sizes do not grow further. Do not stretch the column on very wide screens.

At every width: no horizontal scrolling, artwork placeholders keep their square ratio, the play button never shrinks below a 44px tap target on touch, and the footer rule always spans the content measure.

## What does not exist

The following were absent from the observed page and must not be added, however conventional they may seem for a podcast site:

- No audio player: no sticky bottom bar, no scrubber, no waveform, no speed control, no working playback of any kind.
- No populated episode rows were visible in the observed state (the list area was empty/loading); the four teasers in this specification are fictional content built to the measured teaser geometry, and no spinner or skeleton should accompany them.
- No search field, season filter, sort control or pagination on the home page.
- No newsletter signup, email capture, comment section, ratings, reviews or listener counts.
- No social media icon row in header or footer, and no share buttons.
- No hero image, background texture, gradient, video or animated illustration.
- No pricing, subscription tiers, merchandise or donation appeals.
- No consent banner, and no settings link for one.
- No dark mode toggle; the observed theme is light only.
- No entrance, scroll or looping decorative animation.

## Build

Build a single self-contained page (one HTML file with embedded styles is ideal; a small script only for the mobile menu toggle). Structure it semantically: header with nav, main containing the hero section, listening row, recent-episodes section and the all-episodes button, then footer. Use the palette and type voices from §1 exactly; define them once as custom properties so the seven measured colours are the only hex values in the file. Lay out with flexbox rows for header, teasers and footer links; cap the content column at 800px; apply the breakpoint behaviour from the Responsive section with min-width media queries at 550px, 768px and 1100px as the load-bearing steps. Placeholder boxes get a pale wash fill, hairline border, 2px corners and a centred muted label. Links point only at `.example` addresses. Hover states use the 200ms transitions from the motion table; focus states get a visible 2px outline offset from the element. Honour `prefers-reduced-motion` by collapsing transitions. No external fonts, images, scripts or stylesheets: if you use a variable grotesque for the display voice, embed or system-fallback it so the page works fully offline.

## Verify

Check the finished page against this list before calling it done:

1. At 1440×900: menu left, logo mark right, hero title about 48px, content column 800px and left-of-centre, four teasers with hairline rules, centred secondary button, footer rule and muted footer text. Page is only slightly taller than the viewport.
2. At 390×844: hamburger visible, menu row gone, artwork above title, badges centred and wrapping cleanly, teasers readable with 76px artwork, no horizontal scroll.
3. Hover every link and the secondary button: each fades or shifts over 200ms in both directions; nothing else on the page moves, on load, on scroll or on a timer.
4. Search the file: exactly the seven palette hex values appear, no real brand or platform names, no real domains — every link ends in `.example` and the only email is `studio@quietfrequency.example`.
5. Confirm the absences: no player bar, no banner, no pop-up, no spinner, no search, no social row, no dark-mode toggle.
6. Keyboard-only pass: tab order follows reading order, focus outline always visible, mobile menu opens and closes from the keyboard.
7. Reduced-motion pass: with the setting emulated, hover changes are effectively instant and nothing loops.
