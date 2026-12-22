---
title: Pulseboard Search Dashboard
sourceUrl: https://traffic.doctor/
siteType: Tech & SaaS
author: tole
tags: saas-dashboard, search-analytics, chart-ui, light-theme, product-landing
---

# Pulseboard Search Dashboard

## Role

You are a front-end developer building the marketing homepage for Pulseboard, a fictional free analytics dashboard that merges search-performance data from two search engines into one screen for people who manage many websites. The page is a single long landing page: a slim top bar, a centred hero with a live-looking interactive dashboard mock, an alternating sequence of six feature rows each pairing short copy with a small working-looking product panel, a six-card feature grid, a three-step getting-started strip, a single free pricing panel, an FAQ accordion, three article cards, a closing call to action, and a compact footer. Every number, site name, and query on the page is invented sample data written in this prompt. No real account, login, or data connection is built; buttons are inert anchors.

## Goal

The page should feel like a calm, trustworthy data product: a pale blue-grey ground, white rounded panels with hairline borders and soft shadows, deep navy ink, one confident blue accent, and small green and teal signals for growth and live status. The hero argument is scale without effort — hundreds of sites, one screen — proven immediately by a detailed dashboard panel with portfolio tabs, engine toggles, metric checkboxes, and an animated bar-and-line chart. Each feature row then zooms into one capability with its own miniature panel: site cards with sparklines, a filterable query table, an hourly live chart, AI-answer citations, update markers on a timeline, and an import checklist. Motion is lively but mechanical: chart bars grow, sheen sweeps cross progress bars, a heartbeat line draws itself, live dots ping, and rows fade in. Nothing bounces or rotates for decoration.

## Rules

- Use only the fictional product name, site names, queries, figures, and copy written in this prompt. Invent no further brands, customers, testimonials, or statistics.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, chart fills, and placeholder fills; every other colour is described in words only or set as black or white at partial opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state, or change it instantly, with no invented timing.
- All sample domains end in .example. No real website, search engine, or company is named anywhere on the page; the two data sources are called Engine A and Engine B.
- The dashboard panels are illustrative mock interfaces built from markup, not screenshots. No real media, video, or external image is loaded; the watch-video control is an inert pill with a duration label.
- Respect reduced-motion preferences: under reduced motion every loop rests, chart bars and rows appear in final state, and the accordion opens instantly.
- No banner, chat widget, award badge, or consent prompt appears anywhere on the page at any point.

# Replica Specification

## §1 Palette and type

Measured colour, seven hex values only:

- Pale mist #f4f7fa: the page ground behind every section.
- Deep navy ink #0b1f33: headings, body text, and the wordmark.
- Slate grey #51606f: secondary text, captions, table labels, and muted icons.
- Signal blue #2457f5: primary buttons, active tabs, links, and the main chart series.
- Chart blue #4285f4: bar fills and secondary chart series inside the product panels.
- Pulse teal-green #12b886: growth deltas, check marks, the heartbeat line, and live indicators.
- Midnight #0f1a26: the dark closing panel and footer ground, with white text on top.

White fills the cards and panels; hairline borders are navy at low opacity. Small accents beyond the seven values — amber for warnings, red for declines, violet for the second engine — are described in words only and set as named colour words, never as new hex values.

Type character, no font names: display headings use a geometric grotesque sans with tight letter-spacing and medium weight, giving the product a slightly technical, instrument-like voice. Body copy and interface text use a neutral humanist sans at regular weight. Numbers, deltas, and timestamps inside the panels use a monospace face so columns of figures align. The scale runs from 11px panel labels and 12px captions through 14px interface text and 16px body copy up to section headings around 30–36px and a hero headline around 48–60px on desktop. Headings are sentence case, never uppercase; small eyebrow labels above feature headings are short, medium-weight, and coloured with the accent or teal.

## §2 Top bar and hero

A slim sticky top bar on the pale ground: left, a small heartbeat-pulse glyph in a rounded square beside the two-word wordmark set in the display face; centre or right, quiet text links — Features, Pricing, Updates, Dashboard; right, a Sign in text link, a Watch video pill with a play triangle, and a filled blue Get started pill. Below, centred hero copy: a small bordered pill reading "Free for every site you manage", then the headline "Every site you manage, one calm dashboard" in large display type, then a two-line subhead explaining that clicks, impressions, click-through rate, and position from both engines sit in one place, with portfolios, filters, live numbers, AI-answer results, and ranking-update markers on the timeline. Two actions follow: a filled blue pill "Get started free" with an arrow, and an outlined pill "Watch the video · 1:47". A microline underneath reads "Read-only access · No credit card · Set up in 2 minutes". Two small source badges name Engine A and Engine B with a lock note, "Official interfaces, read-only".

