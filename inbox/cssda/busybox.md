---
title: Emberline Systems — Intake Automation for Busy Law Firms
sourceUrl: https://busybox.io/
siteType: SaaS & Tech
author: tole
tags: dark, legal-tech, automation, scroll-story, diagram
---

# Emberline Systems — Intake Automation for Busy Law Firms

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page marketing site for a fictional legal-technology automation studio. You work from this specification alone: every colour, size, duration, and easing below was measured from the live page's own homepage markup, its linked stylesheet, its linked scripts, and a rendered capture of the page at desktop and mobile sizes. Where something could not be observed, this specification says "not recorded" — you must not invent a value to fill the gap. All brand names, people, copy, prices, and contact details in this document are invented; keep them invented in the build and never substitute a real company, product, or domain.

## Goal

Produce one long, dark, ember-lit scrolling page that sells enquiry-to-client automation to busy law firms. The page must feel like a precision instrument: hairline axes, corner brackets, a wireframe cube motif, small numbered labels, and large tightly-tracked medium-weight headlines over a near-black warm-brown ground with a photographic ember backdrop fixed behind the first screen. The visitor journey is: a brief branded loading sequence with a percentage counter, a full-height hero, three illustrated "problem" cards that dim and brighten as they pass the viewport centre, a systems diagram with five numbered solution rows that activate one at a time on scroll, a benefits block, a pinned five-step process sequence driven by scroll, a four-panel expanding "what we build" accordion, a large closing call to action, and a quiet footer. Every call to action is the same understated underlined text link with a small asterisk-like star that expands on hover; there are no filled pill buttons anywhere.

## Rules

- One page only. In-page anchor navigation to Home, Solutions, Process, and Work; no other routes are built.
- Fictional content only. The studio is "Emberline Systems"; contact is hello@emberline.example; every booking link points to https://book.emberline.example/call and every legal/social link to an .example address.
- Media are labelled placeholder boxes: a full-bleed hero photograph placeholder, small cube/diagram placeholders, and logo-mark placeholders. Never hotlink or reproduce real imagery, logos, or screenshots.
- No cookie banner, consent dialog, or privacy prompt is replicated, even if one would normally appear.
- No filled buttons, no cards with drop shadows, no rounded-corner containers: the visual language is hairlines, brackets, blur, and opacity. The only true circles are the custom cursor dot and small diagram nodes/rings.
- Motion must use the measured durations and easings in §8A. Anything marked "not recorded" gets a restrained default or none at all — do not fabricate a millisecond value and present it as measured.
- Respect prefers-reduced-motion: a reduced-motion media query exists in the measured stylesheet; honour it by disabling the loading sequence, scrubbed sequences, and looping diagram motion.
- The custom cursor, pointer parallax, and hover expansions apply only where a fine pointer with hover exists; touch devices get the static layout with scroll-driven states only.
- Text is real text, never baked into images. Diagram labels are real text positioned over placeholder geometry.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, taken from the homepage's own stylesheet variables and rules; alpha variants of these exist throughout and should be derived by opacity, not by adding new hues):

- `#1a0805` — page background base, a near-black warm brown; also the browser theme colour.
- `#0c0302` — deepest ground behind everything, used on the root element so overscroll never flashes light.
- `#f2e3e0` — primary foreground: warm off-white body text, hairlines, underlines, diagram strokes. Most secondary text is this colour at 50–70% opacity; headline gradients fade from full strength to roughly 70% of it.
- `#ecc0b7` — warm blush used sparingly for the hero eyebrow label at 70% opacity.
- `#bf8276` — muted rose-brown for section titles in the benefits and build blocks and for quiet diagram accents.
- `#f33809` — ember orange-red, the single saturated accent: it glows up from the bottom of the loading screen gradient, tints radial washes behind the results/process area, and marks alert dots and "no sync / too slow" tags inside the problem diagrams. Use it as light, not as a fill for buttons or large panels.
- `#140e0d` — neutral near-black shade layer that fades in over the fixed hero backdrop as the visitor scrolls into the solutions section, darkening the photograph so diagram text stays legible.

