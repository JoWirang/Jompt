---
title: Verdant Ridge Estate Map
sourceUrl: https://explore.ownprimland.com/
siteType: Real Estate & Architecture
author: tole
tags: immersive-map, mountain-estate, intro-gate, serif, residences
---

# Verdant Ridge Estate Map

## Role

You are a front-end developer and interaction designer building a single-page, full-viewport immersive estate explorer. The experience is a fictional luxury mountain-resort residence presentation: a cinematic entry gate opens onto an illustrated, pannable estate map with chapter markers for lodges, wellness, stables, dining and private homes. Everything named in this specification is invented for the replica; use only the fictional names, copy and contact details given here.

## Goal

Recreate the feeling of arriving at a secluded highland estate through a browser: a quiet, editorial, full-screen introduction, an explicit choice to enter with or without ambient audio, then a slow, map-led journey across the grounds. The page is not a conventional scrolling marketing site. It behaves like a staged scene: fixed chrome, a centred title composition, a rotating circular motif, and chapter content revealed in place rather than stacked down a long document. A visitor should understand within seconds that this is a private mountain estate, that the map is the main interface, and that an enquiry action is always within reach.

## Rules

- Build one self-contained page; no account, checkout, booking engine or real map service.
- Use only the fictional brand, people, places and prices in this document.
- All imagery is labelled placeholder boxes with descriptive captions; do not hotlink photographs.
- Contact details use `.example` addresses only, for example `stay@verdant-ridge.example`.
- Do not add a cookie or consent banner, a newsletter pop-up, or a chat widget.
- Never autoplay audio. Sound starts only after the visitor chooses the with-audio entry.
- Keep the entry choice keyboard reachable and visible without hover.
- Motion values marked measured must be used as written; anything marked not recorded must not be given an invented duration in code comments or documentation.
- Respect reduced-motion preferences by replacing pans, rotations and reveals with simple fades or instant state changes.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Deep estate green `#456a4b` — primary field colour, map landmass, filled buttons.
- Warm parchment `#fffbe7` — primary light surface and text on green.
- Burnt ochre `#a8611a` — accent rules, active markers, small highlights.
- Sage `#798d73` — secondary land tones, muted labels, inactive markers.
- Olive stone `#a8a98f` — tertiary panels, paths, dividers on light ground.
- Pale apricot `#f7d9bb` — soft highlight washes behind chapter cards.
- Mist linen `#efeae6` — quiet neutral surface for forms and overlays.

Use green and parchment as the dominant pair. Ochre is a sparing accent, never a background for long text. Sage and olive stone create the layered, topographic feeling of the map. Apricot appears only as a warm glow behind selected content. Avoid pure black fields; shadows are soft, green-tinted and low contrast.

Typography is characterised, not named: an elegant high-contrast serif with light, slightly condensed letterforms carries display headlines at normal weight, generous size and tight leading. A quiet humanist sans-serif carries labels, buttons and body copy, with uppercase eyebrow labels letterspaced wide at medium weight. A smaller, more delicate serif italic voice is reserved for connective words inside headlines, such as a lowercase "of" or "in the", creating the editorial contrast between a tracked uppercase eyebrow, an italic serif connector and a large roman serif place name. Numerals are tabular where chapter numbers or coordinates appear. Body text is 400 weight; large supporting headings may drop to a light 300 weight. Never set long paragraphs in the display serif.

## §2 Overall composition

The viewport is the canvas. There is no document scroll in the entry state: the measured page height equalled the viewport height on both desktop and mobile. A fixed top bar floats over the scene, the title composition sits slightly above centre, a large circular rotating motif frames or underlies the composition, and the entry actions rest near the bottom centre. Behind everything sits a full-bleed illustrated landscape placeholder: layered ridges, tree texture and a winding estate road, rendered as labelled placeholder artwork in the replica.

Layer order, back to front: landscape artwork, topographic contour lines, map markers (hidden until entry), rotating circular motif, title composition, fixed header, entry actions, chapter panel, enquiry overlay. Pointer events are disabled on purely decorative layers so the entry controls are never blocked.

## §3 Fixed header

A slim fixed header spans the top edge with three zones. Left: a small circular estate monogram button, roughly square, acting as a home/reset control. Centre: the wordmark placeholder, centred absolutely so it stays optically centred regardless of side content. Right: an uppercase sans-serif "Enquire" text button. Header text is parchment over the scene. The enquire button has an underline that grows on hover; the exact hover duration is not recorded, so keep it subtle and do not document a figure. On narrow screens the three zones compress but the centred wordmark and right-hand enquire action both remain visible; nothing collapses into a hamburger in the observed state.

