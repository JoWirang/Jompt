---
title: Sourcebound Wire
sourceUrl: https://aifordevs.org/
siteType: Tech & SaaS
author: tole
tags: editorial, news, data, diagrams, monospace
---

# Sourcebound Wire

## Role

You are a senior front-end engineer and editorial designer rebuilding a single-page publication homepage for software engineers who build with large language models. The fictional publication is called Sourcebound Wire. It is a newsroom, a mechanism explainer, and an open-data reference desk in one long scrolling page — not a marketing landing page, not a SaaS product pitch, and not a blog template with stock photography.

## Goal

Recreate the homepage as a precise, white, grid-ruled editorial surface: a sticky header with a blinking-caret wordmark, a two-line display headline, a rotating latest-brief ticker, a word-by-word coverage manifesto, a dated news list where every item names its primary source, an interactive five-layer topic explorer with isometric diagrams, a numbered article index, a dataset index with big mono counts, a feed-subscription band with a drifting marquee, and a dense multi-column footer. The page should feel like a well-kept lab notebook crossed with a wire service: hairline rules everywhere, tiny uppercase mono labels, saturated accent hues used as flat fills, and constant quiet motion in the diagrams.

## Rules

- Build one homepage only. Every link is a placeholder pointing at an in-page anchor or a `.example` address; do not wire up real articles, real feeds, or a real backend.
- All copy is fictional and written for Sourcebound Wire. Invent plausible model names, lab names, dates, counts, and headlines; never reproduce a real company's announcement.
- No photography and no stock imagery. Every visual is either inline SVG line-and-fill diagram work (isometric blocks, keys, tokens, belts, cache cells) or a clearly labelled placeholder box.
- No cookie banner, no consent dialog, no newsletter modal, no pop-up of any kind.
- Motion is evidence-based: use only the durations and easings listed in the motion table. Where a timing is marked "not recorded", choose a restrained value yourself and do not present it as measured.
- Honour `prefers-reduced-motion`: looping diagram animations stop, staggered entrances collapse to their end state, and the marquee halts.
- Keep the layout on a visible column grid with hairline dividers; do not float cards with drop shadows over a grey backdrop. Surfaces are white or flat tinted fills separated by rules.
- Type is set in a neutral grotesque sans for display and body, and a matching monospace for labels, counts, dates, and code fragments. Describe the pairing by character only; do not name proprietary typefaces.

# Replica Specification

## §1 Palette and type

The page is white-first with near-black ink and a family of five saturated accent hues, each with a pale tint for fills and a deep shade for text on tint. Only seven measured colours are pinned here; the remaining hues are described in words and should be matched by eye to the same saturation family.

- Ink: `#0a0e0c` — body text, rules at full strength, the footer wordmark, code-panel ground.
- Paper white: `#fff` — page ground, header ground, card ground.
- Pale grey-green: `#eff3f0` — quiet panel fills, ticker ground, hover washes, dataset row tint.
- Dim sage grey: `#5f6c64` — secondary text, dates, source domains, inactive labels.
- Signal lime: `#c6f135` — the primary accent: active nav underline block, ticker timer bar, highlighted sheet link, "latest" markers, one topic layer.
- Cobalt blue: `#2f6fff` — second topic layer, link hover fills, dataset accents.
- Violet: `#a45bff` — third topic layer, diagram fills, article-type chips.

The remaining two accent hues, described only: a mint green of similar saturation to the cobalt, and a warm amber yellow. Each accent also exists as a near-white tint (for large flat fills behind diagrams), a light tint (for chips and key tops), a dark shade (for text on tint), and a near-black shade (for isometric side faces). Derive those four steps per hue with colour mixing rather than inventing unrelated colours; isometric faces are the hue mixed toward its near-black, tops are the hue mixed toward its light tint.

Type character: a clean, slightly technical grotesque sans with tight display tracking (about -0.03em on the largest headline, -0.01em on the wordmark), regular-to-medium weights only (roughly 350–500, never bold display), and a true monospace sibling used at 10–13px uppercase with wide tracking for eyebrow labels, dates, counts, and table-like metadata. Body copy is 16px at 1.4 line-height with slight positive tracking. Display sizes step through a clear scale: hero headline fluid between about 48px and 80px, section headlines fluid between about 40px and 56px, sub-headlines around 32–40px, card titles 20–24px, small text 14–15px, mono labels 10–13px. Numbers in counts and dates are always mono and tabular.

