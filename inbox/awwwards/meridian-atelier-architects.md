---
title: Meridian Atelier — Architects of Quiet Cities
sourceUrl: https://www.dhk.co.za/
siteType: Agency & Studio
author: tole
tags: architecture, studio, portfolio, awards, journal
---

# Meridian Atelier — Architects of Quiet Cities

## Role

You are a senior front-end engineer building a single-page marketing site for a fictional architecture practice. You reproduce layout, typography, interaction patterns and motion behaviour faithfully, but every brand name, person, project, place, award and line of copy in this specification is invented. Do not import real logos, photographs, project names or text from anywhere; all imagery is a labelled placeholder box.

## Goal

Build one long, calm, editorial homepage for "Meridian Atelier", a fictional studio of architects, urban designers and interior designers. The page must feel like a printed annual report that happens to move: near-monochrome surfaces, oversized grotesque type, hairline rules, bracketed text links such as `[ contact us ]`, a full-screen menu, a light/dark theme toggle, featured projects whose captions rise on hover, a very long awards index that expands row by row, and a journal strip. Smooth scrolling and scroll-triggered reveals tie the whole page together. The finished page is a single self-contained HTML document with inline styles and scripts, no build step, no external fonts or images.

## Rules

- Fictional content only. The studio is "Meridian Atelier"; its two fictional studios sit in "Port Sable" (harbour city) and "Kestrel City" (inland capital). People, projects, clients, awarding bodies and articles are invented below — use exactly those invented names, and invent nothing that resembles a real firm, building, city district or prize.
- Contact details use reserved example domains only, for example `studio@meridian-atelier.example` and `https://meridian-atelier.example/projects`. Never use a real-looking domain for links or email.
- Every photograph, render or video is a labelled placeholder box: a flat neutral rectangle with a small centred caption such as `IMAGE — harbour tower at dusk, 4:3`. No external image URLs, no stock photos, no generated pictures.
- No cookie banner, consent wall, newsletter pop-up on load, chat widget, analytics or tracking of any kind. A newsletter form exists only inside the footer/menu area as a plain inline form.
- Motion timings come only from the §8A Motion Table. Where the table says "not recorded", use a plain fade or no animation; never invent a duration and present it as measured.
- Respect `prefers-reduced-motion`: disable smooth scrolling, parallax and reveal transforms, and show all content in its final state.
- Everything must work with a keyboard: menu, theme toggle, award rows and forms are real buttons/links with visible focus rings, and the menu traps focus while open and closes on Escape.
- Keep the palette to the seven measured colours in §1. Do not add accent hues; photography placeholders supply the only tonal variety.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, used for everything):

- `#fff` — page background in light theme, text on dark sections.
- `#000` — primary text in light theme, page background in dark theme.
- `#101010` — faded near-black for dark panels and the menu overlay.
- `#f5f5f5` — pale grey section wash and placeholder-box fill.
- `#efeeec` — warm off-white wash for the journal and awards bands.
- `#d9d9d9` — hairline rules, borders and disabled states.
- `#636363` — secondary text, captions, hover colour for quiet links.

There is no brand accent colour. Links are the same colour as body text and are distinguished by brackets, underlines on hover, or a small dot marker for the current page. Selection colour, focus rings and scrollbar styling stay within this list (scrollbars are hidden entirely in the reference; keep the page scrollable by wheel, touch and keyboard, and do not hide the scrollbar for keyboard users if that would remove their position cue — a thin `#d9d9d9` thumb is an acceptable deviation).

Type character: a neutral neo-grotesque sans throughout — one family for display, headings and body, differentiated only by size and weight. Think of a classic neo-grotesque: tight apertures, horizontal terminals, tabular-feeling numerals. Use a generic system sans stack (`system-ui, sans-serif`); do not load a webfont. Weights: regular (400) for long text, medium (500) for most UI text and headings, bold (700) sparingly for the largest display lines. Letter-spacing is essentially zero everywhere; line-height is about 1.2 for headings and 1.4 for body text. Almost everything is lowercase in the interface chrome — navigation, buttons, section labels and footer links are set lowercase, which is a defining trait of the design. Headlines are sentence case or lowercase, never uppercase, never letterspaced small caps.

Type scale (desktop, fluid with clamp between mobile and desktop values): display about 11.16rem for the single largest line (the menu or hero statement), H1 about 7.75rem, H2 about 5.25rem, H3 about 3rem, H4 about 4rem used for section statements, H5 about 2.38rem, H6 about 1.5rem, large text 1.13rem, main text 1rem, small text 1rem at medium weight used densely in tables and lists. The awards index and footer are set almost entirely in the small style, creating a deliberate contrast between huge statements and fine print. Numerals (years, counters) use the same grotesque; align years in a fixed-width column.

