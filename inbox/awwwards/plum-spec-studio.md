---
title: Plum Spec Studio
sourceUrl: https://usejointly.com/
siteType: Agency & Studio
author: tole
tags: agency, dark-plum, pill-navigation, marquee, construction-marketing
---

# Plum Spec Studio

## Role

You are a front-end developer building a one-page marketing site for Plum Spec Studio, a fictional creative agency that works only for the building-products supply chain — manufacturers, distributors, merchants, and hire brands. The page is a single scrolling column on a dark charcoal-plum ground: a floating white pill navigation, a centred dark hero with a large headline, supporting copy, two calls to action and a client-logo row, a trusted-by statement, expandable service rows, work and case-study highlights, reasons and process steps, repeating testimonial rows, results and metrics, resource and insight cards, a newsletter signup panel, and a large footer with company, case-study, service, and legal link columns. A compact paraphrased about summary sits inside the page structure. Add nothing beyond this specification — no pricing page, no checkout, no login, and no chat widget.

## Goal

One self-contained page that feels like a confident specialist agency: dark plum ground, white cards and text, vivid violet buttons and accents, bold rounded headlines, pill-shaped controls, and slow continuous marquee rows carrying logos and testimonials. Copy is short, warm, and in English throughout, written for this fictional studio. Every logo, avatar, project image, background clip, and the newsletter panel is a labelled placeholder panel described in words, because no real photography, video, logos, or forms are embedded. Motion is recorded honestly in the motion table: rendered capture timings take priority, then measured stylesheet values, and where nothing was measured the element rests in its final readable state or changes plainly with no invented timing. Load nothing external and play no audio or video.

## Rules

- Use only the fictional studio name, clients, people, places, metrics, and copy written in this prompt. No real brand, client, person, or place name appears anywhere in the build.
- Keep the palette to the seven measured hex values in the palette section; every other colour is named in words only. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element static, settled, or closed, or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, stop every marquee and rotation loop and show every section settled at once.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@plum-spec.example and the phone number is the fictional +1 (555) 010-9350.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: muted background clip of a building-products warehouse at dusk".
- No banner, popup, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, even though a cookie notice exists on the reference.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Charcoal plum #2f282f: the dark page ground, heading text on light cards, and the deep footer panel — the signature colour of the page.
- White #fff: the floating pill navigation, cards, and text on the dark ground.
- Vivid violet #874fd4: primary buttons, the contact pill, and accent highlights.
- Light lavender #efeafc: soft tinted section panels behind services and resources.
- Lavender #c5b5f3: secondary accents, marquee card edges, and quiet highlights on dark.
- Off-white #fbfafe: the lightest page tint where sections lift off the dark ground.
- Light graphite #3a333a: raised dark panels, service-row surfaces, and card borders on dark.

Everything else is colour in words only: translucent black shadows under the pill navigation and cards, and the placeholder panels in flat named tones — dusty lilac, warm sand, soft sage, powder blue, pale amber, and muted rose — standing in for project imagery, avatars, logos, and the background clip. Do not convert any of those named tones into hex values.

Typography by character only, never by name. A bold rounded sans-serif carries the headlines with a friendly, chunky feel; a clean sans-serif carries body text, interface labels, and buttons. Small labels are spaced uppercase. Inline text runs from about 16–18 px body text and small uppercase labels through display headings at roughly 36, 48, 60, and 72 px steps on wide screens, scaling down on narrow ones. Corners are fully round on the pill navigation and pill buttons, generously rounded (about 16–24 px) on cards and panels, and lightly rounded on small elements.

## Floating pill navigation

A white pill-shaped navigation bar floats over the dark ground near the top of the page, detached from the edges with a soft shadow: the studio wordmark "Plum Spec" at the left, a row of links in the centre — Services, Work, Insights, Resources, AI Search, and Company — several of them dropdown toggles, and one vivid violet pill contact button at the right labelled "Get in touch". Navigation links gain a background and colour emphasis on hover at the measured timing in the motion table, and the contact button's border and background emphasise on hover. On narrow screens the links collapse behind a menu button; opening it drops the menu panel down at the measured mobile timing in the motion table. The bar itself eases its transform and width when it hides and returns on scroll, at the measured timings in the motion table. No search field is built; the AI Search label is a plain link to an in-page anchor.

## Hero

