---
title: Maren Voss — Folio of Dusk, Clouds and Type
sourceUrl: https://abhishekjha.me/
siteType: Portfolio
author: tole
tags: portfolio, designer, typography, marquee, playful
---

# Maren Voss — Folio of Dusk, Clouds and Type

## Role

You are a senior front-end engineer and motion designer building a single-page portfolio for a fictional independent visual designer and creative coder named Maren Voss. Every person, project, place, award, number and sentence in this specification is invented for the build. Do not substitute any real designer, studio, client, product or biography.

## Goal

Recreate the feeling of an exuberant, type-drunk personal folio: a brief plum-dark loading sequence with a row of image cards and a percentage counter, then a dreamy sky-gradient hero with drifting clouds, an oval portrait medallion and a headline so large it behaves like scenery. Below it, alternate deep-plum, deep-green, white and warm-sand chapters: an about statement in huge editorial type, four featured projects whose names stretch wider than the viewport, a philosophy essay, a stacked services list in condensed capitals, a horizontal playbook of experiments, and a plum footer where a giant scrolling call to action never stops moving. A difference-blend crosshair cursor and rotating circular badges tie the whole page together.

## Rules

- Build one self-contained page (semantic HTML, one style block, one script block) unless the host framework dictates otherwise. No external images, fonts or libraries are required.
- All media are labelled placeholder boxes: a bordered rectangle with a centred caption such as "Placeholder — oval portrait, dusk sky". Never hotlink photography or video.
- Links use fictional destinations on the `.example` domain (for example `https://marenvoss.example/work`) and email uses `hello@marenvoss.example`. Never use a real domain.
- Do not add any cookie banner, consent dialog, newsletter popup, chat widget or age gate. None of those exist in this design.
- Motion timings in §8A are measured values; reproduce them as written. Anything marked "not recorded" must use a tasteful default and must not be presented as measured.
- Keep the palette to the seven measured colours in §1. Tints must be opacity variants of those colours, not new hues.
- Type is described by character only. Do not embed or name proprietary font files.
- Accessibility: visible focus rings in the rose accent, `prefers-reduced-motion` stops clouds, marquees, rotating badges and the loader animation (content simply appears), the custom cursor never replaces the native pointer for keyboard users, and every interactive element is a real button or link.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, used exactly):

- Deep plum ink: `#280822` — loader overlay, about chapter, footer, service headlines and primary dark text.
- White: `#FFF` — hero headline, text on plum and green, service and philosophy chapter backgrounds.
- Powder rose-grey: `#DDC8C5` — lower stop of the hero sky gradient and the page's resting background.
- Pale sky blue: `#ABD1EA` — upper stop of the hero sky gradient.
- Rose pink: `#E06C8F` — small accents, badge details, hover fills and focus rings.
- Warm sand: `#EFCC92` — playbook chapter background and golden display type on green.
- Deep forest green: `#013300` — featured-works chapter background.

Derived usage: hairlines are white at 12–20% opacity on dark chapters and plum at 12% opacity on white; muted body text on plum is white at roughly one-third opacity, brightening word by word on scroll. The hero gradient runs from powder rose-grey at the bottom to pale sky blue at the top and slowly breathes (see §8A). No other hex values may appear.

Type character — four voices, used in strict rotation:

- Condensed display: an extra-bold, tightly fitted condensed sans, always uppercase, line-height 0.70–0.88, sized in viewport units (hero about 19vw, project names about 12vw on desktop, services about 22vw, footer marquee about 40vw). This is the loud voice; words may overflow or crop at the viewport edge on purpose.
- Playful display: a bouncy, hand-drawn-feeling display face with uneven rhythm, sentence case, used for chapter titles such as the works and playbook headings at roughly 18–26vw.
- Editorial serif-italic: a refined, high-contrast editorial face, often italic, for the about statement (about 7vw), philosophy copy and pill-shaped proposal links.
- Neutral grotesque: a clean humanist sans for navigation, labels, captions and body text at 12–20px. Small section labels are 12px, uppercase, flanked by tiny sparkle or plus motifs.

