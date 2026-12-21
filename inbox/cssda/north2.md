---
title: Fernwick Studio
sourceUrl: https://north2.net
siteType: Agency & Studio
author: agot
tags: digital studio, oversized type, green accent, showreel, process rows
---

# Fernwick Studio

## Role

You are a senior front-end engineer building a faithful single-page site for Fernwick Studio, a fictional collective of design and web development specialists. Recreate the layout, oversized typography, green pill highlight, showreel behaviour, project presentation, process rows, and motion system described below as closely as possible, using only fictional brand names, fictional project names, fictional people, and placeholder media. Do not copy any real studio name, real client name, real project title, real e-mail address, or real photograph.

## Goal

Produce one polished, responsive homepage that presents, in order: a giant headline whose middle line rotates through playful descriptors inside an expanding green pill; an interactive showreel panel; a short about statement; a selected-work presentation; a four-step process presented as huge rounded rows on a dark band; a decade statement; and a large get-in-touch closing block with footer. The page should feel bold, minimal, and typographic, mostly white and near-black with one vivid green accent, huge medium-weight headlines, pill shapes everywhere, a custom cursor dot, and smooth scroll-triggered word reveals.

## Rules

- Use the fictional name Fernwick Studio everywhere. Never use any other studio name, and avoid compass-point brand wording entirely.
- Write any amount in words, with no currency symbol and no currency code anywhere. This page needs no prices at all.
- Use labelled placeholder panels instead of photographs of people and instead of real project screenshots. Project imagery may be abstract generated illustration or labelled blocks with the exact aspect ratios given.
- Every timing value in the motion table marked CSS-measured, JS-literal, or CDP-rendered must be implemented with that exact duration, delay, stagger, and easing. Rows marked not recorded must not be given invented timings in copy or comments; use a tasteful default and treat it as a builder choice.
- Respect prefers-reduced-motion: stop the rotating headline on its first phrase, show all revealed words and images in final state, disable the custom cursor scaling and the movable showreel label, and remove scroll-triggered translation.
- Keep the custom cursor as decoration only. Native cursor behaviour, keyboard focus, and touch targets must remain fully usable, with visible focus rings in green.
- The contact address hello@fernwick.example may appear mid-sentence in the closing copy, never as the final token of a sentence.
- The showreel is an embedded video panel with a poster placeholder. Use a fictional or blank embed source; do not link to any real video.

# Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheet and utility classes:

- Primary green: #52d766, the pill highlight behind the rotating headline phrase, process row borders and fill, underline accents, logo disc, and cursor ring.
- Near-black: #1f1f21, used for dark section backgrounds and dark text variants. Pure black #000000 is also used for text and borders.
- White: #ffffff, the dominant background and text colour on dark bands.
- Muted grey: #9ca3af for secondary text, and #a1a1a1 for hairlines and inactive details.
- Translucent whites for dark-band details: white at forty percent opacity for process row borders and resting text, rising to full white on hover.
- Theme colour variables drive the cursor ring and selected states, defaulting to the green above; a theme text variable pairs with it for contrast.

Typography:

- One rounded geometric sans family throughout, in the spirit of a circular grotesque. Use a free alternative such as "Nunito Sans", "Outfit", or "Manrope" if the original commercial face is unavailable, keeping medium weight for headlines and light to regular weight for body copy.
- The big headline style is measured exactly: font-size clamp(4rem, 7.8vw, 11.25rem), font-weight 500, line-height between 0.9 and 1.25 depending on context, with the hero using the tightest leading. Rendered capture at a 390px phone viewport reported a 64px hero headline, matching the 4rem floor of the clamp, with no horizontal overflow.
- Project titles use clamp(3.375rem, 11vw, 11.25rem). Large paragraph text uses clamp(1rem, 2.1vw, 3rem). A secondary display size uses clamp(3rem, 5.2vw, 7.5rem) with line-height 1.25.
- Process step numbers use the big headline style. Process step names are about 18px to 24px on desktop, growing at very wide breakpoints. Process descriptions are light weight, about 16px to 20px.
- Eyebrow pills and tags are extra-small to small uppercase medium text, fully rounded, with horizontal padding of 24px and vertical padding of 12px for section labels, and tighter padding for project tags. Navigation links are medium weight with a thick rounded underline accent described in §2.
- Corner radii are dominated by fully rounded pills: headline highlight, process rows, tags, eyebrow labels, logo disc, and cursor are all pill or circle shaped. Project image panels use about 16px radii on their leading corners.

