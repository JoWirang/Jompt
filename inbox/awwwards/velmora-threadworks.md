---
title: Velmora Threadworks — One Maker Portfolio
sourceUrl: https://ysuriadesign.co/
siteType: Portfolio
author: tole
tags: portfolio, webgl, scroll-story, dark, motion
---

# Velmora Threadworks — One Maker Portfolio

## Role
You are a senior creative developer building a single-page, scroll-driven portfolio for a fictional one-person design engineer. You own the full experience: a fixed full-viewport WebGL-style canvas scene behind a minimal overlay interface, a gated entry loader, six numbered chapters revealed by scrolling, a chapter rail and index, a work-media modal, and a closing contact footer. Work only from this specification. Every name, person, project, statistic, and line of copy below is fictional and must be used as written or kept equally fictional. Do not add real brands, real people, real client names, or external media.

## Goal
Recreate the feeling of travelling along one continuous thread through a dark, cinematic 3D world while a calm editorial interface tells a six-chapter story. The visitor should understand within seconds that one maker — Mara Velmora, a fictional design engineer and motion designer — designs, animates, and builds everything herself. Scrolling is the primary navigation: the camera moves, chapter titles assemble character by character, statistics fade in, and the journey ends with a finale statement and a contact footer. A small pill shortcut to a simple card portfolio and a booking pill remain reachable throughout, so the spectacle never blocks conversion.

## Rules
- One page only. No routing, no extra pages, no blog, no shop, no forms beyond mail and booking links.
- The canvas scene is fixed behind everything; the page scrolls over a tall invisible spacer that drives camera progress. Never let overlay panels create their own scrollbars except inside the work modal.
- All copy is fictional. Contact links use a .example address and .example destinations only.
- Media are labelled placeholder boxes with descriptive labels such as [Placeholder: portrait of the maker], [Placeholder: launch film still], [Placeholder: product interface]. Never hotlink stock imagery.
- No cookie banner, no consent banner, no newsletter popup, no chat widget, no award badge, and no social-proof logos strip.
- Sound is opt-in only, chosen at the entry gate, and can be toggled off at any time. Nothing autoplays audio before that choice.
- Respect reduced-motion preferences: chapter character and line transitions are removed, and the scene must remain legible as a sequence of still states.
- Keep the interface quiet: hairlines, small uppercase mono-style labels, generous black space, one vermilion accent. No cards with heavy shadows, no gradients except the footer fade and the thin accent rule, no rounded marketing panels.
- Every interactive element needs a visible focus state and an accessible label; the chapter region announces changes politely.

# Replica Specification

## §1 Palette and type
Measured palette, seven values maximum, used exactly as the design tokens:
- Near-black background: #000000 — the page, loader, and canvas void.
- Warm off-white ink: #f2eee7 — primary text on dark; secondary and tertiary ink are the same hue at reduced opacity, and hairlines are the same hue at very low opacity.
- Vermilion accent: #ff3a26 — scroll cue filament, rail fill and active tick, finale kicker, footer rule, loader bar, availability dot glow.
- Soft black ink for light scenes: #141312 — text flips to this when a chapter scene turns light; its secondary steps are opacity variants.
- Signal green: #3ddc84 — only the small "available now" dot in the intro.
- Violet: #b35cff — only an internal accent variable inside the work modal; keep it barely visible, for example a faint modal edge tint.
- Ink-black button text: #0b0b0d — text on the solid off-white booking button in the footer.

Colour behaviour: the body text colour cross-fades when scenes alternate between dark and light chapters. Text over the canvas carries a soft dark halo shadow on dark scenes and a soft light halo on light scenes so headlines stay readable over moving geometry. Glass pills use the ink colour mixed at roughly six percent over transparency with a fourteen-pixel backdrop blur and an inset hairline ring.

Type character: one clean geometric-humanist sans family does everything — display, body, and the small labels that are styled to feel mono through uppercase, letterspacing, and tabular numerals rather than a true monospace face. Headlines are light weight (around 300) with tight negative tracking, roughly minus three percent on the intro title and minus one percent on the finale. The intro title is fluid, roughly 26 to 52 pixels, line-height about 1.08, capped near nineteen characters per line. Chapter titles are large light display type; chapter lines are 18 to 23 pixels at line-height 1.3, capped near thirty-four characters. The finale title is the largest type on the page, fluid from about 38 to 96 pixels at line-height 1. Small labels are 9.5 to 13 pixels, uppercase, letterspaced. Gutter is fluid, clamped between 16 and 48 pixels at about 3.2 percent of viewport width, and nearly all overlay positioning derives from that gutter.

