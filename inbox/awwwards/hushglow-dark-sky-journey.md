---
title: Hushglow — Bring Back the Dark
sourceUrl: https://lab.patricia-zart.de/switched-on/demo/
siteType: Landing Page
author: tole
tags: scrollytelling, dark, editorial, scroll-driven, environmental
---

# Hushglow — Bring Back the Dark

## Role

You are a front-end developer and interaction designer building a single-page, scroll-driven editorial experience. You work with semantic HTML, modern CSS, and vanilla JavaScript. You are comfortable with sticky full-screen stages, scroll-progress mathematics, canvas frame sequences, layered photographic placeholders, and restrained typographic reveals. You do not reach for a heavy framework: this piece is one long page whose entire choreography is driven by how far the reader has scrolled.

## Goal

Build "Hushglow", a fictional interactive story about artificial light at night and what it quietly takes away: dark skies, migrating birds, insects, human sleep, and finally the possibility of getting the night back. The reader scrolls through a sequence of full-screen "stations". Each station pins to the viewport while its imagery and lines of text transform in place, then releases into the next. The experience should feel like a slow descent from a single warm bulb to a whole glowing planet, and then a gentle return to a tent under real stars. There is no shop, no sign-up form, and no navigation menu in the conventional sense; the scroll itself is the interface, supported by a slim progress indicator, a small menu toggle that opens an about-and-sources overlay, and a quiet hint that invites the first scroll.

All copy in this specification is fictional placeholder copy written for the rebuild. Keep the tone: short declarative lines, large display type, small factual supporting sentences, and generous darkness around every word.

## Rules

- One page only. Do not invent additional routes, a blog, a footer sitemap, pricing, or a contact form.
- Every photograph, video, and frame sequence is a labelled placeholder box with a descriptive caption inside it, for example "[Placeholder: vintage filament bulb glowing against black]". Do not hotlink real imagery.
- Use only the measured palette in §1. Do not introduce accent colours, gradients in brand hues, or coloured buttons.
- Describe type by character only; choose freely available faces that match the character notes. Do not embed proprietary font files.
- Motion is scroll-scrubbed first and time-based second. Where §8A gives a measured duration, use it exactly. Where it says "not recorded", do not invent a millisecond value; tie the change to scroll progress instead.
- No cookie banner, consent bar, newsletter popup, chat widget, or marketing modal of any kind.
- Any email address shown must use a `.example` domain, for example `hello@hushglow.example`. Never use a real-looking address.
- Text must remain legible over imagery: use the dark green-black scrims and colour-grade overlays described per station rather than text shadows everywhere.
- Respect reduced-motion preferences by showing each station's final state without scrubbed transforms, while keeping all copy readable in order.
- The page must work with JavaScript-driven reveals failing gracefully: no station may remain permanently invisible if a script errors.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed:

- Near-black green, the page ground and deepest shadow: `#0a1210`
- Deep pine green, scrims, overlays, and panel grounds at various opacities: `#102e26`
- Muted sage-grey, secondary text and hairlines on dark: `#526a64`
- Pale sage, captions, kickers, and quiet metadata: `#8fa39b`
- Mist grey-green, body copy on dark: `#cfd8d4`
- Pale mist, headings on dark and the light "whiteout" moment: `#e3e8e5`
- Pure white, reserved for the brightest display lines and the globe reveal flash: `#fff`

The deep pine is most often applied translucently, as a colour-grade wash over photography, so images feel unified under one green-black night rather than pasted in full colour. Black is used only inside photographic placeholders and vignettes. There is no warm amber in the UI chrome; warmth comes only from the imagery placeholders themselves, which keeps the interface cold and nocturnal while the bulb, windows, and lantern feel human.

Type character, three voices:

1. **Display voice** — a very condensed, heavy, uppercase sans with tight letter-spacing, set enormous (clamp roughly from 3rem on small screens to well over 8rem on desktop), line-height near 0.95. Used for station headlines such as "IT LOOKS LIKE COMFORT." Lines stack in short phrases, often two or three words per line, left-aligned or centred depending on the station.
2. **Label voice** — a geometric grotesque sans, uppercase, letter-spaced, small (around 0.7–0.85rem), used for kickers, the progress readout, menu labels, stat captions, and the scroll hint. This voice carries the "instrument panel" feeling: percentages, station names, and source notes.
3. **Reading voice** — a clean humanist sans at a comfortable 1–1.125rem with line-height around 1.55, used for the one-or-two-sentence explanations under headlines and for the about-and-sources overlay. Never set long paragraphs; if a thought needs more than three lines, split it across two scroll beats.