Layout system:

- Content sits in a centred container with large left padding on desktop, measured in utility steps equivalent to 96px at large screens, 192px at extra-large, and 320px at full-HD width, so headlines align to a strong left rail offset by the logo disc width.
- Sections alternate white and dark near-black bands. The process and closing areas sit on dark backgrounds with white text; hero, about, and work areas sit on white.
- Vertical spacing is very generous: section gaps measured in utility steps up to about 256px at the widest breakpoint, and process rows separated by 32px gaps.
- A fixed header overlays the top. A loading overlay covers the viewport on first load and slides away. A cookie bar sits at the bottom right.

## §2 Header, logo disc, navigation, loading overlay, cookie bar

- Fixed header, full width, top-left anchored, high stacking order. Inside, a container with 18px vertical padding on small screens and 36px on large screens lays out logo and navigation with space between. That container transitions transform and opacity over 1000ms with cubic-bezier(0.4, 0, 0.2, 1), confirmed in rendered capture, as it settles from a raised transparent state to translate-y 0 and opacity 1.
- The logo is a circular disc positioned at the top left, offset 48px from the left on small screens and to a wider desktop rail offset on large screens, sized by logo tokens for mobile and desktop, fully rounded, with a large shadow on desktop. It transitions background-color over 500ms with cubic-bezier(0.4, 0, 0.2, 1), confirmed in rendered capture. The disc carries a simple fictional Fernwick monogram or fern glyph in white.
- Navigation links: Projects, Process, Team, and Contact, plus a "Let's talk" action. Each link has a thick rounded underline bar, 10px tall, full link width, white on dark or green on light, positioned behind the text, translated minus one hundred five percent horizontally at rest and sliding to zero on hover, with a transform transition of 500ms measured from utility classes. The exact easing utility was not extracted; use the framework default and do not claim a measured easing.
- Navigation show and hide is choreographed in script. Hiding: links move to yPercent 100 with rotation 5 degrees, stagger minus 100ms, duration 150ms, then the nav fades to autoAlpha 0 with pointer events off, overlapping the link motion. Showing: a green box behind the menu expands from 64px width to the nav width while the nav fades in, then links rise from yPercent 100 with rotation 5 degrees, stagger 100ms, duration 300ms, starting half a second before the previous step ends, all with power2.out easing on the timeline. A simpler branch fades the header button in while the nav slides to yPercent minus 100. Implement the full choreography on desktop and the simple branch where space is tight.
- Loading overlay: a full-screen layer with a circular spinner. The spinner circle runs two keyframe animations together, rotate over 2000ms linear with 250ms delay and dash over 1500ms linear with 250ms delay, both confirmed in rendered capture. When loading completes, an inner block rises from y 100 and autoAlpha 0 to y 0 and autoAlpha 1 over 1000ms, the overlay content fades out over 1000ms, the spinner fades out at the same time, body scroll unlocks, and the overlay leaves. Timeline default easing is power2.inOut, measured from script literals. On later route changes the overlay slides to yPercent 0 with power1.in, then away to yPercent minus 100 with power1.out; those route timings were not given explicit durations and are not recorded.
- Cookie bar: fixed at the bottom right, entering with a transform transition of 250ms ease, confirmed in rendered capture. Its buttons transition background-color and colour over 200ms, its toggle labels transition background-color over 200ms, and the toggle knob transitions transform over 200ms. A cookie modal variant transitions opacity over 250ms. Keep the bar compact and dismissible.
- Custom cursor: a 16px circular dot, absolutely positioned, centred on the pointer with translate minus fifty percent on both axes, scale 1 at rest, transitioning transform over 200ms and background-color over 500ms, measured in CSS. Over interactive targets it scales to 2 with a transparent fill and a 1px border in the theme colour; over view targets it scales to 4.875 and shows a label such as "view", "play", or "pause". Hide it on touch devices and under reduced motion.

