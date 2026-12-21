---
title: Cobalt Social Studio
sourceUrl: https://virtudigital.agency
siteType: Agency & Studio
author: tole
tags: social-media-agency, oversized-type, royal-blue, competency-list, case-studies
---

# Cobalt Social Studio

## Role

You are a front-end developer building a one-page site for Cobalt Social Studio, a fictional full-cycle social media agency that grows brand communities on messaging and social platforms. The page is one long scroll in this exact order: a ruled top navigation bar with the studio mark, four section links, a menu control, a phone number, an email address and a callback button; a hero with the studio name set oversized in vivid royal blue across the full width, a short positioning line, a phone-number lead panel with a small consent note, and a small portrait block; an about section whose large statement interleaves short phrases with small inline symbols; a competencies section introduced by a large heading and a subscriber-growth promise, listing seven numbered service areas; a free media-plan offer panel promising a detailed plan within a day; a selected-work section with four large case entries, each pairing a fictional client name and a category tag with results; an all-work link; and a dark blue contact footer with contact details, section links, client and legal links, a designer credit and a copyright line. Add nothing beyond this specification: no blog, no pricing table, no team grid, no testimonial carousel, no newsletter signup, no search, and no second page built out. A privacy page is named only as a footer destination; do not write policy text. Every name, client, figure and line of copy on the page is the fictional material written in this prompt.

## Goal

One self-contained page that feels bold, editorial and unmistakably blue: a warm off-white ground with a subtle grain and faint grid texture, vivid royal blue oversized lettering, panels and rules, near-black body text, white text on blue, and pale blue-grey hairlines dividing the lists. The hero name should dominate the first viewport the way a poster headline does, and the rest of the page should read like a ruled ledger — numbered competency rows, large case imagery panels, and a deep blue footer band closing the scroll. Motion is measured and restrained: content blocks fade and slide into place over 1000 ms with a long, soft deceleration as they enter the viewport, staggered by short delays, and links and buttons answer hover with quick colour changes. Nothing loops, nothing bounces, nothing follows the cursor. Photography is represented by labelled placeholder panels, never by embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional studio name, clients, people, figures and copy written in this prompt. Do not substitute real organisations, real platform names in client copy, or real contact details.
- Keep the palette to the four measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills. The warm off-white ground and any pure white or pure black are written as named colours only.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every heading, row, panel and case settled and fully opaque at once, with no slide, no stagger and no fade.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@cobalt-social-studio.example and the phone number is the fictional +1 (555) 010-2846.
- The lead panel and the callback control are static panels, not working forms: build no form element, no input, no textarea and nothing that can be submitted. The phone field is a ruled placeholder line labelled as such.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: campaign photography for Meadowline Home".
- No banner, popup, modal, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, in any language. The small consent note under the lead panel is plain caption text, not a banner and not a checkbox.
- Build no custom cursor, no mouse follower, no loading screen and no preloader. The page is simply present, with its reveal motion, from the first paint.

# Replica Specification

## §1 Palette and type

Measured colours, and only these four hex values:

- Royal blue #29388a: the oversized hero lettering, section panels, rules, numbered tags, buttons and the deep footer band. This is the dominant colour of the page and should appear in every viewport.
- Pale grey #ebebeb: quiet panel fills, placeholder imagery grounds, hairline fields behind rows and the soft grid texture over the light ground.
- White #ffffff: text and marks on royal blue, the brightest panel surfaces and the lettering inside blue buttons.
- Near-black #181818: body text, headings on the light ground, and the dark lettering of the navigation.

The page ground itself is a warm off-white, warmer than the pale grey panels; write it as a named colour, never as an extra hex value. Pale blue-grey hairlines between list rows are royal blue or near-black at low opacity, not new colours. Borders, shadows and the grain texture are translucent near-black or royal blue at low opacity. Case imagery placeholders may tint the measured royal blue and pale grey at partial opacity to suggest photography, but no further hues are introduced; describe any additional colour in a placeholder label in words rather than adding a hex value.

