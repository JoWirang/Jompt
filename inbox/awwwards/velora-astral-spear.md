---
title: Velora Astral Spear
sourceUrl: https://tridentstars.maserati.com/en/
siteType: Automotive
author: tole
tags: automotive, constellation, starfield, brand-experience, interactive
---

# Velora Astral Spear

## Role

You are a front-end developer building a single-screen brand-experience page for Velora, a fictional luxury car maker. The whole experience lives in one full-viewport black starfield. A slim top bar carries a boxed "THE MANIFESTO" control on the left, the words "ASTRAL SPEAR" in the centre, and "DISCOVER MORE" plus an "EN" language label on the right. In the middle of the sky sits a large white constellation in the shape of a three-pronged spear, drawn with thin lines joining bright stars, over a faint pale glow along the bottom horizon. Bottom left, a large thin headline reads "DISCOVER THE STARS OF THE SPEAR". Bottom centre, a white-outlined pill button reads "START THE EXPERIENCE", and a small square outlined button sits bottom right. Starting the experience fades the hero copy away and turns the same starfield into an explorable sky with zoom controls, a sound label, an "Explore" prompt at the first star, and links back to the stars or onward to the manifesto. A quiet footer line closes the piece: "Discover The Year of the Spear" and "Go to velora.example". Add nothing that is not specified here: no model range grid, configurator, dealer finder, price list, news section, newsletter form, or social row.

## Goal

One self-contained build that feels like standing under a clear night sky while a car brand's emblem is drawn among the stars. The first viewport must read instantly: black sky, white spear constellation in the centre, thin widely spaced capitals, and one obvious pill button inviting the visitor to begin. The constellation, starfield, and horizon glow are drawn with lines, dots, and labelled placeholder panels only; load nothing external, embed no photograph, video, or audio file, and play no sound. The experience view is a second state of the same screen, reached through the start button, not a separate page. Every control must be keyboard reachable, every placeholder labelled, and the settled hero must remain fully readable with scripting disabled.

## Rules

- Use only the fictional brand, model names, copy, and contact details written in this prompt. The fictional models named in placeholder copy are the Velora Aurelia GT and the Velora Nocturne Roadster; invent no further models, people, prices, or specifications.
- Keep the palette to the six measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, glows, and placeholder fills. Other tones are described in words and mixed from those six colours only.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element still, drive it directly from scroll or swipe progress, or use a plain state change with no invented timing. In particular, never invent a duration for the scroll-driven zoom, the star twinkle, or the constellation drift.
- Respect reduced-motion preferences: when reduced motion is requested, show the hero fully settled at once, skip the staggered headline reveal, the entrance rises, the bouncing scroll cue, the spinning ring, and the equaliser bars, and make the start button switch states plainly with no cross-fade phases.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@velora-astral-spear.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: black starfield with a white three-pronged spear constellation".
- No banner, popup, newsletter prompt, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The sound control is a labelled visual toggle only; this build contains no audio and must never claim to play any.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Starfield black #000000: the sky, the page ground, and the field behind every section and state.
- Star white #ffffff: headline and label text, constellation lines, bright stars, button outlines, and the small white star dots.
- Deep horizon navy #0a1b2c: the darkest blue inside the pale horizon glow and the deepest shading of the sky panel.
- Mist grey #a1a5a8: secondary labels, quiet footer text, and dimmed stars.
- Mid grey #666666: the faintest label text and hairline details that must recede against the black.
- Accent star yellow #ffc845: the small star marker that appears when a constellation star is hovered or focused, and nothing else; never a background field or text colour.

The horizon glow is a pale blue-white described in words, mixed from the star white and the deep horizon navy, brightest along the bottom edge and dissolving upward into black. Dimmer stars are the mist grey and mid grey at low strength, described in words rather than new values.

Typography by character only, never by name. Headings and buttons are a thin, wide, plain grotesque sans set in capitals with wide letter spacing, light enough that the headline feels drawn in light rather than printed. The hero headline is large, left aligned, and broken across lines so its block anchors the bottom-left corner without touching the centre button. Small labels — the top bar, zoom controls, sound label, and footer — are the same family at a calm small size, mostly uppercase with the same wide tracking, except "Zoom out", "Zoom in", and "Explore", which sit in sentence case. Corners are fully round on the start pill, square on the boxed manifesto control and the small square button, and round on the tiny star dots. Arrows, where needed, are plain text glyphs, not icon-font symbols.

