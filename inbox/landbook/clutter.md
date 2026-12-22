---
title: Vaultmere — Full-Service Storage, Handled End to End
sourceUrl: https://www.clutter.com/
siteType: Business & Services
author: agot
tags: full-service storage, hero video parallax, expanding care panels, security carousel, serif display
---

# Vaultmere — Full-Service Storage, Handled End to End

## Role

You are a senior front-end engineer and motion designer building the homepage of a fictional full-service storage company. The reference is a dark, cinematic marketing page: a full-viewport hero video under a large serif headline, then a sequence of light and dark editorial sections covering white-glove care in four expanding panels, monitored security with an auto-advancing carousel and progress bars, a comparison table against traditional self-storage, a large trust statistic, customer testimonials, partner stories, an FAQ accordion, a location directory, a closing call to action, and a compact footer. You care about exact measured timing, honest labelling of evidence, and the contrast between the near-black blue-green dark sections and the warm off-white light sections.

## Goal

Build one self-contained homepage that recreates the reference structure and behaviour: a fixed translucent header that solidifies on scroll, a 100dvh hero with labelled video placeholders and scroll parallax, a four-step care section whose panels expand and collapse on a flex transition, a security carousel with timed progress indicators, a feature comparison table, a big-number trust band, testimonial cards, partner story rows, a five-question FAQ accordion, a multi-column location list, a closing quote call, and a footer. Every company, person, place, partner, statistic, and sentence is invented for the fictional company in the title above. All photography and video are labelled placeholder panels that keep the sizing, cropping, and motion specified below; nothing is copied or hotlinked.

## Rules

- Invent every word of visible copy. Do not reuse any real company, person, place, partner, programme, slogan, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use labelled placeholder panels for every photograph, for example a warehouse aisle photograph placeholder, and a labelled hero video placeholder panel in place of each video file, keeping the aspect handling, object position, and parallax specified below. Under reduced motion the hero shows the poster placeholder still instead of moving media, exactly as the reference swaps video for stills.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence, for example by following it with a short clause. Write money-like figures as plain numerals with a unit word such as credits, with no currency symbol and no currency code anywhere on the page.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, stagger steps, and easing curves. Each row is labelled by evidence source: CDP-rendered rows were recorded from a real browser session that loaded the page, hovered the header, and scrolled through every section; CSS-measured rows were read from the served stylesheet and the styled-component rules inside the served script bundle; JS-measured rows were read from served script logic such as timers, observers, and parallax factors.
- Honest evidence note for the builder: the reference homepage is a client-rendered application shell, so the fetched HTML carried almost no visible copy; structure and copy patterns were taken from the rendered page in capture, and timing from the capture event log plus the styled rules in the bundle. A standard capture pass recorded 139 animation events; two of those were a consent-dialog fade and are excluded from the motion table as artefacts, leaving 137 genuine events. An interact pass that clicked header controls navigated away to a booking flow, so its later events are not used for homepage rows. The mobile pass measured a 390px viewport with no horizontal overflow and a 42.3px hero headline.
- Reduced motion is a first-class requirement. The reference ships a real reduced-motion branch covering the hero media swap, parallax removal, mobile navigation animation removal, and carousel autoplay stop, described in section 8A; your build keeps all of it and adds the global fallback in the Responsive section.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. Fonts may be loaded from a public font service or substituted with the free alternatives named in section 1. There is no audio anywhere in this design.

# Replica Specification

## §1 Palette and type

Two grounds alternate. Dark sections sit on a near-black blue-green; light sections sit on a warm off-white. Measured values from rendered computed styles and the bundle theme tokens:

- Dark ground: #040711, the hero and security section ground, with deep teal panel #1F2F38 and raised teal #263E45 for cards on dark.
- Light ground: #F6F7F5, the care, comparison, testimonial, and FAQ ground; pure white #FFFFFF for cards on light.
- Ink on light: #000000 primary, muted slate #9AA1A5 for secondary text and table ticks at rest.
- Ink on dark: #F6F7F5 primary, white at 90 percent opacity for body copy, white at 10, 7, and 5 percent for hairlines, chips, and panel fills on dark.
- Brand teal: #097E77 for primary buttons and links, brighter teal #0B7A79 and #1B9089 for hover and icon fills, pale teal wash #E8F6F5 for highlighted table cells.
- Accent washes used sparingly in illustration placeholders: warm sand #FFD078, mint #A1E6E0, soft coral #F79C94.
- Neutral ramp for borders and disabled states: #E4E4E4, #D9D9D9, #C1C1C1, #A8A8A8, #666666, #4E4E4E.
- Scrims: black at 64 percent under hero copy gradients, black at 30 percent for image overlays, white at 30 percent for frosted chips.

