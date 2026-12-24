---
title: Vesper Stone Atlas
sourceUrl: https://themonolithproject.net/
siteType: Music Film & Entertainment
author: tole
tags: webgl, scroll-story, 3d, immersive, narrative
---

# Vesper Stone Atlas

## Role

You are a front-end developer and creative technologist building a single-page, scroll-driven WebGL story site. You will recreate the structure, pacing, typography scale, colour discipline, fixed interface chrome, and chapter sequence described below, using entirely fictional branding, copy, characters, and placeholder media. The experience is a cinematic vertical journey: the visitor scrolls through a very tall page while a full-viewport 3D canvas stays pinned behind sparse uppercase captions, a small fixed navigation cluster, a credits control, and a slim custom scrollbar. There is no shop, no form, no account system, and no conventional marketing funnel. The page itself is the artefact.

## Goal

Build one immersive landing experience that feels like a short animated film the visitor scrubs by scrolling. The visitor should understand within the first viewport that scrolling is the only required action, then travel from deep space to a planet surface, through a compressed history of human tools, into a falling sequence, and finally across a series of stylised landscapes populated by creatures, before reaching an ending card with credits. Every chapter is a full-screen scene; text appears sparingly, in very large uppercase display type or small tracked-out labels, and never competes with the scene. The interface chrome stays quiet, warm-toned, and legible against both dark space scenes and pale landscape scenes.

## Rules

- Use only the fictional brand, character, copy, and credits invented in this specification. Do not reuse any real-world names, logos, artwork, models, or text from elsewhere.
- All imagery, 3D models, sprites, and video are labelled placeholder boxes or simple procedural shapes built in code. Never hotlink external media.
- Never replicate a cookie banner, consent dialog, marketing popup, or newsletter gate. The experience starts directly.
- Colours: use only the measured palette in section 1. Do not introduce additional hex values.
- Type: describe and implement type by character only — a heavy condensed uppercase display face for headlines and a rounded geometric sans for labels and body. Do not load or name proprietary typefaces.
- Motion timings must match section 8A exactly where a millisecond value is given. Where the table says "not recorded", choose a tasteful value yourself and do not present it as measured.
- The canvas is decorative storytelling; all essential copy must also exist as real, selectable DOM text above the canvas.
- Respect reduced-motion preferences: with reduced motion enabled, show each chapter as a static composed frame with its caption, and disable continuous rotation, pulsing, and falling effects.
- Contact links, if any, use .example addresses only, for example hello@vesperstone.example.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used as follows:

- Pale neutral grey `#cfcfcf` — the page background behind the canvas while scenes load, and the resting tone between chapters.
- Warm cream `#fff6df` — light scene surfaces, card fills, and text on dark scenes where a softer white is needed.
- Pale straw `#ffebbc` — the primary interface text colour: navigation, credits control, scroll cue, and captions over imagery, usually with a soft dark text shadow for legibility.
- Signal red `#ff002f` — a single accent reserved for the key object, warning-like highlights, and small interactive emphasis. Use it sparingly; it should never become a background field.
- Black `#000` — text on cream surfaces, outlines, and the deepest space tones.
- Graphite `#383a3e` — prompt or panel surfaces and secondary dark UI fills.
- Mid grey `#797b7b` — secondary labels, disabled states, and muted dividers.

No other hex values are permitted. Gradients, if used inside placeholder scenes, should be built by blending these tones with transparency rather than adding new colours.

Typography is extreme in scale and always uppercase for display and labels. The largest headline style is roughly thirty times the root size with a line-height of 0.8 and no letter-spacing, so single words can fill the viewport width. The second headline level is roughly twenty-one times root size, also line-height 0.8. Section headlines sit near ten times root size with line-height 1. Body copy in captions is large by web standards, around 2.3 times root size, line-height 1.2, letter-spacing 0.05em, uppercase. Labels are around 1.5 times root size, line-height 1, letter-spacing 0.04em, uppercase, regular weight. Call-to-action text is around twice root size, line-height 1, letter-spacing 0.04em, uppercase, medium weight. In practice these sizes are scaled by a fluid root so the proportions, not the absolute pixels, are what matter: one word can dominate a screen, captions read like film subtitles, and labels stay small and tracked out. The display face character is heavy, condensed, and poster-like. The supporting face character is rounded, geometric, friendly, and used in regular through extra-bold weights. Never mix in a serif.