The hero centres its content on the dark ground: a small uppercase label naming the specialism, a very large bold rounded headline in the spirit of "The marketing studio built for the building-products supply chain", one paragraph of supporting copy about turning technical product ranges into brands and campaigns that specifiers choose and trade customers stay loyal to, and two pill calls to action side by side — a vivid violet primary and a quiet outlined secondary. Behind or beneath the copy sits a still labelled placeholder panel for a muted background clip; no video plays and no play control is built. The hero content was observed fading and rising into place on load, but no measured timing maps to that entrance, so it renders settled and fully readable. The fluid pill buttons sweep their colour and pseudo-element fill on hover at the measured timing in the motion table.

## Client-logo row and trusted-by statement

Beneath the hero calls to action, a full-width row of fictional client wordmarks travels sideways in a slow continuous loop, duplicated so the loop reads seamlessly. Use invented names set in type only, for example Northbeam Panels, Harborfix, Kiln & Co, Vertex Hire, Meadowstone, Brightline Roofing, Cobalt Merchants, and Fernwood Timber; no logo images are embedded and no entry is a link. The loop duration is the measured stylesheet value in the motion table; it was observed moving on the reference homepage, while the measured classes were served on a companion page, so the mapping is disclosed there. A centred trusted-by statement follows, in the spirit of "Trusted across the building-products supply chain", with one short supporting line.

## Expandable services

A services section on a light lavender panel stacks expandable rows, each row carrying a large service name, a one-line descriptor, and an arrow-link affordance. Six fictionalised services, in order:

1. Brand identity — identities and guidelines that merchants and specifiers take seriously.
2. Brochures and catalogues — technical literature that sales teams can actually use.
3. Websites — fast, easy-to-edit sites that turn specifiers into enquiries.
4. Campaigns — launches across landing pages, social, and email.
5. Email and social — retained programmes that keep trade customers loyal.
6. Direct mail — print that reaches specifiers, merchants, and buyers directly.

Rows were observed expanding and collapsing on click, but no measured timing maps to the height change, so rows render closed and static, or open plainly with no invented duration. The arrow links inside rows slide their text and icon sideways and fade the icon at the measured timings in the motion table. No row opens a case-study page.

## Work highlights and stacked cards

A work section headed in the spirit of "See the work behind the results" holds white rounded case-study cards in a grid, each with a labelled placeholder image panel, a fictional client name, a short outcome line, and category tags such as brochures, email design, or website design. One featured sequence presents its cards as a stacked deck: as the reader scrolls, each card folds away to reveal the next. That fold is driven by a scroll timeline with no fixed duration — rendered capture confirms the animation running with an automatic duration tied to scroll position — so build it as a scroll-linked fold, never as a timed animation. Previous and next controls for the stack ease their transform on hover at the measured timing in the motion table. No card opens a project detail page.

## Radial card marquee

A radial marquee section arranges fictional testimonial or client cards in a slow rotating ring around a central statement, with small dot controls beneath. The ring rotates continuously at the measured rendered timing in the motion table — one full turn over two minutes, linear, looping — on both wide and narrow screens. The dot controls ease their colour on hover and selection at the measured timing in the motion table. Cards inside the ring are labelled placeholder panels with invented names and roles; nothing in the ring is a link.

## Reasons and process

A reasons section headed in the spirit of "Built for one industry. Built to get you chosen" pairs two paraphrased paragraphs — the studio works exclusively with building-product manufacturers, distributors, specialist contractors, and trade suppliers, and turns complex technical ranges into brands and campaigns that win specifications — with a short list of proof points. A process section follows, headed in the spirit of "A simple process, from first conversation to final report", with four numbered steps: a first conversation to shape the brief, timeline, and budget; strategy, copy, design, and build handled together by one team; launch across the chosen channels; and a clear report at the end of every period. Steps sit as light graphite or white rounded cards in a row on wide screens, stacking on narrow ones.

## Testimonials

A testimonials section headed in the spirit of "What our clients say" carries repeating rows of white testimonial cards travelling sideways in a very slow continuous loop, duplicated for a seamless repeat, at the measured stylesheet duration in the motion table, with the same mapping disclosure as the logo row. Each card holds a short invented quotation, a fictional person's name and role, and a labelled placeholder avatar panel in a flat named tone. Eight invented voices are enough, for example a marketing director praising responsiveness, a chief executive noting reduced creative spend, and a brand manager describing a catalogue launch. No quotation is copied from any real person.

## Results and metrics

A results band on the dark ground presents four large metric figures with small labels, all fictional: a 4.8/5 client rating, 15+ retained clients, 10,000+ creative outputs, and a 40% average reduction in creative spend. Figures are set in the bold rounded display face in white with lavender labels. No counting-up animation is recorded, so figures render settled at their final values.

## About summary

