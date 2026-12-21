---
title: Apogee 07
sourceUrl: https://immersive.altitude101.com/
siteType: Agency & Studio
author: agot
tags: immersive studio, webgl, scroll experience, physics, electric blue
---

# Apogee 07

## Role

You are a senior creative developer building the homepage of a fictional immersive digital studio. Reproduce the layout, motion timings, and scroll behaviour specified below as closely as possible, using entirely fictional brand, copy, project names, and contact details. The page is a long, scroll-driven WebGL experience: a full-screen off-white loader, a fixed minimal header with two rolling pill links, a canvas hero with a scroll cue, a sequence of project chapters rendered in 3D with physics objects, and a quiet credit line at the end. DOM motion is restrained and precise; the spectacle lives in the canvas.

Evidence note for the builder: the timings below come from a terminal dissection of the served CSS, a grep of the JavaScript chunks, and a rendered-animation capture. The capture confirms the page structure and mobile dimensions but records almost no DOM animation events, because the principal motion runs inside a WebGL canvas and a physics simulation, which animation-event capture cannot see. Canvas behaviour is therefore specified from the verified library stack and JavaScript literals, and labelled as such. Interactive states were not operated live during capture.

## Goal

Build one long scrolling homepage. In layer order: a fixed off-white loader covering the first paint, a fixed header with a wordmark left and two pill links right, then a scroll experience roughly fifteen thousand pixels tall on a 390px-wide phone, composed of a hero chapter with a scroll cue, several project chapters each with a discover affordance, and a closing credit. Smooth scrolling is eased, text reveals are split-line masks, project media lives in a WebGL canvas with rigid-body physics objects that react to scroll and pointer, and sonar pulse rings mark interactive points. Every DOM animation uses the measured durations and easings in the motion table.

## Rules

- Use only fictional content. The studio is Apogee 07; do not use any real studio, client, project, person, or place name anywhere in the build.
- Write all visible copy in English, lowercase for navigation labels, sentence case for chapter text. Keep copy minimal: a scroll cue, chapter titles, one discover label per project, one credit line.
- No currency symbols and no prices anywhere. If an amount is ever needed, spell it out in words.
- Contact details are fictional: write to studio@apogee07.example for new work, and keep that address mid-sentence exactly as shown here.
- Project imagery is labelled placeholders only, never photographs of people. In the canvas, use textured planes and simple geometric bodies carrying the project title as a label texture.
- Honour prefers-reduced-motion everywhere: disable smooth-scroll easing, freeze physics bodies in a composed rest arrangement, stop sonar pulses, and show split-line text in its final state.
- Do not add a conventional footer with link columns, a pricing section, testimonials, a blog grid, or a contact form. The page is loader, header, scroll chapters, credit.
- Provide a non-WebGL fallback: if canvas creation fails, render the chapters as stacked labelled placeholder panels with the same titles and discover links.

# Replica Specification

## §1 Palette and type

Measured palette, use these hex values exactly:

- Electric blue primary: #1b17ee, the dominant accent across links, pulses, and canvas materials. A deeper blue token #001eff also exists in the theme; use #1b17ee for visible accents.
- Black: #000000. White: #ffffff.
- Light grey field: #e8e8e8, used for chapter backgrounds and hairline divisions, often at eighty percent opacity.
- The loader uses an off-white utility class; its exact hex is not present in the fetched stylesheet, so build it as a warm off-white near #f2f0ea and treat that value as a chosen approximation, not a measured one.
- Header pill fill: black at five percent opacity with an extra-large backdrop blur, so chapter colours tint the pills as they pass underneath.
- Supporting theme colours exist for status and canvas accents only: red #fb2c36, yellow #edb200, green #00c758. Use them sparingly, never as fields.

Typography: a grotesque sans in the Neue Haas Grotesk Display family at three weights — 55 Roman for body, 65 Roman for medium labels and navigation, 75 Roman for bold display — plus a light Didone-style serif, Ivy Presto Display Light in the reference, reserved for italic accent words inside chapter headlines. Navigation labels use the 65 weight at a medium text size with a 3rem line-height mask for the rolling effect. The wordmark is bold, scaling to 1.5rem at the medium breakpoint and above. Chapter headlines are large grotesque with tight leading, mixing one serif italic word per headline. The spacing scale is a 0.25rem unit; radii are 0.375rem small, 0.5rem medium, 1rem large; header pills use the medium radius. Text sizes follow a standard scale with 0.75rem, 0.875rem, 1.125rem, 1.5rem, and 3.75rem steps measured in the theme.

