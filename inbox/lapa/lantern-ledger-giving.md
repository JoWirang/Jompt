---
title: Lantern Ledger
sourceUrl: https://kindsight.io/
siteType: SaaS Landing
author: tole
tags: nonprofit, fundraising-intelligence, logo-marquee, serif-display, scroll-reveal
---

# Lantern Ledger

## Role

You are a front-end developer building a one-page marketing site for Lantern Ledger, a fictional fundraising-intelligence platform that helps nonprofit teams find likely donors, understand giving capacity, and plan outreach with confidence. The page is a long, editorial landing page: a fixed top bar, a dark olive hero with a large serif headline and a dashboard panel, a continuously sliding strip of organisation names, a three-item feature row about finding people and organisations, a four-item platform row, a wealth-insight product section with three metrics, a product section with tab-like controls, a three-item donor-finding row, a four-statistic band, a large-numbers band, three case-study tiles, three fundraiser quote panels, a closing call-to-action, and a footer with a newsletter entry and link columns. Below the landing sections sits an about block with a deep red-brown hero, a purpose statement, a four-value row, six counters, eight leadership portraits, an awards row, and a closing invitation. Everything named on the page is invented for this build: the company, the products, the organisations, the leaders, the fundraisers, the statistics, the awards, and every line of copy. Add nothing beyond this specification: no pricing table, no blog index, no login form, no chat widget, and no banner of any kind.

## Goal

One self-contained page that feels like a warm printed annual report crossed with a modern software site: deep olive green panels, pale lime highlights, bright orange calls to action, cream and off-white reading sections, and one deep red-brown chapter for the about story. Headlines are large, elegant serif with occasional italic accent words; small uppercase sans-serif labels sit above sections like printed kickers; body copy is a clean grotesque sans; occasional bold near-black callout lines break up the text. Motion is calm and measured: sections fade and rise into place as they enter the viewport, one horizontal track glides sideways in repeated six-second linear passes, small arrow glyphs rotate on hover, buttons and navigation links ease their colours, and the mobile menu panel slides in. Every duration in this prompt was confirmed in rendered observation; anything not recorded stays still or changes state plainly. All photography, dashboards, portraits, and logos are labelled placeholder boxes — nothing external is loaded, no audio plays, and no real brand, organisation, or person is referenced anywhere.

## Rules

- Use only the fictional company, products, organisations, people, statistics, awards, and copy written in this prompt. Never substitute a real platform, nonprofit, university, museum, or person.
- Keep the palette to the nine measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Tones not in that list are described in words only and mixed from the measured colours at partial opacity, or carried by label text alone.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for a hero entrance, a dropdown menu, a tab switch, a counter count-up, or a page loader.
- Respect reduced-motion preferences: when reduced motion is requested, every section rests fully visible in its final position, the sliding track rests still with its items readable in a scrollable row, and every transition in the motion table is removed.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@lanternledger.example and the newsletter link points to news@lanternledger.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: dashboard showing donor segments and giving capacity".
- No banner, popup, newsletter prompt, award badge overlay, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, in any language, and no small floating consent icon either.
- The newsletter entry in the footer is a plain link with an inert labelled field shape; it is never a working form, and there is no form anywhere on the page.
- Buttons are inert labelled controls; they do not submit, sign anyone in, or link to any real service.

# Replica Specification

## §1 Palette and type

Measured colours, and only these nine hex values:

- Dark olive #24280f: the hero ground, the footer ground, and the deepest panel colour.
- Olive #3d4128: raised panels and card grounds on the dark sections, and secondary dark bands.
- Sage #aab569: quiet accents, rules, and muted highlights on light and dark ground alike.
- Pale lime #e1f079: the loud highlight — kicker labels on dark ground, highlighted words, active states, and small sticker-like accents.
- Bright orange #ff6900: primary call-to-action buttons and the warmest accent details.
- Cream #f9f5f1: the main light section ground and card faces on light sections.
- Pale lime-cream #ebf0c8: tinted bands behind statistics and quiet feature panels.
- Deep red-brown #531717: the about block's hero ground and its chapter accents.
- Near-black ink #0e0f0a: body text, bold callout lines, and outlines on light ground.

