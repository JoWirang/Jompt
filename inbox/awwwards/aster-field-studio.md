---
title: Aster & Field Studio
sourceUrl: https://www.wearedesignmind.com
siteType: Agency & Studio
author: tole
tags: subscription-design, flat-rate-studio, cream-and-green, marquee-strip, pricing-plans
---

# Aster & Field Studio

## Role

You are a front-end developer building a one-page marketing site for Aster & Field Studio, a fictional subscription design studio in the invented city of Port Meridian that sells flat-rate monthly design support to in-house marketing teams. The page is a long scrolling sales page: a top bar, a warm cream hero with a very large headline and a large orange asterisk graphic, a continuously scrolling client-logo strip, a three-step process section, six benefit cards beside a testimonial panel, four service-category rows with thumbnail placeholders, a selected-work grid of four project panels, two pricing plan cards, a list of thirteen common questions, a large closing call to action, a footer, and a closing agency-variant section that restates the offer for agency partners at higher prices. Add nothing beyond this specification: no blog, no team grid, no contact form, no sign-in, no search, and no chat widget.

## Goal

One self-contained page that sells a productised design service plainly and cheerfully: pick a flat monthly plan, send design requests through a project board, receive finished work in one to three days, and pause or cancel at any time. The mood is warm and confident — cream and pale green grounds, deep green type and panels, one bright orange accent, very large geometric headlines, small uppercase labels, and large-radius cards. Motion is exact where rendered capture measured it: two list strips travel sideways forever at long linear periods, sixteen blocks reveal on desktop with a measured 700 ms scale-and-fade, and certain thumbnail blocks scale to about 1.1 under the pointer. Where no duration was recorded, the element rests in its final readable state. Every photograph, logo, and thumbnail is a labelled placeholder panel; load nothing external and play no audio.

## Rules

- Use only the fictional studio name, project names, prices, and copy written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Pale green tints are mixed from the measured greens and cream at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the service-row highlight, the question list, or any accordion behaviour.
- Respect reduced-motion preferences: when reduced motion is requested, both scrolling strips rest still with their items readable, reveal blocks appear settled and sharp at once, and thumbnail blocks do not scale.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@aster-field.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: hotel collateral spread, printed menus and key cards".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- Booking, plan-start, and show-more controls are inert anchors; nothing is submitted and no external page opens.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Warm cream #f8f5f1: the hero ground and the lightest section ground.
- Deep green #00341c: headline and body text on cream, dark panels, and the closing call-to-action field.
- Studio green #006034: secondary panels, highlighted service rows, and the emphasised pricing card.
- Bright orange #ff4310: the large asterisk graphic and small accent marks only; never body text.
- White #fff: card grounds on cream, text on deep green, and pill controls.
- Near-black #1a1a1a: quiet footer text and the darkest placeholder panels.
- Mid grey #666: muted captions, placeholder labels, and secondary footer links.

Pale green section grounds are mixed from studio green and cream at partial opacity; do not introduce a separate pale-green hex. Placeholder panels for photography are tonal fields mixed from these seven colours at partial opacity, with the label carrying the description in words.

Typography by character only, never by name. Headlines are a geometric sans-serif set very large with tight leading; small labels above sections are uppercase with calm tracking. Body text is a clean humanist sans-serif at a comfortable reading size, with declared sizes in the reference clustering around 16 px, 18 px, 22 px, 30 px, and 32 px outside the fluid heading scales. Buttons and the top-bar booking control are fully rounded pills; cards carry large radii in the 30 px to 50 px range; service rows are full-width bands; work panels are large rounded rectangles. Nothing is set in a serif or a script face anywhere.

## Top bar

A top bar carries the studio wordmark "Aster & Field" at the left as a link to the top of the page. To its right sit six section links in order — "Process", "Work", "Reviews", "Pricing", "FAQs", "Contact" — plus an audience link for agency partners that leads to the agency-variant section at the foot of the page, and a filled pill control reading "Book a call" at the far right. The bar sits on the cream ground with deep green text; the booking pill is deep green with white text. No availability badge, rating line, social icons, or search field appears in the bar or the hero; none was verified in the reference markup, so build none. On narrow screens the section links collapse behind a plain menu control while the wordmark and booking pill stay visible and tappable.

## Hero

