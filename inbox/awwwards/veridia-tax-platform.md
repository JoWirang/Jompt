---
title: Veridia Tax Platform
sourceUrl: https://www.getsphere.com/
siteType: Tech & SaaS
author: tole
tags: tax-compliance, ai-platform, green-accent, logo-marquee, dark-about
---

# Veridia Tax Platform

## Role

You are a front-end developer building a fictional marketing site for Veridia, an AI-native tax compliance platform for growing businesses that sell across borders. Build one long homepage plus a clearly separated About section rendered after the homepage footer in the same single page, anchor-linked from the navigation, so the whole piece reads as two chapters of one document rather than two routes. The homepage runs, in order: a slim top navigation, a centred hero with a short pill, a large cycling headline and two buttons, a wide product visual card, a customer logo strip, a three-column product grid, a "how it works" feature sequence, a dark rounded platform panel, an audience section, a short positioning statement, customer stories, a news section, a blog grid, and a dark footer with a closing call to action. The About chapter then restarts on a near-black ground with a large serif headline, a row of four statistics, a row of timeline year buttons, three principles, and the same closing footer treatment. Every screenshot, dashboard, portrait, and editorial image is a labelled placeholder panel built from flat tones, bars, dots, and outline boxes; no real photograph, logo artwork, screenshot, video, or audio is loaded. There is no login, signup, checkout, pricing page, demo-booking form, or working product behind any button: calls to action are inert, and navigation items other than the About anchor lead nowhere.

## Goal

The page should feel like calm, exact infrastructure: a bright white ground, near-black type, hairline grey borders, and one electric green doing all the signalling — the primary button, the typing bar in the headline, small ticks and highlights. Confidence comes from generous white space, a centred single-column hero, and sections arriving one idea at a time. The hero makes a single large promise whose final word keeps changing, as if re-aiming at one market after another, and a wide product panel beneath it shows the machinery without explaining it. The middle alternates light feature rows with one dark rounded panel, then loosens into customer stories, news, and articles. The About chapter inverts the mood: near-black ground, large white serif headline, big statistics, and a timeline reaching back thousands of years. Motion is brisk and springy — text spans fade in over a second with irregular staggers, cards settle with a soft spring, graphic groups scale under the pointer in a twenty-millisecond stagger, progress bars loop on a six-second cycle, and the logo strip marquees slowly at narrow width.

## Rules

- Use only the fictional name, headings, company names, statistics, and copy in this prompt. Invent no further customers, quotes, results figures, prices, product descriptions, news items, article titles, footer links, or timeline descriptions beyond what is written here.
- Keep the palette to the six measured hex values in §1. Add no further hex anywhere, including shadows, borders, gradients, chart bars, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the §8A motion table, which is built from rendered capture timings first, then measured stylesheet values. Where a timing is not recorded, keep the element settled or change it instantly; never invent a duration, delay, or easing. The one disclosed exception is the hero word cycle: its per-word dwell was not isolated, so the builder picks a slow, readable dwell and must not present it as a measured value.
- The short pill above the hero headline was present but its text was never verified. Render it as a short empty pill outline with no text, number, or invented label inside it.
- Two customer-story cards in the source observation appeared as empty dark cards with no visible image or text. Reproduce them exactly that way: empty dark cards with no label, name, quote, or invented content.
- Sections whose body copy was never captured — the dark platform panel, the positioning statement, the news section, and the blog grid — carry their verified heading and placeholder structure only. Do not write body copy, headlines, dates, or excerpts for them.
- The footer column headings and link texts were never captured. Build the footer from exactly the closing heading, the button, the example contact, and plain unlabelled column structure given here, and add nothing to it.
- Hovering the primary button and the navigation links produced no obvious colour or size change in the source observation, so they rest unchanged; the only recorded hover motion is the dimming of secondary links and buttons, the scaling graphic groups, and the mint wash on cards, as timed in §8A.
- The About statistics are static text. Their digits suggest a count-up, but none was ever seen in progress and no count-up timing was recorded, so no count-up is built.
- No banner, consent prompt, popup, chat widget, cookie notice, login, signup, demo-booking form, pricing page, documentation page, or help page exists in this build.
- Placeholder panels carry centred labels at partial opacity describing what would sit there, for example "Product visual: compliance dashboard". Labels are part of the build, not captions beneath it.