White, soft peach, and any mid green beyond the sage above are not carried by measured hex values in this list: render them by mixing cream and pale lime-cream at partial opacity, or let them appear only inside placeholder label text. Never introduce a white, peach, or extra green hex value. Corners are gently rounded on cards and panels; buttons are fully rounded pills. Shadows are soft and low, described in words and mixed from dark olive at partial opacity — never a new hex.

Typography by character only, never by name. Display headlines use a large, elegant serif with high contrast between thick and thin strokes, tight leading, and occasional italic accent words set in the same serif. Section kickers, navigation, buttons, and labels use a clean grotesque sans-serif, with kickers small, uppercase, and letterspaced. Body copy is the same grotesque sans at a comfortable reading size. Bold callout lines are the grotesque sans at heavy weight in near-black ink, larger than body text. Statistics figures use the serif display face at very large sizes. Nothing is set in a monospace or handwritten face anywhere.

## Header

A fixed top bar sits over the page with the wordmark "Lantern Ledger" on the left in the grotesque sans, preceded by a small lantern mark drawn with simple shapes or a labelled placeholder disc. To the right, four navigation links in a row — "Products", "Solutions", "Resources", and "Company" — followed by a quiet "Sign in" link and a bright orange pill button reading "Get a demo". The bar stays pinned while the page scrolls beneath it; that is a layout behaviour, not a timed animation. Navigation link colour eases over 300 ms ease-in-out on hover, confirmed in rendered observation at both observed sizes, and the demo button's background and text colours ease over the same 300 ms ease-in-out. Hovering the "Company" item may open a simple dropdown list of three invented links — "Our story", "Careers", and "Press" — but no opening duration was recorded, so the list appears plainly with no invented fade or slide timing, and it must also open by keyboard focus. At the observed mobile size the header instead shows a burger button at the top right; tapping it slides the navigation panel in, its width and right offset transitioning over 300 ms ease-in-out, with the burger's line spans transforming over the same 300 ms ease-in-out, all confirmed in rendered observation. The opened mobile panel is a plain stacked list of the same links plus sign-in and the demo button.

## Hero

The hero fills the first screen on the dark olive ground. A small uppercase pale lime kicker reads "Fundraising intelligence for mission-driven teams". Below it, the serif headline reads "See the generosity already around you." with the word "generosity" in italic pale lime. A short supporting paragraph in cream explains, in invented words, that Lantern Ledger joins donor history, wealth signals, and engagement data into one clear picture, so small teams can spend their hours on relationships instead of spreadsheets. Two buttons follow: a bright orange pill reading "Book a demo" and an outlined cream pill reading "Explore the platform", both inert, both easing background and text colour over 300 ms ease-in-out on hover. To the right, or below on narrow screens, a large rounded dashboard panel holds a labelled placeholder: "Placeholder: dashboard with donor segments, capacity scores, and a giving-trend chart". Small pale lime and sage accent shapes — arcs, dots, and a thin rule — decorate the olive ground without covering text. No entrance timing was recorded for the hero, so every hero element rests in its final position on load; do not invent a loader, a headline reveal, or a dashboard float.

## Organisation strip

Directly under the hero, on cream, a centred serif heading reads "Carrying good missions further, together." Above it a small uppercase kicker reads "Trusted by teams like these". Below, a horizontal track of twelve invented organisation names glides continuously sideways: "Harbourlight Foundation", "Northfield University", "The Willow Museum", "Bright Harvest Alliance", "Cedar Trust", "Aurora Opera House", "Little Lanterns Fund", "Stonebridge Hospital", "The Paper Garden", "Meridian Relief", "Alder & Pine Society", and "Westbrook College". Each name sits in its own quiet panel as a wordmark-style label, since no real logos exist in this build. The track translates sideways in repeated passes of 6000 ms, linear, each pass beginning as the previous ends, so the row drifts at a constant speed with no easing and no pause; this was confirmed repeatedly in rendered observation at both observed sizes, with the track's horizontal offset changing continuously throughout. Duplicate the list inside the track so the loop never shows a gap. Under reduced motion the track rests still and the row becomes manually scrollable. The strip section itself fades and rises into place on scroll like the other sections, over 600 ms ease.