Typography by character only, never by name. Display type is extra-bold and condensed-feeling, set very large and tight, with the hero studio name larger still, spanning the full content width on one or two lines. Section headings are bold sans-serif at a large editorial size, stepping down through roughly 55 px, 44 px and 28 px tiers. Navigation, metadata, numbered tags and category labels are small uppercase sans-serif, roughly 11 to 12 px, letter-spaced, reading like ledger annotations. Body copy is a plain, neutral sans-serif at about 14 px with generous line height. Buttons are mostly square-cornered or only slightly rounded, panels are square-cornered, and thin ruled dividers separate list rows; there are no pill buttons and no soft card shadows. The overall impression is a printed poster crossed with an account ledger: huge blue type, fine rules, small uppercase labels.

## Top navigation

A single ruled bar stands at the top of the page on the warm off-white ground, separated from the hero by a thin hairline. At the left, the studio mark — the words "Cobalt Social Studio" set compactly in royal blue with a small square blue glyph — acts as the home link. Beside it, four quiet uppercase section links read "Agency", "Competencies", "Cases" and "Contacts", pointing at their section anchors. A "Menu" control sits with the links as a plain text button; it opens nothing on this page and exists as a labelled control only. At the right, the fictional phone number +1 (555) 010-2846 and the address hello@cobalt-social-studio.example stand in small type, followed by a solid royal blue callback button reading "Request a callback" with white lettering. The callback button is inert: pressing it submits nothing and opens no popup. On hover or keyboard focus, the links, menu control and contact details change colour at the measured 200 ms ease-in-out timing described in the motion table, and the callback button answers with the measured 300 ms colour and background-colour change; there is no underline sweep, no lift and no movement. The bar itself has no entrance timing recorded separately from the page reveal; it is simply present at the top and does not need to stick while scrolling.

## Hero

The hero opens with the studio name as the page's single top-level heading: "COBALT SOCIAL STUDIO" set oversized in extra-bold condensed-feeling royal blue, tight letter-spacing, spanning the full width of the content column so the lettering itself is the visual event of the first viewport. Beneath the name, a short positioning line in near-black states the studio's promise in its fictional voice: social media that sells — full-cycle community growth for brands that want subscribers who stay, ask questions and buy. Keep the line to one or two sentences; the giant name does the persuading.

Below the positioning line stands the lead panel: a ruled, pale panel inviting the visitor to leave a phone number for a first conversation. It carries a short heading such as "Tell us about your brand", a ruled placeholder line labelled "Placeholder: phone number field", a royal blue button reading "Request a callback", and a small caption noting that by leaving a number the visitor agrees to be contacted about the studio's services. Build this as a static panel only — no form element, no input, no validation, no success message. Beside or beneath the lead panel sits a small portrait block, a labelled placeholder reading "Placeholder: portrait of the studio's founder at work", roughly square, in pale grey with a royal blue tint. The hero elements join the page reveal: they fade and slide into place over 1000 ms with the measured long deceleration, the name and panel staggered by short delays in the 100 to 400 ms range, sampled starting transparent and offset by about 25 px. With scripting disabled or reduced motion requested, the whole hero is simply present and readable.

## About statement

The about section is one large statement set across the content column in bold near-black type, noticeably larger than body copy, with short phrases interleaved with small inline symbols — a blue asterisk, a small arrow, a circled number — set in royal blue between the phrases, so the sentence reads like a poster with punctuation as ornament. In the studio's fictional voice the statement says that the team builds communities rather than chasing reach: strategy first, then content people save and share, advertising that brings the right subscribers, and analytics that show, every week, what the community actually did. A supporting paragraph in plain body type follows, explaining that the studio works as one team across strategy, creative, media and analytics, so a brand does not have to brief four contractors and reconcile four reports. There are no statistics counters, no logo row and no photograph in this section; the large interleaved statement is the whole visual. The statement and paragraph reveal with the standard 1000 ms fade-and-slide as they enter the viewport.

## Competencies