Layout is a fixed full-viewport canvas with DOM overlays. A very tall scroll track, on the order of twenty-four viewport heights, drives chapter progress. Interface chrome is fixed: a small logo placeholder, a credits button, a compact navigation cluster, a scroll cue near the bottom of the first viewport, and a six-pixel-wide custom scrollbar thumb track at the right edge. Safe-area insets are respected on notched devices.

## §2 Fixed chrome and opening frame

The opening frame is mostly scene: a dark, star-flecked placeholder composition with a distant planet and a single tall dark stone form suggested by a labelled placeholder box reading "3D scene placeholder — opening vista". Over it, the fictional title "VESPER STONE" appears in the largest display style, stacked on two lines, in pale straw with a soft shadow. Beneath it, a small label reads "A SCROLLING FIELD ATLAS IN EIGHT CHAPTERS". Near the bottom, centred, the scroll cue reads simply "SCROLL" in call-to-action type. The credits button sits at the bottom-left on small screens and bottom-right on large screens, labelled "CREDITS", uppercase, pale straw. The logo placeholder is a small rounded mark centred at the bottom on small screens and at the top-left on large screens. The navigation cluster is fixed at the bottom-right on small screens and centred along the bottom on large screens; it contains three short uppercase items — "STORY", "SOUND", and "FULLSCREEN" — separated by generous gaps, in the same pale straw with text shadow. Nothing else competes with the scene. There is no header bar, no hero paragraph, and no call-to-action button in the conventional sense; scrolling is the call to action.

## §3 Chapter one — deep space and the approach

Scrolling moves the camera through a solar-system placeholder scene: a bright central disc, orbiting ring lines, small asteroid placeholder boxes drifting at different depths, and a field of tiny star points. Caption text fades in at the lower third in caption body type: "WE HAVE ALWAYS LEANED ON WHAT WE MAKE." A second line follows as scrolling continues: "FROM FIRST SPARK TO FINEST CIRCUIT, WE SHAPE THE WORLD WITH WHAT WE KNOW." The camera push is continuous and scroll-scrubbed rather than timed; reversing scroll reverses the approach. Particles drift slowly and independently of scroll so the scene never feels frozen. No interface elements appear or disappear during this chapter except the custom scrollbar thumb travelling down its track and fading in opacity while scrolling is active.

## §4 Chapter two — arrival of the stone

The approach resolves onto a planet surface placeholder: a curved horizon, low cloud shapes, small plants in the foreground, and the tall dark stone standing upright at centre frame, rendered as a labelled placeholder box reading "3D placeholder — the standing stone". A small ape-like character placeholder at the base reaches toward the stone. Objects are playfully thrown and tumble through the air in the foreground as the visitor scrolls, giving a sense of a world being disturbed. The caption reads: "THEN SOMETHING ARRIVED THAT WE DID NOT MAKE." The signal red accent appears here for the first time as a thin rim or marker on the stone, used once and not repeated as decoration. The scene lighting placeholder shifts from cold space tones toward warm cream daylight.

## §5 Chapter three — a compressed history of tools

The stone remains the anchor while the surroundings cycle through eras of making: a flower, a sheet of paper, a necklace, a keyboard, and a mouse, each presented as a labelled placeholder object orbiting or resting near the stone. The caption sequence reads: "CENTURIES OF CRAFT, NOW FRAMED IN GLASS AND PIXELS." Background stars return faintly behind the objects, tying the chapter back to the opening. Objects enter with a gentle rise and settle; their idle motion is a slow bob. The chapter should feel like a museum case being scrolled past, one artefact at a time, with generous empty space around each object and no explanatory paragraphs.

## §6 Chapter four — the device and the fall

A character placeholder holding a glowing tablet-like device fills the frame; the device screen is a bright cream placeholder rectangle. The caption reads: "BUT CONTROL IS AN ILLUSION…" Scrolling then tips the character into a skydiving fall through a ring of cloud placeholders. The camera follows the fall, clouds stream upward past the frame edges, and the caption changes to: "SO WE FALL, AND THE WORLD REARRANGES ITSELF." Pressing and holding anywhere on the scene during this chapter may slow the fall or steer the character slightly; releasing resumes the descent. This press interaction is optional enhancement and must never block scrolling. The palette lightens toward cream and pale grey as altitude drops.

## §7 Chapter five — three landscapes

