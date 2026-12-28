---
title: Tomas Reyland — Multidisciplinary Designer
sourceUrl: https://victorfuruya.com/
siteType: Portfolio
author: agot
tags: designer portfolio, black and white, scroll choreography, work slider, preloader
---

# Tomas Reyland — Multidisciplinary Designer

## Role

You are a front-end developer rebuilding a stark black-and-white designer portfolio whose entire character comes from typography and choreographed motion. The page opens with a counting preloader, reveals a full-screen hero under enormous letterforms, pins a manifesto statement over drifting preview cards, slides through selected work one project at a time, expands an about portrait until it swallows the screen, lists areas of focus, states core values, and closes with a clipped footer reveal. Almost every word arrives through the same signature device: a dark block sweeps across the word, the letters appear inside it, and the block dissolves. Colour is nearly absent; contrast, scale and timing do all the work.

## Goal

Build the portfolio of Tomas Reyland, a fictional multidisciplinary designer working across art direction and branding. The single page must present his name and navigation, a hero statement, a manifesto, three selected projects in a slider, an about sequence, a focus list, core values and a footer, plus one project detail view reached from the slider. All names, projects, places, dates and copy are fictional and must be used exactly as written. The build is judged as much on the timing values in the motion table as on the layout.

## Rules

1. Use the fictional copy in this specification word for word. Do not add services, clients, awards, testimonials or contact details beyond those specified.
2. Every photograph is a labelled placeholder box in black, white or mid grey. Never load an external image, video or font file.
3. The palette is monochrome. Do not introduce a brand colour, gradient accent or coloured hover state anywhere.
4. Motion is the product. Implement the preloader counter, block-reveal text, clip-path hero, pinned manifesto, work slider, expanding about image and footer clip with the durations, delays, staggers and easings in the motion table.
5. Scrolling is smoothed and sections pin, scrub and hand over to one another; the page must never show a plain document scroll with unanimated stacked blocks.
6. Respect reduced-motion preferences: skip the preloader count, show all text without block sweeps, and present each section statically in order.
7. Navigation labels carry their punctuation exactly as written, including the trailing commas on the first two items.

# Replica Specification

## §1 Palette and type

The palette is five greys. Pure black #000000 is the dominant ground for the hero, slider, focus list and footer. Pure white #FFFFFF is the primary text on black and the ground of the about and values sections. Mid grey #939393 carries secondary labels, index numbers and inactive states. Dark panel grey #2F2F2F fills the block-reveal sweeps and card surfaces, with #3A3A3A and #3C3C3C as its slightly lighter neighbours for layered panels. Near-black #0F0F0F and #1A1A1A appear in the deepest shadowed surfaces. A translucent white at ten percent opacity draws hairlines on black, and black at sixty percent opacity dims inactive slider imagery. There are no other colours.

One typeface carries everything: a clean grotesque sans in a clean grotesque style, weights 400 to 700, with tight letter spacing near minus 0.02em on labels. Navigation, metadata and body text sit between 14px and 16px, with small labels at 0.85rem. Section statements scale fluidly: the hero headline uses a clamp from 3.5rem through 38 percent of its container to 6rem and beyond on wide screens, the about headline clamps from 3rem through 10vw to 8rem, and the largest display line clamps from 5rem through 18.5vw to 20rem. Project titles clamp from 2.5rem to 6rem, values text clamps from 1.75rem through 5vw to 2.5rem, and index numerals sit near 4rem to 5rem. Line height on display type is at or below 1, often exactly 1, so stacked lines touch. Corners are square everywhere; there is no border radius in the design at all. Buttons are text, not pills.

## §2 Preloader

The experience begins on a black screen with a single large counter numeral, starting at 0 and counting to 100, set in the display sans at hero scale. A thin progress bar, 3.5px tall, sits low on the screen: a dark track with a white fill that scales horizontally from nothing to full width in step with the counter. The count and the bar run together over 1500ms with a power3 in-out ease, so the numbers hurry in the middle and settle at both ends. When the count completes, the counter's own words are swept away by the block-reveal exit, the progress bar fades, and the hero sequence begins. The preloader never shows a logo, a percentage sign or the word loading. On a repeat visit within the same session it may be skipped, but a cold load always counts.

