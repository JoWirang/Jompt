---
title: Year 2041 — A Builder Voyage, Freelance Web Developer Portfolio
sourceUrl: https://stanza27.com/
siteType: Portfolio
author: agot
tags: portfolio, space voyage, scroll scenes, canvas, crt text
---

# Year 2041 — A Builder Voyage, Freelance Web Developer Portfolio

## Role

You are a creative developer building a one-person portfolio that behaves like a slow space film: a fixed full-screen canvas universe, six numbered log entries that appear as glowing text panels over changing scenes, and navigation by scroll, swipe, arrow keys or a journey indicator. You write semantic HTML, modern CSS, and vanilla JavaScript with canvas rendering; no framework is required, and any WebGL use must have a 2D canvas fallback.

## Goal

Build a fictional freelance web developer and designer portfolio presented as a voyage. It opens on a black title card with a huge letterspaced headline, a directed-by credit line, a Begin the journey button and a language pair. Starting the journey reveals a sequence of six mission logs covering what the person does, experience, approach to artificial intelligence, principles, who they work with including a client name list, and a contact finale. A fixed header carries an animated line-drawn brand mark, a language switch and a sound toggle; a fixed footer carries privacy, email and professional-network links; a journey arc at the top centre shows progress through seven stops including the beginning. The mood is deep-space navy and black, pale cyan glowing text with a cathode-ray tube softness, one warm peach accent, and motion that drifts and flickers rather than bouncing.

## Rules

- Every person, place, client and figure is fictional. The traveller is directed by Room Nine, the base city is Port Meridian, the client list uses invented company names, and the contact address is hello@roomnine.example and nothing else. Never copy a real name, city, university, client, registration number or profile link into the build.
- No video element exists. Every scene, the opening starfield, the glowing orb and the static interference layer are canvas or CSS. Do not add a film clip, a trailer, or photographic backgrounds.
- The six logs are the entire content. There is no project gallery, no case-study grid and no blog; the client list is plain text names.
- Motion values are measured. Rows labelled CDP were observed running in rendered browser capture; rows labelled CSS or JS were read from served code because the capture pass, which scrolled the page programmatically, did not trigger every state. Keep those labels honest in your own notes.
- Capture caveat, stated plainly: this specification was assembled without a live interactive browser session. A plain fetch of the homepage returned a bot-check spinner page, so the real document was read from the rendered browser capture instead, which passed the check and reported seventeen genuine animation events. States such as the sound toggle pressed animation, the brand hover glitch and the start-button dismissal were not operated live and are specified from measured code. Mobile was confirmed rendered at 390 by 844 with no horizontal overflow.
- Sound is optional and off by default. The toggle exists in the interface; if you implement audio, generate it locally, start it only after the toggle is pressed, and never autoplay.
- Respect prefers-reduced-motion: the served stylesheet includes reduced-motion blocks and a motion-off page state that swaps scene transitions for simple opacity fades. Implement both.

# Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheet:

- Deep space background #0b0a10, with pure black #000000 for the opening card and scene voids, and #05080b for the darkest scene tint.
- Primary text pale cyan #c6f5ff, with a brighter near-white cyan #effdff for panels over bright scenes.
- Warm accent peach #f0b49a, used for focus outlines and small highlights.
- Scene blues: #0e7397 and #2ea0d2 for bright-scene glows, deep teal #0b2f38 and #0e5f73 for shadowed scenes, and a green #11896b inside one radial glow.
- Signal red #ba0000 for the custom cursor core, with a brighter #f22 used once.
- Off-white #e9e6e2 for the scroll cue and contact button borders, mid grey #cfcfcf for the cursor ring, dark grey #3d3d3d for muted strokes.
- Dim text is a warm translucent tone, rgba(235, 215, 210, 0.6), used where cyan would be too cold.

Type system:

- Display face: Cabin, weight 400, for the opening title and subtitle. The title is clamp(22px, (100vw minus 32px) divided by 26, 48px), letter-spacing 0.42em with matching text-indent so it stays optically centred, line-height 1.5, uppercase. In rendered capture at 1920 by 1000 the headline computed to 48px; at 390 by 844 it computed to 32px.
- Panel and interface face: Exo 2, weight 400, for log headings, body copy, buttons and footer. Log headings compute near 36px on desktop. Body text is 16px in a system sans stack for general page text, with log copy in the Exo 2 stack.
- Subtitle: clamp(16px, (100vw minus 32px) divided by 34, 24px), letter-spacing 0.08em, white at seventy-five percent opacity.
- Status and micro labels: 11px to 14px, letter-spacing 0.2em to 0.4em, uppercase. Buttons are 12px with 0.2em tracking; the start button scales clamp(12px, (100vw minus 32px) divided by 70, 14px).
- Text treatment: title and brand carry a cathode-ray filter, an SVG filter reference plus a slight blur of 0.022em on paragraph text, and log panels carry a soft text-shadow glow. Provide a no-filter fallback so text stays crisp where SVG filters are unsupported, and remove the blur on small screens if legibility suffers.

