---
title: Umbra Meridian — Two Companies, One Centre
sourceUrl: https://singularitygroup.nl/en/
siteType: Business & Services
author: agot
tags: holding company, eclipse hero, canvas orbit, serif editorial, scroll reveal
---
# Umbra Meridian — Two Companies, One Centre

## Role
You are a senior front-end engineer recreating a dark, cinematic holding-company homepage. You write semantic HTML, modern CSS with custom properties, and vanilla JavaScript with two canvas systems: a starfield behind the whole page and an orbital particle disc in the companies section. A WebGL universe scene exists in the reference as an optional immersive layer; in this replica it is a labelled placeholder panel with a drawn eclipse, never a real 3D asset. You must also describe a free fallback with IntersectionObserver and CSS transitions only, so the page works with no library at all. This is one long homepage: intro overlay, fixed header, eclipse hero, a film section, the companies orbit, group principles, a showcase section, contact, and a legal footer.

## Goal
Recreate the reference homepage's structure, rhythm, colour, typography, and motion as closely as possible while every company, place, person, and sentence is fictional. The fictional holding is Umbra Meridian, based in the fictional harbour city of Port Sable, owning two companies: Lumenforge, a technology and artificial-intelligence studio, and Verdant Stays, a property-management company on the fictional Isle of Brann. The page should feel like an eclipse watched in silence: pure black ground, warm ivory type, a thin corona ring, orange for the technology company, deep green and gold for the property company, a light serif for headlines, a geometric sans for labels, and slow reveals with long easings. Every image, film, and 3D scene is a labelled placeholder or a canvas drawing made in code.

## Rules
- One homepage only. Header links jump to in-page sections. Company discover links, language links, and award links point at example addresses such as https://umbrameridian.example/companies and never navigate to a real service. The email address contact@umbrameridian.example is shown as text and as a mail link with that same example address.
- Every photograph, film, and 3D scene is a labelled placeholder box or a code-drawn canvas: for example "Placeholder — live-rendered eclipse universe, drag to look around". No external image URLs, no stock photography, no embedded real video, no telescope imagery.
- Copy is fictional and written for Umbra Meridian. Do not reuse sentences, company names, registration numbers, or award names from any real holding. There are no prices on this page; if a fee is ever mentioned in an extension, write it in words, never with currency symbols.
- Motion values in the motion table are measured values. Implement them exactly; do not round 1250ms to 1200ms or swap an easing for a similar one. Rows labelled CDP-rendered were observed in a real browser animation event; rows labelled CSS-measured come from a stylesheet declaration that was not triggered during capture; rows labelled JS-measured come from script literals and canvas constants.
- Respect prefers-reduced-motion: the intro overlay never appears, starfield and orbit canvases draw one static frame, every reveal lands instantly, counters show their final value, the custom cursor glow is removed, and all text is visible on first paint. The reference stylesheet kills all animation and transition durations under reduced motion; keep that rule.
- No analytics, no trackers, no cookies, no third-party embeds, no font files from the reference site. Use free serif and sans faces with the same roles, served locally or from a public font CDN.
- Keep the page usable with JavaScript disabled: all copy, both company descriptions, principles, and legal text readable; canvases replaced by their placeholder captions.

# Replica Specification

## §1 Palette and type
Colour, as CSS custom properties on :root:
- --noir: #000000 (page ground, eclipse disc)
- --nacre: #EDEAE4 (primary ivory type)
- --pierre: #9E998F (secondary stone-grey type)
- --filet: #2A2A2A (hairline rules on black)
- --couronne: #FFF8EB (corona warm white, ring strokes, glows)
- --orange: #FF4F00 (technology company accent)
- --vert: #084030 (property company deep green)
- --or: #BF8E4E (property company gold)
- --cfc: #CFCAC0 (pale stone, secondary surfaces)
- --d9: #D9D3C7 (pale warm grey)
- --goldlight: #E9B36A (nav underline gradient, award accents)
- --goldpale: #F3D9A4 (palest gold highlight)
Translucent blacks layer over imagery: rgba(0, 0, 0, 0.5) panels, rgba(0, 0, 0, 0.74) orbit info card with backdrop blur, rgba(0, 0, 0, 0.35) hero company chips with 10px backdrop blur. The corona gradient runs from rgba(255, 250, 240, 0.9) through violet-grey rgba(220, 215, 255, 0.35) to transparent, blurred 6px. There is no light theme.