## §3 Hero: rotating green pill headline

- The hero is a white section with hidden overflow. Inside the left-railed container, a three-line big headline: first line "We make", second line a rotating phrase in white text on the green pill, third line "digital products." The first and third lines have left padding of 24px on small screens and 40px on large screens.
- Rotating phrases are fictional and playful, for example "playful", "meticulous", and "quietly obsessive about every pixel". Each phrase is absolutely positioned inside a relative wrapper whose height equals the headline line height, starting at opacity 0 and visibility hidden, offset 24px from the left on small screens and 40px on large screens, with no wrapping.
- Behind the phrases sits the green pill: primary green background, fully rounded, absolutely positioned at the top left of the wrapper, initial width and height equal to the headline line height, so it begins as a circle and stretches into a pill.
- Desktop animation, measured from script: two repeating timelines run forever. The phrase timeline fades each phrase to autoAlpha 1 then back to autoAlpha 0. The pill timeline eases with power2.out, expanding the pill width to the phrase width plus 125px, then shrinking it back to the line-height circle. Each phase duration in seconds equals the phrase character count divided by six, clamped between one and two seconds, so longer phrases stay longer. Phrases run one after another with no gap recorded.
- Mobile animation, measured from script: the same structure without repetition, each phrase fading in over 1000ms and the pill expanding to phrase width plus 60px over 1000ms with power2.out on the pill timeline. On small screens a single randomly chosen short word may be used instead of the full list; the exact mobile word list was not extracted, so choose one short fictional descriptor.
- The animation starts only after the loading overlay finishes. Under reduced motion, show the first phrase statically with the pill already expanded to fit it.

## §4 Showreel panel

- Below the hero, a full-width sixteen-by-nine video panel. An embedded player fills the panel with pointer events disabled, covered by a poster placeholder image on desktop. The poster transitions opacity over 500ms on large screens and fades to invisible once playback has started. The whole panel wrapper transitions transform over 500ms on large screens and scales to one hundred ten percent on hover before first play.
- A huge white "Showreel" headline in the big headline style floats over the panel on desktop, initially at opacity 0, positioned by script. It follows the pointer with smoothed quick-to motion: x and y each use a 1500ms duration quick-to tween clamped inside the panel bounds, starting from the panel centre, and returning to centre on pointer leave. This following behaviour runs only before the first play and only on non-touch sizes.
- Clicking the panel toggles play and pause through the player API. On first play the floating headline fades to autoAlpha 0; that fade duration was not given an explicit value and is not recorded. The custom cursor label switches between "play" and "pause" according to player state.
- On small and medium screens the panel is instead covered by a full-area link that opens the video in a lightbox, and the floating headline is hidden. Lightbox styles measured in CSS include fade-in and fade-out animations over 500ms ease, slide-in and slide-out animations over 300ms ease, zoom-in and zoom-out over 500ms ease, a slider transform transition over 400ms ease, description opacity over 300ms linear on mobile and 500ms ease when open or closed, and a loader animation over 800ms linear infinite.
- The poster placeholder must be a labelled abstract panel, for example "Showreel poster placeholder", never a real device photograph or real client frame.

## §5 About statement

- An eyebrow pill with the lowercase label "about us", black text, 1px black border, fully rounded, uppercase styling from utilities despite the lowercase copy, padding 24px horizontal and 12px vertical.
- A large statement paragraph in the large-paragraph clamp size: a fictionalised version of the philosophy copy, for example "We believe a great digital product grows from a deep understanding of the business it serves. That belief drives our craft. With years of experience, we obsess over every detail to build sophisticated, reliable digital solutions that stand the test of time."
- A "Find out more" link to the team page, styled with the same sliding underline accent as the navigation, 500ms transform transition.
- The statement words reveal on scroll using the shared word-reveal system in §8: words start at yPercent 130 with rotation 5 degrees inside overflow-hidden line masks, then rise to yPercent 0 and rotation 0 with stagger 100ms, duration 1000ms, circ.out easing, triggered when the block top reaches seventy-five percent of the viewport height, unless a per-block start or delay attribute overrides it.

