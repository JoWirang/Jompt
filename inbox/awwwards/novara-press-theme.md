---
title: Novara Press Theme
sourceUrl: https://jkdevstudio.com/themes/verba/
siteType: Tech & SaaS
author: tole
tags: dark-theme, magazine, ticker, pricing, faq
---

# Novara Press Theme

## Role

You are a front-end developer building the product page for Novara, a fictional modern blog and magazine theme for a content management system, sold by the fictional Northline Studio. Build one single, very long, dark sales page and nothing else: an announcement bar, a slim navigation, a hero built around a giant NOVARA wordmark with a large screenshot panel beneath it, a bright pink scrolling ticker strip at the bottom of the hero, a technical specifications grid, a row of capability badges, a ready-made sites section with sixteen demo cards, six short feature sections, a tabbed audience section, a statistics band, a dark-scheme demonstration panel, a performance comparison, an options section, a long stacked list of nineteen feature headlines, a customer hub section, a reviews heading with star marks, four licence pricing cards, a grouped questions section, a related-themes row, a closing headline, and a footer with a newsletter field. Every screenshot is a labelled placeholder panel in a flat dark tone; no real photography, video, or audio is loaded anywhere. Every outbound destination — demos, pricing checkout, documentation, sign-in — is inert and navigates nowhere.

## Goal

The page should feel like a newsroom wall after midnight: near-black from top to bottom, white type doing the shouting, and one hot pink strip of headlines sliding endlessly beneath the hero like a wire-service ticker. The wordmark is enormous, bold, condensed, and capitalised, set so large it reads as architecture rather than a logo. Below it, the page is a long, confident sales argument that never changes its dark register: specifications in small capital labels, demo cards in two columns with a screenshot panel on the left and a description on the right, feature headlines stacked at poster size, and finally the commercial machinery — statistics, performance bars, licence cards, and grouped questions — all in the same near-black treatment with slightly lighter dark panels for separation. Blue-purple buttons carry the calls to action, green and pink accents punctuate the demo cards, and the pink ticker is the one element in constant motion. Everything else rests settled and readable, fading or sliding up only as it scrolls into view where that motion is recorded below.

## Rules

- Use only the fictional theme name, studio name, demo names, related-theme names, statistics, prices, and copy in this prompt. Invent no further products, people, reviews, questions, answers, or contact details.
- Keep the palette to the measured hex values in §1. Add no further hex anywhere, including shadows, borders, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled in its final visible state or change it instantly, with no invented timing.
- The pink ticker strip loops continuously leftwards, slow and steady, at the recorded pace, and never pauses for the pointer.
- Demo cards and sections reveal on scroll with the recorded paired timing: a 900 ms rise with a 315 ms fade, staggered by small delays. Nothing waits hidden beyond that reveal.
- The announcement dismiss control, the dark-scheme toggle, the pricing controls, the demo preview links, the notify links, the tab panels, and the newsletter controls are inert: they navigate nowhere, submit nothing, and change nothing beyond what this prompt records.
- Where copy was not captured — several demo descriptions, tab panel bodies, review text, and one expanded answer — leave the space honestly empty or heading-only. Never invent filler copy to close a gap.
- No banner, consent prompt, welcome-offer modal, floating purchase card, popup, chat widget, video, or audio element appears anywhere.

# Replica Specification

## §1 Palette and type

Only a small family of measured colours was recorded for this page, all of them pinks and magentas belonging to the ticker strip and its neighbouring accents:

- `#FB7185` — rose pink, one of the two measured tones of the bright ticker strip at the bottom of the hero.
- `#FF6568` — coral pink, the warmer sibling tone recorded alongside the rose in the same strip.
- `#D000D1` — saturated magenta, recorded as a neighbouring accent in the same pink family; use it sparingly, if at all, for the smallest highlights.