# Replica Specification

## §1 Palette and type

A small measured palette carries the whole page, dominated by white, near-black, and one electric green:

- `#99FF4B` — bright electric green, the principal accent: the primary "Get a demo" button ground with black text on it, the typing bar beside the cycling hero word, small ticks and active markers, and highlights inside the product visual.
- `#2CAB78` — deeper leaf green, the secondary accent: supporting highlights, chart bars, and status marks inside placeholder panels where the electric green would be too loud.
- `#074752` — deep petrol teal, the darkest coloured tone: dark panel grounds and deep accents behind the platform panel and customer-story cards.
- `#0D0E0D` — near-black, the ink of the page: headline and body text on white, the About chapter ground, the dark footer ground, and the empty customer-story cards.
- `#B6EBE9` — pale mint, the lightest coloured tone: soft washes that fade in over cards under the pointer, pale fills inside placeholder panels, and quiet highlights on dark grounds.
- `#EB5758` — clear coral red, used sparingly and only for small alert or deadline marks inside placeholder panels, never for text, buttons, or section grounds.

Everything else is a colour word, never a further hex value. The homepage ground is white; borders and hairlines are light grey; supporting body text is muted grey; the header carries a white ground layer and a light grey hairline that fade in and out as the page scrolls. Dark sections sit on the measured near-black or deep petrol teal, with white text and pale mint highlights. Placeholder panels are flat white, light grey, near-black, or deep teal with outline boxes, bars, and dots in the measured greens and mint; there are no photographic gradients, and softness comes from large corner radii on cards and panels rather than from blur or shadow, apart from one deep soft shadow under the wide product visual.

Type works in three voices. The working voice is a clean geometric-looking sans-serif used for almost everything: very large and tight for the hero headline, large for section headings, medium for feature and card headings, and small-to-medium for body copy, buttons, and navigation. The display voice of the About chapter is a large serif face, white on near-black, used for the About headline and given far more air than any homepage heading, so the chapter change is felt typographically before it is read. The label voice is a small uppercase sans-serif with wide letter spacing for section labels, the logo-strip caption, statistic captions, and placeholder annotations. Buttons are fully rounded pills; the primary button is electric green with black text and the secondary button is a quiet outline pill. Cards and the dark platform panel carry large soft corner radii, product tiles are separated by hairlines, and the overall geometry is rounded, centred, and calm, with wide white margins on either side of a single reading column.

## Navigation

A slim header sits at the top of the white page. On the left is the wordmark "Veridia" in near-black geometric sans-serif at medium size. To its right, in order, are four text links — "Products", "Customers", "Resources", and "Blog" — followed by a quiet "Log in" link and a fully rounded electric green pill button reading "Get a demo" in black text. "About" is reached from this header as an anchor that scrolls to the About chapter after the footer; every other item is inert and navigates nowhere, and no dropdown menu, mega-menu, or mobile drawer content is specified beyond the stacking described under Responsive. The header ground is a white layer with a light grey hairline along its bottom edge; both layers fade their opacity over 400 ms with cubic-bezier(0.4, 0, 0.2, 1) as the page scrolls between light and dark sections, so the header reads white over the homepage and darkens over the About chapter. Hovering the navigation links and the green button produced no obvious colour or size change in the source observation, so they rest unchanged under the pointer apart from the cursor; secondary text links and buttons elsewhere on the page dim to half opacity over 300 ms with the same cubic-bezier(0.4, 0, 0.2, 1) curve, as timed in §8A. The header does not shrink or change shape in any recorded way.

## Hero

The hero is centred on the white ground with generous space above and below. At the top sits a short, empty pill outline — its text was never verified, so it carries no words at all. Beneath it, the headline is set very large, near-black, and tight, wrapping over two centred lines: "AI-native tax compliance for the world". The final word is alive: it cycles, with a bright green vertical bar beside it like a typing cursor, alternating between the two verified wordings only — "the world" and one named market, rendered here as the fictional "Valdoria", so the headline reads "AI-native tax compliance for Valdoria" before returning. No other market names are added, because none were verified. The swap itself is quick and mechanical rather than fussy, and the cycle runs continuously and independently of scrolling, hovering, or clicking; its per-word dwell was not isolated in capture, so the builder chooses a slow, readable dwell of a few seconds per word and does not claim it as measured. Under reduced motion the headline rests permanently on "the world" with the green bar static or absent.