## §2 Opening title card

The opening is a fixed full-viewport layer, width 100vw, height 100lvh, z-index 5, black background, pointer-events none except for its controls, with a full-size canvas behind the text rendering a starfield or slow nebula drift. The header block is absolutely positioned left and right 0, bottom 23 percent, centred, opacity driven by a custom property so script can fade the title as the journey begins, transitioning opacity over 400ms. It contains the headline Year 2041: A Builder Voyage in the display face, then the subtitle lines Directed by Room Nine and Freelance web developer and designer, set with a 2em top margin.

Below, a start area with 3em top margin holds the Begin the journey button: minimum width 12em, padding 1em by 2.4em, bordered contact-button styling with corner brackets, transitions of border colour, shadow, background and colour over 200ms. Under it, a language pair with 2em top margin: two underlined links, English and Italiano rendered as fictional language labels Language A and Language B if you prefer to avoid implying a real translation, each padding 0.5em by 0.4em, underline colour cyan at fifty percent, hover to full opacity and current-colour underline, focus outline 1px solid #f0b49a offset 2px. When the journey starts, the button and language links gain a gone state: visibility hidden, the button transitioning visibility with a 400ms delay, the links fading opacity over 200ms and visibility after 400ms. A status line sits near the bottom, bottom calc(4 percent plus 58px), 11px, letter-spacing 0.4em, cyan at sixty percent, opacity 0 until a waiting state shows it with text such as The landscape is loading, transitioning opacity over 400ms. That status line is a loading indicator for the scene assets; it is not counted as a genuine motion row.

## §3 Scene system and orb

Behind the logs, fixed canvas layers render six scenes: an earth-like horizon, a centred void, a bright desert, a bright room, and a finale, matching the log modifier classes measured in the markup: earth, centre, left-bright-desert, centre-bright, left-room-bright and centre-end. A glowing orb is fixed, sized by a custom property as the minimum of 68vw, 118vh and 118lvh times a scale factor, positioned by custom x and y properties defaulting to 25vw and 50vh, border-radius 50 percent, mix-blend-mode screen, opacity 0 until its scene calls for it, pointer-events none. Its inner canvas occupies the central seventy percent with a radial mask fading from black at eighty percent to transparent at ninety-seven percent, also screen-blended. A signal-static layer adds interference noise between scenes. Scene changes are driven by a single progress value in script: wheel, touch and keyboard input advance or retreat the journey, values are lerped every animation frame for inertia, and panels tilt in 3D with a perspective of 900px, rotateX and rotateY from custom properties, defaulting to a 10 degree Y tilt, plus parallax translation. The served script contains dozens of lerp calls and eight requestAnimationFrame loops; reproduce the feel with one main loop and damped values rather than many loops.

A scene-snap overlay, fixed full-screen, opacity 0 and visibility hidden, transitions opacity over 350ms ease-in-out with visibility delayed 350ms, used when jumping directly between stops so the cut feels like a blink rather than a teleport. In motion-off or jumping states, the opening, orb, log rails and actions all use the same 350ms ease-in-out opacity treatment.

## §4 The six logs

Each log is a fixed panel, z-index 5, width the minimum of 36em and 100vw minus 32px, padding 1.3em by 1.8em by 1.5em by 2.6em in the base layout, colour from a box-text variable defaulting to the pale cyan. A striped rail runs down the left side: a 7px wide repeating 45-degree stripe gradient of current colour and transparent, masked vertically so it fades at both ends. In the striped variant the panel becomes a flex column with the header first, the rail as a horizontal 7px band under it with a minus 45 degree stripe, and content after. Each log header shows its title in Exo 2 near 36px and a mono-style counter such as Log 01 of 06. Body paragraphs carry the cathode blur and glow. The last paragraph of a log ends with a block cursor: an inline block half an em wide and 0.9em tall, current-colour background, blinking via keyframes that set opacity 0 at fifty percent, running 1100ms steps(1) infinite.