The hero stands on the warm cream ground. A small uppercase label introduces the studio, then the headline in two short sentences at very large size: "Design-Led. Growth-Focused." Beneath it, one supporting sentence explains that the studio helps in-house marketing teams ship standout creative without hiring a full design department, and a pill control reading "See Plans" leads down to the pricing section. Beside or behind the text stands the signature graphic: a single enormous orange asterisk glyph, larger than the headline's cap height, on a pale panel. The hero holds no photograph, no rating stars, and no availability badge. On load, hero blocks are among the elements that reveal with the measured 700 ms scale-and-fade described in the motion table; with reduced motion they simply rest in place.

## Client strip

Below the hero runs a full-width strip of muted client-logo placeholder panels, each labelled with a fictional client name in quiet grey type: "Harbourline Hotels", "North Vale Builders", "Cinder & Co.", "Petra Foods", "Larkspur Health", "Don Mercer Realty", "Sable June Beauty", and "Kesler Outdoors". The strip is a list that travels sideways continuously and loops forever at the measured linear periods in the motion table; a second list strip elsewhere on the page — carrying short review snippets as small cards — travels the same way at its own measured period. The strips never widen the page, their items stay readable if animation is disabled, and neither strip pauses for a recorded hover rule, so build no pause-on-hover timing. Duplicate the list content inside each strip so the loop has no visible gap, and mark the duplicates hidden from assistive technology.

## Process

A process section on a pale green ground carries a small uppercase label, a heading to the effect of "Your design partner, without the hiring", and three numbered steps in a row on wide screens and stacked on narrow ones. Step one: choose a plan that fits the team's monthly workload. Step two: send requests through the project board, one at a time, with briefs and assets attached. Step three: review the finished design, ask for revisions, and approve it for use. Each step is a white large-radius card with a large step numeral in studio green, a short title, and two sentences at most. No timings, arrows, or connector animation were recorded between the steps.

## Benefits and testimonial

A benefits section carries a heading to the effect of "Why teams subscribe" and six benefit cards in a wrapping grid, covering, in order: a face-to-face working rhythm with regular calls; alignment with the tools the team already uses; a designer who fits the team's existing roster; consistent senior-level quality; the flexibility to pause or scale the plan; and predictable flat monthly rates with no hourly billing. Each card holds a small orange asterisk mark, a short title, and a sentence or two. Beside the grid stands one testimonial panel on deep green with white text: a short paraphrased quote from a fictional marketing lead, "Maren Vale, Head of Marketing at Harbourline Hotels", praising turnaround speed and the ease of pausing between campaigns, above a placeholder panel labelled "Placeholder: portrait of the marketing lead at a studio desk". No star rating, logo wall, or further testimonials appear in this section; the travelling review strip described earlier carries the smaller snippets.

## Services

A services section carries a heading to the effect of "Everything your team ships, covered" and four full-width service rows, each row a large category name with a thumbnail placeholder panel and a short line of example deliverables:

1. "Branding" — logos, identity systems, and brand guidelines. Placeholder: "Placeholder: identity board with logo marks and colour swatches".
2. "Website & Email Design" — landing pages, site refreshes, and email templates. Placeholder: "Placeholder: laptop and phone showing a landing page and an email".
3. "Ads & Social Media" — campaign creative, paid social sets, and organic templates. Placeholder: "Placeholder: grid of social campaign tiles".
4. "Packaging & Collateral" — boxes, labels, brochures, and event print. Placeholder: "Placeholder: printed boxes and brochures on a table".

On wide screens a row highlights in studio green under the pointer and its thumbnail panel is prominent; the reference also floats a thumbnail that follows the cursor or scroll position, but no timing was recorded for the highlight or the float, so build the highlight as a plain state change with no invented duration and keep each thumbnail inside its own row rather than tracking the cursor. Thumbnail blocks are among the elements sampled scaling to about 1.1 under the pointer; see the motion table for how that recorded behaviour is to be built.

## Work

A work section stands under the heading "Explore Our Creative Work" and holds four large project panels in a two-column grid on wide screens, stacking on narrow ones. Each panel is a labelled placeholder with a fictional project name and a category line beneath it:

1. "Harbourline Hotels" — hotel collateral. Placeholder: "Placeholder: hotel menus, key cards, and in-room print spread".
2. "North Vale Builders" — homebuilder collateral. Placeholder: "Placeholder: builder brochure and site signage".
3. "Petra Foods" — hotel and restaurant web design. Placeholder: "Placeholder: restaurant website on a laptop screen".
4. "Kesler Outdoors" — presentation design. Placeholder: "Placeholder: pitch deck slides fanned on a desk".

