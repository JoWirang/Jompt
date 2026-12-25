---
title: Wren Pocket — Free Local Activities for Parents and Little Kids
sourceUrl: https://maggie-app.com/
siteType: Tech & SaaS
author: agot
tags: parenting app, local activities, playful landing, spring motion, bright green
---

# Wren Pocket — Free Local Activities for Parents and Little Kids

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional free mobile app that helps parents find nearby activities, events, parks, and things to do with young children. You work from measured evidence: exact hex colours, exact pixel type sizes, exact millisecond timings, and named easings. Where a value below is labelled CDP it was rendered in a real headless browser during capture; where it is labelled CSS it was measured in the served stylesheet; where it is labelled JS it was read from transition literals embedded in the served markup. Trust order is CDP rendered first, then CSS measured, then JS literal. Never invent a vaguer substitute for a number given here, and never round a spring into a generic fade.

## Goal

Build one long, joyful, sticker-book landing page that feels like a pocket guide for exhausted parents. The page opens on a saturated mint-green field with enormous deep-green display type, a mascot with tracking eyes, scattered handwritten checklist notes, phone-shaped activity cards, and pill buttons. It then argues, in oversized stacked words, that free sanity-saving activities can be found faster than a toddler can empty a kitchen drawer, shows what the app can do, states a mission to lighten the parental mental load, tells a short origin story, and closes with a download call to action and a compact footer. Every section must read as warm, funny, and competent rather than corporate. The fictional brand is Wren Pocket throughout; no real brand, person, place, price, or copied sentence may appear anywhere in the build.

## Rules

- Use only the fictional brand Wren Pocket, fictional copy written for this specification, and labelled media placeholders. Do not reproduce any real logo, mascot artwork, photograph, app-store badge artwork, or sentence from any existing site.
- Media are labelled placeholders only: for example a rounded rectangle labelled as a phone activity-card placeholder, a circle labelled as a mascot placeholder, and a pill labelled as a store-badge placeholder. Never hotlink an external image.
- Keep every hex colour, pixel size, millisecond timing, delay, stagger, and easing exactly as specified. If a library cannot express a spring with the given stiffness, damping, and mass, use the Web Animations API with the rendered linear easing approximation described in the motion table.
- Motion must never block reading. Content is visible and usable if JavaScript fails, if animation is disabled, or if the visitor prefers reduced motion.
- Respect prefers-reduced-motion: replace springs, rises, and tracking-eye movement with an instant state change or a short opacity crossfade of at most 150ms, and stop any looping drift.
- Buttons and links need visible focus states, a minimum 40px height, and text that remains legible at 390px wide without horizontal scrolling.
- Write amounts, if any are ever needed, in words. This page needs no prices at all; the app is described simply as free.
- Contact details, if shown, use an address at the wrenpocket.example domain and never end a sentence with that address.
- Do not add sections, testimonials, pricing tables, newsletter forms, cookie banners, chat widgets, or analytics placeholders that are not specified here.
- Honest caveat for the builder: this specification was derived from raw served markup, stylesheet dissection, embedded transition literals, and headless CDP capture, without a live interactive browser session. Hover, tap, and menu states that could not be triggered during capture are specified from CSS and JS measurements and are labelled as such in the motion table. Mobile behaviour is specified from the served media queries plus a 390px by 844px CDP pass that showed no horizontal overflow.

# Replica Specification

## §1 Palette and type

Palette, measured in the served inline stylesheet and confirmed by computed style during CDP capture:

- Page field mint: #82eda6. This is the dominant background; the computed body background rendered exactly as this colour.
- Deep green ink: #03594d. All display headlines, body ink on mint, and primary button fills use this colour. It is by far the most frequent colour in the stylesheet.
- Warm paper: #f9f8f4. Used for pale cards and quiet panels that sit on the mint field.
- Sticker yellow: #ffff94. Used for highlight stickers, badges, and small emphatic shapes.
- Pool blue: #aefbff. Used for secondary sticker shapes and activity-card accents.
- Blush pink: #fccddc. Used for soft card accents and checklist-note backgrounds.
- Supporting sticker accents, each used sparingly and never as body text: #f6bbfd, #fdc068, #ff9124, #589af0, #c88cfd, #fc5681, #d8e268, and the muted sage #89a9a1 for hairlines and quiet meta text.
- Pure black appears only as default text colour before styling and must not be used for visible copy; use #03594d instead. White is reserved for text on deep-green buttons and for phone-card surfaces.