A compact about summary repeats the pill navigation's promise in one panel: a heading in the spirit of "The creative studio built for the supply chain", two paraphrased paragraphs about a lean, director-led team founded to give building-product brands marketing that matches the quality they deliver, three values in short cards — speak the industry's language, work jointly with the in-house team, and keep everything transparent — and the metrics repeated in miniature. No team photography is built; if a visual is needed, use one labelled placeholder panel describing a studio table covered in printed proofs and product samples.

## Insights and resources

An insights section headed in the spirit of "Insights for the building-products sector" holds resource cards as white rounded panels, each with a labelled placeholder cover panel, a category label, a short invented article title, and an arrow link. Four cards are enough, covering topics such as how specifiers choose, catalogue launches, email that trade customers open, and what AI search recommends. A small index-style feature card asks which brands AI assistants recommend to specifiers, with a plain link to an in-page anchor; no live index, ranking tool, or search field is built. Card arrow links use the measured arrow-link timings in the motion table, and the carousel arrow buttons, if built, ease their colour at the measured timing there.

## Newsletter panel

A newsletter signup panel in vivid violet or light lavender carries a heading "Newsletter", one line inviting practical marketing notes for building-product brands, and a static email field shape with a pill subscribe button rendered as labelled placeholder elements. No form element is built, nothing submits, and no address is collected.

## Footer

A large footer on the darkest panel opens with a contact heading in the spirit of "Got a project in mind? Let's talk", the fictional email hello@plum-spec.example, and the fictional phone +1 (555) 010-9350. Below, link columns spread across the panel: Company, Services, Work, Insights, and Legal, each with four to six plain text links to in-page anchors or .example addresses. Footer links ease their colour on hover at the measured timing in the motion table, on both wide and narrow screens. A quiet bottom row carries a fictional copyright line for Plum Spec Studio and privacy and terms labels as in-page anchors. No map, form, or social feed is built; social labels point to .example addresses.

## §8A Motion Table

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Radial card ring rotates one full turn, looping | Page load, continuous | Radial marquee list of client cards | 120000ms | 0ms | linear | Rendered capture on both viewports: a looping rotation animation at this duration, still running at the end of each pass |
| 2 | Stacked case-study cards fold away as the reader scrolls | Scroll | Three stacked work cards | not recorded | not recorded | linear | Rendered capture on both viewports: the fold animation runs with an automatic, scroll-timeline duration and no fixed millisecond value; build it scroll-linked, never timed |
| 3 | Client-logo row travels sideways in a continuous loop | Page load, continuous | Client-logo marquee row | 50000ms | not recorded | linear | Measured stylesheet loop, a later rule overriding an earlier 80000ms rule; movement observed on the reference homepage while the measured classes were served on a companion page, so the mapping is disclosed; not isolated in rendered capture |
| 4 | Testimonial rows travel sideways in a continuous loop | Page load, continuous | Testimonial marquee rows | 150000ms | not recorded | linear | Measured stylesheet loop with the same companion-page mapping disclosure as row 3; not isolated in rendered capture |
| 5 | Fluid pill buttons sweep colour and pseudo-element fill | Hover | Hero and navigation pill buttons | 700ms | 0ms | cubic-bezier(0.625, 0.05, 0, 1) | Rendered capture on the desktop viewport: colour and transform transitions at this duration and easing on the fluid buttons and their pseudo-elements; some events ended early when the pointer left, which does not change the recorded duration |
| 6 | Navigation links gain background and colour emphasis | Hover | Pill navigation links and dropdown toggles | 300ms | 0ms | ease | Rendered capture on the desktop viewport, matching the measured stylesheet rule |
| 7 | Contact button border and background emphasise | Hover | Pill navigation contact button | 300ms | not recorded | ease | Measured stylesheet border-colour and background-colour transition; not separately isolated in rendered capture, so labelled measured, not rendered |
| 8 | Arrow-link text and icon slide sideways | Hover | Arrow links in service rows and resource cards | 500ms | 50ms to 75ms | cubic-bezier(0.32, 0.72, 0, 1) | Rendered capture on the desktop viewport: translate transitions at this duration with staggered delays on icon and text |
| 9 | Arrow-link icon fades | Hover | Arrow-link icons | 150ms | 0ms to 75ms | ease-out | Rendered capture on the desktop viewport alongside row 8 |
| 10 | Footer links ease their colour | Hover | Footer link columns | 200ms | 0ms | ease | Rendered capture on both viewports, the most frequent transition in each pass |
| 11 | Navigation bar eases transform as it hides and returns | Scroll | Floating pill navigation bar | 300ms | 0ms | ease | Rendered capture on both viewports |
| 12 | Navigation bar eases its width | Scroll or resize | Floating pill navigation bar | 450ms | 0ms | cubic-bezier(0.625, 0.05, 0, 1) | Rendered capture on the mobile viewport: a max-width transition at this duration and easing |
| 13 | Mobile menu panel drops down on open | Menu button | Mobile navigation menu | 400ms | 300ms | cubic-bezier(0.625, 0.05, 0, 1) per keyframe | Rendered capture on the mobile viewport confirms the drop animation, duration, and delay; the per-keyframe easing is the measured stylesheet value |
| 14 | Stack controls and radial dot controls ease | Hover and selection | Stack previous/next controls; radial dot controls | 300ms transform; 100ms colour | 0ms | ease | Rendered capture: transform transitions on the stack controls on both viewports and colour transitions on the dot controls |
| 15 | Insights carousel arrows ease their colour | Hover | Carousel arrow buttons | 700ms | 0ms | cubic-bezier(0.625, 0.05, 0, 1) | Rendered capture on both viewports |
| 16 | Hero content fades and rises into place | Page load | Hero headline, supporting copy, and calls to action | not recorded | not recorded | not recorded | Observed on load; no rendered event or measured timing maps to the entrance; render settled |
| 17 | Service rows expand and collapse | Click | Expandable service rows | not recorded | not recorded | not recorded | Observed expanding and collapsing; no measured timing maps to the height change; render closed or open plainly |
| 18 | Sections reveal while scrolling | Scroll into view | Homepage sections | not recorded | not recorded | not recorded | Observed while scrolling; reveal triggers sit in scripts with no measured timing; render settled |

