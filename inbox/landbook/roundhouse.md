---
title: Stonehaven Estates
sourceUrl: https://www.rndhouse.com
siteType: Real Estate & Architecture
author: agot
tags: real-estate, housing, portfolio, video-hero, editorial
---
# Stonehaven Estates — Housing Developer Homepage Replica

## Role
You are a senior front-end engineer and motion designer rebuilding a single-page marketing homepage for a fictional private housing developer and investment firm. You work from measured values only: every colour, size, duration, delay and easing curve in this specification is a number to implement literally, not a mood to approximate. Where a value is marked "not recorded", build the static end state and do not invent a timing for it.

## Goal
Produce one self-contained homepage for "Stonehaven Estates", a fictional firm that develops, invests in and manages residential communities. The page must feel like a quiet editorial broadsheet laid over cinematic full-bleed imagery: a dark full-viewport video hero with an oversized rotating headline, a light philosophy section, a selected-properties index, a values section, a dark crossfading slideshow, a news index, and a dark footer with a newsletter form. Navigation is a two-step expanding bar fixed to the top of the viewport. Smooth scrolling, split-line text reveals and scroll-triggered fades carry the whole experience; there are no carousels with arrows in the hero, no pricing tables, no search widget and no chat bubble.

## Rules
- All brand names, property names, places, people, contact details and copy are fictional and written fresh for this build. Never reproduce real-world names, addresses, phone numbers or client lists.
- Write every monetary amount in words, for example "forty million US dollars". Never use a currency symbol and never use a three-letter currency code anywhere in the page, the code comments or the visible copy.
- Contact links use the reserved example domain in the middle of a sentence, for example write to hello@stonehaven.example for leasing details, and never end a sentence directly after that domain.
- Every photograph and video is a labelled placeholder box: a solid colour field with a centred caption such as "Placeholder image — courtyard at dusk, 1920 by 1080". Never use a photograph of a person, never hotlink stock imagery, and never generate a face.
- The two background videos are placeholder panels with a subtle animated gradient and a play/pause toggle; do not embed an external video file or a streaming player.
- Keep the page to one HTML file with inline CSS and JavaScript, or a small framework project with the same structure. No build-time dependency on a hosted site builder.
- Honour prefers-reduced-motion everywhere: the fallback for each animation is stated in the motion table and must be implemented, not merely mentioned.
- Text must remain readable with JavaScript disabled: every reveal starts from a visible default and is only hidden by script once the animation system has initialised.

# Replica Specification

## §1 Palette and type
Measured swatches, used as CSS custom properties:
- Ink black `#0c1620` — primary text on light sections, selection background on light themes.
- Porcelain `#f6f5f0` — primary light background and primary text on dark sections.
- Stone tint `#f0eeea` — secondary light surface, hover fill for primary buttons on dark.
- Soft linen `#dbd4ca` — accent text on dark sections, hairline tone on light sections.
- Alice blue `#ecf2fc` — cool light section background variant.
- Pale sky `#c4dbf6` — pale blue highlight, used sparingly for large soft shapes.
- Prussian blue `#0b253b` — deep navy dark-section background and button hover.
- Yale blue `#164c7b` — primary button background on light sections, link accent.
- Borders are ink black at 10 percent and 20 percent opacity on light themes, porcelain at 20 percent on dark themes. Faded text is ink black at 40 percent on light, porcelain at 40 percent on dark.
- Pure white `#ffffff` and pure black `#000000` appear only inside media placeholder frames and the video loading layer.