## §3 Hero dashboard panel

Directly under the hero copy, a wide white panel with large rounded corners, a hairline border, and a soft shadow, styled like a browser window with three small dots and the address "pulseboard.example/w/agency" in the top strip. Inside: a header row with "Overview", "Agency · all 248 sites · 28 days", and a segmented control — All, Engine A, Engine B. Below, portfolio tabs: All sites 248, Client sites 112, My sites 36, plus a Filter button. Four metric rows with checkboxes: Total clicks, Total impressions, Average CTR 1.5%, Average position 11.6, the first two ticked. The main chart area shows vertical bars in chart blue at varying heights with a teal line over them, date labels along the axis, and a legend for Clicks and Impressions. A caption under the panel invites the visitor to switch portfolios and engines, add a filter, and hover the chart, noting the data is sample data. Toggling the segmented control and portfolio tabs swaps the highlighted state and replays the bar growth; hovering the chart shows a small tooltip with a date and two figures.

## §4 Feature rows

Six alternating rows, copy on one side and a miniature product panel on the other, each with a short eyebrow label, a heading, two sentences, three check-marked bullet points, and a text link ending in an arrow:

1. Eyebrow "Every site", heading "Hundreds of sites, one screen": stop opening property after property; sort by clicks, impressions, position, or growth; cards with sparklines or a compact table; search across thousands of sites. Panel: six site cards — travelnotes.example, bestrecipes.example, cityguide.example, shopfinder.example, techdaily.example, gardenhub.example — each with a click figure, a small sparkline, and a percentage delta, green up or red down.
2. Eyebrow "Portfolios and filters", heading "Group sites, then drill down": portfolios for clients, markets, or projects with saved filters. Panel: a query table for an "EU clients · 36 sites" portfolio with an Add filter button and rows of invented queries with click counts.
3. Eyebrow "Live", heading "What happened in the last 24 hours": hourly data refreshed every 15 minutes, compared with the previous day. Panel: an hourly bar chart with a pulsing live dot, hour labels, and a sheen sweeping across a progress bar.
4. Eyebrow "AI search", heading "See what AI answers send you": which sites get cited by AI answers and which are skipped. Panel: a sample question, a sources list with one site ticked, and per-site AI click and impression figures, one site marked "not cited yet".
5. Eyebrow "Ranking updates", heading "See updates on your chart": confirmed core and spam updates drawn on the timeline. Panel: a three-month line chart with two vertical marker bands labelled as updates, one annotated "dip, then recovery", and a toggle for showing updates.
6. Eyebrow "Share safely", heading "Share exactly what you mean to": choose which sites to import and who sees what. Panel: an import checklist with ticked and unticked sites, a note that unticked sites stay private, and a filled button "Import 5 sites".

## §5 Feature grid, steps, and pricing

A section headed "Everything else you'd expect" with six white cards in a three-column grid, each with a small icon, a title, and one sentence: CSV export; Teams and roles; Collaborator links; Familiar table view; Made for phones too; 16 months of history. Next, "Up and running in minutes": three numbered steps — create a free account, connect both engines read-only and pick sites, see everything in one place. Then pricing: one centred white panel headed "Free", subheaded "For every site you manage", with five check-marked inclusions — unlimited accounts on both engines, thousands of sites per workspace, live 24-hour data, portfolios, filters and exports, team members and collaborators — and a filled blue button "Create your free account". There is no paid tier, toggle, or price figure anywhere.

## §6 FAQ, articles, closing, and footer

