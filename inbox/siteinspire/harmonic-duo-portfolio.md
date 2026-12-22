---
title: Harmonic Duo Portfolio
sourceUrl: https://melodydigital.co/
siteType: Portfolio
author: tole
tags: portfolio, duo, minimal, theme, grid
---

# Harmonic Duo Portfolio

## Role

You are a senior front-end builder recreating a single-page portfolio homepage for a fictional two-person interdisciplinary design practice. Build only what this specification describes, as a faithful, self-contained replica: semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the theme-shape toggle, the cursor-following hover pill, keyboard shortcuts, scroll-aware header text, media placeholders, and the back-to-top control. Do not add a framework, a backend, a contact form, analytics, a CMS, or any third-party embed. Every name, client, project title, place, and line of copy below is fictional placeholder content written for this replica; use it exactly as given and never substitute a real organisation, brand, or person.

## Goal

The page must feel like a working archive rather than a marketing pitch. A visitor lands a quarter of the viewport down the page, meets a small sticky control bar, reads one short paragraph about two siblings who design together, and then falls straight into work: three full-width featured projects, a long pause, then a dense three-column field of forty-four smaller projects, then a quiet footer with one email address. There is no hero headline, no services list, no testimonials, and no call-to-action banner. The drama comes from scale contrast — tiny 12px type and 28px label bars against enormous media — and from a playful theme system that recolours the whole page through six geometric shapes. Restraint is the brand: square corners, hairline 1px gaps, frosted translucent label bars that stick at mid-viewport while media scrolls beneath them, and a small pill that follows the cursor over project media saying "View Project".

## Rules

- Fictional content only. Never introduce a real brand, client, publication, person, or product name anywhere in the build.
- Media are labelled placeholder boxes. Each box states what would live there, for example "Placeholder: campaign film still, model wearing tinted eyewear against a pale sky". Do not hotlink images, do not generate photographic assets, and do not embed real video files; where a moving piece is indicated, use a placeholder box with a subtle looping treatment only if the Motion Table allows it.
- No cookie banner, consent bar, newsletter pop-up, chat widget, or age gate of any kind.
- No invented colour values. Use only the seven measured hex values listed in section 1, plus opacity variations of those same colours.
- Type is described by character only. Use a neutral grotesque sans for body and project titles, and a plain monospace, uppercase, for buttons and labels. Do not name or load a proprietary typeface.
- Links and addresses use the reserved placeholder domain form, for example hello@harmonicduo.example and https://harmonicduo.example/work. Never use a real domain.
- Motion must match the Motion Table in section 8A. Where a duration is given, use it exactly; where the table says not recorded, do not invent a number.
- Keep the page readable with JavaScript disabled: all copy, project titles, and links remain present, the default light theme applies, and no content is hidden behind a script-only reveal.
- The theme toggle changes colour and shape only. It must never reorder content, resize media, or change copy.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written. The page is theme-driven: two roles, "primary" (ink) and "secondary" (ground), swap and recolour across six themes, so build with CSS variables rather than hard-coding per-element colours.

- Ink near-black `#1c1c1c` — primary in the light, coral, yellow, and green themes; ground in the dark theme; text on frosted label bars in every theme.
- Paper white `#fff` — ground in the light theme; primary in the dark and grey themes; text on ink bars.
- Mid grey `#7f7f7f` — ground in the grey theme; placeholder fill behind loading media; scrollbar thumb; selection ground; muted footer-adjacent text.
- Coral red `#ff6c5e` — ground in the coral theme only. It never appears as a small accent in other themes.
- Signal yellow `#fdd314` — ground in the yellow theme only, used the same way as the coral.
- Deep green `#087830` — ground in the green theme; also the "checked" accent colour in the other themes, though no checked control is visible on this page.
- Frosted white `#ffffff80` — the translucent fill of sticky project label bars, always paired with a 32px backdrop blur so media softens behind the text.

No other hex values are permitted. The cursor pill fill is the primary colour at roughly two-thirds opacity with the same 32px backdrop blur; scrollbar, selection, and focus outlines reuse the grey and ground variables above. Shadows are effectively absent: separation comes from the 1px gaps, the frosted bars, and the theme ground itself. Media placeholders may use the mid grey fill with a centred mono caption; they must not introduce a new hue.

