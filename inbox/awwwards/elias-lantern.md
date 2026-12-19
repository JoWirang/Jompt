---
title: Elias's Lantern
sourceUrl: https://bennos-light.org/
siteType: Art, Culture & Media
author: tole
tags: immersive, testimony, chapter, dark, motion
---

# Elias's Lantern

## Role

You are a front-end developer building a single-page immersive testimony experience for Elias's Lantern, a fictional oral-history project presented by the fictional Harborlight Memory Trust. The page moves through four states in order: a loading screen, an entry warning screen, a poster-like main landing, and the opening chapter of a remembered life, ending on a split screen with a speaking portrait. Add nothing that is not specified, and treat the subject with quiet restraint: no decorative flourishes beyond the poster, the marquee, and the photographs described below.

## Goal

One self-contained page that feels like entering a darkened listening room. Giant condensed lettering, a cream poster card tilted slightly against a pale outlined backdrop, a dark plum chapter screen with a repeating cream marquee, sepia photograph placeholders, and a final split screen pairing a park photograph placeholder with a captioned speaking-portrait placeholder. All media is labelled placeholder boxes; load nothing external, play no audio, and embed no video.

## Rules

- Use only the fictional names, organisations, places, and copy written in this prompt.
- Keep the palette to the five measured colours in the palette section; do not add further hex values.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show the loading screen filled, the marquee still, the sound bars still, and every state in its settled form with no looping movement.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@elias-lantern.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: sepia photograph of a small child with a teddy bear and a key".
- The warning screen must be readable before anything moves or makes sound; nothing on the page plays sound at any point.

# Replica Specification

## §1 Palette and type

Measured colours, and only these five hex values:

- Dark plum #4A2E3D: panels, buttons, the chapter screen, the poster strip, and the filled loading letters.
- Cream #F4EBD6: text on plum, the poster card, the marquee lettering, and the loading ground.
- Pale beige #CAC0A8: the giant outlined backdrop lettering and quiet secondary text.
- Taupe brown #887969: the textured ground behind the landing and muted captions.
- Pale blue #ABDBFB: the hover colour for the entry button and the poster strip.

Sepia and black-and-white photograph placeholders sit inside these colours as labelled panels; describe their tones in words rather than adding hex values.

Typography by character only: giant headings and buttons use a bold, wide, condensed uppercase sans with tight leading; labels and body copy use a small plain neutral sans, often uppercase with wide letter spacing; one handwritten-style annotation face may appear for a small marginal note. Display sizes run fluidly up to roughly a sixth of the viewport width, while labels sit near three quarters of the base size. Corners are square on panels and fully round on pill buttons.

## Loading screen

The first state fills the viewport on a cream ground. The word "LOADING" stands in giant condensed capitals at the centre, its letters filling dark plum from left to right as loading progresses, above a thin progress line whose fill follows the same progress. Beneath, small centred lines read "PRESENTED BY", then "Harborlight Memory Trust" as plain text standing in for a logo, then "Northmere Arts Council", then "DEVELOPMENT & DESIGN BY Studio Larkspur." The fill is progress-driven with no fixed total duration; the progress line itself smooths each update with the short measured transition in the motion table. When loading completes, the experience advances to the warning screen on its own. Reloading returns to this screen; progress is not saved and no chapter is restored.

## Entry warning screen

A dark plum screen with four centred cream lines in uppercase, spaced generously, in this order:

- "YOU ARE ABOUT TO HEAR THE PERSONAL TESTIMONY OF ELIAS VANE, RECORDED IN HIS OWN WORDS."
- "THIS EXPERIENCE INCLUDES LOUD NOISES AND SIMULATED DISTANT GUNFIRE. PLEASE NOTE: SOME FOOTAGE FEATURES ARCHIVAL MATERIAL THAT MAY BE DISTURBING."
- "IF YOU HAVE EPILEPSY OR ARE SENSITIVE TO FLASHING LIGHTS, WE STRONGLY RECOMMEND THAT YOU DO NOT CONTINUE."
- "WE RECOMMEND YOU EXPERIENCE THIS STORY WITH HEADPHONES ON."