Typography: three roles. Display serif in the spirit of Cormorant, fallback Georgia, serif, weights 400 and 500 with italics. Interface sans in the spirit of Jost, fallback system-ui, sans-serif, weights 300 and 400. A heavy grotesque in the spirit of Inter Tight weight 900 appears only inside company logo lockups. Small mono labels use IBM Plex Mono where present. Do not load the real font files; free equivalents with the same roles are correct.
- Hero headline: serif 400, clamp(44px, 7vw, 100px), line-height 1.02, balanced wrapping. Mobile hero headline: 40px.
- Lead paragraph: serif 400, clamp(26px, 3vw, 42px), line-height 1.3, max-width 1000px. Mobile lead: clamp(24px, 6.4vw, 32px).
- Section headline: serif, clamp(44px, 6vw, 88px) for the largest, clamp(24px, 3vw, 40px) for secondary heads.
- Intro wordmark: serif 500, 17px, letter-spacing 1.3em with matching left padding so it stays centred.
- Labels and eyebrows: sans 300 to 400, 9px to 13px, uppercase, wide letter-spacing; body small text 14px to 15px; company card text 17px to 21px.
Layout constants: page padding --pad clamp(20px, 4.5vw, 64px), widened by safe-area insets; section bottom padding 130px desktop, 90px mobile; hairlines 1px solid --filet; pill buttons border-radius 999px; company orbs are circles with radial gradients. Breakpoints measured: 1100px, 1099px, 901px, 900px, 761px, 760px, 560px, 400px, 380px, and 374px, with 760px and 900px carrying most rules.

## §2 Intro overlay
A fixed black overlay covers the viewport on first load, z-index 100, centred column with 30px gap: an eclipse ring drawn by stroke, a soft halo, and the wordmark UMBRA spaced at 1.3em. The ring is an SVG circle, stroke --couronne, stroke-width 1.1, dash array 227, rotated -90deg, drawing itself over 1100ms cubic-bezier(0.6, 0, 0.2, 1) forwards (CSS-measured). The halo fades in over 800ms ease after a 750ms delay. The wordmark rises and fades over 1300ms cubic-bezier(0.2, 0.7, 0.1, 1) after a 350ms delay in the stylesheet; in the browser capture the same wordmark animation rendered at 900ms with delays of 150ms and 200ms on two instances, because a page-transition variant of the overlay overrides the duration. Record both: implement 1300ms delay 350ms for a cold load, 900ms for the transition variant. The overlay then fades out with opacity 1000ms ease after 150ms and visibility 1000ms, or 550ms in the transition variant, which is what the capture rendered. The overlay never blocks content for assistive technology, is aria-hidden, and is skipped entirely under reduced motion or without JavaScript. A grain layer sits over the whole page at opacity 0.055, fixed, inset -60%, pointer-events none, animating in 900ms steps(4) infinite jumps; keep it subtle or omit it on low-power devices.

## §3 Fixed header
A fixed header across the top, padding from --pad, transparent over the hero. On scroll it gains a translucent black background, tighter padding, and a hairline bottom border, transitioning background, padding, and border-color over 500ms ease (CDP-rendered: four 500ms ease transitions on the scrolled header). Left: the wordmark UMBRA with a small eclipse mark, linking to the top. Centre or right: numbered navigation, 01 Companies, 02 The group, 03 Contact, each link with a gold gradient underline that scales from 0 to 1 over 500ms cubic-bezier(0.2, 0.7, 0.2, 1), transform-origin left; link colour transitions over 300ms. Far right: language switcher with three fictional options labelled EN, FR, and NL as example links, the active one underlined. On mobile the navigation collapses to a menu button; its two lines transition transform over 250ms ease into a cross. A skip-to-content link is the first focusable element. A 460px radial cursor glow follows the pointer at low opacity, fading in over 600ms, positioned with a lerp factor of 0.12 per frame (JS-measured); it is decorative, pointer-events none, and absent on touch and reduced motion.

