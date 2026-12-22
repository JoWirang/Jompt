---
title: Northloop Agentworks
sourceUrl: https://cognition.com/
siteType: Tech & SaaS
author: tole
tags: ai-agent, left-rail, benchmark, editorial, logo-grid
---

# Northloop Agentworks

## Role

You are a front-end developer building Northloop Agentworks, a fictional company site for an autonomous software-engineering agent called Foreman. The page is a compact, editorial, benchmark-led single page, not a product-and-photography marketing page. On wide screens a slim sticky navigation rail sits at the left of a wide content grid; on narrow screens it is replaced by a fixed top bar with a menu button that opens a full-screen menu. The main column runs, in order: section 01, an opening statement with two supporting paragraphs and two small actions; section 02, a customer logo grid with no heading; section 03, a benchmark introduction with a bordered five-row leaderboard panel; section 04, a short hiring statement with one action; section 05, an articles carousel of twenty-four cards with previous and next arrow buttons; and a footer with a giant wordmark and three columns of small monospace links. There is no team section, pricing, testimonial block, newsletter block, chat widget, or separate page in this build. Add nothing beyond this specification.

## Goal

One self-contained page that feels quiet, precise, and editorial: a warm off-white ground, black type, translucent black secondary text and hairlines, white panels, and a saturated blue accent used sparingly for links, markers, and hover states. Small numbered section markers sit in a margin gutter on wide screens and faint vertical hairline grid guides run behind the content, each guide topped by a small fixed tick marker. Grotesque sans-serif headings and labels pair with serif body copy and small monospace footer links and tags. Imagery renders as tonal placeholder panels with short labels naming what belongs there; no real photography, logos, portraits, or article thumbnails are loaded. Motion is restrained and honest: the only rendered timing is a 100 ms fade on the fixed grid tick markers, a few opacity timings are measured from the served styles and labelled as such, and everything else rests in its final readable state or changes instantly. Load nothing external and play no audio.

## Rules

- Use only the fictional company name, product name, customer names, model names, article titles, and copy written in this prompt. No real company, product, customer, model, or person name appears anywhere; the only real address on the page is the source address in the header of this prompt, which is not printed in the build.
- All links point to in-page anchors or to placeholder addresses on the reserved example domain. Placeholder panels carry a short label such as "Placeholder: customer mark" or "Placeholder: article thumbnail".
- Keep the palette to the measured values and named colours in the palette section. At most the seven measured hex values listed there may appear; every other colour is a named stand-in or a translucent black, never presented as measured.
- Motion must follow the motion table exactly. Rendered and style-measured timings are labelled by their evidence; anything marked not recorded rests in its final readable state or changes plainly and instantly, and no timing is invented for the carousel, the mobile menu, hovers, or reveals.
- Respect reduced-motion preferences: under reduced motion, remove the marker fade and the measured opacity transitions so the page rests settled.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The leaderboard scores, article dates, and customer entries below are fictional stand-in data written for this prompt, presented as the page's own content, not as measurements of any real system.

# Replica Specification

## §1 Palette and type

Measured interface colours, seven values at most, taken from the served styles:

- `#f7f6f5` — warm off-white page ground, rail ground, and mobile menu ground.
- `#000` — primary type, the opening statement, headings, and outlined-action borders.
- `#191919` — near-black fill of the primary dark actions.
- `#20f` — saturated blue accent for links, tick markers, hover fills, and small markers, used sparingly.
- `#fff` — white surface of raised panels and text on dark or accent fills.
- `#626870` — slate grey of the customer marks, at reduced opacity at rest.
- `#EDECEB` — pale warm grey fill of the article carousel arrow buttons.

Everything else is named or translucent: secondary text is translucent black, hairline borders and grid guides are very faint translucent black, the leaderboard bar track is faint translucent black, and thumbnail placeholders are tonal greys. Do not print any other hex value, including in shadows and gradients.