Below the lines sits a single pill button, dark plum with cream text on a cream-edged outline, reading "ACCESS TO THE EXPERIENCE". Hovering it sweeps a pale blue layer across the pill and rolls the label, at the measured timing in the motion table. Clicking it wipes a dark plum panel upward over the screen into the main landing; the wipe duration is not recorded, so keep the change plain if you cannot match it without inventing a value. The warning text must remain legible and reachable by keyboard, and the button must be a real button.

## Main landing

The landing ground is taupe brown with a subtle texture. Behind everything, giant pale outlined capitals spell "THE STORY OF ELIAS VANE", filling the screen edge to edge and cropped by the viewport. Centred over it stands a cream poster card, tilted very slightly, carrying from top to bottom: a small line "BY HARBORLIGHT MEMORY TRUST", the huge dark plum title "ELIAS'S LANTERN", a dark plum strip reading "ENTER ELIAS'S MEMORIES" in cream, and a black-and-white photograph strip placeholder labelled "Placeholder: black-and-white strip of a young man's eyes". Hovering the strip sweeps it pale blue at the same measured timing as the entry button. The card may shift almost imperceptibly; that movement is not recorded, so a still card is acceptable.

Fixed chrome frames the landing: "DISCOVER" centred at the top, "LANGUAGE" and a small sound-bars icon at the top right, and the words "CLICK TO OPEN" set vertically at both side edges. The sound-bars icon is four thin vertical bars pulsing in scale, each bar on its own measured duration and delay from the motion table, alternating endlessly. The chrome labels are quiet text controls; their deeper behaviour is not specified, so they may open nothing beyond a plain language list. A small footer line may repeat the project name and hello@elias-lantern.example.

## Chapter 01 — The Dimming Shore

Entering the memories opens the first chapter on a dark plum screen. A top bar carries "ELIAS'S LANTERN" on the left, then "ALL CHAPTERS" and "CHAPTER CONTENT" as quiet text controls, and "CHAPTER 01" at the right. Across the middle, giant cream capitals repeat "THE DIMMING SHORE" in a continuous sideways marquee, slow and endless; the loop is speed-driven with no fixed duration recorded, so choose a slow constant speed and do not claim a measured loop time. Centred over the marquee sits a sepia photograph placeholder with decorative wavy borders, labelled "Placeholder: sepia photograph of a small child with a teddy bear and a key". The chapter title, the photograph, and the top bar are the whole composition; nothing else competes with them. The chapter-list and chapter-content controls are present as labels only in this build; their panels are not specified and must not be invented.

## Split screen

