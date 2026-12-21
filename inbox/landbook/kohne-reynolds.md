---
title: Alder & Moss
sourceUrl: https://kohnereynolds.com
siteType: Agency & Studio
author: agot
tags: web design studio, portfolio, two-person team, services, faq
---

# Alder & Moss

## Role

You are a senior front-end engineer building a faithful one-page site for a fictional two-person web studio, Alder & Moss, from the specification below. Reproduce the layout, section order, copy, and motion exactly as specified. Every name, client, person, and figure here is fictionalised for the build; use them verbatim and invent nothing beyond them.

## Goal

Build a single self-contained page that sells a deliberately small senior web practice: a header with two live timezone clocks and a contact button, a large hero statement, an introduction naming the two practitioners, a showreel video panel, a trusted-by client list, a four-service grid, a testimonial slider, a six-question accordion, a closing statement, and a footer, plus a contact modal opened from every "Let's talk" button. The tone is plain, confident, and dry; the design is near-white, ink-dark, and almost entirely typographic, with hairline rules and pill buttons carrying the visual interest.

Capture note for the builder: this specification was reconciled from rendered-motion capture, measured stylesheet values, script literals, and the served page text, in that trust order. The rendered capture succeeded on the first attempt with forty-six animation events recorded, so rows in the motion table with a rendered source label are measured values. Stylesheet and script rows were measured in code but not triggered during capture. Rows labelled not recorded must stay still; do not invent motion for them.

## Rules

1. Use only the fictional names and figures given here. Do not add real client names, real people, social profile links, or a real email address. The one price is written in words, never with a currency symbol or code.
2. Do not add sections, badges, banners, newsletter fields, chat widgets, or cookie dialogs that are not specified.
3. Keep exactly one H1, in the hero. Section headlines are H2; service names and questions are H3.
4. Portraits and client marks are labelled placeholder boxes; never draw or fetch a face or a real logo.
5. The showreel is a labelled placeholder panel in the build, not a real video file, even though the reference page plays a muted looping reel; keep its fade-in timing.
6. Motion must match the motion table. Where it says not recorded, the element does not animate.
7. Honour prefers-reduced-motion: header fades and button rises render in their final state, the slider does not auto-advance, and nothing is left invisible.
8. The page must not scroll sideways at a 390 px viewport width, and the hero H1 renders at 32 px there.

# Replica Specification

## §1 Palette and type

Measured palette. Page background is near-white snow, #fcfcfc, with pure white #fff for raised surfaces. Primary ink is #161821. Headline and strong text use base ink #232633. Secondary text is steel, #515667. Muted text is stone, #6b7084. Faint text, accordion icons, and quiet labels use slate, #8e92a0. Hairline borders are haze, #dfe1e8, with a slightly deeper mist, #edeef2, for panel fills and a frost tint, #f7f8fa, for alternating surfaces. Graphite, #363a48, is the dark surface for the modal overlay treatment and dark chips. One restrained accent, a dusty rose #d67a75, appears sparingly in small highlights; use it at most for a tiny dot or underline, never as a fill for large areas. A system blue #007aff appears once in code for a focus or selection detail; keep focus rings in ink instead. Shadows are soft and neutral, built from black at roughly ten percent opacity, for example under chips. Do not introduce gradients, saturated brand colours, or a second accent.

Type is one neo-grotesque family throughout, with a free equivalent such as Inter or Helvetica-style system sans in the build; do not fetch a commercial font. The hero H1 is large, tight, weight five hundred, line height near one, ink colour, and the supporting sentence inside the same H1 block steps down in size and muted colour as specified in the hero section. Section H2 headlines are large display type, around forty to fifty-six pixels on desktop, tight leading. Body copy is sixteen to eighteen pixels, line height about one and a half, steel colour. Small labels, clock text, and button text are twelve to fourteen pixels; buttons use uppercase or small-caps-feel letter spacing. Numerals in the clocks are tabular so the time does not jitter each second.

Layout uses a centred shell with fluid side padding; a small shell variant narrows text sections to a comfortable reading measure, and a medium shell variant holds services, testimonials, and the accordion. Section vertical padding is generous, around ninety-six to one hundred twenty-eight pixels on desktop. Radii are pill-shaped for buttons and chips, around sixteen pixels for the modal close button and cards, and small radii elsewhere. Hairlines, not shadows, separate most regions.