Type, described by character only: one neutral grotesque sans with a full variable weight range does almost everything — headlines, body, labels, numbers. Headlines are medium weight (500), very tightly tracked (about −6% of font size, e.g. −3.24px at 54px), with line-height at or just below font size (54/53, 56/54, 46/44, 76/76). Body copy is 14–16px regular-to-medium with slight negative tracking (−0.42px to −0.96px) and 16–20px line-height. A second, warmer humanist sans at medium weight appears in a few diagram/UI labels; if unavailable, the primary sans at 500 is an acceptable stand-in — do not introduce a serif or a display face. Measured sizes to reuse: hero title 54px, problem headline 56px, section titles 46px, closing headline 76px, accordion headings 22px, nav/menu/row text 16px, card body 14px, micro-labels 12px, loading counter 54px with tabular numerals. The logo wordmark sits at roughly 18px medium with tight tracking beside a 31×31px mark placeholder. Page padding is 20px on desktop and 16–20px on small screens; content columns are wide and centred (problem cards 928px, solution rows 1164px at full width), separated by hairlines at 15% white rather than by boxed backgrounds.

## §2 Loading sequence

On first load the page is held behind a full-screen loader: a vertical gradient from near-black at the top to ember `#f33809` rising from below the fold of the gradient, the logo lockup (mark placeholder plus wordmark plus a small ®-style superscript) centred, hairline horizontal and vertical axes crossing behind it, a wireframe cube placeholder with dashed edges, and a large tabular percentage counter at the bottom-left starting at "000%". The counter is script-driven over 2800ms with a gentle in-out power curve; the logo and counter then fade and blur out over 900ms while the hero backdrop scales down from about 1.13 and fades in over 2200ms, and the hero axes draw themselves over 2400ms. Content behind the loader is hidden until the sequence completes; with scripting disabled the loader must not appear at all and the page must be immediately readable. Exact counter easing steps beyond the 2800ms in-out curve: not recorded. Do not add a spinner, progress bar, or "skip" control — none exists.

## §3 Fixed backdrop, header, and menu

Behind the whole page sits a fixed full-viewport stage: the hero photograph placeholder (full-bleed, cover-cropped, with 1440/2200/2880-wide variants), a grain overlay, and the `#140e0d` shade layer whose opacity is scroll-scrubbed — it rises to 0.86 as the solutions section enters and eases back to 0.4 across the closing call to action. Because the stage is fixed, later sections scroll over a darkened, still ember backdrop; sections themselves are transparent except for radial ember washes.

The header is fixed, transparent, 20px padded, logo left, navigation right, with a hairline bottom border and backdrop blur that fade in once scrolled (500ms ease). Desktop nav items are 16px, 60% opacity at rest, each followed by a small star glyph that is collapsed to zero width; on hover or when active, opacity rises and the star expands (max-width 300ms, opacity 250ms) while a 1px underline draws in from the left over 450ms. The header's right end carries the "Book a call" underlined link. Once the visitor scrolls past roughly 40px, the inline nav links fade out with a 6px blur over 400ms and a centred burger control (a 52×22px hit area with a small two-line glyph placeholder) fades in after a 150ms delay; scrolling back to the top reverses this. Activating the burger opens a centred floating menu panel, 369px wide, translucent near-black with a heavy 37px backdrop blur, containing a small "Navigation" label at 20% opacity and the four nav items stacked; the panel slides down from above over 700ms and its children un-blur and rise 6px with staggered delays of 120/170/220/270/320ms. The menu closes on item click, outside click, or Escape, returning focus to the burger. On narrow screens (≤720px, and tablet widths up to about 1024px) the inline nav is never shown and the burger is always visible.

A custom cursor replaces the pointer on fine-pointer devices: a 10px white dot in difference blend mode that fades in over 300ms on first move and scales up smoothly over 350ms when hovering links, buttons, or diagram cubes (rendered scale reached about 3.2× over interactive elements). It never appears on touch devices.