Panel placement variants: centre and earth logs sit at left fifty percent, top fifty percent, translated back by half and tilted, text centred; the earth log is wider, up to 40em; left logs sit at left max(16px, 7vw), top fifty percent, width the minimum of 32em and 44vw; the desert log sits higher, top thirty-six percent, left max(16px, 17vw), narrower at 25em; the room log is 32em or 34vw; the end log sits left fifty-seven percent on desktop with max-content width. Bright logs switch text to #effdff and gain a radial glow backdrop, two radial gradients in teal and blue at eighty to eighty-five percent strength, spread beyond the panel by negative insets. As each log becomes active its text-shadow glow transitions over 1500ms with cubic-bezier(0.2, 0.6, 0.3, 1); this was observed rendered on six panels during capture scrolling. Log action rows fade with opacity over 600ms, also observed rendered.

The six fictional logs:

1. What I do. Objective: design and build websites, user interfaces and user experiences. Crew: web agencies, design and communication studios, professionals and companies.
2. Experience. Flight time: twenty-plus years in the trade, fifteen as a freelancer, hundreds of websites and commerce projects of every size and sector. Specialties: custom theme development, commerce builds, multilingual sites, product configurators, dashboards, accessibility compliance. Flight school: a degree in web and multimedia technologies from a fictional university.
3. How I use artificial intelligence. A short manifesto: a tool appeared at the dawn of the craft, today the tool is intelligent software, and what it creates still depends on the hand guiding it; used to add value, not to cut corners. Write this in your own fictional wording, three short paragraphs.
4. What I care about. Speed through the gate is dangerous without control; every journey needs a pilot who asks the right questions; care for users, accessibility, performance and maintainability.
5. Who I work with. Mission control: Port Meridian. Range: worldwide, remotely. Mode: solo, or as part of your crew. Then a plain list of fourteen invented client names in two or three columns, for example Harborlight, Trio Works, Basin, Calico, Keepsake, Linkfield, Mindset, Em One, Noon, Eight Durando, Ozone, Sidewave, Sioux Falls Studio and Slowline. All names invented for this build.
6. Let us work together. Human judgement created the tools and is still necessary for a good project. Whether you are an agency looking for a long-term mission or a company with a project, get in touch. Actions: a large contact button, plus email and professional-network links labelled generically, the network link noting it opens in a new tab.

## §5 Header, brand mark and footer

The site header is fixed with the brand mark at top 24px, left 24px, z-index 5, sized by a custom property defaulting to 50px square, colour pale cyan, pointer-events auto. The mark is an inline SVG line drawing: outline paths with stroke-dasharray 1 and dashoffset 1 animate to offset 0 over 1400ms with cubic-bezier(0.5, 0, 0.3, 1), a trace-in effect observed rendered on three paths, with stroke colour transitioning over 500ms. The filled faces start at opacity 0 and switch on with a flicker keyframe sequence, opacity stepping 0, 0.85, 0.15, 1, 0.4, 0.95, 0.7, 1, running 700ms linear after a 1600ms delay, forwards; observed rendered with exactly that delay. After that, a gentle flicker loop runs: opacity 1 until ninety-five percent, dipping to 0.5, 1, 0.72, 1 in the last five percent, duration 7000ms in the rendered capture with a 4000ms delay, infinite; the stylesheet default duration variable is 11 seconds, so script adjusts it per scene. Hovering the brand triggers a glitch: translateX and skewX jitter steps over 450ms steps(1), one iteration. Brand colour transitions over 500ms as scenes change its tint, observed rendered.

Header right side holds a language switch, flex with 0.2em gap, 12px Exo 2, letter-spacing 0.2em, uppercase, colour transitioning over 500ms, links at sixty-five percent opacity transitioning opacity over 200ms, and a sound toggle: a 32px square button with five vertical bars, each 2px wide, full height, rounded, glowing shadow, transform transitioning over 400ms ease-out. When pressed, the bars animate scaleY from 0.2 to 1 over 900ms ease-in-out infinite alternate, staggered by script or nth-child delays. The toggle itself transitions opacity over 200ms and colour over 500ms.

The footer is fixed left and right 24px, bottom 24px, z-index 5, flex space-between aligned to the end, 14px Exo 2, letter-spacing 0.06em, uppercase, white at fifty percent opacity, mix-blend-mode difference so it survives bright scenes. It carries the studio credit line with year, a Privacy link, and Email and Network links; footer links transition underline colour over 200ms. No registration number or real profile address appears; the email link points to hello@roomnine.example and the network link to a placeholder on the example domain.

## §6 Journey indicator, scroll cue and cursor