Layout constants: a 12-column grid on wide screens collapsing to 6 columns on small screens, gutter about 24px desktop and 10px mobile, maximum surface width about 1680px, section spacing rhythm of roughly 48px, 96px, and 144px. Corners are essentially square; the only rounding is a small 3px radius on chips and dots. Borders are 1px hairlines in the pale grey-green family, darkening to ink for emphasis rules.

## Header

A sticky top bar, white, separated from the page by a hairline. Left: the wordmark "Sourcebound Wire" in 17px medium sans with a small block caret after it that blinks in hard steps (see motion table), preceded by a tiny isometric cube mark drawn in SVG with lime top face and ink side faces. Centre-left on wide screens: six text nav links — Articles, News, Data, Platforms, Glossary, About — each with generous hit area; on hover a flat accent wash slides behind the label and the text colour snaps. Right: a mono "RSS" link and a solid ink pill-free rectangular button "Read the latest" with a small arrow glyph; the button fill transitions to signal lime with ink text on hover. Below the wide breakpoint the centre links and actions disappear and a single "Open menu" button appears at the right. Opening it drops a full-width white sheet under the header: six numbered rows (01 Articles through 06 About) in large type, each row separated by a hairline, the active row's label backed by a signal-lime highlight block offset slightly left, then a final actions row with the feed link and the "Read the latest" button. Sheet rows enter staggered, rising 8px while fading in. A "Skip to content" link is the first focusable element and appears on focus.

## Hero and latest-brief ticker

The hero sits directly under the header with no background colour. A mono eyebrow row carries a small lime square bullet and the words "Model releases · Coding agents · Inference · Open data". The headline is two stacked lines in the largest display size: "What shipped in models." then "How it works underneath." — the second line may carry one word backed by a signal-lime highlight. Under it, a two-column row: left, a paragraph of about 55 words explaining the publication — it covers model releases, coding agents, tool protocols, inference engines, and model APIs for the engineers who build on them; briefs link to primary sources, articles show the mechanism with diagrams and runnable code, datasets are open and dated. Right, two arrow links stacked or side by side: "Latest briefs" and "Read the articles", each with an arrow that nudges on hover.

Beneath the hero, spanning the content width, is the latest-brief ticker: a pale grey-green panel with a hairline border. Inside, a mono meta row reads "Latest brief", a category label such as "Models", and a date. The brief headline is set at about 24px, followed by a mono "Primary source" link with an external-arrow glyph. The ticker rotates through four fictional briefs automatically: the outgoing brief fades and shifts up 8px while the incoming one fades in rising from 8px below, its child lines staggering. A thin timer bar along the panel's bottom edge fills linearly over the dwell period, and a row of four small dot buttons lets the reader jump between briefs; the active dot is ink, the rest pale. Clicking a dot reverses the shift direction when moving backwards. Example fictional briefs: "Northbeam releases Halcyon-2 with overnight persistent reasoning", "Cache writes on the Meridian family will cost 1.25x base input from January", "Fable Labs adds asynchronous tools to its messages API", "A new transcription model undercuts its predecessor by a third". Each brief names a category (Models, APIs, Tooling) and a date in December 2026.

## Coverage manifesto

A quiet section headed by a mono eyebrow "How we cover models". The body is one large paragraph, about 32px on desktop, whose words reveal one by one as the section scrolls into view: each word starts dimmed to a pale grey and inks in sequence, left to right, like a typewriter filling a line, ending with a blinking block caret. The fictional text reads approximately: "Every news brief links to the announcement, paper, or changelog it came from. Every deep dive explains the mechanism underneath, shows the trade-off, and says who should use it. If a claim has no source we can link, it does not run." Words that carry the argument — "primary source" equivalents such as "announcement", "mechanism", "trade-off" — may ink into an accent hue instead of plain ink. The reveal is scroll-triggered once; under reduced motion the paragraph is simply fully inked.

## News, with sources

Section header row: eyebrow "News", headline "News, with sources", and a right-aligned meta cluster in mono — "Last brief Dec 11 · 109 briefs" — plus an "All news" arrow link. Below, six brief rows in a ruled list. Each row is a grid: date in mono (for example "Dec 11 2026"), category chip in its accent tint (Models, APIs, Tooling), the fictional lab name and its source domain in dim mono (for example "northbeam.example"), then the headline at 20–24px and a two-to-three-line summary in dim text. The first row is larger: its headline steps up a size and it carries a small isometric diagram panel on the right — a labelled placeholder box reading "Diagram: reasoning timeline" is acceptable, though a simple SVG of stacked blocks is better. Rows highlight with a pale wash on hover and the headline's underline colour transitions in. Every row ends with the mono "Primary source" link. Invent six briefs in the same register as the ticker examples, with concrete numbers (multipliers, percentages, dates, token prices) so the list reads like a real wire.