Beneath the headline, one centred line in muted grey reads: "The tax platform for growing businesses." Below that stand two pill buttons side by side: the electric green "Get a demo" in black text, and a quiet outline pill reading "Explore products" in near-black text. Both are inert. Neither changes visibly on hover. The hero text arrives as staggered spans: individual words and lines fade in over 1000 ms with an ease-out curve and irregular delays spread across the first seconds after load, so the headline assembles rather than appearing all at once, as timed in §8A. Nothing else occupies the hero — no photograph, no badge row, no rating stars, no secondary caption.

## Product visual card

Directly beneath the hero buttons sits the page's widest element: a large rounded card holding a product visual built entirely from placeholder structure. Inside it, flat outline panels suggest a compliance dashboard — a sidebar column of short label lines, a main area of chart bars in the measured greens and mint, small status dots, a coral deadline mark or two, and rows of thin progress bars. A centred label at partial opacity reads "Product visual: compliance dashboard". No real numbers, customer names, country flags, or readable data appear inside; the structure is bars, dots, and lines only. The card carries one deep, soft shadow so it lifts gently off the white ground, and its border-gradient layer and shadow layer settle in over 450 ms with a plain ease when the card enters view. Inside the visual, the thin progress bars are alive: they grow from the left on a shared 6000 ms cycle, alternating linear and ease-in-out phases, staggered in 50 ms steps across a long sequence of delays, looping continuously while the card is on screen. Small graphic groups inside the visual scale up to about one hundred and ten percent under the pointer over 700 ms with a soft spring settle, staggered in 20 ms steps, and settle back on leave. The card is not a link and clicking it does nothing.

## Logo strip

Beneath the product visual, a quiet centred label in small uppercase letter-spaced grey reads "Trusted by finance and tax teams at". Below it stands a single row of seven fictional customer names in near-black text, evenly spaced, rendered as plain wordmarks with no logo artwork: "Velora", "Bramly", "Cartwell", "Northpay", "Folian", "Vercan", and "Ottimo". At wide width the row rests still and fully visible. At narrow width the same row becomes a slow marquee: the names drift sideways in a continuous linear loop of 45000 ms per cycle, duplicated so the drift never shows a gap, as recorded in §8A.

## Product grid

The first content section is a three-column grid of five product tiles, separated by hairlines on the white ground, with the sixth cell of the grid left as quiet white space. Each tile carries one product name in medium near-black type and nothing else — no description, price, icon, or link was captured, and none is invented. The five products, in order, are:

- "Cross-border tax"
- "State sales tax"
- "VAT registrations"
- "Digital invoicing"
- "Marketplace tax"

Tiles fade and settle into view as they enter the viewport with the spring card reveal timed in §8A. Under the pointer, a pale mint wash fades in over a tile across 1000 ms with the soft spring curve, and fades back out on leave; the product name itself does not move, underline, or change colour. Clicking a tile does nothing.

## How Veridia works

This section opens with the heading "How Veridia works" in large near-black type, with one supporting line beneath it in muted grey: "Automate tax at scale, with confidence." Below the heading stand three feature rows in a two-column arrangement — a heading on one side and a placeholder visual panel on the other, alternating sides down the section. The three feature headings, in order, are:

- "AI-native workflows, built to scale"
- "We own every deadline"
- "Your platform, your rules."

No body copy was captured for these rows, so each row carries its heading and its labelled placeholder panel only — flat bars, deadline dots, and outline boxes with a centred label such as "Workflow panel: filings on a calendar" — and no invented paragraph. Rows reveal on scroll with the staggered spring settle, and small graphic groups inside the panels scale under the pointer exactly as in the product visual. Nothing in the rows is clickable.

## Platform panel

