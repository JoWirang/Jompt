---
title: Alderwick — A Different Kind of Digital Product Studio
sourceUrl: https://format-3.co/
siteType: Agency & Studio
author: agot
tags: product studio, dark theme, case studies, awards, editorial type
---

# Alderwick — A Different Kind of Digital Product Studio

## Role

You are a senior front-end designer and creative developer building a complete one-page marketing site for a fictional independent digital product studio. You care about near-black surfaces, wide display typography, hairline grids, award marquees, clip-path menu reveals, and a disciplined motion-token system. Every name, project, person, place, figure, quote, and contact detail below is fictional placeholder content invented for this build. Photographs and film are labelled placeholders, never real client material.

## Goal

Create a long scrolling homepage that opens with a full-viewport hero and showreel placeholder, a services index of four offers, three featured case studies with outcome figures, an about statement, an awards grid with a marquee, a client-review carousel, an insights list, a contact call to action with city clocks, and a footer with two fictional office addresses. A fixed header carries the wordmark, four navigation triggers with rich dropdown panels, a contact link, and a book-a-call button. Motion follows measured tokens: 1100ms blur-rise reveals, 200ms fast hovers, 300ms base transitions, 420ms morphs, 440ms panel opens, and 700ms navigation slides, all on expo-out easing unless a row says otherwise.

## Rules

- Use only the fictional brand, projects, people, places, figures, and copy written in this prompt.
- Media are labelled placeholders with captions and aspect ratios; never hotlink real imagery or film.
- Write in confident, plain English. Figures and awards are fictional sample content.
- Use the motion tokens in the motion table; do not invent new durations for standard interactions.
- Every interactive element is keyboard reachable with a visible focus ring and an accessible name.
- Respect reduced-motion preferences: reveals, marquee, parallax, and page-cover transitions must all have calm fallbacks.
- Do not add a shop, pricing table, map embed, live chat, or social feed.
- Contact may use hello@alderwick.example inside a sentence or button label, and that address must never be the final token of a sentence.
- Amounts, if ever needed, are written in words; this page needs none.
- The build is self-contained with no external accounts, keys, or private assets.

# Replica Specification

## §1 Palette and type

The page ground is pure black #000000 with surface #0D0D0D, raised surface #141414, and deeper greys #070707, #191919, and #0A0A0C. Text is white #FFFFFF at full strength with stepped opacities for secondary copy, plus greys #E6E6E6, #F2F2F2, #444444, #8F8F96, #E9E9EC, #6B6B72, #1A1A1F, and #8A8A92. Accents are violet #5553E2, bright purple #8A38F5, deep purple #130F2A, leaf green #A4E253, signal orange #F43D06, warm yellow #FFD200, and pink #E25380, with wash colours #C1444D, #884C9B, and #241E2E behind imagery placeholders. Orange is the highlight wash; green marks online status dots; violet and purple wash case-study placeholders. Body text stays white or grey, never accent.

Typography uses a wide grotesque for display and numerals with a standard grotesque for body and labels; a free pairing in the same spirit is a wide sans display face with a neutral sans. Display sizes follow a token scale: 32px, 40px, 48px, 64px, and 88px at desktop measure, line-height 1.1, letter spacing minus 0.04em. Headlines run 22px to 32px, body 12px to 16px, labels and eyebrows 14px to 16px uppercase. Giant numerals reach 222px, 358px, and 600px token sizes for the awards and footer moments, line-height 0.9. A fluid unit scales type and spacing with viewport width so the layout breathes between 861px and 1439px, then settles.

Layout is a hairline grid: one-pixel rules in white at low opacity separate header, sections, award cells, and footer columns. The main breakpoint is 860px; below it navigation collapses to a menu button and grids stack. Secondary breakpoints sit at 389px, 699px, 720px, 760px, 960px, 1100px, and 1439px. Hover styles apply only under hover-capable, fine-pointer media queries.

