---
title: Caldera Form Studio — Architecture, Interiors and Objects
sourceUrl: https://www.maximalestudio.com/
siteType: Real Estate & Architecture
author: agot
tags: architecture, interiors, portfolio, minimal, project-index
---

# Caldera Form Studio — Architecture, Interiors and Objects

## Role

You are a senior front-end engineer and interaction designer rebuilding a quiet, image-led architecture studio homepage as a single self-contained page. You care about exact spacing, restrained typography, slow opacity reveals, and a project index that reads like a printed list rather than a marketing grid. You do not invent extra sections, badges, testimonials, pricing, or calls to action that are not specified below.

## Goal

Build one long homepage for the fictional Caldera Form Studio, a practice working across architecture, interior design, and bespoke furniture and objects. The page opens with a full-viewport moving image and a small comma-separated navigation, settles into a large calm statement paragraph, then lists fifteen projects as full-width image rows with name, place, and type metadata, and closes with a plain footer containing an address line, social links, legal links, a language toggle, and a copyright line. Every photograph and the opening film are labelled placeholder boxes, never real imagery. The overall feeling is white, sparse, slow, and confident: almost no colour, almost no chrome, type doing the structural work.

## Rules

- Use only the fictional brand, project names, places, and copy given in this specification. Do not add real studio names, real project names, real addresses, or real contact details anywhere.
- Every image and film is a labelled placeholder box with its aspect ratio and a short scene label printed inside it, for example a box labelled as a kitchen placeholder. Never hotlink stock photography and never draw fake photographic detail.
- No prices, no currency amounts, no phone numbers, and no email addresses appear on the page. The only outbound-style links are the navigation, project rows, two social labels, and two legal labels, all pointing at placeholder destinations written with an example domain in the form studio.example, never as the final word of a sentence.
- Keep the palette to the measured near-black, white, and light-grey tokens in section 1, plus the single muted red placeholder tone that sits behind project imagery. Do not introduce accent colours, gradients, shadows, rounded cards, or pill buttons.
- Motion is opacity-first and slow. Nothing bounces, slides in from off-screen with large travel, scales up dramatically, or loops for decoration, apart from the muted looping hero film placeholder.
- Respect reduced-motion preferences for every animation in the motion table, as specified per row.
- The page must work with JavaScript disabled as a readable list: all project names, places, and types visible, placeholders visible, navigation visible. JavaScript only adds the reveal timing, the route-change blur, and hover refinement.
- Do not add a cookie banner, newsletter form, chat widget, preloader with a percentage counter, custom cursor, marquee, or testimonial carousel. None of those exist on this page.

# Replica Specification

## §1 Palette and type

Measured palette, with the exact token values to use as CSS custom properties:

- Paper white: #ffffff, the page background and the text colour over imagery.
- Ink near-black: #0b0b0b, the primary text colour on white.
- Pure black: #000000, used sparingly for the darkest text preset and hairline details.
- Mist grey: #f0f0f0, the secondary text tone over imagery and quiet panel fills.
- Silver: #c5c5c5, a mid-light grey token.
- Stone: #8b8b8b, a mid grey token for muted metadata.
- Graphite: #585858, a darker muted token.
- Charcoal: #2c2c2c and #212121 and #161616, three near-black steps used for layered dark text and panels.
- Placeholder red: #a83232, a muted brick red that appears only as an initially invisible placeholder layer behind project imagery. It is never a button colour, never a heading colour, and never visible at rest.
- Transparent black at zero alpha is used behind the hero film so the film placeholder sits cleanly over the white page.

There are no other hues. If a placeholder box needs a fill, use #f0f0f0 with #0b0b0b label text, or #161616 with #f0f0f0 label text for the hero film placeholder. Borders, where needed, are 1px solid #c5c5c5 or no border at all; the design prefers whitespace over rules.

Typography is a single neutral grotesque sans family in two weights, regular 400 and medium 500, with a free alternative of Inter or a system sans stack if the measured family is unavailable. Never use a serif, a display face, or a monospace face anywhere on the page. Measured sizes and settings:

- Statement heading: 34px at desktop, stepping down to 22px at tablet and phone widths, weight 400, line-height 125 percent, letter-spacing -0.02em. In a 1920px by 1000px rendered viewport the statement measured about 28.7px because the whole layout scales slightly, so treat 34px as the authored size and allow fluid scaling between 22px and 34px.
- Project row title and metadata: 18px at the widest breakpoint, 16px in the middle range, 22px in one large-tablet variant, settling at 16px to 18px on phones, weight 400, line-height 125 percent, letter-spacing -0.01em.
- Body and footer text: 16px desktop, 14px at smaller widths, weight 400, line-height 140 percent, letter-spacing 0em.
- Small labels, navigation, and metadata captions: 12px, weight 500 for the medium preset and 400 for the regular preset, line-height 140 percent, letter-spacing 0em, with a 14px variant at one breakpoint.
- Navigation words are set in the 12px to 16px range, separated by commas that are part of the visible text, for example the four words Studio, Projects, News, Contact with commas after the first three.

Spacing rhythm: page side padding 16px on phones and 20px on larger screens, a 10px gap as the default micro-gap between stacked elements, 40px and 80px as the large section gaps, and a footer top padding of 104px with 16px side padding and 80px bottom padding. Project rows stack with a 10px gap. Corner radius is effectively zero everywhere; the only measured radius token is 20px on an isolated element that is not part of the visible homepage structure, so keep all visible corners square.

Breakpoints measured in the stylesheet: 1920px and above, 1200px to 1919px, 810px to 1199px, and 809px and below, with a secondary set at 808px and below for a few components. Build mobile-first from the 809px boundary, then the 810px to 1199px range, then 1200px and above.

## §2 Header and navigation

The header is minimal and sits over the opening imagery. On the left, a small wordmark placeholder: a square-ish labelled box reading as the studio logo placeholder, using the wide aspect ratio of about 5.69 to 1 measured for the logo artwork, rendered at a modest height so it reads as a wordmark rather than a banner. The wordmark is a link back to the top of the page.

The navigation is four text links in one line, separated by visible commas: Studio, Projects, News, Contact. There are no icons, no hamburger button in the desktop layout, no underline at rest, and no background pill. The links are white, #ffffff, when over the hero imagery and near-black, #0b0b0b, once the page background is white, or simply keep them in a fixed bar whose text colour adapts by section. Each link carries a will-change hint for opacity and filter, because the hover state softens the link rather than moving it. On hover, the hovered link stays fully opaque while its siblings soften in opacity; on focus-visible, show a clear 1px outline offset by 2px so keyboard users are never lost. The exact hover timing was not stated in the measured stylesheet, so use the 400ms tween from the motion table as the house value and label it as such in code comments.

The same four-word comma navigation repeats as a quiet line inside the statement section and again above the footer, acting as a refrain rather than a second menu. Keep all three instances identical in wording and punctuation.

## §3 Hero film opening

The first viewport is a full-bleed moving-image placeholder, 100 percent of the viewport width and height, object-fit cover, centred at 50 percent 50 percent, square corners, no border, no caption, no play button, and no sound control. In the real build this is a muted, looping, inline film with a poster frame and no controls; in this replica it is a dark placeholder box labelled as the hero film placeholder, with a slow, subtle internal shift only if reduced motion is not requested. The film placeholder must never autoplay with sound, must pause when off-screen, and must present its poster state immediately so the first paint is never blank.

Over or directly beneath the hero, three small metadata labels appear in the 12px medium preset: the words name, location, and type, each followed by the featured project values. For the fictional build, the featured project is the first project in the index, so the hero metadata reads name, then the first fictional project name, location, then its fictional place, type, then Residential. These labels fade in with the slowest reveal in the motion table and never move.

