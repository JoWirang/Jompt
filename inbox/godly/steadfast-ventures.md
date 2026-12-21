---
title: Steadfast Ventures
sourceUrl: https://defiant.vc/
siteType: Finance
author: tole
tags: venture-capital, editorial, carousel, condensed-type, monochrome
---

# Steadfast Ventures

## Role

You are a front-end developer building Steadfast Ventures, a fictional venture-capital firm presented as one self-contained page. The firm presents itself as engineered rather than merely financed: a plain white opening, a top bar with a wordmark, two city labels, and menu entries, an oversized hero statement above a large photographic panel, a statement about backing founders who build what comes next, a three-slide product carousel, a second statement about building the fund around data, software, and thematic work, a perspectives list of six dated articles, a condensed principles summary with numbered approach and values entries, and a footer with link columns, two office blocks, legal links, and a copyright line. Build only what this specification describes: no portfolio grid, no team directory, no pricing, no testimonial wall, no newsletter block, and no contact form.

## Goal

One self-contained page that feels like a technology company that happens to invest: white ground, black type, light and mid greys for panels, dividers, and secondary text, and photographic colour confined to labelled placeholder panels. Very large bold condensed sans-serif display type carries the hero and the section statements; small uppercase sans-serif labels and clean sans-serif body text do the rest. The page is calm, wide, and mostly still. Motion is exact where it was measured in the served styles, and plainly absent where it was not recorded: photographic panels fade as they settle, the product slide track shifts sideways, and navigation text changes on hover. Nothing autoplays with sound, nothing loads from outside, and every image area is a tonal placeholder panel with a text label.

## Rules

- Use only the fictional firm name, product names, article titles, city labels, office details, and copy written in this prompt. No real firm, product, publication, person, or place name appears anywhere in the build; the only real address anywhere is the source reference in the file header, which is not rendered on the page.
- Keep the palette to the named colours in the palette section. Do not introduce hex values, rgb triplets, or hsl values anywhere, including shadows, gradients, borders, and placeholder fills. The reference palette was measured in its stylesheets, but its literal values are not carried into this prompt, so named-colour stand-ins are used throughout and must not be presented as measured values.
- Typography is described by character only, never by a real typeface name. Do not name or load any commercial or web font; use a generic sans-serif stack shaped to feel condensed at display sizes.
- Motion must follow the measured values in the motion table. Rendered capture takes priority, then measured stylesheet values, then script literals, then live observation. Where a duration is marked not recorded, the element rests in its final readable state or changes plainly; never invent a timing for the opening screen, for article links, or for any control whose timing was not measured.
- All links point to in-page anchors or to addresses ending in .example. Office contact addresses end in .example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: founders at work in a bright studio".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind, even though one exists on the reference page, and build no loading screen with a percentage counter; the page opens settled and readable.
- Respect reduced-motion preferences: with reduced motion requested, panels appear settled at once, the carousel changes slide without travel, and hover states apply instantly.

# Replica Specification

## §1 Palette and type

Named colours only, with no hex values anywhere in the build:

- White: the page ground, the top bar, article rows, and the footer ground.
- Black: primary text, the hero statement, section statements, active controls, and hairline emphasis. Read it as near-black in spirit; the named colour is the stand-in.
- White smoke: very light grey panels behind product slides and the principles summary.
- Gainsboro: light grey dividers between article rows, footer rules, and panel edges.
- Silver: mid grey for the scroll cue, slide counter, dates, and secondary labels.
- Dim grey: secondary body text, summaries, and footer link text.
- Dark slate grey: the deepest tone inside photographic placeholder panels, so imagery reads as tonal depth rather than decoration.
- Slate grey and light slate grey: intermediate tones inside the photographic placeholder gradients, suggesting architecture, glass, and sky without depicting any real place or person.

Photographic colour belongs only inside the labelled placeholder panels. Interface chrome stays monochrome: no accent colour is introduced for links, buttons, or highlights, because none was part of the observed character. Hover states darken or lighten within the same grey scale.