## §2 Header and dropdown panels

The fixed header holds the wordmark at left, four triggers labelled Services, Work, Studio, and Sectors, then Contact, a Book a call pill button, and a Menu button on small screens. Each trigger opens a full-width dropdown panel with clip-path reveal: open over 440ms with cubic-bezier(0.32, 0.72, 0, 1), close over 240ms expo-out, height morphing over 420ms with cubic-bezier(0.65, 0, 0.35, 1). Panel content is fictional: services list four offers plus capabilities and partner types; work lists case studies, process, reviews, laboratory, and clients with a featured project; sectors list six industries; studio lists about, events, insights, and questions with three fictional event rows. Links inside panels nudge on hover over 200ms, arrows translate over 220ms to 300ms expo-out, and underline highlights sweep background-size over 200ms out and 300ms in. The header itself slides with padding-top and translate transitions over 700ms when it hides and returns on scroll. A hand-drawn scribble underline animates clip-path over 900ms after a 450ms delay on the active trigger. Escape closes panels and returns focus.

## §3 Hero

The hero fills the viewport on black. A huge two-line statement reads "A different kind of digital studio" in wide display type, revealed word by word with the standard blur-rise: opacity 0, blur 8px, translateY(24px) to sharp rest over 1100ms expo-out, delays stepping from about 350ms for the wordmark through 450ms, 510ms, 570ms, 630ms, 690ms, and 780ms for triggers and the call button, then 800ms and 860ms for hero columns, 1200ms for a rating badge, and 1270ms for the subheading. The subheading states that one senior team designs and builds websites, apps, platforms, and applied-intelligence products. A full-screen showreel placeholder with a Full screen control sits behind or below the type, labelled as placeholder film, muted, looping, pausing under reduced motion. A row of five fictional award wordmarks appears as text placeholders fading in with the logo marquee delay near 1600ms.

## §4 Services index

A section headed "What we do" opens with a paragraph about clarity for ambitious products, a See all services link, and four large rows: Websites, Mobile apps, Platforms, and Applied-intelligence products, each with a one-line description and an arrow. Rows are hairline separated, headlines at display size, and hover shifts the arrow and washes the row background over 200ms to 300ms. Rows reveal on scroll with 1100ms blur-rise and 120ms sequence stagger. A mobile drawer variant of the services list uses clip-path over 480ms with the drawer curve cubic-bezier(0.32, 0.72, 0, 1).

## §5 Case studies

Three featured projects appear as large cards with labelled image or film placeholders, sector and discipline tags, a headline, a paragraph, and two outcome figures each. Fictional projects: an energy control portal with reduced cognitive load and faster reaction figures, a cinematic story-world site with an awards count, and a software transparency layer with funding-stage and roadmap figures. Figures count up over 1600ms. Cards reveal with 1100ms blur-rise, image placeholders scale from 1.3 toward rest over 1800ms zoom duration or scale 1.04 on hover over 900ms image duration. A closing line reads "Curiosity starts the work. Craft finishes it." with a See the work button.

## §6 About and awards

A "Who we are" section states that big agencies sell a team while this studio is the team, with two short paragraphs about senior people and shared commitment, a Meet the studio link, and a giant numeral for the fictional awards count. The awards grid lists thirteen fictional award names as text cells with a marquee track translating minus fifty percent over 70000ms linear infinite, pausing on hover and under reduced motion. Award logos fade opacity over 200ms expo-out on hover. A status dot pulses with a 2400ms ease-out ring. Pin markers pop in over 550ms with cubic-bezier(0.34, 1.56, 0.64, 1) and a soft ping ring over 2600ms.

## §7 Reviews carousel

A Client reviews heading with a fictional count introduces a carousel of quote cards: a large quote, reviewer initials in a circle, a fictional name and role, and outcome chips such as launch timeline and rating. Controls show position as 01 of 06 with previous and next buttons and a Read the case study link. Slides crossfade and translate over 600ms to 900ms expo-out; autoplay, if used, pauses on hover, focus, and reduced motion. An All reviews link sits at the section head.