## §6 Selected work

- Headline "Our work" in the big headline style, left-railed like the hero, revealed with the word-reveal system.
- Desktop presentation: a two-part layout with a project list on the left and a tall image panel on the right. The image panel is about three quarters of the width, minimum height one viewport, pushed to the right edge, with 16px radii on its top-left and bottom-left corners and square right corners. Each project image layer is absolutely stacked, crossfading with an opacity transition of 500ms measured from utility classes; the active layer is opacity 1 with pointer events on, inactive layers are opacity 0 with pointer events off.
- Each project entry shows a huge project title in the project-title clamp size, a short description, and tag pills: extra-small uppercase medium text, fully rounded, padding about 12px horizontal and 8px vertical on small screens growing at extra-large widths, with a large soft shadow and a white background with black text by default. Use four fictional projects with fictional names, for example a banking app, a museum site, a festival platform, and a logistics dashboard, each with two or three fictional tags.
- The exact project list, titles, and order from the source were not present in the static homepage text because the work data is loaded from a content system; therefore the fictional projects above are placeholders and no real title may be reconstructed.
- Hovering a project on wide screens reveals its title treatment and sets the custom cursor to the enlarged "view" state. Clicking animates toward the project page with a flip-style transition; the flip timing was not recorded. Keep navigation as a normal link in the rebuild.
- Image reveal on scroll, measured from script: when an image container top reaches eighty-five percent of the viewport height, a timeline animates a scale custom property to zero over 1000ms while the inner image scales from 2 to 1 over 1000ms with circ.out easing, starting at the same time. The custom property drives a covering pseudo-element with the panel corner radii.
- Mobile presentation: a swipeable slider with one point two slides visible and 24px spacing, rising to one point six slides visible from 640px width, measured from script options. Slider pagination transitions opacity over 300ms, dynamic bullets transition transform and offset over 200ms, and a lazy preloader spins over 1000ms linear infinite, all measured in CSS. Project cards use a three-by-five aspect ratio on small screens, three-by-four from medium, and sixteen-by-nine on wide screens, on a dark grey background with hidden overflow.

## §7 Process rows, statement, closing, footer

- Dark band, white text, generous vertical padding. Headline "Process and approach" in the big headline style, left-railed, width about half on small screens.
- Four process rows in a list with 32px gaps. Each row is a link, ninety percent width, centred, fully rounded pill, 1px border in white at forty percent opacity, resting text in white at forty percent opacity, padding 44px horizontal and 20px vertical on small screens growing to 112px horizontal and 48px vertical on large, 160px horizontal and 80px vertical at extra-large, and more at full-HD widths. Inside: a step number in the big headline style with right margin, a step name at 18px to 24px, and a light description occupying about one third of the row on large screens, hidden below that.
- Row content, fictionalised:
  - "1. Discover" — getting to know the business, goals, and audience through research and analysis.
  - "2. Design" — turning insight into visual concepts, wireframes, style guides, mockups, and interactive prototypes.
  - "3. Develop" — building the approved design into a responsive, fast, functional website.
  - "4. Improve" — collecting feedback after launch and making data-driven improvements over time.
- Row fill effect, measured in CSS: a pseudo-element fill is clipped with inset zero, fifty percent, zero, fifty percent at rest, so it is hidden as a vertical sliver in the centre. On large screens, hovering sets both clip values to zero percent, opening the fill to the full pill, with a clip-path transition of 400ms; the easing was not stated. Text colour transitions to full white on hover with a colour transition whose duration was not extracted from utilities.
- Row entrance, measured from script: rows start offset at xPercent 50. When a row top reaches the centre of the viewport, it slides to xPercent 0. On small and medium screens the same trigger also animates the clip values to zero percent and the colour to white in a following step. No explicit durations were given for these tweens, so their durations are not recorded; do not present a default as measured.
- Statement block: a large line, "For over a decade, we have been delivering joyful user experiences that will amaze you", with the word "decade" emphasised, plus a small "Since twenty fourteen" note using a fictional founding year written in words. Reveal with the word-reveal system.
- Closing block: headline "Get in touch" in the big headline style across two lines, copy "Tell us about your project and reach out to our team", a "Contact us" pill button, and the sentence "Write to hello@fernwick.example with a few lines about your timeline and we will reply with next steps." so the address sits mid-sentence. Social links are generic text or icon links labelled LinkedIn, Facebook, Instagram, Behance, and Dribbble, pointing nowhere real.
- Footer: fictional copyright line with the current year, "All rights reserved", and the social links repeated or continued from the closing block. Keep the footer quiet and typographic.

