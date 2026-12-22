---
title: Vaultmesh — Digital Asset Infrastructure for Banks
sourceUrl: https://cosmos.network/
siteType: Finance
author: agot
tags: dark banking infrastructure, pill buttons, scrolling ticker bar, gradient flow cards, mono labels
---

# Vaultmesh — Digital Asset Infrastructure for Banks

## Role

You are a senior front-end engineer building a single-page marketing site for Vaultmesh, a fictional infrastructure provider that helps banks and credit unions issue tokenised deposits, connect to other financial networks, and launch digital-asset products without replacing their existing core. The mood is black, quiet, and institutional: a near-black ground, white type, hairline grey borders, pill buttons that invert on hover, mono-spaced labels, a scrolling ticker bar, and slow gradient light flowing through diagram cards. You care about exact measured motion, honest labelling of which timings were recorded in a rendered browser session and which were read from served code, and never inventing a state the reference does not have.

## Goal

Build one self-contained page that recreates the reference homepage structure and behaviour: a fixed header with three dropdown groups, plain links, and a demo pill; a full-viewport hero with a headline, one supporting sentence, a demo button, and a four-stat row; a modernise section with a product card, three capability lines, and a bridge link; an institutions section with four case-study cards; a benefits section with four selectable topics; a closing call to action; a news section with three article cards; an organisations strip with two panels and social links; a newsletter row; a large footer link grid with a legal paragraph; and a closing full-height panel with a three-line headline, a scrolling ticker bar, and a close-or-scroll prompt. All copy, names, institutions, statistics, and links in your build are invented for Vaultmesh. Every logo, portrait, diagram, and screenshot is a labelled placeholder panel or a locally drawn interface mock, never a copied or hotlinked asset.

## Rules

- Invent every word of visible copy. Do not reuse any real brand name, product name, institution name, person name, place name, slogan, statistic, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder boxes with short text labels for every logo and diagram. Product panels are drawn locally with invented account names, invented values, and generic patterns such as a deposit row or a transfer route; they must not imitate a real third-party product surface.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence; for example, write to hello@vaultmesh.example for a briefing pack. Write every amount in words, with no currency symbol and no currency code anywhere on the page, and include no telephone number anywhere. Statistics are invented plain numerals with their units explained in words.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, and easing curves. Rows labelled Rendered were recorded while a headless browser loaded the page, waited, hovered links and buttons, and scrolled in steps, recording the animations the browser actually started. Rows labelled CSS-measured were read from served code and were not triggered in that session, so implement them faithfully and label them untriggered in your own notes. Script chunk grep found no usable duration or easing literals for this homepage, so no JS-measured row is claimed.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML of about three hundred and ninety-six kilobytes, two stylesheets totalling about one hundred and fifty-one kilobytes, and twenty script chunks totalling about two point four megabytes, plus a rendered capture session. A capture variant that committed early, waited six seconds, hovered fourteen controls, and scrolled in sixteen steps recorded thirty-two animation events. Three of those events were the same three-hundred-millisecond pill transition reported with fractional durations near two, two hundred and ninety-eight, and three hundred milliseconds, which are reporting artefacts of one real transition and are counted once in section 8A, leaving twenty-nine genuine events. Desktop page height was about seven thousand eight hundred and ninety-one pixels at a nineteen-twenty by one-thousand viewport, with sixteen images, one canvas element, and one video element. The mobile pass at three hundred and ninety by eight hundred and forty-four reported no horizontal overflow, but its headline measurement was empty because the page had not finished rendering when it was read, so no mobile headline size is claimed anywhere in this specification. No form was submitted and no dropdown item was followed.
- The served homepage contains one video element, muted and looping, rendered full-viewport at nineteen-twenty by one thousand on desktop, and one canvas element belonging to a particle layer over the hero. Reproduce both as a locally drawn animated placeholder panel with a caption, never as copied media, and keep the headline readable above it.
- Reduced motion is a first-class requirement. The served stylesheet already contains four reduced-motion blocks, including one that removes the sheet entrance animation entirely, so the fallbacks in section 8A extend a real pattern.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. The benefits selector, newsletter row, and every call to action are locally interactive only with invented data; nothing is sent anywhere.