## §2 Loader

A fixed overlay at z-index 9999 covers the full screen height and width with the off-white fill, sitting above the header and canvas during first paint. It carries the wordmark or a minimal progress indication, then exits once the canvas scene and fonts are ready. The exit is a fade and lift driven from JavaScript; no CSS keyframes govern it, and the rendered capture records only a single zero-duration web animation during load, so treat the loader exit timing as a build choice within the measured JavaScript duration vocabulary: fade opacity 1 to 0 over 600ms with power2.inOut, then remove the overlay. Do not leave a scroll lock behind after exit. Under reduced motion, remove the overlay instantly when ready.

## §3 Fixed header and rolling pill links

The header is fixed to the top, full width, z-index 800, flex with space-between alignment, horizontal padding 2rem and vertical padding 2rem, pointer-events none on the bar itself so the canvas receives pointer input between the controls. Left: the wordmark link, bold grotesque, with a small filled glyph 1.25rem tall in black beside or above the text. Right: a flex row with 1rem gap holding two pill links, labelled in lowercase "work" and "archives", each pointer-events auto, height 3rem, horizontal padding 1.5rem, medium radius, black at five percent fill, extra-large backdrop blur, black text, cursor pointer.

Each pill label is a rolling text mask: the label word is stacked three times inside an overflow-hidden column one line tall, with a hidden measuring copy positioned absolute at the top-left, opacity 0, behind the stack, so the pill width is set by the word itself. On hover the stack translates up by one line so the second copy replaces the first, and on leave it continues or returns so the roll always moves in one direction; the transition uses the measured utility vocabulary, 300ms with cubic-bezier(0.645, 0.045, 0.355, 1), the power2 in-out curve defined in the theme. The triple repetition in the served markup confirms this rolling construction; the exact hover duration is inferred from the theme easings and duration utilities, not captured live. Focus-visible states must show the same roll plus a visible outline in electric blue #1b17ee. The archives pill links to an archive index page; the work pill scrolls to or routes to the project chapters. Keep both labels lowercase exactly.

## §4 Hero chapter and scroll cue

The first chapter fills the viewport over the canvas. Headline text reveals as split lines rising through masks, driven by a split-text plugin with per-line stagger from the measured JavaScript vocabulary: stagger values of 5ms, 10ms, and 50ms appear in the chunks, with 10ms the most frequent; use 50ms between headline lines for legibility and 10ms for character-level accents. Line entrances run 800ms to 1200ms with power3.out or power2.inOut. A scroll cue reading "Scroll to discover the experience" sits low in the hero, small grotesque, with a sonar pulse marker beside it. The cue fades out as scrolling begins, scrubbed to scroll position rather than timed. Canvas objects in the hero idle with slow physics drift; pointer movement applies gentle impulse to nearby bodies. These canvas behaviours are specified from the verified stack — Three.js with a React renderer, a rigid-body physics engine with instanced bodies and colliders, and GSAP ScrollTrigger — not from live observation.

## §5 Project chapters

After the hero, the page continues through a sequence of project chapters, each roughly one to two viewport heights, pinned or scrubbed by ScrollTrigger while its canvas composition animates. Each chapter presents a large title mixing grotesque and one serif italic word, a short line of supporting copy, and a discover affordance labelled "Discover the project" with a sonar pulse marker. Fictional chapters, in order: Weldon, Sorrelgate, Tallowmere, Cumulus Field, Helix Garden, Vortex Arcade. Chapter media is a labelled placeholder plane inside the canvas, tilted in 3D, surrounded by simple rigid bodies — boxes, spheres, and instanced small shapes — that settle, collide, and react to scroll velocity and pointer position. Scroll-linked transforms use scrubbed timelines with power2.inOut and power4.inOut easing on the non-scrubbed segments; measured JavaScript durations cluster at 600ms, with 300ms, 800ms, 1000ms, and 1200ms also present, plus two long ambient values of 2400ms and 3400ms suitable for idle loops. Spring-based UI elements, such as the discover marker scale on hover, use stiffness 300 with damping 20 to 22, the exact spring constants found in the chunks. Ease arrays [0.25, 0.1, 0.35, 1] and [0.4, 0, 0.1, 1] appear once each; use the first for chapter text entrances. Chapter titles and copy are fictional; the real project list is loaded from a content API at runtime and is not reproduced.