Typography by character only, never by name. Headings, navigation labels, and actions are a clean grotesque sans-serif at regular weight, with the leaderboard panel title at medium weight. Body copy is a bookish serif at about 15 px with a line height near 1.5. Footer links, effort tags, and small labels are a monospace-style face at about 12 px or smaller. The opening statement is modest display type, roughly 36 px on wide screens and 24 px on narrow ones, tight leading, left-aligned, wrapping over a few lines — it is not an oversized hero headline. Section headings are about 20 px sans-serif lines. The numbered section markers are tiny, about 10 px, in muted secondary colour. Corners are square throughout; this is a ruled editorial grid, not a soft card interface. Borders are hairlines.

## Shell, left rail, and mobile menu

The page sits in a centred container with a maximum width near 1440 px and modest side padding, on the off-white ground. Faint vertical hairline grid guides run behind the content across the container; each guide carries a small fixed tick marker at the top of the viewport — a short vertical bar about 2 px wide and 8 px tall in translucent secondary colour on a ground-coloured backing — and the guides fade as sections pass. The guides never compete with the text.

On wide screens, a slim sticky rail occupies the left columns of the grid and stays in view while the main column scrolls. At its top sits a small square mark placeholder, about 20 px, labelled "Placeholder: Northloop mark"; there is no wordmark beside it. Below, stacked navigation entries in this order — "Home", "Careers", "Team", "Research", "Blog", "Get a Demo" — quiet 15 px sans-serif labels, each preceded by a small empty gutter slot where a short blue tick would sit; on hover a label turns accent blue instantly. "Get a Demo" is a plain text entry like the others, not a filled button. Beneath the entries, offset slightly right, sits one outlined action labelled "Foreman": a hairline black border, transparent fill, sans-serif label, inverting to a black fill with off-white text on hover. The rail has no shadow and no background colour beyond the ground.

On narrow screens the rail is hidden entirely. A fixed top bar carries the small mark placeholder at the left and a plain "Menu" text button at the right. Activating it opens a full-screen off-white menu panel with the mark and a "Close" text button at the top, then the same entries stacked large, about 24 px — "Home", "Careers", "Team", "Research", "Blog", "Get a Demo" — followed by "Foreman" with a small outward-arrow mark. Entries point to in-page anchors or example-domain placeholders; they open no separate pages in this build.

## 01 — Opening section

The marker "01" sits in the margin gutter on wide screens and is hidden on narrow ones. The opening statement reads: "Northloop operates Foreman, the first autonomous software engineer." The word "Foreman" inside the statement is an underlined link with a dotted underline, turning accent blue on hover. Below it, exactly two serif paragraphs in the fictional voice of the company. The first explains that the purpose of technology is to expand human capacity by working alongside people rather than replacing meaningful work, and contains one highlighted phrase — set with an underline and a faint hatched highlight — to the effect that Northloop helps engineers operate more like architects, strategising and designing systems while agents handle the repetitive engineering work. The second paragraph explains that Foreman plans, writes, tests, and ships production code on its own inside the team's codebase and tools, and is deployed at large, complex institutions. Keep the copy plain and confident; no statistics, no customer claims, and no superlatives beyond the statement itself.

Under the paragraphs, a row of two small actions: "Try Foreman" as the primary near-black filled action with white text, softening in opacity on hover, and "Download apps" as a secondary outlined action that inverts to a black fill with off-white text on hover. Both are compact sans-serif labels pointing to example-domain placeholders; no form, sign-up flow, or download actually starts.

## 02 — Customer logo grid

The marker "02" sits in the gutter; the section has no heading. A bordered-feeling grid of twenty-five customer cells, five across on wide screens and three across on narrow ones, each cell a wide, short panel holding a centred fictional wordmark in slate grey at reduced opacity, with a small placeholder mark. Small corner ticks mark the four corners of the whole grid. Nine of the twenty-five cells are links and sixteen are plain, unlinked marks. The twenty-five fictional customers, in order: "Harbourline", "Kestrel Bank", "Alder & Co", "Northbeam Health", "Ferrous", "Loomstate", "Parcelbay", "Copperfield Labs", "Marrow", "Tidepool", "Vantico", "Ostara", "Brightforge", "Kite & Anchor", "Selby Systems", "Umbra Retail", "Pinnacle Foods", "Rookery", "Sable Air", "Tern Logistics", "Vale Insurance", "Wrenfield", "Yardbird", "Zephyr Motors", and "Cobalt Union". The marks are text stand-ins, not logos; no real company mark is drawn or loaded. Cells rest flat with no shadow and no cell borders of their own. On hover over the grid, the plain marks dim further while a hovered linked mark turns accent blue; the measured opacity timings for this are in the motion table.