Typography by character only. Display lettering is a very large, bold, condensed sans-serif, tight in line height and close in letter spacing, used for the hero statement, the two statement blocks, product slide titles, and principles headings. Labels are small uppercase sans-serif with wide letter spacing: city labels in the top bar, section kickers, dates, the slide counter, and footer column headings. Body text is a clean grotesque sans-serif at regular weight, comfortable in size and line height, for summaries, slide descriptions, and principles entries. Navigation text is medium-weight sans-serif at a modest size. Nothing is set in a serif, a script, or a monospace face. Corners are essentially square: panels, slides, and buttons keep sharp or barely softened edges, in keeping with an engineered, editorial character.

## Page structure

In order: a top bar; the hero statement with a scroll cue and a large photographic panel; a first statement block; the products carousel with three slides; a second statement block; the perspectives article list with six rows; a condensed principles summary; and the footer. The page is a single scrolling column with generous white space between blocks. Statement blocks sit in a wide column rather than stretching edge to edge, while the photographic panel and article rows run close to full width. There is no sidebar, no sticky purchase bar, and no floating action button.

## Top bar

A white bar across the top: the wordmark "Steadfast Ventures" at the left in bold condensed lettering, two small uppercase city labels near the centre — "Northport" and "Eastvale", both fictional — and menu entries at the right: "Principles", "Perspectives", "Portfolio", and "People". The menu entries are plain navigation labels pointing at in-page anchors; only the sections on this page exist, so entries without a matching section open nothing and must not invent destination pages. Navigation text changes on hover at the measured timing in the motion table; the change is a quiet shift in tone or weight within the grey scale, with no underline sweep, pill background, or colour accent invented for it. The bar carries a hairline gainsboro rule beneath it once the page has scrolled, or rests without one at the top; either way it never covers the hero statement.

## Hero

The hero statement runs at display size across most of the width, in bold condensed black lettering over several lines: "A venture firm, engineered like a product company." Beneath it, one short supporting line in dim grey explains the premise in plain words: capital, data, and software tools built in-house for the founders the firm backs. A small scroll cue — an uppercase "Scroll" label with a thin downward mark in silver — sits below the statement. Under the cue, a large full-width photographic panel labelled "Placeholder: a bright studio interior with founders working at long tables" fills the width in tonal slate greys. The panel fades in as it settles at the measured image-panel timing; it does not zoom, pan, or parallax, because no such movement was recorded. No headline animation, letter stagger, or masked line reveal is built: the statement is present and readable from the first moment.

## First statement block

A wide column of white space holding one large condensed statement: "We look for founders building the thing that comes after the obvious thing." A short paragraph in dim grey follows, saying the firm spends its time on technical founders at the earliest stage, before categories have names, and that conviction there comes from research rather than pattern matching. A small uppercase kicker above the statement reads "Why we exist". No button, statistic, or logo row accompanies the statement; the white space is part of the design.

## Products carousel

A section kicker "Our Products" heads a carousel showing one large slide at a time on a white-smoke panel, with previous and next controls and a small counter in silver, for example "1 / 3". The three fictional products, in order:

1. "Compass" — a capital-readiness product that helps founders model runway, hiring plans, and the next raise before they need it. Launch action: "Launch Compass", pointing to an address ending in .example.
2. "Ledgerline" — a metrics database product that collects operating numbers from portfolio companies into one comparable view. Launch action: "Launch Ledgerline", pointing to an address ending in .example.
3. "Openwatch" — an open-source tracking product that follows public code activity to spot technical momentum early. Launch action: "Launch Openwatch", pointing to an address ending in .example.

Each slide pairs its product name in large condensed lettering, a two-or-three-sentence description in dim grey, the launch action as a plain text link with a small arrow mark, and a photographic placeholder panel labelled for that product, for example "Placeholder: a runway model dashboard in soft greys". The slide track shifts sideways at the measured carousel timing when the previous or next control is used; the counter updates with the slide. The carousel does not auto-advance, does not loop with a visible jump, and shows no thumbnail strip or dot row beyond the counter and the two controls. Controls are real buttons, keyboard reachable, with visible focus outlines, and they disable or wrap plainly at the ends without invented timing.

