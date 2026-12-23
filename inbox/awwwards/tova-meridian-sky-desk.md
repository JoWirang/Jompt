---
title: Tova Meridian Sky Desk
sourceUrl: https://www.dayeon.design/
siteType: Portfolio
author: tole
tags: portfolio, product-design, playful, desktop-metaphor, single-screen
---

# Tova Meridian Sky Desk

## Role

You are a front-end developer building a single-screen personal portfolio homepage for a fictional product designer, Tova Meridian, who lives in the fictional harbour city of Port Serein. Treat this specification as the complete brief: layout, palette, type character, copy, interaction, and motion all come from here. Build one self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the loading speech bubble, the typed introduction, the scattered project files, pointer-tracking eyes, and a cursor dust effect. Do not fetch stock photography, do not hot-link imagery, and do not reproduce any real person, brand, project, place, or marketing line. Every visual that would normally be a photograph or a rendered character becomes a clearly labelled placeholder box with a short caption, so the composition and behaviour can be judged without real assets.

## Goal

Recreate the feeling of a playful desktop floating inside a pale sky. The whole page is one rounded card inset from the window edge, filled with a soft blue sky scene. At its centre sits a large friendly character head placeholder with a speech bubble above it and a short typed introduction below it. Six project files — small square icon placeholders with text labels underneath, like files on a computer desktop — are scattered at hand-placed positions around the head, bursting outward from behind it after a short loading sequence. A white navigation bar floats at the top left, status pills float at the top right, and a quiet footer row sits at the bottom. There is no scrolling story and no grid of cards: the visitor plays with the desk, hovers or selects a file to preview a project, and uses the navigation to leave for other pages. The single conversion action is a dark “Contact Me” pill; everything else is quiet.

## Rules

- Use only the fictional names, copy, projects, and details given in this specification. Do not invent real-sounding companies, real towns, real partner brands, real prices, or real contact details.
- Contact details, if shown, must use a `.example` address only, for example `hello@tova-meridian.example`, and links must point to `#` or to `.example` destinations.
- Media is labelled placeholder boxes only: a flat tinted rectangle, a thin inner border, and a small caption such as “Placeholder — character head”. No external images, no generated imagery, no video files.
- Do not build any cookie, consent, privacy, or tracking banner, dialog, or settings control of any kind.
- Corners are softly rounded throughout: the outer card, bars, pills, file icons, bubble, and preview card all use the radii listed in §1. Nothing is a sharp-cornered rectangle except hairline rules.
- Hex colours are limited to the seven measured values listed in §1. Do not introduce additional hex values anywhere, including shadows and borders; use opacity of those colours where a softer tone is needed.
- Type is described by character only. Use a neutral grotesque sans with tight letter-spacing for everything; do not name or load a proprietary typeface.
- Motion must follow the measured timings in §8A. Where a timing is marked “not recorded”, either omit that motion or keep it so subtle that no specific duration is implied; never invent a millisecond value.
- Honour `prefers-reduced-motion: reduce` by disabling the loading sequence, typing, bobbing, expression loop, cursor dust, and file burst, showing the final state immediately.
- The page must remain fully readable with JavaScript disabled: navigation links reachable, all six projects listed with labels, the introduction visible, and no content hidden behind an animation start state.

# Replica Specification

## §1 Palette and type

Measured palette, seven distinct values, used exactly as written:

- White `#fff` — page background outside the card, navigation bar, pills, speech bubble at rest, text on dark elements.
- Black `#000` — primary text, dark pill hover fill, strongest ink.
- Near-black `#1a1a1a` — dark “Contact Me” pill fill at rest.
- Pale sky blue `#d7e3f5` — the card's sky background fill behind the sky placeholder scene.
- Slate blue `#5d7aa8` — introduction text, footer links, speech bubble fill while loading, quiet labels.
- Selection blue `#0058d0` — selected file label background, with white text.
- Fresh green `#00b664` — the pulsing availability dot.

The overall impression is a bright morning sky with white floating furniture and black ink. Supporting tones — a pale grey chip behind the current navigation item, translucent white glass when the bar turns frosted, soft blue-grey shadows — are opacity variations of the values above, never new hues. There is no bright accent colour besides the small green dot and the selection blue; playfulness comes from motion and the desktop metaphor, not from colour.