Numerals in stats use the display voice at large size with the percent sign smaller and raised. Kickers frequently pair a topic word with a live percentage, for example "LIGHT POLLUTION · 0%", updating as the reader scrolls.

## Global chrome: loading, progress, menu, overlay

**Loading state.** On first load, a full-screen near-black panel shows a small uppercase kicker ("HUSHGLOW · LOADING THE NIGHT"), a percentage readout, and a thin horizontal bar whose fill grows with asset progress. When loading completes, the whole panel fades out and is removed from interaction. The bar fill animates its width; see §8A. Keep this state honest and brief: it exists because frame sequences are heavy, and it should never block reading once the hero is ready.

**Scroll progress.** A fixed, minimal progress indicator sits at the edge of the viewport for the entire journey. It combines a thin track with a percentage label in the label voice, prefixed by the topic, for example "LIGHT POLLUTION 0%" at the top, rising toward 100% at the closing station. It must never cover headline text; keep it small, low-contrast sage on dark, and pointer-events none.

**Menu toggle.** A single fixed button in a top corner toggles the overlay. In its closed state it reads as a compact label with a small icon; in its open state it shows a close cross and the word "Back". It fades in opacity when it appears or hides during deep scroll beats, and its border colour transitions on hover. It is the only persistent interactive control besides scrolling, so give it a clear focus ring in pale mist.

**About and sources overlay.** Opening the menu reveals a full-screen overlay in deep pine at high opacity, fading in as one layer. Inside, two stacked panels: an "About" panel with the project title, a two-sentence description of the journey, and a disclaimer that this is an independent design piece whose figures come from listed studies; and a "Sources" panel listing fictional study citations (author, year, title, journal) and image credits in small reading-voice text. A fixed footer strip inside the overlay carries a credit line such as "Concept & design by Hushglow Studio · hello@hushglow.example". The overlay scrolls internally if its content exceeds the viewport, and closing it returns the reader to exactly the scroll position they left.

**Rotate notice.** On short landscape screens (landscape orientation with very limited height), show a full-screen notice with a rotating-arrow glyph and the lines "Please rotate your device to continue." and "This piece is designed for portrait orientation." It disappears automatically when the orientation or height changes. It is a notice, not a gate with buttons.

## Station 1: Hero — one bulb

The hero is a tall scroll section (several viewport heights) with a sticky full-screen stage. The stage holds a canvas-style frame sequence placeholder: "[Placeholder: frame sequence — a vintage filament bulb warming up, flaring, then settling into a steady glow against black]". As the reader scrolls through the hero's height, the frame index advances in direct proportion to scroll progress, so the bulb appears to ignite under the reader's thumb. A soft vignette darkens the stage edges.

Over the bulb, centred or lower-third, sits the title block: a small kicker "LIGHT POLLUTION · AN (IN)VISIBLE, GROWING PROBLEM", then the display headline "HUSHGLOW" or a two-line variant such as "IT LOOKS LIKE COMFORT. / IT COSTS THE DARK." Keep one idea per line. Under it, a scroll hint: the word "scroll" in the label voice with a small downward chevron or dot beneath it that bobs gently and continuously (measured timing in §8A). Once the reader has scrolled a short way into the hero, the title block and hint fade out together so the bulb owns the frame, and they fade back if the reader returns to the top.

Immediately after the hero stage, two information blocks appear over the dark ground, one left and one right on desktop, stacked on mobile. The left block carries the sentence "Light is never just light. What begins as a single lamp inside leaves a footprint that stretches across the night." The right block carries two statistics that reveal one after another as scrolling continues: a large "83%" with the caption "of us live under skies that never go fully dark", then "2–6%" with "That's how much artificial light at night grows each year — faster than almost anything else we change." Each block and each stat fades in as a whole when its scroll threshold is crossed; the second stat deliberately waits so the first has hang time.