## §2 Header

A top header bar on snow background, vertical padding about sixteen pixels on mobile and twenty pixels from the tablet breakpoint up. Inside, a flex row: left, a clock block; centre-left, the studio wordmark; right, actions. The clock block is hidden below the tablet breakpoint. It shows two live clocks side by side, each a small muted zone label over or beside a tabular time in hours and minutes: the first labelled GMT, the second labelled MST, separated by a middle dot. Both update every second from the visitor clock converted to those zones; the initial rendered text is "00:00" for each before script runs. The wordmark is the fictional studio name "Alder & Moss" as a text logo, ink colour, weight six hundred, linking to the top of the page; beside it a labelled placeholder box stands for a small logo mark if one is drawn, otherwise text alone is correct. The right action is a secondary pill button "Let's talk" that opens the contact modal.

On load, three header elements fade in over four hundred fifty milliseconds: the logo from transparent to opaque, the clock from transparent to opaque, and the call-to-action button from transparent and eight pixels lower to its resting position, all with ease and forwards fill. These three fades were each recorded once in rendered capture. Under reduced motion they render in final state immediately. The header is not sticky in a way that changes layout; keep it at the top of the document flow unless a simple sticky treatment with the same background is needed, and do not add a shrink-on-scroll effect, which was not recorded.

## §3 Hero

The hero sits in the standard shell, left-aligned, with large top padding. The H1 contains the whole statement in two typographic tiers: the first tier, largest, reads "Better websites, fewer people." across two lines; the second tier, smaller and muted, reads "Forty-five years of combined experience. No project managers, no juniors, no drag." Both tiers are inside the single H1 for assistive technology, with the visual size change done by spans. Under the H1, a row of actions: a pill button or chip link "Learn more" that anchors to the introduction section, and the practitioners' names presented as two linked chips, "June" and "Ellis", each chip a pill with a small circular placeholder portrait, a name, and a tiny external-link icon that widens from zero width over three hundred milliseconds on hover, with the chip shadow deepening over the same duration. The sentence around the chips reads "We're June and Ellis." with the names as the chips inline in the text flow.

Hero buttons and chips use the shared fade-init pattern: they start transparent and eight pixels lower, then transition opacity and transform over four hundred fifty milliseconds with ease, staggered by eighty-millisecond steps through a per-element delay variable. Capture recorded delays of zero, eighty, one hundred sixty, two hundred forty, and three hundred twenty milliseconds across the hero and contact buttons and chips, each step eighty milliseconds. Implement the stagger by assigning each fade-init element its step delay in document order. Elements must end fully opaque at their resting position, and under reduced motion they start there.

## §4 Introduction

A small-shell text section with the anchor target for "Learn more". Three paragraphs in large body type, steel to ink, generous line height. First: "Two senior web practitioners with forty-five years of combined experience across digital strategy, design and engineering." Second: "We've worked together for years and built something deliberately small. No employees, no layers, no process for the sake of process. Everything we deliver is built by us, personally." Third: "It means we're fast. It means you always talk to the people doing the work. And it means you get the experience of a senior agency team without paying for the twenty people behind them that you'll never meet." No image, no pull-quote, no statistics row in this section; the typography carries it. Paragraph reveal timing beyond the shared patterns was not recorded in capture; if a reveal is used, it must use the script scroll-reveal values in the motion table and end in the final state, and under reduced motion the text is simply present.

## §5 Showreel panel

A full-shell media section containing one wide rounded panel, aspect ratio near sixteen by nine, filled in the build by a labelled placeholder box reading "Showreel — muted looping reel of recent website work". On the reference page this is a real muted, autoplaying, looping, inline video; in the build no video file is loaded and no audio exists. The panel fades in from transparent to opaque over seven hundred milliseconds with ease-out when it enters the viewport; capture recorded this fade twice. Keep the panel edges clean, radius around sixteen to twenty-four pixels, no overlay text, no play button, and no controls in the build. Under reduced motion the panel is opaque immediately.

## §6 Trusted-by list