## Entry loader gate
The experience opens behind a full-screen black loader. Centred in a narrow column: a small uppercase label reading "Threading the needle" in muted ink, a 180-pixel hairline progress track with a vermilion fill that scales from the left with a soft glow, and a three-digit percentage readout in tabular numerals, for example 000 rising to 100. When loading completes, the bar and percentage fade away and two pill buttons rise in: "Enter with sound" (visually selected by default) and "Enter muted". Both are transparent pills with a hairline border that brightens on hover. Choosing either fades the whole loader out over about a second and reveals the intro; choosing sound additionally enables subtle interface sound effects, choosing muted keeps everything silent. The loader must never trap the visitor: if assets stall, the enter buttons still appear. Do not replicate any consent or cookie UI here — this gate is purely a sound choice.

## Fixed canvas scene
Behind the interface sits a fixed full-viewport canvas rendering a dark 3D world: a continuous glowing thread or filament path winding through abstract architecture, dust particles, debris, grass-like ground cover, and framed portals for each chapter. The camera travels along the path as the visitor scrolls the tall spacer; chapter zones have their own lighting, some dark and some light, and the final zone glows vermilion. Work pieces appear as framed planes or portals inside the world that can be opened. Implement this with a real WebGL scene if possible; a carefully layered 2.5D canvas with parallax, particles, and a drawn filament is an acceptable fallback, provided scroll progress visibly moves the viewpoint through six distinct zones and the finale. Placeholder geometry is fine — labelled placeholder boxes may stand in for 3D models — but the sense of depth, dust, and forward travel is not optional. Quality scales down on coarse pointers and small screens: fewer particles, lower pixel ratio, softer shadows.

## Top bar
A fixed header row spans the top inside the gutter, three columns: identity left, chapter counter centre, controls right. Left: a circular portrait placeholder with initials "MV" behind it, beside the wordmark "Mara Velmora"; clicking returns to the start. Centre: a tabular counter in the form 00 / 06 that updates to the current chapter as scrolling progresses, with the current number padded to two digits. Right: a "Sound off / Sound on" toggle in small uppercase type — when on, a tiny animated equaliser of four bars plays beside it — and an "Index" button preceded by a short hairline that lengthens on hover. On narrow screens the counter column drops away and the header becomes two columns. The header never gains a background bar; it floats over the scene.

## Intro
The first viewport is mostly scene. Bottom-left, above the gutter, sits the intro block: a small availability line with the green pulsing dot and text such as "Available for spring projects — see the simple portfolio", followed by the headline "Mara Velmora — design, motion and code, by one person." in light display type. As the visitor begins scrolling, the whole intro fades and blurs out in proportion to progress. Bottom-centre, a scroll cue: the word "Scroll" in small uppercase above a 38-pixel vertical hairline track, inside which a 14-pixel vermilion filament repeatedly travels downward. The cue fades out once scrolling is underway and is hidden entirely on small screens.

## Chapters one to six
Six chapters structure the scroll. Each chapter, when the camera settles into its zone, shows a block anchored bottom-left: a meta row with the two-digit chapter number, a short hairline rule, and the word "Chapter" in small uppercase; then the chapter title assembling character by character, each character rising, unblurring, and fading in with a small stagger; then a one-line supporting sentence fading and unblurring upward; then, for later chapters, a row of statistics, each a large value over a small uppercase caption, staggered in. When the camera is between zones, the chapter block clears so the scene breathes. Fictional chapter content:
1. "One maker" — "Design engineer and motion designer. Brand, product, motion and code — I do all of it."
2. "The old playbook is finished" — intentionally no supporting line; the title stands alone.
3. "A new frame of mind" — "Every discipline, one frame."
4. "The work" — "Payments, climate tools, music platforms, maps. Four fictional product worlds, one pair of hands." Framed work portals in the scene carry small floating labels naming each fictional project, for example [Placeholder: Aurora Pay launch film], [Placeholder: Fernbank dashboard], [Placeholder: Loopwave identity], [Placeholder: Northgrid atlas].
5. "Shipped" — "Products, campaigns and launch films that grew the numbers. And sites like this one." Statistics: "4.2M → 7.8M" captioned "monthly users at a fictional fintech while I ran brand and product", and "18 → 31" captioned "markets launched across".
6. "What comes next" — "Bring the idea. I will take it all the way to launch." Statistics: "90+" captioned "fictional clients designed for" and "25+" captioned "product launches shipped".
Chapter titles must wrap by whole words while characters animate inside each word, so lines never break mid-word during the reveal.