The middle of the page darkens. A large rounded panel on the deep petrol teal to near-black ground holds the heading "Everything you need to stay compliant, in one platform" in large white type, arranged with a placeholder image panel on the left and the text block on the right. The image side is flat placeholder structure — layered outline cards, mint and green bars, and a centred label at partial opacity reading "Platform panel: one workspace" — and the text side carries the heading and nothing further, because no additional copy for this section was captured. The panel's ground cross-fades slowly as it passes through the viewport, its inner layers settling over 1200 ms with the soft spring curve after a 700 ms delay at narrow width, as timed in §8A. No button, checklist, or metric accompanies the heading.

## Built for businesses that sell everywhere

Back on the white ground, this section opens with the heading "Built for businesses that sell everywhere" in large near-black type. Beneath it, three audience columns stand side by side, each carrying one label in medium type and no captured body copy:

- "For Finance Leaders"
- "For Tax Leaders"
- "For Product & Engineering"

Each column is headed by its label above a small placeholder panel of flat bars and dots, labelled at partial opacity, for example "Audience panel: finance view". The columns reveal on scroll with the spring settle and stagger, and their small graphic groups scale under the pointer in the same 700 ms, 20 ms-step pattern as the rest of the page. No paragraph, quote, or link is added to any column.

## Positioning statement

A short, quiet section on the white ground carries a single large centred statement in near-black type: "Tax shouldn't slow growth. Veridia makes sure it doesn't." Nothing else was captured for this section — no supporting paragraph, button, image, or statistic — so the statement stands alone with generous white space above and below it, arriving with the standard scroll reveal.

## Customer stories

This section opens with the heading "Meet the teams growing with Veridia" in large near-black type, with one supporting line beneath it in muted grey: "See the results our customers are getting". Below the heading, customer-story rows alternate sides down the section, each row pairing a large rounded card with a text block. Two of the cards are the empty dark cards from the source observation: solid near-black, large-radius rectangles with no image, label, name, quote, or figure of any kind, reproduced empty exactly as observed. The remaining rows carry labelled placeholder panels — flat portrait-shaped and dashboard-shaped blocks with centred labels at partial opacity such as "Customer story panel" — beside text blocks that hold no invented customer name, quote, or results figure, because none was captured. Story cards settle in on scroll with the spring reveal, their border-gradient and shadow layers easing in over 450 ms, and a mint wash may fade over a card under the pointer across 1000 ms. Nothing in the section is clickable, and no logo, avatar, or metric appears anywhere in it.

## In the news

A section headed "Veridia in the news" in large near-black type stands on the white ground. No news items, headlines, publication names, or dates were captured for it, and none are invented: beneath the heading sits a quiet row of empty outline placeholder boxes with no labels, suggesting a press row without claiming any coverage. The boxes reveal on scroll with the standard settle and do nothing under the pointer beyond the recorded mint wash.

## Stay ahead of tax change

The last homepage content section opens with the heading "Stay ahead of tax change" in large near-black type, above a three-column grid of article cards. No article titles, dates, excerpts, or author names were captured, so each card is a labelled placeholder: a flat image-shaped panel in pale mint, light grey, or deep teal with a centred label at partial opacity reading "Article panel", above two short grey label lines suggesting a title and a date without spelling either out. Cards reveal on scroll with the spring settle and stagger, and the mint wash fades over a card under the pointer across 1000 ms. No card is a link, and no newsletter field, category filter, or "read more" action accompanies the grid.

## Footer

The homepage closes on a dark near-black footer. At its top, a large white heading asks "Ready to stay ahead of tax change?" with the electric green pill button "Get a demo" in black text beneath it, inert like every other call to action. The example contact "hello@veridia.example" appears in small pale grey text near the button; it is the only contact detail on the page and it leads nowhere. Below, the footer opens into plain columns of quiet structure — short grey label lines suggesting column headings and links without spelling any of them out, because the footer column headings and link texts were never captured and must not be invented. A small circular mark beside the wordmark "Veridia" rotates slowly and continuously, one full turn every 30000 ms, linear and unhurried, as recorded in §8A. No social icons, legal small print, address, or copyright line beyond the wordmark is specified, and the green button rests unchanged under the pointer.