The six themes, in toggle order, are: light (white ground, ink primary, circle glyph), dark (ink ground, white primary, square glyph), grey (grey ground, white primary, diamond glyph), coral (coral ground, ink primary, triangle glyph), yellow (yellow ground, ink primary, hexagon glyph), and green (green ground, ink primary, star glyph). After green the cycle returns to light. In the coral, yellow, and green themes the muted grey role becomes translucent white, so placeholders and scrollbars lighten instead of darkening. Button fills always use the primary colour with ground-coloured text, so the control bar inverts cleanly in every theme.

Type character: the primary voice is a neutral, slightly humanist grotesque sans at a single small size — 12px for essentially everything, body copy, project titles, deliverables, and years alike, with line-height around 120 percent. There is no display size anywhere; hierarchy is created by position, bars, and media scale, never by enlarging type. The secondary voice is a plain monospace, always uppercase, 12px with a tight 12px line-height, used for buttons, navigation, the hover pill, and the footer control. Small bracketed counts and route numbers inside buttons drop to 10px and sit shifted up by 2px, like quiet superscripts. Headings are not visually distinct from body text; a project title in a frosted bar is the same 12px grotesque as the paragraph in the header. Keep letter-spacing at zero, enable kerning, and use antialiased rendering. Text selection inverts to the grey role with ground-coloured text. Focus is invisible by default but a 2px grey outline with 2px offset appears for keyboard focus.

Geometry: corners are square everywhere except two places — pill shapes use a 16px radius on a 28px-tall bar, which reads as a soft capsule, and the theme glyphs themselves are geometric shapes. The recurring module is the 28px bar: height 28px, padding 10px vertical and 12px horizontal, content vertically centred, label left and count or arrow right. The layout grid is twelve columns with 12px gutters and 12px page padding. Gaps between adjacent bars in a row shrink to 1px so they read as one segmented strip. The scrollbar is a thin 4px track in the ground colour with a grey thumb. A custom cursor is part of the character: a small custom arrow at rest and a custom pointer over interactive elements, replaced by no cursor at all while hovering project media, where the following pill takes over.

## Header and navigation

The header is sticky, not fixed, and it begins a quarter of the viewport down the page: it has a top margin of 25svh, sticks at 12px from the top, and sits above everything else with a high stacking order. It is a twelve-column grid with 12px gutters and 12px padding, containing four elements in one row. First, at the far left, the theme toggle: a 28px square button holding one geometric glyph at a time — circle, square, diamond, triangle, hexagon, or star, filled with the primary colour — with the accessible label "Toggle theme". Second, spanning columns 3 to 5, the home button: a primary-filled mono bar reading "Harmonic Duo" on the left and "[49]" in the smaller raised mono on the right, the number being the archive's project count. Third, spanning columns 6 to 9, a justified 12px paragraph, exactly 28px tall in layout terms with its text allowed to occupy the bar's height: "Founded in 2018, Harmonic Duo is the interdisciplinary portfolio of siblings Ana and Tomas Vale. Working independently or in tandem from three harbour cities, their clients and commissions span cultural and commercial sectors. They create with intention — not to imagine what could be, but to eliminate what should not be." Fourth, spanning columns 10 to 13, the navigation: three primary-filled mono bars separated by 1px gaps, each label left and number right in raised 10px mono — "About 02", "List 03", "Gallery 04". The home button is the active route, so it carries the 16px pill radius permanently; hovering any bar rounds it to 16px, and hovering the already-rounded active bar squares it back to 0, a small inversion joke that must be preserved. All bar transitions — radius, background, text colour — run 300ms with the standard ease described in section 8A.

On wide screens the header paragraph stays visible while scrolling. On narrow screens (under about 600px wide) scrolling at all fades the paragraph out so the sticky bar stays compact; returning to the very top fades it back in. The fade is 300ms for the paragraph block and 600ms for its inner span. Keyboard shortcuts mirror the numbered routes: pressing 1 goes home, 2 to About, 3 to List, 4 to Gallery, and 5 to a fifth "Play" route that has no visible button. These links are placeholders in the replica — point them at the reserved example domain paths — but the shortcut behaviour and the numbered labels must work as described. There is no logo image, no hamburger menu at any width, and no search.

## Opening space and featured work

Below the header, the main column begins with top padding of roughly a quarter viewport height minus the bar height, 12px side padding, and a vertical rhythm built on two enormous gaps: 256px between the featured group and the project field, and 256px of padding above the footer. The featured group itself is a column of three full-width projects separated by 28px gaps, pulled up by a negative 24px top margin so it tucks close under the header. Floating over the top of this group, absolutely positioned 12px from its top and left, is a twelve-column row whose only content is a note in columns 6 to 9: "Projects showcased on this platform represent collaborative efforts with brands, studios, or creative teams." It sits over the first project's media area like a caption that escaped its box; keep it there, in plain 12px grotesque, with no bar behind it.

