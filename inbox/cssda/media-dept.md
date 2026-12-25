---
title: Northwall — Outdoor Media That Belongs to the Street
sourceUrl: https://mediadept.co.jp/
siteType: Agency & Studio
author: agot
tags: outdoor advertising, pinned scroll, serif display, gallery modal, smooth scroll
---

# Northwall — Outdoor Media That Belongs to the Street

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional outdoor advertising company. You work from measured values only: every colour, size, duration, delay, stagger, and easing in this specification is exact, and you reproduce those numbers rather than approximating them. Where a behaviour is labelled with a source, you implement it as described and you do not invent additional animation.

## Goal

Build one self-contained page for Northwall, a company that plans, sells, and maintains large-format advertising surfaces in dense city districts: flagship walls, digital screens, building wraps, roadside boards, street flags, transit placements, and short-term pop-up sites. The page must feel like a printed annual report crossed with a gallery wall: warm off-white paper, near-black ink, one restrained red accent, enormous serif category names that crossfade as the visitor scrolls through a pinned sequence, a quiet philosophy section with coordinate-labelled photographs, a full-bleed muted video band, and a dark footer. A visitor should understand the seven surface categories within one scroll, open a detail gallery for any category, and reach the contact block without ever seeing a conventional hero banner, a pricing table, or a stock-photo collage.

## Rules

- One page only. Navigation items for the about and contact destinations exist in the header and footer, but this build contains the home page alone; those links point at placeholder addresses on the example domain, for example https://northwall.example/about and https://northwall.example/contact, and they must not be sentence-final.
- No real brand names, people, place names, prices, or copied sentences anywhere. All copy in this specification is fictional and is used verbatim.
- Every photograph and the video are labelled placeholder boxes with the exact aspect ratios given. No external image files, no hotlinked media, no icon fonts.
- No currency symbols or currency codes anywhere. If a quantity must be mentioned, write the amount in words.
- No telephone numbers. The only contact routes are the about and contact links and one social link to https://social.example/northwall, again never sentence-final.
- Motion values are exact. Do not round durations, do not substitute a generic ease for a named cubic-bezier, and do not add hover effects that are not listed in the motion table.
- The opening splash is part of the design, not a loading spinner: it plays once, it can be dismissed by clicking, and it never blocks the page for longer than its own timeline.
- Respect reduced motion everywhere, as specified per row in the motion table.
- The page must work with JavaScript disabled to the extent that all seven categories, the philosophy text, and the footer remain readable in normal document flow.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet, used exactly:

- Paper background: #f9f8f7, the dominant page colour.
- Warm white panel: #fffefa, used for the gallery overlay surface and light text on dark bands.
- Ink: #262626, body text, dark footer background, and the page-transition curtain.
- Secondary grey: #7d7d7d, captions, sub-labels, and inactive category text.
- Tertiary grey: #9d9d9d, coordinate captions and fine print.
- Hairline grey: #e0e0e0, rules and dividers; a lighter step #eeeeee for panel fills.
- Signal red: #dc0000, used sparingly: the dot after the wordmark, the active category marker, and small index numerals. Never use red for body text or large fills.
- Pure black #000000 only inside the splash background and behind the video band.
- Translucent ink variants: rgba(0, 0, 0, 0.5) for modal scrims, rgba(0, 0, 0, 0.15) for soft shadows, rgba(255, 255, 255, 0.12) for hairlines on dark surfaces.

Type system, three families:

- Display serif: "Instrument Serif", serif, weight 400 only, used for category names, the philosophy headline, and large footer words. Category labels are 12rem at desktop width with line-height 1.15; the philosophy headline is 9rem with line-height 0.84. Italic is available and is used for one emphasised word per headline at most.
- Condensed sans: "Roboto Condensed", weights 300, 400, and 500, used for navigation, labels, sub-lists, coordinates, and buttons. Typical sizes are 1.4rem for navigation and body-adjacent labels, 1.2rem for captions, 1.1rem for coordinates, all with letter-spacing 0.03em and uppercase where the section notes say so.
- Text sans: a neutral grotesque stack for the philosophy paragraph, 1.4rem, line-height 1.8, letter-spacing 0.04em. On narrow screens the paragraph drops to 1.3rem.

