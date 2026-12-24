---
title: The Snap — Marrowlight Studio Brand Film in Code
sourceUrl: https://www.ahaconcepts.com/theclick
siteType: Agency & Studio
author: tole
tags: webgl, brand-film, canvas, interactive, typography
---

# The Snap — Marrowlight Studio Brand Film in Code

## Role

You are a senior creative developer building a single-screen, full-viewport interactive brand film for a fictional film, photography and web studio called Marrowlight Studio. The entire experience is one page with no scrolling: a dark stage, a large physical-feeling orange button in the centre, a short spoken-or-pressed invitation to start, and then a roughly ninety-second animated film drawn live in code on canvas / WebGL rather than played from a video file. You must reproduce the composition, hierarchy, pacing, caption behaviour, controls and end state described below with fictional copy throughout. Do not use any real studio name, real film title, real logo, real photograph or real external link. Every image is a labelled placeholder box or a shape drawn in code. Every email or link placeholder uses a `.example` address.

## Goal

The visitor should understand in under five seconds that this is a film they start themselves, that sound matters, and that the studio makes film, photography and websites. Pressing and holding the central button, tapping it, pressing a key, or optionally shouting a short cue word into the microphone starts the film. The film then travels in one continuous camera move — no hard cuts — through a tunnel of light, three roads that fold into symbols, a sea made of characters, birds, an aeroplane that rebuilds itself as a rocket, space and a planet wrapped in a web, a series of numbered takes, a sunrise, an eye, a nerve, a beating heart, and a final held moment that waits for the visitor to complete it. Captions appear beside the action, never on top of it. At the end the page states plainly that no video was played and the visitor's own device drew everything, then offers one primary entry button, a replay control, and a quiet link explaining how it was made.

## Rules

- One page, one screen, no page scroll. The stage is fixed to the viewport; the body never scrolls and overflow is hidden.
- No navigation bar, no footer, no menu, no cards grid, no pricing, no testimonial section and no conventional hero-plus-sections layout. The film is the page.
- No cookie or consent banner of any kind is built or replicated.
- No real brand names, no real domain names outside the source reference in the header, no proprietary font names, and no copied logo artwork. Type is described by character only.
- Media that would be photographic is a labelled placeholder box with its aspect ratio and subject written inside it, for example `[Placeholder image, square: photographed metal-and-glass orange push button, unlit]` and `[Placeholder image, square: the same button lit from within]`.
- The film must be drawn in code on canvas / WebGL. Do not embed a video element as the film, do not use a stock video, and do not fake the journey with a slideshow of still images.
- Sound is synthesised in code; no audio files. Sound only starts from a user gesture. A mute control and a pause control are always reachable while the film plays.
- The microphone is optional. The film must start perfectly well from a press, a tap or a keyboard key with no microphone permission at all. Never block the start on microphone access.
- Captions are real text in the DOM, announced politely to assistive technology, not painted into the canvas.
- Respect reduced-motion preference: caption words stop translating and blurring, and decorative button animation is removed.
- If WebGL is unavailable, show a calm full-screen fallback message with a still placeholder and a link onward instead of a broken black page.
- Do not invent motion timings. Use only the measured values in §8A; anything not listed there is described qualitatively and its duration is not recorded.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, taken from the page's own inline stylesheet:

- Near-black blue stage: `#03040c` — page and stage background; the film world sits on this.
- Warm off-white text: `#f4f2ec` — primary text, captions at rest, control labels.
- Signal orange: `#ff571a` — the single accent: the central button, the key word in the title, focus rings, the primary end button, links that matter.
- Pale orange highlight: `#ff9a62` — the lit top-left of the button's radial gradient.
- Deep burnt orange shade: `#b4390c` — the lower edge of the button's radial gradient.
- Listening lime: `#a8e85a` — used only for the microphone pill when it is actively listening, with its glow.
- Muted blue-grey: `#8d8fa6` — the small note line under the start controls.