There is no headline over the hero, no subheading, no scroll indicator arrow, and no call-to-action button. The restraint is the design. A visitor who does nothing sees imagery, a wordmark, four navigation words, and three small metadata pairs.

## §4 Statement section

Below the hero, on white, sits one large statement paragraph in the 34px statement preset, left-aligned, with generous white space above and below, using the 80px section gap. The fictional statement text is: Our work begins with patient looking and careful making, exploring how rooms shape the way people gather, rest, and remember. We bring loose ideas into sharp spatial focus, translating them into calm environments defined by coherence, proportion, and quiet material honesty.

Immediately after the statement, on the same visual block, the four-word comma navigation appears again as plain text links in the small preset. The statement block is the only place where type is large; everything after it returns to 18px and below. Do not add a pull quote, a statistics row, a client logo strip, or a services grid after the statement. The page moves directly from the statement into the project index.

The statement reveals with a slow opacity tween, initial opacity near zero, specifically 0.001 in the measured data, rising to opacity 1, with no translation, no rotation, no scale change, and no blur in the element itself. The blur belongs only to the route-change overlay described in the motion table.

## §5 Project index

The project index is a single column of fifteen full-width project rows, stacked with a 10px gap, each row a link. Every row contains one wide image placeholder box, aspect ratio roughly 2.57 to 1 for the widest rows and 1.5 to 1 or 0.75 to 1 for the few portrait-leaning rows, followed by or overlaid with three metadata items: project name, place, and type. The metadata uses the 18px project preset for the name and the 12px to 16px presets for place and type. Behind each image placeholder sits the muted red #a83232 placeholder layer at opacity 0; it is a loading and hover underlay, never visible at rest, and it must not flash red during normal scrolling.

The fifteen fictional projects, in order, with name, place, and type:

1. House Alder, Northport, Residential.
2. House Brine, Eastvale, Residential.
3. House Corvid, Eastvale, Residential.
4. House Dune, Southmere, Residential.
5. Hall Meridian, Westfield City, Commercial.
6. House Ember, Highmoor, Residential, noting that the type word is spelled correctly and consistently in this build.
7. Arc Lamp Object, Studio Product, Product.
8. Caldera Form Office, Eastvale, Office.
9. House Fern, Eastvale, Residential.
10. Hall Meridian North, Eastvale, Commercial.
11. House Grove, Port Sable, Residential.
12. House Harbor, Eastvale, Residential.
13. House Iris, Eastvale, Residential.
14. House Juniper, Stonebridge, Residential.
15. House Kestrel, Eastvale, Residential.

Each placeholder box carries a short scene label describing the kind of photograph that would sit there, written in fictional terms, for example a kitchen in dark stained oak with an island and a linear pendant light, a living room with a linen sofa and built-in bench, a glowing ceramic brick lamp beside a tall brick piece, a street-level studio entrance in dappled sunlight, a beech wood wall with floating shelves, or a living room with floor cushions and sheer curtains. Vary the labels so no two adjacent rows share the same scene description. The labels are part of the placeholder box, set in the 12px preset, and they are not captions under the image.

Hovering a row softens the image placeholder slightly through opacity and filter, matching the navigation hover language, and the metadata remains fully legible. There is no image zoom, no card lift, no shadow, and no arrow icon sliding in. On touch devices the first tap follows the link; there is no hover-dependent information anywhere in the index.

Rows reveal as the page loads and as they enter the viewport using the opacity tweens in the motion table. Because the measured page is very tall, about 19794px at a 1920px by 1000px viewport and about 10267px at a 390px by 844px phone viewport, the index must remain a simple stacked list with no virtualisation, no masonry, and no multi-column grid at any breakpoint. The single column is intentional at every width.

## §6 Footer

The footer sits on white with 104px top padding, 16px side padding, and 80px bottom padding. It contains, in the 14px to 16px body preset: a fictional address line reading Fourteen Foundry Lane, Eastvale, on one line; two social text links labelled Instagram and Linkedin; two legal text links labelled Privacy Policy and Legal Advice; a language toggle reading EN, ES with the comma visible, where EN is the active state; and a copyright line reading the copyright symbol, the current year written as a four-digit year, and the fictional studio name in capitals. There is no email address, no phone number, no map, no newsletter field, and no back-to-top button.