## Chapter rail and index
On the right edge, vertically centred, a slim rail about 46 percent of viewport height tall: a vertical hairline track, a vermilion fill that scales from the top with overall scroll progress and glows softly, and six tick marks, one per chapter, positioned along the track. The active tick lengthens and turns vermilion; hovering or activating a tick reveals its label — number plus chapter title — sliding in from the right. Clicking a tick smooth-scrolls to that chapter. An index overlay, toggled from the header, lists the six chapters right-aligned in light 22-pixel type with small vermilion numbers; inactive entries sit at reduced opacity, the current and hovered entries at full opacity. Selecting an entry jumps to that chapter and closes the index. On small screens rail labels are hidden, the rail shortens, and index type shrinks. In the final footer state the rail, index affordances, and chapter block fade out and stop accepting pointer events.

## Shortcut pills
A fixed cluster of three glass pills floats above the bottom edge: a circular pill with a generic social glyph, a "Book a call" pill, and a wider pill reading "Visit simple portfolio" with a diagonal arrow. They use the blurred glass treatment, brighten on hover, and compress slightly when pressed. All destinations are fictional .example links. The cluster fades out when the footer arrives so it never competes with the contact block, and on small screens it sits above the chapter text without covering it.

## Work modal
Clicking a framed work portal or its label opens a modal dialog over a dimmed, blurred backdrop. The panel is dark glass with hairline borders and generous padding: a header with the project title, a one-line description, and a pill close button with a cross glyph; a large stage area showing the selected media as a labelled placeholder box, for example [Placeholder: launch film, 16:9]; and a footer with a row of 92-pixel thumbnails at sixteen-by-ten ratio, the active one fully opaque with a brighter border, plus previous and next pill buttons. Switching media animates the stage in from a slight scale with blur. The modal closes via the close button, the backdrop, or the Escape key, returns focus to the opener, and traps focus while open. On small screens padding respects device safe areas.

## Finale
After the sixth chapter the camera arrives at a glowing threshold and the finale block fades in bottom-left: a vermilion kicker reading "Design engineer · Motion designer · Marketer" and the largest headline on the page, "One maker. One line through it all." with the second sentence in muted ink. The finale holds while the visitor continues scrolling, then yields to the footer: finale, rail, chapter block, and shortcut pills all fade out together as the footer state engages.

## Contact footer
The page ends with a footer at least forty percent of viewport height, content anchored to the bottom over a gradient that deepens to black. A hairline rule with a vermilion-to-transparent gradient draws itself across the top when the footer engages, glowing softly. Left column: a kicker with a pulsing vermilion dot, "Open for new work · 2027", and the headline "Let us build what is next." with the final words muted. Right column: a large underlined email link, hello@velmora.example, with an arrow; a solid off-white "Book a call" button with ink-black text linking to a .example booking page; and a row of elsewhere links — Portfolio, Social, Network — each with an external arrow, all .example destinations. A base row separated by a hairline carries "© 2027 Mara Velmora" and a "Begin again ↑" button that smooth-scrolls back to the top. Footer columns stack on narrow screens.

## Custom cursor
On fine pointers the native cursor is hidden and replaced by two elements: a small dot that follows the pointer exactly and a larger ring that trails with easing. The ring expands over links, buttons, and thumbnails. The cursor fades out when the pointer leaves the window. On coarse pointers the native cursor returns and the custom elements are removed.