## §3 Navigation and menu

A fixed navigation row sits at the top of the viewport, above every section, in white text with mix-blend difference so it inverts over white sections. On the left, the name Tomas Reyland. On the right, three links in one line: Works, then About, then Reach out, the first two keeping their trailing commas so the row reads as one sentence. Each word of the navigation arrives through the block-reveal device during the hero entrance, staggered by a few milliseconds per word.

On narrow screens the row collapses to the name and a Menu text button. Tapping Menu opens a full-screen black overlay whose clip path wipes down over 1250ms; inside, the name repeats at the top, a Close button sits opposite, and Works, About and Reach out stack as large lines, followed by a Socials label and the three social names Instagram, LinkedIn and Behance. Closing reverses the wipe upward after a short delay. The overlay links scroll to their sections and close the menu.

## §4 Hero

The hero fills exactly one viewport height on black. Behind the type, a full-bleed portrait placeholder box begins clipped to a single point at the centre of the screen and opens outward in stages, described in the motion table, ending as a full-frame image slightly scaled and then settling to natural size. A smaller card placeholder overlaps the lower area and is revealed by its own upward clip near the end of the entrance.

The type is arranged in corners and edges rather than a centred block. Top-left, small: Multidisciplinary Designer. The main headline, Make It Last, is set enormous across the middle, split so Make It sits on one line and Last on the next, each letter individually wrapped for the block-reveal entrance. Top-right or upper area carries Portfolio with the year mark ’26 beneath it at display size. Bottom-left holds a Scroll Down label with a thin progress rule. The hero progress bar from the preloader completes its journey here, filling, then fading out as the card arrives. Nothing in the hero is a button except the navigation; the scroll cue is a label, not a link.

## §5 Manifesto

The manifesto is a pinned, full-viewport black section. Three preview placeholder cards, each with a portrait aspect ratio near 368 by 527, drift at different depths behind and around the text, revealed by upward clips and settling with slight parallax as the visitor scrolls. Centred over them, the statement appears line by line through block reveals: Unforgettable memories are not defined by details. They are felt. Design translates emotion into form. Form that evokes. The lines are set at a large fluid size, white on black, with the preview cards dimmed enough that the words stay legible. The section pins while the statement assembles, then releases into the work slider; the previews fade to full opacity late in the sequence, after the words are established.

## §6 Work slider

The work section is a full-viewport black slider showing one project at a time. Three fictional projects cycle: Northlight, Matterfield and Lyrra. Each slide pairs a full-bleed project placeholder image with the project name in huge type and a two-digit index, 01, 02 and 03. A vertical list of the three names sits at one side as an index; the active name is full white while inactive names sit at reduced opacity, and the active index numeral scales up slightly. A thin progress bar tracks position within the section.

Changing slides is a paired vertical wipe: the incoming slide's wrapper rises from below the viewport while its inner image counter-moves downward, so the picture appears to be uncovered rather than pushed, over 800ms. The outgoing title words are block-swept away and the incoming title words block-revealed, with a 10ms per-word stagger. Scrolling drives the slider while the section is pinned; clicking a name in the index jumps to that project, and clicking the active slide opens the project detail view. A small label near the slider reads Who's behind the work, handing over to the about sequence.

## §7 About expansion

The about sequence begins on white. A heading asks Who's behind the work, and three stacked display lines read Carve it, Into, Memory, each word block-revealed. A portrait placeholder sits among the lines at modest size. As the visitor scrolls, the portrait expands: it grows to the full viewport width and to three times the viewport height while the display lines move apart and their colour flips from black to white as the image passes behind them, until the photograph placeholder fills the screen and the words sit on top of it. The whole expansion is scrubbed by scroll position with the long hop easing shaping its feel, and a subtle filter is applied to the image at the end of the expansion.