## §4 Hero

Full viewport height (minimum 780px), content anchored low-left within a 497px column: an 18px blush eyebrow line ("Less admin, more closing"), the 54px headline "Intake automation for busy law firms", a 16px supporting paragraph explaining that firms convert more clients with less administrative work through automation and systems integration, and a contact row with the hello@emberline.example address and a small corner-bracket glyph. Behind the text, the measured decoration is a large hairline axis cross with six short tick lines and the wireframe cube motif positioned right of centre; the vertical axis animates its extent over 1400ms on entry. Hero text lines reveal with opacity and blur resolving over 1100ms, staggered 60ms per line with an 80ms base offset per group. On scroll, the heading group and body drift at different rates (parallax translate) and fade — exact parallax distances: not recorded; keep the effect subtle. No hero button, no scroll indicator arrow, no client logos.

## §5 Problem section

A centred 56px headline, "The gap between an enquiry and a signed client", under a small "The problem" label, in a 556px-tall header block, followed by three wide cards (928px, hairline top and bottom borders, corner-bracket marks at each corner) stacked with 20px gaps. Each card pairs a numbered heading and short paragraph on one side with an animated diagram placeholder on the other:

1. "Same input, three systems" — a mock intake form (name, email, phone fields) beside three disconnected system chips labelled with generic practice-management, compliance-check, and client-relationship abbreviations, a "No sync" tag, dashed connectors that draw in, and dots that pop with a back-out ease.
2. "AI feels too risky to touch" — a cube placeholder orbiting a ring, with "Sensitive data" tags, a red alert line and dot, and a slow looping sequence: the ring rotates a full turn over 60000ms linear, a halo pulses scale 1→1.3 and opacity over 900ms sine in-out yoyo, and the cube nudges toward the alert dot and back on a repeating timeline.
3. "Paying for enquiries that don't convert" — client and firm nodes that slide apart, runner dots travelling the connector path on a 1500ms linear loop (staggered 500ms), and "Too slow / No follow up / No reply" tags cycling in and out with blur.

Only the card nearest the viewport centre is fully opaque; the others dim to 35% over 700ms, and the centred card's diagram plays its entrance timeline (elements fade, un-blur, clip-reveal connectors over roughly 400–1200ms each, staggered 70–120ms) while off-centre diagrams reverse and stop their loops. Below the cards, a centred line "Sounds familiar? We can fix it." with the standard "Book a call" link. Diagram geometry is placeholder line-work; labels are real text. Precise diagram coordinates: not recorded — approximate the compositions, keep the labels and motion character.

## §6 Solutions diagram and rows

Headline "One system. Doing the selling for you." over a large orbital diagram placeholder: a central cube, two elliptical orbit rings, horizontal/vertical/diagonal hairline axes, and six labelled nodes around it (client-relationship, document management, e-signature, billing, messaging, email/calendar, practice management, intake forms — eight short labels in the measured page; keep eight generic system labels). On entry the orbits fade and scale from 0.8 over 1400ms staggered 150ms, axes draw over 1200ms, the cube pops in over 800ms with back-out easing, connectors clip-reveal over 900ms staggered 80ms, and node labels un-blur over 600ms staggered 70ms. Runner dots then loop along the connectors (1600–2100ms each, staggered 270ms, repeating with a 400ms pause). The whole diagram parallaxes gently with scroll (orbit layer translating about ±70px across the section) and, on fine pointers, leans a few pixels toward the cursor with 1200–1600ms power-out smoothing.

Beneath the diagram, five numbered solution rows (1164px wide, hairline-separated, each with number, 22–24px heading, paragraph, corner brackets, and a "Book a call" link): "Set up right", "One system, not three", "AI, under control", "Enquiries that move", "Sales, on autopilot" — copy invented in the same spirit, two sentences maximum each. Rows rest at 50% opacity; the row nearest viewport centre rises to full opacity over 600ms, its corner brackets and call-to-action fade in over 400ms, and the others settle back. Only one row is active at a time; there is no click interaction on the rows themselves.