## About chapter

After the footer, the page restarts as the About chapter, clearly separated and reached by the header's About anchor. The ground is near-black throughout. A small uppercase letter-spaced label in pale grey reads "About Veridia", above a very large white serif headline: "Making tax law machine-readable". Beneath it, two lines of supporting text in pale grey read: "We're building the global tax layer for the AI era." and "Tax law is a language. Veridia makes it machine-readable." The serif headline is given far more space around it than any homepage heading, and the chapter's text spans fade in over 1000 ms with ease-out and irregular staggers exactly as the hero text does.

Beneath the headline stands a row of four statistics in large white type, each with a small uppercase caption in pale grey, in this order:

- "180+" — "countries supported"
- "12,000+" — "tax rules updated automatically"
- "$1.4B+" — "in transactions processed annually"
- "35+" — "tax engineers and lawyers"

The statistics are static text; no count-up is built, because none was ever seen in progress. Below the statistics runs a timeline: a horizontal line with six year buttons in order — "3000 BCE", "700 BCE", "1791", "1998", "2015", and "2026" — each a small pill or tick on the line, the active tick marked in electric green. No event descriptions were captured for any year, so the buttons carry their year labels only and clicking them changes nothing beyond the recorded tick motion: ticks translate and scale over 300 ms with cubic-bezier(0.4, 0, 0.2, 1), and the timeline markers travel along the line over 1000 ms with the soft spring curve, as timed in §8A. Beneath the timeline, a section headed "Our principles" in large white type presents three principles in a row, each a heading with no captured body copy:

- "Tax is a language"
- "Confidence over speed"
- "Compliance is a product"

Each principle stands above a small placeholder panel of flat lines and dots on the dark ground, labelled at partial opacity. The chapter then closes with the same footer treatment as the homepage: the heading "Ready to stay ahead of tax change?", the electric green "Get a demo" button, the example contact, the slowly rotating circular mark beside the wordmark, and the plain unlabelled column structure.

## §8A Motion Table