## Station 2: The lit city

A sticky stage with a full-bleed photographic placeholder: "[Placeholder: apartment windows lit at night, seen from across the street]". A second placeholder layer, "[Placeholder: aerial view of an empty parking lot floodlit at night]", cross-fades or slides over the first as the station progresses, shifting the argument from homes to infrastructure. Both layers carry the translucent deep-pine colour grade so they sit in the same night.

Two text beats appear in sequence at a fixed position, each fading in, holding, and fading out before the next: first "LIT WITH A PURPOSE." with "Behind every lit window, someone is awake."; then "LIT ALL NIGHT, JUST IN CASE." with "Necessary when someone is here. Wasted for all the hours they aren't." Headlines in the display voice, supporting lines in the reading voice, aligned to one side with a scrim behind them. A soft seam gradient at the station's end blends into the next stage so there is never a hard horizontal cut between photographs.

## Station 3: Skyglow, globe, and birds

This is the longest and most complex station: one very tall scroll section (many viewport heights) with a single sticky stage on which five acts play in order, all scrubbed by the same scroll progress.

**Act 1 — Skyglow.** A placeholder city skyline under an orange-grey glowing sky: "[Placeholder: city skyline, sky washed pale by skyglow, no stars]". The image begins zoomed in (around 2.4× on desktop, less on narrow screens so it does not go soft) and eases back to full frame as the reader scrolls. Three display lines reveal one at a time at a fixed spot, each emerging from a hazy blur, holding sharp, then dissolving back: "EVEN THE NIGHT SKY / ISN'T DARK ANYMORE.", then "THE CITY DOESN'T JUST LIGHT ITSELF. / IT LIGHTS THE SKY.", then a supporting fact in reading voice: "One-third of humanity can no longer see the Milky Way — including most city dwellers in North America and Europe." The blur-to-sharp clarity is driven continuously by scroll, not by a timed animation.

**Act 2 — Whiteout and globe.** A plain pale circle grows from the centre of the stage until it fills the screen with near-white. Inside that white, a circular cut-out placeholder of the Earth at night grows to its final centred size: "[Placeholder: rotating globe, city lights tracing the continents on black oceans]". The surrounding white then fades down to the near-black ground, leaving the globe floating in darkness with a thin ring around it. Scrolling further rotates the globe frame sequence while a single-line marquee of display text crosses the stage once, for example "83% OF US NEVER SEE A TRULY DARK SKY —" repeated, moving horizontally in proportion to scroll. The marquee passes exactly once per traversal; it is not an infinite loop.

**Act 3 — Reveal.** The globe scene splits open from the bottom centre, like curtains parting downward, revealing a full-bleed placeholder photograph beneath: "[Placeholder: crows settling in bare winter trees at dusk]".

**Act 4 — Birds.** Over that photograph, an introduction line fades in: "WE'RE NOT THE ONLY ONES WHO NEED THE DARK." with "Light-drawn collisions kill up to a billion birds a year in North America alone." Then three bird placeholders, each a short wing-flap frame sequence ("[Placeholder: gull wing-flap cycle, transparent background]"), fly across the stage one at a time along a gentle arc, each followed by one fact block fading in beneath: "PULLED OFF COURSE." — migrating birds navigate by starlight and circle bright towers until exhausted; "A DAWN THAT ISN'T REAL." — artificial light shifts their inner clock so they sing and breed too early; "NOWHERE LEFT TO HIDE." — a lit sky removes the darkness nocturnal species depend on. Only one bird and one fact command attention at a time.

## Station 4: Insects at the lamp

A sticky stage with a looping video placeholder: "[Placeholder: looping video — a swarm of mayflies circling a bright lamp]". The loop plays only while the station is in view and pauses off-screen. A colour-grade wash unifies it with the rest of the piece. The text block fades and rises slightly into place: display headline "LIGHT THEY CAN'T RESIST." and supporting copy explaining that swarms circle the light until exhausted, and that even wet asphalt can fool insects into laying eggs where nothing survives. Keep the copy to two short paragraphs maximum, revealed together as one block rather than line by line.