Everything else is a colour word, never a further hex value. The page ground is near-black with a warm dark-brown cast, very dark overall, and section backgrounds alternate between that base and slightly lighter dark panels so the long page breathes without ever leaving the dark register; the pricing and questions areas keep the same dark treatment. Primary text is white on the dark ground, secondary text is white at partial opacity, and hairline dividers are white at low opacity. Buttons are blue-purple, named in words only. Demo-card accents are green and pink, also in words. Screenshot placeholders are flat dark panels, a shade lighter than the ground, each carrying its label centred in white at partial opacity. The ticker strip is the one saturated field on the page: bright pink, full width, with dark or white headline text sliding across it. Star marks in the reviews section are warm gold in words. There are no gradients claimed anywhere; every field is flat.

Type works in two voices. The display voice is a very large, bold, condensed, capitalised sans-serif: it sets the giant NOVARA wordmark, every section heading, the statistics figures, and the nineteen stacked feature headlines, always tight and poster-like. The working voice is a small plain sans-serif for body copy, demo descriptions, pricing details, and footer text. Labels — eyebrows, specification keys, badges, tab names, and group headings — are small capital letters with generous letter spacing. The hero heading sits between the two voices: large and bold but sentence-cased, so the wordmark below it can be the loudest thing on the page. Corners are modestly rounded on cards, buttons, and placeholder panels, with no heavy shadows; separation comes from the alternating dark panels and hairlines rather than elevation.

## Announcement bar and navigation

A slim announcement bar runs across the very top of the page on the dark ground. Its text reads: "New theme is out: for people who publish, from a personal blog to a newsroom", followed by a link reading "See it live" and a dismiss control reading "Dismiss". The dismiss control is inert: activating it changes nothing, and the bar stays. The "See it live" link is likewise inert and navigates nowhere.

Below the announcement sits the navigation: the studio brand "northline studio" in small plain lettering on the left, and on the right four items in a row — "THEMES (16)", "RESOURCES", "HUB", and the account pair "Sign in" and "Sign up". All five are inert. Nothing in the header shrinks, sticks, or changes shape on scroll in any recorded way; it scrolls away with the page like ordinary content, and hovering any item produces no recorded change.

## Hero and pink ticker

The hero opens with three small capital eyebrow labels in a row: "Blog", "Magazine", and "News". Beneath them, the heading in large bold sentence case: "Novara Modern Blog & Magazine Theme". Two buttons follow: "Pricing & Plans" and "Browse demos", both blue-purple, both inert; hovering "Pricing & Plans" was checked twice and produced no visible change, so it rests exactly as drawn. Under the buttons, a small version line reads: "LATEST VERSION V1.4.22 — released recently — Read the changelog", with the changelog words styled as a quiet link that goes nowhere. Social proof sits beside it: a large "3,500+" with "happy customers" beneath, and the rating line "Rated 4.9 out of 5.0 from 240 reviews" with star marks.

Then the wordmark: "NOVARA" in enormous bold condensed capitals, spanning most of the content width, white on the near-black ground. Directly beneath it sits one large screenshot panel — a labelled placeholder in a flat dark tone, for example "Screenshot panel: dark magazine front page with headline grid" — representing the flagship demo's dark magazine layout. No real screenshot is loaded.

Behind the hero, broad band tracks drift very slowly at a 58000 ms linear pace, one of them running in reverse, giving the dark ground a barely perceptible current. At the bottom of the hero runs the pink ticker strip: a full-width bright pink band, in the measured rose and coral tones, carrying short headlines that scroll continuously leftwards, slow and steady, looping without a visible seam or pause. The visible text changes as it moves, so the strip reads as a living wire feed rather than a fixed banner. Its headlines repeat the page's own captured phrases — the announcement line and feature phrases such as "READY-MADE SITES", "FAST BY DESIGN", and "ONE-CLICK DEMOS" — separated by small markers. The strip never stops for hover and is not a link.

## Technical specifications and badges

Below the hero, a specifications grid lists fifteen technical facts as small capital label-and-value lines, arranged in columns on the dark ground:

- "PLATFORM 7.0+"
- "RUNTIME 8.1 OR HIGHER"
- "PAYMENT ONE-TIME PURCHASE"
- "UPDATES FREE LIFETIME UPDATES"
- "EDITORS SITE EDITOR, BLOCK EDITOR, VISUAL BUILDER"
- "FRAMEWORK NL TOOLKIT"
- "MULTILINGUAL FULLY TRANSLATION READY"
- "RTL FULL RIGHT TO LEFT SUPPORT"
- "RESPONSIVE 100%, MOBILE FIRST"
- "RETINA READY YES"
- "ACCESSIBILITY WCAG 2.1 AA ORIENTED"
- "SCHEMA MARKUP ARTICLE, BREADCRUMB, FAQ"
- "CHILD THEME WHITE LABEL GENERATOR"
- "DEMO CONTENT ALL DEMOS"
- "REQUIRED PLUGINS ZERO"

A slow specifications rail drifts behind this area at a 64000 ms linear pace, carrying repeated specification labels. A row of six capability badges follows, small capital pills on slightly lighter dark panels: "VISUAL BUILDER READY", "BLOCK EDITOR NATIVE", "ONE-CLICK DEMOS", "HUNDREDS OF OPTIONS", "INTEGRATIONS INCLUDED", and "FAST BY DESIGN". The badges are labels only; none is a link or a filter, and hovering changes nothing.

## Ready-made sites and demo cards

The section opens with the huge condensed heading "READY-MADE SITES" and the subheading "Import one in a click and make it yours". Four feature lines sit beneath, each a capital label followed by a short plain phrase: "NATIVE IMPORTER — No third-party importer, all bundled", "FULLY MODULAR — Turn parts off", "PAGES IMPORT — Only the pages you need", and "SAFE TO RE-RUN — Survives timeouts".

Then the demo cards in a two-column grid, each card pairing a screenshot placeholder panel on the left with a description on the right, accented in green or pink. Ten live demos come first, each with an inert "Live preview" link that gains an underline on hover:

- "CORE — A multipurpose magazine and blog layout, measured and even in every part and restrained in colour, so it takes any kind of site or subject you put on it."
- "WIRE — A news and magazine layout: boxed, with a wide listing zone, bright colours and contrasting zones that mark what matters. Multilingual and AI built in."
- "DIARY — A minimal personal blog and small magazine, built around its authors and one front-page listing. Nothing reloads between pages, so it reads as one piece."
- "FEATURE" — name only; no description text was captured, so the description space stays honestly empty.
- "SIGNAL — A dark mode blog that puts pictures first…" — the description ends cut off exactly there, ellipsis included.
- "TEMPO — A news site built around instant search…" — likewise cut off exactly there.
- "MARGIN (0 PLUGINS)", "SOLO (0 PLUGINS)", "MORNING (0 PLUGINS)", and "PLAIN (0 PLUGINS)" — names only, no captured descriptions, empty description space.

Six further cards are marked as coming soon, each with an inert "Notify me" link and no description: "SKETCH (SOON)", "MEMBER (SOON)", "STAND (SOON)", "PLANNER (SOON)", "LEDGER (SOON)", and "ATELIER (SOON)". Every placeholder panel is labelled with its demo name, for example "Demo panel: CORE magazine layout". No preview opens, no notification is registered, and no demo content exists behind any card.

## Feature sections and audience tabs

Six feature sections follow, each announced by a huge condensed capital heading standing alone on the dark ground, with no captured body copy beneath any of them and none invented: "FONTS & COLORS", "MOBILE FIRST", "LAYOUTS THAT MOVE", "AI WHERE IT HELPS", "BLOGGING BUILT IN", and "SEO FOR PEOPLE AND BOTS". The headings are the sections; generous dark space separates them so the page reads as a sequence of poster statements.