Rendered capture evidence governs this table. On desktop, 886 animations started; on mobile, 463 started, across the same families at both sizes, with the narrow size adding the logo marquee and the chip and tick families. The dominant desktop family is a 700 ms spring scale of small graphic groups, staggered in 20 ms steps, fired repeatedly by the hover pass. Text spans fade in over 1000 ms ease-out with irregular delays spread across seconds. Card and panel reveals settle over 600 ms with a spring curve that overshoots by less than one percent, and a faster 350 ms ease-out family covers smaller elements. Inside the product visual, progress bars loop on a 6000 ms cycle in linear and ease-in-out phases staggered by 50 ms. Secondary links and buttons dim over 300 ms, header layers fade over 400 ms, and a circular mark rotates once every 30000 ms. The hero word cycle's per-word dwell and the About statistic count-up were not isolated as fixed durations, so the cycle is a disclosed builder choice and the statistics stay static.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Hero and chapter text reveal | Load and scroll into viewport | Headline words, lines, and text spans | Spans fade in from transparent, staggered irregularly across the first seconds | 1000 ms | Irregular, spread from 0 ms to about 4200 ms | ease-out | not recorded |
| Hero word cycle | Load, continuous | Final word of the hero headline with its green bar | Word alternates between the two verified wordings beside a typing-style green bar; per-word dwell not isolated | not recorded | not recorded | not recorded | not recorded |
| Word swap settle | Cycle change | Cycling word wrapper | Incoming word settles into place in two phases | 280 ms | 0 ms and 140 ms | ease-in-out | not recorded |
| Card spring reveal | Scroll into viewport | Cards, tiles, rows, and panels | Elements fade and settle into place with a slight spring overshoot | 600 ms | 0 ms at wide width; 180 ms to 900 ms steps at narrow width | spring curve, overshoot under 1% | not recorded |
| Small element reveal | Scroll into viewport | Small panels and inner elements | Elements fade and settle quickly | 350 ms | 0 ms | ease-out | not recorded |
| Graphic group hover scale | Hover | Small graphic groups inside panels and tiles | Group scales up to about 110% and settles back on leave, siblings staggered | 700 ms | 0 ms to 460 ms in 20 ms steps | spring curve | not recorded |
| Progress bar loop | Load, continuous | Thin progress bars inside the product visual | Bars grow from the left and reset on a shared loop, phases alternating | 6000 ms per cycle | 0 ms to 1900 ms in 50 ms steps | linear and ease-in-out phases | not recorded |
| Secondary link dim | Hover | Secondary links and buttons | Element dims to half opacity under the pointer and restores on leave | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Header layer fade | Scroll | Header white ground and hairline layers | Header ground and hairline fade as the page passes between light and dark sections | 400 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Mint card wash | Hover | Product tiles and story cards | Pale mint wash fades in over the card and out on leave | 1000 ms | 0 ms | spring curve | not recorded |
| Card border and shadow settle | Scroll into viewport | Wide product card and story cards | Border-gradient and shadow layers ease in as the card arrives, staggered at narrow width | 450 ms | 0 ms at wide width; 0 ms to 900 ms in 180 ms steps at narrow width | ease | not recorded |
| Logo marquee | Load, continuous, narrow width | Customer name row | Names drift sideways in a seamless loop | 45000 ms per cycle | 0 ms | linear | marquee |
| Rotating mark | Load, continuous | Small circular mark beside the footer wordmark | Mark rotates one full turn, unhurried | 30000 ms per cycle | 0 ms | linear | spin |
| Chip settle | Scroll into viewport, narrow width | Small label chips | Chips fade and settle into place, staggered | 750 ms | 0 ms to 360 ms | spring curve | not recorded |
| Chip bar loop | Load, continuous, narrow width | Thin bars inside chips and panels | Bars cycle continuously | 2400 ms per cycle | 0 ms | linear | not recorded |
| Platform panel cross-fade | Scroll, narrow width | Dark panel ground layers | Panel ground layers cross-fade as the section passes | 1200 ms | 700 ms | spring curve | not recorded |
| Timeline marker travel | Scroll and click, narrow width | Timeline year markers | Markers translate along the timeline line | 1000 ms | 0 ms | spring curve | not recorded |
| Timeline tick shift | Hover and click, narrow width | Green timeline ticks | Ticks translate, scale, and shift colour | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Navigation and primary button hover | Hover | Navigation links and "Get a demo" | No visible change recorded; they rest unchanged | not recorded | not recorded | not recorded | not recorded |
| About statistic count-up | Scroll into viewport | About statistic digits | Digits suggest a count-up, but none was seen in progress; statistics stay static | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the hero headline rests on "the world" with no cycling, all text spans and cards render immediately in their final state, the progress bars, logo marquee, chip bars, and rotating mark hold still, hover scales and washes do not run, and the header layers switch instantly between light and dark.

## Responsive

Responsive behaviour was captured at two sizes only, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. The page is a single long column at both sizes, far taller in proportion at the narrow size, and the same animation families run at both: the 1000 ms text-span fades, spring card reveals, 350 ms small reveals, 450 ms card border settles, and the 30000 ms rotating mark all started at the narrow size with the same durations and easings. Recorded narrow-width differences are the logo strip becoming a 45000 ms linear marquee instead of a resting row, label chips settling over 750 ms with 2400 ms looping bars, the dark platform panel cross-fading over 1200 ms after a 700 ms delay, timeline markers travelling over 1000 ms with 300 ms tick shifts, and card reveals taking staggered delays of 180 ms to 900 ms where the wide size used none. The narrow layout itself was not visually verified beyond this animation and height evidence, so the stacking that follows is a build adaptation, not a claimed replica: at narrow width the header keeps the wordmark, the About anchor, and the green button, with the remaining links wrapping beneath or dropping to a plain row; the hero headline wraps over more lines at a smaller size while staying centred, the empty pill and both buttons stay centred, and the product visual stays full-width; the logo names marquee in one row; the five product tiles, three feature rows, three audience columns, story rows, and three article cards each stack one per row in reading order, with the two empty dark story cards still empty; the dark platform panel stacks its placeholder above its heading; the positioning statement and section headings stay centred or left-aligned in reading order; the footer heading, button, example contact, and column structure stack vertically; and the About chapter keeps its serif headline, four statistics in a two-by-two or single-column stack, the six timeline years in a wrapping row, and the three principles stacked. Nothing exists at one size that is absent at the other, and the hero word cycle alternates between the same two wordings at both sizes.

