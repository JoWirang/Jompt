---
title: Candy Heap — Throw, Pile and Frame the Sweets
sourceUrl: https://allsorts.andrew.rip
siteType: Games & Sports
author: agot
tags: canvas-physics, candy-toy, wallpaper-maker, glass-dock, drag-and-throw
---

# Candy Heap — Throw, Pile and Frame the Sweets

## Role

You are a senior creative developer building a single-screen interactive toy: a full-viewport canvas where layered liquorice-style sweets can be thrown, piled, framed, and saved as a wallpaper. There is no scrolling page, no article, and no marketing copy. The entire experience is a stage, a small header credit, and a glass dock of controls floating at the bottom. Everything else — drawing with sweets, spelling a word in sweets, framing a composition, choosing inks, exporting a print — happens inside panels that rise from that dock. Restraint in the interface is what makes the play feel generous: near-black or warm-paper stage, white or black ink, one small type size, pill buttons, and physics that does the showing off.

## Goal

Build one self-contained full-viewport application. On load, sweets drop and settle into a pile on the stage. The visitor can drag and throw individual sweets, tap a sweet to focus it, open the Sweets panel to choose which sweets are in the bag, open the Look panel to change framing, background, and ink, switch to drawing tools that lay sweets along a path, spell a word, place a person silhouette, stamp symbols, erase, undo, and clear. Play actions — meteor, spread, burst, gather, drop, magnet, gravity, shake — disturb the pile in distinct ways. A Make flow frames the composition and offers share, print, and wallpaper export at chosen sizes. A guide overlay explains the tools in tabbed pages. Keyboard shortcuts exist and are listed in a keys panel. The stage works at desktop and mobile sizes with touch, and nothing scrolls.

## Rules

- Use only fictional names for the toy, its maker, and any credit line. Never use a real person's name, a real handle, a real domain, or an award name anywhere.
- Sweets are drawn shapes, not photographs: layered discs, squares, and sandwiches in liquorice black, white, and pastel layers, rendered on canvas or as labelled placeholder discs in panels. The page must look complete with no external assets.
- Do not add a cookie banner, newsletter form, shop checkout, account system, or social feed. Export is a local download of the canvas image; sharing uses the device share sheet where available and otherwise copies a fictional placeholder link such as https://candyheap.example/share for the visitor to paste.
- Do not add currency symbols or prices. If a print option ever needs a cost, write the amount in words; the reference flow needs none.
- Motion values in section 8A are measured values. Implement durations, delays, and easings exactly. Rows labelled CSS-measured or JS-measured and untriggered must be implemented as declared but never described as seen running. Canvas physics is continuous simulation, not a timed animation; never invent a duration for a falling sweet.
- Honour `prefers-reduced-motion: reduce`: the reference slows its spinner and removes menu and flood animations; you must additionally calm the physics — sweets settle without bouncing theatrics, play actions become gentle rearrangements, and no element pulses or blinks.
- The interface must remain usable if canvas physics fails: show a fallback panel with a labelled placeholder image area, a short explanation, and a reload button. Never leave a blank stage with no words.
- Text is interface text only. Do not invent marketing paragraphs, testimonials, or feature lists; the guide overlay is the only place sentences live.

# Replica Specification

## §1 Palette and type

### Palette

Measured interface colours from the stylesheet. The stage has two themes: a dark theme on pure black and a light theme on warm paper, and the interface inverts with it.

- Stage black `#000000` — dark-theme stage background and light-theme ink. Rendered capture computed the body background to black.
- Warm paper `#f7f2e8` — light-theme stage background. Capture found the stage in its light state with black header text, so both themes are first-class; neither is a mere inversion afterthought.
- Interface white `#ffffff` — dark-theme ink, solid buttons, selected states.
- Glass panel `#161616d9` — translucent near-black fill for the dock panel, bin, and guide, with a hairline border of white at eight percent, `#ffffff14`, and an 18px corner radius.
- Guide glass `#161616e0` — a slightly more opaque variant for the guide overlay so its text stays readable over a busy pile.
- Typed-word pill `#141414b8` and keys panel `#141414d9` — translucent dark fills for centred overlays.
- Muted interface grey `#dddddd` for panel text on dark, `#888888` and `#777777` for dim labels and values in utility panels.
- Lens black `#111111` — the zoom lens disc fill, ringed with white at fifty percent, `#ffffff80`, and a deep soft shadow.
- Scrim black at forty percent, `#00000066` in effect, behind the guide; frame dimming uses black at fifty-five percent outside the frame rectangle.