A large heading reads "Our competencies", introduced by a subscriber-growth promise in the studio's fictional voice: the studio grows brand communities from the first thousand subscribers to a hundred thousand, and keeps them active after the growth spurt ends. The promise line carries the two figures plainly — 10,000 and 100,000 subscribers — as milestones rather than as animated counters; do not count them up.

Beneath the introduction, seven numbered service areas stand as a ruled list, each row pairing a small uppercase numbered tag and the area name with a short capability list in body type. Thin hairlines divide the rows, the numbers run 01 to 07 in royal blue, and each row reveals with the standard 1000 ms fade-and-slide, staggered down the list. The seven areas and their fictional capability lists are:

- 01 Strategy — audience research, competitor listening, channel roles, content pillars, growth targets and a quarterly roadmap the whole team works from.
- 02 Advertising — targeted campaigns, creative testing, retargeting pools, budget pacing and weekly optimisation toward subscriber cost, not clicks.
- 03 Design — visual identity for social channels, template systems, motion covers, infographics and art direction for shoots.
- 04 Audience engagement — community management, comment and message replies, polls, contests, live formats and moderation rules.
- 05 Content production — photo and video shoots, short vertical clips, copywriting, editing, subtitling and a monthly content calendar.
- 06 Chat bots — welcome flows, catalogue and booking bots, broadcast segments, lead qualification and handover to a human manager.
- 07 Analytics — weekly dashboards, subscriber and reach reporting, content performance reviews and next-month recommendations.

No row expands, no accordion opens and no row links anywhere; the list is read, not operated. On wide screens each row pairs the numbered name on the left with its capability list on the right; on narrow screens the capability list stacks beneath the name, as described under Responsive.

## Media-plan offer

A full-width royal blue panel interrupts the light ground with the offer, set in white: a large heading reading "Get a media plan within 24 hours, free", a short paragraph explaining that the studio will study the brand's channels and competitors and return a detailed plan — audiences, formats, budgets and expected subscriber growth — within one working day, and a white button with royal blue lettering reading "Request the plan". The button is inert and opens nothing; there is no form in this panel either. A small caption under the button notes that the plan is free and carries no obligation. The panel reveals with the standard 1000 ms fade-and-slide, and the button answers hover with the measured 300 ms colour and background-colour change, inverting toward the pale grey. Keep the panel square-cornered and edge-to-edge within the content column, so the blue band reads as a deliberate interruption between the competency list and the cases.

## Selected work

A large heading reads "Selected work". Beneath it, four large case entries alternate generous imagery panels with client names, category tags and result text. Each entry carries a wide placeholder panel labelled for its campaign photography, the fictional client name in bold type, a small uppercase category tag in royal blue, and a short results paragraph in the studio's fictional voice. The four cases are:

- Meadowline Home, home and garden retail — a community built from a standing start to more than 28,000 subscribers over three years, with seasonal planting guides becoming the channel's most saved format. Placeholder: campaign photography of a sunlit greenhouse aisle for Meadowline Home.
- Petal Post, pet care subscription — more than 900 product reviews gathered from subscribers in the first year, and a mailing base grown to 4,600 pet owners who reorder on a monthly cycle. Placeholder: campaign photography of a dog waiting beside a delivery box for Petal Post.
- Harbor Table, restaurant group — 138,000 reactions and more than 11 million reach over two years, driven by chef-led short videos and a booking bot that answers in under a minute. Placeholder: campaign photography of a shared table in a harbour-side restaurant for Harbor Table.
- Brightnest Living, furniture retail — the male share of the audience raised from 30 percent to 65 percent after the content shifted toward workshop and renovation formats, without losing the existing subscriber base. Placeholder: campaign photography of a bright workshop corner with a half-built chair for Brightnest Living.

The imagery panels are large — the widest elements on the page after the hero name — in pale grey with royal blue tints and their labels set small in a corner. Entries alternate the panel and text sides on wide screens and stack on narrow ones. Each entry reveals with the standard 1000 ms fade-and-slide as it enters the viewport; the two slowest reveals on the page, measured at 1500 ms, belong to large elements of this kind, so the largest case panels may use the 1500 ms duration with the same easing. No case links anywhere, no case opens a detail page, and there is no carousel, filter or load-more control.

