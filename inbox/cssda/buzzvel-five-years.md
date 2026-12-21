---
title: Loamfield Studio Turns Five — Anniversary Microsite
sourceUrl: https://five.buzzvel.com/
siteType: Agency & Studio
author: agot
tags: anniversary microsite, scroll storytelling, video hero, pinned sections, studio portfolio
---

# Loamfield Studio Turns Five — Anniversary Microsite

## Role

You are a senior front-end engineer and motion designer building a single-page anniversary microsite for a fictional digital studio. You care about exact timing values, scroll choreography, and typographic scale. You build with semantic HTML, modern CSS, and a small amount of JavaScript. Every animation you ship has a named trigger, a measured duration in milliseconds, and a named easing curve. Nothing moves "smoothly" in the abstract; everything moves at a stated speed on a stated curve.

## Goal

Build one long scrolling page that celebrates five years of a fictional studio called Loamfield. The page opens with a full-screen loading reveal, lands on a video hero with a giant two-line headline, then walks the visitor through five years of history inside a pinned, rotating geometric shape, a horizontally scrolling project gallery, a row of animated statistics, a pinned stack of short video "moments", a partner logo marquee on a deep red field, a "what comes next" manifesto with four numbered cards, and a closing call to action. The whole page is a scroll-driven film: sections pin, headlines split into lines and rise, numbers count up, and a custom cursor follows the pointer over interactive zones. All copy, names, projects, and statistics below are fictional and must be used as written. All media are labelled placeholders; do not hotlink real photography or real video.

## Rules

- One page only. No routing, no backend, no forms that submit anywhere. The only outbound links point to placeholder addresses on the Loamfield-studio.example domain, written mid-sentence where they appear in copy.
- Fictional everything: the studio is Loamfield, the projects are the ten invented projects listed in section 5, the statistics are the invented figures in section 6, and no real company, person, city, or country name appears anywhere in the build.
- Amounts and counts that read as money are written in words; there is no pricing on this page at all, and no currency symbol or currency code appears anywhere.
- No photographs of people. Every image and video slot is a labelled placeholder panel (a flat colour field with a centred caption naming what belongs there, for example "Placeholder video: team celebration clip, muted loop").
- Motion is specified, not improvised. Use the durations, delays, staggers, and easings in the motion table in section 8A exactly. Where a value is scroll-scrubbed, tie progress to scroll position rather than to a clock.
- Respect prefers-reduced-motion: the fallback behaviour in the Responsive and motion sections is mandatory, not optional.
- The page must remain fully readable with JavaScript disabled: headlines visible, statistics showing their final values, project cards stacked vertically, and no content hidden behind the loading reveal.
- Keyboard access: every interactive element is reachable by Tab, shows a visible focus ring of 2px solid #be0000 offset by 3px, and the video overlay closes with the Escape key.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheet and used exactly:

- Ink black: #000000 — hero background, manifesto background, moments background.
- Near-black panels: #0d0d0d, #1c1b1b, #2e2d2d — layered dark surfaces and card fills.
- Mid grey text on dark: #5c5a5a — secondary captions and inactive year labels.
- Warm off-white: #ebeaea — light section background tint and hairline borders.
- Pure white: #ffffff — light section background, text on black, loader background.
- Brand red: #be0000 — active year label, partner section field is the darker #890303, focus rings, small accents.
- Deep red field: #890303 — partner marquee section and the closing cards band.
- Signal pink-red: #ff1b43 — used sparingly for a single badge or live dot; never as body text.
- Translucent overlays: black at 50 percent (#00000080), black at 70 percent (#000000b3), white at 10 percent (#ffffff1a), white at 30 percent (#ffffff4d).

Typography: one variable sans family in the spirit of a geometric-humanist grotesque, weights 300, 400, 500, 600, 700, 800, and 900, with a variable weight axis the manifesto headline animates from 300 to 900. Fallback stack: Arial, then system sans. A monospace stack (ui-monospace, Menlo, Consolas) is reserved for tiny index labels such as "01" and year numerals if desired. Headline scale: hero headline clamp(48px, 11vw, 168px), weight 800, line-height 0.95, letter-spacing -0.02em, uppercase for the second line only. Section headlines clamp(40px, 7vw, 104px), weight 700, line-height 1.0. Body copy 16px to 20px, line-height 1.55, maximum measure 62 characters. Eyebrow labels 12px, weight 600, letter-spacing 0.18em, uppercase. Statistic numerals clamp(56px, 8vw, 120px), weight 800. Year numerals in the history shape 20px, weight 700.

Layout constants: page padding 24px on small screens, 48px from 640px up. Section vertical padding 64px small, 80px medium, 120px large. Content maximum width 1240px for the statistics block. Breakpoints at 640px, 744px, 768px, 1024px, 1280px, 1440px, and 1536px, plus a short-viewport rule at max-height 680px that tightens hero gaps.

## §2 Loading reveal

The first thing on screen is a white full-viewport overlay (position fixed, inset 0, height 100lvh, z-index above everything, perspective 100lvh on the container). Centred on it: a short message split into words, a thin progress bar 240px wide and 2px tall with a black fill, and a ring of small placeholder video tiles arranged on an ellipse around the centre — horizontal radius 25 percent of viewport width, vertical radius 32 percent of viewport height, each tile translated -50 percent, -50 percent so its centre sits on the ellipse. Four small four-sided shapes scale in first. The progress fill width transitions over 150ms with cubic-bezier(0, 0, 0.2, 1) as placeholder media report readiness; when loading completes the bar fades out over 1000ms and a start control fades in over 1000ms. Activating start (or pressing wheel, scroll, ArrowDown, PageDown, Space, or Enter) plays the reveal: tiles fly from translateZ(-50lvh) and opacity 0 to translateZ(0) and opacity 1 over 1470ms, delay 200ms, stagger 70ms in random order, ease power2.out; simultaneously the message words rise from yPercent 110 to 0, stagger 70ms. After a 4000ms hold the words exit to yPercent -110, stagger 70ms, the tiles fly past the camera to translateZ(80lvh) with a tighter 20ms random stagger, and the whole overlay fades to autoAlpha 0 starting 1000ms before the timeline ends, then is removed from the DOM and page scroll unlocks. If the visitor interrupts early, the timeline seeks to its end label over 1000ms instead of snapping. Scroll is locked while the overlay exists. Reduced motion: skip the flight entirely, show the message statically for 600ms, then fade the overlay out over 300ms.

## §3 Header and hero

A fixed header sits at the top: wordmark "Loamfield" left (18px, weight 800, letter-spacing 0.08em), a single link "Main site" right pointing to a placeholder address. The header hides on scroll down and returns on scroll up: a 400ms tween of yPercent from 0 to -100, played forward when scroll direction is down and reversed when direction is up, driven by a scroll trigger spanning the whole document. No background fill; mix-blend-mode difference keeps it legible over black and white sections.

The hero is 100lvh, black, overflow clipped, cursor pointer, content centred in a column with 12px gaps (20px from 744px). Behind everything, a muted looping placeholder video fills the frame (object-fit cover) with a black overlay at 40 percent. The headline reads "Loamfield" on line one and "TURNS FIVE" on line two, white, centred, fading from opacity 0 to 1 over 1470ms once the reveal finishes. Under it, a small "Scroll down" label with a 4px-wide, 12px-tall white pill beneath it running the updown keyframes: 2000ms ease-in-out infinite, height 5px and opacity 0 at 0 and 100 percent, height 14px and opacity 1 at 50 percent. As the visitor begins scrolling, the scroll-down cue translates down 100px and fades to autoAlpha 0, scrubbed over the first 50px of scroll past the hero bottom; the hero video parallaxes to yPercent -12.5, scrubbed between hero centre and hero bottom, ease none; the hero itself pins with no pin spacing so the next section slides over it.

Clicking anywhere on the hero opens the film overlay. A circular cursor badge (96px diameter, white fill, black label "Play film", centred on the pointer with xPercent -50, yPercent -50) follows the pointer with a 600ms power3 quick-to lag on both axes, scaling from 0 to 1 on pointer enter and back to 0 on leave. On click, scroll locks, the badge flips (shared-element style) into a full-screen video panel over 1470ms, a black backdrop fades in over the same 1470ms, the header translates up out of view, and a close button fades in over 1470ms with a 200ms delay. The placeholder film panel shows a caption and a fake progress hairline. Closing reverses the flip over 735ms (half duration), pauses and resets the film, and unlocks scroll. Escape also closes. On touch devices there is no cursor badge; a centred circular play button 72px across is shown instead.

## §4 Intro statement

A black section, minimum height 600px, 80lvh on large screens, centred content. One large paragraph, clamp(28px, 4.5vw, 56px), weight 600, white, maximum width 20ch per line group: "Five years of building bold ideas, shaping digital products, and growing with remarkable partners. We are not just celebrating the past; we are creating what comes next." The paragraph is split into words; each word starts at opacity 0.15 and scrubs to opacity 1 with a 70ms stagger as the section travels from centre 90 percent to 110 percent bottom, scrub smoothing 1 second. Behind the text, four oversized outlined geometric shapes (circle, square, triangle, hexagon) at 8 percent white stroke start scaled 0.8 and rotated -8 degrees and scrub to scale 1 and rotate 0, stagger 77ms, same trigger. An "Explore" pill link sits below, white border 1px, padding 12px 24px, radius 999px, hover fills white and text turns black over 300ms.

## §5 Five-year history shape

This is the centrepiece. A wrapper 600lvh tall contains a sticky panel 100lvh, black, overflow clipped, top padding 60px (120px on extra-large). Headline at top left: "Born to make an impact", split into masked lines that rise from yPercent 100 to 0 over 1470ms, stagger 70ms, when the section top reaches 80 percent of the viewport. Centre stage: a large polygon outline (a rounded fourteen-point shape, roughly a heptagon with softened corners) drawn as an SVG stroke in white at 30 percent, about 520px across on desktop, containing a clipped placeholder image that crossfades per year. Around the polygon, five year labels (Year One through Year Five, written as 2019, 2020, 2021, 2022, 2023 for the fictional studio) sit on the ring; the active year turns #be0000 while inactive years stay #5c5a5a. To the right (below on mobile), a text column shows the active year's story, maximum width 44ch, 18px, line-height 1.6, white at 85 percent.

Scroll drives everything with scrub smoothing 0.8 seconds across the full 600lvh. The polygon group rotates -102.857 degrees over the whole scroll (that is, two sevenths of a full turn, so two year positions pass the top), the year labels counter-rotate +102.857 degrees so their text stays upright, ease none throughout. At each year boundary the outgoing story fades to autoAlpha 0 over a 600ms-equivalent slice of the timeline, the incoming story fades in starting 500ms-equivalent later, the incoming year label colours to #be0000, and the incoming image wipes in with a clip-path polygon animating from inset bottom to full frame: polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%). The five fictional stories, two short paragraphs each: Year One, founded with a mission to turn ideas into useful digital products, first hire a fearless engineer, early agency partners keep returning. Year Two, first two international projects, direct clients begin, team grows to five. Year Three, new continents, eight engineers, fifteen projects shipped, every client retained. Year Four, three startups trust the studio, team reaches fifteen, design and product roles added. Year Five, expansion across sectors, restructure to sixteen people, next chapter teased. On mobile the polygon shrinks to 78vw, the story column moves under it, and the same scrub applies. Reduced motion: unpin the section, list the five years as stacked articles with their images, no rotation.

## §6 Projects gallery

White section, padding 64px vertical (80px medium, 190px extra-large), 24px horizontal (48px medium). Headline "Our projects" and a right-aligned description: "Creativity thrives in what we learn and unlearn, breaking old norms, embracing new ideas, and evolving every step of the way." Headline lines rise masked over 1470ms stagger 70ms at top 80 percent; description lines do the same; the gallery fades in from autoAlpha 0 and yPercent 25 starting 1200ms before the headline timeline ends, with a secondary ease (cubic-bezier(0.87, 0, 0.13, 1)).

On desktop the gallery is a pinned horizontal strip: the section pins at centre centre and vertical scroll translates the card row left by exactly (last card right edge minus viewport width), scrub smoothing 1 second, scroll distance 3500px, ease none, recalculated on resize. Ten project cards, each a placeholder video panel 16:10 with title (24px, weight 700), two-line description (16px, #2e2d2d), and a "Learn more" link to a placeholder address. The ten fictional projects: Pulseboard, a social engagement exchange app; Hearthline, a family memory-sharing app; Emberwatch, satellite fire and spill alerts; Printfold, a custom print shopfront; Mindforge, an artificial-intelligence consultancy site; Halo Studio, brand identity for an automation firm; Coastline Atlas, an interactive heritage map; Orderly, restaurant order management; Fieldnotes, an archaeology platform; and Northwind Bank redesign. Card layout alternates spans in a ten-column rhythm on extra-large screens (first card full width, then six/four splits) with minimum height 773px for the feature row; simpler equal cards are acceptable below that. A custom cursor disc 88px across labelled "Watch" follows the pointer over cards with an 800ms power3 lag, scaling 0 to 1 on card enter and back on leave. On mobile the pin is removed and cards become a swipeable carousel, one per view, with Back and Next pill buttons 56px tall; button press states scale to 0.97 over 150ms. Card hover on desktop: media scales 1.04 over 400ms cubic-bezier(0.87, 0, 0.13, 1), title underline sweeps in over 300ms.

## §7 Statistics

White section continuing from projects, or off-white #ebeaea if a seam is needed. Headline "Numbers that tell our story" with the same masked line rise (1470ms, stagger 70ms, top 80 percent) and the same description sentence as section 6. Below, five statistic rows separated by 1px hairlines in #ebeaea, each row: a plus sign, a huge numeral, a label (20px, weight 600), and a small placeholder thumbnail 120px by 80px that fades from opacity 0 when the row top hits 80 percent. The fictional figures: plus 14 client countries, plus 86 projects launched, plus 21 team members, plus 27 long-term clients, plus 17 industries served. Each numeral counts from 0 to its final value over 3000ms, snapped to whole numbers, triggered when the row top reaches 105 percent of viewport height, so the count is already moving as the row enters. Row labels rise masked over 1000ms at top 90 percent. A custom cursor disc follows the pointer inside this section with the same 800ms power3 lag; hovering a row slides an inner label strip vertically by that row's index multiplied by the strip item height, so the disc always names the row under the pointer; leaving the section scales the disc to 0. On touch devices no disc; rows are static with final numbers if reduced motion is on, otherwise the count still runs once.

## §8 Moments stack

A wrapper 500lvh tall with a sticky 100lvh black panel. Headline "Loamfield Moments" with masked line rise. Centre: a stack of five placeholder video cards, each 62vw wide maximum 880px, aspect ratio 16:9, radius 24px, slight rotation alternating -2 and 2 degrees. As scroll progresses through the wrapper, cards peel away one at a time: the top card translates up 120px, rotates to 0, scales to 0.94, and fades to 0, revealing the next; each card's caption (for example "Annual developer conference trip", "First overseas meetup", "Client road trip", "Studio anniversary film", "Team retreat highlights") sits under the stack and crossfades with masked lines rising from yPercent 100. Under the stack, an article teaser card: eyebrow "Anniversary film", headline "Five years: a journey built with heart, grit, and people who believe", one sentence of summary, and a "Read more" link to a placeholder address. A footer strip inside the section lists three small links (Journal, Careers, Contact) at 14px, white at 70 percent, hover to full white over 200ms. Scrub smoothing 1 second; each card transition occupies an equal fifth of the wrapper scroll. Reduced motion: unpin, show the five cards stacked vertically with captions, no peel.

## §9 Partners marquee

Deep red field #890303, padding 64px vertical (120px top and 148px bottom on large). Headline "Our trusted partners" in white, subline "Five years. Countless partners. Endless gratitude." Below, two marquee rows of partner wordmarks (fictional names set in varied weights and cases: HALCYON, fernway, Octo Labs, BRIGHTLINE, mellow, Kite and Co, VANTAGE, plumtree, NORDFJORD, atlas&co, Sunroom, PIVOTEL). Each row is a flex strip, gap 48px, minimum width 100 percent, running the scroll keyframes: translateX(0) to translateX(calc(-100% - 3rem)) over 28000ms linear infinite. The second row runs the mirrored scroll-abs keyframes from translateX(calc(100% + 3rem)) to translateX(0), also 28000ms linear infinite, with one row direction-reversed so the pair counter-scroll. Hovering the marquee pauses both rows (animation-play-state paused). Wordmarks are white at 85 percent, 28px to 40px, no logos or images. Edge fade masks: linear gradients from #890303 to transparent, 96px wide on each side. Reduced motion: rows become static wrapped lists.

## §10 What comes next

A 200lvh wrapper with a sticky 100lvh black panel. The headline "What Comes Next" is set in three stacked lines at clamp(64px, 14vw, 220px), weight variable. Scrubbed across the pinned scroll (trigger top top, scrub 1 second, duration-equivalent 1200ms, ease none): each character's colour animates from #2e2d2d to white with a 70ms stagger, and the variable font weight axis animates to 900, snapped in steps of 25, so the headline literally gains weight as you scroll. will-change font-variation-settings is set during the tween and cleared on complete. Below the panel, four numbered cards on the deep red #890303 band, each with a mono index (01 to 04), a title (28px, weight 700, white), and two sentences (16px, white at 85 percent): 01 Daring to Create, starting from scratch on purpose; 02 Growing with People, investing in the team and partners; 03 Making It Matter, impact over output; 04 The Next Chapter, bigger dreams and stronger roots. Cards reveal with masked line rises as they enter. The page closes with a black footer band: "Have an idea to bring to life?" at clamp(40px, 8vw, 120px), a giant "Let's talk" link with an arrow, underline sweep 400ms cubic-bezier(0.87, 0, 0.13, 1), pointing to a placeholder address written mid-sentence in the small print, plus a one-line copyright for the fictional studio and a "Back to top" button that smooth-scrolls over 800ms. The footer wrapper pulls up by -100lvh so it slides over the pinned manifesto panel.

## §8A Motion Table

| Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| Page load | Reveal shapes scale, opacity | 0.8, 0 → 1, 1 | 1470ms, stagger 140ms | default ease | JS literal |
| Media ready | Progress bar fill width | 0% → 100% | 150ms | cubic-bezier(0, 0, 0.2, 1) | CDP rendered |
| Media ready | Progress bar / start control opacity | 1 → 0 / 0 → 1 | 1000ms each | default ease | JS literal |
| Start activated | Reveal tiles translateZ, opacity | -50lvh, 0 → 0, 1 | 1470ms, delay 200ms, stagger 70ms random | power2.out | JS literal |
| Start activated | Reveal message words yPercent | 110 → 0 | 1470ms, stagger 70ms | default ease | JS literal |
| Hold 4000ms | Message words yPercent | 0 → -110 | 1470ms, stagger 70ms | default ease | JS literal |
| Reveal exit | Tiles translateZ | 0 → 80lvh | 1470ms, stagger 20ms random | default ease | JS literal |
| Reveal exit | Overlay autoAlpha, then remove | 1 → 0 | starts 1000ms before end | default ease | JS literal |
| Interrupt reveal | Timeline seek to end label | current → end | 1000ms | default ease | JS literal |
| Scroll direction | Header yPercent | 0 → -100 down, reverse up | 400ms | default ease | JS literal |
| Reveal complete | Hero headline opacity | 0 → 1 | 1470ms | default ease | JS literal |
| Idle | Scroll cue pill height, opacity | 5px, 0 → 14px, 1 → 5px, 0 | 2000ms infinite | ease-in-out | CDP rendered |
| Scroll 50px | Scroll cue y, autoAlpha | 0, 1 → 100px, 0 | scrubbed | none | JS literal |
| Scroll hero | Hero video yPercent | 0 → -12.5 | scrubbed centre to bottom | none | JS literal |
| Pointer move on hero | Play badge x, y | follow pointer | 600ms lag | power3 | JS literal |
| Pointer enter/leave hero | Play badge scale | 0 → 1 / 1 → 0 | default 500ms | default ease | JS literal |
| Hero click | Badge flip to film panel | badge rect → full screen | 1470ms | default ease | JS literal |
| Hero click | Film backdrop autoAlpha | 0 → 1 | 1470ms | default ease | JS literal |
| Hero click | Close button opacity | 0 → 1 | 1470ms, delay 200ms | default ease | JS literal |
| Film close | Panel flip back | full screen → badge rect | 735ms | default ease | JS literal |
| Scroll intro | Statement words opacity | 0.15 → 1 | scrub 1s, stagger 70ms | none | JS literal |
| Scroll intro | Background shapes scale, rotate | 0.8, -8deg → 1, 0deg | scrub 1s, stagger 77ms | none | JS literal |
| Section enter top 80% | Headline masked lines yPercent | 100 → 0 | 1470ms, stagger 70ms | default ease | JS literal |
| Scroll history 600lvh | Polygon group rotate | 0 → -102.857deg | scrub 0.8s | none | JS literal |
| Scroll history | Year labels counter-rotate | 0 → 102.857deg | scrub 0.8s | none | JS literal |
| Year boundary | Story autoAlpha out / in | 1 → 0 / 0 → 1 | 600ms slice, 500ms offset | none | JS literal |
| Year boundary | Active year colour | #5c5a5a → #be0000 | scrubbed slice | none | JS literal |
| Year boundary | Year image clip-path | bottom inset → full frame | scrubbed slice | none | JS literal |
| Scroll projects | Card row x | 0 → -(overflow)px | scrub 1s over 3500px | none | JS literal |
| Pointer over cards | Watch disc x, y | follow pointer | 800ms lag | power3 | JS literal |
| Card hover | Card media scale | 1 → 1.04 | 400ms | cubic-bezier(0.87, 0, 0.13, 1) | CSS measured |
| Statistic enter top 105% | Numeral textContent | 0 → final | 3000ms, snapped | default ease | JS literal |
| Statistic enter top 80% | Thumbnail opacity | 0 → 1 | 1470ms | default ease | JS literal |
| Scroll moments 500lvh | Top card y, rotate, scale, opacity | 0, ±2deg, 1, 1 → -120px, 0, 0.94, 0 | scrub 1s, equal fifths | none | inferred from structure, label honestly |
| Idle | Partner marquee rows translateX | 0 → calc(-100% - 3rem) | 28000ms infinite | linear | CDP rendered |
| Marquee hover | Marquee play state | running → paused | immediate | n/a | CSS measured |
| Scroll manifesto | Headline chars colour | #2e2d2d → #ffffff | scrub 1s, stagger 70ms, 1200ms equivalent | none | JS literal |
| Scroll manifesto | Headline weight axis | 300 → 900, snap 25 | scrub 1s, 1200ms equivalent | none | JS literal |
| Link hover | Underline sweep | scaleX 0 → 1 | 300ms to 400ms | cubic-bezier(0.87, 0, 0.13, 1) | CSS measured |
| Generic controls | Colour, background, transform | state A → state B | 150ms / 300ms / 500ms tiers | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |
| Bottom bar appear | Fixed pill transform | translated down → 0 | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |

Library note: the reference behaviour maps naturally to GSAP with ScrollTrigger, SplitText-style line and word splitting, and a Flip-style shared-element transition. Free alternatives that cover the same ground: GSAP core plus ScrollTrigger (free), splitting text by hand or with the free Splitting library, and the native View Transitions API or a manual FLIP calculation for the film overlay. No library is mandatory; the timings above are the contract.

## Responsive

- Below 744px: hero gaps 12px, page padding 24px, headline clamp floor 48px (mobile headline measured at 48px with no horizontal overflow), history polygon 78vw with story below, projects become a swipe carousel with Back and Next buttons, statistics rows stack label under numeral, moments cards 88vw, marquee wordmarks 22px, manifesto headline clamp floor 64px.
- 744px to 1023px: padding 48px, two-column project grid if the horizontal pin is disabled by reduced motion, statistics thumbnail 160px wide.
- 1024px and up: pinned horizontal projects, 80lvh intro, history text column right of polygon.
- 1280px and up: feature project row minimum height 773px, section padding grows, history top padding 120px.
- Short viewports (max-height 680px): hero gaps tighten, scroll cue may hide.
- Coarse pointers: custom cursor discs and badges are removed; tap targets minimum 48px; hover states become active states.
- Reduced motion: no loading flight, no pinning, no rotation, no marquee movement, no counting (final values shown), headline weight fixed at 700, all reveals become 200ms opacity fades or instant. Content order and copy are unchanged.

## What does not exist

- No navigation menu, hamburger, or route structure beyond this page and placeholder outbound links.
- No pricing, plans, checkout, cart, or currency anywhere.
- No contact form, newsletter signup, or account system; the closing call to action is a link only.
- No blog index, case-study pages, or team directory; project cards link out to placeholders.
- No cookie banner, chat widget, or social feed embed.
- No light/dark theme toggle; the black, white, and deep-red section rhythm is fixed.
- No audio. Every video placeholder is muted by design and the film overlay is silent.
- No real photography, real logos, or real people anywhere in the build.

## Build

Build as a single static page: semantic header, main with one section per numbered part above, footer. Use CSS custom properties for the palette and the two signature easings, cubic-bezier(0.87, 0, 0.13, 1) for editorial moves and cubic-bezier(0.4, 0, 0.2, 1) for utility transitions, plus cubic-bezier(0, 0, 0.2, 1) for progress fills. Implement scroll choreography with GSAP and ScrollTrigger or an equivalent IntersectionObserver plus scroll-progress system that reproduces the scrub values; split headlines into masked lines with a small helper that re-splits on resize. The history polygon is inline SVG with a clipPath for the year images; rotation is a transform on the group with counter-rotation on labels. Placeholder media are divs with flat fills (#1c1b1b on dark sections, #ebeaea on light), centred captions, and a subtle diagonal hatch so they read as placeholders at a glance. Keep total JavaScript under 60 kilobytes gzipped excluding the animation library. The contact address for the fictional studio, written mid-sentence so it reads as copy rather than a link target, is hello@Loamfield-studio.example and the main site address is Loamfield-studio.example and both are placeholders and must not resolve to anything real.

## Verify

- Load with JavaScript disabled: all copy readable, statistics final, no overlay blocking.
- Load normally: reveal plays once, scroll locked until it ends, interrupt with wheel or Space seeks to the end cleanly, overlay removed from the DOM afterwards.
- Scroll the full page slowly: header hides going down and returns going up; hero video parallaxes; intro words brighten in order; history polygon rotates exactly two sevenths of a turn with labels upright and the active year in #be0000; projects translate horizontally across 3500px of scroll and release without a jump; numerals count once to 14, 86, 21, 27, 17; moments cards peel in order; marquee rows counter-scroll at 28000ms per loop and pause on hover; manifesto characters whiten and gain weight to 900.
- Click the hero: film overlay flips open in 1470ms, close button appears, Escape and the close button both reverse it, scroll unlocks.
- Resize to 390px wide: headline 48px, no horizontal overflow, carousel buttons work, tap targets at least 48px.
- Enable reduced motion: no pinning, no rotation, no marquee motion, final numbers immediate, page still complete.
- Search the built files: no real brand names, no currency symbols or codes, no placeholder address at the end of a sentence, no photographs of people.