A small-shell section headed by a quiet label "Trusted by" in muted small text, followed by a wrapped list of fictional client names in large grotesque type, ink colour, separated by spacing rather than boxes or logos. Use fourteen fictional names in this spirit: Northbeam Health, Halcyon Bank, Fieldnotes Media, Arcline Systems, Vantage Legal, Corvid Energy, Lumen Retail, Ostara Foods, Brightline Transit, Kellerman Group, Solace Insurance, Marlin Hotels, Tern Aviation, and Wexford Labs. The names flow across multiple lines like a paragraph of wordmarks, left-aligned, with generous line height. No logos, no links, no hover effect was recorded; keep the names still. This list replaces a logo wall; do not turn it into a grid of boxes.

## §7 Services

A medium-shell section. The H2 reads "Everything you need to go from idea to live website. Nothing you don't." across two lines, the second line muted. Below, a two-by-two grid of service items on desktop, one column on mobile, each item separated by hairlines: an H3 name and one sentence. Strategy: "Positioning, roadmaps and digital direction for companies that need clarity before code." Design: "Interfaces built around outcomes; clean, purposeful, conversion-driven." Engineering: "Robust, scalable builds across modern web technologies. No shortcuts." Performance: "Speed, accessibility and SEO as standard, not afterthoughts." Each item may carry a small index numeral in muted mono. No icons were recorded as essential; if numerals are used, keep them quiet. Hover motion on service items was not recorded; keep them still or use only the shared three-hundred-millisecond feedback on any link inside.

## §8 Testimonial slider

A medium-shell section containing a slider with two testimonial slides and pill pagination bullets beneath. Each slide shows a large quote in display type, then an attribution line with a fictional name and role, and a small labelled placeholder image area beside or below the quote. Slide one quote: "June and Ellis operate at a different level. From brand strategy to design and development, every step was thoughtful and intentional." Attribution: a fictional fractional marketing leader. Slide two quote: "Ellis and June are exceptional partners on digital projects. Their work ethic, attention to detail, and ability to solve complex problems set them apart." Attribution: a fictional marketing and brand leader in real estate. Names are invented; for example Mara Quinn and Daniel Reyes, with the roles as stated.

The slider cross-fades slides: the active slide transitions opacity over three hundred milliseconds with ease, the previous and next slides do the same, and pagination bullets transition width and background colour over three hundred milliseconds with ease, the active bullet widening into a pill. Capture recorded these transitions repeatedly as the slider cycled, five rounds of bullet and active-slide transitions. The slider auto-advances on a timer and loops; the exact interval was not recorded, so use a calm interval of about five seconds, pause on hover and on focus within, and do not auto-advance under reduced motion. Bullets are buttons with accessible labels. No arrows are required. A free slider library or a small hand-rolled cross-fade both satisfy this section; keep the three-hundred-millisecond ease timing either way.

## §9 Questions accordion

A medium-shell section with an H2 in two tiers: "Questions we're often asked." then muted "Answered properly." Below, an accordion of six questions, each row separated by hairlines, the question as an H3 inside a full-width button, a plus icon at the right built from two one-pixel bars in slate colour inside a sixteen-pixel box, and the answer in a collapsing body region. Questions and answers, fictionalised only where names and price appear: "Are you an agency?" — "No, and that's deliberate. Agencies sell you a team and a process. We sell you the work. Two senior people, no overhead, no layers." "So it's really just the two of you?" — "Yes. June and Ellis, that's it. Everything we deliver is built by us, personally." "How much do you charge?" — "Projects start at around twenty thousand dollars for smaller sites. We'll give you a fixed quote once we understand what you need." "How quickly can you get started?" — "Fast. There's no bench, no availability calendar. We take on a limited number of projects at a time, so we can usually kick off within days." "What if my project is too big for two people?" — "We'll tell you. But most clients are surprised how much two senior practitioners can deliver when there's no friction in the process." "One of you is in the US and one is in the UK?" — "Correct. We've collaborated remotely for years, so it's completely natural for us. If anything, it means more of the day is covered."