The fall lands the visitor in a sequence of three landscape chapters, each with the stone reappearing in a new biome and the character standing before it, reaching out to touch it. First, a desert placeholder scene with dunes, a large bird, and small animal placeholders — crocodile, deer, fox, giraffe, parrot, and a dragon silhouette — arranged like a storybook frieze. Second, a swamp placeholder scene with reeds, leaves drifting down, and green-grey tones built from the permitted palette and transparency. Third, a winter placeholder scene with falling snow points, bare trees, and a small robot placeholder. Across these chapters the caption reads: "TOUCH TRIGGERS WAVES OF TRANSFORMATION." Each landscape transition is a crossfade of the whole scene driven by scroll position, not a hard cut. Animal placeholders are flat, labelled, and arranged in depth layers so parallax separates foreground, midground, and background as the visitor scrolls.

## §8 Chapter six — forest, creatures, and ending

The final landscape is a forest placeholder scene with a giant tree, falling leaves, and creature placeholders gathered around the stone. The caption reads: "WE BUILD REALITIES WITH EVERY INNOVATION." Scrolling beyond the forest resolves to an ending card: a cream panel centred on the pale grey background, containing the fictional title again in section-headline type, a short line "THANK YOU FOR SCROLLING THE LONG WAY DOWN.", and a credits list in label type with invented names and roles, for example "DIRECTION — MARA VELDT", "CREATIVE DIRECTION — TOMAS IBE", "TECHNICAL DIRECTION — RUE OKAFOR", "SHADER WORK — LINA PESTRE", "SOUND — THEO MARCHAND". A single button labelled "SCROLL AGAIN" returns the visitor to the top. The credits button in the fixed chrome opens the same credits list as an overlay panel at any point in the journey; the overlay fades in and out, lists the invented credits in stacked rows, and closes with a clearly labelled "CLOSE" control. A short ending video may be represented by a labelled placeholder box reading "Video placeholder — ending sequence"; it must not autoplay with sound.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and no duration has been invented.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Custom scrollbar, while scrolling | Opacity fade of the six-pixel scrollbar | 600 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, repeated |
| Overlay and caption enter/leave | Fade of the whole element | 600 ms | ease | Measured stylesheet |
| General interface transitions | Colour, background, border, opacity, transform | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet default |
| Medium interface transitions | Opacity and transform state changes | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet utility |
| Slow interface transitions | Opacity fades on scene-adjacent UI | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet utility |
| Slowest interface transitions | Opacity fades, including the scrollbar | 600 ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet utility |
| Rotating markers, clockwise | Full 360 degree rotation keyframes | not recorded | not recorded | Keyframes measured, timing not observed |
| Rotating markers, counter-clockwise | Full minus 360 degree rotation keyframes | not recorded | not recorded | Keyframes measured, timing not observed |
| Stroke drawing effect | Stroke dash offset animates to zero | not recorded | not recorded | Keyframes measured, timing not observed |
| Flashing indicator | Opacity steps between 0.2 and 1 across five stops | not recorded | not recorded | Keyframes measured, timing not observed |
| Pulse ring | Opacity 1 to 0 while scaling to 1.5 | not recorded | not recorded | Keyframes measured, timing not observed |
| Blink indicator | Opacity 0 to 1 | not recorded | not recorded | Keyframes measured, timing not observed |
| Bouncing cue | Vertical translation 0 to minus 30 percent and back | not recorded | not recorded | Keyframes measured, timing not recorded |
| Sliding panel | Vertical translation from minus 100 percent to 0 | not recorded | not recorded | Keyframes measured, timing not recorded |
| Chapter camera moves | Scroll-scrubbed camera and scene transforms | not recorded | not recorded | Scroll-driven, no fixed duration |
| Scripted scene tweens | Position, rotation, and opacity tweens in scene code | not recorded | power-style ease-out and ease-in-out curves observed as literals | Script literals only, per-element mapping not observed |

Notes on the table: the rendered capture confirmed the 600 ms scrollbar opacity transition repeatedly during scrolling, with the cubic-bezier(0.4, 0, 0.2, 1) easing. Several interface elements were present from the first frame with zero-duration entrance states, which are not genuine motion and are excluded. Loader, spinner, and consent-related artifacts, if any appear during loading, are excluded from genuine motion counts and must not be replicated. The tall scroll track means most storytelling motion is scrubbed by scroll position rather than played on a timer, so per-chapter durations are honestly not recorded.

## Responsive