## Top bar

A slim header floats over the starfield across the full width, transparent, with white text. On wide screens it stands about 90 px tall with roughly 24 px side padding; on narrow screens about 56 px tall with roughly 16 px side padding. Left sits "THE MANIFESTO" inside a thin white rectangular outline, like a small framed label. The centre carries "ASTRAL SPEAR" in spaced capitals, with a small emblem panel above or within the centre group labelled "Placeholder: three-pronged spear emblem". On the right, "DISCOVER MORE" and the language label "EN" sit in a row, separated by generous space and a faint divider. The three header groups — left, centre, and right — each rise about 8 px while fading in over the measured 1300 ms entrance, the centre emblem panel settles slightly later at its measured timing, and the header shell itself eases at 300 ms. Header link colour eases at the measured 700 ms on hover and focus, and the language label has its own measured 300 ms fade. The manifesto control opens the manifesto panel described below; "DISCOVER MORE" is an in-page anchor to the footer line; "EN" is a labelled language control that may remain a plain state change, since no other language state was recorded. On narrow screens the three groups compress without overlapping, the centre words stay centred, and every control remains comfortably tappable.

## Hero starfield

The hero fills the first viewport exactly, and the page does not scroll in this state. The ground is starfield black scattered with small white and grey stars of varying brightness, brightest near the centre. The constellation dominates the middle: a large three-pronged spear drawn with hairline white lines between bright star points, its three prongs opening upward and its shaft running down the centre, enclosed in a square-ish area roughly 500 px across on wide screens and roughly 250 px across on narrow screens. A faint dotted ring cursor may accompany the pointer on fine-pointer devices, its gradient ring turning at the measured 5000 ms loop; it is decoration only, never replaces visible focus outlines, and is hidden on touch devices and under reduced motion. Along the bottom, a pale blue-white horizon glow rises from the lower edge and fades into the black.

Bottom left sits the headline "DISCOVER THE STARS OF THE SPEAR" in large thin white capitals. It does not simply fade: it arrives token by token, each word or character group rising about 75 px while fading from transparent to full white, at the measured 750 ms per token with delays stepping by 20 ms from 400 ms to 1040 ms across the line. The constellation panel, the starfield canvas layer, the background layer, and the centred control row arrive together over the measured 1300 ms entrance: the constellation rises about 4 px, the canvas layer settles from a very slight 0.98 scale to full size, and the control row rises about 8 px, all fading in as they settle. Bottom centre, the "START THE EXPERIENCE" pill is a white outline with white spaced capitals and comfortable horizontal padding; its fill, content background, and icon details move at the measured button timings in the motion table on hover, focus, and press. Bottom right sits the small square outlined button, a quiet secondary control whose exact purpose was not recorded, so label it plainly, for example "More options", and let it be a plain state change. A small scroll cue — a short vertical bar with a small triangle — bounces gently near the bottom at the measured 2000 ms loop on wide screens; on narrow screens the cue becomes a small hand-and-triangle swipe gesture looping at the same measured period. No other copy, badge, or call to action belongs in the hero.

## Experience view