# Replica Specification

## §1 Palette and type

The palette is a restrained black-and-grey system with two cool signal colours used sparingly inside diagrams. Use these exact values, counted from the served stylesheet:

- Ground: #000000, recorded rendered as the body background, with raised panels at #121416, #181A1C, and #1E1F20, the most frequent colour in the served CSS.
- Panel edge: #323536 and #37383A, hairline borders and dividers.
- Text: #FFFFFF for headlines and body copy as recorded rendered, softening through #F1F4F4, #E3ECEE, #CFDADC, and #B9C4C6 for secondary text, down to #808080 and #4D4D4D for muted labels.
- Signal blue: #40B3FF, used for links, diagram routes, and active states.
- Signal green: #22E2A8, used for positive states inside panels.
- Warm alert tint: #FF8A80, rare, for warning marks inside mocks only.
- Pale grounds for light cards: #F6F6F6 and #E1E1E1.

Type pairs a clean geometric sans for headlines and body with a mono companion for labels, stats, and ticker text. Do not load any real font file; use a neutral system sans stack and a system mono stack, and keep the measured sizes. Recorded rendered on desktop, the hero headline measured sixty pixels at line height sixty-eight, weight four hundred, in white; the first section headline measured thirty-two pixels at line height thirty-eight point four; body text measured sixteen pixels at line height twenty-four. Pill buttons carry text from twelve pixels on small screens to sixteen pixels on large, at heights of thirty-four pixels rising to forty-two pixels. Labels are uppercase mono with wide tracking; headlines are sentence case and left aligned.

## §2 Header and ticker bar

The header is fixed to the top, full width, black, and sits below a slim ticker bar whose height is carried in a custom property so the header offset follows it. On the left, a wordmark placeholder. In the middle, three dropdown groups, each a button with a chevron opening a small panel of two invented links, followed by plain links for ecosystem, careers, about, and partners, all invented labels in your build. On the right, a black pill demo button with white text that inverts to white with black text on hover, using the three-hundred-millisecond transition in section 8A, with its arrow glyph filling to match. The header background cross-fades over two hundred milliseconds when its theme state changes. The ticker bar carries a repeating line of invented network statistics and an invitation to explore, scrolling on the twenty-eight-second linear loop in section 8A, duplicated so the loop is seamless. On mobile the navigation collapses behind a menu button; the sheet that opens uses the entrance timing in section 8A.

## §3 Hero

The hero fills the viewport over the animated placeholder panel and particle canvas described in the rules, with a dark tint so white type stays legible. A small mono eyebrow names the two invented organisations behind the platform. The headline is one sentence about digital-asset infrastructure for banks, set at sixty pixels, followed by one supporting sentence naming deposit growth, core modernisation, instant payments, new products, and automated operations in invented wording. A demo pill button follows. Beneath, a four-stat row shows invented figures for connected networks, assets secured, accounts, and years of resilience, each a large numeral with a small label, amounts written in words where a unit is needed. Hero content fades in late on the delayed six-hundred-millisecond animation in section 8A, starting three seconds after load and holding its final state; keep the text present in the document from the start so the delay never hides content from assistive technology, and remove the delay entirely under reduced motion.

## §4 Modernise and product card

The modernise section opens with a thirty-two-pixel headline about updating a bank without breaking it. A large product card follows, naming an invented deposit-core product, with one sentence describing a side-core that integrates with existing cores and payment engines, then three capability lines covering programmable balance-sheet items, digital-asset accounts for customers, and launching new products from the same primitives, all in invented wording. Inside or beside the card, a locally drawn diagram shows invented account rows and a transfer route, with slow gradient light flowing through it on the five-second loops in section 8A. A bridge link with a small arrow invites the reader to explore the product, and a secondary link names the invented network-bridge product. Pill topic buttons above or below the card use the same invert-on-hover treatment as the header demo pill.