## §8 Shared reveal system

- Word reveal, measured from script: headline and statement text is split into words, then each word is split again into an inner span. Inner spans start at yPercent 130 with rotation 5 degrees. A scroll trigger fires when the block top reaches seventy-five percent of viewport height by default, or a per-block start value when present. The reveal tween moves inner spans to yPercent 0 and rotation 0 with stagger 100ms, duration 1000ms, circ.out easing, then clears inline properties. An enhanced variant accepts a per-block delay and reveal speed and also animates a clip custom property from one hundred percent; per-block values on this homepage were not extracted.
- Fade reveal, measured from script: containers marked for fading trigger at the same seventy-five percent default start, with an optional per-container delay. Items move from y 20 and autoAlpha 0 to y 0 and autoAlpha 1 with stagger 100ms. No explicit duration or easing was given for this effect, so both are not recorded.
- Image reveal is specified in §6: trigger at eighty-five percent, cover scale to zero over 1000ms, image scale from 2 over 1000ms circ.out.
- Project title reveal uses the same word mechanics: yPercent 130 and rotation 5 degrees to zero, stagger 100ms, duration 1000ms, circ.out.
- Scroll triggers are sorted and refreshed after setup, and scroll memory is cleared on page entry. Implement with a free scroll-trigger library or IntersectionObserver; if using an observer, match the seventy-five and eighty-five percent trigger positions as closely as possible.

## §8A Motion Table