Type system, measured from font-family declarations and CDP computed styles:

- Display face: a chunky rounded display sans in the spirit of the measured display family, weight 400 only, always in #03594d, tight line-height between 0.9 and 1.0, slight negative letter-spacing on the largest sizes. A free alternative is Baloo 2 or Fredoka at weight 500 to 600, tightened with letter-spacing of minus 0.02em. Do not use a serif anywhere.
- Hero display size: 120px at a 1920px viewport, in a 1280px-wide block about 480px tall for four lines. A second, hidden breakpoint variant measured 80px; treat 80px as the tablet hero size.
- Stacked-word display size: 100px, line-height about 80px per word row, each word its own block so words can rise independently.
- Section headline size: 32px for the mission sentence, and 48px for mid-level section titles measured in the stylesheet.
- Handwritten face: a casual marker handwriting style for checklist notes and asides, 24px to 33px, rotated between minus 6 degrees and plus 6 degrees. A free alternative is Caveat or Homemade Apple style lettering; keep it legible and never use it for navigation.
- Interface and body face: Inter, weight 400 for body and 500 to 600 for labels. Body copy 16px with line-height 1.5. Navigation labels 12px to 14px, uppercase, letter-spacing about 0.08em. Small meta text 12px. A secondary grotesque measured in the stylesheet may be substituted with Archivo for eyebrow labels at 14px uppercase.
- Buttons: pill shape, 100px border-radius, 40px height, horizontal padding 20px to 24px. The measured contact pill is 112px wide by 40px tall; the measured store pill is 158px wide by 40px tall. Primary pills fill #03594d with white text; secondary pills fill #f9f8f4 with #03594d text and a 1px #03594d outline.
- Cards: 10px border-radius for small cards, 40px radius for large feature panels, 4px radius only for tiny chips. Phone placeholders use a 36px to 44px radius with a 6px to 10px deep-green frame.

Layout constants: page is a single column of full-bleed colour bands with content capped near 1280px and side padding of 24px on mobile growing to 64px on desktop. The captured desktop page height was about 10401px at 1920px wide, so expect a long page of roughly ten viewport heights; do not compress it into a short brochure. Breakpoints measured in the stylesheet are 809px and below for phone, 810px to 1439px for tablet and small desktop, and 1440px and above for large desktop, with an additional 810px to 1199px band. Use exactly those boundaries.

## §2 Header navigation

A slim header sits over the mint hero, transparent, with the fictional wordmark at left and four uppercase links at right: Questions, About, Add a venue, and Contact, followed by a store-download pill. Links are 12px to 14px uppercase Inter in #03594d with generous 28px gaps. The contact link is itself a 112px by 40px pill with 100px radius. The header must not gain a solid background on scroll unless that state is measured; keep it transparent and let sections pass beneath, but ensure link text stays readable over every band by keeping all bands light. On phone widths the links collapse behind a simple menu button; the menu state was not triggered during capture, so its motion is specified from the spring family in the motion table and labelled JS-measured, not CDP-verified. Focus order follows visual order, and the wordmark links back to the top.

## §3 Hero

