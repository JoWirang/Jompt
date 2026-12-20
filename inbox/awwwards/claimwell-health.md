---
title: Claimwell
sourceUrl: https://www.amperos.com/
siteType: Tech & SaaS
author: tole
tags: healthcare-ai, insurance-collections, dark-hero, feature-carousel, faq
---

# Claimwell

## Role

You are a front-end developer building a marketing site for Claimwell, a fictional AI-powered platform that helps invented healthcare providers recover payer revenue they have already earned. Build two views: a long homepage and a short About view. The homepage runs, in order, a thin case-study ticker strip cut off at both edges, a dark header and centred hero over a large pale dashboard panel, a trusted-by logo row, a problem section with three cards, a wide horizontal feature carousel of four large numbered cards, a large monthly-volume figure, a three-step how-it-works grid, three case-study cards, a customer-quote grid, a five-question FAQ list, a centred closing call to action, and a wide dark footer with a very large wordmark. The About view is spare: the same header over a soft lavender ground, a handwritten-style mission line, and two mission statements. Add nothing beyond this specification: no pricing page, no blog index, no careers board, no login form, and no chat widget.

## Goal

One self-contained page that feels warm, calm, and quietly confident rather than clinical: a deep dark-brown hero and footer, a warm cream middle, a large serif headline with one italic word, plain sans-serif body text, white and pale outlined pill buttons, and generous centred spacing. Every visual asset is a labelled placeholder box — the dashboard panel, the logo panels, the case-study and quote cards — because no real photography, logos, or product screenshots are embedded. Motion is exact only where it was measured: a rendered capture at desktop and phone sizes timed the hero and section reveals, the rolling volume digits, the pill and link hovers, and two slow linear marquees that run at the narrow size, and everything else rests in its final readable state unless the motion table records a rendered timing. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, organisations, figures, and copy written in this prompt. No real company, health system, payer, or person is named anywhere.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Cream, white, muted green-grey, and soft lavender tones are described in words and mixed from the measured colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a scroll-driven carousel timing, a ticker timing, a footer blur timing, or an FAQ opening timing; the volume-digit roll and the pill hover use only the rendered timings in the table.
- Respect reduced-motion preferences: when reduced motion is requested, show every section settled and sharp at once, with no marquee travel, no fade, no digit roll, and no sideways card movement.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@claimwell.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: pale collections dashboard with claim queues and recovery charts".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Deepest brown #23120b: the hero and footer ground at its darkest.
- Dark brown #371506: the header, hero, and footer field, and dark text accents on cream.
- Pale peach #ffe8dc: the large pale dashboard panel, soft card tints, and warm highlights on the dark ground.
- Near-black slate #101828: primary body text on the cream middle sections.
- Dark slate #1e2939: headings and strong secondary text on cream.
- Mid slate #364153: secondary body copy and card text.
- Slate grey #4a5565: quiet captions, footer-adjacent small text on light grounds, and hairline-adjacent detail at partial opacity.

White text and the white pill button, the warm cream page background, muted green-grey card tints, and the soft lavender About ground are described in words only; mix them from the measured colours above at partial opacity rather than introducing new hex values. The pale outlined pill is a translucent pale-peach outline over the dark brown.

Typography by character only, never by name. Headlines are a large, warm serif, with a single italic serif word inside the hero headline for emphasis. Body copy, navigation, buttons, cards, and footer links are a plain, neutral sans-serif at comfortable reading sizes. The About mission line is set in a handwritten script character, noticeably more personal than anything on the homepage. The footer wordmark is very large serif or bold sans lettering spanning much of the footer width. Corners are soft: pill buttons are fully rounded, cards carry a generous radius, and the dashboard panel is a large rounded rectangle.

## Ticker strip

At the very top sits a thin strip whose text is cut off at both edges, reading as one line of a longer ticker. The visible fragment reads: "Case Study: How Claimwell helped a regional care network recover $1.8M in 75 days". Render it as a single static centred line clipped by the viewport edges; no ticker travel animation started for this strip in the rendered capture, so do not animate it sideways on an invented schedule.

## Header and hero

A dark header sits on the dark-brown hero ground. At the left is the wordmark "Claimwell". Across the right, in order: "Solutions", "Product", "Case Studies", "About", "Contact", and a pill button "Book a Demo". Only "About" navigates, switching to the About view; every other item is present, focusable, and inert, pointing at an in-page anchor.