## Finding people and organisations

A cream section opens with the kicker "Start with who" and the serif heading "Find the people already close to your cause." A short paragraph explains, in invented words, that the platform surfaces supporters hidden in plain sight — lapsed donors, event guests, volunteers, and friends of friends. Three feature cards follow in a row, each a rounded cream panel with a sage rule, a labelled illustration placeholder at the top, a bold title, and two or three lines of invented description. The three cards, in order, are: "Uncover hidden supporters", about matching engagement signals against giving history; "Map whole households", about seeing partners and family foundations as one picture; and "Spot rising champions", about flagging modest donors whose capacity and enthusiasm are both climbing. Each card carries a small circular arrow glyph at its foot; on hover the arrow rotates forty-five degrees over 300 ms ease-in-out, confirmed in rendered observation. The cards fade and rise on scroll over 600 ms ease, with some article-style cards carrying a 100 ms delay before the same 600 ms ease begins.

## Platform row

A pale lime-cream band opens with the kicker "The heavy lifting, handled" and the serif heading "One platform doing the quiet work." Four items follow in a row, each with a numbered sage badge, a bold title, and a short invented description: "Clean your data automatically", about deduplicating records and repairing addresses; "Score every record nightly", about capacity, affinity, and readiness refreshed while the team sleeps; "Sync with your CRM", about two-way updates with the tools a team already uses, named generically and never by brand; and "Alert the right fundraiser", about gentle notifications when a supporter gives, moves, or engages. A bold near-black callout line closes the band: "Your team keeps the relationships. The platform keeps the lists." No interaction timing beyond the shared scroll reveal was recorded here; the items are otherwise static, and their arrows, if shown, use the same recorded 300 ms ease-in-out rotation on hover.

## Wealth insight section

An olive section opens with the pale lime kicker "Wealth insight" and the cream serif heading "Know what a gift could look like." A paragraph explains, in invented words, how public filings, property signals, and philanthropic history combine into a respectful capacity estimate — never a guess about a person's worth, always a planning aid. A wide labelled placeholder panel shows "Placeholder: capacity profile with giving range, affinity signals, and recent gifts". Three metric panels follow in a row, each with a large serif figure and a small caption, all figures invented for this build: "3.2×" for the average lift in qualified prospects, "41%" for the share of major gifts that began as small monthly donations, and "12 hrs" saved per fundraiser each week. The figures are plain present data: no count-up timing was recorded, so they never animate from zero. The section and its panels fade and rise on scroll over 600 ms ease.

## Products section

A cream section opens with the kicker "The suite" and the serif heading "Three tools, one clear view." A row of three tab-like controls — "Lantern Platform", "Beacon", and "Compass" — sits above a large panel. The first tab rests active with a pale lime highlight. The panel shows a bold title, two short invented paragraphs, a short list of three invented capabilities, and a labelled placeholder screenshot. Lantern Platform is the everyday donor-intelligence workspace; Beacon is the wealth-screening and capacity-modelling tool; Compass is the planning and portfolio tool for major-gift officers. Switching tabs changes the panel content plainly: no tab transition duration was recorded, so invent none — no crossfade, no slide. The controls remain keyboard operable, and the active state is conveyed by more than colour alone. Small arrow glyphs on the capability list rotate forty-five degrees over 300 ms ease-in-out on hover, as recorded elsewhere on the page.

## Finding donors row

A second cream section, separated by a sage rule, opens with the kicker "Grow the circle" and the serif heading "New donors, found with care." Three items follow, each a rounded panel with a labelled photo placeholder, a bold title, and invented description: "Lookalike audiences, minus the creepiness", about modelling from consenting supporters only; "Community mapping", about seeing which neighbourhoods, campuses, and workplaces already lean toward the mission; and "Warm introductions", about surfacing shared connections a board member can honestly make. The photo placeholders are labelled with what belongs there, for example "Placeholder: photograph of volunteers packing food parcels". The panels fade and rise on scroll over 600 ms ease; nothing else moves.