Fluid root sizing is the backbone of the layout. On desktop the root font size is 0.78125vw, so one rem equals 15px on a 1920px-wide viewport and every rem measurement in this specification scales with the window. Below the 835px breakpoint the root becomes the smaller of 16px and 10 divided by 375 times 100vw, so one rem equals 10px on a 375px phone. Implement this with a custom property exactly as measured, because every section dimension below is expressed in rem and depends on it.

Character-level detail: headline and category text is split into per-character spans in the reference build, each carrying a slight negative letter-spacing of minus 0.01em, tightening to minus 0.033em and minus 0.077em for the largest display sizes. Reproduce the tightening per size step; do not apply one global tracking value to display text.

## §2 Header and navigation

The header is fixed, transparent, and sits above everything except the splash and the curtain, at z-index 99. Its inner bar is a grid with columns 9rem, 2.4rem, and 1fr, areas named logo, gap, and nav, vertically centred, padded 2.1rem at the top, 3rem at the right, 2.2rem at the bottom, and 2.9rem at the left. The wordmark reads NORTHWALL in condensed sans, letter-spaced, with the final full stop in signal red #dc0000. The desktop navigation holds two links, About Us and Contact, right-aligned in the third column, 1.4rem, uppercase. A third element, a compact menu button, exists in the header markup for narrow screens and is hidden at desktop width.

The header has two resting positions, top and bottom of the viewport. When the scroll state requests the other position, the header fades out over 450ms, swaps its top and bottom anchoring instantly while invisible, then fades back in over 450ms, both fades using the power2.inOut easing curve. This is the only header motion; there is no shrink-on-scroll, no background blur, and no shadow. When the visitor reaches the very bottom of the content, a separate back-to-top control fades in, and the header treatment inverts to light text over the dark footer through a dark-colour-scheme class toggle with no transition of its own.

Below 835px the header inner becomes a simple block, fixed to the top right, padded 1.9rem vertically and 2.6rem horizontally, showing only the wordmark and the two-line menu button. The menu button is two horizontal lines; opening it reveals a full-screen overlay described in section 7.

## §3 Pinned category sequence

This is the centrepiece and the first thing after the splash. Seven categories are presented one at a time inside a pinned, full-viewport stage while the page scrolls through a track four viewport heights long. The categories, in order, with their fictional sub-labels, are:

1. Flagship — sub-labels: Corner One, Grand Wall, Tower Face, Wrap and Mall.
2. Digital Screens — sub-labels: Screen Plus, Moving Light, Linked Network.
3. Wallscapes — sub-labels: Big Banner, Commercial Facilities, Landscape.
4. Billboards — sub-labels: Roadside, Rooftop.
5. Flags — sub-labels: Street, Urban.
6. Transit — sub-labels: Station, Train, Bus, Airport Shuttle.
7. Pop-up Sites — sub-labels: Pop-up, Park, Underpass, Event.

Each category layer contains three elements: a background photograph placeholder filling the stage, a huge serif name set at 12rem, and a vertical sub-label list in condensed sans at 1.4rem with line-height 1.4 and letter-spacing 0.03em. Inactive layers sit at opacity 0.1 for the text block; the active layer is fully opaque. A presentation copy of each name, rendered as individual character spans, is what actually animates; the plain text copy is the accessible name.

Two presentation modes exist for the sub-labels. In panel mode, a background panel and a foreground panel fade in with a slight offset, 500ms and 600ms respectively, both expo.out, starting 50ms and 100ms into the timeline. In ticker mode, a single horizontal ticker strip, vertically centred with translateY minus 50 percent, fades from opacity 0.1 to 1 over 500ms with a 50ms delay, expo.out. Switching modes cancels the outgoing mode with a 100ms fade for the background and a 300ms fade for the panel, both expo.out. The mode is chosen by the layout state, not by the visitor; there is no visible mode switch.

