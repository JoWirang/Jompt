---
title: by CORVID
sourceUrl: https://www.byraven.com/
siteType: Music, Film & Entertainment
author: agot
tags: music agency, cinematic, video, gsap, dark
---

# by CORVID

## Role

You are a senior creative developer rebuilding the homepage of a fictional
international music agency as a self-contained website. You work from measured
values: CSS transitions dissected from the stylesheet, scripted tween literals
grepped from the custom code, and rendered animation events captured from the
live page. Where this specification gives a number, use that number. Where it
says a value was not recorded, pick a restrained equivalent and stay
consistent. Never present an invented value as measured.

## Goal

Build the homepage for by CORVID, a fictional international music agency that
composes bold, cinematic scores for brands, agencies, and game studios. The
page is dark, loud, and type-led: a fixed pill navigation, a full-screen video
hero with an enormous condensed headline, an about statement, a trusted-by
logo marquee, a manifesto line, four featured projects with autoplaying muted
video and audio players, a five-item services accordion, a recognition list
of eight award entries presented as depth tiles, and a footer with oversized
navigation. Every brand, client, project, award, and person named here is
fictional; write the copy as given and invent nothing resembling a real
company, game, broadcaster, or tournament.

## Rules

- Dark theme throughout. Background is near-black, text is off-white, and
  colour comes from project video. There is no light mode and no theme
  toggle.
- The scrollbar is hidden in every engine while scrolling itself stays fully
  functional; smooth scrolling is provided by a Lenis-style inertia scroller
  with lerp 0.165.
- All five background videos are muted, looping, inline, and lazy: they load
  through an HLS-style streaming player with a poster placeholder, autoplay
  only while in view, and pause off screen. In this rebuild each video is a
  labelled placeholder surface with a play affordance and a caption naming the
  footage, for example "Placeholder video: slow aerial shot over a stadium at
  dusk". Never use real campaign footage or real logos.
- Person photographs, if any appear in award tiles, are labelled placeholder
  boxes. Client logos in the marquee are fictional wordmarks set in type, not
  image files.
- No currency symbols, no prices, no literal currency codes anywhere.
- The only email is hello@bycorvid.example and it must appear mid-sentence or
  inside a labelled row, never as the final token of a sentence. No telephone
  numbers at all.
- Honour prefers-reduced-motion: the custom code checks the media query, so
  the rebuild must too. Under reduced motion, stop the marquee, disable
  parallax and split-text reveals, show final states immediately, and do not
  autoplay video.
- Page transitions between home, projects, about, and contact use a
  Barba-style container swap in the original; this specification covers the
  homepage only, but nav links must exist and the page-load intro must run
  once on arrival.

# Replica Specification

## §1 Palette and type

Palette, from the design-token variables in the stylesheet:

- Not-black `#0b0a0c` — page background and primary dark surface.
- Light `#f5f5f5` — primary text, button backgrounds, selection background.
- Dark slate `#384044` — secondary panels and muted surfaces.
- Mid grey `#c3c3c3` — toggle tracks, hairlines, secondary text on dark.
- White at ten percent opacity, written `#ffffff1a` — glassy overlays and
  blur backdrops over video.
- Light at fifty percent, `#f5f5f580` — inactive toggle states.

Selection is light background with not-black text. Focus rings were not
recorded; use a 2-pixel light outline offset by 3 pixels.

Type system:

- Display: a condensed grotesque in the Founders Grotesk Condensed family,
  Arial fallback, weights light 300 through semi-bold 600. Headlines are
  uppercase or sentence case with tight leading.
- Body: Roboto, weights 300, 400, 500, 600, and 700, loaded as a webfont.
- Hero headline size is fluid: clamp(3.75rem, 1.9619rem + 7.4503vw, 15rem),
  with a mobile rule of min(13vw, 13.75rem). Rendered capture at 390 pixels
  wide measured the H1 at 50.7 pixels, with no horizontal overflow.
- Award text is clamp(0.875rem, 0.7739rem + 0.4213vw, 1.25rem). List-view
  project titles are clamp(1.5rem, 1.0714rem + 1.7857vw, 3rem).