Next, the heading "FROM A SMALL BLOG TO A NEWSROOM" introduces a tab row of four labels: "Big magazines", "Personal blogs", "Hybrid sites", and "A clean start". The first tab, "Big magazines", is shown active. No tab panel body content was captured, so the tab row renders with no invented panel beneath it; selecting another tab moves only the active state and reveals nothing.

## Statistics, dark-scheme panel, and performance

A statistics band carries four large figures with capital labels: "10 DEMOS, ONE CLICK EACH", "0 PLUGINS REQUIRED", "4 DAYS BETWEEN UPDATES", and "95 PERFORMANCE SCORE". The figures arrive as odometer reels rolling to their final values over 1500 ms, staggered by 90 ms per reel, then rest.

The heading "MAGAZINE THEME FEATURES, ON SCREEN" and subheading "A REAL DARK MODE ON ONE STYLESHEET" introduce a demonstration panel with a toggle control labelled "Show the dark scheme". The toggle renders inert: the switch was seen but never operated during observation, so its result is unverified and activating it changes nothing. The panel itself is a labelled placeholder, for example "Feature panel: magazine layout in dark scheme".

The performance section opens with "FAST BY DESIGN" and a comparison rendered as two horizontal bars: "Other themes 40%" against "Novara theme 95%", followed by the inert link text "Run the test yourself." Beneath, seven metric lines stack in small plain type: "95% Grade performance score", "< 200 KB Total asset weight", "LQIP + Lazy Loading", "Critical CSS", "Modular JS", "No legacy library", and "No bloat libraries". The bars rest at their final widths; no live test runs and no fill animation is claimed beyond what the motion table records.

The options section is two lines: the huge heading "OPTIONS WITHOUT THE SCAVENGER HUNT" and the plain line "Over 600 settings in one panel". Nothing else is captured or added.

## Nineteen feature headlines

A long stacked list of nineteen huge condensed capital headlines follows, in this exact order, each standing alone with generous dark space around it and no body copy beneath any of them:

- "DESIGN AGES. FOUNDATIONS DO NOT."
- "SPEAK EVERY LANGUAGE YOUR READERS DO"
- "MADE FOR YOUR READERS"
- "OPINION, SCORED"
- "BUILT TO BE FOUND"
- "READ TO THE END"
- "MORE THAN TEXT"
- "SKIM, THEN STAY"
- "EVERY ZONE OF YOUR MAGAZINE, EDITABLE"
- "WHERE WE DO IT DIFFERENTLY"
- "NOTHING RELOADS"
- "FOUND IN A KEYSTROKE"
- "EVERY NAME ON IT"
- "ANY LANGUAGE"
- "STAY ON THE PAGE"
- "ONE POST LISTING INSTEAD OF FIFTY WIDGETS"
- "AI-READY, WITH MCP BUILT IN"
- "WHAT OTHER THEMES FORGET AFTER THE SALE"
- "BUILT IN, NOT BOLTED ON"

The list renders as a stacked sequence rather than a sliding carousel, because no slider motion values were recorded for it. The headlines simply accumulate, poster after poster, until the page turns to support and pricing.

## Customer hub and reviews

The heading "YOUR HUB" with the subheading "Customer Hub" introduces the support figures, set as plain lines on the dark ground: "DOCUMENTATION", "1,059 Threads resolved", "1H 24MIN Average first reply to a new thread, last 90 days.", "ROADMAP & REQUESTS", "128 closed last year", and "92% approval rate". None of these is a working link.

The reviews section is the heading "WHAT BUYERS SAY" with five-star marks in warm gold. No review text was captured, so the heading and stars render alone; no testimonial copy, reviewer names, or dates are invented to fill the space.

## Licence pricing

The heading "CHOOSE YOUR LICENSE" opens the commercial section, with three capital lines beneath it: "ONE-TIME PAYMENT — Pay once, own it forever", "NO SUBSCRIPTIONS", and "LIFETIME UPDATES". Four pricing cards stand in a row on slightly lighter dark panels:

- "LITE — $0 — Get Lite"
- "REGULAR — $19 — 1 site — Buy on Marketplace"
- "PREMIUM — Sale $29, was $69 — 1 site — Buy now"
- "AGENCY — Sale $99, was $199 — Unlimited sites — Buy now"

Beneath the cards, the payment line reads: "Secure payment via Card and Marketplace". Every pricing control is static and inert; no checkout opens, no plan is selected, and hovering a card produces no recorded change.

## Questions, related themes, and closing

The heading "QUESTIONS, ANSWERED" introduces seven group headings in small capitals, rendered as headings only with no invented questions beneath them: "BUYING & ACCESS", "LICENSES & ACTIVATION", "UPDATES & SUPPORT", "MARKETPLACE PURCHASES", "SETUP", "INTEGRATIONS", and "HOW IT IS BUILT". One item, "How do I access my purchase?", renders already expanded exactly as observed, but its answer text was not captured, so the expanded area is a plain empty panel. No answer is invented, and no other item expands.

The heading "NOT THE RIGHT FIT?" introduces four related themes by name only: "Lumen", "Fable", "Elowen", and "Osric", each a plain inert label with a placeholder panel. A final huge condensed headline closes the argument: "FIND THE ONE THAT FITS YOUR PROJECT", above a wide marquee band whose two tracks drift in reverse at 36000 ms and 42000 ms linear paces, repeating the closing phrase.

## Footer