Scroll behaviour is a scrubbed pin. The trigger starts when the stage centre meets the viewport centre offset by half the first layer height, ends after 400 percent of viewport height of scrolling, pins the stage, and scrubs with a one-second catch-up smoothing. Snapping is enabled: when scrolling settles, the stage snaps to the nearest category over a duration clamped between 200ms and 600ms with circ.out easing and zero snap delay. As progress crosses each category boundary, the active index updates, the name rolls vertically, and the copy block slides.

The name roll: the title, order numeral, and copy columns each translate by multiples of 100 percent of their own height using yPercent, over 1200ms with power2.out. The copy column first slides 4rem right while fading out over 450ms power2.inOut, resets, then slides to 2rem while fading in over 1200ms power3.out. These are JavaScript-measured values from the animation library calls; in the rendered capture the same crossfades appear as opacity transitions of 150ms with cubic-bezier(0.22, 1, 0.36, 1) on each category item, which is the CSS layer of the same state change, and both layers must be implemented so the effect survives if either is removed.

On narrow screens the pinned sequence becomes a simple stacked list: each category shows its serif name at 6.2rem with line-height 1, a thumbnail placeholder under the name, and its sub-labels. There is no pinning, no scrub, and no snap below 835px.

## §4 Opening splash and page curtain

On first load a full-screen splash covers the page: black background, z-index 10, width equal to the viewport minus the scrollbar width. Five photograph placeholders are arranged across it, each revealed with a clip-path transition of 700ms ease-out, and the splash background fades with an opacity transition of 300ms ease-out. A tagline block, 17.2rem wide, sits left of centre at left 0.5rem, vertically centred, reading "Always on the street." in the serif display face. A thin progress rail runs under the tagline. When the sequence finishes, or when the visitor clicks anywhere on the splash, the splash dismisses and the category names reveal: each name is unclipped from the right with a clip-path inset animating from inset(0 100% 0 0) to inset(0 0 0 0) over 950ms with quint.inOut easing, staggered by 100ms per category. Only after this reveal does the pinned sequence accept its active state.

Separately, a page-transition curtain exists for navigation between pages: fixed, full-screen, ink #262626 background, z-index 999, with a centred logo 13rem wide that pulses in opacity from 1 to 0.8 over 750ms ease-in-out, alternating infinitely. In this single-page build the curtain is present in the markup, hidden by default, and is shown only while a navigation transition is in progress. The two pseudo-element bars of the menu button animate their transform over 750ms ease-in-out, which is the same timing family as the curtain pulse.

## §5 Philosophy section

After the pinned sequence, a quiet editorial section. Five photograph placeholders of city surfaces are scattered at different sizes and offsets, each carrying a centred coordinate caption in condensed sans at 1.1rem, colour #f9f8f7, positioned with translate minus 50 percent on both axes. The coordinates are fictional and read, for example, 51.5074 degrees north, 0.1278 degrees west, with four companions in the same format. As each photograph enters the viewport it settles with a slow transform transition of 2000ms ease-out, and a companion scale transition of 4000ms ease-out gives a barely perceptible Ken Burns drift; both values were rendered in capture on the image elements themselves. A second family of image transitions with individually computed durations between roughly 780ms and 1960ms, all ease-out, drives the parallax offset of the same photographs while scrolling; implement the parallax as a scroll-linked translate whose transition duration is derived from scroll velocity, clamped to that measured range, rather than as a fixed-duration tween.

The text column is offset to the right half of the page: margin-left 50 percent, padding-left 9rem at desktop, relaxing to margin-left 42.3 percent with no left padding at intermediate widths. The section label reads Philosophy in condensed uppercase. The headline, in serif at 9rem with line-height 0.84 across three lines, reads "Always on, never in the way." with the word Always emphasised. The body paragraph, 1.4rem with line-height 1.8, reads: "Northwall builds advertising surfaces that earn their place in the street. We study how a corner is walked, how a wall catches evening light, and how long a message has to live in a passer-by's memory, then we design the surface, the frame, and the maintenance rhythm around those facts. A good sign should feel inevitable, as if the building had always intended to speak." A text link, About Us, follows, with an underline line that sweeps on hover and a dot that pulses with a scale keyframe: scale 1 at 0 percent, scale 0.66 at 50 percent, scale 1 at 100 percent, over 500ms ease-in-out, forwards. The underline's second segment carries a 200ms transition delay so the sweep reads as two strokes.