Each featured project is one large link. At its top is a sticky label strip that pins at 50 percent of the viewport height while the media scrolls beneath it: a twelve-column row of three frosted bars separated by 1px — project title in columns 1 to 6, deliverables in columns 6 to 10, year in columns 10 to 13 — each bar 28px tall, frosted white with 32px backdrop blur, ink text, single line with ellipsis truncation. The media placeholder begins immediately under the strip, pulled up by 28px so the strip overlaps its top edge, spans the full width, and keeps its natural aspect ratio with contain fitting. The three fictional featured projects are:

- "Northlight Eyewear" — "Design, Treatment & More" — 2022 — placeholder: campaign film still, model in tinted frames against a washed sky, portrait crop.
- "Harbour Bank" — "Launch Campaign & Film" — 2023 — placeholder: wide film still, hands holding a small device over a harbour railing at dusk.
- "Fernway" — "Website Design & Development" — 2026 — placeholder: website capture on a pale ground, dense green typography, landscape crop.

Hovering a featured project hides the cursor and shows the following pill described below; the frosted strip itself does not invert for featured projects. Clicking anywhere on the project follows its placeholder link. There are no separate "view" buttons, no descriptions, and no category tags in this group — title, deliverables, year, media, nothing else.

## The cursor pill

Two identical pills exist, one for the featured group and one for the project field, but only one is ever visible at a time. Each is fixed at the top-left of the viewport, translated by script to the cursor position with a 3D transform updated on animation frames, pointer-events none, 28px tall, padding 10px by 12px, 16px radius, primary colour at roughly two-thirds opacity with 32px backdrop blur, ground-coloured mono uppercase text "View Project" followed by a tiny diagonal arrow glyph about 5px wide. It fades in and out over 150ms with the standard ease when the pointer enters or leaves any project link, and while it is visible the native cursor is hidden over that link. It does not lag, spring, rotate, or scale; it tracks the pointer directly, frame by frame. On touch devices and narrow screens it is removed entirely — display none, opacity forced to zero — and the native cursor behaviour returns.

## Project field

After the 256px pause, the remaining forty-four projects form a three-column field on the twelve-column grid with 12px gutters: the first column spans columns 1 to 6, the second 6 to 10, the third 10 to 13, so columns narrow as they move right and their media shrink accordingly. The columns hold uneven counts — eight in the wide first column, seventeen in the second, nineteen in the third — because wider media are taller; the column bottoms are not aligned and must not be forced to align. Each project is a link containing a sticky frosted title bar, identical in construction to the featured strip but a single bar, pinning at 50 percent of the viewport height, and a media placeholder pulled up 28px beneath it. As the visitor scrolls, title bars accumulate at mid-viewport and ride over their own media, then release as the next project pushes through; this sticky-bar choreography is the page's signature and must be exact. Hovering a project in this field inverts its title bar to ink ground with white text over 300ms, hides the cursor, and shows the pill. Media placeholders keep varied natural aspect ratios — portrait 4/5, landscape 3/2, and near-square 1.33/1 all occur — with contain fitting and a grey placeholder layer behind each that fades out over 600ms once the media is considered loaded. A handful of entries are moving pieces: muted, looping, inline placeholders that play only while on screen and pause when scrolled away; in the replica these are labelled placeholder boxes, and any looping treatment must stay subtle and respect reduced-motion preferences.

Use these fictional project titles, in this order, eight then seventeen then nineteen: "Common Ground Archive", "Demon & Charlie Studio", "Indigo Thread", "Court Athletics", "Scout Vehicles", "Talga Studio", "Lumen Athletics", "Shop Seventeen", then "Court Basketball", "Draco Records", "Jack Mercer", "Minorstep", "Aeir Film", "Gentle Systems", "March 2004", "Chrome Garden", "First Creative Agency", "Better Air Fragrance", "Crazy & Saint Death", "Salt & Pebble", "Dusk to Dawn", "Foxglove Group", "Gonzo EP", "Woodpecker Coats", "Pyre EP", then "Firefly Monitor", "Andsound", "Epic Systems", "Dalia Studio", "Olfactory Intelligence", "Ella Hart", "Austen Reed", "Command Services", "Dilshan Rao", "George Hartley", "Nabil Rahman", "Form Studio", "Article Two Eyewear", "Chaos Club Digital", "Jordan Lee Realty", "Victor Klein", "Honest EP", "Mandatory Attendance", "Seasons EP". Each title bar shows the title only — no year, no deliverables, no index number. The header count "[49]" is the archive total and is intentionally larger than the forty-seven projects shown on the homepage; keep the number as given.