The journey indicator is fixed top centre, top 20px, left fifty percent, translated back by half, width 260px, z-index 5, opacity 0 and visibility hidden until the journey starts, then opacity 1 with a 500ms transition and visibility delayed 500ms on hide. An SVG arc spans the width, stroke pale cyan at twenty-eight percent opacity, masked to fade at both ends. Seven step buttons sit along the arc at custom x and y positions, each 28px square offset by minus 14px margins, with a dot pseudo-element 5px, opacity 0.25, transitioning width, height, opacity and shadow over 500ms with cubic-bezier(0.3, 0.7, 0.3, 1); the active dot grows and glows. Steps are labelled for assistive technology as Beginning, Mission, Experience, Approach, Principles, Base and Contact. On light scenes the indicator switches to white with difference blending. On mobile it moves to top 104px and width the minimum of 230px and 100vw minus 32px.

The scroll cue is fixed bottom centre, bottom 13px, width 44px, colour #e9e6e2, opacity 0.9, transitioning opacity over 350ms, containing a 22 by 42 mouse outline SVG with up and down chevrons whose opacity transitions over 350ms, and a visually hidden label reading Next scene, or scroll, swipe or use the arrow keys. It advances the journey on click.

The custom cursor is a fixed 24px ring, border 2px solid #cfcfcf, radius fifty percent, margin minus 12px, z-index at the maximum, pointer-events none, opacity 0 until the pointer moves, transitioning opacity over 150ms and border colour over 500ms; the opacity transition was observed rendered. Its core is a radial gradient of signal red #ba0000 fading out, scale 0.4 and opacity 0, transitioning opacity and transform over 400ms, swelling on interactive hover. Keep the native cursor available on coarse pointers and never let the ring lag visibly behind the pointer.

A rotate-device note exists for portrait phones in a width band: a 56px line icon animating rotate-note keyframes, rotate minus 90 degrees held to twenty-five percent, settling to 0 by fifty-five percent, over 2400ms ease-in-out infinite, with a cyan drop shadow.

## §8A Motion Table

Source labels: CDP means observed in rendered capture, seventeen genuine events in total; CSS and JS mean measured in served code. Durations and delays in milliseconds. The bot-check spinner and the loading status line are excluded as artefacts, not genuine motion.

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Brand outline paths, page load | stroke-dashoffset 1 to 0, trace in | 1400ms, delay 0, three paths | declared cubic-bezier(0.5, 0, 0.3, 1); rendered capture reports linear | CDP |
| 2 | Brand faces, after trace | opacity flicker steps 0 to 1 | 700ms, delay 1600ms, forwards | linear | CDP |
| 3 | Brand flicker loop, idle | opacity 1 with dips at ninety-five percent region | 7000ms rendered, delay 4000ms, infinite; stylesheet default 11000ms | linear | CDP |
| 4 | Brand colour, scene change | colour tint swap | 500ms, delay 0 | ease as declared by transition shorthand | CDP |
| 5 | Brand outline stroke, scene change | stroke colour swap | 500ms, delay 0, three paths | ease | CDP |
| 6 | Log text-shadow glow, log activation | shadow intensity to full glow | 1500ms, delay 0, six panels | cubic-bezier(0.2, 0.6, 0.3, 1) | CDP |
| 7 | Log actions row, finale activation | opacity 0 to 1 | 600ms, delay 0 | ease | CDP |
| 8 | Custom cursor, first pointer move | opacity 0 to 1 | 150ms, delay 0 | ease | CDP |
| 9 | Opening title block, journey start | opacity via custom property to hidden | 400ms, delay 0 | default ease | CSS |
| 10 | Start button, hover and dismissal | colours and shadow; visibility hidden after | 200ms colours, visibility delay 400ms | default ease | CSS |
| 11 | Language links, hover and dismissal | opacity and underline; fade out | 200ms, visibility delay 400ms | default ease | CSS |
| 12 | Log block cursor, always | opacity 1 to 0 at midpoint | 1100ms, delay 0, infinite | steps(1) | CSS |
| 13 | Sound bars, toggle pressed | scaleY 0.2 to 1 per bar | 900ms, delay 0, infinite alternate, staggered bars | ease-in-out | CSS |
| 14 | Sound bars rest state, toggle off | transform settle | 400ms, delay 0 | ease-out | CSS |
| 15 | Brand glitch, hover | translateX and skewX jitter | 450ms, delay 0, one iteration | steps(1) | CSS |
| 16 | Journey indicator, journey start and end | opacity and visibility | 500ms, visibility delay 500ms on hide | default ease | CSS |
| 17 | Journey step dots, progress change | size, opacity and glow | 500ms, delay 0 | cubic-bezier(0.3, 0.7, 0.3, 1) | CSS |
| 18 | Scroll cue and chevrons, state change | opacity | 350ms, delay 0 | default ease | CSS |
| 19 | Cursor core, interactive hover | opacity and scale 0.4 to full | 400ms, delay 0 | default ease | CSS |
| 20 | Contact button corners, hover | bracket width and height grow | 300ms, delay 0 | cubic-bezier(0.2, 0.7, 0.3, 1) | CSS |
| 21 | Scene snap overlay, direct jump | opacity blink with visibility | 350ms, visibility delay 350ms | ease-in-out | CSS |
| 22 | Rotate note icon, portrait phone | rotate minus 90 degrees to 0 | 2400ms, delay 0, infinite | ease-in-out | CSS |
| 23 | Header and footer links, hover | opacity and underline colour | 200ms, delay 0; switch colour 500ms | default ease | CSS |
| 24 | Scene progress, wheel, touch, keys | lerped journey value, panel tilt and parallax | frame-driven; one script duration literal of 350ms for snap timing | damping by interpolation, no easing curve | JS |