Activating "START THE EXPERIENCE" moves the same screen into its experience state through the measured rendered phases: hero layers — headline block, centred control row, and constellation panel — leave first over 650 ms; the scene and canvas layers cross-fade over 900 ms; then the experience layers arrive over 1350 ms, scaling from about 0.85 to full size while fading in. The header shell eases away at 750 ms during this change. Do not add a loading message or progress indicator; none is specified. In the settled experience state the spear constellation again sits large in the centre of the dark starfield, with small white star dots marking its points. Hovering or focusing a star point swaps its white dot for a small accent-yellow star marker, both easing opacity and scale at the measured 300 ms, the marker arriving with a gentle overshoot. Near the first star, the word "Explore" appears as a quiet prompt. Across the lower area, spaced capitals read "SCROLL TO EXPLORE THE STARS OF THE SPEAR" on wide screens, with the swipe wording implied by the gesture cue on narrow screens. Bottom left sit "Zoom out" and "Zoom in" as small text controls; bottom right, "SOUND ON" beside a five-bar equaliser icon whose bars loop at their measured stylesheet periods, although the bars were not observed animating in the rendered capture and this build plays no audio, so the toggle may simply switch its label between "SOUND ON" and "SOUND OFF" as a plain state change. "BACK TO THE STARS" returns to the hero state, reversing the phases plainly or at the same measured timings, and "Go to the Manifesto" opens the manifesto panel. Scrolling or swiping inside the experience is meant to zoom the sky and grow the constellation, but no timed duration was recorded for that zoom: drive it directly from scroll or swipe progress so it reverses cleanly, keep the controls legible throughout, and never invent a fixed zoom time. The zoom buttons may step the same progress plainly.

## Manifesto and star panels

The manifesto is an in-experience panel, not a separate page, and its real content was not recorded. In this build it opens as a dark overlay panel over the starfield carrying the heading "THE MANIFESTO", one short clearly fictional placeholder paragraph — for example, "Placeholder manifesto text: the Velora Aurelia GT and the Velora Nocturne Roadster were drawn from the same three lines of light." — and a close control whose two lines draw in at the measured 300 ms, the second line delayed by 75 ms. The panel traps focus while open, closes on Escape and on its close control, and returns focus to the control that opened it. Individual star panels were likewise not verified: "Explore" and each star point are labelled controls, and activating one may open a small placeholder panel labelled, for example, "Placeholder: story of this star", with the same close behaviour, or remain a plain state change. Invent no star names, model stories, dates, or specifications beyond the two fictional model names already given.

## Footer