Type is a neutral grotesque sans, regular and medium weights, letter-spacing about -0.01em, line-height 1.2 for body text. Base size is 16px. Navigation items, pills, file labels, and footer text are 14px. The speech bubble is 16px on desktop and 15px on small screens; the typed introduction is 16px on desktop and 14px on small screens, line-height 1, centred, in slate blue. Tiny index numbers beside navigation labels are 8px. Preview-card text is 14px for the title row, 12px for the supporting line and kind label, and 11px for the hint. There is no large display headline anywhere; the character head and the bubble carry the visual weight, and all type stays small and desktop-like.

Layout constants: the card is fixed, inset 20px from every window edge on desktop and 16px on small screens, border-radius 16px, overflow hidden. Inside it, a scroller fills the card with its scrollbar hidden. The top bar has 12px padding. The stage that holds the head and files is centred slightly below the card's midpoint, and it scales down as a whole when the card is too small for its natural 940×640 desktop arrangement, so relative positions never change.

## §2 Top bar, navigation, and status pills

A sticky top bar spans the card width with 12px padding, holding two floating groups. On the left, a white navigation bar with 8px radius, padding 6px 6px 6px 16px, and 16px gaps: a small logo placeholder (about 26px tall, captioned “Placeholder — monogram in a selection box”, drawn as a wordmark inside a thin selection rectangle with two small handles), then four navigation items. Each item pairs a tiny 8px index number with a 14px label: “1 Home”, “2 About”, “3 Works”, “4 Contacts”. Items have 6px by 10px padding and 4px radius; the current item and any hovered item sit on a pale grey chip. Hovering an item rolls its label upward letter by letter, each letter staggered by 22ms, revealing an identical copy from below, as described in §8A.

On the right, three pills in a row with 12px gaps, each 38px tall, white, 8px radius, 14px text: a clock pill showing a fictional local time such as “Fri 20 Nov, 16:32”; a status pill with the pulsing green dot and the text “Open to new roles”; and a dark pill filled near-black with white text “Contact Me” plus a small north-east arrow glyph, linking to `hello@tova-meridian.example`. The dark pill's label also rolls letter by letter on hover, its fill deepens to black, and its arrow nudges 1px right and 1px up. When the inner scroller moves, the white bar and light pills turn to frosted glass — translucent white with a strong blur and saturation lift and a soft blue-grey shadow — while the dark pill stays solid. The logo's selection box crossfades to a white version in the glass state.

When the navigation no longer fits across the card, it folds: the bar stretches full width, a 34×34px burger button with two 1.5px lines appears at its right end, and the four items move into a white dropdown panel below the bar with 8px radius, opening with a short fade and rise. The burger lines rotate into a cross while open. On small screens the right-hand pill group disappears entirely and the navigation centres.

## §3 The sky stage and character head

The stage fills the card behind the top bar and footer, clipped so nothing widens the page. Its background is the pale sky blue with a full-bleed placeholder scene captioned “Placeholder — soft morning sky, faint clouds”, anchored centre and covering the card. Two invisible canvas layers sit over the sky: a blurred fluid sheen and a pixel-dust layer, both pointer-transparent, described in §6.

At the exact centre, slightly below the midpoint, sits the hero column, 280px wide, centred on its own middle: speech bubble, character head, and typed introduction, stacked with a 17px gap on desktop and 8px on small screens. The head is a placeholder box 206×266px on desktop and 174×224px on small screens, captioned “Placeholder — glossy character head, dark shoulder-length hair, rosy cheeks”, with two eye placeholders and a mouth placeholder layered on its face. The head bobs gently up and down by 8px on a 3000ms ease-in-out loop. Its pupils follow the visitor's pointer, easing toward the cursor within their eye shapes, and the whole head tilts and drifts slightly toward the pointer with a slow settle. On an 8000ms loop with a 2000ms initial delay, the mouth and brow placeholders cycle through a smile, hold, relax, then a pout, hold, and relax, crossfading between three frames per expression. Clicking the head bursts it into small square pixel bits that fly outward and fade, then it reassembles; the exact reassembly timing is not recorded.

