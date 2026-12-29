---
title: "Single Channel Static"
sourceUrl: https://monodeaf.com
siteType: portfolio
author: tole
tags: [music, artist, dark, one-page, releases]
---

# Single Channel Static

## Role

You are a front-end builder recreating a fictional independent electronic-music artist one-page site. Everything is invented: the artist name, the track titles, the biography, the statistics, the journal entries, and every outbound destination. Build a self-contained page that feels like a late-night artist headquarters: near-black, quiet, typographic, and organised as a stack of full-width chapters rather than a sales pitch. No real brand, person, label, platform account, or artwork may appear anywhere in the result.

## Goal

Produce one long scrolling page for a fictional producer who hears the world predominantly through one ear and turns that asymmetry into a visual identity. A visitor should be able to, in order: open a menu, jump to streaming and social destinations, read about the newest release, learn the story behind the artist and the mark, scan headline statistics and two year-in-review essays, read short journal entries, send a business enquiry through a topic form, check a tours table, join a lifetime-fan list, and browse a catalogue of eight earlier releases, each with a short description and listening buttons. The page is a document, not a shop: there is no cart, no pricing, no checkout, and no account system.

## Rules

- Fictionalise everything. Invent the artist name, track names, numbers, dates, and prose; never copy real copy, real artwork, or real links.
- Every outbound link points to a placeholder on the `.example` domain, for example `https://listen.example/stream` and `https://social.example/profile`. Never use a real platform address.
- All imagery is a labelled placeholder box with a short caption describing what would sit there (cover art, portrait, logo mark). No external image files, no hotlinked media, no embedded players.
- No cookie banner, consent bar, newsletter pop-up, chat widget, or modal gate of any kind.
- Use only generic font stacks: a clean geometric sans for display headings, a neutral sans for body text, an elegant serif italic for pull-quotes and chapter accents, and a monospace for dates, labels, and table headers. Do not name or load any proprietary typeface.
- Keep the palette inside the measured set in §1. Do not introduce extra hues; the single warm accent is used sparingly.
- Motion must follow §8A exactly. Where a duration is listed as not recorded, choose a restrained equivalent and do not claim it was measured.
- Respect reduced-motion preferences: with that setting on, reveals become instant and loops stop.
- The menu, form, and fan-list controls must work with keyboard alone, show a visible focus ring, and announce state changes politely.

# Replica Specification

## §1 Palette and type

Measured homepage colours, capped at seven distinct values, with roles assigned for the rebuild:

- `#0F0F0F` — page background, the near-black field everything sits on.
- `#111111` — raised panels, header bar, and table header fill.
- `#242424` — card and inset surfaces, dividers' companion tone.
- `#555555` — muted borders, disabled-looking labels, secondary rules.
- `#888888` — secondary text, captions, dates, and meta labels.
- `#CCCCCC` — primary body text on the dark field.
- `#FF4A00` — the single warm accent: small markers, active states, and the fan-list call to action. Use it in pinpricks, never as a large fill.

White appears only as the brightest step of headings and the logo mark; treat it as the top of the grey ramp rather than a separate colour. There are no gradients as decoration, no drop shadows for depth theatre, and no coloured section backgrounds: separation comes from hairline rules, spacing, and type scale.

Typography: display headings are a tight, uppercase-leaning geometric sans at very large sizes (the hero wordmark and release titles run to roughly a tenth of the viewport width on desktop, stepping down through about 3.5em, 3em, and 2.25em for chapter heads). Body copy is a neutral sans around 1em with generous line height. Serif italic appears for the story chapters and year-in-review essays, giving them a diary register against the technical sans. Monospace is reserved for eyebrow labels, journal dates, statistics captions, and the tours table. Eyebrows are small, letter-spaced, and uppercase; body paragraphs stay in a narrow measure even when the section is full width.

## §2 Header and menu

A slim fixed header carries the fictional wordmark on the left as a placeholder logo box plus text, and a single "Menu" button on the right. The header background matches the page field with a hairline bottom rule, so it reads as part of the document rather than a floating bar. Activating Menu opens a full-height navigation panel listing, in order: Home, Contact, and Tour & Shows as primary destinations with small arrow markers; then a social row (streaming service, audio platform, short-post network, photo network, email) as text links with duplicated hover labels; then utility entries for installing the app version, journal entries with a "new" badge, exclusive music, and a small chance-based game entry. Each row is large, left-aligned, and separated by hairlines. Closing returns focus to the Menu button. On mobile the panel covers the whole viewport and rows grow taller for touch.

## §3 Hero