- Caps labels use letter-spacing around 0.08em at 1rem; body copy is 1rem to
  1.25rem with line-height 1.5.
- Site maximum width is 113rem. Spacing tokens run in quarter-rem steps:
  0.2, 0.375, 0.5, 0.625, 0.875, 1, 1.25, 1.5, 2, 2.5, 4, 6, and 8rem.
- Button radius is 0.625rem and toggle radius 0.375rem; cards and media use
  larger radii up to 1rem and full circles for icon discs.

## Page-load intro

On arrival the page wrapper, header text, and footer navigation start at
opacity 0, set in the custom stylesheet to prevent a flash of unstyled
content, and a centred logo mark is shown in a pageload wrapper. The intro
then reveals the hero: eyebrow, headline lines split into masked lines, words,
and characters with 0.1em of vertical mask padding compensated by negative
margin so descenders are never clipped, the overlay fading, and the
navigation sliding in. Split-text reveal values in the custom code cluster
around duration 400 milliseconds with stagger amounts of 150 to 600
milliseconds; the exact per-element intro timeline was not captured as
rendered events because scripted GSAP tweens do not surface as CSS or Web
Animations events. Implement: logo mark scales and fades over 600
milliseconds with expo.inOut, headline characters rise 110 percent to 0 over
800 milliseconds with expo.out and a total stagger amount of 600 milliseconds,
eyebrow and nav fade over 400 milliseconds with power2.out delayed 200
milliseconds. History scroll restoration is manual; the page always starts at
the top.

## Fixed navigation

The navigation is a fixed bar: logo at the left, links home, projects, about,
and contact, with the current page marked. Link text sits in a wrapper that
rolls on hover. Nav links transition all properties over 200 milliseconds
with cubic-bezier(0.645, 0.045, 0.355, 1), measured from the stylesheet.
Primary buttons transition all properties over 350 milliseconds with the same
curve; rendered capture confirmed this on the live page, recording filter and
opacity transitions of exactly 350 milliseconds with
cubic-bezier(0.645, 0.045, 0.355, 1) on the main button component dozens of
times during load and scroll, plus width transitions of 200 milliseconds with
the default ease on the project progress counters. Button hover inverts
background and text between light and not-black and applies a slight filter
shift. On mobile the bar collapses to logo plus a menu button; the menu
overlay behaviour was not recorded in detail, so implement a full-screen
not-black overlay with the four links at display size, fading over 400
milliseconds with cubic-bezier(0.625, 0.05, 0, 1).

## Hero

The hero is a full-viewport section with a background video at 1920 by 1080,
muted and inline, under a dark overlay. An eyebrow in caps reads
"international music agency". The H1 reads "Music for the world's biggest
campaigns." set in the condensed display face at the fluid size above, left
aligned, occupying most of the width. A progress navigation for the featured
projects appears at the side once scrolling begins: four counters that expand
in width over 200 milliseconds with the default ease when their project is
active, confirmed by rendered capture. The hero video placeholder caption
reads "Placeholder video: cinematic montage of stadium lights, studio
sessions, and city night drives". Parallax: the hero media translates slower
than scroll with a scrubbed tween; scrub values in the code are mostly 0.3
seconds of smoothing, with one 0.2 and one true. Use scrub 0.3 for media
parallax throughout.

## About statement

Below the hero, an about section carries one paragraph in large body type:
"by CORVID is an international music agency creating bold, cinematic music for
the world's leading brands, agencies and game studios. Our small in-house
team of composers brings years of experience, instinct and a lot of heart to
every score." A "read more" button links to the about page. The paragraph
reveals by masked lines on scroll entry, starting when the block top reaches
60 percent of the viewport, duration 400 milliseconds, stagger amount 150
milliseconds, easing power2.out; these are the modal scripted values in the
custom code, where 400 milliseconds is by far the most frequent duration and
power2.out the most frequent easing.

## Trusted-by marquee