Sweet colours are drawn, not measured from a palette file, so treat the following as an illustrative liquorice assortment and keep it consistent everywhere: liquorice black `#1a1512`, coconut white `#ffffff`, pastel pink `#f2a7bb`, pastel yellow `#f6d67c`, pastel blue `#9fc6e8`, pastel orange `#f2a65a`, and chocolate brown `#6b4632`. Layered sweets alternate dark and pastel bands; sandwich sweets stack pastel, white, pastel; coconut rolls are white discs with a dark centre. Never use a real brand's exact assortment artwork; these are generic layered candies.

### Type

One grotesque family carries the whole interface, light weight for labels and semibold for controls, with a serif italic reserved for occasional display words inside the artwork itself. In your build use free equivalents — for example "Inter" or "Helvetica Neue" for the grotesque role and "Cormorant Garamond" italic for the display role — with stacks `"Grotesque", ui-sans-serif, system-ui, sans-serif` and `"Display Serif", Georgia, serif`. Load with `font-display: swap`.

Measured sizes:

- Interface base: 15px, weight 300, line-height 1.35, letter-spacing -0.2px. Capture computed the headline at exactly 15px with 20.25px line-height and -0.2px letter-spacing, on both desktop and mobile.
- Header title and credit: 15px, title weight 600, credit at sixty percent opacity rising to full on hover.
- Dock and panel buttons: 14px, weight 600, pill shaped.
- Small labels, hints, and readouts: 12px to 13px, weight 300 to 600 depending on role, tabular numerals wherever numbers change.
- Utility and debug panels, if you include them: 11px monospace, line-height 1.5, on translucent black.
- Typed-word overlay: 28px, weight 600, centred in its pill, with a blinking caret.
- Guide headings and body: 14px, headings weight 600, body at seventy percent opacity, line-height 1.35.

Spacing is tight and even: 4px inside pill bars, 8px to 10px gaps in panels, 12px to 16px safe-area padding around the stage edges, respecting device safe-area insets on every side. Corner radii: 999px for pills, 18px for glass panels, 12px for menus, 50 percent for discs and round tools.

## §2 Stage, header, and credit

The stage is fixed to the viewport, inset zero, background black in the dark theme and warm paper `#f7f2e8` in the light theme, with a full-size canvas whose touch action is disabled so dragging sweets never scrolls the page. Overscroll is disabled on the document. There is no scrollbar at any size; capture at 390px by 844px recorded no horizontal overflow and the same 15px headline as desktop.

Top left, the header: the fictional title, for example "Candy Heap", as a button that opens a small projects menu, and beneath it a credit line with a fictional maker name, for example "by Robin Vale", plus a small glyph link. The credit sits at sixty percent opacity and transitions to full opacity over 200ms ease on hover; capture recorded exactly this transition on the credit, its glyph, and the title button, twice each, during hovering (8A row 1). The header as a whole fades over 600ms when it quiets, hides, or hints: in the quiet state the credit drops to fifty percent, in the hinting state the credit fades out and a one-line hint fades in at sixty percent, and in the hidden state the whole header is transparent and inert (8A row 2). Hint text is short and imperative, for example "Tap the sweets to focus." — that sentence is interface copy, keep it or write an equivalent.