## §4 Hero — the eclipse
The hero fills the viewport over a black sky. Layers, back to front: a starfield canvas fixed behind everything (260 stars on fine-pointer devices, 120 on touch, drifting with scroll velocity, JS-measured); a slowly zooming sky group, animation zoom 24s ease-in-out infinite alternate; a 760px corona disc with the violet-tinged radial gradient, blurred 6px, pulsing over 10s ease-in-out infinite; streamer rays rotating over 90s linear infinite at opacity 0.55; a bright bead on the ring, 40px, pulsing over 12s ease-in-out infinite; two small satellites orbiting over 14s and 18s linear infinite (both CDP-rendered). Centre: eyebrow "UMBRA MERIDIAN HOLDING" with "Port Sable · since 2026", then the headline "The moment everything aligns." with each word masked and rising: translateY 110% to 0, transition transform 1250ms cubic-bezier(0.2, 0.75, 0.1, 1), delay calc(1200ms + word index times 70ms) in the stylesheet; the capture rendered a faster variant at 900ms with 45ms word stagger, so implement the stylesheet values and note the rendered variant in the table. Sub-headline: "One centre, two bodies in orbit: Lumenforge in technology and artificial intelligence, Verdant Stays in property management." It rises over 900ms cubic-bezier(0.2, 0.7, 0.1, 1) after a 400ms delay (CDP-rendered). Two pill buttons: a play-style button labelled "Experience" with a pulsing ring, ring animation 2600ms cubic-bezier(0.2, 0.6, 0.3, 1) infinite (CDP-rendered), and a ghost button "Origins". Buttons are magnetic on fine pointers: they translate toward the pointer by 0.18 of horizontal offset and 0.28 of vertical offset, returning on leave, with transform transition 350ms cubic-bezier(0.2, 0.7, 0.1, 1) (JS-measured offsets, CSS-measured transition). Below, two glass chips name the companies with their sectors. A scroll cue at the bottom: a 1px by 48px line scaling from the top, animation 2400ms cubic-bezier(0.6, 0, 0.2, 1) infinite (CDP-rendered). Hero background imagery fades in over 2000ms ease with saturate 1.05 and contrast 1.04; in this replica that layer is a labelled placeholder, "Placeholder — eclipse corona over a black sky", or the code-drawn corona alone.

## §5 Film section — the universe placeholder
A full-width section presenting the immersive scene as a labelled placeholder panel, aspect ratio about 16/9, caption "Placeholder — live-rendered universe, two worlds in orbit, drag to look around". Headline: "An eclipse is a perfect alignment." Lead: "Umbra Meridian aligns capital, governance, and independent teams, in technology and property management." A small badge reads "Rendered live" beside a pulsing dot. Under the panel, three text actions: Experience, Origins, and "Explore the universe", plus a playful line "Go through the wormhole" as an example link. The panel reveals on scroll with the standard reveal: opacity 0 to 1 over 800ms ease and translateY 28px to 0 over 1000ms cubic-bezier(0.2, 0.7, 0.1, 1), delay from a per-element custom property (CDP-rendered many times). No real WebGL scene, no video file, no audio. If you add a canvas starfield inside the panel, reuse the hero starfield constants and label it as decoration.