The footer keeps the near-black ground. It carries the tagline "Themes that look sharp and hold up once the site fills with real content.", a fictional address line "12 Alder Lane, Suite 4, Riverton, 76010", and the email "hello@northline.example" in small plain type. The newsletter block is headed "HEAR ABOUT THE NEW WORK FIRST", with a field placeholder "you@example.com" and a button reading "Join now"; both are static, and submitting registers nothing. The footer closes with the copyright line "© 2026 Northline Studio. All rights reserved." There is no map, no social row claimed, and no back-to-top control.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. The desktop rendered capture at 1440 by 900 recorded 1740 animation events (1030 started) on a page roughly 28145 pixels tall, and the mobile capture at 390 by 844 recorded 1604 events (1045 started) on a page roughly 43269 pixels tall, with no errors in either capture and the listing page itself rendering fully. The headline finding overturns the older reading, in which the scroll reveal timing was unresolved: demo cards and sections reveal as a pair, a 900 ms rise with cubic-bezier(0.25, 0.46, 0.45, 0.94) keyframe easing alongside a 315 ms fade with cubic-bezier(0.37, 0, 0.63, 1), staggered by delays from 0 ms to 386 ms, started over a hundred times on desktop and over seventy times on mobile. The pink ticker's base pace is 32000 ms linear and infinite, although the two rendered ticker rails reported longer width-scaled durations in the snapshot (55890 ms and 60490 ms on desktop; 41510 ms and 45370 ms on mobile), so the strip's speed, not its exact period, is the constant. Around it, the page is full of slow infinite drift: hero band tracks at 58000 ms, a specifications rail at 64000 ms, and a closing marquee band at 36000 ms and 42000 ms in reverse, all linear. Screenshot panels arrive with a 500 ms picture-in ease while their blurred previews fade out over 300 ms after a 500 ms delay. Numeric figures roll as odometer reels over 1500 ms with cubic-bezier(0.22, 1, 0.36, 1), staggered by 90 ms. On desktop only, parallax layers and paired screenshot columns ease their translation over 520 ms with cubic-bezier(0.25, 0.9, 0.28, 1) as the page scrolls; no such translation started on mobile. Small rolling-blur label effects of 277.2 ms started on mobile. The dark-scheme toggle, tab panels, and checkout were not operated, so they stay inert, and no hover timing beyond the observed link underline is claimed.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Pink ticker strip scrolling leftwards | Continuous from page load | Pink ticker strip at the bottom of the hero | Headlines scroll continuously leftwards, slow and steady, looping without pause; the visible text changes as it moves | 32000 ms base pace per pass, width-scaled on the rendered rails | 0 ms | linear | ticker-scroll |
| Demo cards and sections revealing | Scroll into viewport | Demo cards, section heads, and page sections | Rise into place while fading in, as a paired reveal, staggered across neighbouring items | 900 ms rise, 315 ms fade | 0–386 ms stagger | cubic-bezier(0.25, 0.46, 0.45, 0.94) rise, cubic-bezier(0.37, 0, 0.63, 1) fade | reveal-rise, reveal-fade |
| Screenshot panels arriving | Scroll into viewport | Hero frame, demo images, and feature images | Panels settle in with a short ease while their blurred previews fade out behind them | 500 ms picture-in, 300 ms preview fade-out | 0 ms, then 500 ms for the preview | ease | picture-in, preview-out |
| Hero band drift | Load, continuous | Broad band tracks behind the hero | Bands drift very slowly across the dark ground, one track running in reverse, looping infinitely | 58000 ms per pass | negative offsets so tracks start mid-drift | linear | band-run |
| Specifications rail drift | Load, continuous | Specifications rail | Repeated specification labels drift slowly sideways, looping infinitely | 64000 ms per pass | 0 ms | linear | rail-drift |
| Closing marquee drift | Load, continuous | Marquee band under the closing headline | Two tracks repeat the closing phrase drifting in reverse, looping infinitely | 36000 ms and 42000 ms per pass | 0 ms | linear | marquee-drift |
| Odometer number roll | Scroll into viewport | Statistics and proof figures | Digit reels roll to their final values, staggered reel by reel, then rest | 1500 ms | 90 ms per reel | cubic-bezier(0.22, 1, 0.36, 1) | not recorded |
| Desktop parallax translation | Scroll, desktop only | Parallax layers and paired screenshot columns | Layers ease their sideways or vertical translation as the page scrolls; nothing of the kind started on mobile | 520 ms | 0 ms | cubic-bezier(0.25, 0.9, 0.28, 1) | not recorded |
| Rolling-blur labels | Scroll, mobile | Small rolling labels | Labels roll with a brief blur as they change | 277.2 ms | 0 ms | linear | roll-blur |
| Live preview link underline | Hover | "Live preview" links on demo cards | An underline appears under the link text, fast, under half a second | not recorded | not recorded | not recorded | not recorded |
| Pricing & Plans button hover | Hover | "Pricing & Plans" button | No visible change observed across two hovers; the button rests as drawn | not recorded | not recorded | not recorded | not recorded |
| Dark-scheme toggle | Activation | "Show the dark scheme" toggle | The switch was seen but never operated, so its result is unverified; it renders inert and changes nothing | not recorded | not recorded | not recorded | not recorded |
| Audience tab selection | Activation | "Big magazines" tab row | Only the active state moves; no panel body exists to reveal | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the ticker strip, hero bands, specifications rail, and closing marquee rest static with their text readable in place, reveals and odometer rolls land instantly on their final state, and parallax translation is removed.

## Responsive

Responsive behaviour was verified only at the two captured sizes, 1440 by 900 and 390 by 844, so no breakpoint values are claimed, even though the page describes itself as mobile first in its own specifications. The build keeps a single-column flow that holds up at narrow widths: the NOVARA wordmark and the huge condensed headings scale down while staying bold and capitalised; the announcement bar and navigation wrap into stacked rows without hiding any item; the hero buttons, version line, and social proof stack in reading order; the pink ticker keeps scrolling full width; the specifications grid and badge row wrap into fewer columns; the demo cards stack one per row with the placeholder panel above its description; the tab row wraps; the statistics band wraps into two columns; the performance bars keep their labels and final widths; the nineteen feature headlines stack at reduced size; the four pricing cards stack vertically; and the footer, newsletter field, and copyright line stack above one another. Nothing exists at one size that is absent at the other, and no content is hidden on narrow screens.