## Statistics band

A dark olive band carries four statistic panels in a row, each with a large pale lime serif figure and a cream caption, every figure invented for this build: "9 of 10" for the share of partner teams that renew after year one, "28k" for fundraisers using the platform each month, "140+" for partner organisations feeding shared insight, and "6 yrs" as the longest-running customer relationship. Above the figures a small uppercase kicker reads "By the numbers". The figures rest present and still — no counter animation was recorded — and the band fades and rises into place over 600 ms ease as it enters the viewport.

## Large numbers section

A pale lime-cream section opens with the serif heading "Small team. Outsized reach." and a paragraph about how a two-person development office can work a portfolio that once needed ten. Four metric panels follow, larger and airier than the statistics band, each an invented figure with a caption: "£4.6m" in newly identified capacity for a mid-sized charity in its first quarter — written as a plain invented figure with no currency claim beyond the label — "2,300" dormant records reactivated, "17" first-time major gifts traced to a single screening, and "58%" less time spent building lists by hand. A bold callout line closes the section: "The numbers are big because the missions are." No count-up, chart animation, or hover timing was recorded here; the panels use only the shared 600 ms ease scroll reveal.

## Case studies

A cream section opens with the kicker "Stories" and the serif heading "Proof from the field." Three case-study tiles follow in a row. Each tile is a rounded panel with a labelled photograph placeholder at the top, a small uppercase sector label, a bold invented headline, and two lines of invented summary. The three tiles, in order, are: a university tile, "A reunion year that gave back", about alumni segments rebuilt before a milestone weekend; a food-security tile, "From food parcels to monthly givers", about converting one-time crisis donors into steady supporters; and an arts tile, "Filling the hall, funding the future", about subscribers whose capacity had quietly outgrown their ticket history. Each tile carries the circular arrow glyph that rotates forty-five degrees over 300 ms ease-in-out on hover, and each tile's photograph placeholder and text fade and rise on scroll over 600 ms ease. The tiles are inert; they open nothing.

## Fundraiser quotes

An olive section opens with the pale lime kicker "In their words" and the cream serif heading "Fundraisers, on the record." Three quote panels follow, each a rounded olive panel with a large serif quotation in invented words, a fictional name, and a fictional role. The three voices are: "Maya Hartley, Director of Development", saying the platform found her next ten major donors inside a list she had owned for years; "Tomás Rivera, Major Gifts Officer", saying he walks into meetings knowing which conversation to have first; and "Grace Okafor, Head of Fundraising", saying her small team finally plans a year ahead instead of a week. A small labelled portrait placeholder sits beside each name. The panels fade and rise on scroll over 600 ms ease, one testimonial-style panel among them confirmed in rendered observation doing exactly that. No carousel, rotation, or auto-advance timing was recorded; all three quotes rest visible together.

## Closing call-to-action

A cream section centres a large serif heading: "Ready to light the way for your mission?" A short supporting line invites the visitor to see their own supporter file with fresh eyes. Below it, a large bright orange pill button reading "Book a demo" and a quiet outlined pill reading "Talk to our team", both inert, both easing background and text colour over 300 ms ease-in-out on hover, confirmed in rendered observation for the large button style. The whole block fades and rises on scroll over 600 ms ease. Nothing else appears here — no countdown, no form, no chat prompt.

## Footer

The footer sits on dark olive under a sage rule. On the left, the wordmark and lantern mark repeat with a one-line invented tagline: "Clear sight for generous missions." A newsletter entry follows: a short line inviting one thoughtful email a month, an inert labelled field shape reading "Email address", and a pale lime pill labelled "Subscribe" pointing to news@lanternledger.example; it is a link, never a working form, and nothing can be typed or submitted. Four link columns follow, headed "Products", "Who we serve", "Resources", and "Company", each with four short invented inert links such as "Platform overview", "Universities", "Guides", and "Careers". Footer link colour eases over 300 ms ease-in-out on hover, matching the recorded navigation behaviour. A small-print row carries an invented copyright line for the fictional company, plus inert "Privacy", "Terms", and "Accessibility" anchors and two social links labelled "LinkedIn" and "Instagram" pointing to .example addresses. No consent banner, floating consent icon, or settings popup is built, whatever the link labels say.