## §6 Companies — the orbit
Section head: eyebrow "Our companies", headline "Two bodies · one centre", instruction line "Move your cursor: gravity bends the light. Click a company." On touch the line reads "Tap a company: gravity bends the light." The centrepiece is a canvas orbit, minimum 320px wide and 360px tall, device pixel ratio capped at 2. JS-measured constants: 1700 particles on fine-pointer devices, 750 on touch; particles orbit a black disc with a corona ring, flattened by a factor of 0.34; particle radius starts between 1.32 and about 4.4 disc radii, spiralling inward and respawning; pointer gravity bends nearby particles within a radius squared of 52000; a click sends a ripple expanding at 0.55px per millisecond, fading over 1600ms. Two company bodies orbit the disc: Lumenforge in orange, radius factor 4.4, angular speed 0.16, starting phase 0.6; Verdant Stays in green and gold, radius factor 6, angular speed 0.11, phase 3.5. Hovering a body slows time to 0.25 speed and enlarges its core to 1.25 scale; the cursor becomes a pointer over a body and a crosshair elsewhere. Each body carries a label chip positioned under it. Clicking a body or its chip opens an info card on the right: width min(380px, viewport minus twice --pad), padding 30px 28px 26px, translucent black with backdrop blur, close button labelled with a multiplication sign. Card content for Lumenforge: eyebrow "Technology and artificial intelligence · Port Sable", name "Lumenforge", text "Appointment setting for business clients, software and digital products, branding and content, and training in artificial-intelligence tools.", discover link to https://umbrameridian.example/lumenforge. Card content for Verdant Stays: eyebrow "Property management · Isle of Brann · wholly owned", name "Verdant Stays", text "Short-stay rental management on behalf of owners: listings, bookings, guests, and upkeep.", discover link to https://umbrameridian.example/verdant-stays. Below the canvas, the same two companies appear as static cards for no-JavaScript and screen-reader access, each with a circular orb that tilts in 3D toward the pointer: perspective 1000px, rotateX and rotateY from pointer position, transition transform 700ms cubic-bezier(0.2, 0.7, 0.1, 1) and box-shadow 700ms (CSS-measured), with a moving highlight. Company cards reveal faster than standard: opacity 400ms ease, transform 600ms cubic-bezier(0.2, 0.7, 0.1, 1) (CDP-rendered). A stats row counts up on scroll: two companies, two countries, founded 2026, each counter running 1600ms with easing 1 - (1 - t) cubed at threshold 0.6 visibility (JS-measured).

## §7 The group — principles
Section head: eyebrow "The group", with a hairline under the head whose gradient line scales from 0 to 1 over 1600ms cubic-bezier(0.2, 0.7, 0.1, 1) after a 200ms delay (CDP-rendered). Three principle blocks, numbered, each revealing with the standard 800ms opacity and 1000ms transform pair, staggered by 120ms steps:
- 01 Long term — We hold companies for the long run. No flipping, no quarterly pressure.
- 02 Independence — Each company keeps its own name, clients, and team.
- 03 One governance — Capital, structure, and control sit with the holding.
A scrubbed paragraph follows where words brighten from opacity 0.13 as the visitor scrolls, each word transitioning opacity and colour over 500ms ease (CSS-measured). Eclipse artwork repeats here as a code-drawn SVG: twinkling star points with per-star durations between about 2000ms and 6000ms and negative delays, drifting particles between about 4500ms and 8000ms, a moon cycle of 12000ms, and zoom layers of 16000ms with the second offset by -8000ms. All of these rendered in the capture in large numbers and are specified in the table.

## §8 Showcase and contact
Showcase section: eyebrow "Built by Lumenforge", headline "A showcase of what we build.", text explaining that this website, its universe scene, its voice, and its music were created by the holding's technology company, and that the same know-how is put to work for its companies. A recognition line names two fictional honours: "Recognised in December 2026 by the Meridian Design Prize (special mention for interface and innovation) and the Port Sable Site of the Day jury." Award links are pill outlines transitioning opacity and transform over 250ms. A call-to-action button reads "Talk to Lumenforge" and links to https://umbrameridian.example/talk. Contact section: headline "A question for the group?", text "For partners, banks, and investors. Customer enquiries go directly to the website of the company concerned.", a large email link contact@umbrameridian.example with an underline that grows over 300ms ease, and a write-to-us button. The contact block reveals with the standard pair and a 700ms delay on its call to action (CDP-rendered).

## §9 Footer and legal
Footer on black with a hairline top border. Large serif wordmark UMBRA MERIDIAN, tagline "Where everything begins.", the eclipse artwork repeated as a small looping SVG, awards line naming the two fictional honours, and a legal block in small stone-grey text: publisher name, fictional registered seat in Port Sable, fictional registration number written in words as "registration seven one four two", contact email contact@umbrameridian.example, hosting described generically as a fictional cloud provider, a privacy note stating the site sets no cookies and stores nothing on the device, anonymous audience measurement with no identifier, locally served fonts, and a trademark note for the two company names. A credit line reads "Worlds recreated in code after public telescope imagery" without naming any agency. Copyright line: "© 2026 Umbra Meridian Holding. All rights reserved." Footer links transition opacity over 250ms and colour over 300ms on hover. The footer eclipse artwork uses the same twinkle and drift animations as section 7, which is why the capture recorded hundreds of small animation events.