Only the desktop viewport was fully captured during inspection; the mobile capture timed out because the page is very tall and scene-heavy, so mobile behaviour below is described from the measured stylesheet breakpoints and must be treated as partially unverified. The stylesheet switches layout at a breakpoint just under one thousand pixels wide, with additional standard breakpoints at small, medium, extra-large, and double-extra-large widths. Below the main breakpoint, desktop-only elements are hidden and mobile-only elements shown; the credits button moves to the bottom-left, the logo placeholder centres at the bottom, and the navigation cluster anchors to the bottom-right instead of centring. Above the breakpoint, the credits button sits bottom-right, the logo sits top-left, and navigation centres along the bottom. Display type scales fluidly with the root size so headline words continue to fill the width on narrow screens, wrapping to stacked lines rather than shrinking into ordinary heading sizes. Captions remain in the lower third with side padding. The canvas always fills the viewport, including dynamic viewport height units so mobile browser chrome does not crop the scene. Touch scrolling drives the same chapter sequence; press-and-hold steering in the fall chapter must not prevent vertical scrolling. Because the mobile render was not verified end to end, test the full scroll journey on a real narrow device before shipping, especially caption legibility over pale scenes and the fixed chrome overlap at the bottom corners.

## What does not exist

- No cookie banner, consent dialog, or marketing popup of any kind.
- No shop, pricing table, checkout, or product grid.
- No contact form, newsletter signup, or account creation.
- No blog, article list, or conventional footer sitemap.
- No header navigation bar with dropdown menus; the only navigation is the small fixed cluster described above.
- No autoplay audio. Sound, if implemented, starts only after an explicit visitor action.
- No real photography, real 3D models, or real video; every visual is a labelled placeholder or procedural shape.
- No social feed embeds and no third-party widgets.

## Build

Build a single-page application with one fixed full-viewport canvas, a tall scroll track of roughly twenty-four viewport heights, and DOM overlays for title, captions, fixed chrome, credits overlay, and ending card. Implement smooth scrolling with a lerp-based scroller so chapter progress eases rather than jumping, and map normalized scroll progress to chapter ranges: opening, deep space, arrival, history, device, fall, desert, swamp, winter, forest, ending. Each chapter is a scene group of labelled placeholder boxes and simple procedural shapes positioned in depth layers; crossfade chapter groups at range boundaries and move a virtual camera along a gentle path within each range. Captions are DOM elements whose opacity follows the same progress ranges, fading over 600 ms with ease. Fixed chrome uses the pale straw colour with a soft text shadow. The custom scrollbar is a six-pixel track at the right edge whose thumb position reflects overall progress and whose opacity transitions over 600 ms with cubic-bezier(0.4, 0, 0.2, 1) while scrolling. Interface hover and state transitions use 150 ms by default, 300 ms for medium emphasis, and 500 ms for slow fades, all with cubic-bezier(0.4, 0, 0.2, 1). Rotating, pulsing, blinking, bouncing, and sliding decorative elements may use the keyframe shapes in section 8A with durations you choose, since their timings were not recorded. Keep the palette to the seven measured values. Use fluid root sizing so display type proportions hold across viewports, switch chrome placement at the main breakpoint just under one thousand pixels, and honour safe-area insets. Provide a reduced-motion mode that replaces scrubbed camera moves with static chapter frames and simple caption changes. Ensure all copy is present in the DOM for assistive technology, the credits overlay is keyboard dismissible, and focus order reaches credits, navigation, and the ending button without trapping the visitor in the canvas.

## Verify

Scroll the entire page top to bottom and confirm each chapter appears in order: opening, deep space, arrival, history, device, fall, desert, swamp, winter, forest, ending. Reverse-scroll and confirm scenes and captions reverse cleanly without stuck overlays. Check the scrollbar thumb travels the full track and fades with the 600 ms timing. Open and close the credits overlay from the fixed chrome at several scroll positions and confirm the 600 ms fade and keyboard dismissal. Confirm the palette contains no hex values beyond the seven in section 1. Confirm no cookie banner, popup, form, or shop element exists anywhere. Confirm every visual is a labelled placeholder or procedural shape and no external media is loaded. Test at a wide desktop viewport and at a narrow phone viewport, noting that mobile was only partially verified during inspection, and check bottom-corner chrome does not overlap captions. Enable reduced motion and confirm static chapter frames with readable captions. Finally, confirm the only email or link addresses present use the .example form, such as hello@vesperstone.example.
