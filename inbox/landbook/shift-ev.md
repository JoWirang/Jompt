---
title: Yardley Electrofitting
sourceUrl: https://shift-ev.com
siteType: Automotive
author: agot
tags: electric retrofit, fleet conversion, testimonial slider, orange accent, landing page
---

# Yardley Electrofitting

## Role

You are a senior front-end engineer and motion designer rebuilding the homepage of a fictional electric-vehicle retrofit company as one self-contained page. Work from measured values only: every colour, size, duration, delay and easing below is an exact number taken from a capture pass over the served page, its stylesheets and its scripts, plus a rendered-animation recording made with the Chrome DevTools Protocol. Each motion row in section 8A carries a source label: CDP rendered (recorded from the running page), CSS measured (read from a served stylesheet), JS literal (read from a script), or not recorded. Where a value was not recorded, use the stated fallback and do not invent a flourish. No live browser observation was available for this capture, so hover states, dropdowns and the language switcher that could not be operated are labelled not recorded rather than described from guesswork.

## Goal

Build the homepage of Yardley Electrofitting, a fictional company that converts existing commercial vehicles to electric drive in under an hour, with no upfront cost, repaid from fuel savings. The page is near-black ink on pale grey-green, with a hot orange accent, a condensed sans typeface at light weights, and large photographic panels replaced here by labelled placeholders. Structure: a header with grouped navigation and a language selector, a full-viewport hero with a progress-segment indicator, an introduction with four statements, a four-benefit grid, a solutions section with four sector tiles, an auto-advancing testimonial slider with three quotes and logo marks, a closing call to action, a careers strip and a dark footer. Smooth scrolling, scroll-triggered fade-ins, an overlay menu and a page-transition overlay complete the behaviour. All names, companies, people and copy in your build are the fictional ones written below.

## Rules

- Fictional content only. Use the name Yardley Electrofitting, the invented companies, the invented people and the invented copy exactly as written. Do not substitute real people, real companies or real places.
- No currency symbols and no currency codes anywhere. Any amount is written out in words; percentages may keep their numerals.
- Media are labelled placeholder boxes, never photographs of people or vehicles. Hero, sector and introduction image areas are tinted placeholder panels with centred labels such as "Fleet vehicle placeholder, 16:9". Logo marks are text wordmarks in the condensed sans, not copied logos.
- Contact details are fictional. The only email address is hello@yardleyelectro.example and it must appear mid-sentence, never at the end of a sentence. No telephone numbers and no postal addresses.
- Specific numbers only: pixel sizes, hex colours, millisecond durations and named easings from this specification. Do not use vague motion words in code comments or class names.
- Self-contained build: one page, no external design files. The smooth-scroll and slider libraries named in section 8A may be loaded from a public CDN; everything else is hand-written.
- Respect prefers-reduced-motion: reduce by applying the fallback column of the motion table. The measured stylesheet contains no reduced-motion block of its own, so the fallbacks below are the required behaviour, and both auto-advancing sliders must stop.
- Keyboard access: every interactive element is reachable by tab, the overlay menu traps focus while open and closes with Escape, slider controls are real buttons, the language selector is a native select element, and focus rings use a 2px solid #ff4100 outline offset by 2px.

# Replica Specification

## §1 Palette and type

Measured palette, in order of frequency in the served stylesheets:

- Ink: #1a1e22 for text, header and dark panels; black #000000 for overlays and hover fills; deep near-black #02060c for one gradient stop.
- Pale ground: #e9eeee for section backgrounds; white #ffffff for cards and text on dark. Muted blue-greys #c0cccc and #c3cfcf for hairlines and secondary text; slate #33393f for secondary panels.
- Hot orange accent family: #ff4100 primary, #ff5a00 and #ff571e for gradient midpoints, #ff8220 for the lightest stop, and deep rust #b4280a for pressed states and small text on pale grounds.
- One library blue #007aff appears only as a slider theme variable; do not render it. The visible palette is ink, pale grey-green, white and orange only.

Type, measured from font-face declarations and class rules:

- Condensed sans throughout, in the style of a humanist condensed sans, fallback sans-serif. Headline class: 60px, weight 300, line-height 1.1, stepping to 42px under 768px. Section headline class: 36px, weight 300, line-height 1.2, stepping to 20px on phones, with a large variant at 26px on phones. Sub-headline class: 28px, weight 300, line-height 1.2, letter-spacing -0.01em, stepping to 20px.
- Body sizes by utility class: 18px primary, 16px secondary, 14px meta. Muted body text uses opacity 0.7 and 0.5 variants rather than separate colours.
- Eyebrow labels: 14px, uppercase, letter-spacing 0.1em, orange #ff4100 or muted ink at opacity 0.5.
- Buttons: 16px, weight 500, uppercase, letter-spacing 0.04em.

Spacing and shape, measured from the stylesheet:

- Page side padding 40px on desktop, 20px under 768px. Section vertical padding 96px desktop, 56px phones. Gaps of 40px between columns, 20px inside stacked groups; a 40px bottom-margin utility recurs throughout.
- Buttons are square-cornered or nearly so: border-radius 4px. Tiles and image panels have border-radius 8px. Progress segments are 3px tall bars. The overlay menu is full-screen with no radius.
- Breakpoints measured in the stylesheet: 1280px, 1024px and 768px, with 46 rules under 768px, plus hover-capable queries for pointer effects. The layout is desktop-first with max-width queries.

## §2 Header and overlay menu

The header is fixed, 72px tall, transparent over the hero, with the wordmark "Yardley" at the left in the condensed sans at 24px weight 500, the logo block transitioning all properties over 400ms ease (CSS measured). Centre navigation groups, each a label with a dropdown: Products — Electrofitting, Lithium-Ion Batteries; Industries — Consumer Goods, Service, Manufacturers, E-Commerce; Company — About, Careers, Contact; Resources — News, Savings Calculator. Right side: a language selector offering EN, AR and ES as a native select, and a "Contact" button filled orange #ff4100. Header buttons, menu button and logo wrapper all transition over 400ms ease (CSS measured); the language dropdown chevron rotates with the same 400ms timing. Dropdown opening motion was not recorded; use opacity 0 to 1 and translateY(8px) to 0 over 300ms ease as fallback, labelled not recorded. Language switching itself is out of scope: changing the select updates its label only.

Under 1024px the navigation collapses to a menu button. The overlay menu slides in with transform over 850ms ease, its inner content fading over 500ms ease, and when open the inner fade runs 650ms ease with a 350ms delay; the dim background layer fades over 650ms ease (all CSS measured). Menu links are 36px condensed light, grouped under the same four headings, with a close button at the top right. A page-transition overlay exists in the stylesheet, fading opacity over 850ms ease (CSS measured); use it as a brief ink-coloured fade on first load only, since route changes are out of scope for this single page.

## §3 Hero

The hero fills the first viewport over a full-bleed placeholder panel labelled "Converted fleet van placeholder, 16:9", with a dark ink gradient scrim from the left. Eyebrow in orange: "Electrofitting". Headline at 60px weight 300 in white, two lines: "The Fast Track" and "to Electric". Subcopy at 18px, maximum width 550px: "Yardley electrifies the vehicles you already own, in under an hour, with zero upfront cost." Two buttons: "Electrify Now" filled orange, and "Discover Electrofitting" outlined white. Buttons transition all properties over 400ms ease, and the arrow inside arrow-buttons slides with transform over 300ms ease on hover (CSS measured).

At the hero foot, a row of progress segments, one per hero slide, each a 3px bar on a translucent white track. The active segment fills with a keyframe animation over 5000ms linear forwards, and segment background transitions over 300ms (segment fill CDP rendered four times; background transition CSS measured). When a segment completes, the hero advances: headline, subcopy and background panel cross-fade. The hero content fade is recorded at opacity 650ms ease (CDP rendered, three elements). The exact slide count beyond the recorded segments was not recorded; use three slides with the headlines "The Fast Track to Electric", "All the benefits of an electric fleet at a fraction of the price" and "Convert in one hour, save from day one", labelled not recorded for slides two and three. Pause the segment timer on hover, on focus within the hero, and under reduced motion.

