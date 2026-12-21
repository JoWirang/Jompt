---
title: Glucoline Diabetes Guide
sourceUrl: https://www.lifer-diabetes.com
siteType: Health & Wellness
author: tole
tags: diabetes-support, glucose-monitoring, health-coaching, wellness-app, one-page
---

# Glucoline Diabetes Guide

## Role

You are a front-end developer building the website of Glucoline, a fictional diabetes-support service that pairs a wearable glucose sensor, a phone app and human coaching. The build is one self-contained page, read top to bottom in this order: a soft gradient preloader that fades away on load; a top bar with a wordmark, four section links and one booking button; a centred hero with a large headline, a short supporting statement, a programme call to action, a small testimonial snippet and phone-shaped app panels floating over pale gradient blurs; a trusted-by strip with a member-count line and a repeated row of fictional partner wordmarks; a centred statement section about facing rising diabetes rates together; a feature section with four cards covering sensor delivery, live chat coaching, monthly video visits and readable reports, set beside a phone-style glucose panel; a management section inviting visitors to take a short assessment; a results section with glucose-chart panels and everyday situation cards; a coaching section with four cards arranged around a central statement; a horizontal review carousel band with named fictional testimonials; an answer section with a second assessment call to action; and a footer with link columns and policy links.

Add nothing beyond this specification: no shop, no checkout, no account area, no working booking flow, no pricing table, no frequently-asked-questions list, no search, no chat widget and no second page. Every link and button is an inert placeholder unless this prompt says otherwise. Nothing on the page collects, sends or stores personal or health information, and no form can be submitted.

## Goal

One self-contained page that feels calm, warm and encouraging rather than clinical: white and very pale warm grounds, deep green text and buttons, and soft peach, orange, violet and pink gradient accents used as gentle blurs, card tints and button layers. Headlines are friendly rounded sans-serif lettering; body copy is a clean sans-serif; small labels are plain, quiet text. The story is steady everyday support: a sensor that arrives by post, readings that are easy to read, a coach who answers in chat, and a monthly video visit that turns numbers into next steps. Motion is soft and unhurried: a fading preloader, a hero that settles in, sections that fade and rise on scroll, coaching cards that glide into place, and button labels that roll on hover. Where a duration was not recorded, do not invent one: keep that element settled or moving plainly with no invented timing. All photography, app screens, portraits and chart imagery are labelled placeholder panels, never embedded media. Load nothing external and play no audio.

All health-related wording in this build is fictional sample copy for a design exercise. It makes no medical claim, promises no outcome, and must carry the plain disclaimer given in the footer section: the page is illustrative, is not medical advice, and anyone managing diabetes should follow the guidance of their own clinician.

## Rules

- Use only the fictional brand, people, partners, figures and copy written in this prompt. Do not substitute real names, real organisations, real testimonials or real contact details anywhere.
- Keep the palette to the colour words in the palette section. The measured palette was recorded by count only, with no individual values published for reuse, so write no hex values anywhere in the build, including shadows, gradients, borders and placeholder fills; approximate the described colours with plain colour words or soft tinted panels.
- Type is described by character only. Do not name or load any proprietary font; use a generic rounded, friendly sans-serif stack for headlines and a generic clean sans-serif stack for body text and labels.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or move it plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, suppress the preloader fade, hero entrance, scroll reveals, card glide, label roll and any drifting strip, and show everything settled and fully opaque at once.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@glucoline.example and the support address is care@glucoline.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: phone app screen showing a gentle daily glucose curve".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Counts are fixed: four navigation links, four feature cards, four coaching cards, three results panels and six review cards. Keep them consistent everywhere they repeat.
- The page must stay fully readable with scripting disabled: the preloader must never trap the content behind it, and reveals must never leave text hidden.
- Fictional figures stay fictional: member counts, readings, times and visit cadences are sample values invented for this build and must not be presented as measured results.

# Replica Specification

## §1 Palette and type

No individual measured colour values are available to reuse, so the palette is specified in colour words only and the build contains no hex values at all:

- White: the main page ground, card grounds and the brightest panel fills.
- Very pale warm cream: alternating section grounds, the footer ground and soft panel tints.
- Deep green: primary text, headline text, button grounds and the wordmark.
- Soft peach: gradient blur accents behind the hero, warm card tints and the preloader wash.
- Warm orange: the stronger end of the hero and button gradients and small highlight marks.
- Soft violet: secondary gradient blur accents and one family of card tints.
- Soft pink: the lightest gradient accents, testimonial card tints and decorative circles.

Gradients blend peach into orange and violet into pink at low emphasis, always behind content rather than over text. Borders are thin hairlines in pale warm grey or deep green at low emphasis. Corner rounding is generous on cards, phone panels and buttons, giving the page its soft, friendly character; buttons are fully rounded pills. Shadows are soft, wide and faint, lifting cards and phone panels gently off the pale ground.

Typography by character: headlines use a friendly rounded sans-serif with medium-bold weight, tight leading and slightly softened letterforms, set large in the hero and stepping down through section headings. Body copy uses a clean humanist sans-serif at a regular weight with generous line height. Small labels, eyebrows and meta lines use the same clean sans-serif at a small size, sometimes in deep green capitals with modest letter-spacing. Buttons and navigation links are semibold sans-serif. Numerals in readings, times and counts are tabular so chart labels and meta lines align.

Layout character: full-bleed pale sections with a wide centred column, fluid viewport-scaled type and spacing, and large vertical rhythm between sections. The hero centres its text over gradient blurs with phone panels below. Feature cards form a four-column row beside a phone-style panel. Results panels and coaching cards sit in centred grids, reviews form a horizontal carousel band that overflows the column edge, and the footer spreads link columns over a pale ground.

## Preloader

A full-screen overlay in a soft peach-to-pink gradient wash covering the page on load, with a small centred wordmark line in deep green reading "GLUCOLINE" and a simple drawn arc suggesting a gentle glucose curve. It fades away shortly after load following the motion table and is then removed from display entirely; it never returns. There is no skip button, no progress percentage and no spinner. With scripting disabled or reduced motion requested it is absent entirely so the hero is immediately readable.

## Header

A top bar sitting over the hero: the wordmark "Glucoline" in bold deep green rounded type on the left, four centred section links labelled "Programme", "Stories", "Journal" and "Contact", and one pill-shaped deep green booking button on the right labelled "Book an intro call". The bar is transparent over the hero at rest and gains a pale ground as the page scrolls, following the motion table where recorded. Navigation links are plain deep green text; the booking button carries the gradient layer and label-roll hover described in the motion table. On narrow screens the centred links give way to a simple menu button; the exact narrow arrangement is covered honestly in the responsive section. All header controls are inert anchors.

## Hero

A centred hero on white over large, very soft peach, violet and pink gradient blurs. A small deep green eyebrow pill reads "STEADY SUPPORT, EVERY DAY". Beneath it, a large rounded deep green headline over two or three lines: "Understand your glucose, one calm day at a time". A short supporting paragraph in muted green-grey follows: "Glucoline pairs a small wearable sensor with a friendly app and a coach who actually replies, so patterns become plain language and plain language becomes a plan you can keep." Beneath that, a deep green pill call to action labelled "See how the programme works", ringed by a slowly rotating gradient border layer and carrying the gradient layer and label-roll hover from the motion table.

Below the call to action sits a small testimonial snippet card in pale pink: five drawn stars, the line "The first month felt like someone finally translated my numbers for me." and the attribution "Mara, member since spring". Around and below the snippet, two or three phone-shaped placeholder panels with generous rounding show labelled app screens: "Placeholder: phone app screen with a gentle daily glucose curve and a calm green range band", "Placeholder: phone app screen with a coach chat thread and a short encouraging reply" and "Placeholder: phone app screen with a weekly summary card and three plain-language notes". Small decorative circles and a star mark float near the panels. The hero tag, description and call to action fade in on load following the motion table.

## Trusted-by strip

Directly under the hero, a full-width strip on very pale warm cream. A centred small line reads "Trusted by 12,400 fictional members and the teams who support them". Beneath it, a single row of fictional partner wordmarks in muted deep green plain type, repeated so the row can drift as a seamless band: "Northfield Clinics", "Harbour Health", "Meadowbrook Care", "Alder & Pine", "Fernway Wellness" and "Copperline Insurance". These are invented names set as text, never logos. The row drifts sideways in an endless seamless loop following the motion table, and rests settled under reduced-motion preferences. The strip carries no links.