Text reveals in this section use a character stagger: when a heading enters the viewport, its characters rise and fade with a 30ms stagger and an 800ms duration per character. Supporting elements, the lead paragraph, the link, and the images, fade from opacity 0 to 1 over 1000ms expo.out, beginning 400ms into a timeline that itself starts after a 200ms delay. Intersection thresholds are measured: headings trigger with a root margin of minus 25 percent at the bottom, thumbnail blocks at minus 30 percent, and the business summary rows at minus 40 percent. Thumbnail blocks expand from height 0 and opacity 0 to natural height and opacity 1 over 500ms power2.out when they intersect.

## §6 Video band and footer

A full-bleed band follows, containing a muted, looping, inline video placeholder with a poster frame, covered by a centred text block: a small condensed label reading Northwall Studio, a serif line reading "The city is the medium.", and a link. The text block is a flex column, gap 1.8rem, centred on both axes, text centred, z-index 1 above the video. The video itself has no controls, no sound, and no play button; if motion is reduced or data saving is requested, the poster placeholder remains and the video never loads. Label the placeholder box "Video placeholder: slow aerial pass over rooftops and signage at dusk, muted loop".

The footer is ink #262626 with paper #f9f8f7 text. Its head contains a large contact block: the word Contact in serif at display size, a short line reading "Tell us about your wall, your screen, or your corner." in both a large and a small presentation copy, and the whole block is one link. A back-to-top control sits opposite, with a rotating circular text ring reading "Back To Top" repeated around a centre arrow; the ring rotates continuously and slowly, and clicking the control scrolls to the top with a duration computed from the current scroll position: the natural logarithm of the scroll offset divided by four, minus 0.85, in seconds, with expo.inOut easing, so a short scroll returns quickly and a long scroll takes proportionally longer. Below, a menu row repeats Home, About Us, and Contact; a sub-link row holds the social link and a Privacy Policy link; the final line reads "Copyright 2026 Northwall Studio. All rights reserved." The footer link hover state is a colour transition of 300ms ease-out.

## §7 Gallery modal and mobile navigation

Clicking a category name opens a full-screen gallery overlay for that category. The overlay content is a grid with columns 28.215 percent, 1fr, and 3.125 percent, areas named spec, gallery, and a narrow gutter, full height, with pointer events disabled on the grid itself and re-enabled on interactive children. The spec column lists, in condensed sans, the category name, the sub-category, a page index, the surface name, its district, its facing direction, and its latitude and longitude as separate lat and lng values. The gallery column is a swipeable carousel of photograph placeholders with a 300ms slide speed, horizontal direction, and a preloader spinner that rotates 360 degrees over 1000ms linear, infinitely. A close button with a text label and a cross icon sits at the top corner; clicking it, or clicking the backdrop, closes the overlay.

Opening motion is a clip reveal: the overlay unclips from inset(0 0 100% 0) to inset(0 0 0 0) over 600ms with an easeInOut progress curve driving the clip directly, while opacity rises from 0.3 to 1 over the same 600ms with power4.out. The inner gallery fades from 0 to 1 over 300ms power4.out, starting 350ms into the timeline. Closing fades the whole overlay to opacity 0 over 600ms expo.out and then sets it to display none. While the overlay is open, page scrolling is locked.

On narrow screens the overlay grid becomes a single column: gallery first, spec below, gap 6rem, top padding 7.8rem. The mobile navigation overlay is a separate full-screen layer with its own backdrop, close button with two crossing lines, a vertical menu of Home, About Us, and Contact, a social link row, and the copyright line. It fades in and out over 300ms with the default easing, toggling display block and none at the ends of the fade, and locks scrolling while open. The mobile menu button in the header toggles it.

