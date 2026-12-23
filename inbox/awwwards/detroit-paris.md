---
title: Ostrelle Motion House
sourceUrl: https://www.detroit.paris/
siteType: Agency & Studio
author: agot
tags: production, film, ai, portfolio, horizontal
foreignCopy: true
---
# Ostrelle Motion House

## Role

You are a front-end developer recreating the homepage of a fictional image production house as a faithful design study. The studio makes print campaigns, films, and computer-generated imagery for luxury clients, with a heavy emphasis on AI-assisted production. Build the layout, typography, and motion described below with entirely fictional branding, people, clients, and project titles. Nothing in this specification names a real studio, artist, client, or city, and your build must not either.

## Goal

Produce a single-screen-feeling homepage that behaves like a horizontal gallery. A fixed top navigation frames the viewport. The hero statement sits at the lower left. Two long horizontal strips, one of artist cards and one of project cards, slide sideways as the visitor scrolls, each card carrying an autoplaying muted looping video or a still, with a small uppercase tag naming the artist or project. A full-screen menu overlay, a white paper announcement card that can be dismissed, and a loader that fades away complete the page. The feeling is gallery-white, oversized condensed type, and motion that is smooth, long, and expensive-feeling: most movement lasts between 600ms and 1800ms with strong ease-out curves.

## Rules

- All names are fictional: the studio, the fifteen artists, the nineteen projects, and every client-like word in tags are invented. Do not use real brand names, real surnames, or real place names anywhere.
- One short fictional French tagline is quoted deliberately, "l'image avant tout", set in the hero area; the rest of the copy is English. That single quoted line is why this file declares foreign copy.
- Contact links use an example domain, for example studio@ostrelle.example, never at the end of a sentence. No telephone numbers, no prices, and no currency symbols or codes anywhere.
- Every video and photograph is a labelled placeholder: a muted looping placeholder clip or a grey panel captioned "placeholder film: perfume bottle in fog" and similar. No real campaign imagery and no faces.
- Motion values are labelled by source. CDP rendered values outrank CSS measured values, which outrank JS literal values. States that could not be triggered during capture are labelled as such.
- Honour prefers-reduced-motion: disable smooth scrolling, autoplay video, and strip translation, and show all text at full opacity without split-line reveals.
- The page must remain legible and navigable with JavaScript disabled, even if the strips then scroll natively sideways.

# Replica Specification

## §1 Palette and type

The palette is gallery monochrome. White #ffffff background, black #000000 text and selection, soft black #222222 and #333333 for secondary text, hairline greys #dddddd, #cccccc, #c8c8c8, and #e2e2e2, panel greys #fafafa and #f3f3f3, and a blue-grey #758696 with its muted variant #5d6c7b used in form and slider chrome inherited from the site builder. One red, #ea384c, appears in error states only. CSS variables define black, white, a translucent grey, and a bold translucent black; reproduce those four variables and use them consistently. Selection is black background with white text.

Type is a tall condensed grotesque for display, with a neutral sans for small text. Use a freely available condensed face such as "Archivo Narrow", "Oswald", Arial, sans-serif as the free alternative, and "Barlow", sans-serif for tags and meta text. The root font size is fluid: html font-size is calc(0rem + 1vw) between 992px and 1749px viewport width, capped at 17.5px at 1750px and above, and fixed at 1rem at 991px and below. Because of that, rem sizes scale with the viewport on desktop. The hero headline is 2rem, weight 700, line-height 0.85, max-width 22rem, left aligned. Display sizes elsewhere step through 3rem, 4.5rem, 6rem, 6.875rem, and 9.375rem, all with tight line-height near 0.85 to 0.95 and uppercase where the class calls for it. Tags are 0.75rem uppercase. Body text is 14px to 18px. Scrollbars are hidden on all engines while scrolling still works.

## §2 Loader and page transition

A loader covers the viewport: fixed, inset 0, width 100vw, height 100vh and 100svh, white background, z-index 999, flex centred, containing the studio wordmark as a logo placeholder. In the served CSS the loader is display none by default and is shown by script; when loading completes it fades to opacity 0 over 600ms after a 500ms delay with a power2 in-out ease, then display none, and a loader-complete event is dispatched for other modules. A separate transition overlay handles page changes: the incoming view is fixed at top 100 percent, height 100vh, z-index 10, and slides to y 0 over 1800ms with an expo in-out ease while the outgoing view moves up by 20 percent of viewport height over the same 1800ms and a dimming layer fades to opacity 0.8 over 1000ms. Implement the overlay for internal navigation even though this build is one page, so menu links can demonstrate it.