Opening and closing animates the body region's grid-template-rows from zero fraction to one fraction and its padding, over three hundred milliseconds, while the plus icon rotates and its bars fade, transform and opacity over three hundred milliseconds. Answer text is fourteen pixels, steel, at eighty percent opacity. Only one answer needs to be open at a time; toggling the open question closes it. Buttons carry aria-expanded and the region is labelled by its button. Under reduced motion the region opens instantly.

## §10 Contact modal and closing statement

Every "Let's talk" button opens a contact modal: a fixed full-viewport layer with a dimmed overlay, a centred panel on white with rounded corners, a head row with the heading "Let's talk." and a close button of thirty-six pixels with sixteen-pixel radius that rotates slightly on hover over three hundred milliseconds, and a body reading "Drop us a line and we'll get back to you soon." The panel offers two routes: an email route showing a copyable fictional address inside a sentence, for example "Write to hello@alderandmoss.example and we will reply within two working days.", with a copy button beside it; and a message form with a hidden honeypot field labelled "Leave this field blank", a Name field, an Email field, and a pill submit button "Send". The form does not submit anywhere in the build; on submit it shows a quiet confirmation line in place. An alternative line reads "Or send us a message" above the form and "Or email us" beside the email route, matching the two-route layout. The modal fades in and out with opacity over three hundred milliseconds, traps focus while open, closes on overlay click, close button, and escape key, and returns focus to the button that opened it. Body scrolling is locked while it is open. The copy button and form button use the fade-init rise pattern with eighty-millisecond stagger steps when the modal first opens, as recorded in capture.

After the accordion, a closing section repeats the invitation: a large H2 "You tell us what you need. We tell you what it takes." with a pill "Let's talk" button under it that opens the same modal. This closing statement is the last content before the footer.

## §11 Footer

A footer separated by a hairline, snow background, with a row containing the studio wordmark, a copyright line for the current year naming the fictional studio company, a "Privacy Policy" link, and a "LinkedIn" text link. Keep the footer quiet and single-row on desktop, stacking on mobile. No newsletter field, no sitemap columns, no social icon row beyond the one text link. Footer link hover uses the shared three-hundred-millisecond feedback. The privacy link is a placeholder anchor in the build; it does not need a second page.

## §8A Motion Table

Capture outcome, stated plainly: rendered-motion capture succeeded on the first attempt with forty-six animation events recorded. Rows with a rendered source label were observed running during load and scroll. Stylesheet and script rows were measured in code and not triggered during capture, most importantly the accordion and modal, which capture did not click. The reference page contains one muted looping showreel video in its markup, confirmed in code; the build replaces it with a labelled placeholder that keeps the recorded fade.

| No. | Element and trigger | Property, from to | Duration | Delay or stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Header logo, on load | opacity zero to one | 450 ms | none | ease, forwards | CDP |
| 2 | Header timezone clock, on load | opacity zero to one | 450 ms | none | ease, forwards | CDP |
| 3 | Header call-to-action, on load | opacity zero to one, translateY eight pixels to zero | 450 ms | none | ease, forwards | CDP |
| 4 | Hero and contact buttons and chips, fade-init on load or modal open | opacity zero to one, translateY eight pixels to zero | 450 ms | stagger steps of 80 ms; zero, eighty, one hundred sixty, two hundred forty, three hundred twenty observed | ease | CDP |
| 5 | Showreel panel, on entering viewport | opacity zero to one | 700 ms | none | ease-out | CDP |
| 6 | Testimonial slider, auto-advance and bullet select | slide opacity cross-fade | 300 ms | interval not recorded | ease | CDP |
| 7 | Slider pagination bullets, on slide change | width and background-color, dot to pill | 300 ms | none | ease | CDP |
| 8 | Accordion body, on toggle | grid-template-rows zero fraction to one fraction, plus padding | 300 ms | none | default ease as declared | CSS |
| 9 | Accordion plus icon, on toggle | transform rotate, bar opacity | 300 ms | none | default ease as declared | CSS |
| 10 | Contact modal, on open and close | opacity zero to one and back | 300 ms | none | default ease as declared | CSS |
| 11 | Modal close button, on hover | transform rotate slightly | 300 ms | none | default ease as declared | CSS |
| 12 | Practitioner chips, on hover | box-shadow deepen; icon width zero to full | 300 ms | none | default ease as declared | CSS |
| 13 | Buttons, on hover | background-color and color feedback | 200 to 300 ms range in stylesheet | none | default ease as declared | CSS |
| 14 | Script scroll reveals, on entering viewport | opacity and translate, unmapped per element | literals of 350, 500, 550, 600, 650, 700, and 750 ms found | stagger literals of thirty, one hundred, one hundred twenty, and one hundred forty milliseconds found | library default easing, unmapped | JS |
| 15 | Header clock ticking | text update each second | not applicable | one second interval | not applicable | JS |
| 16 | Service item hover | none specified | not recorded | not recorded | not recorded | not recorded |
| 17 | Trusted-by names | none | not recorded | not recorded | not recorded | not recorded |
| 18 | Page smooth scrolling to introduction anchor | scroll position | not recorded | none | not recorded | not recorded |