## Responsive

Two viewports were captured and are the only sizes claimed as observed: a wide desktop viewport (1440×900) and a narrow phone viewport (390×844). At the wide size the floating pill navigation shows its full link row, the hero centres with two calls to action side by side, service rows, work cards, process steps, and footer columns spread across the width, and the fluid-button sweep, arrow-link slide, and navigation-link emphasis were rendered. At the phone size the navigation collapses behind a menu button whose panel drops at the measured mobile timing, columns stack toward a single column, display type shrinks, and the footer-link colour ease, radial rotation, stacked-card fold, and navigation-bar easing were still rendered. The logo and testimonial marquee loops rest on measured stylesheet values with the disclosure in the motion table at both sizes. Intermediate widths are not verified; scale type and spacing fluidly between the two captured sizes without inventing additional breakpoints as fact.

## What does not exist

No pricing, checkout, login, account area, live search field, live AI ranking tool, blog index page, case-study detail pages, project pages, contact form, working newsletter form, map, audio, playing video, canvas effect, award badge, chat widget, or consent or cookie banner of any kind. No real brand, client, person, place, address, phone number, logo, avatar, or social profile appears; every name, metric, and contact detail is fictional and every outbound address ends in .example.

## Build

Build one self-contained page with no external requests: inline styles and any small script for the mobile menu and expandable rows only. Use the seven measured hex values and named colours elsewhere, type by character with generic families, fully round pill navigation and buttons, and generous rounding on cards. Placeholder panels are flat named-colour blocks with short labels. Implement only the motion rows with measured durations — the 120000ms linear radial rotation, the 50000ms and 150000ms linear marquee loops, the 700ms cubic-bezier(0.625, 0.05, 0, 1) fluid-button sweep, the 300ms ease navigation and stack-control transitions, the 500ms cubic-bezier(0.32, 0.72, 0, 1) arrow-link slide with its 150ms ease-out icon fade, the 200ms ease footer-link colour, the 450ms navigation width ease, and the 400ms mobile menu drop after its 300ms delay. The stacked-card fold is scroll-linked with no fixed duration. Everything marked not recorded stays static, settled, or closed. Honour reduced-motion preferences by stilling every loop and settling all content at once.

## Verify

Check that the floating white pill navigation with wordmark, six links, and violet contact button sits over the dark plum ground; the centred hero with headline, supporting copy, two pill calls to action, and placeholder background panel follows; then the travelling logo row, trusted-by statement, six expandable service rows, work cards with the scroll-linked stacked deck, the slowly rotating radial card ring with dot controls, reasons and four process steps, travelling testimonial rows, four metric figures, the about summary, insight cards, the static newsletter panel, and the large footer with contact details and link columns, all in order. Confirm only the seven measured hex values occur anywhere in the file, every contact address ends in .example, no real name or place appears, no banner of any kind is present, the radial ring rotates at 120000ms linear, the marquees loop at 50000ms and 150000ms linear, buttons and links transition at their recorded durations and easings, the mobile menu drops at 400ms after a 300ms delay, and the layout holds at both 1440×900 and 390×844.
