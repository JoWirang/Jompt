---
title: Velmora — Hi-Hat Isolation Enclosure for Drum Recording
sourceUrl: https://www.hhhusher.com/
siteType: Landing Page
author: tole
tags: product, music, scroll-animation, video-hero, ecommerce
---

# Velmora — Hi-Hat Isolation Enclosure for Drum Recording

## Role

You are a senior front-end engineer and motion designer rebuilding a single-product marketing landing page for a patented piece of drum-recording hardware. You care about measured motion: every duration and easing in this specification was observed on the reference page, and anything not observed is explicitly marked "not recorded" rather than invented. You build with semantic HTML, modern CSS, and a small amount of JavaScript for scroll-driven animation, tabbed slideshows, an accordion, and a canvas image-sequence scrub. No framework is required; a component-based stack is acceptable if the rendered result matches.

## Goal

Recreate a long, editorial, cream-and-ink product page that sells one idea: a clamp-on acoustic enclosure that wraps the hi-hat so its piercing wash stops bleeding into the snare microphone. The page must feel like a premium studio-equipment brochure — huge display type, a full-bleed looping hero video, numbered glass tabs, a scroll-scrubbed product rotation, microphone-setup diagrams, a deep FAQ, testimonials, and a giant wordmark footer. The visitor should understand the problem (hi-hat bleed), the mechanism (isolate the source, not the microphone), the fit (14–16 inch hats, installs in about 35 seconds), and be one click from buying at all times via a persistent Buy button.

## Rules

- Fictional brand only: the product is "Velmora", the enclosure is the "Velmora HatShell". All people, quotes, and copy in this document are invented; use them as written or in the same spirit. Never use any real brand name, domain, or social handle.
- All links are placeholders: use `https://velmora.example/...` paths and `hello@velmora.example` for email. Never link to a real store, video host, or social network.
- Media are labelled placeholder boxes: every video, photograph, diagram, and image-sequence frame is a styled box carrying a short label such as `[Hero video: drummer tracking in a dim studio]`. Do not hotlink or generate real media.
- No cookie banner, consent dialog, newsletter pop-up, chat widget, or age gate of any kind.
- Colours: use only the measured palette in §1. Do not introduce extra hues; tints must be opacity variants of palette colours.
- Type: use freely available lookalikes described by character in §1. Do not name or load proprietary typefaces.
- Motion: implement only the timings in §8A. Where a row says "not recorded", choose a tasteful value but do not claim it was measured. Respect `prefers-reduced-motion` by disabling parallax, the image-sequence scrub, and line reveals.
- The page is one long scroll (roughly eleven viewport heights on desktop). No routing, no cart drawer behaviour beyond a button, no checkout.
- Accessibility: tabs and accordion items are real buttons with `aria-expanded` / `aria-selected`; the FAQ answer region uses `aria-labelledby`; focus states are visible; the hero video placeholder has a text alternative; colour contrast of body text on cream must pass WCAG AA.

# Replica Specification

## §1 Palette and type

Measured palette (seven distinct hex values across the whole homepage stylesheet set; use at most these):

| Token | Hex | Role |
| --- | --- | --- |
| Cream | `#f3f1e0` | Page background, text on dark, glass tint base |
| Ink | `#212121` | Body text, dark panels, header backdrop (at ~75% opacity), loader squares |
| Signal yellow | `#ffcc00` | Primary buttons, star ratings, small highlights |
| Brass tan | `#ad9069` | Loader wordmark fill, sparing warm accent |
| White | `#ffffff` | Rare: icon fills inside dark chips |
| Black | `#000000` | Rare: deepest shadow / video letterbox |
| Alert red | `#f53e1c` | Single use: form error text |

Glass surfaces are cream at low opacity (roughly 15% for tabs, 20% for hero buttons) over imagery, with a backdrop blur of about 2.5px on tabs and 5px on the sticky header. Borders on tabs and buttons are 1–2px; the resting tab border is transparent and only colours in on state change.

Type system, by character (three families):