## Topic layers explorer

Eyebrow "Topics", headline "Ten beats. Each with its own hub.", and a short paragraph explaining that topic hubs collect the news, articles, glossary terms, and platforms for one part of the stack. The centrepiece is an interactive explorer of five stacked layers, presented as an isometric SVG diagram beside a list of five selectable labels: Agents, Context, API, Inference, Weights — each label a button with a mono index and a one-line description of the layer ("An agent decides what to ask the model and which tools to call."). Selecting a layer recolours the diagram to that layer's accent hue, raises the corresponding isometric slab, and swaps the detail panel with a rising fade. A progress-style leader line under the labels fills over the dwell period and auto-advances to the next layer; a mono counter reads "Layer 01 of 05". The diagram itself is alive: small isometric bits rise into place with a slight overshoot, a token hops along a dashed loop path in four phases, keycap-like blocks press down and release, and rows of cache cells light up in sequence. Under the explorer, a row of topic chips with mono counts — "Coding agents 10", "Agents and frameworks 10", "Tool protocols 08", "Evals and observability 03", and six more invented beats — each chip a hairline-bordered pill whose fill transitions to its accent tint on hover. One chip cluster is introduced by the line "Measure this layer" with the sub-line "Task completion, tool-call accuracy, and steps per task".

Inside the Agents detail panel, show a miniature agent-loop transcript in a dark ink code panel: mono lines "turn 01", "plan — find where sessions expire", "call — grep session_ttl src/", "read — 2 matches in auth/session.ts", with syntax colouring in lime, cobalt, and white, and a blinking caret at the end. Other layers get analogous tiny panels: a context-window bar, an API request/response pair, an inference throughput readout, a weights size table. Keep each panel short; they are texture, not documentation.

## Articles index

Eyebrow "Articles", headline "Read the mechanism, then build with it.", paragraph: "How model systems work underneath, and step-by-step builds with code you can copy, run, and change." Two count links sit at the right: "30 deep dives" and "19 guides", each with an arrow. The index is six numbered rows (01–06) separated by hairlines. The first row is featured: a wide diagram panel showing a key-value cache as a grid of cells that fill in sequence — cached cells solid, the newest cell outlined and labelled "New token", with mono captions "Cached" and "New token" — beside the title "Key-value cache explained: what it stores and what it costs", a two-line summary, and meta "Deep dive · Nov 06 2026 · 11 min read · Inference and serving". The remaining five rows are compact: number, title at 20px, a type chip (Guide or Deep dive) in accent tint, reading time, and topic in dim mono, with an arrow at the right edge that slides on hover. Invent titles in the same register: governance compliance checklists, a security policy template for teams using language models, enforcement principles in code, a compliance framework walkthrough, an on-premise deployment checklist for regulated teams. Hovering a row washes it pale and moves its arrow; the whole row is one link.

## Open datasets index

Eyebrow "Data", headline "Look it up once, link to it forever", meta "2,845 records · open licence" and an "All datasets" arrow link. Six dataset rows in a ruled grid, two columns on desktop. Each cell leads with a huge mono count and unit — "1,433 rates", "385 models", "965 models", "62 rates", "48 platforms", "54 terms" — then the dataset name at 20px ("Model API prices", "Model retirement calendar", "Open-weight models", "GPU rental prices", "Platform directory", "Glossary"), a one-line description with concrete numbers ("Input, cached, and output prices for 495 models from 80 sellers."), and a mono footer line "Dataset · CSV · JSON · Checked Nov 10 2026" or "Directory · By category" / "Glossary · A to Z". A small isometric glyph in the dataset's accent hue sits at the cell's corner and its faces transition colour on hover. Cells are separated by hairlines both ways, forming a table-like lattice rather than floating cards.

## Feed band

A full-bleed band in signal-lime tint (or pale grey-green with lime accents) containing a centred white panel, maximum width about 640px, with generous padding. Eyebrow "Follow along", headline "Get every brief in your feed reader.", copy: "The feed carries every news brief and article with its date and source. No account, no tracking pixel." Two actions: a solid ink button "Subscribe with the feed" and a hairline button "Editorial standards", both with arrows. Behind or above the panel, a marquee strip drifts slowly and continuously: repeated mono phrases separated by cube bullets — "Primary sources", "Mechanism first", "Open data", "No tracking pixel" — translating horizontally in a seamless loop. Under reduced motion the strip is static. Below the panel, one last ticker-style line repeats the newest brief headline with its date, as a quiet sign-off.

