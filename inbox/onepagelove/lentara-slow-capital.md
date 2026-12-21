---
title: Lentara Capital
sourceUrl: https://festina.vc
siteType: Finance
author: tole
tags: venture-capital, portfolio, minimal, dark, one-page
---

# Lentara Capital

## Role

You are a front-end developer building Lentara Capital, a fictional early-stage investment fund homepage on a pure black ground. Build exactly one quiet, centred page: a small emblem above one large centred statement naming the fund, its two fictional founders, and the fictional design-platform company they previously built; a loose grayscale wall of thirty-two fictional portfolio-company marks below the statement; one wide monochrome photographic band spanning the full width; and a compact footer row with a social link at one end and a short three-word motto at the other. Add nothing beyond this specification: no navigation menu, no hero call to action, no fund thesis section, no team grid, no news, no contact form, no newsletter, and no second page.

## Goal

One self-contained page that feels like a private calling card rather than a marketing site: black everywhere, white only where a name or link matters, mid-grey for the connective words of the statement, and grayscale for every mark and photograph. The whole argument of the page is carried by a single sentence and a wall of company marks. Motion is restrained and exact where measured: portfolio marks scale up to about 1.1 times their resting size over 450 ms with a soft spring-like overshoot when hovered, and the statement and footer text links carry a 200 ms colour transition. Everything else rests in its final state. Load nothing external, play no audio, and use labelled placeholder panels for the emblem, the founder portraits, every portfolio mark, and the photographic band.

## Rules

- Use only the fictional fund name, founder names, platform name, portfolio-company names, and copy written in this prompt. No real fund, company, platform, social network, or person is named anywhere.
- All links point to in-page anchors or to addresses ending in .example. The social link points at a .example address and its handle is fictional.
- Every image is a labelled placeholder panel, for example "Placeholder: fund emblem", "Placeholder: founder portrait", "Placeholder: portfolio company mark", or "Placeholder: monochrome header photograph". Draw no real logo and embed no external media.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: portfolio marks do not scale, and link colour changes apply instantly.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Nothing is submittable: there is no form element, no input, and no button on the page. Every interactive element is a plain link.

# Replica Specification

## §1 Palette and type

Measured palette, at most seven values, used for the interface only:

- `#000` — the page ground, edge to edge, with no panel, card, or section ever lifting off it.
- `#000000` — the same black restated in long form in the served styles; treat it as identical to the ground above, not as a second colour.
- `#ffffff` — the founder names, the platform name, and the footer text and social link: the only fully white elements on the page.
- `#0099ff` — a bright blue that appears only in generic text-selection and focus styling, never as a visible brand colour; reserve it for the selection highlight and the keyboard focus outline so keyboard users still get a clear indicator on black.

The connective words of the statement read as mid-grey against the black. That grey is not a separate measured hex value; render it as white at reduced opacity, roughly half strength, so the white names stand clearly forward of the grey sentence around them. Portfolio marks and the photographic band are grayscale throughout: marks rest as pale grey shapes on black, and the photograph is black-and-white with a soft gradient and fine grain. Introduce no further hex values for the chrome of the page; placeholder panels may use neutral greys derived from white at low opacity.

Typography by character only, never by name. Everything is a plain, modern, neutral sans-serif with no serif, display, or monospace accent anywhere. The statement is the typographic event of the page: large, light in weight, tightly letter-spaced with slightly negative tracking, centred, and set at about 24 px in the served variants, wrapping across a narrow measure so it reads as a short paragraph rather than a headline. Because the weight is light and the size is modest for a hero statement, the page feels hushed rather than declarative. Footer text is small, about 18 to 19 px, in the same sans-serif at regular weight. Portfolio marks are wordmarks and simple glyphs at small sizes, varied in width as real logos would be, never set in a uniform text style. There are no heading elements in spirit: the statement is a paragraph, the marks are links, and the footer is a row of small text. Corners are effectively square; nothing on the page is a card, pill, or rounded panel.

## Emblem

At the top centre of the page, well below the top edge with generous black space above it, sits a small centred emblem: a labelled placeholder panel reading "Placeholder: fund emblem", modest in size, roughly the width of a short wordmark, in pale grey on black. On the reference page this emblem is a muted looping clip served in responsive variants; its playback duration was not recorded, so in this build it is a static panel with no video element and no invented loop timing. It is not a link, carries no caption, and nothing else shares its row: no navigation, no menu button, no language switcher, and no sign-in. The black space around it is part of the design, so resist adding a top bar of any kind.