## Footer

The footer sits after 256px of top padding, as a twelve-column grid aligned to the bottom. In columns 3 to 5 is a primary-filled mono bar button, "Back to Top", with a small upward arrow glyph about 7px wide at its right; clicking it smooth-scrolls to the top of the page. In columns 10 to 13 is a stacked block with 12px gaps: the line "For work inquiries or portfolio requests please email:" in 12px grotesque, then a full-width row link, label left and diagonal arrow right, reading "hello[at]harmonicduo.example" and pointing at the matching mailto on the reserved domain. The email row is plain text colour, not a filled bar. There is no copyright line, no social links, no address, no newsletter field, and no secondary navigation. The page ends with 12px of bottom padding.

## §8A Motion Table

One easing curve governs almost everything: cubic-bezier(0.15, 0.66, 0.00, 1.00), a fast-out, long-settle curve. Durations are few and consistent: 150ms, 300ms, and 600ms, plus a 250ms delay on the entrance fade. Anything not listed here is not recorded and must not be animated with an invented duration.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Main column | Fades from opacity 0 to 1, forwards, after a short delay | 600ms, delay 250ms | cubic-bezier(0.15, 0.66, 0.00, 1.00) |
| Theme toggle click | Page ground, scrollbar track and thumb | Background colour cross-fades to the next theme | 300ms | cubic-bezier(0.15, 0.66, 0.00, 1.00) |
| Theme toggle click | Glyph shapes | Outgoing shape fades to opacity 0, incoming to opacity 1, transform origin centre | 300ms | cubic-bezier(0.15, 0.66, 0.00, 1.00) |
| Hover enter / leave | Header and footer bars | Border radius rounds to 16px (active bar squares to 0), background and text colour transition | 300ms | cubic-bezier(0.15, 0.66, 0.00, 1.00) |
| Hover enter / leave | Project-field title bar | Frosted bar inverts to ink ground, white text, and back | 300ms | cubic-bezier(0.15, 0.66, 0.00, 1.00) |
| Pointer enter / leave project | Cursor pill | Opacity fades in / out; native cursor hides / returns | 150ms | cubic-bezier(0.15, 0.66, 0.00, 1.00) |
| Pointer move | Cursor pill | Translates to pointer position, updated per animation frame, no lag or spring | not recorded | not recorded |
| Scroll (narrow screens) | Header paragraph | Fades out once scrolled, back in at the very top; inner span slower | 300ms block, 600ms span | cubic-bezier(0.15, 0.66, 0.00, 1.00) |
| Media load | Grey placeholder layer | Fades from opacity 1 to 0 over the media | 600ms | cubic-bezier(0.15, 0.66, 0.00, 1.00) |
| Hover enter / leave | Plain text links | Opacity dips to 0.5 and returns | 600ms | cubic-bezier(0.15, 0.66, 0.00, 1.00) |
| Scroll | Sticky label bars | Pin at 50 percent viewport height, ride over media, release at project end | not recorded | not recorded |
| Media entering / leaving viewport | Moving placeholders | Play while intersecting (about 10 percent visible), pause when out | not recorded | not recorded |
| Back to Top click | Page | Smooth scroll to top; browser-native timing | not recorded | not recorded |
| Key press 1–5 | Route | Navigate home / About / List / Gallery / Play | not recorded | not recorded |

There are no marquees, no parallax layers, no scroll-triggered reveals beyond the entrance fade, no staggered entrances, no hover zoom on media, and no page-transition animation specified. Reduced-motion preferences should disable the entrance fade, the pill tracking, and any looping placeholder treatment while keeping theme changes instant.

## Responsive