Typography pairs a high-contrast serif display with a clean geometric sans for interface text. Free alternatives: EB Garamond or Newsreader for the serif display, Inter or Public Sans for the interface sans. Measured behaviour:

- Hero H1: serif, weight 500, 68px at a 1920px viewport with 80px line height, colour #F6F7F5, set over three lines in the pattern of a trust claim split across lines; 42.3px at a 390px phone viewport.
- Section H2: serif, weight 500, roughly 48px to 56px on desktop, line height near 1.1, ink on light and off-white on dark.
- Card titles and FAQ questions: sans, weight 500 to 600, 18px to 22px. Body copy: sans, weight 400, 16px to 18px, line height 1.4 to 1.5.
- Header links and buttons: sans, 14px to 16px, weight 500 to 600, line height 12px to 20px. Eyebrow labels: sans, 12px to 13px, uppercase, letter-spaced.
- Location directory: state names uppercase sans 13px letter-spaced, city names sans 16px.

Corners are soft: small radius near 8px for buttons and inputs, pill radius for chips and progress tracks, larger radius near 16px to 24px for panels and cards. Separation on light is hairlines and card edges; separation on dark is translucent white fills and backdrop blur. Shadows are restrained: a drop shadow of 0 2px 8px at 6 percent black under the solidified header, and 0 4px 16px in brand teal at 30 percent under the primary button on hover.

## §2 Fixed header

A fixed header spans the viewport width above the hero. Left, the invented wordmark. Centre or right, three navigation links in the pattern of how it works, locations, and help centre, plus a client portal link. Far right, a pill quote button in brand teal with white text. Over the hero the header is transparent with off-white text and a backdrop blur on its inner bar; once the page scrolls past the hero threshold it becomes solid off-white with ink text and the soft drop shadow, and the wordmark and links cross-fade colour. On small screens the links collapse behind a menu button whose two bars morph into a close mark; opening it shows a full-screen dark overlay panel with large centred links and a quote button. A skip-to-content link is the first focusable element. Header link hover and active states use the 150ms transitions in section 8A, and the solidification itself transitions background, shadow, and backdrop filter over 300ms on mobile widths and 150ms duration on large widths.

## §3 Hero with video placeholder and parallax

The hero section is position relative, a flex column, minimum height 100svh and 100dvh, overflow hidden, dark ground #040711, with top padding equal to the header offset. Behind the copy, an absolutely positioned media layer fills the section. On desktop it holds a labelled hero video placeholder panel, autoplay muted loop plays-inline behaviour simulated by a slow Ken Burns drift on the placeholder, with a poster placeholder shown before play; a separate taller mobile placeholder panel is used below the medium breakpoint and the desktop panel is hidden there, and vice versa. The media is height 112 percent, object-fit cover, object-position centre bottom, will-change transform, and it parallaxes on scroll: the desktop panel translates down and the mobile panel translates up by a factor that reaches 8 percent of its height across the first viewport of scroll, driven by requestAnimationFrame. A gradient scrim darkens the lower and left edges so copy stays legible.

Copy sits in a centred column above the media: the serif H1 over three lines in the pattern of trusted with the archives of a nation and now with yours, invented for your company; one supporting sentence in white at 90 percent in the pattern of backed by a century of vault keeping, protecting what matters most; and a single pill call-to-action button in brand teal in the pattern of get started. The headline block enters with the slow reveal of section 8A row 1. There is no search field, no price, and no secondary link in the hero.

## §4 White-glove care: four expanding panels

A light section headed by a serif H2 in the pattern of white-glove care, handled end to end, invented for your company. Below it, four step panels in a row on desktop, each a photograph placeholder with a title and a short paragraph: pickup from the door, photographed and catalogued, protected in a secure facility, and delivered back on request, each with two invented sentences describing scheduling, wrapping, the photo catalogue, monitored private warehousing, and delivery windows. One panel is expanded at a time on desktop: the expanded panel takes a fixed wide flex basis, the first collapsed panel a narrower fixed basis, and the rest share remaining space, all transitioning flex and height over 500ms ease. The expanded panel shows its paragraph with an opacity fade delayed 500ms; collapsed panels show only a vertical title and a small index. On mobile the panels stack, each full width, and tapping a panel expands it. Panel images shift object-position over 500ms ease as panels open and close. A quote button follows the panels.