## §6 Sonar pulse markers

Interactive points are marked with sonar rings: absolutely positioned circles that scale up while fading out, looping linearly. Two measured variants exist. The double ring scales to 2 times its size; the triple ring scales to 3 times. Both run a 4000ms linear infinite cycle, opacity 1 to 0, with four staggered copies offset by negative delays of one quarter cycle each: 0ms, minus 1000ms, minus 2000ms, and minus 3000ms, so a continuous ripple train emanates from the marker. Ring colour is electric blue #1b17ee at low opacity with a solid centre dot. These are the only keyframe animations in the stylesheet. Under reduced motion, show a static ring and dot with no pulsing.

## §7 Closing credit and archives

The final chapter settles the canvas bodies into a resting composition and presents a short credit line in the spirit of "Handcrafted by" followed by the fictional studio name Apogee 07, plus the archives pill target for older work. Keep the ending quiet: no link columns, no newsletter field, no social row beyond a single text link if needed. The archives destination is a separate index page; in this build a simple list page with the six chapter titles and years is sufficient.

## §8 Scroll system and DOM transition vocabulary

Smooth scrolling uses Lenis with eased lerp; ScrollTrigger drives chapter pinning and scrubbed canvas transforms; a split-text plugin handles line masks. DOM transitions use the Tailwind v4 utility vocabulary measured in the stylesheet: default duration 150ms with cubic-bezier(0.4, 0, 0.2, 1); duration utilities at 0ms, 100ms, 300ms, and 1000ms; a 100ms delay utility; easing utilities linear, ease-out as cubic-bezier(0, 0, 0.2, 1), power2 in-out as cubic-bezier(0.645, 0.045, 0.355, 1), and power3 in-out as cubic-bezier(0.77, 0, 0.175, 1). Transition property sets measured in the bundle include opacity with scale, opacity with transform, and a combined transform, scale, background-colour, width, and opacity set for morphing pills and markers. Apply 150ms default transitions to small state changes, 300ms power2 in-out to the rolling pill labels, and 1000ms to slow fades such as the scroll cue. The reference stack is Next.js with React Three Fiber, a Rapier-style physics engine, GSAP with ScrollTrigger and SplitText, Lenis, and Motion springs; free equivalents are Three.js, Rapier, GSAP core with ScrollTrigger, Lenis, and a hand-rolled spring, all open source. No source maps were served. One reduced-motion check exists in the JavaScript; honour it as specified in the rules.

## §8A Motion Table

| # | Element / trigger | Property, from to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Loader overlay, scene ready | opacity 1 to 0, then removed | 600ms | power2.inOut | JS literal vocabulary; exit not captured, build choice |
| 2 | Header pill labels, hover | rolling stack translateY one line | 300ms | cubic-bezier(0.645, 0.045, 0.355, 1) | CSS theme easing and duration utility; state inferred |
| 3 | Sonar double ring, ambient | scale 1 to 2, opacity 1 to 0, infinite | 4000ms, delays 0, minus 1000, minus 2000, minus 3000ms | linear | CSS measured keyframes |
| 4 | Sonar triple ring, ambient | scale 1 to 3, opacity 1 to 0, infinite | 4000ms, delays 0, minus 1000, minus 2000, minus 3000ms | linear | CSS measured keyframes |
| 5 | Default DOM state changes | colour, opacity, transform utilities | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured theme default |
| 6 | Fast and slow utility transitions | opacity, scale, transform | 100ms, 300ms, 1000ms; delay utility 100ms | linear, cubic-bezier(0, 0, 0.2, 1), cubic-bezier(0.77, 0, 0.175, 1) | CSS measured utilities |
| 7 | Headline split lines, chapter enter | masked line rise, opacity | 800ms to 1200ms, stagger 50ms lines, 10ms characters | power3.out, power2.inOut | JS literal, mapping inferred |
| 8 | Chapter timelines, scroll | canvas transforms, pinned scrub | scrubbed; timed segments 600ms typical | power2.inOut, power4.inOut | JS literal and ScrollTrigger presence |
| 9 | Ambient canvas idle loops | drift and rotation | 2400ms and 3400ms | power1.inOut, sine | JS literal |
| 10 | Discover marker, hover | scale spring | stiffness 300, damping 20 to 22 | spring | JS literal spring constants |
| 11 | Chapter text entrance | opacity and translate | 600ms | cubic-bezier(0.25, 0.1, 0.35, 1) | JS literal ease array |
| 12 | Scroll cue, scroll start | opacity scrubbed to 0 | scroll-linked, 1000ms utility for fade | linear scrub | JS string and CSS utility, inferred |
| 13 | Physics bodies, pointer and scroll | rigid-body impulse, collision settle | continuous simulation | physics solver | Library verified in chunks, not observed live |
| 14 | Load sequence DOM animation | single web animation | 0ms | linear | CDP rendered, only event captured |