## 03 — Benchmark section

The marker "03" sits in the gutter. The section is headed "Introducing Mergebench" at about 20 px. One serif paragraph, set at roughly seventy percent of the column width on wide screens, explains the fictional test: the benchmark measures whether a model writes code that a maintainer would actually merge, where traditional tests only check that code passes basic unit tests; it combines custom rubrics, verifiers, and tests covering correctness, test quality, scope discipline, style, and adherence to codebase standards. Keep it to one paragraph of plain copy.

Below, a bordered leaderboard panel at roughly eighty percent of the column width on wide screens, with hairline border and modest inner padding. Its header row holds the panel title "Mergebench 2.0" in medium-weight sans-serif at the left and a "View leaderboard" accent-blue link at the right, pointing to an in-page anchor. Beneath, five ranked rows, each row holding a rank numeral, a small square marker about 9 px, a fictional model name in sans-serif with a small muted effort tag beside it, and at the right a short horizontal score bar — a faint track about 110 px wide and 9 px tall with a filled portion proportional to the score — followed by a percentage score. The bar is hidden on very narrow screens, leaving the score. The fictional stand-in rows, in order: rank 1, "Foreman-2 Ultra", tag "xhigh", 50.2%; rank 2, "Kestrel Large", tag "max", 47.3%; rank 3, "Alder Reasoning", tag "high", 46.2%; rank 4, "Tidepool Code 4", tag "max", 44.2%; rank 5, "Umbra Swift", tag "max", 44.1%. Scores and bars are static; no counting or bar animation is built, and there is no footnote under the panel.

## 04 — Hiring section

The marker "04" sits in the gutter. The section is headed "Join the team" at about 20 px. One short serif paragraph says the fictional company is defining a large shift in computing, is a team of interdisciplinary makers working on hard problems in artificial intelligence, and invites readers who want to support leading enterprises to come and build with it. Below, a single small near-black filled action, "Explore roles", with white text, softening in opacity on hover, pointing to an in-page anchor; no roles list, application form, or job board is built behind it.

## 05 — Articles carousel

The section header row carries a small tick marker and the label "05. Articles" in tiny muted type on wide screens, shortened to "Articles" on narrow ones, with two square arrow buttons at the far right — pale grey fills with simple left and right arrow marks, inverting to black with light arrows on hover. Below, a horizontal carousel: a clipped track of twenty-four article cards in a row, each card about four-fifteenths of the container width on wide screens so roughly three and three-quarter cards show at once, and about eighty-three percent of the width on narrow screens so one card and a sliver of the next show. The arrow buttons step the track sideways; cards beyond the clip are reached only by stepping. Each card holds a 16:9 thumbnail placeholder panel labelled "Placeholder: article thumbnail", a serif title clamped to two lines, and a muted serif date beneath it in year.month.day form. On hover over a card, four small accent-blue corner ticks appear at the thumbnail's corners. Cards are plain anchors to in-page targets; no article page is built. The twenty-four fictional entries, newest first, with stand-in dates:

1. 2026.12.14 — "Northloop acquires two security teams"
2. 2026.12.02 — "Building and securing the world's software"
3. 2026.11.22 — "Introducing Foreman Core 2.1"
4. 2026.11.03 — "Introducing Foreman Core Flash"
5. 2026.10.27 — "A research lab joins Northloop"
6. 2026.10.25 — "Mergebench 2.0"
7. 2026.10.24 — "Foreman Security: find and fix dangerous flaws"
8. 2026.09.23 — "Northloop crosses a revenue milestone"
9. 2026.09.10 — "Introducing Fusion in Foreman Desktop"
10. 2026.09.08 — "Introducing Foreman Core 2"
11. 2026.09.06 — "Do it all with Foreman: our next chapter"
12. 2026.07.21 — "Welcoming an interaction research team"
13. 2026.07.06 — "Frontier intelligence at a fraction of the cost"
14. 2026.06.27 — "Foreman Fusion: performance at lower cost"
15. 2026.06.06 — "Introducing Mergebench"
16. 2026.06.02 — "Estimating the productivity of an agent engineer"
17. 2026.06.01 — "An AI productivity guarantee"
18. 2026.05.31 — "Introducing Foreman Desktop"
19. 2026.05.25 — "More Foreman, in more places"
20. 2026.04.13 — "Foreman in your editor"
21. 2026.02.27 — "An early preview and research update"
22. 2026.02.25 — "How Northloop uses Foreman to build Foreman"
23. 2026.02.23 — "Introducing Northloop for Government"
24. 2026.02.22 — "Introducing Foreman 2.2"

Thumbnail panels are tonal placeholders in the named greys; no image files are loaded, and no card lifts, scales, or shadows on hover.

## Footer

The footer opens with a giant wordmark: the word "Northloop" set as very large letterforms spanning much of the container width, rendered as a labelled placeholder panel reading "Placeholder: Northloop wordmark" rather than drawn lettering. Below or beside it, three columns of small monospace links in muted secondary colour, each link gaining an accent-blue background with white text on hover. The first column: "About", "Professional network", and "Microblog [Social]". The second column: "Website Terms of Use", "Enterprise Terms of Service", "Platform Terms of Service", "Code of Conduct", "Service Level Agreement", "Data Processing Addendum", and "Your Privacy Choices". The third column: "Privacy Policy", "Acceptable Use Policy", "Report Vulnerability", "Security", and "Foreman Security Supported Regions". All entries point to in-page anchors or example-domain placeholders. There is no copyright line, newsletter field, address, or real social account.

## §8A Motion Table

Rendered capture at desktop width recorded one repeated timing: the fixed grid tick markers fading via an opacity transition at 100 ms with cubic-bezier(0.4, 0, 0.2, 1), four started events, desktop only; mobile capture recorded zero animation events. Three further opacity timings are measured from the served styles and are labelled style-measured below: the vertical grid guides fade over 300 ms, the plain customer marks dim over 200 ms when the logo grid is hovered, and a hovered linked customer mark transitions over 400 ms, all with the same default easing. No other rendered motion was recorded on either viewport. Anything marked not recorded must rest in its final readable state or change plainly and instantly; do not invent a value for it, in particular for the carousel step, the mobile menu opening, and all hover colour changes.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Scroll | Fixed grid tick markers | Tick markers fade in and out via opacity transition as sections pass; rendered on desktop only | 100 ms (rendered) | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll | Vertical grid guide lines | Guide lines fade via opacity transition; style-measured, not separately rendered | 300 ms (style-measured) | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Customer logo grid, plain marks | Plain marks dim further in opacity while the grid is hovered; style-measured | 200 ms (style-measured) | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Customer logo grid, linked mark | Hovered linked mark turns accent blue with an opacity transition; style-measured | 400 ms (style-measured) | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Dark actions, outlined actions, navigation labels, footer links, carousel arrows | Opacity softening, inversion, or accent colour change with no measured transition; change instantly | not recorded | not recorded |
| Hover | Article card thumbnail | Four accent corner ticks appear at the thumbnail corners; no measured transition, appear instantly | not recorded | not recorded |
| Click | Carousel previous and next arrows | Track steps sideways to reveal further cards; step timing not measured, move plainly | not recorded | not recorded |
| Click | Mobile Menu and Close buttons | Full-screen menu panel opens and closes; timing not measured, show and hide plainly | not recorded | not recorded |
| Load | Leaderboard scores and bars | Scores and bar fills are static; no counting or bar animation | not recorded | not recorded |
| Scroll | Section blocks and headings | No reveal animation is built; content rests settled and readable | not recorded | not recorded |