Below, centred on the dark brown, the hero headline reads "A calmer standard for payer collections", with the word "payer" in italic serif. The subhead reads: "Claimwell is the AI-powered platform that helps care teams recover the revenue they have already earned — without adding work for your team." Two pill buttons follow: a solid white pill "Request a Demo" and a pale outlined pill "Estimate Your Return". Beneath the buttons sits a large pale dashboard panel, a labelled placeholder reading "Placeholder: pale collections dashboard with claim queues, denial reasons, and recovery charts", wider than the text column and softly rounded. On desktop the pills cross-fade colour, background, and border over 250 ms under the pointer, with no size change recorded; at the narrow size no pill hover timing was recorded, so they keep their resting appearance there.

## Logo row

Under the hero, on the cream ground, a centred line reads "Trusted by leading care organisations". Below it stands a row of blank logo panels — labelled placeholder boxes with no organisation names, because no names are recorded for this build. A slow logo marquee was recorded running at the narrow size at 40000 ms linear infinite, sampled travelling steadily leftward, while no marquee started at the desktop size, where the row rests still; under reduced motion it rests still at every size. Do not invent logo names to fill the panels.

## The Problem

A centred section headed "The Problem", with the subheading "Payer collections are broken" and the line "Denied claims, slow follow-ups, and manual work cost providers billions every year." Three cards stand in a row, titled "Denied claims", "Slow follow-ups", and "Manual work", each a quiet tinted panel with its title and a short supporting line in the same plain tone. Keep the three cards equal in height and calm in colour, using pale peach and muted green-grey described in words.

## The Claimwell Difference

A section headed "The Claimwell Difference", subheaded "AI that works like your best collector", with the line "Claimwell combines AI with human expertise to recover more revenue, faster." Four large numbered feature cards follow in a wide horizontal arrangement, titled in order: "01 — AI-Powered Collections", "02 — Human Expertise", "03 — Real-Time Insights", and "04 — Seamless Integration". Each card is large, softly rounded, and carries its number, title, and a brief supporting sentence. All four cards are readable in the final state and cross-fade card background and text colour over 300 ms when their state changes; no scroll-driven sideways carousel timing was recorded for them, so none is invented, and on narrow screens they stack or scroll within their own row without widening the page.

## Volume figure

A single large figure section: "420K+" set very large, with the line "claims processed every month" beneath it. On desktop the digits roll into their final value over 825 ms linear and the trailing symbol settles over 450 ms ease-out; no digit roll was recorded at the narrow size, and under reduced motion the figure renders at its final value at once. Build no blur reveal, whose timing was not recorded.

## How It Works

A section headed "How It Works", subheaded "From denied claim to recovered revenue in three steps". Three step panels stand in a three-column grid, titled "1. Connect", "2. Collect", and "3. Recover", each with a short plain sentence beneath its title describing that stage in general terms. Keep the steps visually equal; no step is highlighted as active.

## Case Studies

A section headed "Case Studies", subheaded "Real results, real revenue". Three large cards stand in a three-column grid as labelled placeholder panels — for example "Placeholder: case study card for a fictional regional hospital group" — with no invented outcome figures beyond the ticker line above and no real organisation names. The cards are present and evenly sized; their detailed copy is not part of this build.

## What Our Customers Say

A section headed "What Our Customers Say", subheaded "Hear from healthcare leaders". A three-column grid of quote cards follows as labelled placeholder panels, for example "Placeholder: customer quote card from a fictional revenue-cycle director". Invent no named quotations and attribute nothing to a real person; the grid structure and calm card styling carry the section.

## Frequently Asked Questions

A section headed "Frequently Asked Questions" holding five questions as a plain list, in order: "How does Claimwell work?", "Is Claimwell secure?", "How long does it take to get started?", "What types of claims does Claimwell handle?", and "How much does Claimwell cost?" The question rows fade and rise into place over 450 ms ease-in-out with delays of 0 ms and 50 ms between rows, then render as a static list; no answers are part of this build and no accordion opening timing was recorded, so none is invented. If the items are presented as expandable controls, they change state plainly with no fabricated duration and reveal no invented answer copy.