## Station 5: The human rhythm

A sticky stage layering two placeholders: a night-sky backdrop ("[Placeholder: star field over a dark ridge]") and a cut-out human silhouette in the foreground ("[Placeholder: cut-out silhouette of a person looking up]"). Slight parallax between the layers as the reader scrolls gives the station depth without any timed animation. The text fades in as one block: "IT'S NOT JUST ABOUT MISSING THE STARS." with supporting copy about melatonin suppression, disrupted circadian rhythm, poorer sleep, and associations with anxiety and low mood. This is the quietest station visually — mostly darkness, one figure, one idea — and it should feel like a pause before the turn toward solutions.

## Station 6: Bringing the dark back

The closing station mirrors Station 2's structure so the piece ends where it began, but warmer. A sticky stage cycles through three placeholders with cross-fades: "[Placeholder: a shielded street lamp throwing light only downward]", "[Placeholder: a warm lantern glowing inside a dark room]", and "[Placeholder: a lit tent under a dense field of stars]". Two text beats precede the finale: "LIGHT THAT KNOWS WHERE TO STOP." with copy about shielded fixtures, dimmers, and motion sensors; then "THE SMALL CHOICE STILL COUNTS." with copy about a warmer bulb and a downward shade at home adding up. The final beat holds on the tent image with the closing lines in the display voice: "THE SKY IS STILL THERE." and beneath it, in reading voice, "A few changes are enough to get it back." This last line, once revealed, stays; it does not fade out. The progress readout reaches 100% here. There is no call-to-action button after it — the story simply ends in the dark, with the menu toggle still available for sources.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Scroll-scrubbed changes have no fixed duration; their timing is the reader's scroll, so duration is recorded as "not recorded" and must not be replaced with an invented millisecond value.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Scroll-hint chevron, continuous | Gentle vertical bob, translateY 0 → 5px → 0, infinite | 1800ms | ease-in-out per keyframe | Rendered capture + stylesheet keyframes |
| Hero title block and scroll hint, scroll threshold crossed | Opacity fade out (and back in on return) | 700ms | ease | Rendered capture |
| Info blocks and the two hero statistics, scroll thresholds | Opacity fade in, one after another | 600ms | ease | Rendered capture |
| Station 2 text beats, scroll thresholds | Opacity fade in / hold / fade out | 700ms | ease | Rendered capture |
| Bird fact blocks, scroll thresholds | Opacity fade in | 700ms | ease | Rendered capture |
| Insect station text block, entering view | Opacity fade with slight rise (transform) | 800ms | ease | Rendered capture |
| Human station text block, entering view | Opacity fade in | 800ms | ease | Rendered capture |
| Closing station text beats | Opacity fade in | 700–800ms | ease | Rendered capture |
| Menu toggle, hover / state change | Border colour transition on all sides | 300ms | ease | Rendered capture + stylesheet |
| Menu toggle, appearing or hiding | Opacity fade | 400ms | ease | Rendered capture |
| About-and-sources overlay, open / close | Whole-layer opacity fade | 500ms | ease | Rendered capture |
| Overlay footer strip | Opacity fade | 400ms | ease | Rendered capture |
| Loading bar fill, asset progress | Width growth | 250ms per update | ease | Stylesheet |
| Display headline hover / emphasis state | Letter-spacing and transform shift | 500ms | cubic-bezier(0.16, 1, 0.3, 1) | Stylesheet |
| Hero bulb frame sequence | Frame index scrubbed by scroll progress | not recorded | not recorded | Script structure |
| Skyglow image zoom-out and line clarity (blur → sharp → blur) | Scale and blur scrubbed by scroll progress | not recorded | not recorded | Script structure |
| White circle growth, globe growth, background fade to dark | Scale and opacity scrubbed by scroll progress | not recorded | not recorded | Script structure |
| Globe rotation and marquee crossing | Frame index and horizontal translation scrubbed by scroll | not recorded | not recorded | Script structure |
| Globe scene split revealing bird photograph | Clip / mask opening scrubbed by scroll | not recorded | not recorded | Script structure |
| Three bird flights across the stage | Position along an arc scrubbed by scroll; wing-flap frames cycle | not recorded | not recorded | Script structure |
| Human station parallax layers | Differential translation scrubbed by scroll | not recorded | not recorded | Script structure |
| Progress percentage readout | Value updated from overall scroll progress | not recorded | not recorded | Script structure |