Above the footer proper, the four-word comma navigation appears for the third and final time. The footer links use the same opacity-softening hover as the header navigation. The language toggle is a pair of text buttons; switching it in this replica only changes which label is marked active and does not translate the page, and that limitation should be honest in the build rather than faking a second language.

## §7 Interaction states and accessibility

Every interactive element is a real link or button with a visible focus state. Focus-visible shows a 1px solid outline in #0b0b0b on white sections and #ffffff over imagery, offset by 2px. Hover never moves layout. Active states do not shrink or translate elements. The hero film placeholder is aria-hidden decoration with a text alternative provided by the hero metadata, so screen reader users receive the featured project name, place, and type without encountering a meaningless film element. Each project row link has an accessible name combining name, place, and type, for example House Alder, Northport, Residential, and the placeholder scene label inside the box is aria-hidden so it is not read twice.

Colour contrast: #0b0b0b on #ffffff and #ffffff on #161616 both pass comfortably. The muted #8b8b8b token is used only for large or non-essential metadata, never for body text at 12px. The red #a83232 layer is never text and never the sole carrier of meaning.

Keyboard order follows visual order: wordmark, four navigation links, hero metadata is not focusable, statement navigation, fifteen project rows in order, footer navigation, social links, legal links, language toggle. There are no keyboard traps, no modal dialogs, and no focusable elements inside placeholder boxes.

## §8A Motion Table

Sources are labelled per row. CDP means the animation was recorded as a rendered browser animation event during capture at a 1920px by 1000px viewport with scrolling and mouse movement. JS-measured means the value comes from script literals and was not recorded as a rendered event in the capture. CSS-measured means the value comes from the stylesheet or inline styles. Where a state was not triggered during capture, it is labelled CSS-measured or JS-measured and must not be described as rendered.

Row 1, hero and statement slow reveal. Trigger: page load. Element and property: hero metadata block and statement wrapper, opacity. From-to: opacity 0.001 to opacity 1, with no translation, rotation, or scale. Duration 1800ms, delay 1600ms, no stagger. Easing cubic-bezier(0.6, 0.22, 0.33, 0.91). Scroll behaviour: plays once on load, does not scrub, does not replay on scroll back. Library: a tween engine such as Motion or GSAP, with a free alternative of the Web Animations API using element.animate with the same duration, delay, and easing. Reduced motion: set opacity to 1 immediately with no delay. Source: CDP, recorded three times at 1800ms duration, 1600ms delay, cubic-bezier(0.6, 0.22, 0.33, 0.91).

Row 2, secondary reveal. Trigger: page load, slightly earlier than row 1. Element and property: a supporting hero element, opacity. From-to: opacity 0.001 to opacity 1. Duration 1300ms, delay 1200ms, no stagger. Easing cubic-bezier(0.6, 0.22, 0.33, 0.91). Scroll behaviour: once on load, no scrub. Library: Motion or GSAP, free alternative Web Animations API. Reduced motion: instant final state. Source: CDP, recorded once at 1300ms duration and 1200ms delay with the same easing.

Row 3, container reveal. Trigger: page load. Element and property: a container wrapper, opacity. From-to: opacity 0.001 to opacity 1. Duration 900ms, delay 800ms, no stagger. Easing cubic-bezier(0.71, -0.02, 0.31, 0.98), noting the slightly negative second control value that gives a faint anticipation. Scroll behaviour: once on load. Library: Motion or GSAP, free alternative Web Animations API, which accepts this easing as written. Reduced motion: instant final state. Source: CDP, recorded twice at 900ms duration, 800ms delay, cubic-bezier(0.71, -0.02, 0.31, 0.98).