A "Questions" section with six accordion rows, each a question with a plus icon that rotates when open: Is it really free? What access do you need? Can I use several accounts? Can my team or clients see it? Does it show AI-answer results? Where does the data come from? Answers are two or three plain sentences each, restating free-forever, read-only access, multiple accounts, roles, AI reporting, and official data sources. Then "Latest from the blog" with an All posts link and three article cards, each with a date, a read-time, a bold title, and a two-sentence summary about click-through rates, rank tracking, and ranking updates. The closing section is a midnight panel with the heading "Your search results, finally in one place", one sentence, and a white or blue Get started pill. The footer is compact: wordmark, a copyright line, and quiet links — Features, Updates, Blog, Privacy, Terms.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Hero pill, source badges | Fade in rising 4px, staggered delays 0 / 300 / 450 / 600ms | 500ms | ease |
| Load / scroll into view | Panel rows and list items | Fade in rising 4px | 400ms | ease |
| Loop | Sheen bar inside progress tracks | Background-position sweep 200% to -200%, staggered negative delays | 3200ms infinite | linear |
| Loop | Heartbeat line in logo panel | Stroke dash draws the pulse trace | 5000ms infinite | linear |
| Loop | Live dot halo | Scale to 2 while fading out | 1000ms infinite | cubic-bezier(0, 0, 0.2, 1) |
| Loop | Highlighted chart bar | Opacity pulse to half | 2000ms infinite | cubic-bezier(0.4, 0, 0.6, 1) |
| Loop | Sparkle glyph | Scale 1 to 0.8, rotate 20deg, opacity dip | 2400ms infinite | ease-in-out |
| Scroll into view | Chart bars | Height grows to value, staggered delays | 700ms | ease-out |
| Scroll into view | Chart line markers | Transform sweep across the plot | 1200–1800ms | ease-out |
| Scroll into view | Metric cards | Transform and opacity settle, delay up to 360ms | 700ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / toggle | Engine segmented control, tabs | Background-colour swap | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Source badges | Grayscale filter and opacity lift | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Portfolio rows | Background and position settle | 500ms | ease |
| Load | Chart group labels | Opacity fade | 600ms | ease |
| Scroll into view | Progress bar fill | Width grows to value | 700–1100ms | ease |
| Any | FAQ accordion open/close | Height change | not recorded | not recorded |
| Any | Mobile menu open/close | Panel appearance | not recorded | not recorded |

Stylesheet-only loops that were measured in CSS but not observed running on the homepage — a 9000ms vertical scroll loop, a 6000ms clip-path sweep, and a 1200ms travelling dot — are not built; those elements rest in their final state.

## Responsive

Breakpoints measured at 640px, 768px, 1024px, and 1280px. On desktop the hero panel spans most of the content width, feature rows alternate in two columns, the feature grid is three columns, and article cards sit three across. Below 1024px feature rows stack with copy above panel, and the grid drops to two columns. Below 768px the top bar keeps the wordmark, Sign in, and Get started, dropping the centre links and Watch video pill; the hero headline steps down, actions stack full-width, portfolio tabs scroll horizontally, the feature grid and articles become one column, and panel tables keep their figures by shrinking label text rather than wrapping numbers. The dashboard mock remains fully legible at phone width with the same tabs, metrics, and chart, only narrower.

## What does not exist

No paid pricing tier, billing toggle, or checkout. No login form, signup form, password field, or account area. No real data connection, API key field, or settings screen. No testimonials, customer logos, star ratings, or press mentions. No video player or embedded media. No blog article pages — cards are inert. No search box over the marketing page itself, no chat widget, no newsletter form, and no dark-mode toggle in the build, even though a dark palette exists in the measured styles.

## Build

Build one static page with semantic sections in the order above. Construct every product panel from markup: bars as divs with percentage heights, sparklines and the heartbeat trace as inline SVG, tables as real tables or grid rows. Wire only the interactions named here: segmented control and portfolio tabs swapping active state and replaying bar growth, chart hover tooltip, FAQ accordion, and hover states. Use the seven hex values as the only hex colours in the stylesheet; express borders and shadows with black or navy at partial opacity. Set display, body, and mono type by character description using system font stacks. Keep all copy exactly as specified, with invented figures and .example domains throughout.

## Verify

Check that the page contains exactly the seven listed hex values and no others; that no real brand, company, search engine, or non-.example domain appears; that the hero panel, six feature rows, six grid cards, three steps, pricing panel, six FAQ rows, three article cards, closing panel, and footer all render in order; that chart bars grow on scroll, the sheen, heartbeat, live-dot, pulse, and sparkle loops run at the table durations, and tab toggles swap state in 150ms; that at phone width nothing overflows horizontally and panel figures stay on one line; and that with reduced motion enabled every loop rests and all content is immediately readable.