Below the grid sits a pill control reading "Show More Work"; it is an inert anchor and reveals nothing further, because no further projects were recorded. Work panels are among the blocks that reveal on scroll with the measured desktop timing; on mobile no reveal timing was recorded, so panels rest in their final state there. No case-study pages open from any panel.

## Pricing

A pricing section carries a heading to the effect of "One flat rate, no surprises" and two plan cards side by side on wide screens, stacked on narrow ones, the higher plan emphasised on studio green with white text and the lower plan on white with deep green text. The plans are:

- "Standard" at $2,900 per month: one active request at a time, delivery in 48 to 72 hours, one weekly call with two seats, unlimited brands, pause or cancel at any time.
- "Pro" at $4,950 per month: two active requests at a time, delivery in 24 to 48 hours, two weekly calls with three seats, unlimited brands, priority turnaround, pause or cancel at any time.

Each card lists its features as short lines with small orange asterisk markers and ends with an inert pill control to start that plan. No annual toggle, currency switcher, or per-seat calculator appears; none was recorded.

## Questions

A questions section stands under the heading "Common Questions" and lists thirteen questions as static rows with hairline dividers, each question followed by a one- or two-sentence paraphrased answer. The questions cover, in order: why not hire a full-time designer; whether there is a limit on requests; how fast designs are delivered; how pausing works; how larger requests are handled; which design tools the studio works in; how requests are submitted; what happens if a design misses the mark; what work is not covered; whether a single one-off request is possible; whether refunds are offered; which payment options are accepted; and how quickly work can start after subscribing. No accordion expansion timing was recorded, so build the list fully expanded and readable with scripting disabled; if rows are made collapsible, they change state plainly with no invented duration and remain keyboard operable.

## Closing call to action and footer

A closing section on deep green carries a large heading inviting the visitor to book a fifteen-minute introductory call, a line explaining that the call covers fit, workload, and which plan suits the team, and a white pill control reading "Book Now" with deep green text. The footer below it, on near-black or deep green, carries the studio wordmark, the contact address hello@aster-field.example, a copyright line for 2026 in the studio's fictional name, and quiet paraphrased footer links to the page sections and to the agency-variant section. No newsletter field, social icon row, or address block appears in the footer.

## Agency variant

Below the footer content, as the closing section of the single page, stands the agency variant: the same offer restated for agency partners who resell or white-label the studio's capacity. It carries the headline "Design-Led. Agency-Focused.", a supporting sentence about helping agencies and their clients ship creative without adding headcount, and two agency plan cards at $4,595 per month and $6,595 per month with the same delivery windows and call allowances scaled to partner work. The variant repeats no other sections; it is a restatement of the hero and pricing for the second audience, reached from the top bar's audience link. Its controls are inert anchors like the rest of the page.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 30 started animations over a page about 10,475 px tall, and the mobile capture at 390 by 844 recorded 15 started animations over a page about 12,515 px tall, both with no errors and no consent control clicked. The headline findings overturn the older static reading of this page: the two list strips genuinely travel forever at long linear periods, sixteen desktop blocks reveal at 700 ms with a strong ease-out curve, and thumbnail blocks scale to about 1.1 under the pointer even though their recorded animation duration is 0 ms. The single measured stylesheet transition in the reference belongs to a text preset that matches nothing served, so it is not built and appears in no row below. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load, continuous | Client-logo list strip | Strip translates sideways and loops forever; sampled travel reached about −2037 px before looping | 73480 ms desktop / 33140 ms mobile, infinite | linear |
| Load, continuous | Review-snippet list strip | Second strip translates sideways and loops forever at its own period | 68940 ms desktop / 28500 ms mobile, infinite | linear |
| Load / scroll into view, desktop | Sixteen content blocks, including hero and work panels | Block fades from transparent while scaling up from about 0.59 and settling from a small horizontal offset of about 33 px | 700 ms | cubic-bezier(0.09, 0.12, 0, 1.01) |
| Hover, desktop and mobile | Thumbnail blocks in services and work | Block scales from 1 to about 1.1 under the pointer; the recorded animation duration is 0 ms, so build the scale as a plain hover state with no invented transition timing | 0 ms recorded | cubic-bezier(0.28, 0.4, 0.34, 0.99) and ease-out variants recorded |
| Load / scroll into view, mobile | Content blocks | No reveal animation recorded on mobile; blocks rest in their final readable state | not recorded | not recorded |
| Hover | Service rows | Row highlights in studio green; a floating thumbnail following the cursor or scroll position was observed in the reference but no timing maps to it, so keep thumbnails inside their rows and change the highlight plainly | not recorded | not recorded |
| Hover | Top-bar links and booking pill | Modest hover emphasis observed; no measured value maps to these controls | not recorded | not recorded |
| Click | Question rows | No accordion behaviour or timing recorded; the list is built fully expanded | not recorded | not recorded |
| Click | "Show More Work" and plan-start controls | Inert anchors; nothing expands, submits, or navigates | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured; the page is long at both sizes, about 10,475 px tall on desktop and about 12,515 px on mobile, so the layout is a single scrolling column of stacked sections whose grids wrap as width allows. The top bar keeps the wordmark and booking pill visible at both sizes, with section links collapsing behind a menu control on narrow screens. The hero headline stays very large but wraps within the viewport, and the orange asterisk panel stacks below or behind the text without causing horizontal scrolling. Process steps, benefit cards, work panels, and pricing cards move from multi-column rows on wide screens to a single column on narrow ones, the emphasised pricing card keeping its green field in either arrangement. Service rows keep their category name and thumbnail together at both sizes. Both travelling strips scroll within their own overflow at both sizes, using the shorter measured mobile periods on narrow screens. Exact breakpoint widths were not recorded as design intent and must not be presented as measured; choose conservative breakpoints that preserve this hierarchy, keep every control reachable by keyboard, and never rely on hover alone to reveal service thumbnails or row content.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real photography, logos, video, audio, or external media; labelled placeholder panels and text only.
- No availability badge or rating line in the hero, and no star ratings anywhere.
- No contact form, sign-in, search field, or submitted data of any kind; every control is an inert anchor.
- No accordion timing, cursor-tracking thumbnail, or scroll-jacking; the question list is static and thumbnails stay in their rows.
- No annual pricing toggle, currency switcher, or per-seat calculator.
- No further work projects behind "Show More Work", and no case-study pages.
- No blog, team grid, careers section, or news block.
- No reveal animation on mobile beyond resting in the final state, and no invented hover timing for navigation, service rows, or pills.