The first viewport is mostly empty dark space. A small eyebrow reads "Artist", then the fictional artist name in enormous display type, then a row of five destination links (two streaming, two social, one email), each rendered as a pill or underlined text link with a sliding duplicate label on hover. Below, a thin divider and a short line of orientation copy. There is no hero photograph, no video background, and no call-to-action button competing with the name: the name is the image. A placeholder box for the logo mark sits beside or above the name at modest size.

## §4 Latest release

A chapter headed "Latest Music" presents the newest fictional single: a square placeholder cover box, the track title in large display type (lowercase styling is welcome), one sentence of invented description, and two listening buttons pointing at `.example` destinations. The layout is a two-column split on desktop (cover left, text right) collapsing to a single column on mobile with the cover first. Keep the buttons identical in weight; neither is the "primary" in colour, only in order.

## §5 Story and the mark

Two prose chapters follow. The first, headed with the artist name in lowercase, tells an invented origin story in three short paragraphs: a childhood event that changed the artist's hearing, training in music technology, and a closing statement about resilience. The second, headed "The mark", explains the fictional logo in three paragraphs: two vertical forms standing for left and right audio channels, one side deliberately fractured, and a reflection on limitation becoming identity. A placeholder box shows the mark at large size beside the text. Serif italic pull-quotes may break the columns. A single text link, "Go to the stream", closes the chapter. All names, places, schools, and labels in this prose are invented.

## §6 Statistics and year in review

A "The stats" chapter shows three invented figures in a row — followers, all-time streams, and playlist reach — each a large number over a monospace caption, separated by hairlines. Below it, two year-in-review essays, one per fictional year, each with a heading, three paragraphs mixing reflection and invented metrics (listeners, streams, follower growth percentage), and a closing line. Present these as quiet documents: no charts, no graphs, no animated counters are required, and numbers must not count up theatrically unless reduced-motion is off and the effect stays subtle.

## §7 Journals

A "Journals" chapter lists two dated entries. Each entry shows a monospace date, a short rule, a title, and several paragraphs of diary prose about branding, simplicity, and a new journal system with an unread badge. Entries are separated by generous whitespace and a hairline. There is no comment system, no share buttons, and no pagination; the chapter is a reading surface. A small "new journal" badge concept may be shown as a static label, not a live notification.

## §8 Contact, tours, and lifetime fan

"Reach Out" introduces a business-enquiry form: a topic selector (none, management, collaboration, website), name and email fields, a message area, and a "Send Out Message" submit button. Submitting shows an inline confirmation in place; nothing is transmitted anywhere real, and the form action points at an `.example` address. Beside or below it, a manager card states plainly that no manager is available, with a small decorative marker. The "Tours & Shows" chapter is a four-column table (date, time, place, restrictions) whose only row states that there are no shows at the moment; style the empty state as a deliberate row, not an error. Finally, a "Be a lifetime fan" chapter explains, in two sentences, that joining saves new releases automatically and sends updates, with one accent-coloured join button linking to an `.example` destination.

## §8A Motion Table

Evidence: rendered CDP capture at 1440×900 and 390×844 (re-capture, 26 Dec 2026). Durations and easings below are measured CDP transition/animation values only; loader, spinner, and popup/modal artifacts were excluded from the genuine-motion count. Anything not observed in the capture is marked not recorded; no millisecond value below is invented.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Icon links, hover | Icon fill cross-fade | 125 ms | ease | CDP transition, both viewports (87 desktop, 3 mobile events) |
| Links, hover | Background-colour cross-fade | 250 ms | ease | CDP transition, both viewports |
| Small label text, entrance | Opacity fade, staggered | 125 ms, delays 1000 / 1125 / 1250 ms | ease | CDP transitions, both viewports |
| Main wrapper, entrance | Opacity fade | 500 ms | ease-in-out | CDP transition, both viewports |
| Inner container, entrance | Opacity fade | 500 ms, 500 ms delay | ease | CDP transition, both viewports |
| Body text blocks, scroll/entrance | Opacity fade | 500 ms, 1000 ms delay (also observed at 0 ms delay) | ease | CDP transitions, both viewports |
| Artwork image, entrance | Opacity fade | 750 ms | ease | CDP transition, both viewports |
| Button groups, entrance/scroll | Transform settle plus opacity fade | 1000 ms, 1000 ms delay (also observed at 0 ms delay) | ease | CDP transitions, both viewports |
| Statistic numbers, scroll into view | Opacity fade | 1000 ms, 1000 ms delay | ease | CDP transitions, both viewports |
| Lead image, entrance | Transform settle plus opacity fade | 1500 ms, 500 ms delay | ease | CDP transitions, both viewports |
| Later chapter image, scroll into view | Opacity fade | 2000 ms, 500 ms delay | ease | CDP transition, both viewports |
| Update badge marker | Gentle opacity pulse | 3000 ms loop | ease-in-out (per-keyframe) | CDP CSS animation, both viewports |
| Menu panel wrapper, open/close | Slide/settle into place | not recorded | not recorded | Not isolated as genuine content motion; modal/popup transitions excluded as artifacts |
| Headline words, scroll into view | Rise from below with fade, staggered | not recorded | not recorded | Not isolated in CDP capture |
| Spoiler-style inline text, activate | Text colour reveal | not recorded | not recorded | Not observed in CDP capture |
| Blinking caret dots | Sequential blink with offsets | not recorded | not recorded | Not observed in CDP capture |
| Smooth scrolling | Eased page scroll | not recorded | not recorded | Not isolated in CDP capture |
| Confetti canvas | Celebration burst on a fan action | not recorded | not recorded | Not observed in CDP capture |