Everything else is derived from these with transparency: dark radial vignettes, soft orange glows at low opacity, off-white borders at roughly half opacity, and caption text shadows in near-black so words stay readable over bright scenes. There is exactly one orange word on the start screen. Lime never appears except as the listening state. No other accent colour is introduced in the interface chrome; the film world itself may use a broader character palette — warm sun, blue sea, pink and cyan road symbols — because that colour lives inside the drawn scenes, not in the UI.

Type, by character only:

- Display: a tight, heavy grotesque sans, weight 800–900, uppercase, letter-spacing around −0.035em, line-height around 0.86, sized with a clamp from about 52px to 112px based on the smaller viewport dimension. The key word in the title switches to a high-contrast serif display face in signal orange, regular weight, not uppercase-forced beyond the title's own casing.
- Body and captions: a clean humanist sans, weight 500–600. Captions are clamp-sized roughly 22px to 42px, letter-spacing about −0.012em, line-height 1.18, centred, balanced wrapping, padded by about 7vw on each side.
- Mono labels: a monospace face at 12px, uppercase, letter-spacing between 0.14em and 0.32em depending on the label. Used for the corner heads-up display, the note line, the skip control, pause / mute, the end-card quiet links and the studio discipline line.
- Buttons: pill-shaped mono labels, 12px, letter-spacing about 0.18em, uppercase, padding about 1.05em by 1.9em, fully rounded.

## §2 Stage, canvas layers and heads-up display

The stage is a fixed full-viewport layer. Two stacked canvases fill it exactly: a WebGL canvas below for the 3D character world, and a 2D canvas above for flat overlays such as film bars, a viewfinder, a browser frame, a take counter and the final mark. A pointer-events-none radial lens vignette sits above both, transparent in the middle half and darkening to roughly 40% near-black at the corners, so the frame always feels optical rather than flat.

Two small mono heads-up labels sit at the top corners, inset about 20px from the sides and at least 16px from the top, respecting safe-area insets. Top-left reads the fictional studio name in spaced capitals. Top-right reads a recording timecode beginning `REC 00:00:00:00` and counting at twenty-four frames per second once the film runs. Both are muted off-white at about 60% opacity, pointer-events none, and they fade out together when the film wants a clean frame. A visually hidden paragraph describes the whole film in one sentence for screen-reader users: its length, that it is drawn live in code, and the beats it passes through — three roads, a dive into the sea, a rocket to the moon, a website built over the Earth, twenty takes, a heart, and the final moment.

## §3 Start gate

The start gate fills the stage and is a centred column anchored toward the bottom, with about 9vh of bottom padding, an 18px gap between rows, and a dark radial wash behind it — deepest at the edges, slightly lifted at 50% across and 42% down — so the button floats in a pool of darkness. Title block sits near the top, around 8% from the top, centred, padded 6vw:

- Kicker, small heavy grotesque uppercase, white, letter-spacing about 0.08em: “A film drawn in code”.
- Title, two words: “The” in white heavy grotesque, then the fictional key word “Snap” in the orange serif display face. One orange word only.