## §8 Insights

An Insights heading with a fictional count lists four article rows with category, date, headline, summary, and arrow. Fictional topics: craft in an age of generated sameness, the experience edge in entertainment platforms, the future of automotive relationships, and a runtime rewrite nobody should notice. Rows reveal with 120ms stagger; hover nudges the arrow over 220ms and sweeps an underline highlight. An All insights link closes the section.

## §9 Contact call to action and clocks

A section headed "Bring the ambition. We will bring the team." pairs a portrait placeholder captioned as a fictional post-launch moment with a Start a project button. Below, five fictional city clocks list invented city names with live local times ticking each second; the clock strip glides over 48000ms linear in its marquee variant and a ticking strip translates over 60000ms linear. A book-a-call panel offers two fictional hosts and an intro-call option, opening as a drawer with 480ms clip-path. Availability dots use the green pulse from the awards section.

## §10 Footer

The footer opens with "Every detail is a decision. Make sure it is the right one." in display type, a short studio description, Book an intro and Send email actions using hello@alderwick.example inside the sentence flow, then two fictional office blocks with invented street addresses in invented towns and Get directions links. Social links are text only. Footer columns reveal with 1100ms blur-rise at delays from 1300ms to 1860ms in 60ms to 80ms steps as captured. A giant wordmark numeral or letterform may close the page at token size 358px.

## §8A Motion Table

Source labels: CDP means rendered events captured in a headless browser session; CSS means measured in the stylesheet including its motion tokens; JS means literal values in scripts. Rendered capture found 121 genuine site-motion events on the commit plus media-block variant; no consent, loader, or player-chrome artefacts are counted. Declared reveal easing is expo-out cubic-bezier(0.16, 1, 0.3, 1) in the stylesheet, while the capture reports the reveal animation easing as linear; build with the declared expo-out curve and treat the linear reading as a capture artefact. Mobile capture could not read the hero size because media blocking removed assets, so mobile values below come from stylesheet media queries.