## Responsive

The served styles carry a measured medium breakpoint at 48rem, and the layout changes there are part of the specification: below it the left rail is hidden and the fixed top bar with Menu button appears, the numbered gutter markers 01 to 04 are hidden, the articles label shortens to "Articles", the logo grid steps from five cells across to three, article cards widen from about four-fifteenths of the container to about eighty-three percent, the opening statement steps from roughly 36 px to 24 px, and the benchmark paragraph and leaderboard panel take the full column width instead of seventy and eighty percent. The leaderboard score bar is hidden below a smaller breakpoint, leaving rank, name, tag, and score. Rendered capture covered desktop and phone widths — desktop recorded the marker fade, phone recorded zero animation events — but the narrow layout was not visually verified element by element, so treat exact narrow spacing as a sensible stand-in rather than verified behaviour. Nothing may scroll horizontally at phone width except the clipped carousel track, the opening statement must wrap without clipping, and every control stays keyboard reachable with a visible focus outline.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real company, product, customer, model, article, or person name; fictional names and placeholder panels only.
- No hex value beyond the seven measured values in the palette section.
- No team section or team cards on this page; "Team" is only a navigation entry.
- No working demo booking, sign-up, download, leaderboard page, article page, roles list, or application form; actions are anchors or example-domain placeholders.
- No charts beyond the static leaderboard score bars, no animated counters, and no scroll-triggered reveals; content rests settled.
- No pricing, testimonials, or customer quotations.
- No copyright line, postal address, or real social account in the footer.
- No audio, video, canvas artwork, embedded frames, or external media of any kind.

## Build

One self-contained page with semantic landmarks: a navigation rail for wide screens holding the mark placeholder, six stacked entries, and the outlined Foreman action, plus a fixed top bar and full-screen menu for narrow screens; a main region holding the five numbered sections in order — opening statement with two serif paragraphs and two actions, the twenty-five-cell customer logo grid with nine linked and sixteen plain marks, the benchmark introduction with the bordered five-row leaderboard panel including effort tags and static score bars, the hiring statement with its explore action, and the twenty-four-card articles carousel with arrow buttons; and a footer with the giant wordmark placeholder and three monospace link columns. Custom properties for the seven measured colours, hairline borders, serif body copy with sans-serif headings and monospace footer links, sticky positioning for the rail, faint vertical grid guides with fixed tick markers, and square corners throughout. The only built transitions are the rendered 100 ms marker fade and the three labelled style-measured opacity timings, matching the motion table; every other state change is instant. Every placeholder panel carries a text alternative naming what belongs there, every control is keyboard reachable, the carousel arrows are real buttons with accessible names, and the page remains fully readable with scripting disabled except that the carousel then shows its first cards and the mobile menu rests closed.

## Verify

Check the finished page against this prompt: a slim sticky left rail with mark placeholder only, six entries in the order Home, Careers, Team, Research, Blog, Get a Demo, and an outlined Foreman action beneath, replaced below the medium breakpoint by a fixed top bar and full-screen menu; faint grid guides with fixed tick markers fading at the rendered 100 ms; section 01 with a modest statement containing a dotted-underlined product link, exactly two serif paragraphs with one hatched highlighted phrase, and Try and Download actions; section 02 with no heading and twenty-five logo cells, nine linked and sixteen plain, dimming on grid hover at the style-measured timings; section 03 with one benchmark paragraph and a bordered leaderboard panel whose five rows carry rank, square marker, model name, effort tag, static score bar, and percentage; section 04 with the hiring statement and explore action; section 05 as a clipped horizontal carousel of twenty-four dated cards with arrow buttons and accent corner ticks on hover; a footer with giant wordmark placeholder and three monospace link columns of three, seven, and five entries and no copyright line; at most seven hex values and only the measured ones, no real name of any kind, no addresses other than in-page anchors and example-domain placeholders, no consent banner, no team section, and no timed animation beyond the motion table.