## §8A Motion Table
Trust order used here: CDP-rendered values first, then CSS-measured declarations, then JS literals. Capture disclosure: the domcontentloaded variant with interaction timed out twice on the heavy 3D page, so the successful capture used the commit variant with media and font requests blocked, a six-second settle, and four scroll steps. It recorded 449 Animation-domain events. Excluding four intro-overlay artefacts (two wordmark animations and the overlay opacity and visibility transitions), 445 events are genuine page motion: 200 star twinkles, 135 particle drifts, 77 reveal transitions, eclipse cycle layers, satellites, the scroll cue, and the play-button pulse. A second commit-variant run recorded 282 events and a mobile pass at 390px width with no horizontal overflow. Rendered-versus-declared differences: the intro wordmark rendered at 900ms with 150ms and 200ms delays against a declared 1300ms with 350ms delay, because a page-transition variant overrides it; hero headline words rendered at 900ms cubic-bezier(0.2, 0.75, 0.1, 1) with 45ms stagger against a declared 1250ms with delay calc(1200ms + index times 70ms), because the capture joined after the intro had already advanced the timeline; several reveal transitions rendered slightly under their declared durations (about 976ms against 1000ms, about 779ms against 800ms) because they were interrupted and restarted by scrolling. Implement the declared values; the rendered values prove the same curves run. Library: none for the core page, vanilla JavaScript with IntersectionObserver, canvas 2D, and CSS transitions; the reference also ships a WebGL library for the optional universe scene, which this replica replaces with a placeholder, so no library is required. Free alternative is therefore the implementation itself. Reduced-motion fallback for every row: the stylesheet sets animation none and transition none with important priority, canvases draw one static frame, counters show final values, and the intro never appears.