Motion tokens measured: fast 200ms, base 300ms, reveal 1100ms, surface 1300ms, zoom 1800ms, count 1600ms, page cover 420ms, page lift 750ms, page hold 250ms, navigation slide 700ms, morph 420ms, image 900ms, press 120ms. Staggers: items 60ms, words 30ms, sequence 120ms, cards 300ms, after-surface 200ms. Distances: rise 24px, blur 8px, zoom scale 1.3, hover scale 1.04. Easings: expo-out cubic-bezier(0.16, 1, 0.3, 1), expo in-out cubic-bezier(0.87, 0, 0.13, 1), morph cubic-bezier(0.65, 0, 0.35, 1), reveal and drawer cubic-bezier(0.32, 0.72, 0, 1), highlight cubic-bezier(0.3, 1.15, 0.5, 1), page-away cubic-bezier(0.2, 0.6, 0.35, 1), page-fade cubic-bezier(0.5, 0, 0.9, 0.5).

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Wordmark, triggers, call button reveal, opacity blur transform | opacity 0, blur 8px, translateY(24px) to rest | 1100ms, delays 350ms to 780ms | Declared expo-out, rendered linear | Once at top | CSS keyframes; free alternative WAAPI | Instant | CDP |
| 2 | Page load | Hero columns, badge, subheading reveal | Same blur-rise | 1100ms, delays 800ms, 860ms, 1200ms, 1270ms | Declared expo-out, rendered linear | Once | CSS keyframes | Instant | CDP |
| 3 | Scroll into view | Section blocks reveal | Same blur-rise | 1100ms, sequence stagger 120ms, delays to 1860ms in footer | Declared expo-out, rendered linear | Intersection trigger, once | CSS keyframes plus observer; free alternative GSAP ScrollTrigger | Instant | CDP |
| 4 | Scroll into view | Delayed reveal variant | Same blur-rise | 1100ms, extra 250ms plus per-item stagger | Expo-out | Once | CSS keyframes | Instant | CSS |
| 5 | Load | Awards marquee track, transform | translate3d(0,0,0) to translate3d(-50%,0,0) | 70000ms infinite | Linear | Continuous, pauses on hover | CSS keyframes | Static row | CDP |
| 6 | Hover | Arrows, transform | rest to nudged | 200ms | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transition | Instant | CDP |
| 7 | Hover | Award logos, opacity | dim to full | 200ms | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transition | Instant | CDP |
| 8 | Scroll | Header padding-top slide | expanded to compact | 700ms | Expo-out in, morph out | On scroll direction | CSS transition | Instant | CDP |
| 9 | Menu trigger | Dropdown panel clip-path open | clipped shut to open | 440ms open, 240ms close | cubic-bezier(0.32, 0.72, 0, 1) open, expo-out close | Fixed header | CSS transition | Instant panel | CSS |
| 10 | Menu trigger | Panel height morph | previous height to new height | 420ms | cubic-bezier(0.65, 0, 0.35, 1) | Fixed header | CSS transition | Instant | CSS |
| 11 | Mobile menu | Drawer clip-path | shut to open | 480ms | cubic-bezier(0.32, 0.72, 0, 1) | Overlay | CSS transition | Instant | CSS |
| 12 | Hover | Link underline highlight, background-size | 0 percent to full | 200ms out, 300ms in | Expo-out | None | CSS transition | Instant underline | CSS |
| 13 | Hover | Image placeholder, transform scale | 1 to 1.04 | 900ms | Expo-out | None | CSS transition | No scale | CSS |
| 14 | Scroll into view | Image zoom settle, transform scale | 1.3 to 1 | 1800ms | Expo-out | Once | GSAP; free alternative WAAPI | Rest scale | CSS |
| 15 | Scroll into view | Outcome figures, count | 0 to final figure | 1600ms | Expo-out | Once | GSAP; free alternative requestAnimationFrame counter | Final figure shown | CSS |
| 16 | Page transition | Cover panel, clip-path and opacity | cover in 420ms, hold 250ms, lift 750ms | 420ms, 250ms, 750ms | Page-away and page-fade curves | Route change | GSAP; free alternative WAAPI | Instant swap | CSS |
| 17 | Status dot | Pulse ring, box-shadow | 0 ring to 7px ring fading out | 2400ms infinite | Ease-out | Continuous | CSS keyframes | Static dot | CSS |
| 18 | Map pin | Pin pop, scale | 0 to 1 | 550ms | cubic-bezier(0.34, 1.56, 0.64, 1) | On reveal | CSS keyframes | Static pin | CSS |
| 19 | Map pin | Ping ring, opacity and scale | opacity 0.8 scale 1 to opacity 0 scale 3.2 | 2600ms infinite | Expo-out | Continuous | CSS keyframes | No ping | CSS |
| 20 | Active trigger | Scribble underline, clip-path | inset full to inset 0 | 900ms, 450ms delay | Expo-out | Once | CSS keyframes | Static underline | CSS |
| 21 | Clocks strip | Glide, transform | 0 to minus 50 percent | 48000ms infinite | Linear | Continuous | CSS keyframes | Static list | CSS |
| 22 | Ticker strip | Translate | 0 to calc(-50% - 8px) | 60000ms infinite | Linear | Continuous | CSS keyframes | Static | CSS |
| 23 | Wave badge | Rotate wave | 0deg to minus 16deg to 12deg to minus 10deg to 0 | 900ms, two iterations | Morph curve | On reveal | CSS keyframes | No wave | CSS |
| 24 | Blink caret | Opacity blink | 1 to 0 at midpoint | 1000ms infinite | Steps(1) | Continuous | CSS keyframes | Steady caret | CSS |
| 25 | Press | Buttons, transform | rest to pressed | 120ms | Expo-out | None | CSS transition | Instant | CSS |
| 26 | Scripted scenes | GSAP tweens, transform and opacity | scene dependent | Common 200ms, 300ms, 500ms, 600ms, 900ms, 1100ms, 1200ms | expo.out most common, then power3.out, power2.in, expo.inOut | ScrollTrigger scenes | GSAP plus ScrollTrigger; free alternative WAAPI plus observer | Skip scenes, show end state | JS |
| 27 | Scripted scenes | GSAP staggers | grouped rise | 20ms, 30ms, 35ms, 45ms, 50ms, 60ms, 80ms, 100ms, 120ms, 150ms, 200ms | Scene easing | ScrollTrigger | GSAP; free alternative WAAPI delays | No stagger | JS |
| 28 | Scrim | Overlay scrim, opacity | 0 to 1 | 300ms token | Ease | Overlay | CSS transition | Instant | CSS |
| 29 | Accordion rows | Grid rows morph | 0fr to 1fr | 420ms | Morph curve | In place | CSS transition | Instant | CSS |
| 30 | Glow badge | Opacity glow | 0.08 to 0.5 alternate | 1600ms infinite alternate | Ease-in-out | Continuous | CSS keyframes | Static glow | CSS |