Library note: the shipped script bundle contains a general animation library with scroll-trigger support, a slider library, and a utility library, verified from the bundle, plus intersection observers. In the build, CSS transitions plus a small intersection-observer helper and a hand-rolled slider cover every row; no library is required. If libraries are preferred, use free ones and keep the same durations. Reduced-motion handling exists in the stylesheet with one reduce block and four no-preference blocks; header fades and fade-init rises are gated to no-preference, so under reduced motion those elements render in final state, and the slider must not auto-advance.

## Responsive

Breakpoints measured in the stylesheet are min-width steps at about 374 px, 767 px, 1023 px, 1199 px, and 1439 px, with a max-width rule at 374 px and hover-capability queries for pointer devices. At 390 px wide, capture measured the hero H1 at 32 px and no horizontal overflow. Behaviour to implement: below 767 px the header clock block is hidden, the hero statement stacks at 32 px, services become one column, the testimonial quote steps down in size, and the modal panel fills most of the viewport with comfortable margins. From 767 px the clock appears and section padding grows. From 1023 px the services grid is two columns and the small and medium shells reach their reading measures. The trusted-by names wrap naturally at every width. Chips in the hero sentence wrap with the text and never overflow.

## What does not exist

No navigation menu beyond the header wordmark, clocks, and contact button; there are no About, Work, or Services pages linked from the header. No portfolio grid or case-study cards on the homepage. No pricing table; the single starting price lives inside the accordion answer, in words. No newsletter field, no chat widget, no cookie dialog in the build. No photographs of people and no real client logos; placeholders and fictional names only. No audio anywhere. No second H1. No currency symbol or code anywhere. No blog, no search, no language selector.

## Build

Build one HTML file with embedded CSS and a small script. Structure: header with clocks, wordmark, and contact button; main with hero, introduction, showreel placeholder, trusted-by list, services, testimonial slider, accordion, and closing statement in that order; footer; contact modal as the last element. Use semantic landmarks, buttons for accordion headers, slider bullets, and modal controls, aria-expanded on accordion and modal triggers, and a labelled dialog role on the modal. The script handles: the two clocks updating each second, fade-init stagger assignment, showreel fade on intersection, slider auto-advance with pause on hover and focus, accordion toggling, modal open and close with focus trap and return, copy-address confirmation, and form confirmation without submission. Respect reduced motion in CSS and script. Keep all copy fictional as specified, the price in words, and the single example address mid-sentence in the modal.

## Verify

Check the H1 reads "Better websites, fewer people." with the muted second tier, and is the only H1. Check both clocks show live GMT and MST times and update each second, and are hidden on a narrow screen. Check header logo, clock, and button fade in over four hundred fifty milliseconds. Check hero chips and buttons rise with eighty-millisecond stagger steps. Check the showreel placeholder fades in over seven hundred milliseconds with ease-out and no video file loads. Check the slider cross-fades over three hundred milliseconds, bullets widen into pills, and auto-advance pauses on hover and under reduced motion. Check each accordion answer opens over three hundred milliseconds with the plus icon rotating. Check the modal opens from every "Let's talk" button, fades over three hundred milliseconds, traps focus, and closes with escape. Check the price reads "twenty thousand dollars" with no currency symbol anywhere. Check no real client, person, or studio name appears. Check a 390 px viewport shows a 32 px H1 and no sideways scrolling.