The hero fills the first viewport on the #82eda6 field. An eyebrow line reads, in fictional copy, meet your pocket guide, set in the display face at about 48px. Below it the main headline at 120px reads: Your pocket guide to surviving parenthood, one activity at a time. Set it in four lines inside a 1280px block, #03594d, line-height 1.0. A mascot placeholder, a friendly round character about 220px across, sits to one side with two eye pupils that track the pointer; the served markup positions the tracking-eyes layer with a translate of 14px horizontally and minus 19px vertically from centre, which is the resting offset to reproduce. Scattered around the headline are handwritten checklist notes on blush and yellow stickers: pack the drinks, breakfast, ballet class, snacks, pack the dummy, more snacks. Each note is rotated a few degrees and rises in with the spring sequence. Two pills sit under the headline: a deep-green download pill and a paper pill reading Find activities near you. A small handwritten aside reads: You are welcome. The hero entrance is the signature sequence of the page: elements start translated down, the mascot by 150px and headline blocks by as much as 400px, then spring into place with staggered delays from 500ms to 1500ms. Reproduce that choreography exactly as tabled; do not replace it with a single fade.

## §4 Stacked-word argument

The second band keeps the mint field and stacks enormous 100px words, one per row, left aligned with playful indentation: FIND, FREE, SANITY-SAVING, ACTIVITIES, FASTER, THAN, YOUR, TODDLER, then a smaller mixed-case line, can empty the kitchen drawer, and a handwritten sign-off, You are welcome. Each word row is about 80px tall. Words alternate alignment slightly and one or two words sit on sticker-yellow or pool-blue highlight shapes with 10px radius. This section is pure typography; no photograph belongs here. Words rise with the long 1550ms spring rendered during CDP capture, staggered in 75ms steps, so the stack assembles like blocks being placed. Keep the words as real text for accessibility, in reading order, even though visually they behave like posters.

## §5 What you can do

A heading reads: With Wren Pocket you can. Below it, three phone-shaped placeholders stand in a row, each about 300px wide with a deep-green frame and a labelled screen placeholder inside: one labelled as a map of nearby activities, one as a list of free events today, and one as a saved favourites screen. Beside or beneath the phones, three short feature rows explain, in fictional copy, finding activities in the local area, filtering by age and energy level, and saving a shortlist for the weekend. Each row has a small sticker icon placeholder in pool blue, blush pink, or sticker yellow. Cards use #f9f8f4 surfaces, 40px radius for the panel, 10px radius for inner chips, and 16px Inter body text. The phones rise 400px into place with the overshoot tween described in the motion table, delayed in 100ms steps across the row.

## §6 Mission band

A deep-green #03594d band reverses the palette. Eyebrow text reads: Our app is on a mission to. The headline, in paper #f9f8f4 display type, reads: help lighten parents' mental load. A supporting sentence at 32px display size reads: Because making memories should not be another thing on your to-do list. The word lighter may be picked out in sticker yellow #ffff94. Handwritten notes reappear at the edges, smaller and in mint. This band is the emotional centre of the page; give it at least 120px of vertical padding on desktop and 72px on phone. Text contrast on deep green must use paper or mint, never sage.

## §7 Origin story

Back on mint or paper, a two-column section tells the origin in fictional copy: Wren Pocket started with two parents, a few glasses of wine, and one big idea: parenting should feel lighter. A second paragraph reads: Wren Pocket is for every parent who has ever felt overwhelmed, isolated, or just out of ideas. A pill link reads: Learn more about our story, with a smaller Read more text link beneath. The opposite column holds a large labelled placeholder for a candid parent-and-child photograph, 40px radius, with a blush-pink offset shadow shape behind it rotated minus 2 degrees. No real person may be depicted; the placeholder label must say so.

## §8 Coverage and closing call to action

A wide band states, in fictional copy, that free activities and kid-friendly parks are covered across the country, with a row of sticker chips naming fictional activity types: playgrounds, story time, splash parks, markets, nature walks, and music classes. The closing headline reads: Turn chaos into chuckles with Wren Pocket. Two store pills repeat, labelled as store-badge placeholders, plus the contact pill. A handwritten aside repeats the snacks joke in fresh wording. Keep this section bright; it is the last impression before the footer.

## §8A Motion Table