Layout system: a wide container with generous side margins, a 12-column-feeling grid expressed through utility columns (spans of 1, 2 and 4 columns recur), hairline top borders separating sections, and large vertical padding between bands. Content blocks are left-aligned; right-aligned meta columns (year, category, `[ view project ]`) balance them. Corners are square everywhere — no border radius on cards, buttons or images. Shadows are absent; depth comes from overlapping imagery and theme inversion.

## §2 Loader and page entry

On first load a brief loader covers the viewport: a plain `#fff` (or `#000` in dark theme) field with a small percentage counter and the words "welcome to meridian" in small lowercase type. The counter ticks up as assets settle, then the loader lifts away and the hero statement reveals line by line with a clip-path unmask (lines start clipped to a zero-height strip at the top and open downward). The page content underneath starts at opacity 0 and is faded in by script once ready, so there is never a flash of unstyled text. Keep the loader honest and short: if everything is ready instantly, it should still complete quickly rather than perform a fake wait, and with reduced motion it is skipped entirely. The loader is an entry device only — it never reappears on scroll, resize or theme change.

## §3 Header, navigation and full-screen menu

A fixed header sits over the hero, transparent at the top, containing: left, the wordmark "meridian" in medium lowercase with a hover swap (a second state of the mark fades in while the first fades out); centre or right, a row of lowercase text links — "home, projects, studio, journal" — each followed by a comma except the last, with a small filled dot under the current page's link; a bracketed `[ contact us ]` button; a "dark / light" theme toggle written as two words separated by a slash, the inactive word dimmed; and a "menu" button. On scroll the header compacts and gains a solid background matching the current theme, with a hairline bottom border.

Activating "menu" opens a full-screen overlay in `#101010` with white text. Inside: oversized lowercase links (home, projects, studio, journal, careers) stacked at display size, each line unmasking with a stagger; a column of smaller links (careers, newsletter, socials: instagram, linkedin, facebook, pinterest, vimeo — all pointing at `https://meridian-atelier.example/social` placeholders); a `[ x ]` close control; and a thumbnail placeholder strip that grows on hover. The overlay locks page scroll while open. Menu links are plain text — no icons, no chevrons. The current page link carries the dot marker here too. Closing returns focus to the menu button.

The theme toggle flips the whole page between light and dark by swapping background and text variables; sections marked as inverted flip the opposite way, so the page always contains both a light band and a dark band. The toggle label updates which of "dark / light" is dimmed. Persist the choice in memory only for the session (no storage requirement).

## §4 Hero

The hero is a full-viewport composition. A large placeholder image or muted looping video box fills most of the frame — label it `VIDEO — slow aerial pass over a harbour precinct, muted loop` — with the statement "We create exceptional environments that enhance the human experience." set over or directly beneath it at H1/H2 scale, revealed line by line with the clip unmask. A small line above reads "welcome to meridian" and a rotating or stacked trio of disciplines reads "architects, urban designers, interior designers". A bracketed `[ view project ]` link sits at the lower right of the hero media. The hero media subtly scales or parallaxes as the user begins to scroll (scrubbed, tied to scroll position rather than timed). There is no call-to-action button cluster, no search bar and no badge row — one statement, one media field, one bracketed link.

## §5 Services and studio introduction

Below the hero, a statement band: the label "services" in small lowercase, then a large paragraph at H4 scale: "We're architects, urban designers and interior designers. We deliver buildings, public spaces and interiors that are contextually sensitive, environmentally responsible and technically resilient." Key phrases may sit at full opacity while the rest starts dimmed and brightens word by word as the band scrolls through the viewport (a scrubbed opacity reveal). Beside or beneath it, three short value lines stacked with hairline separators: "we stay curious, always." / "collaborate." / "nurture talent." / "design for the future." — four lines, each revealing on scroll.

Then a two-column story block: left, a bracketed `[ our story ]` link and a paragraph of invented history ("Meridian Atelier was founded in 1998 through the merger of two small practices… Today the studio is part of a fictional collective of design firms, with studios in Port Sable and Kestrel City and a team of over 140 people…"); right, a tall placeholder image labelled `IMAGE — studio floor, models and drawings`. Body text stays at 1rem/1.4 with comfortable measure; the paragraph is allowed to be long and factual in tone. Numbers (founding year, headcount, studio count) are part of the copy, not animated counters, unless the motion table says otherwise.

## §6 Featured projects