| # | Element / trigger | Property from → to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Intro ring draw, on load | stroke-dashoffset 227 → 0 | 1100ms | cubic-bezier(0.6, 0, 0.2, 1) | CSS-measured |
| 2 | Intro halo, on load | opacity 0 → 1 | 800ms, delay 750ms | ease | CSS-measured |
| 3 | Intro wordmark, on load | opacity 0 → 1, rise | declared 1300ms delay 350ms; rendered 900ms delays 150ms and 200ms | cubic-bezier(0.2, 0.7, 0.1, 1) declared | CDP-rendered |
| 4 | Intro overlay exit | opacity 1 → 0, visibility hidden | declared 1000ms delay 150ms; rendered 550ms | ease | CDP-rendered, artefact class |
| 5 | Hero headline words, on load | translateY 110% → 0 inside masks | declared 1250ms delay 1200ms + 70ms per word; rendered 900ms stagger 45ms | cubic-bezier(0.2, 0.75, 0.1, 1) | CDP-rendered |
| 6 | Hero sub-headline and eyebrow reveal | opacity 0 → 1, translateY 28px → 0 | transform 900ms delay 400ms; eyebrow delay 550ms | cubic-bezier(0.2, 0.7, 0.1, 1) | CDP-rendered |
| 7 | Standard scroll reveal, most blocks | opacity 0 → 1 over 800ms; translateY 28px → 0 over 1000ms | delays 0ms, 120ms, 150ms, 240ms by element | ease opacity; cubic-bezier(0.2, 0.7, 0.1, 1) transform | CDP-rendered |
| 8 | Company card reveal | opacity 0 → 1; translateY 28px → 0 | 400ms opacity; 600ms transform | ease; cubic-bezier(0.2, 0.7, 0.1, 1) | CDP-rendered |
| 9 | Section head hairline draw | scaleX 0 → 1, origin left | 1600ms, delay 200ms | cubic-bezier(0.2, 0.7, 0.1, 1) | CDP-rendered |
| 10 | Header scrolled state | background, padding, border colour | 500ms each | ease | CDP-rendered |
| 11 | Nav underline, hover | scaleX 0 → 1 gold gradient | 500ms | cubic-bezier(0.2, 0.7, 0.2, 1) | CSS-measured |
| 12 | Menu button lines, toggle | transform to cross | 250ms | ease | CSS-measured |
| 13 | Sky zoom, ambient | scale drift alternate | 24000ms infinite alternate | ease-in-out | CSS-measured |
| 14 | Corona pulse, ambient | opacity and scale breathing, 760px disc, blur 6px | 10000ms infinite | ease-in-out | CSS-measured |
| 15 | Streamer rays rotation | rotation 0deg → 360deg, opacity 0.55 | 90000ms infinite | linear | CSS-measured |
| 16 | Ring bead pulse | scale and glow on the corona ring | 12000ms infinite | ease-in-out | CSS-measured |
| 17 | Satellites orbit | circular orbit around disc | 14000ms and 18000ms infinite | linear | CDP-rendered |
| 18 | Play button ring pulse | ring scale and fade | 2600ms infinite | cubic-bezier(0.2, 0.6, 0.3, 1) | CDP-rendered |
| 19 | Scroll cue line | scaleY from top, fade | 2400ms infinite | cubic-bezier(0.6, 0, 0.2, 1) | CDP-rendered |
| 20 | Hero background fade in | opacity 0 → 1, saturate 1.05, contrast 1.04 | 2000ms | ease | CSS-measured |
| 21 | Eclipse artwork star twinkle | opacity twinkle per star | about 2000ms to 6000ms each, negative delays, infinite | ease-in-out declared | CDP-rendered |
| 22 | Eclipse artwork particle drift | drift and fade per particle | about 4500ms to 8000ms each, negative delays, infinite | cubic-bezier(0.45, 0, 0.9, 0.6) declared | CDP-rendered |
| 23 | Eclipse cycle layers | moon, corona, diamond, aspiration cycle | 12000ms infinite; intro variant 4000ms once | ease and cubic-bezier(0.5, 0, 0.3, 1) | CDP-rendered |
| 24 | Eclipse zoom layers | scale zoom, second layer offset | 16000ms infinite, second delay -8000ms | linear | CDP-rendered |
| 25 | Grain overlay | background position jumps | 900ms steps(4) infinite, opacity 0.055 | steps(4) | CSS-measured |
| 26 | Cursor glow follow | translate3d lerp toward pointer, factor 0.12 per frame; fade in 600ms | frame-based | lerp 0.12 | JS-measured |
| 27 | Magnetic buttons | translate 0.18 horizontal and 0.28 vertical of pointer offset | transition 350ms transform, 300ms border and background | cubic-bezier(0.2, 0.7, 0.1, 1) | JS-measured |
| 28 | Company orb tilt | perspective 1000px rotateX and rotateY from pointer | 700ms transform and box-shadow | cubic-bezier(0.2, 0.7, 0.1, 1) | CSS-measured |
| 29 | Orbit canvas particles | 1700 fine-pointer or 750 touch particles, flatten 0.34, gravity radius squared 52000, click ripple 1600ms, hover time scale 0.25 | frame-based | physics constants | JS-measured |
| 30 | Starfield canvas | 260 fine-pointer or 120 touch stars, scroll velocity drift | frame-based | physics constants | JS-measured |
| 31 | Stat counters, scroll into view | number 0 → final at threshold 0.6 | 1600ms | 1 - (1 - t) cubed | JS-measured |
| 32 | Scrub paragraph words | opacity 0.13 → 1 and colour, scroll-linked | 500ms per word transition | ease | CSS-measured |
| 33 | Award and footer links, hover | opacity and transform; colour | 250ms; 300ms | default ease | CSS-measured |
| 34 | Contact underline, hover | width grow | 300ms | ease | CSS-measured |
| 35 | Dialog open, film lightbox variant | scale and fade in | 700ms | cubic-bezier(0.2, 0.7, 0.1, 1) | CSS-measured |