## §5 Institutions and benefits

The institutions section carries a headline about global institutions choosing the platform, then four case-study cards. Each card has an invented institution wordmark placeholder, one or two sentences of invented outcome, and a small category label such as payments, lending, tokenisation, or cross-border. Invent every institution and every outcome; do not echo any real bank, consortium, or network. The benefits section follows with a headline and four selectable topics covering revenue growth, modernisation, instant payments, and automation, presented as pill buttons or rows; selecting one swaps a short paragraph and a locally drawn panel, with the three-hundred-millisecond background and colour transitions in section 8A. A closing call to action repeats the demo pill beside one sentence inviting the reader to see the platform working.

## §6 News and organisations

The news section shows three article cards, each with an invented headline, one sentence of summary, and a read-more link. The organisations strip presents two panels, one for an invented engineering company and one for an invented foundation, each with a short description, a website link, and social text links, plus a support link. A newsletter row pairs a label with an email field and a submit pill; it confirms locally and sends nothing.

## §7 Footer and closing panel

The footer is a large link grid grouped under products, technical support, and about headings, with invented link labels throughout, followed by a legal paragraph in small muted text naming only the fictional organisations, a trademark line for the fictional brand, and contact emails on the reserved example domain written mid-sentence. The page closes with a full-height panel: a three-line display headline about engineering the future of finance, one supporting sentence, an explore link, the scrolling ticker bar repeated, and a close-or-scroll prompt. That closing panel is part of the homepage, not a modal, and must be reachable by ordinary scrolling.

## §8A Motion Table

Trust order: Rendered rows were recorded in the headless browser session and win over code values; CSS-measured rows were read from served stylesheets and were not triggered in that session. Implement every row exactly.

| # | Element and trigger | From to | Duration, delay, easing | Source |
|---|---|---|---|---|
| 1 | Pill buttons on hover, including header demo pill and topic pills | background black to white, text and arrow fill white to black | 300ms, delay 0ms, cubic-bezier(0.4, 0, 0.2, 1), twenty-five events recorded across hovers | Rendered |
| 2 | Ticker bar track, continuous | translate zero to minus fifty percent, duplicated content | 28000ms loop, delay 0ms, linear, two tracks recorded | Rendered |
| 3 | Hero content late fade on load | opacity zero to one, holding final state | 600ms, delay 3000ms, linear as recorded although the stylesheet declares ease-out; follow the recorded linear | Rendered |
| 4 | Header background on theme change | background colour cross-fade | 200ms, delay 0ms, cubic-bezier(0.4, 0, 0.2, 1) | Rendered |
| 5 | Carousel arrow disabled state | opacity to fifty percent with not-allowed cursor | 150ms, delay 0ms, cubic-bezier(0.4, 0, 0.2, 1) | Rendered |
| 6 | Gradient flow through diagram cards and lines | background position sweeps with opacity pulses at the keyframe stops | 5000ms loops, delay 0ms, ease-in-out, five variants for card, line, bottom, and reversed directions | CSS-measured, untriggered |
| 7 | Reverse ticker track, continuous | translate minus fifty percent to zero | duration set by utility class on the element, delay 0ms, linear | CSS-measured, untriggered |
| 8 | Backdrop blur on overlay open and close | backdrop blur zero to twenty pixels and back | 300ms, delay 0ms, ease-in-out, forwards | CSS-measured, untriggered |
| 9 | Fade-in panels on reveal | opacity zero to one | 300ms, delay 0ms, ease-in-out | CSS-measured, untriggered |
| 10 | Mobile sheet entrance | translateY one hundred percent to zero | 250ms, delay 0ms, cubic-bezier(0.32, 0.72, 0, 1), removed entirely under reduced motion in the stylesheet | CSS-measured, untriggered |
| 11 | Link colour, background, and fill on hover | colour cross-fades | 250ms, delay 0ms, easing not stated in the declaration | CSS-measured, untriggered |
| 12 | Small control background and colour | background and colour cross-fades | 150ms, delay 0ms, easing not stated in the declaration | CSS-measured, untriggered |
| 13 | Opacity-only fades | opacity cross-fade | 300ms, delay 0ms, easing not stated in the declaration | CSS-measured, untriggered |
| 14 | Utility transition defaults across the page | all, colour, opacity, or transform properties | 150ms default, with 200ms, 300ms, and 700ms utility variants, delay 0ms, cubic-bezier(0.4, 0, 0.2, 1) | CSS-measured, untriggered |