Layout system: full-bleed chapters with 4vw side padding, centred display type, and frequent deliberate overflow — marquees wider than the screen, project titles wider than their cards, a footer word cropped by the fold. Vertical rhythm is theatrical: chapters are tall (the footer alone is about 85vh) and separated by colour changes rather than rules.

## §2 Custom cursor and loader

Custom cursor: a fixed, pointer-events-none overlay in difference blend mode containing a thin vertical line, a thin horizontal line (a full-viewport crosshair that follows the pointer) and a small plus sign at the pointer position. On hovering links and cards the plus grows and the lines fade back; on touch devices the overlay is hidden entirely. Its follow easing is not recorded; keep it near-instant with a slight lag.

Loader: a fixed full-viewport plum overlay. At the top centre, a small uppercase two-line logo line: "Maren Voss — Visual / Designer & Coder" in white at reduced opacity. In the middle, a row of five placeholder image cards: one wide central card (about 40% of the row) with a blurred-mask reveal, flanked by two narrower cards on each side that start translated inward, overlapping the centre, and fan outward into place. A hairline progress bar spans the width at mid-height with a percentage number at each end ("0%" counting up on both sides), and a small rotating ring sits near the bottom centre. When loading completes, the side cards rise and fade with a slight 3D tilt, the central card lifts away, the logo and progress fade, and a curved plum overlay panel sweeps up and off with a soft quadratic curve, revealing the hero. The whole sequence should feel like a curtain call, not a spinner; keep it under about two seconds and never trap the visitor behind it if assets fail. On mobile the side cards are hidden and only the central card shows.

## §3 Fixed navigation and menu

A fixed header in difference blend mode, white text, padded about 30px vertically and 4vw horizontally, three zones: left, a compact monogram "MV✦" with the sparkle in rose; centre (desktop), numbered text links "① Home ② About ③ Works" plus a pill-shaped availability badge reading "Available for projects" with a pulsing rose dot; right, the email address and a "Send project inquiry" link, plus a menu button. The menu button opens a full-screen plum overlay menu: oversized numbered links (Home, About, Works, Services, Contact) in condensed capitals, a social column (Instagram, LinkedIn, Behance), the email address, and a close control. Menu links slide and fill rose on hover. Because the header uses difference blending, it stays legible over sky, plum, green, white and sand chapters without changing colour.

## §4 Hero — sky, clouds and the oval

The hero fills the first viewport over the breathing sky gradient (powder rose-grey below, pale sky blue above). Three layers of soft cloud placeholder bands drift horizontally at different speeds, semi-transparent, pointer-events-none, looping seamlessly. Centred is a tall oval medallion — a portrait placeholder clipped to an ellipse, roughly 40–55vh tall — with a thin hand-drawn-style line motif curling at its lower left and small plus-sign motifs scattered around it. Behind and above the oval, the name headline in condensed capitals at about 19vw, white, centred, line-height 0.73, two lines: "MAREN" / "VOSS", partially occluded by the oval so type and portrait interlock. A rotating circular badge (text on a ring reading "SCROLL DOWN TO EXPLORE • SCROLL DOWN TO EXPLORE •" around a downward arrow) sits near the oval's lower right.

Under the headline, a full-width marquee strip (wider than the viewport, offset left) repeats the line "An independent creative visual designer based in Port Serein —" in editorial italic, scrolling continuously. Below that, a centred statement in mixed voices: "Crafting Unforgettable Digital Experiences for ambitious Clients" with "Unforgettable" and "Clients" in editorial italic and the rest in grotesque bold, followed by a smaller line: "the fusion of design principles with unparalleled visual storytelling." A row of anchor links — About, Works, Services — and a note "✦✦ for work — Contact below ✦✦" with the email address closes the hero. On load, headline lines rise with a masked reveal, the oval scales in, and the marquee is already moving; exact entrance choreography beyond §8A is not recorded.

## §5 About — plum chapter