## §4 Introduction statements

A pale #e9eeee section. Four large statements at 36px weight 300, each a separate block, the whole block duplicated once in the markup for a mobile variant; show one per breakpoint. The statements: "Yardley brings clean, electric performance to the vehicles you already own."; "We design plug-and-play electric drivetrains to integrate seamlessly into any chassis."; "We retrofit your fleet, install charging on site, and connect it all to fleet management software, included as standard."; "We cover the conversion cost. You repay us with part of the savings." Each statement fades in on scroll with the scroll-reveal timing from section 8A; measured delay attributes on the page are 200ms, 300ms, 400ms and 500ms, applied in that order to the four statements. The introduction title fades over 400ms ease and its image panel scales over 1000ms ease (CSS measured); the mobile image variant also transitions transform over 1000ms ease and its text opacity over 300ms ease. An intersection threshold of 0.2 is recorded in the introduction script (JS literal): trigger reveals when twenty percent of the block is visible.

## §5 Benefit grid

Headline at 36px: "Electrify your fleet faster, cheaper and smarter, without upfront costs". Four benefit cards in a row on desktop, two by two under 1024px, stacked under 768px. Each card is white with border-radius 8px, an orange numeral eyebrow, a 28px title and 16px body: "Pay nothing upfront" — "Your savings fund the switch."; "Convert in one hour" — "Vehicles electrofitted in under an hour thanks to modular kits."; "Save straight away" — "Cut operating expenses by around sixty percent from day one."; "De-risk the transition" — "Buyback and leasing options to de-risk your transition." One card body repeats its sentence twice in the served markup; render it once. Card hover was not recorded; use translateY(-4px) and an orange top border over 400ms ease as fallback. Image panels elsewhere on the page zoom their background to scale 1.025 over 650ms ease on hover (CSS measured); apply the same to any placeholder panel inside these cards.

## §6 Solutions by sector

Headline: "Solutions for every fleet". Subcopy: "From consumer goods to urban services, Yardley helps businesses in every sector make the electric switch." Four sector tiles in a row, each a placeholder panel with a sector label and an arrow icon: Consumer Goods, Service, Manufacturers, E-Commerce. The tile labels repeat once in the markup as a mobile list; show one version per breakpoint. Tile background zooms to scale 1.025 over 650ms ease on hover, and the arrow icon background transitions over 300ms ease (CSS measured). Tile click targets lead to in-page anchors only in this build.

## §7 Testimonial slider

A dark ink section. Three quotes rotate in a slider; each quote is set at 60px weight 300 in white on desktop, stepping down on phones, with a 16px attribution line. The fictional quotes: "Partnering with Yardley helps us deliver higher performance, quality and functionality through upgraded lithium-ion battery technology." — "Amira Haddad, Chief Executive of Northhaven Motors"; "By electrofitting our vehicles, we give them a second life, reducing our operating costs and emissions, without impacting fleet uptime." — "Tomas Lindqvist, Founder and Chief Executive of Parcelway"; "This collaboration supports our goal to strengthen operations while advancing long-term progress for our business and partners." — "Priya Nair, General Manager, Harvest Foods". Below the quotes, three text wordmarks — Northhaven Motors, Parcelway, Harvest Foods — act as indicators; the active wordmark is full opacity, the others muted, transitioning opacity over 400ms ease (CDP rendered, six instances across active and inactive states). Slide changes cross-fade opacity over 600ms ease (CDP rendered). Autoplay delay literals in the script are three and five, read as seconds: advance every 5000ms with a 3000ms initial delay (JS literal), matching the hero segment duration. Pause on hover, focus and reduced motion. Previous and next buttons flank the quote; their exact styling was not recorded, use 48px square outlined buttons with arrow glyphs as fallback.

## §8 Closing, careers and footer