## Second statement block

Another wide statement in condensed display type: "The fund itself is built on data, software, and themes we research for years." A supporting paragraph explains that thematic work comes first, that internal tools track companies and markets continuously, and that investment decisions are argued from evidence the whole team can inspect. The block mirrors the first statement's spacing and restraint: kicker, statement, paragraph, white space, nothing else.

## Perspectives

A section kicker "Perspectives" heads six article rows stacked full width, each separated by a gainsboro hairline. Every row carries a date in small uppercase silver, a title in bold condensed lettering, a one-or-two-sentence summary in dim grey, and a "Read more" action pointing at an in-page anchor. The six fictional articles, in order:

1. 12 November 2026 — "The database is the moat nobody prices" — why operating data compounds faster than brand in technical markets.
2. 28 October 2026 — "Hiring the first ten engineers" — what early technical teams get wrong about sequence and seniority.
3. 9 October 2026 — "Themes are hypotheses, not theses" — how a research theme earns the right to become an investment.
4. 18 September 2026 — "Open source as a leading indicator" — reading public code activity without mistaking noise for momentum.
5. 2 September 2026 — "Runway is a design problem" — modelling cash as a product decision rather than an accounting outcome.
6. 14 August 2026 — "What we ask before a term sheet" — the short list of questions that decides most early investments.

Rows do not lift, shadow, or tint on hover beyond a quiet darkening of the title within the grey scale at the navigation hover timing if that timing is applied at all; no image thumbnails, author avatars, reading-time badges, or category chips are added, because none belong to the observed character. The list ends after the sixth row with no load-more control and no pagination.

## Principles summary

A condensed principles summary closes the main column, on a white-smoke panel or plain white with hairlines. A kicker "Principles" heads two groups. "Our Approach" carries three numbered entries: 01 thematic focus — research a theme for years before investing inside it; 02 data-led decisions — argue from evidence the whole team can inspect; 03 a product-centred way of working — build tools for founders the way a product team would. "Our values" carries four numbered entries: 01 team standards — small teams, high bar, no passengers; 02 long-term thinking — decisions judged over a decade, not a quarter; 03 truth seeking — update in public when the evidence moves; 04 an entrepreneurial stance — act like owners, including about the firm itself. Numbers sit in silver condensed lettering, entry titles in bold, and explanations in dim grey. This is a summary folded into the single page; no separate principles page is built and no entry expands into an accordion.

## Footer

The footer spreads across the width above a copyright line. Link columns: a site-map column repeating the menu labels, and a products column listing Compass, Ledgerline, and Openwatch, each pointing at an in-page anchor or an address ending in .example. Two office blocks give fictional addresses: "Northport — 14 Foundry Row, Northport" with hello@steadfast-ventures.example, and "Eastvale — 3 Meridian Yard, Eastvale" with eastvale@steadfast-ventures.example. Legal links read "Privacy" and "Terms" and point at in-page anchors. The closing line reads "© 2026 Steadfast Ventures". No social icon row, newsletter field, or award badge is added. Footer text rests in dim grey and darkens on hover within the grey scale.

## §8A Motion Table