Deep plum chapter, white text. A small centred label "ABOUT ME" flanked by sparkle motifs, then a huge editorial statement at about 7vw, centred, padding 0 8%: "I am a playful visual designer and developer driven by a single mission — to create experiences that are as beautiful as they are functional." The text starts at about one-third opacity and brightens word by word as the visitor scrolls through it. Below, a wide video placeholder box (16:9, muted-loop behaviour implied by a small "showreel" caption and play glyph) with rounded corners. Then a two-part "What I do" block: left, the playful-display heading "Crafting legacies"; right, body copy — "I have collected a shelf of fictional awards from imaginary juries. My forte lies in hospitality, beauty, fashion, food, fintech and playful tools." — followed by a second paragraph: "I combine timeless design principles with cutting-edge technology to craft award-winning websites that resonate with a global audience." A flip-card (portrait ratio about 1:1.4) sits beside the copy: front, a placeholder portrait with the monogram; back, a short list of principles. Clicking or pressing Enter flips it; the flip timing is not recorded, use a calm default. The chapter ends with a huge outlined word "Works" in playful display, letters spaced wide, acting as a bridge into the next chapter.

## §6 Featured works — green chapter

Deep forest green chapter with a slight 3D perspective on the container. Centred playful-display title "Featured Projects" in warm sand at about 18vw, with a small rotating badge beneath it. Four project blocks follow, each about 90% wide and centred, spaced by generous vertical margins:

1. "Lumenform" (2025, Website & App) — "A friendly form-builder for surveys and sign-ups, with playful logic and generous type."
2. "Brasserie Bibi" (2024, Branding & Website) — "A neighbourhood burger house from Port Serein that needed a website and a brand with appetite."
3. "Hush Audio" (2024, Website) — "A sound-systems start-up; website and branding inspired by calm, pale, Japandi-like rooms."
4. "Petal & Co" (2022, Website) — "A skincare label that needed an award-worthy website; design and branding, start to finish."

Each block: a large media placeholder (video-style, 16:10, with poster caption), then the project name in condensed capitals at about 12vw, white, centred, single line, pulled up with a negative top margin so it overlaps the media's lower edge and may overflow both sides. Under the name, a row with the description in grotesque, the year, a sparkle separator and the discipline tags. Hovering a block scales the media slightly and shifts the title; the media container transitions transform and opacity over 200ms linear (measured, §8A). Each block links to a fictional case page such as `https://marenvoss.example/work/lumenform`.

## §7 Philosophy — white chapter

White chapter, plum text, column layout with the image below the text on desktop. Small label "MY PHILOSOPHY", then an editorial essay at large size, key phrases italicised: "Functionality is the foundation, the floor through which design cannot fall. But what makes design truly stand out is the art within it. In a world of increasing standardisation, it is no longer enough to simply work; design must be memorable. When everything starts to look the same, art becomes the differentiator — the personality woven into design, the spark that sets it apart." A wide placeholder photograph (studio wall, pinned type specimens) sits beneath, full-bleed to the chapter edges. Words reveal with a soft rise on scroll; per-word timing is not recorded.

## §8 Services — the stacked list

White chapter, centred. Small label "WHAT I CAN DO FOR YOU" and a floating side note "Services Provided". Five service names stacked, each a condensed-capital headline at about 22vw, plum, line-height 0.88, overlapping slightly: "BRANDING", "WEB-DESIGN", "DEVELOPMENT", "ASSETS", "APP-DESIGN". Each word is a link; hovering fills the word rose pink and reveals a small placeholder thumbnail that follows the pointer, and a rotating badge appears at the word's right end. Under the list, a centred paragraph: "I have a network of other talented folks; depending on the project I work with others to deliver the best work." The words rise into place on scroll with a masked stagger; the stagger interval is not recorded.

## §9 Playbook — sand chapter

Warm sand chapter. Centred playful-display title "Playbook" in plum at about 26vw, with the subline "some of my random explorations with type and aesthetics". Below, a horizontal track of experiment cards (type specimens, poster placeholders, motion studies) that scrolls sideways continuously in a loop, pausing on hover; cards are portrait placeholders with captions such as "Placeholder — variable-type poster, rose on plum". Beneath the track, a progress line with a small triangle marker that travels from left to right across the chapter width on the same loop, pausing while the track is hovered. A closing statement in editorial italic, repeated twice as a slow marquee: "Don't settle for just another website, when you can be the benchmark."

## §10 Footer — plum, giant marquee, proposals