A "featured projects" section lists five invented projects. On desktop each project is a large media placeholder (alternating widths and offsets on the grid, some portrait, some landscape) with a caption block that is translated down out of view and slides up on hover over 200ms with an ease curve, revealing the project name, year and a `[ view project ]` link. Invented entries: "Casa Lumen — 2026", "The Marlowe — 2029", "Hundred Steps House — 2025", "Kestrel Yard — 2027", "Northgate Headquarters — 2020". Years include future completion dates, which is intentional. A `[ view all projects ]` bracketed link closes the section. On touch devices the caption is always visible (no hover dependency). Project media boxes carry labels like `IMAGE — Casa Lumen, courtyard elevation`. Hovering a project may also dim its neighbours slightly; keep any such effect within the measured opacity timings in §8A.

## §7 Awards index

The awards section is the page's signature: a very long, dense index of honours, grouped by year descending (2026 down to 2005 in the reference, dozens of rows). Each row is a hairline-separated line in small type with columns: year, project or subject, award name, category, result (Winner / Finalist / Commendation / Runner-up), and a `[ + - ]` toggle at the right. Rows expand in place to reveal a placeholder thumbnail and a repeated detail line; the plus/minus glyph swaps state. Only the row's own content expands — it is an accordion list, not a modal. A `[ load more ]` bracketed link at the bottom reveals further years. Invent all entries: awarding bodies are fictional ("National Institute of Architects — fictional", "Harbour City Design Awards", "Continental Property Awards", "Studio of the Year — fictional"), projects reuse the invented names from §6 plus a few more ("North Quay Precinct", "The Foundry Hotel", "Kestrel Old Quarter", "Alder Park Housing", "Summit House"). Provide at least 24 rows across at least six years so the density reads correctly, with the load-more control revealing the rest. On mobile each row collapses to year + title + toggle, with the category and result moving into the expanded area, and a small cross/plus indicator replaces the bracket toggle. Expansion animation timing is governed by §8A; if unrecorded there, expand instantly with a simple opacity fade.

## §8 Journal

A "journal" band on the warm `#efeeec` wash (inverted in dark theme) opens with the statement "one of the continent's most influential studios" at H2 scale and a short paragraph. Below, four article cards in a row/grid: each has a placeholder image, a small "insights" label, a lowercase headline and a hidden description that fades/slides in on hover (the card content translates with a 200ms ease; the description opacity transitions over 400ms ease-out with a 50ms delay, and the image overlay darkens). Invented headlines: "digital delivery gives construction a new competitive advantage", "building confidence in the harbour city centre", "beyond borders: the studio's global expansion", "in the press: décor alone won't guarantee loyalty". A `[ view more ]` bracketed link ends the section. Cards are links to `https://meridian-atelier.example/journal` placeholders.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is "not recorded" — do not invent durations for those rows.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Custom cursor label chip, pointer entering/leaving project media (desktop) | opacity fade in/out | 200ms | ease | rendered capture, 121 started transitions |
| Featured project caption, hover (desktop) | transform: caption rises from translated-down to resting position | 200ms | ease | rendered capture, 14 started transitions; stylesheet `transition: transform 200ms ease` |
| Journal card description, hover (desktop) | grid-template-rows expansion | 300ms | ease-out | rendered capture, 14 started transitions |
| Journal card description, hover (desktop) | opacity fade | 500ms | ease-in | rendered capture, 14 started transitions |
| Journal card content, hover | transform shift | 200ms | ease | measured stylesheet |
| Journal description text, hover | opacity to 0.5, 50ms delay | 400ms | ease-out | measured stylesheet |
| Page wrapper on load | opacity 0 to 1 | 1000ms | power4.inOut | script literal |
| Hero/nav unmask lines on load | clip-path polygon opens, yPercent 120 to 0 | 1500ms | power4.inOut | script literal |
| Hero/nav unmask lines on load (parallel) | opacity 0 to 1 | 750ms | power2.out | script literal |
| Menu overlay links on open | clip-path unmask, yPercent 120 to 0, 100ms stagger | 1500ms | power4.out | script literal |
| Generic bracket buttons and links, hover | opacity / colour / background-colour | 200ms | ease (default) | measured stylesheet (most common transition) |
| Leader/portrait image, hover | transform | 300ms | ease | measured stylesheet |
| Image filter changes | filter | 300ms | ease | measured stylesheet |
| Scroll-triggered media parallax and statement brightening | scrubbed to scroll position, linear | not recorded (scroll-bound) | none/linear | script literal (`scrub: true`) |
| Awards row expansion | height/opacity reveal | not recorded | not recorded | not observed in capture |
| Theme toggle (dark/light) | variable swap | not recorded | not recorded | no transition measured |
| Loader counter and exit | counter tick, overlay lift | not recorded | not recorded | excluded from genuine counts |
| Mobile (390×844) genuine motion | — | not recorded | not recorded | rendered capture recorded no genuine started transitions on mobile; hover effects above are desktop-only and mobile content is shown statically |