## Closing call to action

A centred block headed "Ready to recover more revenue?" with the same two pill buttons as the hero: "Request a Demo" and "Estimate Your Return". Both are inert in-page anchors with the same 250 ms desktop colour, background, and border cross-fade as the hero pills.

## Footer

A wide dark-brown footer. Near the top, the line "Ready to transform your payer collections?" with two pill buttons, "Book a Demo" and "Estimate Your Return". Four link columns follow. "Product": "Solutions", "Case Studies", "Pricing", "Security". "Company": "About Us", "Careers", "Contact", "Blog". "Resources": "Help Center", "API Documentation", "Status", "Privacy Policy", "Terms of Service". "Specialties": "Medical Billing", "Payer Collections", "Revenue Cycle Management", "Denial Management", "Patient Billing", "Healthcare AI". Only "About Us" navigates, switching to the About view; all other footer links are inert in-page anchors. A very large "Claimwell" wordmark spans the footer. The bottom line reads "© 2025 Claimwell. All rights reserved." beside "Privacy Policy", "Terms of Service", and "Cookies" as plain text links. Footer items render sharp in their final state — no blur animation started in the rendered capture, so no blur-to-sharp timing is invented — and footer links fade slightly under the pointer over 250 ms on desktop.

## About view

The About view keeps the same header over a soft lavender ground described in words. A handwritten-style line reads "Our Mission". Beneath it, two statements: "Payer collections should not stand between providers and the care they deliver." and "Claimwell exists to help healthcare teams recover the revenue they have already earned." Nothing else belongs on this view: no team grid, no timeline, no investor logos, and no contact form. A plain way back to the homepage sits in the header wordmark.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the full homepage, hovering links and controls at each scroll step, and clicking non-anchor controls, with no consent control ever clicked. On desktop, 315 animations were recorded as started and 232 as cancelled, on a page 6,686 px tall; on mobile, 67 were recorded as started and 27 as cancelled, on a page 9,868 px tall. No errors occurred at either size, and the page stayed on the homepage throughout. Rendered timings take priority, then measured stylesheet values, then script literals, and delays are part of each effect where listed. Counts include repeated recordings of the same system as the capture scrolled and hovered, and the many short partial durations in the raw capture are the same transitions interrupted mid-flight, not separate timings. The headline findings against the earlier stylesheet-only table are sixfold. First, the reveals are real and timed at both sizes: a handwritten-style line fades in over 325 ms after a 50 ms delay, the hero and section headlines fade and settle from 10 px above their resting place over 475 ms after a 100 ms delay, the hero sub-block follows over 475 ms after a 200 ms delay, a centred wide content block fades and rises from 10 px below over 500 ms, hairline dividers reveal over 375 ms, lower article rows fade and rise from 10 px below over 450 ms with 0 ms and 50 ms delays, and a centred closing block rises over 425 ms, all ease-in-out; the centred wide block is applied to the dashboard panel and the article-row reveal to the FAQ rows as stated build decisions, since the capture pins the timings but not every element to a named section. Second, the volume figure rolls after all, on desktop only: its digits spin into place over 825 ms linear and its trailing symbol settles over 450 ms ease-out, recorded at three scroll positions, while no digit animation started at the narrow size, where the figure rests at its final value. Third, the two marquees run at the narrow size only: the logo track at 40000 ms linear and a stats track at 18000 ms linear, both repeating indefinitely and sampled travelling steadily leftward on mobile, while neither marquee started on desktop, where the logo row rests still; the stats strip itself is not part of this build, so its timing is recorded only. Fourth, hover is timed on desktop, overturning the earlier still-image reading: pill buttons cross-fade colour, background, and border over 250 ms, and text links fade in opacity over 250 ms, sampled falling to about four-fifths opacity, with footer-style links fading only slightly, all with cubic-bezier(0.4, 0, 0.2, 1); no hover timing was recorded at the narrow size. Fifth, the feature cards change state by colour, not by recorded sideways travel: card background and card text colour cross-fade over 300 ms at both sizes, and small carousel indicator dots change width and background over 300 ms, but no card transform was sampled, so the scroll-driven sideways timing stays not recorded and the dots are recorded only, not added to this build. Sixth, the page ground and header are timed: the page background colour cross-fades over 500 ms and the header container colour over 275 ms at both sizes as dark and cream sections pass. Layered panel fades of 400 ms, 300 ms, and 500 ms and a single 500 ms column transform were also recorded but could not be pinned to a named element, so they are recorded only and not built. The top ticker never started any animation, no blur or filter animation started anywhere, the plain and vertical stylesheet marquees never started, and the FAQ opening was never exercised — the desktop click pass found no non-anchor buttons and the mobile pass found only the small header menu button — so all of those stay not recorded. The About view was not captured, so its motion is not recorded and it renders settled. Anything marked not recorded stays in its final readable state or changes state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Loop | Logo row track, narrow size only | Slow sideways marquee of the blank logo panels, sampled travelling leftward; no marquee started on desktop, where the row rests still | 40000 ms | linear |
| Loop | Stats strip track, narrow size only | Sideways marquee sampled travelling leftward; recorded only, as no stats strip is part of this build | 18000 ms | linear |
| Loop | Plain marquee element | Stylesheet marquee whose duration variable was not resolved; it never started in the rendered capture | not recorded | linear |
| Loop | Vertical marquee element | Stylesheet vertical marquee whose duration variable was not resolved; it never started in the rendered capture | not recorded | linear |
| Load / Scroll | Handwritten-style line | Fades in, at both sizes | 325 ms after a 50 ms delay | ease-in-out |
| Load / Scroll | Hero headline and section headlines | Fade in while settling from 10 px above their resting place, at both sizes | 475 ms after a 100 ms delay | ease-in-out |
| Load | Hero sub-block | Fades in while settling from 10 px above its resting place, at both sizes | 475 ms after a 200 ms delay | ease-in-out |
| Scroll | Centred wide content block, applied to the dashboard panel | Fades in while rising from 10 px below its resting place, at both sizes | 500 ms | ease-in-out |
| Scroll | Hairline dividers | Reveal between sections, at both sizes | 375 ms | ease-in-out |
| Scroll | Lower article rows, applied to the FAQ question rows | Fade in while rising from 10 px below their resting place, delays alternating by row, at both sizes | 450 ms after a 0 ms or 50 ms delay | ease-in-out |
| Scroll | Centred closing block | Fades in while rising into place, at both sizes | 425 ms | ease-in-out |
| Scroll | Layered panel layers | Three layered fades that could not be pinned to a named element; recorded only, not built | 400 ms, 300 ms, and 500 ms | ease-out, ease-out, and cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Load | Hero and logo images, desktop only | Opacity fade-in as the images arrive | 250 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll | Volume figure digits, desktop only | Digits roll or spin into their final value; no digit animation was recorded at the narrow size | 825 ms | linear |
| Scroll | Volume figure trailing symbol, desktop only | Symbol settles beside the rolled digits | 450 ms | ease-out |
| Hover / state change | Feature cards | Card background and card text colour cross-fade, at both sizes; no sideways card transform was sampled | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| State change | Carousel indicator dots | Active dot widens and changes background; recorded only, no dots are added to this build | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Pill buttons, desktop only | Colour, background, and border cross-fade under the pointer, with no size change recorded | 250 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Text links, desktop only | Opacity fades under the pointer, sampled falling to about four-fifths; footer-style links fade only slightly | 250 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll | Page ground | Background colour cross-fades as dark and cream sections pass, at both sizes | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll | Header container | Colour cross-fades with the passing section ground, at both sizes | 275 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll | Tall content column | A single transform transition that could not be pinned to a named element; recorded only, not built | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Loop | Top ticker strip | The strip reads like a ticker but no animation started for it in either capture; build it static | not recorded | not recorded |
| Scroll | Feature cards sideways travel | No card transform was sampled in either capture; build all four cards readable | not recorded | not recorded |
| Scroll | Footer Specialties items | No blur or filter animation started in either capture; build the items sharp | not recorded | not recorded |
| Click | FAQ questions | Accordion opening was not exercised in either capture; build a static question list | not recorded | not recorded |
| Load | About view | The About view was not captured; build it settled | not recorded | not recorded |