Type system:
- Primary family: a neo-grotesque sans in the Neue Haas / Helvetica Now class, Arial fallback, weights 400, 500 and 700.
- Secondary family: a soft serif in the Ghost / Georgia class, weight 400, reserved for large display words and pull quotes.
- Fluid scale driven by viewport width between a 320px minimum reference and a 1440px maximum reference, implemented with clamp(): display 64px to 112px, H1 40px to 50px, H2 34px to 38px, H3 28px to 32px, H4 22px to 24px, H5 16px to 20px, H6 16px to 18px, large body 18px to 22px, main body 17px, small body 15px.
- Line heights: display and headings 1.0 to 1.1, large body 1.3, main body 1.4 to 1.5. Letter spacing: display minus 0.03em, headings minus 0.01em, body 0.
- Eyebrow labels are 12px to 13px uppercase sans with 0.08em tracking. Index numerals and counters use tabular figures.

Motion tokens measured in the stylesheet:
- Default duration 500ms, half duration 250ms, long duration 750ms.
- Default easing cubic-bezier(0.625, 0.05, 0, 1) for nearly every CSS transition.
- Secondary easing 200ms ease for nav bar background colour only.
- Script-side defaults: 600ms duration, 50ms stagger, default ease cubic-bezier(0.625, 0.05, 0, 1), premium ease cubic-bezier(0.22, 1, 0.36, 1), smooth ease defined by the path M0,0 C0.38,0.005 0.215,1 1,1.

Layout tokens:
- Full-width container with side padding of 24px on desktop, 16px under 768px. Content column maximum 1440px.
- Section vertical padding 96px to 160px desktop, 64px mobile. Hairline dividers 1px in the border colour.
- Corner radius is restrained: 0px on media, 999px on pills and the nav bar, 4px on form fields.

## §2 Two-step navigation bar
A fixed bar sits 16px from the top, left and right edges, pill-shaped with a 999px radius, height 56px closed. Left: the wordmark "Stonehaven" in 17px medium sans. Centre or right: a single "Menu" toggle with two horizontal bars, plus a "Contact" pill button in Yale blue `#164c7b` with porcelain text on light themes and porcelain fill with ink text on dark themes. The bar background is translucent porcelain with a backdrop blur over light sections and translucent prussian blue over dark sections; background colour transitions over 200ms ease.

Opening is a two-step choreography, all CSS transitions with the default easing:
1. The inner bar grows: max-width from its closed width to full container width over 750ms with a 200ms delay on open; on close it returns over 500ms with 0ms delay.
2. A thin top line fades and shifts: all properties 500ms, delay 100ms then 200ms in the active state.
3. The bottom panel expands with grid-template-rows from 0fr to 1fr over 750ms with a 250ms delay on open, 500ms with 0ms delay on close, combined with a transform over 500ms.
4. Bottom columns reveal: all properties 750ms with a 500ms delay on open; 500ms with 0ms delay on close. The visual column carries an extra 75ms visibility delay.
5. A full-page dark overlay behind the bar fades opacity and visibility over 500ms.
6. Menu links fade opacity over 500ms; on hover each link dims its siblings to 40 percent opacity while the hovered link stays at 100 percent.
7. The toggle bars rotate into an X: transform 500ms default easing. The visual image inside the panel scales and fades: transform and opacity 500ms.

Panel content: three columns. Column one, menu links in H3 size: Home, What We Do, About Us, Our Work, News, Connect, Careers. Column two, contact block: a fictional street address in two lines, a fictional phone number written as words-and-digits placeholder text such as "telephone zero-zero-zero", and the sentence "Write to hello@stonehaven.example for general enquiries." Column three, a labelled placeholder image, 4 by 5 ratio, caption "Placeholder image — residential courtyard". Pressing Escape closes the panel, focus returns to the toggle, and body scroll locks while open. Reduced motion: panel opens instantly with opacity only, 0ms grid animation.

## §3 Hero — rotating headline over video
Full viewport height, minimum 100svh, dark theme, position relative, overflow hidden. Background layer: a 1920 by 1080 placeholder video panel covering the section, muted, looping, playsinline, with a poster placeholder image above it and a loading layer above that. When playback starts, poster and loading layers fade to opacity 0 and visibility hidden over 300ms linear; this pair of transitions was captured rendered at exactly 300ms linear, delay 0. A small play/pause toggle sits bottom-right, 40px circle, porcelain at 20 percent border, icon swaps with no transition. A prussian blue overlay at 35 percent opacity guarantees headline contrast.