Filled count: 24 of 24 rows carry a measured duration or measured frame-driven behaviour; rows 1 to 8 were observed rendered, including the easing discrepancy in row 1 where the browser reports linear for a declared cubic-bezier trace, which you should implement as declared.

## Responsive

Measured breakpoints: 900px and below for scene adjustments; 768px and below as the main mobile regime with nineteen media blocks; 700px and below for tighter panels; 599px and below for the smallest phones; a portrait band from 600px to 1100px; landscape phones at most 500px tall with coarse pointers; forced-colours and scripting-none fallbacks; and a dark colour-scheme block. In the mobile regime, left, desert and room logs become full width, 100vw minus 32px, left 16px, vertically centred; the end log centres at left fifty percent, top seventy-four percent, and in the smallest regime sits above the bottom edge translated up by its full height. The opening header moves to bottom calc(100lvh minus 76svh) with 16px side padding. The journey indicator drops to top 104px. The striped rail becomes horizontal above the content. Rendered capture at 390 by 844 showed the headline at 32px, no horizontal overflow, and a body height of 3503px, reflecting the scroll-driven journey length; reproduce the journey with a tall scroll track or virtual progress, but keep panels fixed and centred as specified. Touch swipe and arrow keys must work alongside wheel input, and the scroll cue remains the explicit advance control.

## What does not exist

- No video, film clip or photographic background anywhere.
- No project gallery, case studies, screenshots or portfolio grid.
- No pricing, services table, testimonial carousel or blog.
- No contact form; contact is email and network links only.
- No cookie banner in the measured markup and no chat widget.
- No light theme; the page is dark by design, with bright scenes handled by blending.
- No real person, city, university, client name, registration number or profile link.

## Build

Build one page: a viewport container holding the opening layer, the story main element with six log sections, the orb, the static layer, header, footer, journey indicator, scroll cue and cursor. Keep all log text in the document from the start for accessibility and no-script reading, with visually hidden headings where the design hides them, and a scripting-none fallback that stacks the logs readably. Drive the journey from one progress value with damped interpolation in a single animation frame loop; map progress ranges to scenes, panel opacity, tilt and orb position through CSS custom properties so the stylesheet owns the look. Canvas scenes should be procedural: starfield, horizon glow, desert brightness, room geometry suggestion, finale dawn, each a few hundred lines at most, with a static gradient fallback if canvas fails. The brand mark is inline SVG with path length normalised to 1 for the trace. Sound, if implemented, is generated locally and toggled, never autoplaying. All fictional details stay on the example domain. Free alternative for any library: plain canvas and CSS, which is the intended implementation.

## Verify

Check the opening at 1920 by 1000: headline 48px, letterspacing even, start button and language pair present, status line hidden until waiting. Start the journey and confirm the button and links dismiss with the 400ms visibility delay, the journey indicator fades in over 500ms, and logs activate with the 1500ms glow transition. Scroll, swipe and use arrow keys through all six logs; jump via journey steps and confirm the 350ms snap blink. Hover the brand and confirm the 450ms glitch; reload and confirm the 1400ms trace, 700ms face switch-on at 1600ms delay, and the idle flicker. Toggle sound and confirm bars animate only when pressed. Check at 390 by 844: headline near 32px, no horizontal overflow, panels full width, journey at top 104px. Enable reduced motion and confirm scene changes become 350ms fades with no tilt or flicker. Test with scripting disabled and confirm the logs read in order. Finally search the build for any real name, city, client, currency symbol or non-example address and confirm zero matches.