The projects menu drops from the title: a 330px panel, at most the viewport width minus 16px, radius 12px, six pixels of padding, listing fictional sibling projects with 30px by 40px thumbnail placeholders, a name, a one-line description at sixty percent opacity, and a dot marking the current project. It animates in over 160ms from opacity 0 and a 4px upward offset (8A row 3). Hovering a project can flood the stage with its colour: a full-screen layer whose clip path grows as a circle from the pointer position to 150vmax over 380ms on cubic-bezier(0.3, 0, 0.2, 1) (8A row 4), and a centred peek preview, aspect ratio nine to sixteen, at most 72vh tall, fades in over 250ms (8A row 5). Both are declared in the stylesheet and were not recorded running; label them untriggered. Under reduced motion the menu and flood animations are removed entirely, which the reference itself declares.

Top right, round utility buttons of 40px: an "again" button that reshuffles the pile, at fifty-five percent opacity rising to full on hover or when pressed, with a small dot indicator when a reshuffle is wanted. Keep at most two such buttons; the stage must stay empty enough to play on.

## §3 The dock: Sweets, Look, and Make

Bottom centre floats the dock: at most 440px wide, full width on narrow screens, a glass bar with 999px radius and 4px padding containing an icon button labelled "Start" for accessibility, a "Sweets" button, a "Look" button, and a solid white "Make" button. Bar buttons are 14px weight 600 at seventy percent opacity, padding 8px by 14px, transitioning opacity and background over 200ms; the pressed button takes a white-at-fourteen-percent fill, `#ffffff24`, at full opacity, and the Make button is black text on white, lightening to white at eighty-eight percent on hover (8A row 6). An invite pill can appear above the dock, black text on white, padding 10px by 20px, fading over 600ms, inviting the visitor to make their own pile (8A row 2). The dock itself fades over 600ms when waiting or away, with the away state shortening the fade to 200ms.

Opening Sweets or Look raises a glass panel above the bar, radius 18px, padding 10px by 12px, animating in with a 220ms ease-out rise from opacity 0 and translateY(6px) (8A row 7). A steady variant of the panel is 176px tall with centred content so switching tabs never makes the dock jump. On wide or short screens the dock can move to a side rail: fixed to the right safe-area edge, full height, panel anchored to the bottom of the rail with its own scrolling. Implement the side rail when the viewport is landscape and short, or wider than it is tall by a wide margin; the exact trigger is yours, the geometry above is measured.

A bin disc appears at the bottom centre while dragging a sweet: 56px circle, glass fill, starting transparent, shifted down 8px and scaled to 0.9, rising to full opacity at scale 1 over 200ms for opacity and transform and 150ms for background and colour; when the dragged sweet hovers over it, the bin inverts to black on white and scales to 1.2 (8A row 8). Dropping a sweet on the bin removes it with no further ceremony.

## §4 Sweets panel: the bag, the word, and the tools

The Sweets panel contains a horizontally scrolling row of sweet discs, each 48px, scroll-snapping, masked at both edges with a fade, cursor grab on fine pointers and grabbing while sweeping. Each disc shows one sweet type as a drawn placeholder; pressing scales it to 0.92 over 150ms, excluded sweets sit at twenty-eight percent opacity, and the selected sweet carries a 4px white dot beneath it (8A row 9). Below the row, a word field: a pill input, 16px weight 600, uppercase, letter-spacing 0.04em, placeholder "Type a word", with a clear button inside its right edge; typing spells the word in sweets on the stage and shows the typed overlay pill from section 6. A symbols toggle, 40px circle, opens a scrolling row of 42px symbol discs that scale to 0.88 when pressed. Pill toggles beneath offer "All" and "Random" assortment modes and a person toggle; pressed pills invert to black on white over 200ms.

Drawing tools live in the same panel family: a grid of round tools, 48px discs with 12px labels — Pile, Word, Person, Symbol, Erase, Undo, Clear, Done. Tool discs transition background, colour, and transform over 150ms; the active or pressed disc inverts to black on white and scales to 0.94. One tool is a hold-to-confirm: pressing and holding fills a ring around its disc, stroke-dashoffset animating over 1500ms linear, and releasing early cancels (8A row 10). Use the hold pattern for destructive actions such as Clear. Disabled tools sit at thirty percent opacity. Every tool has a text label; icons alone are never the only name.