## Build

One self-contained page with semantic landmarks: a header holding the wordmark, section links, audience link, and booking pill; a main column holding the hero, client strip, process, benefits with testimonial, services, work, pricing, questions, and closing call to action in that order; a footer; and the agency-variant section closing the page. Custom properties for the seven measured colours, transform and opacity for all animation, and the measured durations from the motion table applied exactly: the two strips loop at their desktop and mobile periods, desktop reveal blocks use the 700 ms scale-and-fade as they enter, and thumbnail scale is a plain hover state honouring the recorded 0 ms duration. Every placeholder panel carries a text alternative, every control is keyboard reachable with a visible focus outline, duplicated strip items are hidden from assistive technology, and the page remains fully readable with scripting disabled because all copy, plans, questions, and both strips' items are present in their final state.

## Verify

Check the finished page against this prompt: a top bar with the "Aster & Field" wordmark, the six section links in order, an audience link, and a "Book a call" pill; a cream hero with the headline "Design-Led. Growth-Focused.", one supporting sentence, a "See Plans" pill, and an enormous orange asterisk, with no badge or rating line; a client-logo strip and a review-snippet strip travelling sideways forever at 73480 ms and 68940 ms on desktop and 33140 ms and 28500 ms on mobile, linear, never widening the page; three process steps; six benefit cards beside one deep-green testimonial panel; four service rows named "Branding", "Website & Email Design", "Ads & Social Media", and "Packaging & Collateral", highlighting plainly with thumbnails kept in-row and scaling to about 1.1 on hover with no invented timing; a work grid under "Explore Our Creative Work" with the four fictional project panels and an inert "Show More Work" pill; two pricing cards, "Standard" at $2,900 per month and emphasised "Pro" at $4,950 per month, with the stated delivery windows and call allowances; thirteen fully expanded questions under "Common Questions"; a deep-green closing section inviting a fifteen-minute intro call with a "Book Now" pill; a footer with hello@aster-field.example and a 2026 copyright line; an agency-variant section headlined "Design-Led. Agency-Focused." with plans at $4,595 and $6,595 per month; desktop reveal blocks fading and scaling at 700 ms with cubic-bezier(0.09, 0.12, 0, 1.01) and no reveal timing invented for mobile; only the seven measured hex values anywhere; no external media, no real studio, client, or place names, no addresses other than .example; and reduced-motion mode showing both strips still and every block settled.