Headline, bottom-left aligned inside the container, display size 64px to 112px serif/sans mix, porcelain: the fixed fragment "For_" followed by a rotating highlighted word cycling through four fictional values: "residents", "neighbours", "craft", "tomorrow". Each word is absolutely positioned in an inline-block mask with overflow-y clip; the incoming word rises from yPercent 100 to 0 while the outgoing word exits to yPercent minus 160 with a slight rotation and autoAlpha 0. Word cycle interval is not recorded; implement 2600ms per word with a 900ms premium-ease rise, and label that interval in code as an implementation choice. Entrance choreography on load, script-driven: background scale from 1.1 to 1 over 1800ms premium ease starting at 100ms; headline lines rise from yPercent 14 to 0 over 1500ms premium ease starting at 400ms; supporting elements fade and rise from yPercent 5 over 1200ms power1.inOut starting at 700ms. A scroll cue, a 1px vertical line 48px tall with the label "Scroll", sits bottom-left under the headline. The whole hero content parallaxes on scroll: content translateY from 0 to 40 percent of its travel range between "top top" and section exit, scrubbed, ease none.

## §4 Philosophy section
Light porcelain background. Eyebrow "Our Philosophy" in 12px uppercase, then H1 40px to 50px: "We Put People Back Into Housing" as fictional copy in that spirit, followed by a two-column row: left, a paragraph of large body text 18px to 22px, maximum 560px measure, explaining a commitment to resident experience, community connection and thoughtful design in two or three sentences of invented copy; right, a labelled placeholder image 3 by 2 ratio. Three stat blocks under the paragraph: a count-up numeral in H2 size with a caption under each, for example "4,200 homes cared for", "17 communities", "6 regions". Count-up runs once when the block enters at 80 percent of viewport height; duration and easing for the counter are not recorded, implement 1400ms with cubic-bezier(0.22, 1, 0.36, 1) and mark it as an implementation choice. Paragraph lines reveal with a split-line mask: lines rise from yPercent 100 to 0, 900ms, stagger 90ms per line, triggered at clamp(top 90%). Words variant: 900ms duration, 90ms stagger. Characters variant: 700ms duration, 18ms stagger. Reduced motion: text appears at final position, counters show final values immediately.

## §5 Selected properties index
Light background, hairline top border. Header row: H2 "Select Properties" left, a parenthesised count "( 05 )" right in tabular numerals. Five property rows, each a full-width link separated by 1px hairlines, padding 28px vertical: index numeral 01 to 05 in 13px, property name in H3 28px to 32px, fictional town and region in 15px faded text right-aligned, and a small arrow glyph. Fictional entries: "The Alder" in Millbrook Vale, "Harbourline Court" in Port Sable, "Winterfield" in Falcon Falls, "The Bend" in Alder Creek, "Joinery House" in North Hollow. Hover behaviour on pointer-fine devices: a floating placeholder thumbnail, 320px by 240px, follows the cursor within the list, scaling from 0.92 to 1 and fading opacity 0 to 1 over 500ms default easing, swapping its caption per row; the row name translates X by 12px over 500ms. Underline links elsewhere on the page use a double-line effect: two 1px pseudo-element bars scaleX 0 to 1, transform-origin flipping left/right, 500ms default easing. On touch devices the thumbnail never appears and each row shows a static 16 by 9 placeholder image above the name. Rows fade in on scroll: opacity 0 to 1 and y 24px to 0, 800ms smooth ease, stagger 50ms, trigger clamp(top 80%).