## §4 Speech bubble, loading, and typed introduction

Above the head floats a speech bubble: white, 20px radius, padding 14px 18px, 16px text, with a small 19×14px tail pointing down toward the head. On first load the bubble shows a loading percentage counting from 0% to 100% over about 2200ms after a 300ms pause, easing out so the count slows near the end. While loading, the bubble fill blends from slate blue toward white and its text flips from white to black once the fill is light enough; the bubble width springs to fit each new string. At 100% the text swaps with a small dip-and-fade to “welcome!”, and the introduction types in below the head.

The introduction is two short centred lines in slate blue: “Hello, my name is Tova.” then “I am a Product Designer based in Port Serein.” It types character by character at about 38ms per character, pausing about 260ms after a full stop, with a blinking caret that disappears about 1800ms after the last character. As typing starts, the space for the introduction opens over 700ms and the bubble and head rise to make room. On repeat visits within the session there is no loading count: the bubble starts on “welcome!”, the introduction is already present, and the files are already in place.

## §5 Six project files and the preview card

Six project files are scattered around the head at hand-placed positions, like icons on a desktop. Each file is a 70px square icon placeholder with about 10px radius and a caption inside, a 16px gap, then a 14px label beneath it. The six fictional projects are: “Harborlight” — Product Design, “Two portals, one system.”, placeholder captioned “Placeholder — cabin on a grassy dune at sunrise”; “Fernloop” — Interface Design, “Crafted to captivate.”, “Placeholder — slim diffuser in an open book”; “North Workshop” — Interface Design, “From moodboards to live code.”, “Placeholder — laptop showing a studio homepage”; “Wayfinder” — Experience Design, “Making networking feel effortless.”, “Placeholder — phone with a member profile card”; “Pine & Quill” — Product Design, “One dashboard, built for every role.”, “Placeholder — green treetops in low light”; and “Armchair Atlas” — Product Design, “Studio craft, reimagined.”, “Placeholder — mustard armchair in afternoon light”. Positions form a loose ring around the head — upper left, upper right, far right, lower right, lower left, far left — and one of several hand-checked scatter layouts is chosen per visit, never the same twice in a row. On wide screens the ring spreads outward to use the space; the whole stage scales down rather than reflowing when space is tight.

After the loading sequence, the files burst out from behind the head: each starts tucked at the centre, scaled to 0.3 and rotated about 12 degrees, then springs to its scattered position over 900ms with opacity arriving over 350ms, staggered by 70ms per file. Hovering a file lifts its icon 4px with a springy settle. Clicking a file selects it, desktop-style: a soft dark halo appears behind the icon and its label turns selection blue with white text. Files can be dragged around the stage; while dragging, a file is slightly translucent and sits above its neighbours. A second click, a double-click, or pressing Enter on a selected file opens that project (in this replica, a `#` link). Pressing Space on a selected file, or hovering or selecting it, pops up a preview card near the file: a 248px-wide frosted white card, 14px radius, with a 4:3 placeholder image at the top, a title row with the project name and its kind, the one-line description, and a hint reading “Double-click to open” or, on touch, “Tap again to open”. The card fades and scales in from 0.94; it is pointer-transparent and disappears shortly after the pointer leaves.

## §6 Cursor dust, fluid sheen, and footer

Moving a mouse pointer over the sky sheds a faint scatter of tiny grid-aligned square dots that lag behind the cursor, pulse gently out of step with each other, and fade within about half a second, over a soft blurred fluid sheen of pale blue blobs that drift, swell, and dissolve like stirred liquid. Clicking the sky sends one soft ring of dots spreading outward from the click point and fading, with a small puff of dust. Touch pointers do not trigger the dust. The effect is faint — a texture over the sky, never competing with the head or files — and it stops entirely under reduced motion.