Capture summary: headless CDP capture at 1920px by 1000px with load wait, a 3500ms settle, ten 900px scroll steps at 650ms intervals, and a final bottom wait recorded 246 genuine Web Animations API events, all belonging to the page's own entrance and scroll choreography. No consent, loader, spinner, skeleton, player, or challenge artefacts were present. The served stylesheet contains no CSS transition or animation declarations at all; every movement is JavaScript-driven, which is why the table leans on CDP rendered values and JS transition literals. Declared springs render as long linear easing approximations in the browser; both the declared spring and the rendered duration are given so the builder can choose either implementation. Reduced-motion fallback for every row: no translation, no spring, no tracking; content appears instantly or crossfades opacity over at most 150ms. Library for every row: the Motion library for React, or Framer Motion, with the free alternative being the native Web Animations API using the rendered durations and a linear easing sampled from the spring, or GSAP with a custom ease. Scroll behaviour for every row unless stated: play once when the element enters the viewport, never reverse on scroll up, never scrub.

| # | Trigger | Element | From to | Duration / delay / stagger | Easing declared and rendered | Scroll | Library and free alternative | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero headline blocks and sticker notes | translateY 400px to 0, opacity 1 throughout | 400ms duration, delays 900ms, 1100ms, 1200ms, 1300ms, 1400ms across blocks | Declared tween cubic-bezier(0.15, 0.45, 0.15, 1.35) overshoot; rendered exactly as that cubic-bezier | Load only | Motion tween; free alternative WAAPI with same cubic-bezier | CDP and JS |
| 2 | Page load | Mascot placeholder | translateY 150px to 0 | 470ms rendered duration, 1000ms delay | Declared spring damping 30, stiffness 400, mass 1; rendered as linear approximation over 470ms | Load only | Motion spring; free alternative WAAPI linear sample | CDP and JS |
| 3 | Page load | Tracking-eyes layer | Pupils offset to translate 14px, minus 19px resting position, then follow pointer | 400ms duration, 500ms delay for entrance; pointer following is continuous | Declared spring bounce 0.2, duration 400ms; rendered 400ms linear | Load, then pointer move | Motion spring with pointer tracking; free alternative requestAnimationFrame lerp at 0.12 per frame | CDP and JS |
| 4 | Scroll into view | Stacked 100px words | translateY about 120px to 0 with slight settle | 1550ms rendered duration, delays staggered 0ms, 75ms, 150ms, 225ms, 300ms, 375ms, 450ms, 525ms | Declared spring damping 60, stiffness 400, mass 1; rendered as a long linear easing approximation over 1550ms | Once on enter | Motion spring; free alternative WAAPI 1550ms linear sample | CDP and JS |
| 5 | Scroll into view | Checklist notes and small stickers | Rise and settle with overshoot | 400ms rendered duration, delays 3000ms to 3525ms in the captured sequence, staggered 75ms | Declared spring damping 60, stiffness 500, mass 1 at delays 3500ms and 3600ms; rendered 400ms linear approximation | Once on enter | Motion spring; free alternative WAAPI | CDP and JS |
| 6 | Scroll into view | Phone placeholders | translateY 400px to 0 | 890ms rendered duration, delays 4000ms, 4100ms, 4300ms in capture; in build use 0ms, 100ms, 300ms stagger on enter | Declared spring damping 60, stiffness 400, mass 1; rendered 890ms linear approximation | Once on enter | Motion spring; free alternative WAAPI | CDP and JS |
| 7 | Scroll into view | Feature containers | Fade and rise | 720ms rendered duration, delays 3500ms and 3600ms in capture | Declared spring family damping 60, stiffness 500; rendered 720ms linear | Once on enter | Motion spring; free alternative WAAPI | CDP and JS |
| 8 | Scroll into view | Quiet fade elements | Opacity 0 to 1 | 400ms duration, 3000ms delay in capture | Declared and rendered cubic-bezier(0, 0, 1, 1), which is linear | Once on enter | Motion tween; free alternative CSS transition opacity 400ms linear | CDP and JS |
| 9 | Page load | One long ambient drift element | Slow positional drift | 10000ms duration, 0ms delay | Rendered linear | Load, ambient | Motion tween; free alternative CSS keyframes 10000ms linear | CDP |
| 10 | Hover or tap | Pills and links | Scale 1 to 1.04 and background shift between deep green and paper | 200ms, no delay, not triggered during capture | Ease-out; JS-measured family only, not CDP-verified | None | CSS transition transform 200ms ease-out; free alternative is the same CSS | JS |
| 11 | Menu open on phone | Navigation panel | translateY minus 16px and opacity 0 to rest | 400ms, stagger 75ms per link, not triggered during capture | Spring bounce 0.2, duration 400ms, from the declared family | None | Motion spring; free alternative WAAPI | JS |