Scroll behaviour summary: native scrolling with a fixed starfield that drifts faster while scrolling; reveals trigger once at threshold 0.01 visibility for canvases and per-element delays for text; the header gains its background after a short scroll; no scroll-jacking, no pinned sections in the core page, the optional universe scene is a placeholder that never captures scroll.

## Responsive
Breakpoints: 1100px, 900px, 761px, 760px, 560px, 400px, 380px, 374px. Mobile capture at 390 by 844 in the commit variant showed inner width 390px and scroll width 390px with no horizontal overflow; the headline size could not be read in that run because the page was still committing, so mobile sizes below are media-query derived and labelled as such.
- At 900px and below: section padding bottom drops from 130px to 90px; company cards stack; orbit info card moves to the bottom, left and right at --pad, top auto, width auto, no vertical centring transform.
- At 760px and below: navigation collapses to the menu button; hero headline 40px (media-query derived); lead clamp(24px, 6.4vw, 32px); hero company chips stack full width; stats row wraps.
- At 560px, 400px, 380px, and 374px: label sizes step down to 9px to 10px, pill buttons keep 44px minimum height, award pills keep 44px minimum width and height.
- Touch devices: orbit particles drop to 750, starfield to 120, instruction line switches to the tap wording, magnetic buttons and cursor glow disabled, company tap opens the same info card.
- Safe-area insets widen --pad on notched phones; the dialog close button respects the top inset.

## What does not exist
- No real WebGL universe, no wormhole journey, no voice or music playback: labelled placeholders only.
- No real company websites, no client login, no investor portal, no contact form. Discover and talk links are example addresses.
- No light theme, no cookie banner, no chat widget, no newsletter form.
- No photographs or telescope imagery of any kind.
- No prices, no shop, no checkout, no booking flow for the property company.
- No analytics identifiers; the privacy note describes anonymous counting only.

## Build
Single HTML file with embedded CSS and JS, or a small static project with one stylesheet and one script; either is acceptable. Use semantic landmarks: header, main, section per chapter with aria-labelledby, footer. Define colour and type as custom properties. Add a js class to the html element from an inline script so hidden reveal states only apply when animation will run. Implement reveals with IntersectionObserver adding an in class, honouring per-element delay custom properties. Implement the starfield and orbit as two canvas modules with the exact particle counts, flatten factor, gravity radius, ripple lifetime, and hover time scale in rows 29 and 30; pause both when off-screen or when the tab is hidden; cap device pixel ratio at 2. Implement counters with requestAnimationFrame over 1600ms and the cubic ease-out. Implement magnetic buttons and orb tilt only when matchMedia hover hover and pointer fine both match. Implement the intro overlay so it always clears by 3000ms even if fonts stall, and never shows under reduced motion. Eclipse artwork: inline SVG with per-star custom properties for duration and negative delay, matching rows 21 to 24. Placeholder panels: aspect-ratio set, background #000000 with a hairline border, centred caption in stone grey, role img with an aria-label repeating the caption. No library is required; if you use one for convenience, the page must still pass every verify step with it removed.

## Verify
- Load at 1920 by 1000: intro ring draws, wordmark rises, overlay clears, hero headline words rise masked, corona pulses, satellites orbit, scroll cue loops.
- Scroll slowly: header gains background over 500ms; each block reveals once with the 800ms and 1000ms pair; section hairlines draw over 1600ms; counters count over 1600ms.
- Hover the orbit: particles bend toward the pointer, time slows over a company body, click opens the correct info card, close returns focus.
- Hover buttons and orbs: magnetic pull at 0.18 and 0.28 factors, orb tilt with moving highlight, nav underlines grow gold.
- Resize to 390 by 844: no horizontal overflow, menu button appears, orbit card docks to the bottom, tap wording shows.
- Enable reduced motion: no intro, static canvases, instant reveals, final counter values.
- Disable JavaScript: all copy, both companies, principles, and legal text readable; placeholders labelled.
- Check colour with a picker: ground #000000, ivory #EDEAE4, corona #FFF8EB, orange #FF4F00, green #084030, gold #BF8E4E.
- Confirm no currency symbols anywhere and every external-looking link ends at an example address.