Notes for the builder. The thirty-two recorded events break down as twenty-eight pill background transitions including the three fractional-duration artefacts counted once in row one, two ticker loops, one hero late fade, one header background transition, and one carousel-arrow opacity transition, leaving twenty-nine genuine events. A one-second linear spinner keyframe exists in the stylesheet for a carousel preloader; it is a loading artefact, not design motion, and must not be presented as animation. Duration utility classes on the homepage run mostly at three hundred milliseconds, with two hundred, one hundred and fifty, and a single seven hundred millisecond instance, matching row fourteen. Under reduced motion: stop the ticker and gradient loops, remove the hero fade delay and the sheet entrance, and make every hover and selection change instant or opacity-only. A free implementation path is plain CSS transitions and keyframes plus a small script for dropdowns, the benefits selector, and the mobile sheet; no library is required.

## Responsive

Breakpoints in the served stylesheet cluster at three hundred and eighty, five hundred and seventy-six, seven hundred and sixty-eight, nine hundred and ninety-two, one thousand and twenty-four, and one thousand four hundred and forty pixels, with hover-only rules gated behind a hover-capable media query. Below nine hundred and ninety-two pixels the header navigation collapses behind a menu button, pill buttons drop to thirty-four pixels tall with twelve-pixel text, the stat row wraps to two columns, case-study and news cards stack in one column, and the footer grid collapses to two then one column. The hero poster treatment changes at seven hundred and sixty-eight pixels in the reference, with a mirrored media layer on larger screens; reproduce that as a composition change in your placeholder panel, not as copied imagery. The mobile capture reported no horizontal overflow at three hundred and ninety pixels wide; match that, with no sideways scrolling at any width, and do not claim a measured mobile headline size, because none was recorded.

## What does not exist

There is no pricing table, no account sign-up flow, no live network explorer, no token price feed, and no working demo booking on this homepage; the demo pill is a labelled placeholder action. There are no photographs of real people, no real institution logos, and no real product screenshots in your build, only labelled placeholders and locally drawn mocks. The newsletter row sends nothing, the footer emails use the reserved example domain, and no analytics or tracking of any kind is present. The closing full-height panel is ordinary page content, not a modal, and there is no cookie banner to reproduce.

## Build

Build one self-contained HTML document with inline styles and scripts. Structure it as ticker bar and fixed header, hero with stat row, modernise with product card, institutions, benefits with selector, closing call to action, news, organisations, newsletter row, footer grid with legal text, and the closing full-height panel with repeated ticker, in that order. Draw diagrams as inline shapes or labelled placeholder boxes. Wire pill hovers to row one, the ticker to row two, the hero fade to row three, dropdowns and the mobile sheet to rows eight and ten, and the benefits selector to rows one and fourteen. Keep all copy invented, all links on the reserved example domain mid-sentence, and all amounts in words.

## Verify

Check the page at nineteen-twenty by one-thousand and at three-hundred-and-ninety by eight-hundred-and-forty-four: no horizontal overflow, hero headline at sixty pixels on desktop, pill buttons inverting over three hundred milliseconds, ticker completing one loop in twenty-eight seconds, hero content fully visible after its three-second delay plus six-hundred-millisecond fade, and the mobile sheet rising over two hundred and fifty milliseconds. Confirm reduced motion stops the ticker and gradient loops, removes the hero delay and sheet entrance, and leaves every state reachable. Search the built file for any real brand, institution, person, or place name, any currency symbol or code, and any address on a real domain; there must be none, and the reference address must not appear anywhere in the page.