## §8A Motion Table
Evidence priority applied: rendered capture first, then measured stylesheet values, then script literals. Anything not observed or measured is marked not recorded. The shared easing for nearly all interface motion is a custom cubic-bezier curve, fast out with a long settle: cubic-bezier(0.2, 0.7, 0.1, 1).

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Loader overlay, on enter choice | Opacity and visibility fade out | 1200 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Loader progress fill, while loading | ScaleX from left, glow | 400 ms per update | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Loader enter buttons, when ready | Fade in, rise 8 px | 600 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Loader bar and percentage, when ready | Fade out | 400 ms | default | Measured stylesheet |
| Body text colour, dark/light chapter change | Colour cross-fade | 800 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Intro block, scroll away | Opacity and blur tied to scroll progress | not recorded (scroll-linked) | scroll-linked | Script behaviour |
| Chapter title characters, chapter settle | Rise 0.35em, unblur 10 px, fade in, 28 ms stagger per character | 900 ms transform and blur, 700 ms opacity | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Chapter swap delay before new title builds | Pause after previous chapter clears | 380 ms | n/a | Script literal |
| Chapter supporting line | Rise 12 px, unblur 8 px, fade to 92 percent, 250 ms delay | 1000 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Chapter statistics | Fade, unblur, rise, staggered per item | not recorded | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet (partial) |
| Chapter meta row | Fade in | 600 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Finale block, arrival | Fade in | 1200 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Scroll cue filament | 14 px segment travels 38 px track, loops | 1800 ms infinite | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet keyframes |
| Scroll cue container, scroll away | Fade out | 600 ms | default | Measured stylesheet |
| Rail tick, active or hover | Width 7 px to 12 px, colour to vermilion | 400 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Rail label, hover or active | Fade and slide in from 6 px offset | 300 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Index overlay, toggle | Fade and rise 6 px | 400 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Index entries, hover or current | Opacity to full | 300 ms | default | Measured stylesheet |
| Header index hairline, hover | Width 8 px to 12 px | 400 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Sound toggle equaliser, when on | Four bars bounce, loops | 1600 ms infinite | ease-in-out | Measured stylesheet keyframes |
| Availability dot, intro | Pulse opacity, loops | 2400 ms infinite | ease-in-out | Measured stylesheet keyframes |
| Footer availability dot | Pulse opacity, loops | 2600 ms infinite | ease-in-out | Measured stylesheet keyframes |
| Footer top rule, footer engages | ScaleX draw from left with glow | 1400 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Footer columns, footer engages | Fade and rise, 80 ms and 160 ms stagger delays | not recorded | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet (partial) |
| Shortcut pills, hover and press | Background brighten; press scale 0.96 | 250 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Work modal, open and close | Fade with visibility delay on close | 500 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Work modal stage media, switch | Fade, unblur 8 px, scale 1.02 to 1 | 600 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet keyframes |
| Work modal thumbnails, hover or active | Opacity, border, slight transform | 300 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |
| Custom cursor container, pointer leaves | Fade out | 250 ms | default | Measured stylesheet |
| Custom cursor ring trailing | Eased follow of pointer | not recorded (frame-linked) | frame-linked | Script behaviour |
| Camera travel through chapters | Scroll-linked dolly along thread path | not recorded (scroll-linked) | scroll-linked | Script behaviour |
| Work label tags in scene | Fade, unblur, rise with delays | 500–600 ms | cubic-bezier(0.2, 0.7, 0.1, 1) | Measured stylesheet |

## Responsive
Desktop layout is the primary composition: three-column header, right rail with labels, bottom-left chapter block capped near 880 pixels, footer in two columns. At and below roughly 720 pixels wide: the header drops the counter to two columns, the rail moves closer to the edge, shortens, and loses its text labels, the chapter block spans the width minus gutters and a small rail allowance, intro and finale gain bottom padding so the shortcut pills never cover text, the scroll cue disappears, index type shrinks to about 12–13 pixels, and scene quality steps down. The work modal uses safe-area padding on small and short landscape screens. Coarse pointers restore the native cursor and pointer affordances on footer links. Reduced-motion preferences remove chapter character and line transitions. Capture verification for this specification covered the desktop viewport only; the mobile behaviour above is specified from the measured responsive breakpoints, and intermediate widths follow the fluid gutter and type clamps rather than fixed breakpoints beyond those stated.

## What does not exist
No navigation menu beyond the index overlay and rail. No about page, services page, pricing, testimonials, client logos, blog, newsletter form, contact form, map, search, language switcher, theme toggle, cookie or consent banner, award badge, chat widget, or footer sitemap. No autoplay sound and no video with sound before the entry choice. No horizontal scrolling, no pagination, and no content below the contact footer.

## Build
Build a single-page site with a fixed canvas layer, a tall scroll spacer whose height maps to six chapters plus finale and footer, and a fixed overlay interface whose pointer events are disabled except on interactive elements. Drive all state from one scroll-progress value: camera position, intro fade and blur, chapter settle detection, counter, rail fill, finale threshold, and footer engagement. Build chapter titles as word spans containing character spans with per-character delay variables. Keep design tokens for ink, accent, background, gutter, and the shared easing curve. Implement the loader so enter buttons appear on load completion or timeout, whichever first. Implement the work modal as an accessible dialog with focus trap and labelled placeholder media. Use fictional copy and .example links throughout, and labelled placeholder boxes for every image, film, and model.

## Verify
- Loader shows progress, then both enter choices; each choice dismisses it and only the sound choice enables audio.
- Scrolling moves the camera continuously through six zones; the counter, rail fill, and active tick track progress.
- Each chapter title assembles character by character with stagger; lines and statistics follow; chapter two shows no supporting line.
- Light chapters flip interface ink to soft black with a readable halo; dark chapters flip back.
- Rail ticks and index entries jump to chapters; the index opens and closes from the header.
- Work portals open the modal; thumbnails and arrows switch placeholder media; Escape and backdrop close it and focus returns.
- Finale appears before the footer; entering the footer fades rail, pills, and finale, draws the accent rule, and reveals contact actions; "Begin again" returns to the top.
- At mobile width there is no scroll cue, no counter, no rail labels, and no text covered by pills.
- With reduced motion, chapter text appears without character animation and the page remains fully readable.
- No real names, brands, prices, or non-.example contact links appear anywhere.