## §6 Values section
Alice blue `#ecf2fc` background variant. Eyebrow "Our Values", then four value blocks in a two-by-two grid on desktop, one column on mobile, each with a numeral, an H3 title and a 17px paragraph of invented copy: "Elevating the Built Environment", "Pioneering Spirit", "Belonging", "Future Focused" — titles in that register, body copy written fresh, two sentences each, maximum 340px measure. Blocks reveal on scroll with opacity 0 to 1, y 32px to 0, 1000ms expo.out, stagger 110ms. A wide placeholder image band, 21 by 9 ratio, sits under the grid with parallax: image scale 1.15, translateY from minus 6 percent to plus 6 percent scrubbed across the section, ease none. Hover on a value block lifts its numeral colour from faded ink to Yale blue over 250ms default easing.

## §7 Dark slideshow
Dark prussian blue section, full-bleed, aspect ratio 16 by 9 on desktop with a minimum height of 560px. Seven slides stacked absolutely, each a labelled placeholder image covering the frame with a caption chip bottom-left naming a fictional community and a one-line note. Only the active slide is opacity 1; crossfade is opacity 750ms cubic-bezier(0.625, 0.05, 0, 1), captured rendered at exactly 750ms with that easing, delay 0, on both entering and leaving slides. Controls bottom-right: previous and next circular buttons 48px, porcelain border at 20 percent, colour and background-color transition 250ms default easing, hover fills porcelain and flips the arrow to ink. A progress indicator shows "01 / 07" in tabular numerals and a 120px track whose fill width animates over 1200ms premium ease per slide change. Autoplay interval is not recorded; implement 6000ms, pause on hover, focus or reduced motion, and label the interval as an implementation choice. Keyboard: left and right arrows move slides when the section has focus; aria-live polite announces the slide caption. Reduced motion: slides change instantly with no crossfade and autoplay is disabled.

## §8 News and perspectives
Porcelain background. Header: H2 "News & Perspectives" left, category filter pills right: All, Industry Insights, Thought Leadership, Recognition. Three article cards in a row, each with a 4 by 3 placeholder image, category eyebrow, H3 title in invented copy, and a fictional date. Filtering animates cards: entering cards opacity 0 to 1 and translateY 16px to 0 over 600ms cubic-bezier(0.625, 0.05, 0, 1); leaving cards opacity 1 to 0 and translateY 0 to 16px over 450ms with the same easing, then display none. Card image hover: scale 1 to 1.05 over 750ms default easing inside an overflow-hidden frame; the card title underline sweeps as in section 5. Dates use a neutral format such as "14 March 2027". No article body pages are built; cards link to a placeholder anchor.

## §8A Motion Table
Library: GSAP 3.15 with ScrollTrigger, SplitText and CustomEase, Lenis 1.3 smooth scroll, and a page-transition router were verified in the served scripts. Free alternatives: GSAP core and ScrollTrigger are free; replace SplitText with a hand-rolled line splitter, CustomEase with CSS cubic-bezier equivalents, Lenis with native scroll plus CSS scroll-behavior, and the router with plain page loads. Smooth scroll configuration measured in script: Lenis lerp 0.165, wheelMultiplier 1.25, driven by the GSAP ticker, lag smoothing disabled. Reduced-motion fallback for the whole table: disable Lenis, set every reveal to its end state, stop autoplay and rotation, and keep only opacity changes at 0ms.