1. **Display sans** — a clean, slightly condensed grotesque with tight apertures, used at medium weight for headlines. Headline sizes are viewport-relative: hero title lines around 8.5vw, section titles 3.2–5.3vw, the footer wordmark up to 12.8vw. Line-height is tight, about 100–110%.
2. **Text sans** — the same grotesque family in a text cut at medium weight for paragraphs, around 0.83–1.39vw on desktop (never below 14px in the build), line-height about 140%.
3. **Mono-flavoured sans** — a monospaced-feeling grotesque used for navigation, identifiers, button labels, and indices. Labels are uppercase, letter-spaced slightly, around 0.83vw. A bold weight of this family carries the numbered identifiers ("01", "02", …) and FAQ group labels; an extra-black weight appears in the loader wordmark.

Layout rhythm: a wide container with side padding around 2.8vw; sections separated by large vertical padding; many sizes (radii, paddings, icon boxes) scale in vw units so the composition holds together from laptop to large monitor. Corner radii are small: 5px on buttons and tabs, up to about 1.3vw on large media cards. Breakpoints observed: 799px (primary mobile switch), 1023px (tablet), 1279px, 1919/1920px (very large screens cap the vw scaling).

## §2 Header and navigation

A fixed header overlays the hero. At rest it is transparent: wordmark left ("VELMORA" in the mono family, with a two-square motif — see §3), centre-left a horizontal menu (Overview, Products, FAQ), right side a language toggle ("EN / FR" style, two-letter codes), a cart-count chip (dark rounded square, cream numeral, minimum width about 1.4vw), and a yellow Buy button. Menu links are mono, uppercase, cream over the hero video; hovering transitions colour over 300ms with the house easing `cubic-bezier(0.32, 0.94, 0.6, 1)`.

On scroll the header becomes "sticky": a backdrop layer fades in (ink at ~75% opacity with ~5px blur, opacity transition 400ms, same easing), the inner top padding shrinks from about 2.78vw to 1.04vw (padding-top transition 400ms), and the whole wrapper can translate vertically with a 750ms transform transition when hiding on scroll-down and returning on scroll-up. These three transitions — 400ms backdrop opacity, 400ms padding, 750ms wrapper transform, all `cubic-bezier(0.32, 0.94, 0.6, 1)` — were directly observed in both desktop and mobile captures.

Mobile (≤799px): menu collapses behind a square icon button (2px ink border, 5px radius, about 2.78vw square on desktop scale, larger touch target on phones). The Buy button remains visible. The exact mobile menu panel animation was not recorded; a simple fade/slide is acceptable.

## §3 Page loader and logo reveal

On first load a full-screen loader plays, then the page is revealed:

1. A wordmark lockup animates: the words are split into characters, each character starts translated −100% on X inside an overflow-hidden mask, then slides to 0 over 500ms with a 25ms stagger and a strong ease-out curve `cubic-bezier(0.22, 1, 0.36, 1)`. One letter (the dotless "i" position in the lockup) then fades out over 100ms after a 200ms (mobile) / 400ms (desktop) delay.
2. Two small squares (about 1.04vw each, ink fill) scale in and grow in height over 1100ms with a 20ms stagger, same ease-out curve, while word groups shift horizontally (500–800ms, ease-in-out curve `cubic-bezier(0.64, 0.03, 0.07, 0.97)`).
3. The whole loader fades out over 1000ms after a 500ms delay (`power2.out`-style ease-out), then is removed from layout.
4. A separate panel wipe exists for page transitions: twenty vertical panels scale Y from 1 to 0 over 800ms (100ms stagger, 200ms delay, ease-out), then scale X to 0 with per-panel duration `(count − index) × 100ms + 500ms` and 60ms stagger. On a plain first load without the animation flag, panels simply fade over 500ms.

The same character-mask wordmark reappears, much larger, in the footer (§11), where characters slide in over 1500ms with a 50ms stagger and the ease-out curve above when scrolled into view. Loader timings are from script literals; treat the loader as decorative — content must be usable even if it is skipped, and it must never block for more than about three seconds.

## §4 Hero

Full-viewport hero. Background: a muted, looping, autoplaying video placeholder `[Hero video: close tracking shot of a drummer, enclosure clamped around the hi-hat, warm studio light]`, slightly overscaled so it can parallax: as the hero scrolls away, the video translates down by 50% of its height, scrubbed linearly to scroll position (start "hero top at viewport top", end "hero bottom at viewport top").