## §5 Look panel, play actions, and framing

The Look panel groups appearance controls. A tools row of 40px round buttons at forty-five percent opacity, rising to ninety percent on hover and inverting when pressed, separated by a 1px divider at twenty percent opacity, 22px tall. Ink choices are 26px discs split diagonally between a dark and a pale tone, ringed with an outline that transitions colour over 200ms; the checked ink shows a white outline, focus shows white at sixty percent (8A row 11). Frame controls offer aspect choices as pill segments; choosing a frame dims everything outside the frame rectangle with a fifty-five-percent black shadow spread, outlines the frame with white at forty percent, and can show rule-of-thirds lines that fade in over 400ms, or 150ms when turning on (8A row 12). A frame hint pill sits at the bottom of the frame, and a 36px recentre button at its top right. A clock readout can sit inside the frame at seven percent from the top, semibold, with a small label above the time, for wallpaper compositions that include the time.

Play actions disturb the pile, each as a labelled button with a small icon: Meteor drops a heavy sweet from above, Spread pushes sweets outward, Burst throws them from a centre point, Gather pulls them together, Drop lets the whole pile fall again, Magnet attracts sweets toward the pointer while held, Gravity toggles or reverses the pull, and Shake rattles the stage. These are physics impulses inside the simulation, not timed animations; implement them as forces applied over a few simulation steps and never as CSS transitions. A "New bag" action replaces the assortment, and "Random" reshuffles which sweets are included. The pile must always settle: cap velocities, sleep resting sweets, and keep every sweet inside the stage or the frame.

Framing for export offers shape and size choices as segmented pills with a readout line beneath, a preview strip 72px tall, and a solid action button at least 44px tall. A progress line, 3px tall with a white fill transitioning width over 300ms, shows rendering progress (8A row 13). The Make flow ends with Share, Print, and Wallpaper actions; wallpaper sizes include phone and desktop aspect ratios, print includes a poster ratio, and each export renders the canvas at the chosen size without the interface. A busy state shows a 13px spinner, border-based, rotating over 800ms linear infinite, slowing to 2400ms under reduced motion exactly as the reference declares (8A row 14). No export leaves the device except through the visitor's own share action.

## §6 Overlays: guide, lens, keys, typed word, focus

The guide is a modal over a forty-percent scrim: a glass panel at most 420px wide and 640px tall, radius 18px, with a tab row of pill buttons — 14px weight 600, sixty percent opacity, pressed tab filled white at fourteen percent, transitions over 200ms — and horizontally snapping pages, each page a list of rows with a 40px disc icon, a bold 14px title, and a 13px explanation at seventy percent opacity. A credit line closes the panel. The guide explains throwing, piling, framing, tools, and export in that order; write the explanations yourself in short sentences. Focus is trapped, Escape closes, and the close button is a 36px circle at eighty percent opacity.

The lens is a zoom overlay: opening it fades in over 200ms ease-out, a circular lens disc with a 1px white-at-fifty-percent ring and deep shadow follows the pointer, its left and top transitioning over 250ms so it glides rather than jumps, with a 32px white close disc travelling with it on the same timing (8A row 15). Inside the lens the canvas is shown magnified; a waiting state centres a 13px label at seventy percent opacity. Cursor is zoom-in over the stage in lens mode and zoom-out over the lens itself.

Centred overlays: the typed-word pill from section 4, 28px weight 600 on translucent black, radius 999px, padding 10px by 20px, with a 2px caret blinking over 1000ms step-end infinite (8A row 16); the keys panel, radius 18px, padding 18px by 22px, listing keyboard shortcuts in a two-column definition list with right-aligned keys; a focus ring, 56px circle with a 1.5px white border, that appears where a sweet is tapped to focus, animating over 700ms ease-out forwards from scale 1.4 and opacity 0, through opacity 1 at scale 1 near thirty percent, to opacity 0 at scale 0.9 (8A row 17); and a fulfilling notice at the top centre while an export renders. A loading indicator — an eight-frame sprite of sweets stepping across a strip, 1200ms steps(8, end) infinite, translating to -100 percent — appears while assets prepare, fading in over 400ms ease-out (8A row 18). Capture recorded both the sprite and its fade; they are loader artefacts, excluded from the genuine motion count, and you should show them only while genuinely loading, never as decoration.