Rows 1, 2, 7, 8, 12, and 13 are inferred from code and library presence; the canvas simulation cannot be verified from animation-event capture and was not operated live.

Canvas performance is part of the specification. Cap the device pixel ratio at two on desktop and one and a half on phones, pause the physics step when the tab is hidden, and dispose chapter geometries as chapters leave the scroll range so the long page does not accumulate GPU memory. The reference bundle is heavy — a three-dimensional engine chunk near nine hundred kilobytes and a physics chunk over two megabytes — so lazy-load the canvas code after first paint behind the loader, and never block the header or scroll cue on it. If frame time degrades, reduce instanced body count before reducing chapter count.

## Responsive

Breakpoints measured in the stylesheet are min-width 40rem, 48rem, and 64rem, plus a hover-capable media query. The header wordmark scales to 1.5rem at 48rem and above; pill padding and header padding hold at 1.5rem and 2rem. The rendered mobile capture at 390 by 844 shows no horizontal overflow, no h1 element, and a body scroll height of 15368px, so the chapter sequence is long on phones and must remain scrollable with the canvas fixed behind the chapters. Reduce physics body count and canvas pixel ratio on small screens, keep sonar markers at least 44px touch targets, and ensure the discover affordance is reachable without hover. Rolling pill labels still roll on focus for touch and keyboard users.

## What does not exist

No video element or video file anywhere on the page. No conventional footer, no pricing, no testimonials, no contact form, no blog grid. No DOM keyframe animations other than the two sonar variants. No photographs of people; chapter media is labelled placeholder planes. No real studio name, client names, project titles, or credit names. The exact off-white loader hex is not in the fetched stylesheet and must not be presented as measured.

## Build

Build a single long scrolling page: off-white loader, fixed header with wordmark and two rolling pills, fixed WebGL canvas behind scroll chapters, hero with split-line headline and scroll cue, six project chapters with discover markers and sonar pulses, and a closing credit. Wire Lenis smooth scroll to ScrollTrigger pinning and scrubbed chapter timelines. Implement physics bodies with instanced meshes and colliders, pointer impulse, and scroll-velocity influence, with a composed rest state for reduced motion and a stacked-panel fallback when WebGL is unavailable. Use the exact CSS durations, easings, sonar timing, spring constants, and JavaScript duration vocabulary in the motion table; do not substitute generic defaults. Keep navigation labels lowercase, headlines grotesque with one serif italic word, and accents electric blue #1b17ee.

## Verify

Check that the loader covers first paint at z-index 9999 and exits cleanly; that both header pills roll their labels at 300ms on cubic-bezier(0.645, 0.045, 0.355, 1) and remain clickable through the pointer-events-none header; that sonar rings run 4000ms linear infinite with quarter-cycle negative delays, scaling to 2 and 3 times; that default DOM transitions run 150ms on cubic-bezier(0.4, 0, 0.2, 1); that headline lines stagger at 50ms and chapter segments favour 600ms power2.inOut; that discover markers spring at stiffness 300 and damping 20 to 22; that at 390 by 844 there is no horizontal overflow and the page scrolls through all chapters; that reduced motion freezes physics, pulses, and smooth-scroll easing; and that no real name, currency symbol, or person photograph appears anywhere.