## §5 Security carousel

A dark section headed by a serif H2 in the pattern of safe, monitored and protected. The main element is a carousel of three large slides, each a photograph placeholder with a headline and one sentence, in the pattern of authorised entry only, round-the-clock video surveillance, and trusted with valuable assets. Slides cross-fade and translate over 400ms ease for the incoming content and 180ms ease for outgoing labels. Under the slides, a row of segment buttons, one per slide, each with a progress track: the active segment fills with a linear progress animation whose duration matches the autoplay interval, 4000ms in the captured run for most advances and 6000ms for one, pausing on hover or focus. Segment buttons also transition flex-grow over 500ms ease so the active segment widens. On mobile the carousel becomes a horizontal scroll-snap strip with 24px scroll padding and 8px gaps, cards 280px wide, and dot indicators 8px wide that widen to 32px for the active card over a 250ms width transition. Autoplay stops entirely under reduced motion and pauses while the pointer or focus is inside the carousel.

## §6 Comparison table and trust band

A light section with a serif H2 in the pattern of the fictional company versus traditional storage, one supporting sentence, and a quote button. The comparison table has three columns: feature, the fictional company, and traditional self-storage. Six invented feature rows in the pattern of pickup from home, packing and wrapping, photo catalogue of every item, individual item delivery, transparent monthly pricing, and no truck rental needed. The fictional column shows a teal check in every row on a pale teal wash; the traditional column shows a muted dash. Rows are separated by hairlines; the header row names each column in sans semibold.

Below, a trust band: a very large numeral in the pattern of 240,000 with a two-line label in the pattern of archive customers, and one sentence in the pattern of the company most large institutions trust with their records, all invented figures. The numeral uses the serif display at display size and enters with the standard reveal.

## §7 Testimonials, partner stories, FAQ, locations

Testimonials: six quote cards in a masonry-like grid on light ground. Each card has a short serif headline quote in the pattern of seamless from start to finish, a paragraph of invented praise, and an invented reviewer name. Cards are white with hairline borders and soft radius; there are no star rows and no avatars.

Partner stories: a heading in the pattern of trusted by people and brands who cannot afford to get it wrong, then five story rows. Each row pairs a photograph placeholder with an invented person or programme name, a category label, a serif story headline, and two sentences describing the partnership. Rows alternate image side on desktop and stack on mobile. No real person, programme, channel, or brand may be named; invent all five.

FAQ: a serif H1-level heading in the pattern of frequently asked questions, then five accordion items in the pattern of how much storage is needed, adding items later, how deliveries work, warehouse locations, and warehouse features. The first item starts open with an invented paragraph answer; the rest start closed. Each item header is a full-width button with the question left and a plus icon right that rotates 45 degrees into a close mark over 300ms ease when open. The answer region animates grid-template-rows from 0fr to 1fr with opacity and visibility, all 300ms ease.

Locations: a heading in the pattern of find the fictional company in your area, one sentence about coverage, then a multi-column directory grouped by invented region names in uppercase with invented city names under each, roughly thirty cities across fifteen regions, and a view-all-locations button. The directory is plain text links in columns, no map.

Closing call: a dark band with a serif headline in the pattern of your things deserve the fictional standard, one sentence inviting a quote for the reader area, and a teal quote button. Footer: one line describing full-service storage in secure warehouses, a company column with invented links in the pattern of careers, partnerships, support, and help centre, privacy and do-not-sell links, and a copyright line with an invented year and company name. No social icon row is required.

## §8A Motion Table

Evidence labels: CDP means rendered capture, CSS means served stylesheet or styled rules in the bundle, JS means served script logic. Implement every row; do not add extra states. The consent-dialog fade seen in capture is an artefact and is not a row.