## Statement

Below the emblem, centred in a narrow column, one paragraph does all the explaining. Its shape, in fictional words, is: "Lentara Capital is the investment fund of Mara Voss and Elias Ren, the founders of Draftboard, backing the next generation of design-led software companies across the continent." Set the connective words in the mid-grey described above and pick out exactly four things in full white as links: the fund name, each founder name, and the platform name. In the desktop arrangement, small circular founder-portrait placeholders sit inline beside each founder name, labelled "Placeholder: founder portrait", roughly the height of the text line, grayscale like everything else; on narrow screens the portraits may drop out so the sentence stays clean. The paragraph is centre-aligned, wraps naturally, and is the only body copy on the page. There is no subheading above it, no supporting paragraph below it, and no button after it. Each white link points at a .example address. On hover, the links carry the measured 200 ms colour transition described in the motion table; because the resting, hover, and current colours are all white, apply that exact timing without inventing a visible colour change, underline animation, or background fill.

## Portfolio wall

Below the statement, after a generous gap of black, the portfolio wall: thirty-two fictional company marks as linked grayscale placeholders in a loose grid with wide gaps, centred as a block, each mark a small wordmark or simple glyph shape in pale grey on black, labelled for assistive technology with its fictional company name. Use these thirty-two fictional names, varied in length so the wall feels like real logos rather than a table: "Alderline", "Brisket Labs", "Copperfield", "Dunmore", "Estrella Health", "Fernway", "Glasshouse", "Harbourly", "Inkwell", "Juniper AI", "Kestrel", "Loomstate", "Marble Works", "Northbeam", "Ochre", "Petalpay", "Quarry", "Rill", "Solstice", "Tandem Health", "Umbra", "Veldt", "Willowbank", "Xylem", "Yarrow", "Zephyr Labs", "Arcadia Systems", "Bluepine", "Cobalt Cabin", "Driftline", "Ember & Co", and "Fableframe". Each mark links to a .example address. Marks rest at full opacity in grayscale; they do not start dimmed and they do not colourise. On hover or keyboard focus, a mark scales smoothly to about 1.1 times its resting size over 450 ms with a spring-like easing that overshoots slightly past its target around the midpoint and settles back, exactly as measured in rendered capture. The scale is transform-only: neighbouring marks do not move, gaps do not change, and no shadow, outline, or background appears. Moving the pointer away returns the mark to its resting size with the same character. No mark carries a caption, sector label, stage badge, or description, and there is no heading above the wall announcing it as a portfolio.

## Photographic band

Below the portfolio wall, one wide black-and-white photographic band spans the full width of the viewport, edge to edge, with no margin, caption, or overlay text. Render it as a labelled placeholder panel reading "Placeholder: monochrome header photograph", filled with a neutral grayscale gradient and a fine grain texture so it reads as a treated photograph rather than an empty box. The band is tall enough to feel like a deliberate pause in the page, roughly a third to a half of the viewport height on desktop, and it is purely atmospheric: it is not a link, contains no headline, and carries no call to action. Nothing is layered on top of it.

## Footer

At the very bottom, a single compact row spread to opposite ends of the page width with modest padding. At one end, a small white social link in the spirit of "Follow us @lentara", pointing at a .example address, set at about 18 to 19 px. At the other end, a short three-word motto in the spirit of "Slowly, then surely." in the same small white text, not a link. That is the entire footer: no copyright line, no address, no legal links, no column structure, and no back-to-top control. The social link carries the same measured 200 ms colour transition as the statement links, again with white at rest and on hover, so no visible colour change is invented.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. The desktop rendered capture at 1440 by 900 recorded 141 animation events on a page 2717 px tall, and the mobile capture at 390 by 844 recorded 169 events on a page 2582 px tall, with no errors in either capture and no consent control clicked. The headline finding is the portfolio-mark hover: in both captures, hovered mark anchors scale from their resting size to a matrix of 1.1, driven by a 450 ms animation with a sampled spring-like easing that rises past its target to about 1.046 of the journey near the midpoint before settling to exactly 1, accompanied by a zero-duration companion animation. Sampled element transforms confirm the marks genuinely reach 1.1 and rest at full opacity throughout. The statement and footer link colour transition at 200 ms is a measured stylesheet value. No scroll-triggered entrance, keyframed section reveal, or parallax was recorded; the emblem clip loops on the reference page but its duration was not recorded. Anything marked not recorded must stay in its final state or change plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / focus | Portfolio company marks | Scale from resting size to about 1.1 times, transform only, opacity unchanged, neighbours unmoved | 450 ms | Spring-like sampled easing overshooting to about 1.046 near the midpoint, then settling |
| Hover | Statement links and footer social link | Colour transition declared; resting, hover, and current colours are all white, so no visible change is invented | 200 ms | cubic-bezier(0.44, 0, 0.56, 1) |
| Continuous | Emblem | Muted looping clip on the reference page; duration not recorded, so a static placeholder panel is built | not recorded | not recorded |
| Scroll | Statement, portfolio wall, photographic band | No entrance or reveal recorded; every section rests in its final state | not recorded | not recorded |
| Load | Whole page | No page-load reveal recorded; content is present immediately | not recorded | not recorded |