Scrolling within the chapter advances to a split screen. The left half is a sepia photograph placeholder labelled "Placeholder: sepia photograph of a tree-lined park in the fictional city of Velmar". The right half is a still-frame placeholder for the speaking portrait, labelled "Placeholder: elderly Elias Vane speaking to camera, white beard, dark suit", presented as a captioned still with no playable video and no sound. Beneath the pair, a caption in cream capitals reads "FIVE YEARS OLD WHEN THE SOLDIERS CAME TO OUR STREET, AND OUR RELATIVES FROM THE NORTH FLED IN PANIC TO US." and a quieter narration line reads "MY NAME IS ELIAS VANE." Scenes cross-fade into one another as the visitor scrolls, at the measured fade timing; the scroll distance that advances a scene is not recorded. The split must also read correctly as two stacked panels when space is narrow.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. Delays are part of the effect where listed. The loading progress smoothing, the button hover sweep, the sound-bar timings, and the scene fade were observed in rendered form; the marquee entrance, separator, and progress reveal values are measured stylesheet values whose elements were not all pinned down in observation.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Auto (load) | Loading progress line fill | Transform follows loading progress, smoothing each update | 100 ms per update, total progress-driven | ease |
| Auto (load) | Loading letters | Letters fill dark plum left to right with progress | not recorded, progress-driven | not recorded |
| Hover | Entry button and poster strip | Pale blue layer sweeps across, label rolls, inner layers transform together | 600 ms | cubic-bezier(1, 0, 0, 1) |
| Click | Entry button | Dark plum panel wipes up into the landing | not recorded | not recorded |
| Auto | Sound bars, four bars | Scale pulse, alternating, endless; durations 620.49 ms, 631.32 ms, 821.08 ms, 971.17 ms with delays 288.85 ms, 63.95 ms, 316.97 ms, 286.73 ms | per bar as listed, looping | linear |
| Scroll | Chapter scenes, footer, language and audio chrome | Opacity cross-fade between scenes | 600 ms | linear |
| Hover | Underlined text links | Underline grows from scaleX 0, origin flipping | 300 ms | not recorded |
| Auto | Chapter marquee | Repeating title travels sideways, endless | not recorded, speed-driven | linear |
| Scroll into view | Chapter marquee | Rises from below with opacity from 0 | 300 ms | quint.inOut |
| Scroll into view | Marquee separator rule | Fades in, then draws from scaleX 0 | 750 ms | quint.inOut |
| Scroll | Scroll-up return | Page returns to the top | 750 ms | not recorded |
| Auto | Progress reveal | Reveal shows, then hides | 1000 ms show, 300 ms hide | power2.in show, not recorded hide |
| Hover | Poster card | Slight tilt or shift | not recorded | not recorded |
| Scroll | Chapter scene advance | One scene gives way to the next | not recorded | not recorded |

## Responsive

The design was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844. At the mobile size, the loading progress smoothing, the entry-button hover sweep, the four sound-bar timings, and the 600 ms scene fade were all observed in rendered form, so those behaviours must exist on small screens, with hover treated as a tap or focus state. Measured stylesheet breakpoints sit at 768 px, 1024 px, 1280 px, and 1536 px, with a landscape-orientation variant. Below the smaller widths, keep the poster card centred and dominant with the outlined backdrop still cropped by the edges, stack the split screen with the park placeholder above the speaking portrait, keep the warning lines centred with generous spacing, and let the chapter marquee run full width behind the photograph. Exact mobile spacing, chrome placement, and card tilt beyond those observations were not verified; make conservative choices that preserve the order and hierarchy above, and do not claim pixel-level mobile fidelity.

## What does not exist

- No later chapters; only Chapter 01 is specified.
- No chapter-list or chapter-content panels; those labels open nothing in this build.
- No audio of any kind, despite the headphones recommendation.
- No playable video; the speaking portrait is a captioned still placeholder.
- No real photography, logos, or external media; placeholders only.
- No login, account area, shop, or form.
- No invented timings for the loading fill, the entry wipe, the marquee loop, or the poster tilt.
- No additional organisations, sponsors, or credits beyond the fictional ones named above.

## Build

One self-contained page with the four states as full-viewport sections in the stated order, advanced by the entry button and by scrolling within the chapter. Custom properties for the five measured colours, fluid clamp display type, transform and opacity for all animation. The loading fill and progress line share one progress value; the marquee is a duplicated track travelling at constant speed; scene changes cross-fade at the measured timing and degrade to stacked sections with reduced motion. Visible focus states, a real button for entry, and text alternatives on every placeholder.

## Verify

Check the finished page against this prompt: loading letters filling over a smoothing progress line; four warning lines before any entry; poster card tilted over cropped outlined lettering; entry button and poster strip sweeping pale blue in 600 ms; four sound bars pulsing on their individual measured timings; chapter marquee repeating endlessly behind the sepia placeholder; split screen with the caption and narration line; scene fades at 600 ms; only the five measured hex values anywhere; no external media, no real names, no addresses other than .example; reduced-motion mode showing everything settled; and a 390 px wide layout with no horizontal scrolling and every state still reachable in order.