After the expansion, the biography text arrives in two blocks. The first is headed Who am I. and reads: Based in Portmere, focused on art direction and branding. As the former lead designer for Northlight, I drove the visual strategy that earned us a spot in a national new-frontier programme. Currently, as an independent designer, I partner with founders and startups, bridging the gap between idea and reality. The second is headed What drives me. and reads: Signature ideas, precise typography and meticulous composition. I embed myself in the brand culture and the people behind it, translating this essence into form that cannot be mistaken. A Make it Matter line closes the sequence at display size.

## §8 Areas of focus

A full-viewport black section lists the practice areas. A small grey label reads Areas of focus. Six enormous lines follow, each a single discipline, letters spaced for the block reveal: Strategy, Branding, Art Direction, Visual Design, Graphic Design, Interactive Design and Development. The list is longer than one screen of type, so lines roll through the viewport as the visitor scrolls, the centred line at full white and its neighbours dimmed toward #939393. No descriptions accompany the disciplines; the words alone fill the section.

## §9 Core values

The values section returns to white with black text, pulled up over the previous section by a negative margin so the two overlap during the handover. A small label reads Core Values. Three statements follow at fluid size between 1.75rem and 2.5rem, each introduced by a short heading word. Who. Made by people. Shaped for people. Brands are not explanations, they are history. Because you only get one chance to be remembered. Do not change the essence, change the way you present it. The text block sits left of centre, beginning near twenty percent of the viewport width, vertically centred, with generous space around it. Words reveal with the block device as the section enters and are swept away again as it leaves, scrubbed by scroll.

## §10 Footer

The footer is a full-viewport black section that begins clipped away entirely, its top edge at the bottom of the screen, pulled up over the values section, and unclips upward as the visitor reaches the end of the page. Inside, a large closing image placeholder and the name Tomas Reyland at display size anchor the composition. A Special Thanks label credits Studio Fern. A Socials row lists the abbreviated links Ig, In and Be. The final line reads Copyright 2026 Tomas Reyland. A scroll progress indicator in the corner fills as the footer reveal completes. There is no email address, no form and no back-to-top button.

## §11 Project detail view

Opening a project from the slider transitions to a detail view without a page reload. The clicked slide image flies from its slider position to the detail hero position, resizing over 1200ms, while the surrounding interface fades. The detail view opens with a small line reading Guiding your way, then the project name at display size with its number, for the first project Northlight No. 1. An introductory paragraph reads: I am an independent designer focused on branding and art direction. I have been building with my own startups for the past four years and now I am in the game for good. A metadata grid lists four labelled facts: Brand, Northlight. Role, Strategy, Art Direction, Visual Design. Location, Portmere. Year, 21–23. Below, a full-width project image placeholder, then a next-project footer headed with the following project's name and the words In every meaning, a Next label and the next index numeral, which transitions onward to that project when clicked. Returning to the index reverses the handoff.

## §8A Motion Table