## §4 Entry gate and title composition

The first screen is an entry gate, not a hero with a scroll cue. Composition, top to bottom, centred:

1. Eyebrow in tracked uppercase sans: "IN THE HEART" followed by a lowercase italic serif connector "of".
2. Display headline in large serif: "The Verdant Ridge highlands".
3. One supporting sentence in small sans: "Journey to a private mountain estate of lodges, meadows and quiet water."
4. Primary entry button: "Explore the map".
5. Secondary text action near the bottom edge: "start without audio", lowercase, double-underlined.

The primary button is a parchment pill or softly rectangular field with green text; the secondary action is plain parchment text whose double underline animates. The choice is explicit: the primary path may start ambient sound, the secondary path guarantees silence. Both paths lead to the same map state. Do not add a third "skip" control.

A large circular motif rotates continuously behind or around the composition: a thin ring with tick marks or a compass-like dial, turning at a measured 1000 ms per revolution, linear, infinite. It is decorative and must pause under reduced-motion settings. Keep its opacity low enough that headline contrast is unaffected.

## §5 The estate map

After entry, the title composition recedes and the illustrated map becomes the interface. The map is a stylised top-down estate plan: green landmass, sage tree clusters, olive paths, a pale river ribbon and apricot clearings. Chapter markers are small numbered discs in parchment with green numerals; the active marker fills ochre. Dragging pans the map within bounded limits; on touch devices a one-finger drag pans and marker taps open chapters. A small "drag" hint with a double-headed arrow may appear on first entry; its loop timing is measured in the motion table.

Markers represent fictional chapters, for example: 01 Arrival Lodge, 02 Meadow Residences, 03 Pool and Bathhouse, 04 Stables and Saloon, 05 Orchard Cottages, 06 Summit Lookout. Each marker label appears beside the disc in small uppercase sans on hover or focus. Marker reveal choreography after entry was not recorded; stage them in simply and do not claim a measured stagger.

## §6 Chapter panel

Selecting a marker opens a chapter panel anchored to one side on desktop and as a bottom sheet on mobile. The panel uses the mist-linen surface with green serif headline, ochre eyebrow ("CHAPTER 03 — WELLNESS"), two short paragraphs of fictional copy, a labelled image placeholder box, and a fact row (for example "Sleeps 6 · 214 m² · from $1,450 per night" — fictional figures). A close button sits at the panel corner. Previous and next chapter arrows move between markers without returning to the map. Panel entrance timing was not recorded; use a calm fade-and-rise and label it as an implementation choice, not a measured value.

Example fictional chapter copy: "The Bathhouse sits below the orchard wall, where spring water is heated by wood fire and the pool deck faces the last light over the ridge." Keep every chapter to this register: sensory, brief, no superlative stacking.

## §7 Enquiry overlay

The header "Enquire" action opens a full-screen overlay in deep green with parchment text: headline "Begin a conversation", a short line inviting residence enquiries, and a simple form — full name, email, interest (select: Residences, Lodges, Events, Whole-estate hire), preferred dates, message — with a parchment submit button. Validation messages appear inline in a warm error tone described in words only; success replaces the form with a thank-you line and the fictional contact `stay@verdant-ridge.example`. The overlay closes with an explicit close button and the Escape key, returning focus to the enquire button. Form submission is simulated locally; nothing is sent anywhere.

## §8 Ambient audio behaviour

Audio is opt-in only. Choosing "Explore the map" may start a soft ambient loop (wind, distant water) with a visible mute toggle appearing in a corner; choosing "start without audio" enters silently and the toggle remains available but off. Volume fades, loop points and track identity are not recorded; implement a gentle fade and never start sound on page load, on hover, or after returning from the enquiry overlay.

## §8A Motion Table