## §8A Motion Table

Source labels: CDP means rendered in the captured browser session, CSS means measured in the stylesheet, JS means measured in the script bundle. CDP values win where they differ. Every row lists trigger, element and property, from and to, duration, delay, and stagger in milliseconds, easing, scroll behaviour, library and a free alternative, and the reduced-motion fallback.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Splash photograph placeholders, clip-path | inset(0 100% 0 0) → inset(0 0 0 0) | 700ms / 0ms / per image | ease-out | Fixed overlay, scroll locked | CSS transitions; free alternative is the same CSS with no library | Show final frame immediately, no clip | CDP |
| 2 | Page load | Splash background, opacity | 1 → 0 at dismissal | 300ms / 0ms | ease-out | Fixed overlay | CSS; no library needed | Instant dismissal | CDP |
| 3 | Splash finished or clicked | Category names, clip-path | inset(0 100% 0 0) → inset(0 0 0 0) | 950ms / 0ms / 100ms stagger | quint.inOut | Runs once before pin activates | GSAP; free alternative is WAAPI with a quintic cubic-bezier | Names fully visible at once | JS |
| 4 | Scroll through pinned track | Category item, opacity | 0.1 → 1 for active, reverse for inactive | 150ms / 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Pinned stage, 400 percent track, scrub 1000ms catch-up, snap 200–600ms circ.out | GSAP ScrollTrigger; free alternative is IntersectionObserver plus CSS transitions | No pin; stacked list, all items opaque | CDP |
| 5 | Active category change | Title, order, copy columns, yPercent | current step → next multiple of 100 percent | 1200ms / 0ms | power2.out | Driven by pinned progress | GSAP; free alternative is WAAPI transform | Instant swap | JS |
| 6 | Active category change | Copy text, x and opacity | 0 → 4rem and 1 → 0, then reset and 0 → 2rem, 0 → 1 | 450ms out, 1200ms in | power2.inOut, then power3.out | Driven by pinned progress | GSAP; free alternative is WAAPI | Instant swap | JS |
| 7 | Panel mode entry | Background and foreground panels, opacity | 0.1 → 1 and 0 → 1 | 500ms at 50ms, 600ms at 100ms | expo.out | Inside pinned stage | GSAP; free alternative is CSS transitions with delays | Panels visible immediately | JS |
| 8 | Ticker mode entry | Ticker strip, opacity | 0.1 → 1 | 500ms / 50ms | expo.out | Inside pinned stage, translateY minus 50 percent | GSAP; free alternative is CSS | Visible immediately | JS |
| 9 | Mode switch away | Panels, opacity | 1 → 0 | 100ms background, 300ms panel | expo.out | Inside pinned stage | GSAP; free alternative is CSS | Instant | JS |
| 10 | Category name click | Gallery overlay, clip-path and opacity | inset(0 0 100% 0) → inset(0 0 0 0), 0.3 → 1 | 600ms / 0ms | easeInOut clip, power4.out opacity | Scroll locked while open | GSAP; free alternative is WAAPI clip-path | Overlay appears without clip | JS |
| 11 | Gallery overlay opening | Inner gallery, opacity | 0 → 1 | 300ms / 350ms | power4.out | Scroll locked | GSAP; free alternative is CSS transition delay | Visible immediately | JS |
| 12 | Gallery close | Overlay, opacity and display | 1 → 0, then none | 600ms / 0ms | expo.out | Scroll restored after | GSAP; free alternative is CSS | Instant close | JS |
| 13 | Carousel swipe or arrow | Gallery slides, transform | current slide → adjacent slide | 300ms / 0ms | default slide easing | Horizontal, touch enabled | Swiper; free alternative is CSS scroll-snap | Instant slide change | JS |
| 14 | Carousel loading | Preloader spinner, rotate | 0deg → 360deg | 1000ms, infinite | linear | Inside overlay | CSS keyframes; no library needed | Spinner hidden, static label shown | CSS |
| 15 | Heading enters viewport | Heading characters, transform and opacity | offset and 0 → rest and 1 | 800ms per character / 30ms stagger | library default reveal curve | IntersectionObserver, bottom root margin minus 25 percent, once | GSAP; free alternative is WAAPI with stagger | Text visible immediately | JS |
| 16 | Section enters viewport | Lead, link, images, opacity | 0 → 1 | 1000ms / starts 400ms into a timeline delayed 200ms | expo.out | IntersectionObserver, once | GSAP; free alternative is CSS transitions | Visible immediately | JS |
| 17 | Thumbnail enters viewport | Thumbnail block, height and opacity | 0 and 0 → auto and 1 | 500ms / 0ms | power2.out | IntersectionObserver, bottom root margin minus 30 percent, once | GSAP; free alternative is CSS grid-template-rows transition | Full height immediately | JS |
| 18 | Philosophy photograph enters | Photograph, transform | offset → rest | 2000ms / 0ms | ease-out | Scroll-linked settle, once per image | CSS transition; no library needed | Rest position immediately | CDP |
| 19 | Philosophy photograph visible | Photograph, scale | 1.1 → 1 | 4000ms / 0ms | ease-out | Slow drift while in view | CSS transition; no library needed | No scale | CDP |
| 20 | Scrolling | Philosophy photographs, parallax transform | velocity-derived offset → rest | 780–1960ms, computed per frame | ease-out | Continuous while scrolling | CSS transition with JS-set duration; free alternative is rAF transform | No parallax | CDP |
| 21 | Header position change | Header, opacity | 1 → 0, anchor swap, 0 → 1 | 450ms each fade | power2.inOut | Triggered by scroll state | GSAP; free alternative is CSS transitions | Instant reposition | JS |
| 22 | Back-to-top click | Window scroll position | current offset → 0 | logarithm of offset divided by four minus 0.85, in seconds | expo.inOut | Programmatic scroll | GSAP ScrollToPlugin; free alternative is native smooth scroll | Instant jump to top | JS |
| 23 | Reach content bottom | Back-to-top control, opacity and display | 0 → 1 | 300ms / 0ms | power2.inOut | Sentinel intersection | GSAP; free alternative is CSS | Appears instantly | JS |
| 24 | Mobile menu toggle | Mobile overlay, opacity and display | 0 → 1 or 1 → 0 | 300ms / 0ms | default easing | Scroll locked while open | GSAP; free alternative is CSS | Instant toggle | JS |
| 25 | Menu button state | Button lines, transform | parallel → crossed | 750ms / 0ms | ease-in-out | Fixed header | CSS transition; no library needed | Instant state | CDP |
| 26 | Page transition | Curtain logo, opacity | 1 → 0.8, alternating | 750ms, infinite alternate | ease-in-out | Fixed overlay z-index 999 | CSS keyframes; no library needed | Static logo | CSS |
| 27 | Philosophy link hover | Dot, scale keyframe | 1 → 0.66 → 1 | 500ms / 0ms, forwards | ease-in-out | Hover only, fine pointers | CSS keyframes; no library needed | No pulse | CSS |
| 28 | Philosophy link hover | Underline segments, scaleX | 1 → 0 then 0 → 1 | measured sweep, second segment delayed 200ms | ease-out family | Hover only | CSS transitions; no library needed | Underline state changes instantly | CSS |
| 29 | Footer and nav link hover | Link colour | paper → grey step | 300ms / 0ms | ease-out | Hover only | CSS transition; no library needed | Instant colour | CSS |
| 30 | Category text hover | Name characters, transform | rest → slight lift | 400ms / 0ms | cubic-bezier(0.26, 0.67, 0.55, 0.98) | Inside pinned stage | CSS transition; no library needed | No lift | CDP |
| 31 | Whole page | Smooth scrolling | native → lerped | lerp factor 0.1, wheel multiplier 0.8, normalised wheel | cubic ease-out 1 minus (1 minus t) cubed | All scroll, synchronised with pin | Lenis; free alternative is native scrolling with CSS scroll-behavior | Native scrolling only | JS |
| 32 | Image and panel hovers | Transform and clip-path miscellany | various | 250ms, 350ms, 700ms, 750ms, 1200ms, 3000ms steps as measured | cubic-bezier(0.33, 1, 0.68, 1), cubic-bezier(0.45, 0, 0.55, 1), ease-in-out | Hover and reveal states | CSS transitions; no library needed | Instant states | CSS |