The footer is a single quiet row pinned to the bottom of the card, padding 0 22px 22px, 14px text: on the left, nothing on desktop (the status group moves here on small screens); in the middle, “Copyright © 2026 by Tova Meridian.” in a muted slate tone; on the right, five text links with 20px gaps in slate blue — “Profile”, “Portfolio”, “Email”, “Phone”, and “Resume” — each pointing to `#` or a `.example` destination, each with a 1px underline that grows from the left on hover while the text deepens. On small screens the footer stacks centred: status pill and dark contact pill first, then the links, then the copyright line.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Rows marked “not recorded” were not observed with a trustworthy duration and must not be given invented timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Speech bubble loading count | Percentage counts 0–100, fill blends slate to white | 2200ms after 300ms pause | ease-out power curve | Script literal |
| Load complete | Bubble text swap to “welcome!” | Dip, fade, width springs to fit | 200ms swap, 450ms width | cubic-bezier(.34,1.56,.64,1) | CDP rendered + measured CSS |
| Load complete | Introduction space opens | Grid rows and margin open, head rises | 700ms | cubic-bezier(.22,1,.36,1) | CDP rendered + measured CSS |
| Load complete | Introduction typing | Characters appear one by one, caret blinks | 38ms per character, 260ms after full stop, caret 1000ms loop | steps(1) caret | Script literal + CDP rendered |
| Load complete | Six project files | Burst from centre, scale 0.3 and rotate to place, stagger 70ms | 900ms transform, 350ms opacity | cubic-bezier(.34,1.56,.64,1) | CDP rendered + measured CSS |
| Ambient | Character head | Bob up 8px and back, infinite | 3000ms | ease-in-out | CDP rendered + measured CSS |
| Ambient | Mouth and brow expressions | Smile then pout, three-frame crossfades, infinite | 8000ms, 2000ms delay | ease-in-out | CDP rendered + measured CSS |
| Ambient | Availability dot | Pulse ring scales to 2.8 and fades, infinite | 2000ms | cubic-bezier(.22,1,.36,1) | CDP rendered + measured CSS |
| Pointer move | Pupils and head tilt | Pupils track cursor; head rotates and translates, settling slowly | 600ms rotate, 900ms translate | cubic-bezier(.22,1,.36,1) | CDP rendered + measured CSS |
| Pointer move | Cursor dust and fluid sheen | Grid dots trail cursor, blobs drift and fade | about 480ms dot life | not recorded | Script literal |
| Click sky | Dot ring and dust puff | Ring spreads outward and fades | 700ms | cubic ease-out | Script literal |
| Click head | Pixel burst | Square bits fly out and fade | 600–950ms, delay up to 90ms | cubic-bezier(.15,.75,.3,1) | Script literal |
| Hover / focus | Navigation and contact labels | Letters roll up, staggered 22ms per letter | 500ms | cubic-bezier(.22,1,.36,1) | CDP rendered + measured CSS |
| Hover | Project file icon | Lifts 4px | 350ms | cubic-bezier(.34,1.56,.64,1) | Measured CSS |
| Select file | File halo and label | Halo fades in, label turns selection blue | 120ms | not recorded | Measured CSS |
| Hover / select file | Preview card | Fades in, scales 0.94 to 1 | 220ms opacity, 300ms scale | cubic-bezier(.22,1,.36,1) | Measured CSS |
| Scroll inner scroller | Top bar glass state | Frosted blur, shadow, logo crossfade | 350ms, logo 450ms | cubic-bezier(.22,1,.36,1) | CDP rendered + measured CSS |
| Click burger (compact) | Dropdown panel and burger cross | Panel fades and rises 6px; lines rotate | 250ms opacity, 300ms translate, 350ms lines | cubic-bezier(.22,1,.36,1) | CDP rendered + measured CSS |
| Hover | Footer links | Underline grows from left, colour deepens | 300ms underline, 200ms colour | cubic-bezier(.22,1,.36,1) | Measured CSS |
| Hover | Dark contact pill | Fill deepens, arrow nudges 1px | 200ms fill, 300ms arrow | cubic-bezier(.22,1,.36,1) | Measured CSS |
| Navigate | Page transition to sibling pages | Side push; push up into a project | 520ms side, 600ms up | cubic-bezier(.65,0,.25,1) | Script literal |
| — | Cookie or consent controls | Never animated, never built | not recorded | not recorded | Rule |