## Responsive

Rendered capture verified two sizes: a desktop viewport of 1440 by 900, where the homepage measured 6,686 px tall, and a mobile viewport of 390 by 844, where it measured 9,868 px tall — the same sections stacking into a page roughly half again as tall at phone width. Exact breakpoint widths between those sizes were not recorded, so choose conservative breakpoints that preserve the hierarchy below and never present a breakpoint as measured. At the narrow size the header collapses to the wordmark and a small square menu button at the top right, the hero pill buttons wrap onto their own row, and the logo and stats marquees run, while at the desktop size the full navigation row shows and no marquee runs, the logo row resting still. The reveal timings are the same at both sizes — handwritten line, headlines, sub-block, centred block, dividers, article rows, and closing block — as are the feature-card colour cross-fade, the page-ground and header colour cross-fades, and the tall feature cards; the volume-digit roll and the pill and link hovers were recorded on desktop only, so at the narrow size the figure rests at its final value and controls keep their resting appearance. Keep a single centred column that holds up at narrow widths: the header wordmark and menu button stay reachable without overlap, hero text centres and wraps cleanly, the dashboard placeholder scales to the column width, three-column grids for problem cards, steps, case studies, and quotes collapse to a single column on narrow screens, the four feature cards stack or scroll within their own row, the logo row never widens the page, and the footer columns wrap above the large wordmark, which scales down rather than clipping. Keep every control reachable by keyboard, and never rely on hover alone to reveal content.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real photography, product screenshots, logos, video, or audio; labelled placeholder panels and text only.
- No invented logo names, case-study copy, customer quotations, or FAQ answers.
- No volume-digit roll at the narrow size or under reduced motion, and no blur reveal with an invented timing at any size.
- No scroll-driven feature carousel timing, ticker travel, or footer blur reveal beyond the rendered timings in the motion table, and no marquee at the desktop size.
- No hover effect at the narrow size, and no pill size change on hover at any size.
- No pricing page, blog index, careers board, login form, team grid, or contact form.
- No navigation destinations beyond the About view switch and in-page anchors; other controls are inert.
- No external links other than .example addresses.