Notes on sources: rows 1, 2, 4, 18, 19, 20, 25, and 30 were rendered in the captured session, including 150ms category crossfades, 2000ms and 4000ms image transitions, and 750ms menu-line transforms. Rows labelled JS are exact values from the script bundle for states that the capture could not trigger because the splash overlay intercepted pointer events for an extended period; they are implemented as written and must not be treated as optional. Row 32 collects the remaining stylesheet transition steps so that no measured timing is silently dropped.

## Responsive

Two breakpoints govern the layout. At 1023px and below, intermediate adjustments apply: display sizes step down, the philosophy text column moves to margin-left 42.3 percent, and grid gutters tighten. Between 600px and 834px a tablet band adjusts the category name size to 10rem and reflows the philosophy images. Below 835px the layout is the phone layout: root font size becomes the smaller of 16px and 10 divided by 375 times 100vw, the header collapses to wordmark plus menu button, the pinned category sequence becomes a stacked list with 6.2rem serif names and thumbnail placeholders, the philosophy column takes the full width with 1.6rem side padding, the gallery overlay stacks gallery above spec, and the footer contact block stacks above the menu rows. Hover-only effects are wrapped in a hover-capable media query so touch devices never receive stuck hover states. The video band keeps its centred text at every width, with the gap growing from 1.8rem to 2.5rem on narrow screens. Nothing may scroll horizontally at 390px width; the measured phone layout is about 6667px tall at that width, against about 12123px at 1920px desktop width including the pinned track.