Two easing curves dominate: a strong ease-out, cubic-bezier(.22,1,.36,1), for settling motions, and a spring overshoot, cubic-bezier(.34,1.56,.64,1), for playful arrivals — file burst, bubble width, file hover lift. Ambient loops are slow and gentle: 2000ms dot pulse, 3000ms head bob, 8000ms expression cycle. Fast feedback stays fast: 120ms selection, 200–350ms hovers. Nothing on the page moves with a constant-rate linear motion except the caret blink, which steps.

## Responsive

Breakpoints measured in the stylesheet: 1100px, 760px, and 380px, plus reduced-motion rules. At 1100px and below, the clock pill hides and the stage takes the full card height. At 760px and below, the card inset tightens to 16px, the top bar centres and the right-hand pills disappear, navigation text drops to 13px, the head shrinks to 174×224px, the hero gap tightens to 8px, the bubble is 15px and the introduction 14px with its line breaks rearranged for narrow width, file icons shrink to 52px with 12px labels and move to a tighter hand-placed ring around the head, the preview card narrows to 200px, and the footer stacks centred with the status and contact pills moved into it. The stage scales as a whole to fit smaller cards rather than reflowing, using a 350×770 natural arrangement on small screens against 940×640 on desktop. Honest limits: this specification is based on the homepage at desktop and mobile widths; intermediate widths are inferred from the breakpoint and scaling rules rather than separately observed, the exact scatter layout varies per visit by design, and drag behaviour on touch at untested widths is not recorded. Nothing may overflow the card horizontally at 390px width, and navigation, burger, and pill tap targets must remain at least 44px tall where they are primary controls.

## What does not exist

There is no hero headline, no subheading block, no call-to-action button besides the contact pill, no project grid, no card list, no testimonial, no client logo row, no statistics band, no pricing, no form, no map, no video, no chat widget, no pop-up, and no cookie or consent banner anywhere in this design. There is no scrolling story on the homepage; the page is one screen. There are no drop-shadowed content cards except the small preview card, no bright accent colours beyond the green dot and selection blue, and no icon font. If a builder feels a section needs one of these elements, the correct response is more empty sky, not another component.

## Build

Build one HTML file with embedded CSS and a small script, or a small static project with the same structure. Use semantic landmarks: header for the top bar with nav inside it, main holding the stage, the six project files as a nav list of links, the hero column with the bubble as a polite live region, and footer. Placeholder boxes are `figure` elements with a tinted background, a 1px inner border in slate blue at reduced opacity, and centred caption text in slate blue at 12–14px. Implement the loading count, typing, and file burst as a one-time intro sequence guarded by reduced-motion and session state; with JavaScript absent or reduced motion on, show “welcome!”, the full introduction, and all six files in place immediately. Implement file selection, dragging, double-click or Enter to open, and the preview card on hover, selection, and Space. Implement pupil tracking and head tilt from pointer position with eased settling, and the cursor dust and fluid sheen on two pointer-transparent canvases, skipping touch pointers. Keep the seven palette values as custom properties, reuse the two easing curves as custom properties, and do not load external fonts, images, or libraries.

## Verify

Check the finished page at 1440×900 and 390×844. Confirm the card is inset evenly with 16px radius, the head is centred with the bubble above and introduction below, and all six files sit in a loose ring without overlapping the head or footer. Reload fresh and confirm the loading count, bubble swap, typing, and file burst play once in order; reload again in the same session and confirm the welcome state appears immediately. Hover every navigation label and confirm the letter roll staggers; select, drag, and double-click each file; confirm the preview card appears with the right title, kind, line, and hint. Move the pointer and confirm pupils track, the head tilts, and dust trails faintly; click the sky and the head and confirm the ring and pixel burst. Resize through 1100, 760, 450, 390, and 380px widths and confirm the clock pill hides, pills move to the footer, the head and files shrink, and nothing overflows the card. Search the built files to confirm no real brand or place names appear, no hex values beyond the seven in §1 exist, no `.example` rule is broken, and no consent or cookie component exists. Disable JavaScript and reload: navigation, introduction, all six projects, and footer links must still be present. Enable reduced motion and confirm the intro, bobbing, expressions, and dust are still.