## Build

One self-contained page with semantic landmarks: a header with wordmark and navigation, a main region holding the ticker, hero, logo row, problem, difference, figure, steps, case studies, quotes, FAQ, and closing call to action in order, the About view as its own section toggled by the About controls, and a footer with its four columns and large wordmark. Custom properties for the seven measured colours, transform and opacity for any animation, the rendered reveal, digit-roll, hover, and colour cross-fade timings applied exactly as tabled, and the two marquee durations applied at the narrow size only. Every placeholder panel carries a text alternative, every control is keyboard reachable with a visible focus outline, the About switch returns focus sensibly, and the page remains fully readable with scripting disabled because all sections, cards, questions, and footer links are present in their final state.

## Verify

Check the finished page against this prompt: a thin clipped ticker line with the fictional case-study fragment; a dark header with the Claimwell wordmark and the six nav items in order, only About navigating; a centred dark-brown hero with the serif headline and italic "payer", the subhead, the white and outlined pills cross-fading colour, background, and border over 250 ms on desktop, and the large pale dashboard placeholder; the trusted-by line above blank logo panels with no invented names, the logo row resting still on desktop and marqueeing at 40000 ms linear at the narrow size; The Problem with its three cards; The Claimwell Difference with four numbered feature cards all readable; the 420K+ figure rolling its digits over 825 ms linear on desktop and resting at its final value at the narrow size; How It Works in three steps; three placeholder case-study cards and a placeholder quote grid with no invented quotations; the five FAQ questions as a static list with no answers; the closing call to action; a dark footer with its line, two pills, four columns in order, very large wordmark, and bottom line; an About view on soft lavender with the handwritten mission line and two statements and nothing else; only the seven measured hex values anywhere; the headline, handwritten-line, divider, article-row, and closing reveals at their tabled timings at both sizes, the feature-card colour cross-fade at 300 ms, link hovers fading over 250 ms on desktop, the page-ground cross-fade at 500 ms and header colour at 275 ms, the logo marquee at 40000 ms linear and any stats marquee at 18000 ms linear at the narrow size only, the ticker static, the footer sharp, and no invented timing anywhere else; no external media, no real brand, organisation, or person names, and no addresses other than .example; and reduced-motion mode showing everything settled and sharp.