## §7 Benefits, process, and build

Benefits: a two-column block headed "What you actually get back" (46px, muted rose) with a supporting line and "Book a call" link on the left, and four short benefit entries on the right — more time/less busywork, fewer delays/more revenue, nothing living in one person's head, consistency that scales — each a 22px heading over a 14px paragraph, revealed with fade, blur, and a 14px rise over 900ms staggered 80ms when the block enters. A radial ember wash glows behind this whole region.

Process: a pinned full-height sequence (minimum 780px) titled "From call to running system". Five steps — Discovery call, The priority, The build, The handover, The result — share one centred stage; as the visitor scrolls through the pin, a horizontal timeline strip with tick marks translates, the active step's number, heading, and paragraph crossfade (outgoing blurs to 8px and fades over 350ms with 40ms stagger; incoming un-blurs from 10px — incoming duration not recorded), and a soft glow tracks progress. Step text is centred, headings large, paragraphs narrow. On touch/small screens the pin still applies but pointer-tracking of the timeline is disabled. Total scroll length of the pin: not recorded; choose a length that gives each step a comfortable dwell without trapping the visitor.

Build: headed "What we actually build" (46px rose) beside a horizontal expanding accordion of four panels (each 442×489px at rest in the measured layout): "Built around you", "Your client system, actually working", "Sales that converts", "Yours, forever". The open panel grows via flex-grow over 800ms while siblings compress; its paragraph fades and rises in over 700ms after a 350ms delay, and its small diagram placeholder (cube, account chips labelled Email/Calendar/Documents/Billing, an "Enquiries → Signed" flow) becomes visible. Panel headings are 22px at 60% opacity, full opacity when open. Clicking or tapping a heading opens that panel; exactly one is open at a time. Small screens stack the panels vertically — exact stacked heights not recorded.

## §8 Closing call to action and footer

The closing block centres a 76px gradient headline, "Stop giving enquiries away to competing firms", over a large decorative axis-and-cube line drawing that fades and scales from 0.9 over 2000ms on entry while its axis draws over 2200ms; the "Book a call" link rises 14px, un-blurs, and fades in over 1100ms after a 350ms delay. The footer follows after a generous 176px gap: centred logo lockup, the one-line studio description, a "Book a call" link, then Navigation and Social link columns (social entries are generic .example links), a copyright line for Emberline Systems, the hello@emberline.example address, and Terms / Privacy / Cookies text links. Footer elements reveal with a 12px rise, blur, and fade — duration not recorded; footer link underlines reuse the 450ms draw-in, and legal links fade opacity over 300ms on hover. No newsletter form, no address block, no map.

## §8A Motion Table

Measured rows only. "Rendered" means observed starting in the capture; "stylesheet" means a transition declared in the homepage's linked CSS; "script" means a duration/easing literal in the homepage's linked scripts. Unobserved motion is listed as not recorded rather than estimated.