## Footer

A dense footer on white with a top hairline, organised as a 12-column grid. First block: the cube mark and wordmark, the line "Model releases, API changes, and tooling updates. Every brief links to its primary source. Written for engineers who build with language models." Then three link columns with mono headings: "Read" (Articles, News, Feed), "Topics" (Coding agents, Agents and frameworks, Tool protocols, Inference and serving, Retrieval), and "Reference" (Open datasets, Platform directory, Glossary, About and standards, Reuse terms, machine-readable index, Sitemap). A bottom meta row in mono: "Feed updated December 11, 2026", the fictional domain "sourcebound.example", and "© 2026 Sourcebound Wire — Coverage of model tooling for software engineers." Footer links underline-colour transition on hover; nothing in the footer animates on scroll.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. The capture recorded thousands of genuine animation and transition starts in both viewports with no loader or consent artifacts; the dominant families were background-colour and fill transitions from hover passes, the ticker rotation, and the looping isometric diagram animations. Durations below are the measured values; easings are the measured curves where the stylesheet names them.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Global duration scale | Four-step timing tokens used across the page | 200ms, 300ms, 400ms, 500ms | — | Measured stylesheet |
| Snap easing token | Colour and fill changes on chips, buttons, keys | per element | cubic-bezier(0.75, 0, 0.1, 0.99) | Measured stylesheet, confirmed in capture |
| Out easing token | Transforms, entrances, diagram motion | per element | cubic-bezier(0.22, 1, 0.36, 1) | Measured stylesheet, confirmed in capture |
| Wordmark caret | Hard blink, opacity 1 to 0.15 | 1100ms, infinite | steps(2, jump-none) | Rendered capture + stylesheet |
| Nav link / button hover | Background wash and text colour change | 300ms | snap curve | Rendered capture |
| Arrow link hover | Arrow nudges, underline colour fades | 300ms | ease-out | Rendered capture |
| Mobile sheet rows | Rise 8px and fade in, staggered per row | 400ms each | out curve | Rendered capture (mobile) + stylesheet |
| Ticker outgoing brief | Fade out, shift up 8px | 140ms | ease-in | Rendered capture + stylesheet |
| Ticker incoming brief | Fade in, rise from 8px below, children stagger | 400ms | out curve | Rendered capture + stylesheet |
| Ticker timer bar | ScaleX 0 to 1 across the dwell | 5600ms or 7000ms dwell | linear | Rendered capture |
| Topic layer detail swap | Rise 8px and fade | 400ms | out curve | Rendered capture + stylesheet |
| Layer leader line | Stroke fill across the dwell, then auto-advance | 5600ms | linear | Rendered capture |
| Isometric bit rise | Bits rise into the slab with slight overshoot | 450ms | cubic-bezier(0.34, 1.3, 0.64, 1) | Rendered capture + stylesheet |
| Agent-loop token hop | Token hops between loop phases, up 15px at midpoint | 380ms | ease-out up, ease-in down | Rendered capture + stylesheet |
| Loop token travel | Token translates between phase anchors | 380ms | cubic-bezier(0.45, 0, 0.55, 1) | Measured stylesheet |
| Belt flow | Dashed conveyor marks translate along the belt | 1100ms, infinite | linear | Rendered capture + stylesheet |
| Cache cell fill | Cells light from 0.22 to full opacity in sequence, staggered 500ms per column | 7200ms, infinite | linear | Rendered capture + stylesheet |
| Decode cells | Cells light in sequence, staggered 400ms per column | 3200ms, infinite | linear | Rendered capture + stylesheet |
| Floor pulse / press / rise / task | Isometric floor blocks pulse, press down 9px, rise, and a task block steps diagonally | 8000ms, infinite, per-element delays | out curve / snap curve | Rendered capture + stylesheet |
| Roof flip | Roof faces toggle visibility in sequence, staggered 200ms per column | 5600ms, infinite | step-end | Rendered capture + stylesheet |
| Manifesto word reveal | Words ink in one by one on scroll into view, caret blinks after | per word: not recorded | not recorded | Stylesheet keyframes; scroll trigger observed in capture |
| Word token entrance | Token rises 4px into place | 300ms | out curve | Measured stylesheet |
| Feed marquee drift | Strip translates -50% in a seamless loop | 40000ms, infinite | linear | Measured stylesheet |
| Page transition out / in | Old page fades; new page fades in rising 8px after an 80ms delay | 110ms out, 300ms in | ease-in / out curve | Measured stylesheet |
| Shared-element morph | Card-to-page morph between views | 560ms | cubic-bezier(0.2, 0, 0, 1) | Measured stylesheet |
| Jump menu entrance | Drops 4px and fades in | 300ms | out curve | Measured stylesheet |
| Diagram key press | Keycap faces recolour and the key sinks on activation | 300–400ms | snap curve | Rendered capture (fill transitions) |