| Element / trigger | Property from to | Duration ms | Delay / stagger ms | Easing | Source |
|---|---|---|---|---|---|
| Video poster and loading layer, on playback start | opacity 1 to 0, visibility visible to hidden | 300 | 0 | linear | CDP rendered |
| Slideshow slide, on change or autoplay | opacity 0 to 1 entering, 1 to 0 leaving | 750 | 0 | cubic-bezier(0.625, 0.05, 0, 1) | CDP rendered |
| Nav panel columns, on open | visibility hidden to visible, opacity 0 to 1 | 500 | 75 on visual column, 0 elsewhere | cubic-bezier(0.625, 0.05, 0, 1) | CDP rendered |
| Nav inner bar, on open | max-width closed to full | 750 | 200 | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Nav inner bar, on close | max-width full to closed | 500 | 0 | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Nav bottom panel, on open | grid-template-rows 0fr to 1fr | 750 | 250 | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Nav bottom panel, on close | grid-template-rows 1fr to 0fr | 500 | 0 | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Nav columns, on open | opacity 0 to 1, translateY 16px to 0 | 750 | 500 | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Nav page overlay, on toggle | opacity 0 to 1, visibility | 500 | 0 | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Nav toggle bars, on toggle | rotate 0deg to 45deg and minus 45deg | 500 | 0 | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Nav bar background, on theme change | background-color translucent porcelain to translucent navy | 200 | 0 | ease | CSS measured |
| Underline link bars, on hover | scaleX 0 to 1, origin flip | 500 | 0 | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Hover target inside trigger, on hover | translateY 8px to 0 | 750 | 0 | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Slideshow buttons, on hover | color and background-color swap | 250 | 0 | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| News card entering, on filter | opacity 0 to 1, translateY 16px to 0 | 600 | 0 | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| News card leaving, on filter | opacity 1 to 0, translateY 0 to 16px | 450 | 0 | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Hero background, on load | scale 1.1 to 1 | 1800 | 100 | cubic-bezier(0.22, 1, 0.36, 1) premium | JS literal |
| Hero headline lines, on load | yPercent 14 to 0 | 1500 | 400 | cubic-bezier(0.22, 1, 0.36, 1) premium | JS literal |
| Hero supporting elements, on load | yPercent 5 to 0, opacity 0 to 1 | 1200 | 700 | power1.inOut | JS literal |
| Page enter overlay, on route change | yPercent 100 to 0 | 1800 | 100 | cubic-bezier(0.22, 1, 0.36, 1) premium | JS literal |
| Page leave content, on route change | autoAlpha 1 to 0 | 500 | 0 | power1.in | JS literal |
| Rotating word exit, on cycle | yPercent 0 to minus 160, rotation, autoAlpha 1 to 0 | not recorded | not recorded | power2.in | JS literal |
| Split lines reveal, on scroll at clamp(top 90%) | yPercent 100 to 0 per line | 900 | stagger 90 per line | cubic-bezier(0.625, 0.05, 0, 1) | JS literal |
| Split words reveal, on scroll | yPercent 100 to 0 per word | 900 | stagger 90 per word | cubic-bezier(0.625, 0.05, 0, 1) | JS literal |
| Split characters reveal, on scroll | yPercent 100 to 0 per character | 700 | stagger 18 per character | cubic-bezier(0.625, 0.05, 0, 1) | JS literal |
| Fade reveal, on scroll at clamp(top 80%) | opacity 0 to 1 | 800 default, per-element override allowed | per-element delay, 150 recorded once | smooth path M0,0 C0.38,0.005 0.215,1 1,1 | JS literal |
| Queued reveal group, on scroll | opacity 0 to 1, y 24px to 0 | 1000 | stagger 110 | expo.out | JS literal |
| Progress fill, on slide change | width 0 to measured track width | 1200 | 0 | cubic-bezier(0.22, 1, 0.36, 1) premium | JS literal |
| Hero content parallax, on scroll scrub | translateY 0 to 40 percent of range | scrubbed, no fixed duration | 0 | none | JS literal |
| Smooth scroll, on wheel | scroll position lerp | continuous | 0 | lerp 0.165, wheelMultiplier 1.25 | JS literal |
| Stat counter, on scroll into view | numeral 0 to final value | not recorded | 0 | not recorded | not recorded |
| Slideshow autoplay interval | slide advance | not recorded | not recorded | n/a | not recorded |
| Rotating word interval | word advance | not recorded | not recorded | n/a | not recorded |
| Loading spinner, while media loads | rotate 0deg to 360deg, infinite | 800 | 0 | linear | CSS measured |