## Statement section

A centred statement section on white. A small deep green eyebrow reads "WHY WE EXIST". Beneath it, a large rounded deep green statement paragraph, centred and limited to a comfortable measure: "Diabetes is rising in almost every neighbourhood, and nobody should have to decode it alone. We built Glucoline so steady readings, kind coaching and clear next steps arrive together, in language that respects your life." A short supporting line in muted green-grey follows, noting that the programme is designed to sit alongside, never instead of, a member's own care team. No statistics count up and no figures animate.

## Feature section

A section on very pale warm cream with a deep green eyebrow reading "THE PROGRAMME" and a large rounded heading: "Everything in one gentle routine". A lead paragraph in muted green-grey explains that four parts work together. The main layout pairs a four-column row of feature cards with a phone-style glucose panel, or places the panel beside the cards where width allows. Each card is white with generous rounding, a small drawn icon in a tinted circle, a bold deep green heading and two lines of muted text. The four fictional features, in order:

- "Sensor delivered to your door" — a small wearable sensor arrives by post with plain instructions and a spare, so starting never means a trip across town.
- "Live chat with a coach" — message a named coach inside the app and get a thoughtful reply the same day, in words rather than jargon.
- "Monthly video visit" — once a month, sit down by video to review patterns together and agree one or two small next steps.
- "Reports you can read" — weekly and monthly summaries turn curves into sentences, ready to share with your own clinician if you wish.

Beside the cards, a tall phone-shaped placeholder panel labelled "Placeholder: phone-style glucose panel with a soft curve, a shaded target band and three labelled moments of the day". Sample readings on the panel are fictional, for example a morning value, a post-lunch value and an evening value, each with a plain time label; they illustrate layout only and claim nothing. The card grid fades and rises on scroll following the motion table, and on hover-capable screens each card's tinted background layer and border colour ease in following the motion table.

## Management and assessment section

A centred section on white with a deep green eyebrow reading "WHERE TO START" and a rounded heading: "A clearer picture of your days". Two or three short paragraphs in muted green-grey describe, in fictional terms, how members use the sensor and app to notice patterns around meals, walks, sleep and busy workdays, and how a coach helps turn those patterns into small, keepable changes. Beneath the text, a deep green pill call to action labelled "Take the two-minute check-in" and a quiet note: "A short set of questions about your routine. No account, no obligation." The button is inert; no questions open, nothing is asked and nothing is submitted. A wide placeholder panel beneath is labelled "Placeholder: calm lifestyle photograph of a member checking the app over breakfast".

## Results section

A section on very pale warm cream with a deep green eyebrow reading "EVERYDAY PATTERNS" and a rounded heading: "Small shifts, seen clearly". A lead line in muted green-grey stresses that these are illustrative sample panels, not promised outcomes. Three results panels sit in a centred grid; each is a white card with a placeholder chart area, a bold deep green title and two lines of text:

- "After-lunch walks" — a sample curve panel labelled "Placeholder: glucose chart comparing two fictional afternoons, one with a short walk after lunch", with text about noticing how a gentle stroll changes the shape of an afternoon.
- "Breakfast experiments" — a sample curve panel labelled "Placeholder: glucose chart comparing two fictional breakfasts across one morning", with text about trying one change at a time and watching the morning respond.
- "Sleep and mornings" — a sample curve panel labelled "Placeholder: glucose chart across a fictional night into an early morning", with text about steadier nights and calmer starts.

Beneath the panels, a quiet disclaimer line in small muted text: "Sample panels with invented values, shown to illustrate the layout. Individual experiences vary, and this page makes no medical claim." The grid fades and rises on scroll following the motion table.

## Coaching section

A section on white built around a central statement. In the middle, a deep green eyebrow reading "YOUR COACHING TEAM" and a large rounded heading: "People first, numbers second". A supporting paragraph explains that coaches are fictional here, but in the spirit of the design they are named, reachable and unhurried. Four coaching cards are arranged around the central statement, two to each side on wide screens: each card is pale cream or pale pink with generous rounding, a portrait placeholder panel, a bold name, a role line and one sentence of approach. The four fictional coaches:

- "June Hartley" — Lead Coach. "We start with your actual week, not an ideal one."
- "Tomas Reyes" — Nutrition Coach. "Small swaps you enjoy beat strict rules you abandon."
- "Priya Anand" — Movement Coach. "Ten gentle minutes after meals can be a real beginning."
- "Sam Whitfield" — Sleep & Routine Coach. "Steady evenings make steadier mornings."

Portrait panels are labelled, for example "Placeholder: warm portrait of a fictional coach against a pale studio ground". The cards glide into place on scroll following the motion table; in the build a rise into place at the same timing is acceptable.

## Review carousel

A horizontal band on very pale warm cream with a deep green eyebrow reading "MEMBER STORIES" and a rounded heading: "In their own words". Six review cards sit in a row that overflows the column edge, suggesting a carousel; simple previous and next arrow buttons sit at the band's edge, and a thin progress bar under the row fills as the carousel advances, both following the motion table. Each card is white with generous rounding, five drawn stars, a short fictional testimonial in muted green-grey, and an attribution with a first name, a fictional town and a month. The six fictional reviews, in order:

- "I stopped dreading the numbers. Now I check, I understand, and I get on with my day." — Mara, Northfield, March.
- "My coach noticed my late lunches before I did. One small change, and afternoons feel easier." — Daniel, Harbour Town, April.
- "The weekly report reads like a letter, not a spreadsheet. I actually open it." — Sofia, Meadowbrook, May.
- "Sensor arrived on a Tuesday, first chat the same evening. Starting was painless." — Ben, Alder City, June.
- "We agreed one goal a month. Twelve months on, the habits feel like mine." — Grace, Fernway, July.
- "Sharing the summary with my clinician made our appointments far more useful." — Omar, Copperline, August.

No review claims a medical outcome; every statement is about clarity, support and routine. Where a review's text is longer than its card, the text block scrolls gently upward inside the card following the motion table; short reviews rest still, and all review text is fully readable with scripting disabled or reduced motion requested.

## Answer section

A centred closing section on white over soft peach and violet gradient blurs. A deep green eyebrow reads "READY WHEN YOU ARE". A large rounded heading follows: "Your health, looked after with patience". A short paragraph invites the visitor to begin with the short check-in or an intro call, and repeats that the programme works alongside their own care team. Two pill calls to action sit side by side: a deep green "Take the two-minute check-in" and a pale outlined "Book an intro call". Both are inert anchors with the gradient layer and label-roll hover from the motion table. The section grid fades and rises on scroll following the motion table.

## Footer