Rendered capture completed at desktop and mobile sizes and confirms the table below: photographic panels fade over 200 ms ease-out as they settle, navigation and hover-text change over 600 ms with cubic-bezier(0.165, 0.84, 0.44, 1), carousel slides cross-fade over 300 ms with the same curve at mobile size, and a decorative wave layer shifts over 600 ms with cubic-bezier(0.76, 0, 0.24, 1). The carousel track shift itself was not separately rendered, so its row keeps the measured stylesheet value. Consent controls are never built, and no consent element appears in this specification. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Opening screen | A brief white opening screen with a small centred mark was observed clearing into the page; its timing is script-side and unmeasured, so this build opens settled with no opening screen at all | not recorded | not recorded |
| Load / scroll | Photographic image panels | Panel fades as its picture settles; rendered at both sizes on the image preload layer | 200 ms | ease-out |
| Click / scroll | Product carousel track and slides | Slide track shifts sideways between the three product slides (measured stylesheet value; track shift not separately rendered); slides cross-fade at mobile size in rendered capture | 600 ms track / 300 ms slide fade | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Hover | Navigation and menu text links | Navigation text changes on hover within the grey scale; rendered at both sizes on the hover-text treatment | 600 ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Hover | Article row titles and footer links | No separately measured timing is claimed for these; darken plainly or reuse the navigation hover timing above, and invent nothing else | not recorded | not recorded |
| Click | Article read-more and product launch actions | Plain links to in-page anchors or .example addresses; no page-transition timing recorded | not recorded | not recorded |
| Scroll | Statement blocks and principles entries | No entrance, stagger, or scroll-reveal timing was recorded; entries rest readable in place | not recorded | not recorded |

## Responsive

Rendered capture completed at desktop (1440 × 900) and mobile (390 × 844) sizes; the narrow layout below follows that capture plus the served styles, which switch layout mainly at tablet and wide widths with smaller adjustments at narrower and very wide widths. Build conservatively from that evidence: at desktop width the top bar spreads wordmark, city labels, and menu across the width, the hero statement runs across most of the width above the full-width panel, statement blocks sit in a wide column, the carousel shows one large slide, article rows run full width, and the footer spreads its columns and office blocks across the width. On narrow screens stack everything in one column: wordmark and menu wrap or collapse into a plain stacked bar without inventing a timed menu animation, city labels may drop below the wordmark, the hero and statement type steps down while staying condensed and bold, the carousel keeps one slide with its controls and counter reachable by touch and keyboard, article rows keep date, title, summary, and read-more in that order, principles entries keep number above title, and footer columns and office blocks stack above the copyright line. Nothing may scroll horizontally at 390 pixels wide, tap targets stay comfortable, and every control stays keyboard reachable with a visible focus outline at every width.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No loading screen, percentage counter, or intro gate; the page opens settled and readable.
- No portfolio grid, team directory, separate principles page, article pages, or destination pages behind the menu labels.
- No real firm, product, person, publication, city, address, or typeface name; fictional names and .example addresses only.
- No hex value, rgb triplet, or hsl value anywhere; named colours only.
- No auto-advancing carousel, thumbnail strip, dot row, parallax, zooming imagery, headline letter stagger, or masked line reveal.
- No contact form, newsletter field, search box, statistics band, logo wall, or testimonial section.
- No audio, video, canvas artwork, external font, or external media of any kind; photographic areas are labelled tonal placeholder panels.

## Build

One self-contained page with semantic landmarks: a header for the top bar, a main region holding hero, statements, carousel, perspectives, and principles in order, and a footer. Custom properties hold the named colours; transform and opacity carry the movement; the measured durations from the motion table are applied exactly and nothing else is timed. The carousel is a track of three slides shifted by transform, with previous and next buttons and a counter kept in step. Every placeholder panel carries its label as visible text and as a text alternative. Every control is keyboard reachable with a visible focus outline. The page remains fully readable with scripting disabled: hero, statements, all three slides stacked or first-slide-visible with the others reachable, all six article rows, principles, and footer are present in their final state, because nothing essential waits on an animation to appear.

## Verify

Check the finished page against this prompt: a white top bar with the Steadfast Ventures wordmark, Northport and Eastvale labels, and four menu entries darkening on hover at the measured timing; a condensed hero statement with scroll cue and a large labelled photographic panel fading in at the measured image timing; two wide statement blocks with kickers and supporting paragraphs; a three-slide carousel — Compass, Ledgerline, Openwatch — shifting at the measured track timing with previous, next, and counter, and no auto-advance; six dated perspective rows with hairlines and read-more actions; a principles summary with three approach and four values entries numbered in silver; a footer with site-map and product columns, two fictional office blocks with .example addresses, legal links, and the copyright line; no hex value anywhere, no real name anywhere, no consent banner, no loading screen, and reduced-motion mode showing everything settled with instant slide and hover changes.