## About block

Below the landing sections — or, if the page is split, as the linked about view — an about block opens on the deep red-brown ground with the kicker "About us" and the large cream serif heading "The Lantern Ledger story." A purpose section follows on cream: the heading "Our purpose." above a short invented mission statement about helping good causes see their supporters clearly and treat every donor with respect. A values row presents four values as large serif words with a line each: "Warm", "Open", "Curious", and "Steady", each with an invented sentence about how the team works. A numbers section headed "We're proud of the tally." carries six counters as still invented figures with captions: "30+ years" of combined fundraising experience, "9 of 10" partner teams renewing, "28k users" each month, "5+ years" as a top-rated fictional solution, "140+ partners" sharing insight, and "100+ scores and models" refreshed nightly. A leadership section headed "Our leadership" shows eight portrait placeholders with fictional names and roles: "Eleanor Vance — Chief Executive", "Marcus Reid — Chief Technology Officer", "Priya Nair — Chief Product Officer", "Jonas Lindqvist — Chief Revenue Officer", "Amara Diallo — VP Engineering", "Felix Wagner — VP Customer Success", "Rosa Jiménez — VP People", and "Henry Cho — Chief Financial Officer". An awards row lists four invented honours as quiet text panels: "Fastest Implementation, Winter 2026", "Platinum Education Partner, 2026", "Customer Service Excellence, 2025", and "Data Standards Champion, 2024–2025". The block closes on deep red-brown with the heading "Join our mission." and an inert orange pill reading "See open roles". The about block shares the landing page's scroll reveal — sections fading and rising over 600 ms ease — and no other motion timing is claimed for it; its counters never count up.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Delay | Easing | Keyframes / notes | Status |
|---|---|---|---|---|---|---|---|
| Scroll into view | Section headings, cards, articles, picture panels, quote panels, closing block | Fade from transparent while rising 100 px into final position | 600 ms | 0 ms | ease | Opacity and transform transition together; confirmed repeatedly in rendered observation at both observed sizes | Rendered |
| Scroll into view | Some article-style cards | Same fade-and-rise, beginning after a short pause | 600 ms | 100 ms | ease | Confirmed in rendered observation at both observed sizes | Rendered |
| Continuous | Organisation-name track | Track translates sideways at constant speed in repeated passes, each pass starting as the last ends | 6000 ms per pass | 0 ms | linear | Horizontal offset changed continuously throughout observation at both sizes; duplicate the list so no gap shows | Rendered |
| Hover | Circular arrow glyphs on cards and tiles | Arrow rotates forty-five degrees | 300 ms | 0 ms | ease-in-out | Transform transition on the glyph; confirmed in rendered observation at both sizes | Rendered |
| Hover | Primary, secondary, and large buttons | Background colour and text colour ease | 300 ms | 0 ms | ease-in-out | Confirmed in rendered observation at both sizes | Rendered |
| Hover | Navigation and footer links | Text colour eases | 300 ms | 0 ms | ease-in-out | Confirmed in rendered observation at both sizes | Rendered |
| Click | Mobile burger button and navigation panel | Panel width and right offset transition as it slides in; burger lines transform | 300 ms | 0 ms | ease-in-out | Confirmed in rendered observation at the mobile size | Rendered |
| Hover / focus | Company dropdown list | List appears | not recorded | not recorded | not recorded | Opening observed; no duration recorded, so appear plainly | Not recorded |
| Click | Product tab controls | Panel content swaps | not recorded | not recorded | not recorded | Invent no crossfade or slide | Not recorded |
| Load | Hero, headline, dashboard panel | Rest in final position | not recorded | not recorded | not recorded | No loader or entrance timing recorded; a brief blank screen on reload is not built | Not recorded |
| Scroll into view | Statistic and counter figures | Figures rest present | not recorded | not recorded | not recorded | No count-up timing recorded; never animate from zero | Not recorded |
| Continuous | Quote panels | All three rest visible together | not recorded | not recorded | not recorded | No carousel or auto-advance recorded | Not recorded |