Rendered capture note: the re-capture recorded genuine content motion in both viewports — 135 genuine started events on desktop (149 raw CDP events) and 53 on mobile (109 raw), after excluding loader, spinner, and popup/modal artifacts and canceled-only noise. Hover label duplication (the sliding second label in §2 and §3) was not isolated as a transform timing; implement it restrainedly at the measured 250 ms ease link-hover value and treat that as a design choice, not a measurement.

## §9 Release catalogue

The closing chapter lists eight earlier fictional releases. Each entry repeats a consistent pattern: square placeholder cover, lowercase display title, one invented sentence of description, an optional stream-count line in monospace, an optional collaborator credit link, and one or two listening buttons on `.example` destinations. Entries stack vertically with hairline separators rather than forming a dense grid, so the catalogue reads as a discography document. Titles, counts, and collaborator names are all invented and must not resemble real releases.

## Responsive

Breakpoints measured in the stylesheet cluster around 736 px for the main layout change, with secondary steps near 980 px, 1024 px, 1280 px, 1680 px, and 1920 px for type and container scaling, plus small-phone adjustments near 480 px and 360 px. Below the main breakpoint: two-column chapters stack, the statistics row becomes a single column or tightens to fit, the tours table scrolls horizontally or compresses its columns, menu rows grow taller, and display type steps down from viewport-relative sizes so titles never overflow. The header stays fixed and slim at every width. Honest limits: only desktop (1440×900) and mobile (390×844) viewports were captured, and the re-capture recorded page heights of 4633 px on desktop and 8624 px on mobile; intermediate widths, landscape phones, and standalone app display mode were not verified and should be treated as design judgement, not observation. Touch targets in the menu and link rows must remain at least 44 px tall on mobile.

## What does not exist

- No cookie or consent banner, and no pop-up of any kind.
- No shop, cart, pricing, ticketing checkout, or payment flow; the tours table is informational and currently empty.
- No audio player, embedded stream, video, or autoplay media; listening happens off-page via placeholder links.
- No account, login, comments, likes, follower counts fetched live, or social feed embeds.
- No search, filtering, sorting, or pagination in the catalogue or journals.
- No light theme; the page is dark at every width and setting.
- No real names, real track titles, real statistics, real artwork, or real outbound addresses anywhere.

## Build

Build a single static page with semantic landmarks: header, nav panel, main with one section per chapter in the order above, and a footer repeating the wordmark placeholder and the five destination links. Use CSS custom properties for the seven palette values and the type scale. Implement the menu as a disclosure panel with focus management, the form with native validation and an inline confirmation region, and the table with proper header cells. Scroll reveals may use an intersection observer applying the §8A headline timing; everything must be fully visible and usable if scripting fails. Placeholder boxes are bordered divs with centred captions and fixed aspect ratios (square for covers, wide for the mark). All links use `.example` destinations. Keep total page weight small: no webfont downloads are required if generic stacks are used, and no image files are needed at all.

## Verify

Check, in order: the fictional name and titles appear consistently and no real brand or platform name appears outside placeholder destinations; every link resolves to an `.example` address; the palette uses only the seven measured values plus white as the ramp top; the menu opens, closes, traps focus sensibly, and returns focus on close; the form validates, confirms inline, and transmits nothing; the tours table shows its empty-state row; at 390 px wide nothing overflows horizontally and menu rows are touch-sized; at 1440 px wide chapters keep a readable measure; with reduced motion enabled, reveals are instant and loops stop; with scripting disabled, all chapters, links, and the form remain present and readable; and every duration in the built page matches §8A, with not-recorded items implemented restrainedly and never described as measured.