In the exact centre of the viewport sits the orb: a square area sized at the smallest of 42vmin, 236px and 33vh, containing one circular button labelled “Roll”. The button is the one real-world object in a film made of code. Two treatments are acceptable and both must be built as states of the same button: a photographed treatment using the two labelled placeholder boxes (unlit and lit, each about 112.8% of the button size so a metal ring lands on the button's edge), and a drawn-in-code treatment where a canvas of glowing orange characters forms the disc, slightly larger than the button at about 130%, so the glow spills out in characters. The button face itself is a radial gradient from pale orange at 35% across and 28% down, through signal orange at 55%, to deep burnt orange at the rim. Its label is near-black, heavy grotesque, clamp-sized about 17px to 34px. Hover brightens it slightly. Pressing and holding sinks it — scale reduces by up to about 7.5% with charge — lights the lit layer in proportion to charge, throws an orange glow whose blur and spread grow with charge and with microphone level, jitters it by a few pixels as charge builds, darkens the room around it with a radial charge wash, and fades the title, invitation, microphone row and note to about 20% opacity. A low synthesised hum climbs while it is held where the browser already permits sound. Releasing fires the film: a flash, a ring of light expanding to the screen edges, and the button breaking into characters that drain into the opening shot. The studio logo is deliberately saved for the end and does not appear on the gate.

Below the orb, the invitation line in medium sans, clamp about 18px to 26px: `Shout “Roll!”` with the quoted cue word in white serif, not orange — the title already owns the orange word. Under that, one row containing the microphone pill: a wide pill about 216px across at most, aspect ratio about 2.34, labelled “Turn on mic” with a small microphone glyph before the words. In its photographic treatment it uses two more labelled placeholders, `[Placeholder image, wide pill: dark glass microphone button, off]` and `[Placeholder image, wide pill: the same button lit green, on]`, each slightly oversized behind the label. In its plain treatment it is dark translucent glass with an off-white half-opacity border. States: asking (label changes, lit layer at about 38% opacity, lime border), listening (lime fill or fully lit layer, near-black label, letter-spacing widening, glow growing with voice level), and unavailable (the pill becomes a quiet way out or explains itself in the note line rather than sitting dead). Under the pill, the note line in muted mono: “Sound on. Tap the button. Or shout it.” The gate as a whole fades out and stops receiving pointer events once the film starts.

## §4 Captions

One caption element, centred horizontally, positioned by a vertical custom property so each line can sit high (about 15%), middle (about 50%) or low (about 80%, or 84% on tall screens). Words are individual inline spans, pre-wrapped so spaces survive, each starting invisible, dropped by 0.3em and blurred by 5px, then settling to full opacity, no offset and no blur with a per-word stagger. Leaving words rise slightly, fade and blur again. A snap variant removes the movement and blur entirely and only fades, for lines that must land instantly. A soft dark band can fade in behind the words at low opacity when a scene is bright. Caption copy is fictionalised but keeps the same argument shape and approximate timing beats: being told there were three options; pick two; then the tools changed; now all three are possible; and none of it makes anyone feel anything; so the studio slows down, listens, and asks what someone should feel — curiosity, goosebumps, a reason to care; then it makes the thing, frames it, films it; take two, take twenty; then it takes away until it is true; and when it is true, people lean in; changing minds, moving hearts; and that final moment, held, waiting. Lines sit beside what the eye is already on, hold still within a scene, and never cover the subject.

## §5 The film journey

One continuous camera move, no cuts, roughly ninety seconds of story time with some beats played slower than written. The world is a real 3D scene rendered small and redrawn as a grid of characters — letters and symbols as points of light — so everything, sea, plane, planet and heart alike, is visibly made of code. Scenes in order:

1. Opening tunnel: rings of light the camera starts inside, drifting forward; behind the start gate this drift already runs very slowly, one ring passing about every three seconds.
2. Three roads: three lines on a flat plane that fold onto the ground as the camera rises, each road bending into a symbol painted on the land in characters — a lightning bolt for fast, an award loop for good, a currency-like S-curve for affordable — colour pouring into each symbol from the road's end upward, ridges on both sides, a valley in the middle, a sun at the end. One road leaves on the “pick two” beat and returns for “all three”. Each word of the fast / good / affordable trio sits on its own road and lights when its road lights.
3. The sea: the valley floods, a wall of character-water comes at the camera, and the camera goes under. Choppy water made of characters in bands that coarsen with distance; spray characters rush past the lens; the three road symbols sink slowly past underwater; yellow characters swim by like fish. A swell looms, lifts the camera, and its crest curls over into a barrel — a tube of rainbow code — with open sky at the far end. Threads of light, one per thing the studio makes, run from the work toward the sun; seven by the end, one source.
4. The listening: the chop eases, the sea gives up its rhythm, grey and still, then glassy. The sun travels with the camera, always ahead, growing across the sea sequence.
5. Birds and plane: a line of light breaks into a flock of gulls made of code; clouds of characters are climbed through; a real 3D airliner built from character points flies alongside, windows running past like film frames, warm light on its top and nose, dusk-blue under the belly. A viewfinder frames it and one decisive instant holds — world time and camera both stop — for the photography beat.
6. Rocket and space: the plane rebuilds itself as a rocket with porthole, orange stripe and four fins; the camera follows it up through a burst of cloud characters, out of the atmosphere, stars at infinity, the rocket shrinking ahead toward a character moon.
7. The web over Earth: in space a website assembles itself out of scattered characters filling the screen, the planet as its hero image — oceans, land, warm day side, cold night side, city lights, clouds and an air glow — with satellites linked by lines of light wrapped around it. Pointer or tilt makes the world answer slightly. An astronaut-typed headline beat is acceptable here: the line is typed straight into the page being built.
8. The takes: take two through take twenty, each take restarting the same approach over the planet's edge at sunrise, a little wrong, then less wrong, landing on a contact sheet with a take counter and timecode. The last take is the keeper: its picture becomes the live camera drawn small inside the frame, then the camera pushes in until the frame leaves the screen and the shot simply carries on. No cut, no fade.
9. Sunrise, eye, heart: the sun comes close and fills the view, opens into an eye made of light, beats three times, every thread running into it. The camera pulls back out of the iris — it is someone's eye, watching — then travels in through the eye to a side-on brain, down a nerve of light to a heart that beats on a schedule shared by picture and sound, quickening toward the final moment and continuing while it waits. A whip-spin with a punch-in hides the switch from the 3D world to the eye inside the motion.
10. The held moment: true silence, heart still beating, waiting for the visitor to complete it with a press, tap, key or shout. On completion: a flash, an expanding ring, the score resolves, and the fictional studio mark is drawn sharp over the characters — an ink mask with a knocked-out word — above a spaced mono discipline line reading the studio name, then “FILM · PHOTO · WEB”, on a soft dark horizontal band at about 15% from the bottom.

Sound design, all synthesised: an opening slate clap and motor spin-up into a low drone whose overtones bloom one by one into an open chord that only resolves at the final moment; a quiet breathing bed; filtered-noise sea that breathes with roughness; a splash with spray hiss, droplets and underwater bubbles; gull cries; a plane drone dropping in pitch; a heartbeat; haptic buzzes on the big moments where the device supports them. Pause stops the film clock so picture and score stay in sync.

## §6 Controls during the film

- Skip: bottom-right, mono uppercase, letter-spacing about 0.24em, dark translucent pill background, invisible and non-interactive until the film is running, then at full opacity with a hover brightening. Skipping goes to the end state, not to another page.
- Pause and Mute: bottom-left, two small dark translucent mono pills. Mute only appears once playing. Pause toggles its pressed state and label; mute toggles its pressed state. Both have clear orange focus rings.
- Hint line: centred mono uppercase in pale blue at about 45% opacity when shown, used for short prompts such as waiting for the visitor's completing gesture; its exact wording is contextual and not recorded as fixed copy.
- Keyboard: a key press can start the film and can complete the held moment; focus-visible outlines are two-pixel signal orange with an offset on all controls, white on the central button and primary end button.

## §7 End state and fallback

The end layer fades in at the bottom, centred, wrapping, with three elements in a row: a primary pill button in signal orange with near-black label reading “Enter Marrowlight Studio”, a quiet underlined mono text button “Watch again”, and the payoff line fixed near the top, clear of the mark: “That wasn't a video. Your device just drew it.” followed by an orange underlined “See how” link pointing to a `.example` address such as `https://marrowlight.example/how`. Watch again returns to the start gate so the visitor gets the button press and the handoff into code once more. Entering brings a fictional homepage down over the mark as a full-screen panel sliding from above, clipped to one screen, then the visitor is on that site; in this replica the panel contains a labelled placeholder, `[Placeholder panel, full screen: studio homepage]`, and a contact line using `hello@marrowlight.example`. Pause and mute disappear once the end layer is on. The discipline line under the mark hides its studio-name portion on narrow screens so only the three disciplines remain.

Fallback: if WebGL is unavailable, a full-screen near-black layer centres a still placeholder, `[Placeholder image, wide: a still from the film]`, a bold line “This device can't play The Snap.”, a mono explanation that the film is drawn live by the graphics chip and the browser or system is too old, suggesting a phone or computer from the last few years, and an orange link onward to `https://marrowlight.example/`.

## §8A Motion Table

Evidence priority used: rendered capture events first, then measured stylesheet values, then script literals, then live impression. Durations below are measured unless marked not recorded. Canvas and WebGL scene motion is continuous and clock-driven; its per-scene durations are story beats, not CSS animations, and are listed qualitatively.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Caption word entering | Opacity 0→1, translateY 0.3em→0, blur 5px→0, staggered per word | Opacity 450ms, transform 700ms, filter 450ms | Ease; transform cubic-bezier(0.16, 0.8, 0.24, 1) | Measured stylesheet |
| Caption word leaving | Opacity 1→0, translateY 0→−0.12em, blur 0→4px | Opacity 450ms, transform 600ms, filter 450ms | Ease | Measured stylesheet |
| Caption snap variant | Opacity only, no movement or blur | 80ms | Linear | Measured stylesheet |
| Caption block repositioning | Top moves between high / middle / low positions | 500ms | Ease | Measured stylesheet |
| Heads-up labels showing / hiding | Opacity fade | 600ms | Default (not recorded beyond the shorthand) | Measured stylesheet |
| Start gate leaving | Opacity 1→0, pointer events off | 200ms rendered (stylesheet declares 600ms; rendered value wins) | Ease | Rendered capture, both viewports |
| Central button appearing in code treatment | Opacity 0→1, fill both | 500ms | Ease per keyframe | Rendered capture, both viewports |
| Central button hover | Brightness lift (filter transition) | 160ms | Ease | Rendered capture, both viewports |
| Central button held | Scale sinks up to about 7.5%, glow and lit layer grow with charge, jitter | Continuous with hold; duration not recorded | Not recorded | Script-driven custom properties |
| Pill buttons generally | Transform, background, colour, border-colour | 200ms each | Ease on transform; others default | Measured stylesheet |
| Pill button active press | Scale to 0.97 | With the 200ms transform transition | Ease | Measured stylesheet |
| Microphone lit layer | Opacity crossfade between off and on placeholders | 250ms | Ease | Measured stylesheet |
| Microphone listening glow | Box-shadow grows with voice level | 80ms | Linear | Measured stylesheet |
| Studio mark / discipline line | Opacity 0→1 | 1200ms | Ease | Measured stylesheet |
| Hint line | Opacity 0→0.45 | 500ms | Ease | Measured stylesheet |
| Skip control | Opacity and visibility | 600ms, visibility delayed 600ms when hiding | Default | Measured stylesheet |
| End layer | Opacity and visibility | 900ms, visibility immediate when showing | Ease | Measured stylesheet |
| Release flash | Opacity about 0.7×strength→0, element removed on finish | 440ms | Cubic-bezier(0.2, 0.7, 0.2, 1) | Rendered capture, both viewports |
| Release ring | Scale 1→enough to cover the viewport diagonal, opacity 0.95×strength→0 | 780ms | Cubic-bezier(0.1, 0.7, 0.2, 1) | Rendered capture, both viewports |
| Tunnel drift behind gate | Rings pass the camera | About one ring per 3000ms | Not recorded | Script comment / live impression |
| Film scenes, camera, sea, flock, plane, rocket, planet, takes, eye, heart | Continuous character-world motion on one camera path | Story beats across roughly ninety seconds; per-scene milliseconds not recorded | Not recorded | Script structure |
| Homepage panel entering | Slides down over the mark from above the viewport | Not recorded | Not recorded | Live impression only |

## Responsive

The layout is viewport-relative throughout rather than breakpoint-driven: the orb is sized in vmin with pixel and vh caps, title and caption sizes are clamps mixing vmin, vw and pixels, and safe-area insets are respected on the heads-up labels, gate bottom padding, skip, controls and end layer. Measured adaptations: on tall screens (aspect ratio at or below 1/1) low captions move from 80% to 84% and the discipline line moves to just under the mark instead of 15% from the bottom; at 600px wide and below the discipline line shrinks, tightens its letter-spacing and hides the studio-name portion; on short wide screens (height at or below 500px, aspect at or above 1/1) the gate compresses — smaller title clamp, orb at 26vmin raised to 43% height, narrower microphone pill, note padded to clear the corner controls; at height at or below 480px the end payoff line moves to the top inset and shrinks. The film itself reframes for tall screens, with some scene elements shown only on wide or only on tall viewports. Honest limits: capture evidence for this specification covers the start gate and early interaction at desktop and mobile sizes; the full ninety-second journey, microphone listening states, the held-moment completion and the homepage panel transition were not fully observed end-to-end in capture, so their fine timing is stated from measured stylesheet and script structure only, and anything beyond that is not recorded.

## What does not exist

- No scrolling page, sections, navigation, footer, menu or sitemap.
- No video file, video element, poster frame playback or streaming player.
- No cookie or consent banner, and no marketing popup.
- No pricing, services grid, portfolio grid, team section, testimonials or contact form on this page; entry to the studio site is a single button at the end.
- No account, login, search, cart or checkout.
- No social feed, share buttons or comment area.
- No loading spinner as a designed element; warm-up rendering happens behind the gate.
- No real logo, real photograph, real studio name or real external link anywhere in the build.

## Build

Build a single self-contained page. Structure: fixed stage; WebGL canvas; 2D overlay canvas; lens vignette; visually hidden film description; caption element with polite live region; two heads-up labels; start gate containing charge wash, orb with circular button and its placeholder layers plus character canvas, title block, invitation line, microphone pill with its placeholder layers, and note line; mark / discipline line; hint line; skip button; end layer with payoff line, primary entry button and replay button; pause / mute controls; homepage panel placeholder; WebGL fallback layer.

Implement the character world with WebGL points or instanced quads sampling a glyph atlas, a single camera path keyframed across the scene beats in §5, and a 2D overlay pass for film bars, viewfinder, browser frame, take counter and final mark. Drive captions from a timed line list with per-word spans and the measured transitions in §8A. Drive charge, microphone level and glow through CSS custom properties so the stylesheet values above do the visual work. Synthesise all sound with Web Audio oscillators, filtered noise and envelopes; start audio only inside a user gesture; keep pause on the same clock as the picture. Microphone input, when granted, is analysed in short slices against an adaptive room-noise threshold so a shouted cue word, held for about a tenth of a second, starts or completes the film; the threshold lowers the longer nobody is heard. Provide keyboard start and completion, visible focus rings, reduced-motion handling, and the WebGL fallback. Keep every fictional name, placeholder label and `.example` address exactly as specified; do not substitute real assets.

## Verify

- Load the page: no scrollbars, gate centred, one orange word in the title, orb in the exact centre, note line readable, heads-up labels in both top corners.
- Hold the central button: it sinks, lights, glows, jitters slightly, the room darkens and the surrounding text fades; release: flash and ring fire, the gate fades out, the film begins and the timecode counts.
- Start again with a tap and with a keyboard key; start with microphone denied and confirm nothing blocks.
- Watch captions: words stagger in with blur and rise, sit beside the action, snap lines fade only, leaving words rise and blur out.
- Confirm the journey passes tunnel, three roads and symbols, sea and barrel, birds, plane and held frame, rocket, space and web over the planet, takes to twenty, sunrise, eye, nerve, heart and the held silent moment, in one camera move with no hard cuts.
- Complete the held moment: score resolves, mark and discipline line fade in over 1200ms, end layer fades in over 900ms, payoff line sits clear at the top.
- Use skip, pause and mute mid-film; confirm pause freezes picture and sound together and mute hides at the end.
- Replay returns to the gate; entry slides the homepage placeholder panel down over the mark.
- Resize to a tall phone size and a short wide size: captions, discipline line, orb and pill adapt as specified, nothing overlaps the corner controls.
- Enable reduced motion: caption movement and blur are gone.
- Disable WebGL: the fallback message, still placeholder and onward link appear instead of a black page.
- Search the built files for any real studio name, real film title or non-`.example` external address; there must be none.