Closing section over a placeholder panel: headline at 60px, "Why wait for the right electric vehicle? You already own it." and an orange pill-free button "Contact Us" at border-radius 4px. Careers strip on pale ground: heading "Join the team", copy "We are working to change the future of commercial transportation, and want you to be part of it.", and an outlined button "Work With Us". The contact sentence "Write to hello@yardleyelectro.example for fleet assessments and we reply within two working days." sits in this strip with the address mid-sentence.

Footer on ink #1a1e22 with white text. Link columns: Products — Electrofitting, Lithium-Ion Batteries; Industries — Consumer Goods, Service, Manufacturers, E-Commerce; Company — About, Careers, Contact, LinkedIn; Resources — News, Savings Calculator. Bottom row: Privacy Policy, a dash separator, and "Copyright 2026 Yardley Electrofitting. All rights reserved." Footer links fade opacity over 300ms ease on hover, and content links over 450ms ease (CSS measured).

## §8A Motion Table

Capture outcome, stated plainly: the rendered-animation recording succeeded and captured 19 animation events on the homepage (load plus stepped scroll plus a 390 by 844 mobile pass, no horizontal overflow; the page has no h1 element, so no mobile headline size was measured). Trust order applied below: CDP rendered first, then CSS measured, then JS literal. The video check in the served markup found no video element, no canvas and no iframe. No source maps were present for the site's own scripts. Libraries verified from the served scripts: a smooth-scroll library with a 1200ms duration literal, a scroll-reveal helper driven by data attributes with thresholds of 0.5 and 0.4 in its script, a slider library for testimonials, and a scroll-trigger plugin referenced by the hero script. Free alternatives: the smooth-scroll library can be replaced by native scrolling; the reveal helper by IntersectionObserver plus CSS transitions; the slider by a hand-written cross-fade with buttons.

| # | Element and trigger | From to | Duration | Delay or stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Hero progress segment fill | scaleX 0 to 1, forwards | 5000ms | 0ms | linear | CDP rendered |
| 2 | Testimonial slide cross-fade | opacity 0 to 1 | 600ms | 0ms | ease | CDP rendered |
| 3 | Testimonial wordmark indicators | opacity muted to full | 400ms | 0ms | ease | CDP rendered |
| 4 | Hero and section fade-in reveal | opacity 0 to 1 | 650ms | 0ms | ease | CDP rendered |
| 5 | Progress segment background | background colour change | 300ms | 0ms | ease | CSS measured |
| 6 | Introduction title fade | opacity 0 to 1 | 400ms | 0ms | ease | CSS measured |
| 7 | Introduction image panel | transform scale settle | 1000ms | 0ms | ease | CSS measured |
| 8 | Image panel hover zoom | background scale 1 to 1.025 | 650ms | 0ms | ease | CSS measured |
| 9 | Header buttons, logo, menu button | all properties on hover and scroll state | 400ms | 0ms | ease | CSS measured |
| 10 | Arrow-button arrow slide | transform translateX | 300ms | 0ms | ease | CSS measured |
| 11 | Overlay menu slide | transform translateY(-100%) to 0 | 850ms | 0ms | ease | CSS measured |
| 12 | Overlay menu inner fade, open state | opacity 0 to 1 | 650ms | 350ms | ease | CSS measured |
| 13 | Overlay menu dim layer | opacity 0 to 1 | 650ms | 0ms | ease | CSS measured |
| 14 | Page-transition overlay | opacity 1 to 0 | 850ms | 0ms | ease | CSS measured |
| 15 | Footer and menu links | opacity on hover | 300ms | 0ms | ease | CSS measured |
| 16 | Content links | opacity on hover | 450ms | 0ms | ease | CSS measured |
| 17 | Scroll reveal delays on statements | per-statement offset | 650ms | 200ms, 300ms, 400ms, 500ms | ease | CSS measured |
| 18 | Smooth-scroll duration literal | scroll glide | 1200ms | 0ms | not recorded | JS literal |
| 19 | Introduction reveal threshold | intersection ratio trigger | not recorded | threshold 0.2 | not recorded | JS literal |
| 20 | Testimonial autoplay | slide advance interval | 5000ms interval | 3000ms initial | ease | JS literal |
| 21 | Header dropdown opening | opacity 0 to 1, translateY(8px) to 0 | 300ms fallback | 0ms | ease | not recorded |
| 22 | Benefit card hover lift | translateY(0) to translateY(-4px) | 400ms fallback | 0ms | ease | not recorded |
| 23 | Hero slides two and three copy | cross-fade content | 650ms | 5000ms per slide | ease | not recorded |