## Responsive

Rendered capture measured both a desktop viewport of 1440 by 900, where the page stood 2717 px tall, and a mobile viewport of 390 by 844, where it stood 2582 px tall, and the portfolio-mark scale behaved identically in both. The served styles step at about 1200 px, between about 810 and 1199 px, between about 390 and 809 px, and below about 390 px, with the intro served in desktop, mobile, and tiny variants. The statement stays centred at about 24 px across its variants, wrapping into more lines as the column narrows, and the inline founder portraits may drop out on narrow screens. The portfolio wall keeps its loose grayscale character at every width, reflowing into fewer columns with the same generous gaps, and each mark remains a comfortable touch and keyboard target. The photographic band always spans the full width. The footer row keeps the social link and motto at opposite ends on wide screens and may stack them with the link first on the narrowest screens. Nothing may scroll horizontally at 390 px wide, the emblem never collides with the statement, and every link stays keyboard reachable with the blue focus outline visible against the black.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, award badge, or chat widget anywhere.
- No navigation menu, top bar, search, sign-in, or language switcher.
- No heading hierarchy, thesis section, team grid, news list, testimonials, frequently-asked-questions block, blog, or second page of any kind.
- No real fund, founder, platform, portfolio company, or social network name or logo; fictional names and labelled placeholders only.
- No form, input, button, email capture, or anything submittable.
- No colour photography, colourised marks, brand-colour accents, cards, pills, or rounded panels.
- No scroll-triggered entrances, parallax, page-load reveal, audio, video element, canvas artwork, or external media of any kind.

## Build

One self-contained page with semantic landmarks: a main region holding the emblem placeholder, the centred statement paragraph with its four white links and inline portrait placeholders, the portfolio wall as a list of thirty-two linked mark placeholders, and the full-width photographic placeholder band, followed by a footer with the social link and motto. Custom properties for the measured palette values, white at reduced opacity for the statement's grey connective words, and transform for the mark scale. Apply the measured timings exactly: portfolio marks transition transform over 450 ms with a spring-like easing that overshoots slightly and settles at 1.1, and statement and footer links transition colour over 200 ms with cubic-bezier(0.44, 0, 0.56, 1) and no invented visible change. Every placeholder carries a text alternative naming what belongs there, the photographic band is marked decorative or labelled as a placeholder, and the page remains fully readable with scripting disabled because every section is present in its final state and the only motion is hover-driven.

## Verify

Check the finished page against this prompt: a black page with a small centred emblem placeholder and no top bar; one centred light-weight statement at about 24 px with grey connective words and exactly four white links naming the fictional fund, two fictional founders, and their fictional platform, with small grayscale portrait placeholders inline on desktop; a loose wall of thirty-two fictional grayscale portfolio marks with generous gaps, each scaling to about 1.1 over 450 ms with a spring-like overshoot on hover and focus while neighbours stay put; one full-width monochrome photographic placeholder band with gradient and grain and no overlay; a footer row with a small fictional social link at one end and a three-word motto at the other; statement and footer links carrying a 200 ms colour transition with no invented visible change; the layout reflowing cleanly at 390 px with nothing scrolling horizontally and a visible blue focus outline; no real brand or person named anywhere, no addresses other than .example, no consent banner, no form, no video element, and reduced-motion mode resting the marks unscaled with instant link changes.