No other timed animations exist. In particular there is no auto-playing carousel, no infinite marquee loop, no parallax on the hero title, and no hover animation on headlines beyond the letter-spacing state above.

## Responsive

Breakpoints cluster around 760px and 1024/1025px, with an additional short-landscape rule. Desktop (above 1024px, verified at 1440×900) uses the full skyglow zoom, side-by-side info blocks, and the largest display sizes. Tablet widths (761–1024px) keep the same stations but re-space the stat and skyglow-line thresholds evenly so beats do not bunch, and reduce the starting skyglow zoom. Mobile (760px and below, verified at 390×844) stacks the info blocks, centres or left-aligns headlines at a smaller clamp, starts the skyglow image less zoomed so it stays sharp on tall high-density screens, and keeps every sticky stage exactly one visible viewport tall, accounting for mobile browser chrome showing and hiding during scroll. The short-landscape rotate notice described earlier applies regardless of width when height is very limited. Both desktop and mobile captures completed with genuine animation evidence; exact pixel positions of text beats at intermediate widths were not recorded, so interpolate sensibly between the two verified sizes rather than inventing a third layout.

## What does not exist

- No top navigation bar, logo lockup, or footer sitemap; only the progress readout and menu toggle persist.
- No buttons other than the menu toggle, and no call-to-action at the end.
- No forms, search, filters, cards, grids of articles, pricing, testimonials, or social links.
- No cookie or consent banner, and no popup of any kind.
- No light-mode variant; the piece is dark from first paint to last line, apart from the deliberate globe whiteout.
- No sound, narration, or music toggle.
- No page transitions, because there are no other pages; the overlay is the only layer above the story.
- No infinite loops except the scroll-hint bob and the insect video loop while in view.

## Build

Build a single HTML page with embedded or linked CSS and vanilla JavaScript. Structure the body as: loading panel, progress indicator, menu toggle, overlay, rotate notice, then the six stations in order, each station a tall section containing one sticky stage. Use requestAnimationFrame-throttled scroll handlers that compute each station's progress as a clamped 0–1 value from its bounding rectangle, and derive every scrubbed transform, opacity, blur, frame index, and the global percentage from those progress values. Frame sequences (bulb, globe, bird wing-flap) draw to canvas or swap placeholder frames by index; preload frames progressively and report progress to the loading bar. Use an IntersectionObserver only to start and pause the insect loop. Drive full-screen stage heights from a JavaScript-maintained viewport-height variable so mobile browser chrome does not cause jumps. Keep all copy in the HTML in reading order so the story survives with scripts disabled, with reveal states applied by script-added classes rather than hidden-by-default markup. Placeholder boxes should carry their descriptive captions visibly, styled in the label voice on deep pine, so a reviewer can see exactly what imagery each station needs.

## Verify

- Scroll the full page slowly on desktop and mobile sizes: every station pins, transforms, and releases without jumps, blank gaps, or text overlapping the progress readout.
- Confirm the hero bulb advances and reverses with scroll direction, and the title and hint fade out and back at the same threshold.
- Confirm the two hero statistics reveal sequentially, not together, on both viewport sizes.
- Confirm Station 3 plays all five acts in order — skyglow zoom and three lines, whiteout, globe growth, background darkening, rotation with a single marquee crossing, split reveal, three birds each followed by its fact — with no act skipped at fast scroll speeds.
- Confirm the insect loop plays only while its station is visible.
- Confirm the closing line remains visible at the very bottom and the progress readout shows 100%.
- Open and close the overlay mid-story and confirm scroll position is preserved and the toggle label switches between its menu and "Back" states.
- Check every timed animation against §8A durations and easings, and confirm no scroll-scrubbed effect was given an invented fixed duration.
- Check the palette contains only the seven measured values, type is described by character with no proprietary faces, all placeholders are labelled, and any email uses a `.example` domain.
- Rotate a short landscape viewport and confirm the rotate notice appears and clears correctly.