Capture note: rendered motion was recorded in a real browser through load, scrolling, hovering and clicking Works, About and Reach out. Twenty-three genuine CSS transition events were recorded, all of them the 300ms opacity transition of the block-reveal words, plus one 1500ms opacity fade. The great majority of the choreography runs through a JavaScript animation library writing inline styles frame by frame, which a browser animation recorder does not surface as discrete events; those values are therefore taken from the script literals and labelled JS literal. Sources follow the trust order CDP rendered, then CSS measured, then JS literal. The custom hop ease is a cubic curve equivalent to cubic-bezier(0.9, 0, 0.1, 1). Power easings are the library's polynomial curves: power2 is quadratic, power3 cubic, power4 quartic, each in, out or in-out as named.

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|
| Page load | Preloader counter value and progress bar scaleX | 0 to 100; bar scaleX 0 to 1 | 1500ms, both together | power3.inOut | Not scroll-related; scroll locked during load | GSAP timeline; free alternative is the Web Animations API driving a counter and a transform | Counter skipped, hero shown at once | JS literal |
| Counter completes | Hero background clip path and image scale | Clip polygon collapsed to centre point, to a wide band; image scale 1.15 settling | 1250ms beginning at 2500ms in the master timeline | hop, cubic-bezier(0.9, 0, 0.1, 1) | Not scroll-related | GSAP with a custom ease; free alternative is CSS clip-path transition with the same curve | Image shown full-frame | JS literal |
| Hero entrance continues | Hero background clip path to full frame, image scale to 1, progress fill and fade | Band to full polygon; scale 1.15 to 1; progress scaleX to 1 then opacity to 0 | 1500ms beginning at 4000ms; progress fade 2000ms | hop | Not scroll-related | GSAP timeline; free alternative is sequenced CSS transitions | Static hero | JS literal |
| Hero entrance ends | Hero card clip path | Polygon closed at the bottom edge, to full rectangle | 1000ms beginning at 5250ms | hop | Not scroll-related | GSAP; free alternative is CSS clip-path transition | Card visible | JS literal |
| Hero entrance | Navigation and headline words, block reveal: dark block background, word opacity | Block fills behind word, letters appear, block dissolves to transparent | 250ms per phase, 8ms stagger per word, groups offset by 100ms | power2.inOut for the block, power2.out for the dissolve | Not scroll-related | GSAP with split word spans; free alternative is CSS keyframes with per-word delays | Words visible with no sweep | JS literal, CDP rendered for the paired 300ms opacity transition |
| Any block-reveal word | Word opacity transition | Opacity 0 to 1 | 300ms, no delay, twenty-three instances recorded | ease | Fires whenever its section or view enters | CSS transition on the word element; no library needed | Instant | CDP rendered |
| Manifesto scroll | Statement words block reveal; preview cards opacity | Words swept in line by line; previews opacity 0 to 1 | Words 300ms with 5ms stagger; previews 500ms at 1100ms into the sequence | power2.inOut and power2.out | Pinned section, scrubbed assembly then release | GSAP ScrollTrigger pinning; free alternative is CSS position sticky plus an intersection observer | Statement and previews static | JS literal |
| Slider change | Slide wrapper and inner image vertical position | Wrapper from 100 percent below to place; inner from minus 100 percent to place | 800ms | power2.inOut | Driven by scroll while pinned, or by index click | GSAP; free alternative is CSS transform transitions on wrapper and inner | Instant slide swap | JS literal |
| Slider change | Project title and index words block reveal | Outgoing swept away, incoming revealed | 300ms per word, 10ms stagger | power2.inOut | Paired with the slide wipe | GSAP split words; free alternative is CSS keyframes | Instant swap | JS literal |
| Slider index hover or change | Active index label opacity and scale | Opacity 0.35 and scale 1, to opacity 1 and scale 1.25 | 300ms | power2.out | Not scroll-related | GSAP; free alternative is a CSS transition | Instant | JS literal |
| Menu open and close | Overlay clip path; menu words block reveal | Polygon closed at top, to full rectangle; reverse on close after 200ms delay | 1250ms clip; words 400ms groups staggered 50ms | power4.inOut for the clip | Scroll locked while open | GSAP; free alternative is CSS clip-path transition | Overlay appears instantly | JS literal |
| About scroll | Portrait size and position; display lines position and colour | Modest portrait to 100vw wide and 320vh tall; lines part and flip black to white | 1500ms of timeline, scrubbed | hop | Scrubbed directly by scroll through the pinned sequence | GSAP ScrollTrigger scrub; free alternative is a scroll listener interpolating size and colour | Portrait shown at final size, lines white on it | JS literal |
| Values and biography scroll | Word block reveals in and out | Swept in on entry, swept out on exit | 100ms per phase with 2ms stagger on exit; 190ms to 250ms phases with 8ms stagger on entry | power2.inOut | Scrubbed by scroll, trigger at top ten percent of viewport | GSAP ScrollTrigger; free alternative is an intersection observer toggling classes | Text static and visible | JS literal |
| Project open | Slide image position and size handoff; detail sections opacity | Slider rectangle to detail hero rectangle; sections opacity 0 to 1 staggered 100ms | 1200ms handoff; 1000ms section fades | power4.inOut for the handoff, power3.out for fades | Scroll resets to top of detail view | GSAP flip-style tween; free alternative is the Web Animations API on a cloned element | Instant view change | JS literal |
| Project detail entrance | Hero image rise and scale; metadata words | From 100 percent below at scale 1.1 and transparent, to place at scale 1 opaque | 1500ms image; metadata groups offset 0ms, 100ms and 200ms | power4.out | Not scroll-related | GSAP; free alternative is CSS transitions | Static detail view | JS literal |
| Footer scroll | Footer clip path inset | Inset 100 percent from top, to inset 0 | Scrubbed across the final viewport of scroll | power3.inOut shaping | Scrubbed; footer pulled up over the values section | GSAP ScrollTrigger; free alternative is a scroll listener setting clip-path | Footer simply present | JS literal, CSS measured |
| Hover on cards and links | Transform on interactive surfaces | Resting, to shifted or scaled state | 1100ms | cubic-bezier(0.23, 1, 0.32, 1) | Not scroll-related | CSS transition; no library needed | Instant | CSS measured |
| Overlay and panel wipes | Clip path on panels | Closed polygon, to open polygon | 600ms | cubic-bezier(0.76, 0, 0.24, 1) | Not scroll-related | CSS transition; no library needed | Instant | CSS measured |
| Section background fade | Large section opacity | Opacity 0 to 1 | 1500ms | ease | On section entry | CSS transition; no library needed | Instant | CDP rendered, CSS measured |