Inspection-only values that must not be built: a one-second ripple loader animation whose element never appears on the page, an unused sideways-scroll keyframe definition that no element references, and a cluster of small 100–250 ms transitions on accordion, agenda, and form controls that were never observed in use. Do not add a loader, and do not borrow those values for any element above; the organisation track uses only its rendered 6000 ms linear passes.

## Responsive

Only two viewport sizes were observed for this specification: a desktop size of 1440 by 900 and a mobile size of 390 by 844. Claim nothing beyond those two. At the desktop size the layout is as described: fixed header with full navigation, two-column hero, twelve-name sliding strip, three- and four-item rows, three product tabs, statistics in rows of four, three case-study tiles, three quote panels, four footer link columns, and the about block with eight portraits in a grid. At the mobile size the page grows much taller: stack every multi-column region into a single column, keep the fixed header with a burger button at the top right whose panel slides in over 300 ms ease-in-out, let the dashboard placeholder sit below the hero text at full width, keep the organisation track gliding in its 6000 ms linear passes or resting scrollable under reduced motion, stack statistics two-by-two or singly, and keep tap targets comfortably large. The scroll reveal — 600 ms ease fade-and-rise, some cards delayed 100 ms — and the 300 ms ease-in-out hover easings were confirmed at both sizes. No intermediate breakpoints or tablet layout were verified, so do not present any as observed; simple fluid stacking between the two observed sizes is a build convenience, not a claim.

## What does not exist

- No consent or cookie banner, popup, or floating consent icon, in any language.
- No working newsletter form, email submission, login, or any form at all; the newsletter entry is an inert link with a labelled field shape.
- No pricing table, plan comparison, checkout, account area, or demo-booking flow behind the buttons.
- No blog index, news section, or careers listing beyond the inert footer and about links.
- No page loader, intro sequence, autoplaying video, audio, or scroll-jacking.
- No counter count-ups, chart animations, quote carousel, or tab transition effects.
- No real brand names, organisation names, product names, leader names, statistics, awards, or copy from any existing company; everything is fictional and written for this build.
- No chat widget, award badge overlay, countdown timer, or exit-intent prompt.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no scripts loaded from elsewhere, and no network calls of any kind. Use generic font stacks chosen by character — an elegant high-contrast serif for display headlines and figures, a clean grotesque sans for labels, navigation, buttons, and body. Draw the lantern mark, arrow glyphs, badges, and accent shapes with inline shapes or labelled placeholder discs. Every photograph, portrait, dashboard, and organisation wordmark is a labelled placeholder box using only the nine measured colours at full or partial opacity. The scroll reveal, the sliding track, the arrow rotation, the button and link colour easings, and the mobile menu slide use exactly the durations in the motion table; everything marked not recorded changes state plainly or rests still. Sections must remain fully readable if the reveal never fires, and the page must read coherently with motion disabled and the track resting still. Links point only to in-page anchors or .example addresses.

## Verify

- Check that the only hex values anywhere in the build are the nine listed in the palette section.
- Check that sections fade and rise 100 px over exactly 600 ms ease on entering the viewport, with only the article-style cards delayed by 100 ms.
- Check that the organisation track translates in repeated 6000 ms linear passes with no gap, and rests still and scrollable under reduced motion.
- Check that arrow glyphs rotate forty-five degrees over 300 ms ease-in-out, buttons and links ease colour over 300 ms ease-in-out, and the mobile menu slides over 300 ms ease-in-out, with no other invented durations anywhere.
- Check that no banner, popup, working form, loader, video, audio, counter animation, or chat widget exists in the build.
- Check that every name, organisation, statistic, award, and line of copy is the fictional one written in this prompt, and that the only email addresses end in .example.
- Check the layout at 1440 by 900 and at 390 by 844, and make no claim about any other size.
- Check that all placeholder boxes carry descriptive labels and that the page reads coherently with placeholders unfilled.