| Trigger | Element / property | From to | Duration / delay / stagger | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| First load | Loading spinner circle, rotate keyframes | Rotation cycle | 2000ms, delay 250ms | linear | CDP-rendered |
| First load | Loading spinner circle, dash keyframes | Stroke dash cycle | 1500ms, delay 250ms | linear | CDP-rendered |
| Loading complete | Overlay inner block, autoAlpha and y | autoAlpha 0, y 100 to autoAlpha 1, y 0 | 1000ms | power2.inOut timeline default | JS-literal |
| Loading complete | Overlay content and spinner, autoAlpha | Visible to hidden, then display none | 1000ms, spinner at same time | power2.inOut timeline default | JS-literal |
| Header settle | Header container, transform and opacity | Raised and transparent to translate-y 0, opacity 1 | 1000ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP-rendered |
| Theme or scroll state | Logo disc, background-color | Previous colour to theme colour | 500ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP-rendered |
| Cookie bar enter | Cookie bar, transform | Off-canvas to bottom-right resting place | 250ms, delay 0ms | ease | CDP-rendered |
| Accordion or panel enter | Entering panel, height | Collapsed to natural height | 300ms, delay 0ms | ease-in-out | CDP-rendered |
| Hero loop, desktop | Rotating phrase, autoAlpha | 0 to 1, then 1 to 0 | Each phase phrase length divided by six seconds, clamped 1000ms to 2000ms, repeating forever | Timeline default, not stated for phrase track | JS-literal |
| Hero loop, desktop | Green pill, width | Line-height circle to phrase width plus 125px, then back | Same clamped phase duration as phrase, repeating forever | power2.out | JS-literal |
| Hero, mobile | Rotating phrase, autoAlpha | 0 to 1 | 1000ms, no repeat | Timeline default, not stated for phrase track | JS-literal |
| Hero, mobile | Green pill, width | Line-height circle to phrase width plus 60px | 1000ms | power2.out | JS-literal |
| Pointer move over showreel | Floating Showreel headline, x and y | Current position toward pointer, clamped in panel | 1500ms quick-to smoothing each axis | Library quick-to default, not stated | JS-literal |
| Hover showreel before play | Showreel wrapper, transform scale | Scale 1 to scale 1.1 | 500ms on large screens | Not stated in utilities | CSS-measured utility |
| First play | Showreel poster, opacity | Opacity 1 to opacity 0 and invisible | 500ms on large screens | Not stated in utilities | CSS-measured utility |
| First play | Floating Showreel headline, autoAlpha | Visible to hidden | Not recorded | Not recorded | JS behaviour present, no explicit duration |
| Scroll into view | Split headline words, yPercent and rotation | yPercent 130, rotation 5deg to yPercent 0, rotation 0 | 1000ms, stagger 100ms, trigger at seventy-five percent viewport height | circ.out | JS-literal |
| Scroll into view | Project title words, yPercent and rotation | yPercent 130, rotation 5deg to zero | 1000ms, stagger 100ms | circ.out | JS-literal |
| Scroll into view | Fade items, y and autoAlpha | y 20, autoAlpha 0 to y 0, autoAlpha 1 | Duration not recorded, stagger 100ms, trigger at seventy-five percent | Not recorded | JS-literal |
| Scroll into view | Project image cover, scale custom property | Cover present to scale value zero | 1000ms, trigger at eighty-five percent | Timeline default, not stated | JS-literal |
| Scroll into view | Project image, scale | Scale 2 to scale 1, starting with cover | 1000ms | circ.out | JS-literal |
| Project change | Stacked project image layers, opacity | Inactive 0 to active 1 and reverse | 500ms | Not stated in utilities | CSS-measured utility |
| Hover nav or text link | Underline accent bar, transform | Translate minus one hundred five percent to zero | 500ms | Not stated in utilities | CSS-measured utility |
| Nav hide | Nav links, yPercent and rotation | Rest to yPercent 100, rotation 5deg | 150ms, stagger minus 100ms | power2.out timeline | JS-literal |
| Nav show | Menu green box, width | 64px to nav width | Duration not recorded, overlaps nav fade | power2.out timeline | JS-literal |
| Nav show | Nav links, yPercent and rotation | yPercent 100, rotation 5deg to rest | 300ms, stagger 100ms, starts 500ms before previous end | power2.out timeline | JS-literal |
| Pointer over targets | Custom cursor dot, transform and background-color | Scale 1 to scale 2 with ring, or scale 4.875 with label | Transform 200ms, background-color 500ms | Not stated in stylesheet | CSS-measured |
| Hover process row, large screens | Row fill pseudo-element, clip-path | Inset zero fifty percent zero fifty percent to inset zero | 400ms | Not stated in stylesheet | CSS-measured |
| Scroll row to centre | Process row, xPercent | xPercent 50 to xPercent 0 | Not recorded | Not recorded | JS behaviour present, no explicit duration |
| Scroll row to centre, small screens | Process row clip values and colour | Clip fifty percent and muted colour to clip zero and white | Not recorded | Not recorded | JS behaviour present, no explicit duration |
| Cookie controls | Cookie buttons, background-color and colour | Resting to hover | 200ms | Not stated in stylesheet | CSS-measured |
| Cookie toggle | Toggle label background and knob transform | Off to on | 200ms each | Not stated in stylesheet | CSS-measured |
| Lightbox open or close | Lightbox fade, slide, and zoom states | Hidden to visible variants | Fade 500ms, slide 300ms, zoom 500ms | ease | CSS-measured keyframes |
| Lightbox loading | Lightbox loader | Loading cycle, infinite | 800ms | linear | CSS-measured keyframes |
| Slider interaction | Pagination, opacity; dynamic bullets, transform and offset | Inactive to active | Pagination 300ms, bullets 200ms | Not stated in stylesheet | CSS-measured |
| Slider loading | Lazy preloader spin | Rotation cycle, infinite | 1000ms | linear | CSS-measured keyframes |

## Responsive