## §3 Navigation and menu overlay

The top bar is fixed, full width, uppercase, flex with space-between alignment, padding 1rem top and 1.5rem sides on desktop, 3vw sides on smaller screens, white text with mix-blend difference so it inverts over imagery. Left and right link groups flank a centred wordmark. Links are talents, projects, services, insights, and contact, each with a small dot before the label that scales from 0.8 and opacity 0 to scale 1 and opacity 1 on hover over 600ms with a springy cubic-bezier(0.34, 1.56, 0.64, 1). At 991px and below the side link groups are hidden and a menu button appears.

The menu overlay is fixed, inset 0, height 100svh, white background, z-index 99, padding-top 0.5rem, display none until opened. It contains a top row with wordmark and close control, a middle column of oversized menu links, and a bottom row with social links and the example-domain email written mid-sentence. Opening and closing are script-driven; the overlay itself has no CSS transition in the served stylesheet, so animate it with the same 600ms ease-out family as the rest of the page and label that choice as an approximation in code comments. Menu link hover states reuse the dot scale behaviour.

## §4 Hero statement

The hero block sits low in the viewport. A small line reads "CRAFTING CULTURE" in spaced uppercase. The headline, an h1, reads in fictional form: "Ostrelle, an image production house crafting culture for luxury brands. Print and film. AI. 3D. CGI." followed by the quoted French line "l'image avant tout" in smaller type. Headline text is split into lines and characters for reveal: line children start at yPercent 110 inside overflow-hidden line parents and rise to yPercent 2 over 800ms with a circ ease-out and 60ms stagger when the block enters at top 90 percent of the viewport, playing once. Character-split elements start at yPercent 150 and settle to yPercent 10 over 1200ms with an expo ease-out and 50ms stagger. Elements marked for opacity reveal start at opacity 0 and fade to 1 over 1000ms with a power3 in-out. On a 390px wide viewport the measured headline size is 32px with no horizontal overflow.

## §5 Artist strip

Fifteen artist cards form the first horizontal strip. Each card is position relative, flex none, align-self flex-end, min-width 30rem and min-height 27.5rem on desktop, object-fit cover for its media. Inside each card, an autoplaying, muted, looping, inline video fills 105 percent width and 120 percent height, absolutely positioned, object-fit cover, slightly oversized so translation never reveals an edge; some cards use a still image placeholder instead. A tag wrap sits at the top left, offset negative 5 percent, inline-flex with 0.5rem gaps, uppercase 0.75rem text, initially opacity 0, naming the fictional artist, for example "Maren Voss", "Ilya Corrent", "Sana Belmore", or "Odette Kral"; use clearly invented names throughout. A small dot element accompanies each tag.

Scrolling drives the strip sideways. Smooth scrolling is provided by a Lenis-style scroller configured with duration 800ms, an exponential ease-out function, vertical orientation, touch multiplier 2, and smooth touch disabled. As the visitor scrolls, cards translate on the x axis; in rendered capture the project strip's first card rested at translateX 1312.5px at the sampled scroll position, and the page's native scrollY stayed 0 because movement is transform-based. Implement with a pinned section and scrubbed x translation, or with the smooth scroller plus transform mapping; either is acceptable if the strips move horizontally while the hero and navigation stay fixed.

## §6 Project strip

Nineteen project cards mirror the artist cards in size and media treatment. Tags name fictional projects, for example "Glass Orchard", "Winter Atelier", "The Perfume Atlas", and "Marble Weather", each with a roman numeral or season word where the design calls for it. Nineteen of the thirty-four media elements on the page are videos with autoplay, muted, loop, and playsinline attributes; the rest are images with lazy loading. On mobile landscape, video elements carrying a hide class are removed at 767px and below, leaving stills. Card media transitions are the most frequently rendered animation on the page, detailed in the motion table.

Hovering a card can open a lightbox in the fuller site; on this homepage build, implement a simple lightbox: a thumbnail grows to a centred panel with left, top, width, and height tweened over 600ms using cubic-bezier(0.33, 1, 0.68, 1), a backdrop fades in over 300ms power2 out, inner elements scale from 0 with a 600ms ease-out and 20ms stagger, and closing fades the panel over 300ms power2 in. This lightbox behaviour is read from the served script but was not triggered during capture, so label it JS literal in the table.

## §7 Announcement card and footer

A white announcement card for a fictional report, titled for example "A Comparative Analysis of Carbon Impact in Production", appears as a dismissible panel with a cover image placeholder, a short description, and a close cross. It exists in desktop and mobile variants. Dismissing it hides the panel for the session. Keep the copy fictional and free of statistics presented as real findings; if numbers appear, frame them as illustrative.