A footer on very pale warm cream with a hairline top border. The wordmark "Glucoline" in bold deep green sits at the left with a short line beneath: "Steady support for everyday glucose management." Link columns spread across the width: "Programme" (Overview, Features, Stories), "Company" (Journal, Careers, Contact) and "Support" (Help centre, Privacy, Terms). Every link is an inert anchor or points to an .example address; the contact line repeats hello@glucoline.example and care@glucoline.example. A plain disclaimer paragraph in small muted text reads: "Glucoline is a fictional service created for a design exercise. This page is illustrative only, is not medical advice, and does not diagnose, treat or promise any health outcome. If you live with diabetes, please follow the guidance of your own clinician." The bottom bar carries the copyright line "© 2026 Glucoline. All rights reserved." on the left and quiet "Privacy" and "Terms" links on the right.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered capture timings take priority, then measured stylesheet values, then script literals. Placeholder panels rest still; no media playback, loop length or chart animation is claimed anywhere.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Gradient preloader fades away | Page load | Preloader overlay | 600 ms | 0 ms | power1.out | Measured script literal; the overlay is removed from display after fading and never returns. |
| 2 | Hero content fades in | Page load | Hero tag, description and call to action | 600 ms | 0 ms | power1.out | Measured script literal for the hero entrance elements. |
| 3 | Hero star and circle marks fade in | Page load | Decorative hero marks | 450 ms | 0 ms | not recorded | Measured script literal; keep the marks settled if this cannot be matched plainly. |
| 4 | Section content fades and rises | Scroll into view | Feature, results and answer section grids | 600 ms | 0 ms, with a 150 ms stagger between children | power1.out | Measured script literal; children rise a small offset while fading in, once each. |
| 5 | Coaching cards glide into place | Scroll into view | Four coaching cards | 1200 ms | 0 ms | power1.out | Measured script literal; cards move from stacked centre positions into their layout. A rise into place at the same timing is acceptable. |
| 6 | Partner wordmark row drifts sideways | Continuous | Trusted-by strip row | 15000 ms | 0 ms | linear | Rendered capture in both viewports: an endless loop travelling one full repeated width; duplicate the row so the loop is seamless. |
| 7 | Hero button gradient border rotates | Continuous | Hero call-to-action border layer | 3000 ms | 0 ms | linear | Rendered capture in both viewports: an endless rotation of the border layer only; the label stays still. |
| 8 | Review carousel advances | Carousel step | Review card row | 1000 ms | 0 ms | ease | Rendered capture in both viewports for the row's transform. The interval between automatic steps is not recorded, so do not invent one: advance on the arrow buttons, and only auto-advance if it can be done without claiming a measured interval. |
| 9 | Review progress bar fills | Carousel step | Progress bar under the review row | 600 ms | 0 ms | ease-in-out | Rendered capture in both viewports for the bar's width. |
| 10 | Long review text scrolls upward inside its card | Review card shown | Review text block | 1213 ms to 6860 ms on desktop widths; 1383 ms to 5840 ms on phone widths | 0 ms | ease | Rendered capture in both viewports; the recorded duration varied by card, longer text taking longer. Apply only where text overflows its card, keep every word reachable, and rest still under reduced motion. |
| 11 | Button label characters roll upward | Hover | Pill button labels | 400 ms | 0 ms, with a 20 ms stagger per character | power2.out | Measured script literal across the pill buttons. A whole-label roll at the same timing is acceptable. |
| 12 | Button gradient layer fades in | Hover | Pill button background layer | 300 ms | 0 ms | ease-in-out | Rendered capture and measured stylesheet value agree. |
| 13 | Header booking button background and gradient grow | Hover | Header booking button layers | 350 ms | 0 ms | ease-in-out | Rendered capture: background opacity, gradient size and corner radius move together; the button outline and shadow respond at 300 ms ease-in-out. |
| 14 | Feature card tint and border ease in | Hover | Feature card background layer and border | 300 ms | 0 ms | ease-in-out | Rendered capture on desktop widths; hover styles are gated to wider, hover-capable screens. |
| 15 | Button icon turns | Hover | Small round icon buttons | 300 ms | 0 ms | ease-in-out | Rendered capture for the icon transform. |
| 16 | Scrolled header background fades in | Scroll | Header background layer | 350 ms | 0 ms | ease-in-out | Rendered capture on phone widths and measured stylesheet value; the pale header ground arrives as the page scrolls. |
| 17 | Blurred pill backdrop settles | Scroll or state change | Blurred secondary pill buttons | 300 ms | 0 ms | ease-in-out | Rendered capture for the backdrop filter transition; keep the blur subtle and the label legible at all times. |

Anything not listed here — navigation dropdown movement, footer reveal timing, a looping hero icon rotation and the carousel's automatic step interval — is not recorded for this build: keep those elements settled or moving plainly with no invented timing. Media playback itself is never claimed: placeholder panels rest still and no loop length is stated for them.

## Responsive

The design was captured at a desktop viewport of 1440 by 900 and a phone viewport of 390 by 844, and both captures ran the full page height with the same section order, so the single-column reading order below is evidence-based rather than guessed. Exact intermediate breakpoints are not recorded; choose plain, sensible switch points and do not claim measured values for them.

On wide screens the header shows the wordmark, four centred links and the booking button in one row; the hero centres its headline, supporting text, call to action and testimonial snippet over gradient blurs with phone panels below; feature cards form a four-column row beside the phone-style glucose panel; results panels sit three abreast; coaching cards flank the central statement two to a side; the review row overflows the column edge as a carousel band; and the footer spreads its link columns across the width.