Bottom-left, two stacked headline lines in display sans, cream, each revealed line-by-line from behind a mask (translate Y 100% → 0, opacity 0 → 1, 900ms, 100ms stagger between lines, ease-out). The first line is delayed 1400ms and the second 1500ms after load so they land after the loader. Copy: line one "Silence the Bleed." line two "Keep the Groove." Above or beside them a smaller heading "Eliminate Hi-Hat Bleed" and a short paragraph: "Discover Velmora, the hi-hat sound enclosure that mounts directly on your stand — less bleed, more clarity, pro-level recordings from the source."

Bottom-right action row: a glass play button (cream at ~20% opacity, 5px-ish radius, about 3.1vw × 2.8vw, play triangle icon; background transitions 300ms on hover) that opens a full-screen dark video modal (fade in 300ms, house easing; close button top-right; placeholder video inside), a glass link button "Discover the HatShell", and the yellow Buy button. All buttons: uppercase mono labels, 5px radius, padding about 0.9vw × 2.08vw, `all 300ms cubic-bezier(0.32, 0.94, 0.6, 1)` transitions; the yellow button has a 1px yellow border and ink text; disabled state is ink at 30% opacity with cream text.

## §5 Overview slideshow (Studio / Live / Broadcast)

Section anchor "Overview". A large media stage (video or image placeholder per slide) with a row of three glass control tabs beneath or overlaid: "01 Studio", "02 Live", "03 Broadcast". Each tab is a frosted panel (cream ~15% opacity, ~2.5px backdrop blur, 5px radius, 2px transparent border, cream text, mono identifier right-aligned at top). The expanded/active tab shows its description text and a "Discover More →" uppercase link (ink text on the active tab, hover opacity 0.7); inactive tabs show only the number and label. Tab border/background colour transitions run 300ms with the house easing.

Slide copy (fictionalised): Studio — "Designed for studio drummers: cleaner recordings, tighter mixes, true pro-level sound from the source." Live — "On stage with a PA, the enclosure keeps the hat out of the snare channel so front-of-house can push the backbeat." Broadcast — "For streamed and televised sessions where there is no second take, bleed is controlled before it reaches the desk."

Entrance: the three control tabs reveal together when the section top reaches 90% of the viewport — from opacity 0 and Y +100px to rest over 700ms, 150ms stagger, ease-out. Slide change choreography: outgoing slide's text blocks fade/slide to opacity 0, X −20% (400ms, 100ms stagger); the stage crossfades (200ms out, 200ms in); incoming blocks animate from opacity 0 / X −20% to rest (400ms, 100ms stagger). Initial state of slide text blocks is opacity 0, X −20% until first shown.

Below the slideshow, an overview grid of cards (video-thumbnail placeholders with play affordance, title, one-line description) covering the headline benefits. Card media placeholders are labelled, e.g. `[Card video: clamp locking onto a stand post]`. Hover behaviour of cards beyond the 300ms colour transitions was not recorded.

## §6 Features — scroll-scrubbed product sequence

The centrepiece. A tall section (several viewport heights) with a sticky full-screen canvas behind the copy. Scrolling scrubs a pre-rendered image sequence of the enclosure rotating / assembling: three ratio segments are tweened 0 → 1 in sequence (each segment nominally 1000ms of timeline, 1000ms stagger, ease-in-out, scrubbed to scroll from section top to section bottom), mapping to roughly 45 + 23 + 26 frames. In the build, use about 90 labelled placeholder frames (or a drawn placeholder that rotates a labelled box) driven by scroll progress; on mobile a portrait sequence is used and the background also fades from opacity 0.2 to 1 over the first half-section of scroll (scrubbed, ease-in-out). Frame-accurate artwork is not required — the scrub mechanics and pacing are.

Over this, feature panels scroll past, each with a numbered identifier, display-sans heading, summary, body copy, and a "Discover More →" link (hover opacity 0.7). Panel titles slide up from behind a mask when the section becomes active (title container translate Y to 0; exact duration not recorded). Panels:

1. **Optimal in Every Way** — convex inner panels prevent internal resonances; frequency-specific damping blocks highs, lets lows escape.
2. **Customizable Lip System** — hook-and-loop neoprene lips extend, retract, or trim with scissors to match playing geometry.
3. **Microphone Opening** — a closable opening lets the snare mic sit under the hat with extra rejection.
4. **Works with 14″, 15″, 16″ Hats** — spacer system adapts to hat size; stand posts 0.5″–1.0″.
5. **Quick Install** — side-clamp system mounts in about 35 seconds on any standard stand.

A "Discover More" jump link smooth-scrolls to the relevant panel over 1600ms with an ease-in-out curve.

## §7 Microphone setups

Heading "Microphone Setups". A two-column module: left, a sticky diagram placeholder that swaps per selection `[Diagram: side-address condenser inside the enclosure cavity]`; right, a vertical numbered nav of six setups as full-width buttons: "01 Side Address", "02 Classic Dynamic", "03 Side of the Snare Combo", "04 Twin Perspective", "05 Dynamic & Pencil Condenser", "06 Stereo Source Snare". Each row has a square index box (border/background colour transitions 300ms, house easing) and a mono label (colour transition 300ms); the active row is filled/highlighted. Selecting a row swaps the diagram and a short paragraph (e.g. for Side Address: "A side-address condenser sits in the cavity under the enclosure — the most sensitive mic type becomes usable on snare because the hat is already isolated."). The nav rows reveal on scroll with the same pattern as §5 (opacity 0, Y +100px → rest, 700ms, 150ms stagger, ease-out, triggered at 80% viewport). Diagram swap animation timing was not recorded; a 300ms crossfade matches the house style.

## §8 Long-form explainer and FAQ

A prose module (rich-text styling: display headings, text-sans paragraphs, generous measure) answering "What is hi-hat bleed?" — the piercing wash spilling into the snare mic, masking harmonic content, collapsing the stereo image — and "Why isolate the hat instead of the microphone?" Include the benefit list as prose bullets: 15 dB on-axis bleed reduction at the source; works in reverse against snare bleed into the hat mic; punchier, more defined snare; freer mic choice and placement; freer EQ and compression; fewer muted ghost notes; coherent stereo imaging; no drum replacement, no separate hat overdub.

Then the FAQ: left, a sticky group nav ("01 Product", "02 Features") whose items sit at 15% opacity and go to full opacity when their group is active (nav sticks at top offset about 2.78vw; its `top` transitions 400ms with the house easing). Right, accordion groups. Each question is a button row with a plus/minus icon (chevron variant rotates 180° on X when open); the answer starts at opacity 0, X −30px, hidden; opening animates it to opacity 1, X 0 over 500ms ease-out, and only one answer is open at a time (opening one resets the others instantly to the hidden state). Questions (fictionalised): What is hi-hat bleed? Will it fit my setup? Will it change the hat sound in the overheads? Does it also reduce snare bleed into the hat mic? How long does setup take? What are the neoprene pieces for? How do the underlips work? What can it do for my snare sound? Answers reuse the facts above (fit 14–16″, posts 0.5–1.0″, left-side placement, ~35 second install, medium + jumbo underlips, trim-to-fit).

## §8A Motion Table