The footer is minimal: oversized wordmark letters that react to pointer position. In the served script, footer logo letters start offset and settle with yPercent tweens of 1000ms expo out, staggered 150ms from the outside letters inward, and hover zones over each letter push it to yPercent 50 over 400ms power3 out on entry and back to yPercent 8 over 400ms power2 out on leave. Footer images reveal from xPercent and yPercent negative 100 and opacity 0 to rest over 1400ms power3 out. Because the homepage capture did not reach a footer state, these values are JS literal and the footer layout itself is approximate: wordmark, social links, the example-domain email mid-sentence, and a copyright line with the fictional studio name and the current year.

## §8A Motion Table

Sources are labelled per row. CDP rendered means recorded from the live page by the browser animation domain during a domcontentloaded capture with media and fonts blocked; that capture recorded 266 genuine animation events. CSS measured means read from the served stylesheet or inline style blocks. JS literal means read from the served script bundle, which contains GSAP with ScrollTrigger, a Lenis-style smooth scroller, Swiper, and split-text helpers; ticker-driven tweens do not appear as browser animation events.

| Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|
| Strip movement and card entry | Card video media, transform | Offset to rest position | 600ms, delay 0; 244 events recorded across both strips, plus two at about 286ms when interrupted | cubic-bezier(0.33, 1, 0.68, 1) | Driven by horizontal strip translation | CSS transition set by script; free alternative transform transitions | No translation; strips scroll natively | CDP rendered |
| Card tag reveal | Tag wrap, translate | Offset to rest | 400ms, delay 0; 15 events, one per artist card | cubic-bezier(0.33, 1, 0.68, 1) | Plays as cards enter | CSS transition; free alternative same | Tags visible immediately | CDP rendered |
| Navigation dot | Dot link, transform | scale 0.8 to 1 with opacity 0 to 1 | Rendered at 300ms ease in capture, 5 events; stylesheet declares 600ms | Rendered ease; CSS cubic-bezier(0.34, 1.56, 0.64, 1) | None | CSS transition | Instant | CDP rendered, overriding CSS measured |
| Artist page link entry | Link block, transform and opacity | translateY 10 percent and opacity 0 to rest | 1200ms | cubic-bezier(0.33, 1, 0.68, 1) | On entry | CSS transition | Visible immediately | CSS measured |
| Load complete | Loader, opacity | 1 to 0, then display none | 600ms after 500ms delay | power2 in-out | None | GSAP; free alternative CSS transition | Loader hidden immediately | JS literal |
| Page change | Incoming view, y | 100 percent to 0; outgoing y to negative 20vh; dim layer to opacity 0.8 | 1800ms; dim 1000ms | expo in-out | Locks scroll during change | GSAP; free alternative WAAPI | Instant swap | JS literal; not triggered in capture |
| Scroll into view | Split lines, yPercent | 110 to 2 | 800ms, stagger 60ms | circ out | Trigger top 90 percent, once | GSAP ScrollTrigger plus split helper; free alternative IntersectionObserver with CSS transitions | Lines shown at rest | JS literal |
| Scroll into view | Split characters, yPercent | 150 to 10 | 1200ms, stagger 50ms | expo out | Trigger top 90 percent, once | GSAP; free alternative per-character CSS delays | Characters at rest | JS literal |
| Scroll into view | Opacity-marked elements | opacity 0 to 1 | 1000ms, optional data-delay | power3 in-out | Trigger top 90 percent, once, unless marked immediate | GSAP; free alternative CSS transition | Visible immediately | JS literal |
| Scroll into view | Rule lines, scaleX | 0 to 1 from left or right origin | 1800ms | power4 in-out | Trigger top 85 percent, once | GSAP; free alternative CSS transform transition | Rules at full width | JS literal |
| Scroll into view | Stacked list rows, y and opacity | y 100 percent and opacity 0 to rest | 1000ms, stagger 70ms | power4 out | Trigger top 80 percent, once | GSAP; free alternative CSS transitions | Rows visible | JS literal |
| Business tab switch | Panels, y and opacity | Outgoing y to negative 100, incoming from y 100 | 450ms, incoming delay 100ms when an outgoing panel exists | power2 in-out | None | GSAP; free alternative CSS transitions | Instant swap | JS literal; not present on homepage capture |
| Lightbox open | Panel geometry and inner scale | Thumbnail rect to centred panel; inner scale 0 to 1 | Geometry 600ms; backdrop 300ms; inner 600ms and 1000ms with 20ms stagger | cubic-bezier(0.33, 1, 0.68, 1), power2 out, power4 in-out | Locks body overflow | GSAP; free alternative WAAPI | Panel appears without growth | JS literal; not triggered in capture |
| Footer entry | Logo letters, yPercent | Offset to 10 or 8 percent | 1000ms, stagger 150ms outside inward | expo out | Triggered near footer | GSAP; free alternative CSS transitions | Letters at rest | JS literal; not triggered in capture |
| Footer letter hover | Letter, yPercent | 8 to 50 on entry, back on leave | 400ms each way | power3 out in, power2 out out | None | GSAP; free alternative CSS transition | No movement | JS literal; not triggered in capture |
| Pointer proximity | Magnetic elements, x and y | Toward pointer, scaled by distance | 800ms to 1500ms depending on proximity; return 1200ms | power2 out | None | GSAP; free alternative pointermove with CSS transform | No movement | JS literal |
| Smooth scrolling | Page scroll position | Native to eased | 800ms duration, exponential ease-out, touch multiplier 2 | Exponential out | Whole page | Lenis; free alternative native scroll with scroll-behavior smooth | Native scrolling | JS literal |