Scroll behaviour summary: reveals trigger once at clamp(top 80%) or clamp(top 90%) and do not reverse; parallax is scrubbed and reverses with scroll; the nav bar stays fixed and swaps theme based on the section beneath it; smooth scrolling never hijacks keyboard or touch scrolling. Reduced motion: every row above collapses to its end state at 0ms, autoplay and word rotation stop on the first item, parallax and smooth scroll are removed, and the slideshow and filters change instantly.

## §9 Footer
Dark prussian blue, porcelain text. Top row: H2 "Stay in the know" with a sentence explaining a quarterly newsletter of invented copy, and an email form: one email input, 48px tall, 4px radius, porcelain at 20 percent border, and a porcelain pill submit button labelled "Subscribe". On submit, show an inline success line "Thank you for joining our newsletter" in soft linen; on invalid input show "Something went wrong while submitting the form" in pale sky; messages fade opacity 0 to 1 over 500ms default easing. Middle grid, four columns: Menu links, Location with a fictional address, Portals with three fictional portal links (Residents, Investors, Employees), Follow Us with three social links labelled by network name only. Bottom row: copyright line with the fictional brand and year 2027, plus a "Site by Studio Northlight" credit in faded porcelain. Footer links use the underline sweep from section 5. The sentence "Questions about a community? Write to hello@stonehaven.example and we will reply within two working days." appears above the bottom row.

## Responsive
Breakpoints measured in the stylesheet: 991px, 767px and 479px max-width, plus hover-capable and hover-none variants and a min-width 768px rule. Under 991px: values grid stays two columns, news cards stack to one column with 4 by 3 media, nav panel columns stack vertically. Under 767px: container padding 16px, section padding 64px, philosophy two-column row stacks, property rows hide the floating thumbnail and show static media, slideshow minimum height 420px, footer grid two columns. Under 479px: display headline uses the 64px floor of the clamp, stat blocks stack, footer grid one column, nav bar height 52px. A rendered mobile check at a narrow viewport recorded the H1 at 32px with some horizontal overflow present on the reference; in this build overflow-x must be hidden on the body and the rotating headline mask must clip, so no horizontal scrollbar appears at 390px width. Touch targets minimum 44px. Hover-only effects are disabled under hover-none.

## What does not exist
No pricing, no availability search, no map embed, no chat widget, no cookie banner design, no account login form, no property detail pages, no article body pages, no video lightbox, no testimonial carousel, no logo wall, no dark-mode toggle, and no language switcher. The map and streaming libraries that a production site might load are not part of this replica; placeholder panels stand in for all media. Anything not described above should not be added.

## Build
Build order: tokens and type scale first; static sections in order nav, hero, philosophy, properties, values, slideshow, news, footer; then the nav two-step choreography in pure CSS transitions driven by a data attribute on the header; then script reveals with GSAP and ScrollTrigger or an IntersectionObserver equivalent using the same triggers, durations and staggers; then Lenis or native smooth scroll; then slideshow, filter and form logic; finally the reduced-motion pass. Keep class names semantic and component-scoped. All copy is fictional and written inline. Placeholder media are divs with role img and an aria-label matching the visible caption.

## Verify
Check each item before calling the build done: header tokens match section 1 hex values exactly; nav opens with the 750ms bar growth, 250ms panel delay and 500ms column delay, and closes faster than it opens; hero poster fades in 300ms linear once the placeholder video starts; rotating words cycle four values without layout shift; slideshow crossfades at 750ms with the measured easing and the progress fill takes 1200ms; news filter entering cards take 600ms and leaving cards 450ms; split-line reveals stagger 90ms per line at clamp(top 90%); smooth scroll lerp feels like 0.165 with wheelMultiplier 1.25; at 390px width there is no horizontal scrollbar and the H1 is near 32px; with prefers-reduced-motion emulated, nothing autoplays, nothing parallaxes and all content is visible immediately; with JavaScript disabled, all text and placeholder captions are readable; keyboard focus is visible on every link, button and input; no currency symbol, no currency code, no real brand, place or person name appears anywhere in the output.