General motion character: smooth (inertia) scrolling throughout; scroll-triggered reveals use clip-path unmasking and opacity, scrubbed parallax on large media, and short 200–400ms ease transitions for hover states. Easing families observed in script literals are power2/power3/power4 "out" curves, circ.out, expo.out and two custom cubic-bezier-style curves; linear/none easing is used for scrubbed scroll effects. A custom cursor follower (a small label chip that fades in over project media) is part of the reference behaviour on fine pointers only.

## §9 Footer and newsletter

The footer repeats the navigation at small size: home, projects, studio, journal, careers; socials (instagram, linkedin, facebook, pinterest, vimeo); a newsletter block with an email field and submit, showing inline success ("Thank you! Your submission has been received!") and error ("Oops! Something went wrong while submitting the form.") messages without leaving the page; a `[ contact us ]` bracketed button; and a legal line "all rights reserved. meridian@2026" plus two fictional policy links ("privacy + access"). The footer appears in an inverted band so it reads as a deliberate full stop. Form fields are underline-only inputs with small lowercase labels; focus state is a darker underline, no glow. The newsletter form also exists inside the menu overlay in the reference; one instance in the footer plus one in the menu is acceptable, both behaving identically and neither opening on load.

## Responsive

Breakpoints measured in the stylesheet cluster at 991px, 767px and 479px (with min-width counterparts at 992px and 768px). Behaviour: at or below 991px the header link row collapses into the menu button, featured projects stack full-width with captions always visible, journal cards go two-up then one-up, and the story block stacks. At or below 767px display type steps down sharply (the 11.16rem display size is desktop-only), awards rows switch to the compact mobile layout with cross toggles, and side margins narrow. At or below 479px everything is single column, hero statement sits below the media rather than over it, and bracketed links remain full tap targets (minimum 44px height). Hover-only effects (caption rise, journal description, cursor chip) are disabled on coarse pointers; content they reveal is shown statically. Test at 1440×900 and 390×844 at minimum; no horizontal scrolling at either size, and the awards index must remain fully operable by touch and keyboard.

## What does not exist

- No cookie/consent banner, preferences dialog or "accept" gate of any kind.
- No pricing, plans, checkout, cart or e-commerce elements.
- No search, filters on the homepage, map, or embedded third-party widgets/iframes.
- No testimonials carousel, client logo wall, statistics counter band or FAQ accordion (the awards index is the only accordion).
- No blog comments, author avatars, share buttons or reading-time metadata on journal cards.
- No rounded corners, drop shadows, gradients-as-decoration, or accent colour beyond the seven measured colours.
- No uppercase navigation, icon fonts, or emoji anywhere in the interface.
- No real photography, real project names, real award bodies, real city names or real contact details.

## Build

Single HTML file, inline CSS in a style element and inline JS at the end of body. Structure: loader, header, menu overlay, main (hero, services, story, featured projects, awards, journal), footer. Use semantic landmarks (`header`, `nav`, `main`, `section` with aria-labelledby, `footer`), real `button` elements for menu/theme/award toggles with `aria-expanded`, and lists for nav, projects, awards and journal. Implement smooth scrolling with a small requestAnimationFrame lerp or CSS `scroll-behavior` fallback, disabled under reduced motion. Reveals via IntersectionObserver adding a class that transitions clip-path/opacity using §8A timings. Theme via a `data-theme` attribute on the root element swapping CSS variables. All placeholder media are `div` elements with `role="img"` and an aria-label matching their visible caption. No external requests of any kind: no fonts, images, scripts, or stylesheets from a network.

## Verify

- Open the file at 1440×900 and 390×844: loader completes, hero statement unmasks, no horizontal scroll, no console errors.
- Keyboard-only pass: tab order reaches skip link, wordmark, nav, contact, theme toggle, menu; menu opens, traps focus, Escape closes and restores focus; every award row toggles with Enter/Space and announces expanded state.
- Toggle dark/light: every band inverts coherently, text remains readable, placeholder captions stay legible.
- Hover each featured project and journal card on desktop: captions/descriptions move with the §8A timings; on a coarse pointer the same content is visible without hover.
- Awards: expand several rows in different years, use load-more, confirm only layout shifts within the list and the page does not jump to top.
- Newsletter: submit empty, invalid and valid addresses; inline error/success messages appear, no navigation occurs.
- Reduced motion: enable the OS setting, reload — no smooth scroll, no parallax, all content visible immediately, loader skipped.
- Search the file: no real brand names, no real domains, every email/link uses a `.example` domain, and the only colours present are the seven from §1.