| Element / trigger | Property | Duration | Easing | Source |
|---|---|---|---|---|
| Loader counter, on load | percentage count 0→100 | 2800ms | power1.inOut | script |
| Loader logo + counter exit | opacity, blur 6px | 900ms | power2.out | script |
| Hero backdrop entrance | scale ≈1.13→1, opacity | 2200ms | not recorded | script |
| Hero axes draw | scaleX / scaleY 0→1 | 2400ms | power2.out | script |
| Hero text lines reveal | opacity, blur 12px→0 | 1100ms, stagger 60ms | power2.out | script |
| Hero vertical axis extent | top/bottom | 1400ms | cubic-bezier(.65,0,.35,1) | stylesheet |
| Header border + backdrop blur, on scroll | border-color, backdrop-filter | 500ms | ease | rendered + stylesheet |
| Nav links hide when scrolled | opacity, blur 6px, visibility | 400ms | ease | rendered + stylesheet |
| Burger appear when scrolled | opacity (150ms delay in) | 400ms | ease | rendered + stylesheet |
| Nav / footer link underline, hover | scaleX 0→1 | 450ms | cubic-bezier(.65,0,.35,1) | rendered + stylesheet |
| Nav / button star expand, hover | max-width 300ms; opacity 250ms | 300ms / 250ms | cubic-bezier(.22,1,.36,1) / ease | stylesheet |
| Button opacity, hover | opacity | 250ms | ease | rendered + stylesheet |
| Button underline second stroke, hover | scaleX, 120ms delay | 450ms | cubic-bezier(.65,0,.35,1) | stylesheet |
| Menu panel open | translateY slide-down | 700ms | cubic-bezier(.22,1,.36,1) | rendered + stylesheet |
| Menu children open | blur 6px→0 500ms; rise 6px 600ms; delays 120–320ms step 50ms | 500ms / 600ms | ease / cubic-bezier(.22,1,.36,1) | rendered + stylesheet |
| Custom cursor fade in | opacity | 300ms | ease | rendered + stylesheet |
| Custom cursor dot scale, hover target | transform scale | 350ms | cubic-bezier(.22,1,.36,1) | rendered + stylesheet |
| Problem card dim / undim, scroll centre | opacity 1↔0.35 | 700ms | cubic-bezier(.22,1,.36,1) | rendered + stylesheet |
| Problem diagram entrances, card centred | opacity, blur, clip-path connectors, pop dots | 400–1200ms, stagger 70–120ms | power2/power3.out, back.out(2–3) | script |
| Problem ring rotation, loop | rotation 360° | 60000ms | linear | script |
| Problem halo pulse, loop | scale 1→1.3, opacity | 900ms yoyo | sine.inOut | script |
| Problem runner dots, loop | path travel, opacity | 1500ms, stagger 500ms | linear | script |
| Solution row activate, scroll centre | opacity 0.5→1 | 600ms | cubic-bezier(.22,1,.36,1) | rendered + stylesheet |
| Solution row corners + CTA, activate | opacity | 400ms | ease | rendered + stylesheet |
| Solutions orbits entrance | opacity, scale 0.8→1, stagger 150ms | 1400ms | power3.out | script |
| Solutions axes draw | scaleX 0→1 | 1200ms | power3.out | script |
| Solutions cube pop | opacity, scale 0.6→1 | 800ms | back.out(2) | script |
| Solutions connectors reveal | clip-path, stagger 80ms | 900ms | power2.inOut | script |
| Solutions node labels | opacity, rise 6px, blur, stagger 70ms | 600ms | power3.out | script |
| Solutions runner dots, loop | path travel | 1600–2100ms, stagger 270ms, 400ms repeat delay | power1.in | script |
| Solutions pointer parallax | translate lean | 1200ms (diagram), 1600ms (orbits) | power3.out | script |
| Backdrop shade, scroll scrub | opacity 0→0.86→0.4 | scroll-linked, ms not recorded | linear scrub | script |
| Benefits entries reveal | opacity, blur, rise 14px, stagger 80ms | 900ms | power3.out (defaults) | script |
| Process step exit, scroll | opacity, blur 8px, stagger 40ms | 350ms | power2.in | script |
| Process step enter, scroll | opacity, blur 10px→0 | not recorded | not recorded | script (partial) |
| Accordion panel expand, click | flex-grow | 800ms | cubic-bezier(.65,0,.35,1) | stylesheet |
| Accordion text in, panel open | opacity, rise 8px, 350ms delay | 700ms | ease / cubic-bezier(.22,1,.36,1) | stylesheet |
| Accordion heading opacity | opacity | 400ms | ease | stylesheet |
| Diagram cube hover | scale | 500ms | cubic-bezier(.34,1.56,.64,1) | stylesheet |
| Diagram cube filter, hover | filter | 350ms | ease | stylesheet |
| Closing decoration entrance | opacity, scale 0.9→1 | 2000ms | power3.out | script |
| Closing axis draw | scaleX 0→1 | 2200ms | power2.out | script |
| Closing CTA reveal | opacity, rise 14px, blur 8px, 350ms delay | 1100ms | power3.out | script |
| Footer reveal | opacity, rise 12px, blur 6px | not recorded | not recorded | script (partial) |
| Legal link hover | opacity | 300ms | ease | stylesheet |
| Smooth-scroll anchor jump | scroll position | 800ms | cubic (1−(1−t)³) | script |
| Text scramble on labels | character scramble | not recorded | not recorded | script (present, timing unmeasured) |