Smooth scrolling uses an inertial scroller synchronised with the scroll-trigger system, so pinned sections, scrubs and the slider all share one smoothed scroll position. There is no spring physics, no cursor follower, no marquee and no autoplaying media. The outro sequence that hands from the slider to the about section is a long scrubbed timeline measured in abstract units rather than milliseconds: words exit across the first forty units, the portrait clip opens at unit forty, and text reveals follow from unit fifty, which the build should reproduce as proportions of that pinned scroll distance.

## Responsive

In a 390px by 844px phone viewport the hero headline renders at 96px with no horizontal overflow, the navigation collapses to the name and Menu button, and the full-screen menu overlay carries Works, About, Reach out and the social names. Breakpoints step the design down at 1000px, 900px, 850px, 768px, 600px and 430px: display clamps shrink the hero, about and project titles, the manifesto preview cards narrow, the slider index moves below the image, the values text block moves to the left edge with side padding, and the footer name wraps. The about expansion still grows the portrait to full width on mobile, with the display lines parting above and below it. Touch scrolling drives the same pinned sequences; the slider also responds to swipe. Nothing may scroll sideways at any width, and the mix-blend navigation must remain legible over both black and white sections.

## What does not exist

There is no contact form, no email address, no pricing, no services grid with descriptions, no testimonial, no client logo row, no blog, no search, no colour anywhere, no rounded corner, no pill button, no video, no audio, no map and no second language. The three projects are the entire work index; there is no archive page and no filtering.

## Build

Build one self-contained page with inline styles and scripts. Use a system grotesque sans stack approximating the specified face; do not load external fonts. Split display text into word and letter spans in script for the block reveals. Implement the master load timeline, pinned manifesto, slider, about expansion, values scrub and footer clip with a scroll-trigger library or an equivalent scroll listener plus sticky positioning, and smooth the scroll with an inertial scroller kept in sync with the triggers. Placeholder boxes carry labels naming the photograph they stand in for. Honour reduced-motion preferences by removing the preloader, sweeps, pinning and scrubbing while keeping every section readable in order.

## Verify

- A cold load counts 0 to 100 over 1500ms with the progress bar, then the hero clip opens in its two stages and the card arrives.
- Navigation reads Tomas Reyland, Works, About, Reach out with the commas, inverts over white sections, and collapses to a Menu overlay on a phone.
- The manifesto statement assembles word by word over three preview cards while pinned.
- The slider cycles Northlight, Matterfield and Lyrra with the paired 800ms wipe, index scaling and progress bar, and opens the detail view with the 1200ms image handoff.
- The about portrait expands to full width and triple viewport height while Carve it, Into, Memory part and flip to white.
- Focus lines, core values and the clipped footer reveal all run with the table timings, and a 390px viewport shows the 96px hero headline with no sideways scrolling.
- The build contains no colour beyond the five greys, no rounded corners, no external assets and no real names or places.