An eyebrow reads "trusted by". Beneath it, three marquee rows of fictional
client wordmarks scroll horizontally, alternating direction: row one moves
right at speed 25 with scroll-linked speed 20, row two moves left, row three
moves right, each row duplicated three times for a seamless loop, with fade
masks at both edges. Wordmarks are fictional names set in varied type styles:
Fernway Motors, Orbital Games, Alto Air, Thistledown and Co, Vaultline Bank,
Ferroline, Vita Health, Astral Studios, Duralume Energy, Fernway, Alto
Hotels, and Northhaven Rail. Treat this as the fixed fictional roster for
the page. Marquee speed responds to scroll velocity and direction, easing back to
base speed; under reduced motion the rows are static. Exact velocity mapping
was not recorded; implement base speeds as given with a scroll-velocity
multiplier capped at three times base.

## Manifesto and featured projects

A manifesto block sets two lines at display size: "our sound isn't subtle,"
and "it cuts through the noise." The lines reveal with a scrubbed or
triggered masked rise; use trigger start "top 85%" and duration 600
milliseconds with power3.out.

Four featured projects follow, each a full-width item with a video area, a
title, a client name, and a one or two sentence description, linking to a
project page. The fictional set: "Small Car, Big Noise" for Fernway Motors, custom
music and sound for the global launch campaign of a compact electric car;
"Vengeance" for Orbital Games, the soundtrack for a hero cinematic in a
fictional arena game, with copy inviting the visitor to turn up the volume;
"Umbra" for Alto Air, a futuristic soundscape merging organic and
electronic elements for a European launch film; and "Summer of Football" for
the fictional Continental Cup and retailer partner named
Voltmarkt, a pumped-up soundtrack with custom vocals by a fictional singer
named Nina Sorel. Each project video is a muted HLS placeholder with parallax
trigger attributes, and each carries an audio player: a waveform surface with
play and pause, a timeline handle that transitions transform over 150
milliseconds with ease-in-out, and interface chrome that fades over 600
milliseconds with cubic-bezier(0.625, 0.05, 0, 1). Player placeholder,
dark overlay, play-pause, and loading states crossfade opacity and visibility
over 300 milliseconds linear, measured from the custom stylesheet. Project
titles in list contexts transition over 300 milliseconds with
cubic-bezier(0.645, 0.045, 0.355, 1). The side progress counters track which
project is centred, expanding the active counter width over 200 milliseconds.

## Services accordion

An eyebrow reads "services". Five accordion items, numbered 01 to 05, each
with a title and a paragraph: original music, about blending genres and
syncing to picture from first cue to final frame; music production, about
cinema-ready impact; sonic branding, about translating brand identity into a
sonic language; sound design, about injecting energy and realism into every
frame, with the word "feel" emphasised on its own line in the original copy
rhythm; and post production, about mix polish and broadcast readiness. All
five start closed. Opening an item animates the info wrapper's
grid-template-rows from 0fr to 1fr over 400 milliseconds with
cubic-bezier(0.625, 0.05, 0, 1), fades the text opacity over the same 400
milliseconds and curve, and rotates the item icon over 400 milliseconds with
the same curve; siblings close when one opens. These three transitions are
measured from the custom stylesheet and are the signature accordion motion of
the site. The custom easing cubic-bezier(0.625, 0.05, 0, 1) is also registered
in script as a named ease, so CSS and scripted motion share one curve; reuse
it for every accordion, tooltip, and interface fade.

## Recognition

An eyebrow reads "recognition". Eight award entries are presented as depth
tiles: cards that tilt in three dimensions toward the pointer, with the inner
card transitioning transform over 400 milliseconds with
cubic-bezier(0.35, 1.5, 0.6, 1), a springy overshoot curve measured from the
custom stylesheet; there are no stiffness or damping parameters anywhere in
the code, so do not implement true spring physics. Two entries are marked
winner and six nominee, shown with a filled or outline badge. The fictional
entries: winner 2021, One To Watch, best radio and podcast imaging; winner
2018, Marshland Reserve, best original music in advertising; nominee 2018,
Rekindle Festival, best original music in a trailer; nominee 2019, Young
Founders Partners, best original music in advertising; nominee 2025, Arena
Champions Series, best original composition experience; nominee 2026,
Toyland Fifty, best commercial film music; nominee 2024, Women's Continental
Cup, best original composition in advertising; nominee 2024, The Flood Line,
best original music in a trailer. Each tile shows year, project, and category,
with a cover-image placeholder and an overlay that fades on hover. Tiles
reveal in a staggered queue on scroll entry with stagger 100 to 200
milliseconds, consistent with the queued-reveal attributes in the markup.