## §7 Fallback and utility states

If canvas or physics cannot start, a fallback fills the stage: a placeholder image area at seventy-five percent opacity, a gradient from transparent to black at eighty-five percent over its lower third, a name line, two short paragraphs explaining that the toy needs a modern browser with canvas, and a white pill reload button. A simpler notice state centres a message and a solid button of at least 44px height. Utility panels — a renderer statistics readout and a tuning panel with sliders, checkboxes, and segmented choices, all 11px monospace on translucent black with 6px radius — exist in the reference bundle for development; include them only behind a keyboard shortcut or query flag, never visible by default, and never let them cover the dock. Their controls transition opacity and background over 200ms like the rest of the interface.

## §8A Motion Table

Trust order: CDP-rendered values first, then CSS-measured declarations, then JS behaviour. Rows marked untriggered were declared in code but not recorded running; implement them as declared and never describe them as seen. Interface motion is plain CSS; the free alternative to every CSS row is the same CSS. Canvas physics runs on requestAnimationFrame with a custom simulation in the reference; the free alternative is a small 2D physics library such as Matter.js, or your own integrator with sleeping bodies. Every row honours reduced motion as described in the Rules, with row-specific fallbacks below.

| Row | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Hover | Header title, credit, and credit glyph: opacity | Sixty or forty percent to full opacity | 200ms, delay 0 | ease | None, page never scrolls | CSS transition | Instant opacity change | CDP-rendered, six transitions recorded in the interact run |
| 2 | Idle, hint, and invite states | Header, credit, hint line, dock, invite pill: opacity | Visible to quiet, hidden, hinting, waiting, or shown states | 600ms, delay 0; dock away state 200ms | Not stated, browser default ease | None | CSS transition | Instant state change | CSS-measured, untriggered |
| 3 | Menu open | Projects menu panel: opacity and transform | Opacity 0 and translateY(-4px) to resting | 160ms, delay 0 | Not stated, browser default ease | None | CSS keyframe animation | No animation, as the reference itself declares | CSS-measured, untriggered |
| 4 | Project hover | Colour flood layer: clip path circle | Circle radius 0 at pointer to 150vmax | 380ms, delay 0 | cubic-bezier(0.3, 0, 0.2, 1), both fill | None | CSS keyframe animation | No animation, as the reference itself declares | CSS-measured, untriggered |
| 5 | Project hover | Peek preview and its video layer: opacity | 0 to 1 | Preview 250ms, video layer 200ms, delay 0 | Not stated, browser default ease | None | CSS transition | No transition, as the reference itself declares | CSS-measured, untriggered |
| 6 | Hover and press | Dock bar buttons, segmented choices, guide tabs, pills: opacity and background | Seventy or sixty percent to full, transparent to white-at-fourteen-percent fill | 200ms, delay 0 | Not stated, browser default ease | None | CSS transition | Instant | CSS-measured, untriggered |
| 7 | Panel open | Dock panel: opacity and transform | Opacity 0 and translateY(6px) to resting | 220ms, delay 0 | ease-out | None | CSS keyframe animation | Panel appears instantly | CSS-measured, untriggered; panel content did not open during capture |
| 8 | Drag start, drag over bin | Bin disc: opacity, transform, background, colour | Hidden, translateY(8px) scale(0.9) to shown scale(1), then inverted scale(1.2) over bin | Opacity and transform 200ms, background and colour 150ms, delay 0 | Not stated, browser default ease | None | CSS transition | Bin appears instantly, no scale | CSS-measured, untriggered |
| 9 | Press and selection | Sweet discs, tool discs, symbol discs: transform, opacity, background, colour | Resting to scale(0.92) sweets, scale(0.94) tools, scale(0.88) symbols; excluded sweets at twenty-eight percent opacity | 150ms, delay 0 | Not stated, browser default ease | None | CSS transition | Colour and opacity change only, no scale | CSS-measured, untriggered |
| 10 | Press and hold | Hold-to-confirm ring: stroke-dashoffset | Full offset to zero around the disc | 1500ms, delay 0 | linear | None | CSS transition on SVG circle | Hold still required, ring fills without motion sickness concerns; keep timing | CSS-measured, untriggered |
| 11 | Selection and focus | Ink discs: outline colour | Transparent to white when checked, white at sixty percent on focus | 200ms, delay 0 | Not stated, browser default ease | None | CSS transition | Instant | CSS-measured, untriggered |
| 12 | Frame toggle | Rule-of-thirds overlay: opacity | 0 to 1 when on, 1 to 0 when off | On 150ms, off 400ms, delay 0 | Not stated, browser default ease | None | CSS transition with duration override in the on state | Instant | CSS-measured, untriggered |
| 13 | Export rendering | Progress line fill: width | Zero to full width | 300ms per update, delay 0 | Not stated, browser default ease | None | CSS transition | Width jumps without transition | CSS-measured, untriggered |
| 14 | Busy state | Spinner: rotation | 0 to 360 degrees, infinite | 800ms per turn, delay 0 | linear | None | CSS keyframe animation | 2400ms per turn, exactly as the reference declares | CSS-measured, untriggered |
| 15 | Lens open and move | Lens overlay opacity; lens and close disc left and top | Overlay opacity 0 to 1; lens glides to pointer | Open 200ms ease-out; glide 250ms, delay 0 | ease-out for open, default ease for glide | None | CSS animation and transition | Lens follows pointer without glide | CSS-measured, untriggered |
| 16 | Typing a word | Caret in typed-word pill: opacity | Visible to hidden at fifty percent, infinite | 1000ms, delay 0 | step-end | None | CSS keyframe animation | Caret steady, no blink | CSS-measured, untriggered |
| 17 | Tap a sweet | Focus ring: opacity and transform | Scale 1.4 opacity 0, to scale 1 opacity 1 at thirty percent, to scale 0.9 opacity 0, forwards | 700ms, delay 0 | ease-out | None | CSS keyframe animation | Ring shown briefly at scale 1, then removed | CSS-measured, untriggered |
| 18 | Loading only | Sweets sprite strip: transform; loading wrapper opacity | TranslateX(0) to translateX(-100 percent) across eight frames, infinite; wrapper opacity 0 to 1 | Sprite 1200ms steps(8, end); wrapper 400ms ease-out both, delay 0 | steps and ease-out as stated | None | CSS keyframe animation | Static loading label, no stepping sprite | CDP-rendered but a loader artefact, excluded from the genuine count |
| 19 | Continuous | Sweets on canvas: position, rotation, collision, settling | Thrown, piled, gathered, shaken states under gravity | No fixed duration; simulation steps at display refresh | Not applicable; physics, not easing | None | Custom canvas simulation on requestAnimationFrame; free alternative Matter.js | Gentle settling, capped velocities, no shake | JS-measured behaviour; canvas and simulation present, individual throws not timed |