Three breakpoints matter. At 1100px and below, the header reflows: its top margin becomes 25svh minus 104px, the home button starts at column 2, the navigation starts at column 6, and the paragraph drops to a second row ending at column 13. The main column's top padding becomes 25svh plus 36px, the floating collaborative note widens to columns 6 to 13, and in the footer the Back to Top button widens to columns 1 to 5 while the email block moves to columns 6 to 13. At 650px and below, everything tightens to 1px gaps: the header grid gaps become 1px, the home button spans columns 5 to 13 on the first row beside the theme toggle, the navigation takes the full width on the second row, and the paragraph takes the full width on a third row with 11px top padding. The featured group gap shrinks to 12px, the year bar disappears, and title and deliverables split the strip into two halves. The project field collapses: each column becomes full width, its projects wrap two per row at half width minus half a pixel, so the field reads as a two-up grid of title bar over media. The main column gap between featured group and field halves to 128px. The cursor pill is removed entirely. The footer stacks in reverse column order with 1px gaps, email block above the Back to Top button. At very wide screens, 2500px and above, the featured group shifts right: projects occupy columns 6 to 13 of a twelve-column grid, and the label strip re-divides into seven columns — title 1 to 5, deliverables 5 to 7, year 7 to 13 — leaving the left half of the screen as empty ground. Type never scales up at any width; 12px remains 12px on a phone and on a wall display alike. Media placeholders use responsive sizing hints — roughly 42vw, 34vw, and 25vw for the three field columns, full width minus 24px for featured — but in the replica labelled boxes simply fill their column width at the stated aspect ratios.

## What does not exist

- No hero headline, sub-headline, or call-to-action button anywhere.
- No services, capabilities, process, pricing, or team sections.
- No testimonials, client logo wall, awards list, or press mentions.
- No about section on this page beyond the header paragraph; About, List, Gallery, and Play are separate routes, represented here only as placeholder links.
- No project descriptions, case-study text, tags, filters, search, or sorting controls.
- No contact form, newsletter signup, chat widget, cookie banner, or consent prompt.
- No social media links, no copyright line, no postal address.
- No hamburger menu, drawer, modal, lightbox, or carousel.
- No shadows, gradients, rounded cards, or bordered panels; bars and media sit flat on the theme ground.
- No type larger than 12px, and no bold display voice.
- No footer navigation and no sitemap.

## Build

Build a single page with a sticky header, a main column containing the featured group and the project field, two cursor pills, and a footer. Use CSS variables for the theme roles — primary, secondary, grey, frosted bar fill, pill fill — and switch them by setting a theme class on the root element, cycling light, dark, grey, coral, yellow, green on each toggle click and swapping which glyph shape is opaque. Persisting the chosen theme between visits is acceptable but not required; the default on first load is light unless the visitor's system prefers dark, in which case dark may open first. Implement the pill with a passive pointer-move listener and an animation-frame loop that writes a 3D transform only when the position changed; show and hide it from project-link enter and leave events, hiding the native cursor on those links while it is visible. Implement the narrow-screen header paragraph fade from scroll position, the 1–5 keyboard shortcuts (ignoring them while typing in a field, though this page has none), the smooth back-to-top, and an intersection observer at about 10 percent visibility with a small negative bottom margin to start and stop any looping placeholder treatment. Media placeholders are boxes with the stated aspect ratios, a grey layer that fades out on load, and a centred mono caption describing the fictional asset. Every project link points to a placeholder path on the reserved example domain. Keep the whole build dependency-free.

## Verify

Check the page at a wide desktop width, at 1100px, at 650px, and at a phone width near 390px. Confirm the header begins a quarter viewport down, sticks at 12px, and shows toggle, home bar with "[49]", justified paragraph, and three numbered nav bars in the right columns. Click the theme toggle six times and confirm the full cycle — light circle, dark square, grey diamond, coral triangle, yellow hexagon, green star, back to light — with 300ms colour and glyph fades and no layout shift. Hover header bars and confirm rounding to 16px, with the active home bar squaring instead. Scroll the featured group and confirm each frosted strip pins at mid-viewport over its media, the collaborative note floats over the first project, and the pill follows the cursor with the native cursor hidden, fading over 150ms. Scroll the project field and confirm three uneven columns of eight, seventeen, and nineteen, sticky title bars accumulating at mid-viewport, hover inversion to ink and white over 300ms, and varied aspect ratios. Confirm the 256px pauses, the footer layout, the email row, and smooth back-to-top. Press keys 1 to 5 and confirm the routes respond. At phone width confirm the two-up field, hidden year bar, full-width nav row, paragraph fade on scroll, no cursor pill, and reversed footer. Finally, search the build for any real brand or person name, any hex value outside the seven in section 1, any real domain, and any type size above 12px; there must be none.