Evidence priority: rendered capture > measured stylesheet > script literal > impression. "House easing" = `cubic-bezier(0.32, 0.94, 0.6, 1)`. Ease-out curve = `cubic-bezier(0.22, 1, 0.36, 1)`; ease-in-out curve = `cubic-bezier(0.64, 0.03, 0.07, 0.97)`.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hover / state | Buttons, tabs, index boxes, links | background-color, color, border-color, background-position | 300ms | house easing | rendered capture (desktop, many events) |
| 2 | Hover | Hero glass play button | background-color | 300ms | `ease` | rendered capture + stylesheet |
| 3 | Scroll | Sticky header backdrop | opacity 0 → 1 (blur layer) | 400ms | house easing | rendered capture D+M |
| 4 | Scroll | Header inner | padding-top 2.78vw → 1.04vw | 400ms | house easing | rendered capture D+M |
| 5 | Scroll up/down | Header wrapper | translateY hide/show | 750ms | house easing | rendered capture D+M |
| 6 | Click play | Full-screen video modal | opacity 0 → 1 | 300ms | house easing | rendered capture (sampled mid-fade) |
| 7 | Scroll | FAQ sticky nav | top offset | 400ms | house easing | rendered capture D+M |
| 8 | Load | Loader wordmark chars | X −100% → 0, masked | 500ms, 25ms stagger | ease-out curve | script literal |
| 9 | Load | Loader squares | scale/height grow | 1100ms, 20ms stagger | ease-out curve | script literal |
| 10 | Load | Loader exit | opacity 1 → 0 after 500ms delay | 1000ms | ease-out | script literal |
| 11 | Page transition | 20 wipe panels | scaleY 1 → 0, then scaleX 1 → 0 | 800ms / formula, 100ms & 60ms staggers, 200ms delay | ease-out | script literal |
| 12 | Load (delayed 1400/1500ms) | Hero title lines | Y 100% → 0, opacity 0 → 1, masked lines | 900ms, 100ms stagger | ease-out | script literal |
| 13 | Scroll (scrub) | Hero video | Y +50% parallax | scrubbed, no fixed ms | linear | script literal |
| 14 | Scroll into view (90%) | Overview control tabs | opacity 0, Y +100px → rest | 700ms, 150ms stagger | ease-out | script literal |
| 15 | Tab click | Overview slide change | blocks out X −20%/fade, stage crossfade, blocks in | 400ms + 200ms + 200ms + 400ms, 100ms staggers | not recorded | script literal |
| 16 | Scroll (scrub) | Features canvas sequence | ~94 frames across 3 ratio segments | scrubbed; segments 1000ms timeline each | ease-in-out | script literal |
| 17 | Scroll (scrub, mobile) | Features background | opacity 0.2 → 1 | scrubbed over half section | ease-in-out | script literal |
| 18 | Click jump link | Page scroll to panel | smooth scroll | 1600ms | ease-in-out | script literal |
| 19 | Scroll into view (80%) | Mic-setup nav rows | opacity 0, Y +100px → rest | 700ms, 150ms stagger | ease-out | script literal |
| 20 | Scroll into view (80%) | Section headings (line reveal) | Y 100% → 0, opacity 0 → 1 per line | 900ms, 100ms stagger | ease-out | script literal |
| 21 | Click question | FAQ answer | opacity 0, X −30px → rest | 500ms | ease-out | script literal |
| 22 | Scroll into view | Footer wordmark chars | X −100% → 0, masked | 1500ms, 50ms stagger | ease-out curve | script literal |
| 23 | Scroll (scrub) | Inline content images | Y −10% → +10% parallax | scrubbed, no fixed ms | linear | script literal |
| 24 | Hover | "Discover More →" links | opacity → 0.7 | not recorded | not recorded | stylesheet |
| 25 | — | Mobile menu open/close | panel reveal | not recorded | not recorded | — |
| 26 | — | Testimonial change / carousel | slide or fade | not recorded | not recorded | — |
| 27 | — | Newsletter submit feedback | message swap | not recorded | not recorded | — |

Global notes: smooth scrolling is custom (lerped scroll position, factor about 0.1 per frame toward target) — a gentle equivalent is acceptable, and native scroll with `scroll-behavior: smooth` for anchors is an acceptable fallback. There are no CSS keyframe animations in the page's own stylesheets; all motion is transitions plus script-driven tweens. A loading spinner inside the video modal (rotating arc, ~1333–5332ms linear cycles) is a media-player artifact — do not replicate it as page design.

## §9 Testimonials

Heading "Real Drummers. Real Results." Two or more quote cards: five yellow stars, quote in text sans, name in uppercase mono at about 1.39vw. Fictional examples: "Every drummer should own one — it's a genuinely clever invention. They keep selling out, so grab one while you can." — Mara V. / "As an engineer it has saved me with overzealous drummers; as a drummer it keeps everything tight and separated in the snare mic. Brilliant." — Theo Lindqvist. Whether quotes rotate automatically was not recorded; a static grid or manual pager is fine.

## §10 Newsletter