Row 4, early small reveal. Trigger: page load, the earliest of the group. Element and property: a small header or label element, opacity. From-to: opacity 0.001 to opacity 1. Duration 400ms, delay 200ms, no stagger. Easing cubic-bezier(0.8, 0.32, 0.56, 0.84). Scroll behaviour: once on load. Library: Motion or GSAP, free alternative Web Animations API. Reduced motion: instant final state. Source: CDP, recorded twice at 400ms duration, 200ms delay, cubic-bezier(0.8, 0.32, 0.56, 0.84). This 400ms value is also the house hover duration for navigation and project rows, because no separate hover timing was stated in the stylesheet.

Row 5, scroll-linked element tween. Trigger: scrolling into view during capture. Element and property: a single content element, opacity and transform as authored by the tween engine. From-to: authored initial state to natural state. Duration 1400ms, delay 0ms, no stagger. Easing cubic-bezier(0.23, 0.57, 0.72, 0.66). Scroll behaviour: plays once when triggered during scroll, does not scrub with scroll position, does not reverse on scroll up. Library: Motion or GSAP with a scroll trigger, free alternative IntersectionObserver plus Web Animations API. Reduced motion: show final state immediately when the element enters view. Source: CDP, recorded once at 1400ms duration, 0ms delay, cubic-bezier(0.23, 0.57, 0.72, 0.66).

Row 6, route-change blur reveal. Trigger: in-page route change, specifically a history push or replace that changes the path, or a back and forward navigation. It does not play on first load. Element and property: a fixed full-viewport overlay extending 120px beyond every edge, backdrop-filter blur. From-to: blur 40px to blur 0px across forty generated keyframe steps following a critically damped spring curve with bounce 0. Hold: the overlay becomes visible, waits 120ms, then animates. Duration 3000ms, delay 120ms hold, no stagger. Easing cubic-bezier(0.22, 1, 0.36, 1) applied over the spring-shaped keyframes. Scroll behaviour: none, the overlay is fixed and pointer-events none, layered above content at a modest z-index. Library: plain Web Animations API in the measured implementation, free alternative is the same API with no library at all. Reduced motion: skip the overlay entirely and show the new route immediately. Source: JS-measured, from script constants for blur 40, duration 3 seconds, bounce 0, hold 120ms, and the easing above; it was not triggered during capture because no route change was performed, so it must be implemented from these literals and not claimed as rendered.

Row 7, hero film loop. Trigger: page load and visibility. Element and property: hero film placeholder, playback. From-to: poster frame to looping muted playback. Duration: the film loops continuously with no stated period in the markup. Delay 0ms. Easing: none, linear playback. Scroll behaviour: pause when off-screen, resume when visible, never scrub. Library: native video element, free alternative is the same native element. Reduced motion: show the poster frame only and do not autoplay. Source: CSS-measured and markup-measured, from a muted, looping, inline film element with a poster and preload set to none.

Row 8, navigation and project row hover softening. Trigger: pointer hover or keyboard focus on a navigation link or project row. Element and property: sibling links or the row image placeholder, opacity and filter. From-to: opacity 1 to a softened opacity with a slight filter change, exact end values not stated in the stylesheet. Duration 400ms by house rule from row 4, delay 0ms, no stagger. Easing cubic-bezier(0.8, 0.32, 0.56, 0.84) by the same house rule. Scroll behaviour: none. Library: CSS transition, free alternative is the same CSS transition. Reduced motion: apply the end state instantly. Source: CSS-measured for the will-change opacity and filter hint and the white link colour; timing labelled as house rule, not measured.

Row 9, project placeholder underlay. Trigger: image loading and hover refinement. Element and property: the muted red layer behind each project image, opacity. From-to: opacity 0 at rest, rising only as a loading or hover underlay, never as a resting visible panel. Duration not stated, delay 0ms. Easing not stated. Scroll behaviour: none. Library: CSS, free alternative CSS. Reduced motion: keep opacity 0 at all times. Source: CSS-measured and inline-style-measured, background #a83232 at opacity 0 behind thirteen measured project rows.