Note the one conflict: the navigation dot is declared at 600ms in CSS but rendered at 300ms ease during capture, because script overrides the transition. Per the trust order, the rendered 300ms value wins for the dot as captured; keep the springy 600ms curve only if you also remove the script override, and say which you chose in code comments. The builder's own slider chrome, including a 100ms background transition on dots and an 800ms linear spin keyframe for a loading spinner, is not part of the design and should not be reproduced.

## Responsive

Breakpoints measured in the served CSS: 479px, 767px, 991px, and the fluid-type range 992px to 1749px with a cap at 1750px. At 991px and below, root font size is 1rem, side navigation groups hide, the menu button appears, and cards become flexible with min-width 18rem, max-height 55vw for artist cards and 45vw for project cards, and 0.5rem left margin. At 767px and below, landscape-hidden videos are display none and card max-height rises to 80vw with 0.25rem margin. At 479px and below, mobile-hidden elements are removed. Card media switches from absolute oversized positioning to relative full-size at small widths. The announcement card uses its mobile variant. Measured on a 390 by 844 viewport: headline 32px, no horizontal overflow, body height one viewport because movement is transform-based. Ensure touch users can swipe the strips or scroll vertically to drive them, and that every card tag remains readable without hover.

## What does not exist

There is no shop, cart, checkout, pricing table, booking form, account system, or search on this homepage. There are no testimonials, client logo walls, statistics counters, or blog cards; insights are a menu link only. There is no contact form, only links. There is no dark mode toggle. There are no prices and no currency amounts. The announcement card is not a newsletter signup and collects no email. Videos have no controls, no sound, and no captions track in the measured markup; this build adds aria-labels describing each placeholder, which is an improvement, not a measured feature. No cookie banner or chat widget is reproduced.

## Build

Build as one static page with semantic HTML, one stylesheet, and one script bundle. Use GSAP core with ScrollTrigger and Lenis from public CDNs, all free, or reimplement the reveals with IntersectionObserver and CSS transitions if you prefer zero dependencies; Swiper is present in the served bundle but the homepage strips can be built with transform mapping alone. Split-text reveals need line and character wrappers with overflow hidden parents; write a small splitter rather than importing a paid plugin. Videos are placeholder clips with autoplay, muted, loop, and playsinline, plus a poster panel so the layout holds before media loads; pause off-screen videos with IntersectionObserver to save battery. Images lazy-load. Keep the fluid root font-size rule exactly as specified, because every rem measurement depends on it. The menu overlay, loader, announcement card, and lightbox are separate modules communicating through a loader-complete event and simple open and close functions.

## Verify

Load the page and confirm the loader fades after about half a second and the hero lines rise with the 800ms circ ease-out. Scroll and confirm both strips translate horizontally while navigation and hero stay fixed, card media transitions run at 600ms with the specified cubic-bezier, and tags reveal at 400ms. Hover a navigation link and confirm the dot scales in. Open and close the menu overlay at desktop and mobile widths, dismiss the announcement card, and open a lightbox if implemented. Resize through 1750px, 1200px, 991px, 767px, 479px, and 390px, confirming the fluid type, card sizes, hidden videos, and absence of horizontal overflow. Enable reduced motion and confirm smooth scrolling, autoplay, and split reveals stop while all content remains visible. Disable JavaScript and confirm headline, tags, and links are present. Finally, search the built files for any real studio name, artist name, client brand, place name, telephone number, currency symbol, or non-example email domain; there must be none, and the only French text is the single quoted fictional tagline.