Notes on honesty: capture recorded eight animation events in the interact run — the six genuine header opacity transitions of row 1, plus the two loader artefacts of row 18. Clicking the dock buttons during capture did not open the Sweets or Look panels, because the stage was still in its waiting state, so panel, tool, lens, guide, and export motion are CSS-measured from the stylesheet and JS-measured from the bundle's labels and structure, all labelled untriggered. No duration or easing literals exist in the script bundle; physics timing is simulation, and row 19 must never be quoted as a measured animation duration. The peek preview in row 5 can contain a video layer in the reference; in your build use a still placeholder there, because the stage itself has no video.

## Responsive

Measured breakpoints: at most 480px the dock goes full width and bar buttons tighten to 8px by 11px padding; at most 640px, or on coarse pointers with height at most 500px, corner badges hide. Safe-area insets pad the interface on every side at every size. Capture at 390px by 844px recorded the 15px headline, no overflow, and the same header and dock as desktop.

- The stage always fills the viewport exactly; the document never scrolls, at any size, in either theme.
- On narrow screens the dock spans the full width minus safe-area padding, panels keep the steady 176px height so the pile stays visible above them, and sweet discs stay 48px so touch targets never shrink.
- In short landscape viewports, move the dock to the side rail described in section 3 and let its panel scroll internally; the header credit may hide, the title and dock may not.
- The guide panel caps at the viewport height minus 32px and its pages scroll internally; tabs scroll horizontally without wrapping.
- Canvas resolution scales with device pixel ratio, capped so large displays stay smooth; physics coordinates are in CSS pixels regardless of backing-store scale.
- Touch dragging, mouse dragging, and keyboard focus all reach the same tools; no action requires hover.