## What does not exist

There is no pricing, no rate card, no booking form, no search, no map embed, no testimonial carousel, no client logo wall, no newsletter form, no cookie banner in this build, no chat widget, and no dark-mode toggle. The header never gains a background. The category sequence has no arrows, dots, or progress bar; scrolling is the only control, plus clicking a name to open its gallery. The video has no controls and no sound. The footer contains no address block and no telephone number. Do not add any of these.

## Build

Build as a single HTML file with embedded CSS and JavaScript, or as a small static project with one stylesheet and one script; either is acceptable if every value above is honoured. Use GSAP with ScrollTrigger and ScrollToPlugin for the pin, scrub, snap, and programmatic scroll, Lenis for smooth scrolling with lerp 0.1, wheel multiplier 0.8, and normalised wheel input, and Swiper for the gallery carousel at 300ms slide speed. Free alternatives are acceptable only where the motion table names them and only if the rendered timing and easing remain identical. Split display text into character spans in JavaScript at runtime so the markup stays readable without scripting. Keep the splash, curtain, gallery overlay, and mobile overlay as separate fixed layers with the z-index order given: splash 10, header 99, curtain 999, overlays between header and curtain. Placeholder boxes must carry visible labels describing the intended photograph, with the coordinate captions overlaid exactly as specified.

## Verify

Check the following before delivery. Root font size equals 15px at 1920px width and 10px at 375px width. Category names render at 12rem serif on desktop and 6.2rem on phone. Scrolling pins the stage for four viewport heights, crossfades categories at 150ms, rolls names over 1200ms, and snaps with circ.out. Clicking a category opens the gallery with a 600ms clip reveal and locks scroll; closing restores it. The splash plays once, dismisses on click, and the names unclip over 950ms with 100ms stagger. Philosophy photographs settle over 2000ms with a 4000ms scale drift. Back-to-top duration follows the logarithmic formula. At 390px width there is no horizontal scroll and the menu overlay opens and closes over 300ms. With reduced motion enabled, no pin, parallax, splash clip, or smooth scrolling occurs and all content is visible. With JavaScript disabled, all seven categories and the philosophy text remain readable.