Reduced-motion fallback for every row: durations become 0ms, transforms are removed, the hero rests on slide one with segments static, the testimonial slider stops on the first quote with manual buttons still working, the overlay menu appears without sliding, and smooth scrolling is disabled. Scroll behaviour: reveals trigger once and never reverse; the introduction threshold is 0.2 and the reveal helper thresholds are 0.4 and 0.5 for other blocks; nothing is pinned and there is no parallax beyond the introduction image settle.

## Responsive

Breakpoints measured in the stylesheet: 1280px, 1024px and 768px. At max-width 1280px side padding steps down and the benefit grid tightens. At max-width 1024px navigation collapses to the menu button and benefits go two by two. At max-width 768px, where 46 rules apply: headline class becomes 42px, section headlines 20px with the large variant at 26px, sub-headlines 20px, hero copy stacks above the buttons, sector tiles stack, testimonial quotes step down, footer columns wrap, and the duplicated mobile introduction variant replaces the desktop one. The rendered mobile pass at 390 by 844 showed no horizontal overflow; match that. Hover zoom and arrow slides apply only under hover-capable queries. Touch targets are at least 44px tall.

## What does not exist

No video element, no canvas, no iframe, no audio, no pricing table, no currency selector, no live chat, no dark-mode toggle, no account or login area, no map, and no newsletter form. A savings calculator and modal styles exist in the stylesheet but no calculator is present on the homepage markup; do not build one. Language options exist in the selector but translated pages are out of scope. No photograph of a person or vehicle is reproduced; every image area is a labelled placeholder and every logo is a fictional text wordmark.

## Build

Build one self-contained page with semantic landmarks: header, main, section elements with aria-labelledby, and footer. Use CSS custom properties for the palette: --ink #1a1e22, --pale #e9eeee, --orange #ff4100, --orange-mid #ff5a00, --orange-light #ff8220, --rust #b4280a, --slate #33393f. Implement reveals with IntersectionObserver at the recorded thresholds, adding a class that runs the 650ms opacity transition with the measured per-statement delays. Implement the hero as a three-slide cross-fade driven by the 5000ms segment fill, pausing on hover, focus and reduced motion. Implement testimonials as a cross-fade slider at 600ms with wordmark indicators at 400ms, autoplay 5000ms after a 3000ms initial delay, pausing the same way. Smooth scrolling may use the named library from a public CDN or native scrolling; it must disable under reduced motion. Keep duplicated desktop and mobile blocks but hide the inactive one with display none and aria-hidden.

## Verify

Check at 1920 by 1000, 1024 by 768 and 390 by 844. Confirm: no horizontal overflow at any width; headline computes to 60px desktop and 42px at 390px wide; hero segments fill over 5000ms linear and advance the slide with a 650ms content fade; testimonial slides cross-fade over 600ms, wordmarks over 400ms, autoplay waits 3000ms then advances every 5000ms; introduction statements reveal at threshold 0.2 with 200ms to 500ms delays; image panels zoom to scale 1.025 over 650ms on hover-capable devices only; overlay menu slides over 850ms with inner fade 650ms after 350ms delay, traps focus and closes with Escape; header controls transition over 400ms; every company, person and quote is fictional; the only email address sits mid-sentence; with reduced motion emulated, both sliders stop, durations compute to 0ms and smooth scrolling is off; keyboard tab order reaches navigation, language selector, contact button, hero buttons, slider buttons and footer links.