Below or overlaid at the foot of the experience, a quiet footer strip on the black ground carries two lines in small spaced type: "Discover The Year of the Spear" and "Go to velora.example", the second an external-style link whose small arrow shifts by 2 px up and right on hover at the measured 300 ms. The contact address hello@velora-astral-spear.example may sit beside these lines in mist grey. The exact resting position of this footer copy was not pinned down, so keep it as a slim strip that never covers the zoom or sound controls. There is no sitemap, address block, social row, or form in the footer.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. Delays are part of the effect where listed. Anything marked not recorded must stay still, follow scroll or swipe progress directly, or change state plainly; do not invent a value for it. The desktop rendered capture at 1440 by 900 recorded 195 animation events and the mobile capture at 390 by 844 recorded 81, both on a single-viewport page with no page scroll. Together they confirm the token-by-token headline reveal, the 1300 ms load entrances, the looping scroll and swipe cues, and the three-phase start sequence that stylesheet inspection alone had left unmeasured, while the scroll-driven zoom, star twinkle, and constellation drift remain unrecorded.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Headline tokens | 47 tokens rise about 75 px and fade in, delays stepping 20 ms from 400 ms to 1040 ms | 750 ms each | cubic-bezier(0.16, 1, 0.3, 1) |
| Page load | Header groups | Left, centre, and right groups rise about 8 px and fade in | 1300 ms | ease-in-out with cubic-bezier(0.4, 0, 0.2, 1) segments |
| Page load | Centre emblem panel | Emblem panel rises about 8 px and fades in, delay 500 ms | 750 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Page load | Header shell | Header shell settles as the page arrives | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Page load | Constellation panel | Spear constellation rises about 4 px and fades in | 1300 ms | ease-in-out segments |
| Page load | Starfield canvas layer | Canvas layer settles from 0.98 scale to full size while fading in | 1300 ms | ease-in-out with cubic-bezier(0.4, 0, 0.2, 1) segments |
| Page load | Background layer | Sky background fades in | 1300 ms | linear segments |
| Page load | Centred control row | Start-button row rises about 8 px and fades in | 1300 ms | ease-in-out with cubic-bezier(0.4, 0, 0.2, 1) segments |
| Auto | Scroll cue bar and triangle | Bar bounces in a loop; triangle follows with a 50 ms delay | 2000 ms loop | cubic-bezier(0.2, 0.6, 0.2, 1) per keyframe |
| Auto | Swipe cue hand and triangle | Hand and triangle gesture loops on narrow screens, delay 50 ms | 2000 ms loop | cubic-bezier(0.2, 0.6, 0.2, 1) per keyframe |
| Auto | Dotted ring cursor | Gradient ring turns continuously around the pointer | 5000 ms loop | linear |
| Hover or focus | Header and call-to-action links | Link colour eases | 700 ms | cubic-bezier(0, 0, 0.2, 1) |
| Hover or focus | Language label | Label underline or marker fades | 300 ms | not recorded |
| Hover, focus, or press | Start pill fill | Button fill layer sweeps across | 900 ms | ease |
| Hover, focus, or press | Start pill content | Content background position shifts, delay 150 ms | 500 ms | ease-out |
| Hover, focus, or press | Start pill icon | Icon colour changes, delay 450 ms | 25 ms | ease-out |
| Hover, focus, or press | Start pill icon and border | Icon and border opacity ease | 800 ms | ease-out |
| Click | Start sequence, hero exit | Headline block, control row, and constellation panel fade and settle out | 650 ms | cubic-bezier(0.4, 0, 0.6, 1) segments |
| Click | Start sequence, scene cross-fade | Scene and canvas layers cross-fade | 900 ms | cubic-bezier(0.4, 0, 1, 1) segments |
| Click | Start sequence, experience entrance | Experience layers scale from about 0.85 to full size while fading in | 1350 ms | ease-in-out with cubic-bezier(0.4, 0, 0.2, 1) segments |
| Click | Header shell during start | Header eases away as the experience begins | 750 ms | cubic-bezier(0.4, 0, 0.6, 1) |
| Hover or focus | Star point dot | White dot fades and scales away | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover or focus | Star marker | Accent-yellow star marker fades and scales in with a gentle overshoot | 300 ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Hover or focus | Explore prompt | Prompt fades, scales, and shifts into place | 150 ms | cubic-bezier(0, 0, 0.2, 1) |
| State change | Sound icon line and wave | Icon line and wave ease opacity and transform | 220 ms | ease |
| Auto | Sound equaliser bars | Five bars loop at 560 ms, 720 ms, 640 ms, 680 ms, and 760 ms with negative delays of 220 ms, 350 ms, 120 ms, 410 ms, and 180 ms; measured in the stylesheet, not observed animating in the rendered capture | 560–760 ms loops | linear |
| Click | Panel close lines | Two close lines draw in, second line delayed 75 ms | 300 ms | ease-out |
| Hover or focus | Footer external link arrow | Arrow shifts 2 px right and 2 px up | 300 ms | ease |
| Scroll or swipe | Experience zoom | Sky zooms and the constellation grows, driven directly by scroll or swipe progress | not recorded | not recorded |
| Auto | Star twinkle and constellation drift | Stars may twinkle faintly and the constellation may drift very slightly | not recorded | not recorded |
| Click | Manifesto panel content | Panel copy beyond the placeholder paragraph | not recorded | not recorded |
| Click | Individual star panels | Panel copy beyond the placeholder label | not recorded | not recorded |
| Page load | Pale washed-out loading scene | A pale scene during loading was not verified as intended | not recorded | not recorded |

## Responsive