Notes on honesty: rows 1 to 9 were rendered during CDP capture and their durations and delays are rendered values, not guesses. The very long delays in rows 5 to 8 are capture-sequence delays measured from page load while scrolling; in the build they become enter-triggered staggers of the same relative spacing, which is stated in each row. Rows 10 and 11 could not be triggered without a live interactive session and are labelled JS only. The stylesheet itself declares zero transitions and zero keyframes, verified by dissection, so no CSS-measured motion rows exist for this page.

## Responsive

At 1440px and above, hero type is 120px, stacked words 100px, content cap 1280px, side padding 64px. Between 810px and 1439px, hero type steps down toward 80px, stacked words toward 72px, phones remain three across until 1100px then wrap to two plus one. At 809px and below, everything stacks in one column: hero type about 56px to 64px, stacked words about 52px with 44px rows, mission headline about 40px, phones full width up to 340px centred, checklist notes fewer and smaller so they never cover text. The 390px by 844px CDP pass showed scroll width equal to inner width, so no horizontal overflow, and a mobile page height of about 6063px. The tiny computed first-heading size in that pass came from a hidden breakpoint variant, not the visible headline; do not reproduce a 7px headline. Navigation collapses to a menu button at phone widths. Tap targets stay at least 40px tall. Sticker rotations reduce by half on phone so edges never clip.

## What does not exist

There is no pricing section, no testimonial carousel, no blog, no newsletter form, no search box, no map embed, no video, no canvas scene, and no cookie banner in the captured page. There is no dark mode. There are no CSS keyframe animations and no CSS transitions in the served stylesheet. Do not invent any of these. The only interactive elements are navigation links, store pills, story links, the phone-width menu, and the tracking eyes.

## Build

Build as a single static page with semantic landmarks: header, main with one section per numbered band, and footer. Use real text for every headline, including the stacked words. Implement motion with the Motion library or Framer Motion springs using the declared stiffness, damping, mass, bounce, duration, and delay values; if building without a framework, use the Web Animations API with the rendered durations from the table and a linear easing, accepting a slightly less springy settle. IntersectionObserver triggers each enter animation once. The tracking eyes use pointermove with a lerped offset clamped to plus or minus 14px horizontally and minus 19px to plus 10px vertically around the resting offset. All media are labelled placeholder boxes with role img and an aria-label describing the intended artwork. Fonts load from a free source with font-display swap; if the display face fails, fall back to a rounded system sans without layout shift. No external image, video, or badge asset may be requested.

## Verify

Check at 1920px, 1280px, 810px, and 390px widths: hero headline 120px on large desktop and stepping down as specified, stacked words 100px on desktop, mint field #82eda6 and ink #03594d exact, pills 40px tall with 100px radius, no horizontal scrollbar at 390px. Replay the entrance and confirm headline blocks overshoot with cubic-bezier(0.15, 0.45, 0.15, 1.35) over 400ms at the tabled delays, the mascot springs from 150px down, stacked words assemble with 75ms stagger over the long spring, and phones rise in sequence. Enable reduced motion and confirm all content is present with no translation or tracking. Disable JavaScript and confirm the full page reads in order. Tab through every link and confirm visible focus. Search the built files and confirm the fictional brand is the only brand present, no currency symbol or code appears, and no placeholder hotlinks an external asset.