## Footer

The footer repeats the navigation at oversized display size — Home, projects,
about, contact — each link rolling or filling on hover over 350 milliseconds
with cubic-bezier(0.645, 0.045, 0.355, 1). A bottom row carries "all rights
reserved", a credit link reading
"studio forma" pointing to https://studioforma.example
mid-row, and the word "website". Add a contact line inviting briefs at
hello@bycorvid.example inside the sentence so the address is never
sentence-final. Footer text starts at opacity 0 before the intro completes,
per the anti-flash rule.

## §8A Motion Table

| Trigger | Element / property | From → To | Duration / delay / stagger ms | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| Page load | Page wrapper, header, footer nav, opacity | 0 → 1 | 400 / 200 / none | power2.out | CSS measured start state; JS literal values |
| Page load | Hero headline characters, translateY | 110% → 0 | 800 / 0 / amount 600 | expo.out | JS literal census; exact intro not recorded |
| Hover | Nav link, all properties | resting → rolled/inverted | 200 / 0 / none | cubic-bezier(0.645, 0.045, 0.355, 1) | CSS measured |
| Hover | Main button, filter and opacity | resting → inverted | 350 / 0 / none | cubic-bezier(0.645, 0.045, 0.355, 1) | CDP rendered, 51 events |
| Scroll | Progress counter, width | collapsed → expanded when active | 200 / 0 / none | default ease | CDP rendered, 7 events |
| Scroll | Hero and project media, translateY parallax | offset → offset, scrubbed | scrub smoothing 300 | none, linear scrub | JS literal |
| Scroll enter | About paragraph lines, translateY and opacity | 100%, 0 → 0, 1 | 400 / 0 / amount 150 | power2.out | JS literal census |
| Continuous | Logo marquee rows, translateX | loop, alternating direction | speed 25, scroll speed 20 | linear | Markup attributes |
| Hover | Project title, all properties | resting → highlighted | 300 / 0 / none | cubic-bezier(0.645, 0.045, 0.355, 1) | CSS measured |
| Player state | Player placeholder and chrome, opacity and visibility | hidden → shown | 300 / 0 / none | linear | CSS measured |
| Player hover | Player interface, all properties | resting → shown | 600 / 0 / none | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Drag | Timeline handle, transform | position follows pointer | 150 / 0 / none | ease-in-out | CSS measured |
| Click | Accordion wrapper, grid-template-rows | 0fr → 1fr | 400 / 0 / none | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Click | Accordion text, opacity | 0 → 1 | 400 / 0 / none | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Click | Accordion icon, transform rotate | 0deg → rotated | 400 / 0 / none | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Pointer move | Award depth tile card, transform | flat → tilted toward pointer | 400 / 0 / none | cubic-bezier(0.35, 1.5, 0.6, 1) | CSS measured |
| Scroll enter | Award tiles, translateY and opacity | 40px, 0 → 0, 1 | 600 / 0 / 100–200 | power2.out | JS literal census |
| Layout toggle, projects page pattern | Project card clip-path | grid → list geometry | 650 / 0 / none | cubic-bezier(0.76, 0, 0.24, 1) | CSS measured token |
| Hover | Tooltip, all properties and inner transform | hidden → shown | 400 / 0 / none | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |

Scripted values census from the custom code, for any additional tween:
durations cluster at 400 milliseconds most often, then 200, 600, 100, 300,
250, 1000, and 1200; easings cluster at power2.out, sine.inOut, expo.in,
sine.in, sine.out, power2.in, power1.inOut, and power1.in, with named custom
eases equivalent to cubic-bezier(0.625, 0.05, 0, 1) and an expo.inOut curve
through control points 0.87, 0 and 0.13, 1; staggers are 50, 100, or 200
milliseconds per item or total amounts of 150, 600, or 1000 milliseconds;
scroll triggers start most often at "top center", then "top bottom", "top
60%", "top 90%", "top 85%", "top 30%", and "bottom 95%". Smooth scroll lerp
is 0.165. Libraries present: GSAP with SplitText, ScrollTrigger, Flip,
Draggable with Inertia, CustomEase, MotionPath, ScrollTo, and DrawSVG
registered, plus Lenis, Barba page transitions, HLS video, and a waveform
audio player. Free equivalents: GSAP's free core plus ScrollTrigger covers
most motion; split text can be done with a small hand-rolled splitter;
Lenis is open source; HLS can be native video with poster placeholders.

## Responsive

Breakpoints measured in the stylesheet: max-width 991, 767, and 479 pixels,
plus a min-width 768 rule and a hover-capable pointer query. At 991 and below
the projects grid pattern drops from three columns to two; at 767 and below
the progress list becomes a vertical column capped at 600 pixels tall with
its own scroll, counters fade opacity over 200 milliseconds, the hero
headline uses min(13vw, 13.75rem), services stack full width, and award tiles
form a single column with tilt disabled on touch. Rendered capture at 390 by
844 pixels measured the H1 at 50.7 pixels, body scroll height 7913 pixels,
and no horizontal overflow; match that. Marquee rows keep scrolling on mobile
at reduced speed unless reduced motion is set. Tap targets are at least 44
pixels.

## What does not exist

No light theme or theme toggle. No shop, prices, or booking form on the
homepage; contact is a separate page. No blog or news section. No audio
autoplay with sound; all video is muted and audio players start only on user
action. No testimonials, statistics counters, or team grid on the homepage.
No search. No cookie banner was recorded. The projects-page grid and list
layout toggle exists in the shared stylesheet and script but is not part of
the homepage; its 650-millisecond clip-path token is recorded in the motion
table only as a shared pattern. No spring physics parameters exist anywhere;
the overshoot tile curve is a cubic-bezier, not a spring.

## Build

Build with semantic HTML, one stylesheet carrying the design tokens above,
and JavaScript modules for smooth scroll, split-text reveals, marquee,
accordion, depth tiles, progress counters, and lazy video placeholders. Keep
the anti-flash rule: wrapper, header text, and footer navigation start at
opacity 0 only when script is present to reveal them, so no-script visitors
still see the page. Generate the four projects, five services, eight awards,
and marquee roster from data arrays so counts stay consistent. Lazy-load video
placeholders with an intersection observer, preload metadata only, and pause
anything off screen. The original loads roughly twenty script and style
assets including a full GSAP plugin set; the rebuild should ship only what
the homepage uses. Ensure the page is fully readable if video fails: poster
placeholders carry captions and titles never depend on footage.

## Verify

Load the page and confirm the intro runs once, starting at the top, with no
flash of unstyled content. Hover nav links and buttons and confirm 200 and
350 millisecond transitions with cubic-bezier(0.645, 0.045, 0.355, 1). Scroll
through the projects and confirm the side counters expand over 200
milliseconds and media parallax scrubs smoothly. Open each services item and
confirm grid rows, text opacity, and icon rotation all run 400 milliseconds
with cubic-bezier(0.625, 0.05, 0, 1) and siblings close. Tilt award tiles and
confirm the 400-millisecond overshoot curve. Check the marquee alternates
direction, reacts to scroll, and stops under reduced motion. Resize to 390 by
844 and confirm the H1 near 50.7 pixels with no horizontal overflow. Enable
reduced motion and confirm no autoplay, no marquee movement, and immediate
final states. Finally, search the built files for any real brand, client,
game, tournament, or person name from the source site and confirm zero
matches outside the source URL in this prompt header.