Only measured values are listed. Rendered capture evidence takes priority, then measured stylesheet values, then script literals. Loader and consent artefacts are excluded.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Continuous, entry state | Circular compass motif | Full rotation, infinite | 1000 ms | linear | Rendered, both viewports |
| Entry action hover/focus | "start without audio" double underline | Underline transform | 750 ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered |
| Entry action, delayed layer | Second underline stroke | Underline transform, 200 ms delay | 750 ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered |
| Hover, generic | Transform-bearing cards and markers | Transform transition | 750 ms | cubic-bezier(0.19, 1, 0.22, 1) | Measured stylesheet |
| Panel or mask reveal | Inset mask layer | Inset and transform transition | 600 ms | cubic-bezier(0.625, 0.05, 0, 1) | Measured stylesheet |
| Fade layer | Overlay fade | Opacity transition | 350 ms | ease-out | Measured stylesheet |
| Border state change | Interactive borders | Border-colour transition | 200 ms | ease | Measured stylesheet |
| Ambient word cycle | Rotating headline word | Rotate and fade loop, infinite | 4000 ms | cubic-bezier(0.19, 1, 0.22, 1) | Measured stylesheet |
| Crossfade loop | Layered backdrop fade, infinite | Opacity cycle | 8000 ms | not recorded | Measured stylesheet |
| First-entry hint | Drag hint arrow | Alternate back-and-forth loop | 1500 ms | ease-in-out | Measured stylesheet |
| Title reveal | Masked headline lines | Transform transition | 700 ms | cubic-bezier(0.19, 1, 0.22, 1) | Measured stylesheet |

Script literals also showed frequent tween durations of 250 ms, 500 ms, 750 ms, 1000 ms and 1250 ms with power and quartic in-out easings for scene choreography; use these as the vocabulary for map pans and chapter moves, without attributing a specific value to a specific unobserved interaction. Chapter panel entrance, marker stagger, map pan inertia and audio fades are not recorded.

## Responsive

Desktop reference is 1440 × 900; mobile reference is 390 × 844, and both were captured successfully. The entry composition is centred in both, the header keeps its three zones, and the secondary "start without audio" action sits near the bottom edge in both. Page height equalled viewport height in both captures, confirming a fixed scene rather than a scrolling document. On mobile the headline wraps to fewer words per line, the rotating motif scales down, and the chapter panel becomes a bottom sheet. A portrait-orientation prompt exists for landscape phones, asking the visitor to rotate the device; replicate it as a simple centred message on the green field, shown only in short landscape viewports. Intermediate tablet widths were not verified; interpolate the centred composition and bottom-sheet panel rather than inventing a separate layout. Touch targets for markers and entry actions stay at least 44 px.

## What does not exist

- No scrolling marketing sections, footer sitemap or blog.
- No booking calendar, price comparison table or checkout.
- No real geographic map, directions or address block.
- No cookie or consent banner, chat widget or newsletter pop-up.
- No autoplay audio, video background with sound, or social feed.
- No account, login or saved-favourites feature.
- No hamburger menu in the observed entry state.

## Build

Build a single page with semantic landmarks: header for the fixed chrome, main for the scene, a section for the entry gate, a section for the map with a list of chapter buttons, an aside for the chapter panel, and a dialog-like overlay for enquiry. State is small and explicit: entered or not, audio on or off, active chapter or none, enquiry open or closed. The map artwork is an inline illustrated placeholder composed of layered shapes and labelled regions, not an external image. Markers are real buttons with aria-labels naming each chapter. Focus moves into the chapter panel and enquiry overlay when they open and returns to the invoking control on close. All placeholder imagery carries a visible caption such as "Placeholder — aerial illustration of the estate meadow". Keep the whole experience usable with keyboard alone: entry choice, marker selection, chapter navigation and enquiry all reachable in a logical order.

## Verify

- Entry gate shows eyebrow, headline, supporting sentence, primary entry button and the lowercase silent-entry action, centred, with no scroll.
- Choosing silent entry produces no audio; choosing the primary entry is the only path that may start sound, with a working mute toggle.
- Circular motif rotates at 1000 ms linear infinite and stops under reduced-motion settings.
- Double underline on the silent-entry action animates over 750 ms with the specified easing, second stroke delayed 200 ms.
- Header keeps monogram, centred wordmark and enquire action at 1440 × 900 and 390 × 844.
- Every chapter marker opens its panel; previous/next moves between chapters; close returns focus to the marker.
- Enquiry overlay validates inline, simulates submission locally, and shows the `.example` contact on success.
- No consent banner, pop-up, chat widget, real brand names, or external image hotlinks appear anywhere.
- Palette uses only the seven measured hex values listed; type is described by character with no proprietary font names.
- Landscape phones show the rotate-device prompt; portrait phones and desktop show the scene.