| # | Element and trigger | From to | Duration and delay | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Evidence |
|---|---|---|---|---|---|---|---|---|
| 1 | Hero headline block, on load, immediate slow reveal | opacity 0 and translateY 24px to opacity 1 and translateY 0 | 1500ms, delay 0ms | linear as rendered, keyframe driven | none, plays once on load | CSS keyframes; alternative GSAP or Motion | no animation, final state shown | CDP 1 event, JS observer logic |
| 2 | Section headings, on entering viewport at threshold 0.15 with root margin 0 0 -8 percent | opacity 0 and translateY 24px to opacity 1 and translateY 0 | 1100ms, delay 0ms | linear as rendered, keyframe driven | IntersectionObserver once, then disconnect | CSS keyframes plus IntersectionObserver; alternative GSAP ScrollTrigger | no animation, final state shown | CDP 5 events, JS |
| 3 | Hero media placeholder, on scroll through first viewport | translate3d 0 0 0 to translate3d 0 8 percent 0 desktop, negative on mobile panel | scroll-linked, requestAnimationFrame | none, linear with scroll | factor reaches full 8 percent at one viewport height of scroll | vanilla rAF; alternative GSAP ScrollTrigger scrub | transform none, still poster placeholder replaces video | JS, CSS |
| 4 | Header bar, on scroll past hero threshold | transparent with blur to solid off-white with shadow; background, box-shadow, backdrop-filter | 300ms mobile, 150ms duration on large widths | ease | toggled by scroll position | CSS transition; alternative none needed | instant swap | CDP 4 events, CSS |
| 5 | Header links, hover and active | colour and background cross-fade | 150ms | ease | none | CSS transition | instant | CDP 21 events, CSS |
| 6 | Quote buttons, hover | background teal deepens, translateY -1px, teal shadow appears | 300ms for all properties on the large button, 150ms background on header button | ease | none | CSS transition | no lift, colour change instant | CDP, CSS |
| 7 | Care panels, click or tap to expand | flex basis and height between collapsed and expanded widths; image object-position shifts | 500ms | ease | none | CSS flex transition; alternative Motion layout | instant width change | CDP 26 events, CSS |
| 8 | Care panel paragraph, when its panel expands | opacity 0 to 1 | 500ms, delay 500ms | ease | none | CSS transition with delay | instant | CSS |
| 9 | Security carousel slides, autoplay advance and segment click | incoming opacity 0 to 1 and translate, outgoing label opacity and transform | 400ms incoming, 180ms outgoing | ease | autoplay only while section in view | CSS transitions plus timer; alternative Embla or Swiper | no autoplay, manual segments only, instant slide swap | CDP 49 events, JS |
| 10 | Security progress segment fill | translateX -100 percent to 0 across the track | 4000ms typical, 6000ms observed once, forwards | linear | pauses on hover and focus | CSS keyframes; alternative WAAPI | no fill animation | CDP 12 events, CSS |
| 11 | Security segment buttons, becoming active | flex-grow widens the active segment | 500ms | ease | none | CSS transition | instant | CDP 22 events, CSS |
| 12 | Mobile carousel dots, active change | width 8px to 32px | 250ms | ease | follows scroll-snap position | CSS transition | instant | CSS |
| 13 | FAQ accordion, click question | grid-template-rows 0fr to 1fr, opacity 0 to 1, visibility hidden to visible; plus icon rotate 0 to 45 degrees | 300ms | ease | none | CSS grid-rows transition; alternative Radix Accordion | instant open and close, icon still rotates instantly | CSS |
| 14 | Mobile navigation overlay, menu button tap | opacity and translateY entrance for overlay, content follows | 300ms overlay, 300ms content with 50ms delay, both fill mode | cubic-bezier(0.16, 1, 0.3, 1) | locks body scroll while open | CSS keyframes; alternative Motion | animation none | CSS |
| 15 | Menu button bars, toggle | transform morph between bars and close mark | 300ms | ease | none | CSS transition | instant | CSS |
| 16 | Partner and testimonial cards, entering viewport | opacity 0 and translateY 16px to final, staggered by index where grouped | 750ms, delays 120ms, 240ms, 360ms for the first three in a group | cubic-bezier(0.2, 0.68, 0.18, 1.08) | IntersectionObserver once | CSS keyframes; alternative GSAP stagger | no animation, final state shown | CSS, JS |
| 17 | Chips and badges, state change | background-color and colour cross-fade | 500ms | ease | none | CSS transition | instant | CSS |
| 18 | Small icon buttons, hover | background and border-color cross-fade, icon scale | 150ms background and border, 200ms transform | ease | none | CSS transition | instant | CSS |