"Stay in the Loop" block: email input (placeholder "your email"), a consent checkbox with label "I agree to receive emails from Velmora and understand I can opt out at any time.", and a Subscribe button (yellow, house style; disabled grey-ink state until valid). Error message in alert red: "Please enter a valid email address and accept the opt-out terms." Success message: "Thank you for subscribing!" Front-end only; no real submission.

## §11 Footer

Dark or cream footer containing: social links (text labels "facebook" / "instagram" as placeholder links to `https://velmora.example/social/...`), "Contact Us" mailto `hello@velmora.example`, "Terms of use" placeholder link, copyright line "(C) 2026 Velmora. All rights reserved.", and the giant masked wordmark (up to ~12.8vw) with the two-square motif, characters revealing per §8A row 22. The footer wordmark lockup stacks the brand words with the squares column between them, echoing the loader.

## Responsive

- Desktop (≥1024px): full layout as specified; vw-based sizing; hero title ~8.5vw; overview tabs in a row; FAQ two-column with sticky nav; mic setups two-column.
- Tablet (800–1023px): same structure, type scales down with vw; grid cards two per row. (Breakpoint exists in styles; detailed tablet layout not separately verified.)
- Mobile (≤799px): single column; header collapses to wordmark + Buy + menu icon; hero title wraps larger relative to width; overview tabs stack or scroll horizontally with the active tab expanded; features sequence uses the portrait frame set with the opacity scrub; mic nav becomes a list above the diagram; FAQ nav becomes a horizontal row above the questions (sticky behaviour retained); footer wordmark scales to viewport width. Both desktop (1440×900) and mobile (390×844) renderings were captured successfully; page height is roughly 10,300px desktop / 10,450px mobile at those viewports. Intermediate widths were not captured — interpolate sensibly between the two.

## What does not exist

- No price, product grid, variant picker, or checkout on this page (buying happens elsewhere; the Buy button is a link).
- No cookie/consent banner, pop-up, chat widget, or sticky bottom bar.
- No blog, artist roster, dealer locator, support portal, or account login.
- No search field, breadcrumbs, or pagination.
- No dark-mode toggle; the cream/ink scheme is fixed.
- No audio players or downloadable samples; video is the only rich media, plus the canvas sequence.
- No map, contact form (email link only), or live inventory counter.

## Build

Single-page build, semantic landmarks (`header`, `main`, `section` per module, `footer`). Suggested structure: header → loader overlay → hero → overview slideshow → overview grid → features (sticky canvas + panels) → mic setups → explainer prose → FAQ → testimonials → newsletter → footer. Implement reveals with IntersectionObserver adding a class; scrub effects (hero parallax, canvas sequence, image parallax) with a rAF loop reading scroll position; tabs and accordion with button state management. Placeholder media: boxes with dashed inner border, centred label, palette-tinted background (ink at 8% on cream, cream at 15% on dark). Keep total custom CSS in one file, JS in one file; no external requests at all (system font fallbacks chosen to match §1 character: a grotesque sans stack and a mono stack).

## Verify

1. Load: loader plays once, hero lines land at ~1.4s/1.5s, no content shift after reveal; with reduced motion, everything is simply present.
2. Scroll: header backdrop fades in (400ms), padding shrinks (400ms), wrapper hides/shows (750ms); hero video parallaxes; tabs and mic rows reveal at 90%/80% viewport thresholds with 700ms/150ms stagger.
3. Overview tabs: switching runs the out/crossfade/in choreography (~1.2s total); active tab shows description and link; keyboard operable.
4. Features: canvas frame advances and reverses smoothly with scroll in both directions; panels remain readable over it; mobile portrait sequence fades in.
5. FAQ: one answer open at a time, 500ms slide/fade, group nav opacity tracks the active group, sticky nav offset transitions 400ms.
6. Modal: play button opens full-screen dark overlay fading in 300ms; Esc and close button dismiss; focus returns to the play button.
7. Newsletter: invalid email or unchecked box shows the red error; valid input shows the thank-you message; nothing is transmitted.
8. Responsive: at 390×844 no horizontal scroll, Buy and menu reachable, all sections stacked; at 1440×900 the composition matches the vw scale; check 799px and 1023px boundaries.
9. Palette audit: only the seven §1 hex values (plus opacity variants) appear in the CSS.