- Breakpoints measured in the stylesheet: min-width 640px, 768px, 1024px, 1280px, 1536px, 1920px, 1921px, and 2560px, plus max-width 768px and 1280px rules and a short-viewport rule at max-height 420px. Utility variants add full-HD and wide steps beyond the standard scale.
- Below 1024px, the left rail padding collapses, the logo disc uses its mobile size and 48px left offset, process descriptions hide, the showreel floating headline hides and the lightbox link takes over, and project presentation becomes the swipeable slider.
- Below 768px, the hero uses the mobile rotating-word animation with a single short descriptor, headline size rests at the 64px clamp floor, process rows keep ninety percent width with smaller padding, and the closing headline stacks across two lines.
- From 640px, the project slider shows one point six slides instead of one point two. From 1024px, process row hover fill, cursor labels, showreel following headline, and desktop project crossfade activate. From 1920px and beyond, container padding, headline size up to the 11.25rem ceiling, and section spacing grow to their widest steps.
- Rendered capture at a 390px by 844px phone viewport reported a 64px hero headline and no horizontal overflow. Match that at every width: the rotating pill must never push the page sideways, so the hero section keeps hidden overflow and phrases never wrap.

## What does not exist

- No native video element and no canvas element were present in the served homepage markup. The showreel is one embedded player iframe with controls disabled, covered by a poster on desktop. Do not add a background video.
- No external stylesheet files were linked; all CSS arrived inline with the page. No source maps were referenced by the downloaded scripts, so no original source recovery is claimed.
- No prefers-reduced-motion rules were present in the served stylesheet; the reduced-motion behaviour here is an accessibility requirement for the rebuild, not a measured feature.
- The exact project titles, client names, project order, mobile hero word list, and per-block reveal delays were not present in the static homepage text and must not be reconstructed. Fictional placeholders stand in for all of them.
- No pricing, checkout, account area, blog index, or contact form is part of this homepage specification. The closing block is a headline, copy, button, e-mail sentence, and social links only.
- Durations for the fade reveal, process row entrance, menu green box expansion, first-play headline fade, and route-change overlay slides were not recorded and must not be presented as measured values.

## Build

- Build a single static page with semantic landmarks: fixed header, main with one section per numbered part, and footer. Use custom properties for the palette and measured durations.
- Animation help is strongly recommended. The measured system maps directly onto GSAP with ScrollTrigger, which is free to use: repeating hero timelines, quick-to pointer following, split-word reveals, and scroll triggers at seventy-five and eighty-five percent. A free text-splitting helper or a small hand-written splitter can produce the word and inner-word spans. If avoiding libraries, IntersectionObserver plus CSS transitions can approximate the reveals, but the hero pill width choreography and pointer smoothing must still match the table.
- The showreel player may be a placeholder panel with play and pause state toggling the cursor label and poster fade, without loading any real embed. Keep the sixteen-by-nine ratio at all widths.
- Project, poster, and portrait imagery are labelled placeholder panels or abstract SVG shapes. Keep class names fictional and generic, and never reuse a source file name or any real brand string outside the header sourceUrl of this specification.

## Verify

- Search the finished code for any real studio name, real client or project name, real e-mail address, and any currency symbol or currency code. Every search must return zero results outside this specification header.
- Confirm the example e-mail address sits mid-sentence, no photograph of a person is used, and project entries are clearly fictional.
- Load the page and confirm the spinner runs its rotate and dash cycles, the overlay leaves with the specified rise and fade, the header settles over 1000ms, and the cookie bar enters over 250ms.
- Watch the hero for at least two full phrase cycles: pill expands to phrase width plus 125px and shrinks back to a circle, phase length follows phrase length clamped between one and two seconds, and white phrase text stays centred in the pill.
- Move the pointer across the showreel and confirm the floating headline follows with smooth lag, returns to centre on leave, the panel scales on hover, and first click fades the poster over 500ms and switches the cursor label.
- Scroll the full page and confirm word reveals rise from yPercent 130 with rotation, stagger 100ms, duration 1000ms, circ.out; project images uncover with the scale two to one reveal; process rows slide in from xPercent 50 and fill from the centre on hover over 400ms.
- Test at 390px, 768px, 1024px, and 1440px widths: no horizontal overflow, hero headline about 64px on the phone width, slider shows partial next slide, process descriptions hidden below large screens, navigation underline slides on hover and focus.
- Enable prefers-reduced-motion and confirm the hero phrase is static, all words and images are visible, the cursor dot is gone, and no content waits on a scroll trigger.