A note on artefacts: the capture also recorded one 10000ms linear animation that is an internal handoff placeholder used by the tween engine to hold initial states. It is not a design animation, must not be reproduced, and is excluded from the genuine motion count. The genuine rendered count for this page is nine events across rows 1 to 5.

## Responsive

At 1920px and above, the statement sits at its authored 34px, project metadata at 18px, and the page is a single column with 20px side padding. Between 1200px and 1919px the same structure holds with fluid type scaling, which is why the statement rendered at about 28.7px in a 1920px viewport. Between 810px and 1199px the statement steps to 22px, body text to 14px, and project metadata moves through its 16px to 22px variants, but the index remains one column and the hero remains full-viewport. At 809px and below, side padding becomes 16px, the statement is 22px, small labels stay at 12px, and the four-word navigation wraps only if it must, keeping its commas. At a 390px by 844px phone viewport the rendered page measured about 10267px tall with no horizontal overflow, the statement at about 28.7px in that capture due to scaling, and the index still a single stacked column. Placeholder aspect ratios are preserved at every width so rows never change height after load. Touch targets for navigation and footer links are at least 44px tall through padding, even though the visible type is 12px to 16px.

## What does not exist

There is no pricing, no services grid, no team section, no testimonial, no client logo strip, no newsletter form, no contact form, no map, no search, no filter or sort control for the project index, no pagination, no load-more button, no modal, no lightbox, no custom cursor, no marquee, no cookie banner, no chat widget, no percentage preloader, and no dark mode toggle. There are no icons beyond the wordmark placeholder. There is no second accent colour. The internal 10000ms linear handoff animation does not exist as a design element and must not be built. The language toggle does not translate the page in this replica. Project detail pages, studio pages, news pages, and contact pages are link destinations only and are not part of this build.

## Build

Build a single page with semantic landmarks: header with wordmark and navigation, main containing the hero section, statement section, and project index as a list, and footer. Use CSS custom properties for the nine palette tokens plus the placeholder red. Use one grotesque font stack with weights 400 and 500. Implement reveals with the Web Animations API or a small tween helper, guarding every animation behind a reduced-motion check. Implement the route-change blur as a fixed overlay with backdrop-filter, generated keyframes from 40px blur to 0px, a 120ms hold, a 3000ms duration, and cubic-bezier(0.22, 1, 0.36, 1), triggered only on path change and never on first load. Placeholder boxes are div elements with aspect-ratio set in CSS, a #f0f0f0 or #161616 fill, and a centred 12px scene label. The hero film placeholder is a dark box with a poster state and a label, pausing any internal motion when off-screen through IntersectionObserver. All links point to placeholder destinations using an example domain, written so the example domain is never the final word of a sentence. Keep the whole build self-contained with no external requests beyond a font, and make the page fully readable with JavaScript disabled.

## Verify

Check the header fields are present and the title matches the fictional brand. Confirm fifteen project rows in order with name, place, and type, each with a labelled placeholder and a red underlay at opacity 0. Confirm the palette tokens match section 1 exactly, including #0b0b0b, #f0f0f0, and #a83232. Confirm statement type is 34px authored and 22px at small widths, body 16px to 14px, labels 12px. Trigger each motion row: load reveals at 1800ms with 1600ms delay, 1300ms with 1200ms delay, 900ms with 800ms delay, and 400ms with 200ms delay, each with its stated easing; scroll to trigger the 1400ms row; perform a route change to see the 3000ms blur from 40px after a 120ms hold, and confirm it does not play on first load. Enable reduced motion and confirm every row settles instantly and the hero shows its poster only. Resize to 390px by 844px and confirm no horizontal overflow, a single column, and legible metadata. Tab through the page and confirm focus order and visible outlines. Disable JavaScript and confirm the full list remains readable. Finally, confirm no prices, no phone numbers, no email addresses, and no real names or places appear anywhere on the page.