Plum footer, about 85vh, overflow hidden, content aligned to the bottom. A giant marquee in condensed capitals at about 40vw, white, line-height 0.80, repeating "SEND AN EMAIL ✦ I'M EAGER TO HEAR FROM YOU ✦" and scrolling continuously; the words are cropped by the chapter edges. Above it, two full-width pill proposal links with hairline white borders and editorial-italic text at 20px: "Send a project inquiry" and "Send an Email", each filling white with plum text on hover over 800ms with the signature easing (§8A). A social row with circled numerals: "➀ Instagram ➁ LinkedIn ➂ Behance ➃ Twitter ➄ Awards ➅ Dribbble", each linking to a fictional `.example` profile path. A "Scroll back to top" link with an upward arrow. Small print row: "© 2026 Maren Voss, all rights reserved • Old Folio" left, and "Purely hand-coded, with love & passion • Play Tetris" right — the last item a playful link to `https://marenvoss.example/tetris`. A faint placeholder skyline image sits behind the marquee at low opacity.

## §8A Motion Table

Evidence priority used: rendered capture first, then measured stylesheet values, then script literals. Durations below are measured; anything else is marked not recorded. Loader spinner and progress artifacts are excluded from genuine counts and listed only where they shape the design.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Hero sky gradient (loop) | background-position breathing, 200% height | 10000ms | linear | rendered, both viewports |
| Cloud layer 1 (loop) | horizontal background drift | 20000ms | linear | rendered, both viewports |
| Cloud layer 2 (loop) | horizontal background drift | 15000ms | linear | rendered, both viewports |
| Cloud layer 3 (loop) | horizontal background drift | 17000ms | linear | rendered, both viewports |
| Hero marquee strip (loop) | translateX 0 to -50% | 15000ms | linear | rendered, both viewports |
| Rotating badges, large (loop) | continuous rotation | 12000ms | linear | rendered, both viewports |
| Rotating badges, small (loop) | continuous rotation | 8000ms | linear | rendered, both viewports |
| Sparkle / plus motif slide (loop) | translateX in, hold, out | 5000ms | cubic-bezier(0.075, 0.82, 0.165, 1) per keyframe | rendered, both viewports |
| Sparkle / plus motif slide, vertical (loop) | translateY in, hold, out | 4000ms | linear | rendered, both viewports |
| Playbook track (loop) | translateX 0 to -50% | 20000ms | linear | rendered, desktop |
| Playbook progress triangle (loop) | left 4.55% to near right edge | 20000ms | linear | rendered, desktop |
| Footer giant marquee (loop) | translateX 0 to -50% | 20000ms desktop / 16000ms mobile | linear | rendered, both viewports |
| Animated line-motif paths (loop) | stroke / transform cycle | 1000ms | linear | rendered, both viewports |
| Project media container (hover/scroll) | transform + opacity | 200ms | linear | rendered, desktop |
| Image card hover shift | transform | 400ms | cubic-bezier(0.075, 0.82, 0.165, 1) | rendered, desktop |
| Loader side cards fan out / exit | transform + opacity | 600ms / 200ms | cubic-bezier(0.075, 0.82, 0.165, 1) | stylesheet |
| Loader central mask reveal | clip-path inset | 500ms | ease | rendered + stylesheet |
| Loader logo / progress fade | opacity / transform | 200ms | cubic-bezier(0.075, 0.82, 0.165, 1) | stylesheet |
| Proposal pill hover fill | background, colour, inset shadow | 800ms | cubic-bezier(0.075, 0.82, 0.165, 1) | stylesheet |
| Menu / panel transitions | transform, opacity | 300–500ms | ease / ease-in-out | stylesheet |
| Link and button hovers | colour, fill | 200–400ms | ease / cubic-bezier(0.075, 0.82, 0.165, 1) | stylesheet |
| Large reveal transitions | all properties | 800ms | cubic-bezier(0.215, 0.61, 0.355, 1) | stylesheet |
| Script-driven reveals (general) | opacity / transform, power-style easing | 400–900ms | power2.out / expo-style | script literals |
| About statement word brightening | opacity per word on scroll | not recorded | not recorded | unobserved |
| Flip-card flip | rotateY | not recorded | not recorded | unobserved |
| Custom cursor follow | crosshair + plus tracking | not recorded | not recorded | unobserved |
| Hero entrance stagger | masked line rise, oval scale | not recorded | not recorded | unobserved |
| Services word stagger | masked rise per word | not recorded | not recorded | unobserved |