## What does not exist

- No cookie banner, consent prompt, welcome-offer modal, floating purchase card, popup, or chat widget anywhere.
- No live demo behind any "Live preview" link, and no demo content of any kind; the cards are names, captured descriptions, and placeholder panels only.
- No checkout, sign-in, sign-up, documentation, changelog, or newsletter submission behaviour; every such control is inert.
- No working dark-scheme switch; the toggle is seen, labelled, and inert.
- No invented demo descriptions for FEATURE, MARGIN, SOLO, MORNING, or PLAIN, and the SIGNAL and TEMPO descriptions stay cut off with their ellipses.
- No tab panel bodies, no review text or reviewer names, and no answer text inside the one expanded question panel.
- No sliding carousel for the nineteen feature headlines; they stack.
- No live performance test, and no hover effect beyond the recorded link underline; the only number motion is the recorded odometer roll.
- No video or audio element; all imagery is labelled placeholder panels.
- No further hex colours beyond the measured pinks, and no proprietary typeface names.

## Build

Build one long dark page in the exact section order above: announcement bar, navigation, hero with eyebrow labels, heading, two inert buttons, version line, social proof, giant NOVARA wordmark, and large screenshot placeholder; the pink ticker strip looping leftwards at 32000 ms per pass, linear, infinite; the fifteen-line specifications grid and six badges; READY-MADE SITES with its four feature lines and sixteen demo cards in two columns; the six standalone feature headings; the audience tab row with "Big magazines" active and no panel body; the four-figure statistics band resting at final values; the dark-scheme panel with its inert toggle; the FAST BY DESIGN comparison bars at final widths with seven metric lines; the options heading and line; the nineteen stacked feature headlines in order; YOUR HUB figures; WHAT BUYERS SAY with star marks only; CHOOSE YOUR LICENSE with four inert pricing cards and the payment line; QUESTIONS, ANSWERED with seven group headings and one expanded empty panel; NOT THE RIGHT FIT? with four related-theme names; the closing headline; and the footer with tagline, fictional address, example email, static newsletter controls, and copyright line. Use the three measured pinks exactly as given and colour words for everything else. Set the wordmark and headings in a bold condensed capital sans-serif, body copy in a small plain sans-serif, and labels in small capitals. Render every image area as a labelled placeholder panel in a flat dark tone. Implement only the recorded motion from the table — the paired 900 ms and 315 ms staggered reveal, 500 ms picture-in with 300 ms preview fade-out, the slow linear drifts, the 1500 ms odometer roll, and desktop-only 520 ms parallax — keep every unrecorded element settled in its final visible state, and honour reduced motion by resting all drift static and landing reveals instantly.

## Verify

Check that the announcement bar, navigation, and hero appear in order with the eyebrow labels, heading, two buttons, version line, "3,500+" social proof, rating line, giant NOVARA wordmark, and screenshot placeholder; that the pink ticker scrolls leftwards continuously at the recorded pace and never pauses; that all fifteen specification lines and six badges are present; that READY-MADE SITES carries its four feature lines and sixteen demo cards, ten live with underlined-on-hover preview links and six marked SOON, with the cut-off descriptions kept cut off and the missing ones honestly empty; that the six feature headings, the tab row with "Big magazines" active and no panel, the four statistics rolling to their final values, the inert dark-scheme toggle, the 40% against 95% performance bars with seven metric lines, and the options lines follow in order; that all nineteen feature headlines appear stacked in the given order; and that YOUR HUB, the star-only reviews heading, the four pricing cards with the payment line, the seven question groups with one expanded empty panel, the four related themes, the closing headline, and the footer with its example email and static newsletter close the page. Confirm no banner, modal, floating card, demo content, checkout, working toggle, invented copy, extra hex colour, or unrecorded animation appears anywhere.