## All-work link

Beneath the four cases, a single large link reads "All cases" with a small royal blue arrow, set in bold type on the light ground and ruled above by a hairline. It is an inert placeholder that leads nowhere on this page. On hover or focus it changes colour at the measured 200 ms ease-in-out timing. Nothing else stands in this strip: no count of total cases, no category filters, no search.

## Contact footer

The page closes with a deep royal blue footer band, white text throughout. At the top of the band, a large heading invites the visitor to start: "Tell us where your community should be in a year", followed by the fictional phone number +1 (555) 010-2846 and the address hello@cobalt-social-studio.example set large enough to tap. Below, link columns repeat the section links — "Agency", "Competencies", "Cases", "Contacts" — alongside quiet client and legal links reading "For clients", "Privacy policy" and "Join the team", all inert placeholders or in-page anchors; the privacy link names a destination that is not built on this page, and no policy text appears. A designer credit line reads "Site design: Studio Northlight" as plain text, and the final line carries the copyright "© 2026 Cobalt Social Studio". Footer links answer hover with the measured 200 ms colour change, lightening toward the pale grey. There is no social icon row, no map, no address block and no second lead form in the footer; the contact details and link columns are the whole closing.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 127 started animations and the mobile capture at 390 by 844 recorded 87 started animations; every started animation ran once, and no infinitely looping animation was recorded in either capture. The page measured about 8832 px tall on desktop and about 7648 px tall on mobile. The headline finding is a single, consistent reveal: content elements start transparent and offset by about 25 px — sampled rising from below or dropping from above depending on the element — and fade and slide into place over 1000 ms with a long soft deceleration, cubic-bezier(0.19, 1, 0.22, 1), staggered by delays of 0 to 400 ms in 100 ms steps. Around that reveal sit quick colour answers: navigation and contact controls change colour over 200 ms ease-in-out on desktop, and buttons change colour and background colour over 300 ms. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load / scroll into view | Headings, statement, competency rows, offer panel, case entries and other reveal blocks | Each block starts transparent and offset by about 25 px, rising, dropping or entering from the side, then fades and slides into place, staggered by delays of 0 to 400 ms in 100 ms steps | 1000 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Load / scroll into view | The two largest reveal elements, of case-panel scale | Same fade-and-slide over the longer measured duration, one at no delay and one delayed 100 ms | 1500 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Scroll into view | Whole sections as they enter | Section opacity fades in ahead of its inner blocks, recorded seven times on desktop | 500 ms | ease |
| Hover / focus | Navigation, menu, contact and footer links and buttons | Text colour, background colour and border colour change together | 200 ms | ease-in-out |
| Hover / focus / tap | Callback and plan buttons | Colour and background colour change together, recorded on both desktop and mobile | 300 ms | ease |
| Hover | Button border treatment on desktop | Outline and rule widths transition on the button frame | 200 ms | ease-in-out |
| Hover | Small sliding elements on desktop | Short transform slide, recorded four times | 250 ms | ease-in-out |
| Load | Whole page before content appears | No loader timing recorded; build no loading screen and present content with its reveal | not recorded | not recorded |
| Click | Callback button, menu control, all-work link | No popup, menu or navigation behaviour is built; controls rest inert or change colour plainly | not recorded | not recorded |
| Scroll | Top navigation bar | No sticky or shrinking behaviour recorded; the bar rests at the top of the page | not recorded | not recorded |
| Auto | Grain and grid texture, portrait block, case imagery | Static texture and placeholder panels; no looping or ambient animation recorded | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured. The 1000 ms fade-and-slide reveal with its 0 to 400 ms stagger ran at both sizes — it is the dominant motion in both captures — while the 200 ms hover colour changes naturally appeared on desktop, where hovering is possible, and the button colour change at 300 ms appeared in both captures. The reference styles step at max-widths of 1199 px, 959 px, 639 px, 479 px, 389 px and 359 px, with a desktop tier from 1200 px. On wide screens, competency rows pair the numbered name with its capability list side by side, case entries alternate imagery and text, and the hero lead panel and portrait block sit in one row beneath the giant name. As the width narrows through the tablet steps, rows and case entries stack, the header compresses toward the mark, menu control and callback button with the phone and email dropping away, and the display type steps down through its tiers so the studio name still spans the column without overflowing. On the narrowest screens keep a single column throughout, keep every link and button reachable by touch and keyboard, and never rely on hover to reveal content. Exact layout claims beyond the two captured viewports were not verified, so choose conservative breakpoints that preserve this hierarchy: giant blue name first, then statement, numbered rows, blue offer band, large cases, blue footer.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, modal, newsletter prompt, award badge or chat widget anywhere, in any language. The caption under the lead panel is plain text, not a banner.
- No real photography, video, audio, logos or external media; labelled placeholder panels and text only.
- No form, input, textarea, search box, checkout or payment field anywhere; the lead panel is static and the callback and plan buttons are inert.
- No custom cursor, mouse follower, loading screen, preloader or blank grid holding state.
- No accordion, tabs, carousel, dropdown menu, case filter or load-more control; the competency list and cases are read, not operated.
- No animated counters on the subscriber figures, no marquee, no parallax and no looping or ambient animation; every recorded motion runs once and settles.
- No second page built out; the privacy policy is a named footer destination only, with no policy text on this page.
- No social icon row, map or street address in the footer.
- No invented timing for anything marked not recorded.