## Responsive

Measured breakpoints: ≤720px (primary mobile), 721–1023px (tablet: inline nav hidden, burger shown), ≤1023.98px (diagram/loader adjustments), ≤1100px and ≤1199px (column width reductions), ≤999px (one component), hover:none (cursor and hover states off), and prefers-reduced-motion. At ≤720px page padding tightens, the loader counter drops to 40px, loader decoration scales to 0.66, problem diagrams scale to fit their card width, and nav is burger-only. Hero remains full-height with a 780px minimum on desktop; its exact mobile minimum is not recorded. Solution rows and problem cards are fixed wide columns on desktop (1164px / 928px) that must become fluid with side padding below those widths; the exact fluid behaviour between 1024px and 1164px was not separately verified. The pinned process and expanding accordion exist at mobile size in the capture, but their precise mobile geometry (pin length, stacked panel heights) is not recorded — keep them functional and legible rather than pixel-identical. Verified viewports: 1440×900 desktop and 390×844 mobile, both rendering the full sequence with scroll-driven states; intermediate sizes are inferred from the breakpoint list, not directly observed.

## What does not exist

No pricing table, no testimonials or client logos, no case-study cards, no blog, no team section, no FAQ, no contact form (booking is an external link, contact is an email address), no chat widget, no filled or pill buttons, no drop shadows, no rounded card containers, no carousel, no video, no audio, no cookie/consent banner in the build, no search, no language switcher, no dark/light toggle (the page is dark only), and no secondary pages — Terms, Privacy, and Cookies are footer text links to .example addresses, not built routes.

## Build

Build a single static page (semantic sections: header, hero, problem, solutions, benefits/process, build, closing, footer) with the fixed backdrop stage behind it, the loader overlay, and the floating menu. Use CSS custom properties for the seven palette values and derive all tints by opacity. Implement scroll-centre activation for problem cards and solution rows with an intersection/centre-distance check, the pinned process with a scroll-scrubbed timeline strip, the flex-grow accordion, the burger/menu state machine with Escape and outside-click handling, the difference-blend cursor on fine pointers only, and smooth anchor scrolling at 800ms cubic. Diagram placeholders are inline SVG line-work (axes, orbits, cubes, connectors) with real text labels; the hero backdrop is a labelled placeholder box with responsive width variants. All invented copy follows the headings and structure above; every link is an .example address and the only email is hello@emberline.example. Gate all looping and scrubbed motion behind prefers-reduced-motion, and ensure the page is fully readable with scripting disabled (no loader, all sections visible, accordion first panel open).

## Verify

Check at 1440×900 and 390×844: loader counts to 100% in about 2.8s and clears without trapping scroll; hero headline, eyebrow, and contact row sit low-left over the backdrop; scrolling past ~40px swaps nav links for the burger and the menu opens with staggered un-blur; each problem card undims only at viewport centre and its diagram loops only while centred; exactly one solution row is fully opaque at a time with its call to action visible; the process pin advances through all five steps and releases; the accordion expands one panel at a time over ~0.8s; the closing headline and footer reveal on entry; hover underlines draw in ~450ms and stars expand; the cursor dot scales over links on desktop and never appears on touch; no horizontal scrollbar at either size; no cookie banner anywhere; every link and email uses an .example address; and with reduced motion enabled, content appears without the loader, pin scrubbing, or loops.