Script libraries measured: GSAP with ScrollTrigger drives scene tweens, Lenis provides smooth scrolling, and IntersectionObserver triggers reveals. Script easing literals include expo.out, power3.out, power2.in, expo.inOut, power2.out, sine.inOut, back.out variants, and elastic.out variants for playful badges. The stylesheet carries 29 reduced-motion blocks that disable reveals, marquee, and transitions; mirror that coverage. Source maps were referenced by three script chunks; the build must not depend on them.

## Responsive

Below 860px the header collapses to wordmark, book-a-call, and menu button; dropdowns become a drawer; services rows stack with smaller display type; case-study cards go single column; the awards grid becomes two columns; review cards take full width; clocks wrap; footer offices stack. Between 861px and 1439px the fluid unit scales type and spacing down smoothly. At 389px and below, paddings tighten further. Landscape phones under 860px use compact hero sizing. Hover effects are gated behind hover and fine-pointer queries, with coarse-pointer fallbacks keeping arrows visible. No horizontal overflow is allowed; marquees clip inside their tracks.

## What does not exist

No shop, pricing, map embed, live chat, blog index page, search, account area, or social feed. No real client logos, real photography, real film, real awards, or real addresses. The book-a-call drawer and mobile menu are the only overlays. There is no light theme; the page is black throughout.

## Build

Build one self-contained page with semantic landmarks and labelled sections. Implement reveals with a shared keyframe (opacity, blur, translateY) and per-element delay custom properties matching the captured delay ladder. Header panels use clip-path transitions with the measured open, close, and morph tokens, managed with aria-expanded and focus return. GSAP plus ScrollTrigger may drive case-study zooms and counters, or WAAPI with IntersectionObserver as the free alternative; Lenis or native scrolling for smoothness. Placeholder media are labelled divs with aspect-ratio boxes and accent gradient washes. City clocks update once per second from the visitor clock with fictional city labels. The review carousel supports buttons, keyboard arrows, and pause on hover or focus.

## Verify

Check the hero delay ladder from 350ms to 1270ms, reveal duration 1100ms with blur 8px and rise 24px, marquee at 70000ms linear, panel open 440ms and close 240ms, drawer 480ms, header slide 700ms, counters at 1600ms, and image hover scale 1.04 over 900ms. Confirm the 860px breakpoint collapses navigation, no horizontal overflow occurs, reduced motion stills marquee and reveals, focus order runs header triggers then hero then sections, and every placeholder, figure, and award name is fictional.