The layout was rendered at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, and in both captures the page height equalled the viewport height: this is a single-screen experience with no page scroll in either state. The same headline token reveal, 1300 ms entrances, and emblem timing ran at both sizes. What changes with width is recorded in the layout itself: the header is about 90 px tall with 24 px side padding on wide screens and about 56 px tall with 16 px side padding on narrow screens; the constellation area is roughly 500 px across on wide screens and roughly 250 px across on narrow screens; and the looping cue is a scroll bar and triangle on wide screens but a swipe hand and triangle on narrow screens, both at the 2000 ms loop. Beyond those points, exact small-screen spacing of the headline block, pill, and square button was not verified, so make conservative choices that preserve the hierarchy: top bar groups on one line without overlap, constellation centred and fully visible, headline legible bottom left without covering the pill, pill centred and comfortably tappable, square button clear of the headline, and zoom, sound, back, and manifesto controls reachable without covering the constellation. Hover-only behaviour — star marker swaps, arrow shifts, ring cursor — must degrade to plain tap and focus states on touch screens. Avoid horizontal scrolling at 390 px wide and do not claim pixel-level small-screen fidelity beyond the measured points above.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, or chat widget anywhere.
- No model range grid, configurator, price list, dealer finder, test-drive form, or news section; the two fictional model names appear in placeholder copy only.
- No separate manifesto page and no second page of any kind; the manifesto is an overlay panel with placeholder copy.
- No recorded star names, star stories, dates, or specifications; star panels are labelled placeholders only.
- No real audio, video, photography, logos, or external media; the sound control is a visual toggle and the sky is drawn lines, dots, and labelled panels.
- No loading message, progress bar, or pale washed-out loading scene; the start sequence is the three measured cross-fade phases only.
- No invented duration for the scroll-driven zoom, the star twinkle, or the constellation drift.
- No social row, sitemap, address block, or contact form; the footer lines and the .example address are the whole contact route.
- No additional sections, people, or paragraphs beyond the fictional set above.

## Build

One self-contained page with semantic landmarks: a header, a main hero region for the starfield, an experience region as the second state of the same screen, overlay panels for the manifesto and star placeholders, and a footer strip. Custom properties for the six measured colours, fluid clamp sizing for the headline, and transform and opacity for all animation. The starfield and constellation may be a canvas scene or a layered line-and-dot drawing; either way the headline, controls, and labels are real text above it, the constellation panel carries its placeholder label as a text alternative, and the zoom follows scroll or swipe progress directly. The start button switches between the hero and experience states through the measured 650 ms, 900 ms, and 1350 ms phases, and "BACK TO THE STARS" returns. Panels trap focus while open, close on Escape and on their close controls, and return focus to the controls that opened them. The ring cursor, bouncing cues, and equaliser bars are enhancements only, removed on touch devices where noted and under reduced motion. Every control is keyboard reachable with a visible focus outline, and the page works with scripting disabled as a settled hero above a settled experience region, with the manifesto placeholder readable below.

## Verify

Check the finished page against this prompt: black starfield filling the viewport with a white three-pronged spear constellation centred at roughly 500 px on wide screens and 250 px on narrow screens, pale horizon glow along the bottom, and no page scroll in either state; top bar with boxed "THE MANIFESTO" left, "ASTRAL SPEAR" centre, "DISCOVER MORE" and "EN" right, about 90 px tall on wide screens and 56 px on narrow screens; headline "DISCOVER THE STARS OF THE SPEAR" bottom left arriving token by token at 750 ms with delays stepping 20 ms from 400 ms to 1040 ms; header groups, constellation, canvas, background, and control row entering over 1300 ms, emblem panel at 750 ms after a 500 ms delay; "START THE EXPERIENCE" pill bottom centre with its 900 ms fill, 500 ms content shift, and 800 ms icon easing, square button bottom right; scroll cue looping at 2000 ms on wide screens and swipe cue at 2000 ms on narrow screens; start sequence running through 650 ms hero exit, 900 ms scene cross-fade, and 1350 ms experience entrance with layers scaling from about 0.85; experience state with "SCROLL TO EXPLORE THE STARS OF THE SPEAR", "Explore", "Zoom out", "Zoom in", "SOUND ON" with its five equaliser bars, "BACK TO THE STARS", and "Go to the Manifesto"; star points swapping white dots for accent-yellow markers at 300 ms with the overshoot easing; manifesto and star panels as labelled placeholders with close lines drawing at 300 ms and a 75 ms second-line delay; footer with "Discover The Year of the Spear", "Go to velora.example" with its 300 ms arrow shift, and the .example contact address; only the six measured hex values anywhere; no external media, no real brand or people names, no addresses other than .example; zoom, twinkle, and drift with no invented durations; reduced-motion mode showing everything settled with no stagger, cues, ring, or cross-fade phases; and a conservative 390 px layout with no horizontal scrolling and no claim of verified small-screen fidelity beyond the measured points.