## Build

One self-contained page with semantic landmarks: a header holding the mark, four section links, the menu control, phone, email and callback button; a main element holding the hero, about statement, competencies, media-plan offer, selected work and all-work link in that order; and a footer band holding the contact invitation, link columns, designer credit and copyright line. Custom properties for the four measured colours, the warm off-white ground as a named colour, and a subtle grain-and-grid texture built from translucent royal blue and near-black at low opacity. Transform and opacity for all reveal animation, colour and background colour for hover answers, and the measured durations, delays and easings from the motion table applied exactly: 1000 ms reveals with cubic-bezier(0.19, 1, 0.22, 1) staggered 0 to 400 ms from a 25 px offset, 1500 ms for the two largest panels, 500 ms section fades, 200 ms ease-in-out link colour changes and 300 ms button colour changes. Trigger each reveal once, when its block first enters the viewport, and never re-hide it afterwards; every block must end fully opaque in its final position, including with scripting disabled and under reduced motion. Every placeholder panel carries a text alternative, every link and button is keyboard reachable with a visible focus outline, and the page remains complete and readable if no animation ever runs.

## Verify

Check the finished page against this prompt: a ruled top bar with the fictional studio mark, four section links, a menu control, the fictional phone and .example email, and an inert blue callback button; a hero with the studio name oversized in royal blue as the single top-level heading, a short positioning line, a static phone lead panel with a caption and no form element, and a labelled portrait placeholder; an about statement with small blue inline symbols between its phrases; a competencies heading with the 10,000 and 100,000 subscriber promise as plain figures and seven numbered ruled rows from 01 Strategy to 07 Analytics, each with its capability list; a royal blue media-plan panel promising a free detailed plan within 24 hours with an inert white button; four fictional cases — Meadowline Home, Petal Post, Harbor Table and Brightnest Living — each with a category tag, results paragraph and labelled imagery placeholder; a single inert all-work link; and a deep blue footer with the contact invitation, section, client and legal links, the Studio Northlight credit and the 2026 copyright line. Confirm the motion: 1000 ms fade-and-slide reveals from about 25 px with cubic-bezier(0.19, 1, 0.22, 1) and 0 to 400 ms stagger, 1500 ms on the two largest panels, 500 ms section fades, 200 ms ease-in-out link colour changes, 300 ms button colour changes, and nothing looping. Confirm only the four measured hex values appear anywhere, no external media, no real organisation, people or place names, no addresses other than .example, no banner or popup of any kind, and reduced-motion mode showing everything settled, opaque and still.