Filled rows: 18 of 18 carry a measured duration. Rows 1, 2, 4, 5, 7, 9, 10, and 11 were rendered in capture; the rest are measured from styled rules and script logic for states capture did not reach, notably the mobile overlay and FAQ, and are labelled as such.

## Responsive

- Breakpoints measured in the bundle: 374px small-phone adjustments, 767px and 768px tablet boundary, 769px and up large layout. The care panels stack below the large breakpoint; the hero swaps to the mobile media panel below the medium breakpoint; the security carousel becomes scroll-snap on mobile; the comparison table keeps three columns but tightens padding and type; the location directory drops from four columns to two to one; partner rows stack image above text.
- At 390px the hero headline measured 42.3px, page height about 6946px, and horizontal overflow none: scroll width equals inner width. Keep that contract: no element may force horizontal scrolling at 390px.
- Header navigation collapses to the menu button below the large breakpoint; the quote button remains visible.
- Touch targets: menu links minimum height 48px; FAQ headers full width; carousel segments and dots remain tappable.
- Global reduced-motion fallback: under prefers-reduced-motion reduce, disable all keyframe entrances, parallax, autoplay, and smooth scrolling; show final states; keep focus outlines visible. This sits on top of the reference branch in section 8A, never instead of it.
- Images and placeholder panels keep aspect ratios with object-fit cover so layout does not shift while media loads; the hero reserves 100dvh before media arrives.

## What does not exist

- No pricing table, plan cards, or per-unit rates anywhere on the homepage; pricing is only mentioned as transparent monthly pricing in the comparison and FAQ copy.
- No search field, postcode checker, or quote form in the hero or elsewhere on the page; quote buttons are links only.
- No map, no embedded video player controls, no audio, no chat widget, and no cookie banner in the built page.
- No star ratings, review platform logos, or avatar photographs in testimonials.
- No social media icon row in the footer, and no newsletter signup.
- No dark-mode toggle; dark and light sections are fixed by design.
- No infinite scroll, pagination, or load-more control; the full homepage is one finite document.

## Build

Build one self-contained HTML document with inline styles and scripts, or a small bundled equivalent with no runtime network calls. Structure in order: skip link, fixed header with mobile overlay, hero, care panels, security carousel, comparison table, trust band, testimonials, partner stories, FAQ, locations, closing call, footer. Use semantic landmarks, one H1 in the hero plus the FAQ heading styled at H1 scale, H2 per section, buttons for accordion and carousel controls with aria-expanded and aria-selected states, and a table element for the comparison. Implement reveals with a single IntersectionObserver helper matching row 2 thresholds, parallax with one rAF scroll handler matching row 3, the carousel with one timer that respects hover, focus, visibility, and reduced motion, and the accordion with the grid-rows technique of row 13. Placeholder panels are divs with role img and an aria-label, a subtle gradient or hatch in the section palette, and a short centred label naming the missing photograph or video. All links point to the reserved example domain with a following clause in copy where an address is written out, and all figures are invented numerals with unit words where money-like.

## Verify

- Load at 1920px and 390px: hero fills the viewport height, headline is 68px desktop and about 42px mobile, no horizontal overflow at 390px.
- Scroll slowly: header solidifies with the row 4 timing, hero media parallaxes to its 8 percent limit across the first viewport, section headings reveal once at the row 2 threshold and never replay.
- Click each care panel: flex and height animate over 500ms, the paragraph fades in after its 500ms delay, images shift object-position smoothly.
- Watch the security carousel for two cycles: slides cross-fade at 400ms and 180ms, the progress fill runs linear for the full interval and pauses on hover, segment widths animate over 500ms; on mobile, swipe the snap strip and check dot widths.
- Open and close every FAQ item: grid rows, opacity, visibility, and the plus rotation all run at 300ms ease; keyboard focus order and aria-expanded stay correct.
- Open the mobile menu: overlay and content enter at 300ms with the 50ms content delay and the measured cubic-bezier; close restores scroll.
- Enable reduced motion: hero shows the still poster placeholder, parallax and autoplay stop, entrances show final states, overlay appears without animation.
- Search the built page text: no real company, person, place, partner, or programme names; no currency symbols or codes; no reference address outside this specification header; every placeholder is labelled.