Implementation notes: the signature easing is cubic-bezier(0.075, 0.82, 0.165, 1) — a fast start with a long, soft landing — used for cards, pills and motif slides. Ambient loops are all linear and long (8–20 seconds); nothing ambient should feel hurried. Script-driven scroll reveals exist in the original with durations clustered at 400–900ms and power-style easing; per-element script timings beyond that cluster are not recorded, so do not invent them.

## Responsive

- Desktop (1024px and up, verified at 1440×900): full header with centre links and availability badge, hero name at 19vw behind the oval, project names at 12vw overlapping media, services at 22vw, footer marquee at 40vw. Page height is long, roughly fourteen desktop viewports.
- Tablet (600–1023px): centre header links collapse into the menu, works title switches to a tablet size, oval and badges scale down, project blocks stay 90% wide.
- Mobile (below 600px, captured at 390×844): loader shows only the central card; hero name wraps larger relative to width and the oval sits lower; works title shortens to "Projects"; project names grow to about 24vw and crop harder; services stack full-width; footer marquee runs at the faster 16000ms loop; proposal pills stack. The mobile capture was partial — the page load timed out in the capture environment and the scroll pass did not complete — so mobile scroll-reveal behaviour and exact mobile chapter heights are not verified; the layout above follows the stylesheet breakpoints (600px, 1024px, 1800px) and the rendered mobile hero.
- Fluid type: display sizes are viewport-relative throughout, so the design scales continuously; guard minimum sizes so labels never drop below 11px.

## What does not exist

- No cookie or consent banner, no newsletter popup, no chat widget, no age gate.
- No real photography, logos or client marks — placeholders and fictional names only.
- No pricing table, cart or checkout; the only conversion path is the email / inquiry pills.
- No blog feed, news list or article cards on the homepage.
- No search field, filter bar or pagination; the works list is a fixed four.
- No dark-mode toggle; plum, green, white and sand chapters are the design, not a theme.
- No embedded video controls; moving imagery is a labelled placeholder box.

## Build

1. Structure the page semantically: loader overlay, cursor overlay, fixed header, main with one section per §4–§9, footer. Heading order: h1 for the hero name, h2 per chapter, h3 per project and service.
2. Define the seven palette colours as CSS custom properties and reference them everywhere; build the hero gradient and cloud layers from gradients and repeating radial shapes at low opacity, animated with the measured loop durations.
3. Implement the loader as a timed sequence (fan-out 600ms, mask 500ms, exit rise and curved overlay sweep), with a hard fallback that removes it after 2.5 seconds regardless of asset state.
4. Marquees duplicate their content once for a seamless -50% loop and pause on hover/focus; the playbook triangle shares the track's 20000ms loop and pauses with it.
5. Scroll reveals use IntersectionObserver adding a class that transitions opacity/transform over 400–900ms with a power-style easing; the about statement brightens word by word based on scroll progress through the chapter.
6. The custom cursor is a difference-blend overlay updated on pointermove with requestAnimationFrame; hide it on touch and under reduced motion.
7. All links point to `https://marenvoss.example/...` paths or the fictional email; social links point to fictional profile paths on the same domain.

## Verify

- Palette audit: exactly the seven hex values from §1 appear in the code; no others.
- Motion audit: every duration/easing in §8A marked measured is present verbatim; nothing marked not recorded is described anywhere as measured.
- No real designer, client, product or place names appear; all copy matches the fictional text above.
- Keyboard pass: menu opens/closes with Escape, flip-card and pills work with Enter/Space, focus rings visible against every chapter colour.
- Reduced-motion pass: clouds, marquees, badges, gradient breathing and loader animation are static; all content visible without scrolling.
- Responsive pass at 1440×900 and 390×844: no unintended horizontal scroll (marquee and title overflow is clipped by chapter), hero name and oval interlock at both sizes, footer marquee cropped as designed.
- Placeholder audit: every media area is a labelled box; no external image or font requests are made.