## What does not exist

- No banner, consent prompt, popup, chat widget, or cookie notice anywhere, and no small floating icon left behind by one.
- No video or audio element; every visual is a labelled placeholder panel with flat bars, dots, and outline boxes.
- No login, signup, demo-booking form, checkout, pricing page, documentation page, or help page; every button and navigation item except the About anchor is inert.
- No text inside the short pill above the hero headline, and no content of any kind in the two empty dark customer-story cards.
- No product descriptions, prices, customer names, quotes, results figures, news items, publication names, article titles, dates, excerpts, footer column headings, footer link texts, timeline event descriptions, or principle body copy beyond what this prompt gives.
- No market names in the hero word cycle beyond the two verified wordings, and no animated count-up on the About statistics.
- No recorded hover effect on the navigation links or the primary green button; the only hover motion is the recorded dimming, graphic-group scaling, mint wash, and tick shift in §8A.
- No team grid, investor logos, office addresses, job listings, social icons, newsletter field, or legal small print.
- No further hex colours beyond the six measured values, and no proprietary typeface names.

## Build

Build one long homepage followed by a clearly separated About chapter after the footer, anchor-linked from the header, on a white ground that inverts to near-black for the footer and the About chapter. Use the six measured hex values exactly as given and colour words for everything else. Set almost everything in a clean geometric-looking sans-serif — very large and tight for the hero, large for section headings, small uppercase letter-spaced for labels — and reserve a large white serif face for the About headline. Render the product visual, feature panels, audience panels, story panels, article cards, and principle panels as labelled placeholders with flat bars, dots, and outline boxes, keeping the hero pill empty, the two dark story cards empty, the news row as empty outline boxes, and the footer columns as unlabelled structure. Implement only the recorded motion: 1000 ms ease-out text-span fades with irregular staggers, the hero word alternating between its two verified wordings beside the green bar with a disclosed builder-chosen dwell and a 280 ms ease-in-out swap settle, 600 ms spring card reveals, 350 ms ease-out small reveals, 700 ms graphic-group hover scaling staggered in 20 ms steps, the 6000 ms progress-bar loop staggered in 50 ms steps, 300 ms secondary-link dimming, 400 ms header layer fades, 1000 ms mint card washes, 450 ms card border and shadow settles, the 45000 ms narrow-width logo marquee, the 30000 ms rotating footer mark, and at narrow width the 750 ms chip settles, 2400 ms chip bars, 1200 ms platform cross-fade after 700 ms, 1000 ms timeline marker travel, and 300 ms tick shifts. Keep the About statistics static and honour reduced motion by rendering everything settled with all loops held still.

## Verify

Check the header order and 400 ms layer fades; the empty hero pill, headline alternating only between "the world" and "Valdoria" beside the green bar, supporting line, and two inert buttons; the product visual with 450 ms border settle, 6000 ms progress bars in 50 ms steps, and 700 ms graphic-group hover scaling in 20 ms steps; the logo strip resting at wide width and marqueeing over 45000 ms at narrow width; the five product names with 1000 ms mint wash and no descriptions; "How Veridia works" with three headings and no invented body copy; the dark platform panel, three audience labels, positioning statement, and customer stories with two completely empty dark cards; news and blog headings with placeholder structure only; and the dark footer with its heading, green button, example contact, unlabelled columns, and 30000 ms rotating mark. In the About chapter confirm the near-black ground, serif headline, both supporting lines, four static statistics, six timeline years with 300 ms tick shifts, three principles, and repeated closing footer. Scroll the full page: text spans fade over 1000 ms ease-out, cards settle over 600 ms spring, small elements over 350 ms, secondary links dim over 300 ms, and navigation links and the green button never change on hover. At narrow width confirm stacking in reading order, 750 ms chip settles, and the 1200 ms platform cross-fade after 700 ms. Confirm no banner, form, price, quote, extra hex, or invented copy anywhere.