On phone widths the header keeps the wordmark and the booking button in the top row while the centred section links leave that row, so provide a simple menu button for them and keep the booking action reachable. Hero text, call to action, snippet and phone panels stack in one centred column, with phone-specific imagery proportions. Feature cards sit two abreast at phone width; management, results, coaching and answer content stack in one column with cards at full width; the review carousel still advances one card at a time with its progress bar; and footer columns stack above the disclaimer and bottom bar. Hover-only effects — the label roll, gradient layers, feature-card tint and icon turn — are gated to hover-capable screens and must never hide content on touch devices. The drifting partner strip, rotating hero-button border and scrolling review text keep their measured timings at both widths and all rest settled under reduced-motion preferences. Nothing may overlap, clip or require horizontal scrolling of the page itself at either captured width.

## What does not exist

- No pricing table, price list or plan comparison anywhere on the page, and no navigation entry promising one.
- No frequently-asked-questions list or accordion of questions and answers.
- No second page: journal, careers, privacy and terms entries are inert anchors, not destinations.
- No shop, checkout, basket, account area, sign-in, dashboard or member portal.
- No working booking flow, calendar, assessment questions, form, input field or anything that can be submitted.
- No live chat widget, chatbot, newsletter prompt, popup or award badge.
- No consent or cookie banner of any kind.
- No real photography, real app screenshots, real logos, embedded video, canvas scene or frame element; every visual is a labelled placeholder panel or a simple drawn shape.
- No medical claim, diagnosis, treatment promise, outcome statistic or real testimonial; all figures, readings and reviews are fictional sample content.
- No search, filter, sorting control or language switcher.

## Build

Build one self-contained page with no external requests: inline styles and one small inline script only. Structure the page in the order specified: preloader, header, hero, trusted-by strip, statement, feature section, management and assessment, results, coaching, review carousel, answer section and footer. Use semantic landmarks, a single top-level heading in the hero, and section headings in order. Draw icons, stars, arcs and decorative circles as simple inline shapes; render every photograph, app screen, portrait and chart as a labelled placeholder panel in the palette's pale tints. Approximate all colours with plain colour words or soft tints and write no hex values. Use a generic rounded sans-serif stack for headlines and a generic clean sans-serif stack for body text; load no font files. Implement the motion table exactly: the preloader fade, hero entrance, scroll reveals with their stagger, coaching-card glide, drifting partner strip, rotating hero-button border, carousel advance with its progress bar, scrolling review text and the button hover effects at their measured timings, using an intersection observer for scroll triggers. Keep any motion marked not recorded settled, and build every timed row in the table at its measured value. Honour reduced-motion preferences by showing everything settled at once, and keep the page fully readable with scripting disabled. All links are in-page anchors or .example addresses, and every control that is not specified as moving is inert.

## Verify

- Open the page with scripting enabled: the gradient preloader fades away once and never returns, the hero settles in, and no banner or popup appears at any point.
- Scroll the full page slowly: feature, results and answer grids fade and rise once each with the specified stagger, coaching cards glide into place, and nothing stays hidden.
- Hover every pill button: the label rolls and the gradient layer fades in at the specified timings; hover the header booking button and a feature card and confirm their background, border and tint responses at the specified timings.
- Watch the partner strip drift in a seamless loop, the hero button's gradient border rotate, and the review carousel advance with its progress bar; a long review's text scrolls gently inside its card.
- Count the fixed elements: four navigation links, four feature cards, four coaching cards, three results panels and six review cards, with the same fictional names and figures everywhere they repeat.
- Confirm absences: no pricing table, no frequently-asked list, no form or input, no chat widget, no consent banner, no embedded media and no external request of any kind.
- Read every health-related sentence: all copy is fictional and illustrative, no outcome is promised, and the footer disclaimer is present and legible.
- Resize from a wide desktop width down to a narrow phone width: sections stack in one column, text stays readable, phone panels and cards never overlap, and the review row remains reachable.
- Enable reduced motion and reload: preloader, reveals, glide, roll and any drift are suppressed and the whole page is settled and opaque at once.
- Disable scripting and reload: the full page, including every heading, card and the footer disclaimer, is readable with nothing trapped behind the preloader.