## What does not exist

- No scrolling page, article, marketing sections, testimonials, pricing, or feature list; the stage, header, and dock are the whole interface.
- No video on the stage, no background loop, and no embedded player; the only video-shaped element is a still placeholder inside the projects peek preview.
- No real names, handles, domains, award badges, or project titles; every credit and sibling project is fictional.
- No shop, checkout, account, saved gallery, or server storage; exports download locally and sharing is the visitor's own action.
- No cookie banner, consent wall, newsletter form, or pop-up of any kind; the guide and keys panels open only when asked.
- No currency, prices, or print costs anywhere in the export flow.
- No photographs; sweets, thumbnails, and previews are drawn shapes or labelled placeholders.
- No timed CSS animation for falling sweets; physics is simulation, and any fixed duration quoted for a throw is invented.

## Build

Build a single self-contained page: a fixed stage with one canvas, a header, a dock with its panels, and overlay layers for guide, lens, keys, typed word, focus ring, bin, and notices. Draw sweets as layered vector shapes on canvas — discs, squares, and sandwiches in the section 1 assortment — with simple rigid-body physics: gravity, collision between sweets and stage edges, friction, rotation, sleeping at rest, and pointer dragging with throw velocity. Panels are ordinary DOM above the canvas, glass styled, with real buttons, pressed states, and labels. Theme switching swaps stage and ink colours through CSS custom properties. Export renders the current pile, frame, background, and optional clock to an off-screen canvas at the chosen size and downloads it as an image. Keyboard shortcuts cover tools, play actions, guide, and keys panel, and are listed in that panel. If canvas fails, show the section 7 fallback instead of a blank stage.

## Verify

- Stage fills the viewport with no scroll and no horizontal overflow at desktop size and at 390px by 844px; headline measures 15px in both.
- Sweets drop, pile, drag, throw, and settle; tap-to-focus shows the focus ring; dragging over the bin inverts and scales it; dropping there removes the sweet.
- Header credit transitions opacity over 200ms on hover, matching the CDP-rendered row 1; loader sprite appears only while loading and is never counted as content motion.
- Sweets and Look panels rise over 220ms ease-out, keep the steady panel height, and every tool, pill, ink, and segmented choice shows its pressed state.
- Hold-to-confirm fills its ring over 1500ms linear and cancels on early release; thirds overlay fades on at 150ms and off at 400ms; lens glides at 250ms.
- Guide traps focus, closes on Escape, and its tabs and pages work by keyboard; keys panel lists every shortcut that actually works.
- Export produces a correctly sized image with no interface in it, for wallpaper, print, and share, with progress and busy states shown.
- Reduced-motion mode calms physics, removes menu, flood, and peek animation, slows the spinner to 2400ms, and steadies the caret.
- No real names, handles, domains, badges, prices, currency symbols, photographs, or video anywhere; the share link, if shown, is an example-domain address that never ends a sentence.