Anything not listed — exact scroll-trigger thresholds, ticker pause-on-hover behaviour, marquee pause behaviour — is not recorded; implement the restrained version (pause the ticker on hover and focus, respect reduced motion) without claiming it was measured.

## Responsive

Breakpoints cluster around 560px, 801px, 1025px, 1200px, and 1280px. Wide (1025px and up): full 12-column grid, centre nav visible, hero paragraph and links in two columns, news rows in their full multi-column grid, topic explorer diagram beside its label list, datasets in two columns, footer in four blocks. Tablet (801–1024px): nav collapses to the menu button, hero stacks, news meta wraps under headlines, explorer diagram moves above the labels, datasets stay two columns until space tightens. Small (560–800px): 6-column grid, 10px gutters, section headlines at their fluid minimum, ticker headline steps down, article rows drop the topic column, datasets become one column. Phone (under 560px, verified at 390px wide): single column throughout, menu sheet rows at large type with 44px minimum touch targets, ticker dots remain tappable, the isometric diagrams scale to full width without horizontal scrolling, footer columns stack two-up then one-up. Both desktop (1440x900) and mobile (390x844) rendered captures completed successfully, so the responsive behaviour above is observed at those two sizes; intermediate widths follow the measured breakpoint rules but were not individually captured. Hover-only effects must have focus-visible equivalents, and nothing essential may depend on hover.

## What does not exist

- No cookie or consent banner, and no marketing pop-up.
- No photography, stock imagery, avatars, or author headshots.
- No dark mode toggle; the page is white-first in both captures.
- No search box, no account or sign-in, no paywall, no comment section.
- No newsletter email capture form; subscription is feed-only.
- No pricing table, no product screenshots, no customer logos.
- No infinite scroll; the homepage is a fixed, finite index.
- No video, no audio, no canvas hero; all motion is DOM and SVG.

## Build

Build a single static page with semantic landmarks: header, main with labelled sections, footer. Use inline SVG for the cube mark, isometric diagrams, cache grid, and topic explorer so colours can transition with CSS. Drive the ticker and layer explorer with a small script: a dwell timer matching the measured 5600–7000ms range, dot and label buttons as real `<button>` elements, aria-live polite announcements for ticker changes kept visually hidden, and pause on hover, focus, and when the tab is hidden. Implement the manifesto reveal with an intersection observer that adds a class once; words are pre-split into spans server-side or at build time so there is no layout shift. Define the palette, duration scale, and two easing curves as custom properties and reference them everywhere; accent hues each get tint, light, base, dark, and near-black steps derived by colour mixing. Keep every fictional link on `.example` addresses or in-page anchors, for example `https://sourcebound.example/feed` and `mailto:desk@sourcebound.example`. Placeholder diagram boxes, where used instead of drawn SVG, must be labelled with what belongs there, for example "Placeholder: isometric cache diagram".

## Verify

- Header, ticker, manifesto, news, explorer, articles, datasets, feed band, and footer all present in order, with the wordmark caret blinking in hard steps.
- Ticker auto-rotates through four briefs with the 140ms exit and 400ms entrance, timer bar filling linearly, dots clickable and direction-aware.
- Layer explorer auto-advances, recolours the diagram per layer, and the counter updates; selecting a label resets the dwell.
- Diagram loops run at the table's durations (1100ms belt, 3200ms decode, 5600ms roof, 7200ms cache, 8000ms floor) and stop under reduced motion.
- Hover and focus states transition background and fill at 300ms on the snap curve; no element uses a duration outside the measured scale except the listed loops.
- At 390px wide there is no horizontal scroll, the menu sheet opens with staggered rows, and touch targets are at least 44px.
- No real company, product, or publication names appear anywhere; every external-looking link resolves to a `.example` address.
- Colour audit: only the seven pinned hex values appear as literals; all other colours derive from them or from the two described hues.
