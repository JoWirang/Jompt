---
title: Vaultline Brand System
sourceUrl: https://brand.ledger.com/
siteType: Finance
author: agot
tags: brand-guidelines, hardware-wallet, immersive-intro, card-selection, monospace
---

# Vaultline Brand System

## Role

You are a senior front-end engineer and motion designer building a single-page, immersive brand-guidelines experience for Vaultline, a fictional maker of pocket-sized hardware devices that keep digital keys offline. You write clean semantic HTML, modern CSS, and vanilla JavaScript with one free animation library. You treat motion as part of the identity: every reveal, hover, and selection state must feel engineered, precise, and slightly playful, never decorative for its own sake.

## Goal

Build a full-viewport, app-like brand book that opens behind an entry gate, then presents three fictional devices as selectable frosted-glass cards on a pale stage. The visitor picks one device, the other two recede, a hidden-item note appears, and a heads-up display frame with corner brackets, a bottom ticker bar, and small monospace labels stays present throughout. The page does not scroll like a normal document on desktop; it behaves like a fixed stage with layered panels. On small screens the same content becomes a swipeable horizontal row of cards.

Important honesty note for the builder: this specification was assembled from served HTML, CSS, and JavaScript plus a headless rendered-motion capture. No live visual browser session was available while writing it, so exact photographic content, sound design, and some gated states could not be eyeballed directly. Where a state could not be triggered in capture, the motion table labels it CSS-measured or JS-measured instead of pretending it was seen. Reproduce the measured values exactly and use labelled media placeholders everywhere a photograph, device render, logo, or video would otherwise sit.

## Rules

- Use only fictional Vaultline copy written in this prompt. Never use a real company name, real product name, real person, real place, or real price anywhere in the build.
- Every image, device render, logo, icon sheet, and video is a labelled placeholder box with visible placeholder text such as "Device render placeholder" and a dashed outline. Do not hotlink external media.
- No currency symbols and no currency codes anywhere. If a quantity is needed, write it in words.
- Contact and reference links must use the reserved example domain with a path, for example https://vaultline.example/guidelines, and never end a sentence with that address.
- The entry gate must be dismissible with mouse, touch, and keyboard. Sound is optional, off by default, and only ever starts after an explicit visitor action; provide a visible mute toggle and never autoplay audible audio.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, remove transforms, clip-path wipes, ticker movement, and staggered reveals, and show final states immediately.
- Keep the whole experience in one self-contained page. No build step is required, although a bundler is acceptable if the output is equivalent.
- All interactive elements need visible focus states, real button elements where they act as buttons, and text alternatives for placeholder media.

# Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheet custom properties and rules. Use these exact hex values:

- Ink black: #000000, the primary text and frame colour.
- Paper white: #ffffff, the stage background and card face.
- Signal orange: #ff5300, reserved for the bottom ticker bar, plus marks, and the single hottest accent. Use it sparingly so it keeps its alarm quality.
- Approval green: #6ec85c, used for the selected-state shade bar.
- Alert red: #f04f52, used only for warnings and destructive hints.
- Soft violet: #d4a0ff, used for secondary highlights and one device accent.
- Hairline grey: #eaeaea for card borders, #dddddd and #cccccc for dividers, #999999 for muted labels, #333333 for secondary body text, #fafafa and #f5f5f5 for raised panels.
- Translucent overlays: black at ten percent for dark shade panels, white at eighty percent for the frosted card face, white at twenty percent and white at fifteen percent for glass edges over imagery.

Type system, measured from font-face declarations and class rules. Three families only:

- Display grotesque: a bold grotesque sans for headings, weight 700, and a book weight 400 cut of the same family for body copy. A free alternative with a similar engineered grotesque feel is Archivo or Inter Tight from a public font library; self-host whichever you choose.
- Alpha monospace: a medium monospace, weight 500, uppercase, for labels, tags, buttons, and the heads-up display. A free alternative is JetBrains Mono or IBM Plex Mono.
- Device monospace: a regular monospace, weight 400, for tiny system readouts inside the device cards. The same free monospace alternative may serve both mono roles if needed.

Fluid root sizing, measured from inline style rules: the root font size is 1.125rem by default; at viewport widths up to 1920px it becomes calc(0.625rem + 0.41666666666666674vw); up to 1440px it becomes calc(0.8126951092611863rem + 0.20811654526534862vw); up to 479px it becomes calc(0.7494769874476988rem + 0.8368200836820083vw). Because nearly every component is sized in rem, this one rule scales the entire stage. Reproduce it verbatim.

Type scale, measured: body copy is 0.8rem with line-height 1 in the book grotesque, colour ink black. Monospace labels are 0.7rem, weight 500, uppercase, line-height 1.1. Small headings are 1.35rem with letter-spacing -0.5px. A larger heading style is 1.6rem, weight 400, line-height 1.1, letter-spacing -1px, not uppercase. The giant entry headline is set in the bold grotesque, uppercase, tight leading, sized so three short words fill the width of the stage; treat it as a poster, not a heading. Enable antialiased font smoothing on the body.

Breakpoints, measured: 991px and 767px and 479px max-width steps for layout, plus min-width 992px and min-width 768px gates for the desktop interaction layer, plus the 1920px and 1440px root-size steps above. The desktop gated intro states only apply at min-width 992px.

## §2 Entry gate and loading state

The first thing a visitor meets is a full-viewport entry gate on paper white. Centred on it, a huge uppercase poster headline reads "FREE FROM COMPROMISE" in the bold grotesque, stacked so it dominates the frame. Above or below it, a small monospace eyebrow reads "Brand Book". Two clipped-corner buttons sit under the headline: a primary button labelled "Enter" and a secondary button labelled "Guidelines". A small monospace note warns "This website uses sound", with the sound toggle beside it, defaulting to off.

Behind the gate, three full-height wipe panels are stacked, each starting at width 100 percent and height 0 percent at desktop widths, ready to grow and cover the stage during the transition into the experience. Several intro elements start at opacity 0. A loading readout in monospace shows "HUD LOADING..." and a system line reading "SYSTEM [LOAD]" while assets prepare; this is a status line, not a spinner, and it must disappear once the gate is interactive. Do not build a decorative spinner; the measured stylesheet contains a generic 800ms linear infinite spin keyframe, but it belongs to a framework utility and is not part of the visible identity, so leave it out.

Clicking or tapping "Enter", or pressing Enter while it is focused, dismisses the gate: the poster lines slide up out of their masks, the wipe panels grow, and the selection stage fades and rises into place. The "Guidelines" button leads to a guidelines panel state described in section 6. A second, smaller gate variant labelled "Enter City" exists in the served markup as an alternate entry label; implement it as the label of the primary button on the guidelines path so both labels are present in the experience.

## §3 Heads-up display frame

Once inside, a persistent heads-up display frames the stage. Four corner brackets, one at each corner of the viewport, drawn as thin L-shaped strokes in ink black, inset by a small margin. They are decorative and must be hidden from assistive technology. A fixed bottom ticker bar, height 1.4rem, background signal orange #ff5300, white monospace text, white-space nowrap, sits at the bottom edge with a high stacking order. Its text repeats short brand phrases separated by plus marks, for example "VAULTLINE + FREE FROM COMPROMISE + KEEP YOUR KEYS +". The bar is hidden before entry and revealed after the gate opens.

Small monospace readouts occupy the frame edges: a home link at one corner, a sound toggle, and status labels. The custom cursor is part of the identity: the native cursor is hidden over the stage and replaced by a small ring or crosshair that follows the pointer, expanding over interactive elements. On touch devices and when reduced motion is preferred, restore the native cursor and remove the follower. Interactive zones also react to pointer position with a subtle parallax shift of the card row; keep the shift under twelve pixels so text stays readable.

## §4 Device selection stage

The core of the page is a selection pad: a full-height flex area with padding 8rem vertical, 4vw horizontal, 5rem bottom, perspective 1000px, centred content, and a background-colour transition of 600ms. On it stand three device cards in a row. Each card is a frosted-glass panel: width 100 percent up to a maximum of 22rem, height 35rem, padding 0.6rem on the sides and top and 1rem at the bottom, background white at eighty percent, border 1px solid #eaeaea, backdrop blur 10px, backface-visibility hidden so flip states do not mirror text. At the 991px step the card height becomes 30rem.

Each card contains, top to bottom: a tag row with a monospace label such as "WALLET 001" inside a bracketed tag; a media area with a notched corner shape and a labelled device-render placeholder, with an autoplaying muted looping video placeholder layered over it; the device name as a heading; one sentence of description; a clipped-corner select button; and a hidden-items note. Corner brackets decorate the media area. A plus-mark icon, built from two bars in signal orange, one 0.6rem wide and 0.5px tall and one 0.5px wide and 0.6rem tall, marks expandable details.

The three fictional devices are:

- Card one, tag "WALLET 001", name "VAULTLINE PEBBLE RANGE", description "Our classic pocket devices with all the essentials to secure your digital keys." Button label "SELECT".
- Card two, tag "WALLET 002", name "VAULTLINE FRAME", description "The next-generation Vaultline design featuring a secure paper-like touchscreen." Button label "SELECT".
- Card three, tag "WALLET 003", name "Vaultline Slab", description "Our most advanced and customisable Vaultline yet, with a curved paper-like touchscreen." Button label "Select".

Under each card, a note reads "Items" followed by "Each item will be hidden throughout the experience." A swipe hint, "Swipe right to view more", appears on narrow screens, and an instruction line above the row reads "CHOOSE YOUR VAULTLINE WALLET" in monospace.

Selecting a card marks it selected: its button label changes to "SELECTED", a green shade bar in approval green #6ec85c, width 10rem, slides in, the card lifts and tilts slightly toward the visitor, and the two unselected cards dim to half opacity and scale down a touch. Selecting another card moves the state. The selected card reveals its hidden-items list as small monospace rows. Keyboard visitors can move between cards with arrow keys and select with Enter or Space, with a clear focus ring in signal orange.

## §5 Buttons and clipped corners

Buttons are the signature component. The clipped button is 9.8rem wide, maximum height 2.4rem, margin-top 1rem, with its corners cut by an inline SVG background or a clip-path polygon so two opposite corners are notched. Its label is monospace, uppercase, centred. On hover, a pseudo-element layer wipes across the button using a clip-path transition of 300ms with cubic-bezier(0.85, 0, 0.15, 1); this exact transition was captured in rendered motion and is the one motion value verified end to end, so do not approximate it. The wipe inverts the button from white face with black text to black face with white text, or the reverse on dark panels.

Button wrappers stack label copies so the text can roll vertically on hover: the resting label sits at translateY(0 percent) and a duplicate waits at translateY(110 percent), both inside an overflow-hidden mask, and hover rolls the pair upward. Measured inline transforms confirm the 0 percent and 110 percent resting positions. Keep the roll at 500ms with an expo-style ease as specified in the motion table.

## §6 Guidelines panel

The guidelines state is a full-height column, height 100dvh, padding-top 2rem, padding-bottom 3rem, perspective 1000px, content spaced around, overflow clipped, transform perspective(1000px). It presents the brand rules as stacked rows: logo clear-space, colour usage with the section 1 swatches, type specimens in the three families, voice and tone lines, and do-and-do-not pairs. Each row title is masked and rises into place when the panel opens; child rows start hidden and are revealed in sequence. A home link returns to the selection stage. The panel is a state of the same page, not a separate document, and opening it must not lose the visitor's selected device.

## §7 Media, video, and sound

Three muted, looping, autoplaying, inline videos sit inside the device cards, each filling its media area with object-fit cover at width 100 percent and height 100 percent. They are lazy: an intersection observer loads and plays each video only when its card approaches the viewport, and pauses it when it leaves. In this build each video is a labelled placeholder panel with a play-state note, because no real footage may be used. Poster frames are empty by design; the placeholder carries the label instead.

Sound is a layer of short interface blips and a low background bed, implemented with a small audio library or the Web Audio API. It is off until the visitor enables it from the gate or the frame toggle, the toggle always shows its state in text, and reduced-motion or reduced-data preferences keep it off. Never require sound to understand any state change; every audio cue has a visual equivalent.

## §8A Motion Table

Sources are labelled honestly. "CDP rendered" means the animation was recorded by a headless browser's animation inspector during capture at a 1920 by 1000 viewport. "CSS measured" means the value was read from the served stylesheet or inline styles. "JS measured" means the value was read from served JavaScript interaction data or library literals; those states were not all triggered in capture because the experience is gated, so treat their timing as measured data, not as observed playback. The capture load pass recorded zero animation events before interaction, and the interact pass recorded exactly one genuine event, the clipped-button wipe in row 1. Most choreography runs through a JavaScript tween engine and an interaction timeline, which do not surface as CSS animations, so a low captured count is expected and must not be padded with invented events.

Every row shares these global rules unless stated otherwise: library is GSAP core plus ScrollTrigger, both free, with a free alternative of the Web Animations API plus IntersectionObserver; reduced-motion fallback is to jump to the final state with no transform, no stagger, and no ticker movement; scroll behaviour is none, because the stage is fixed, except rows that name a scroll trigger.

Row 1, clipped-button hover wipe. Trigger: pointer hover or keyboard focus on a clipped button. Element and property: button pseudo-element clip-path. From-to: clipped to a sliver at one edge to fully covering the button face. Duration 300ms, delay 0ms, no stagger. Easing cubic-bezier(0.85, 0, 0.15, 1). Source: CDP rendered, one genuine event, plus the identical CSS measured declaration. Library: pure CSS transition; free alternative is the same CSS, no library needed.

Row 2, selection-pad background shift. Trigger: entering the stage or changing selection. Element and property: selection pad background-color. From-to: paper white to the selected device tint and back. Duration 600ms, delay 0ms. Easing: browser default ease, not stated in the declaration. Source: CSS measured.

Row 3, card face colour transitions. Trigger: hover and selection states on card surfaces. Element and property: background-color on card and shade layers. Durations measured across rules: 500ms three times, 400ms twice, 200ms once, 100ms paired with colour 100ms once. Easing: default ease where not stated. Source: CSS measured.

Row 4, generic panel fades. Trigger: panel open and close. Element and property: opacity, 600ms once and 500ms paired with background-color 500ms once; all-properties transitions at 300ms, 200ms, and 300ms with cubic-bezier(0.25, 0.46, 0.45, 0.94). Source: CSS measured.

Row 5, expanding detail row. Trigger: clicking a plus mark. Element and property: padding and border-width at 300ms with cubic-bezier(0.645, 0.045, 0.355, 1), opacity at 500ms. From-to: collapsed row to open row with content faded in. Source: CSS measured.

Row 6, colour and background swap on links. Trigger: hover. Element and property: color 400ms and background-color 400ms together. Source: CSS measured.

Row 7, interaction timeline defaults. Trigger: page start, scroll into view, mouse over, mouse out, mouse click, mouse move, second click, and page scroll are all used as triggers in the served interaction data, with scroll-into-view the most common, then mouse over and out, then click. Element and property: opacity, transform move, size, display, scale, and filter actions. Durations: 500ms is the dominant timed value, with 100ms, 200ms, 250ms, 300ms, 600ms, 800ms, 1200ms, 1500ms, and 2500ms also present; many actions are 0ms state sets. Delays: 0ms dominant, with 200ms, 400ms, 600ms, 800ms, 1800ms, 2400ms, 2600ms, 2800ms, 3200ms, and 3400ms used to sequence the intro. Easings named in the data: ease, inOutExpo, inOutCirc, outQuart, outExpo, inOutQuart, and outCirc. Source: JS measured. Map inOutExpo to cubic-bezier(0.87, 0, 0.13, 1) if you implement without the original engine, and keep the millisecond values unchanged.

Row 8, intro title mask rise. Trigger: gate dismissal. Element and property: poster lines and card titles, transform translateY from 110 percent to 0 percent inside overflow-hidden masks, opacity 0 to 1. Duration 500ms per line, stagger 200ms between lines, delay up to 3400ms for the last sequenced element in the full intro chain. Easing inOutExpo. Source: JS measured resting transforms plus interaction data.

Row 9, wipe panels. Trigger: gate dismissal. Element and property: three stacked panels, height from 0 percent to 100 percent at width 100 percent, desktop only at min-width 992px. Duration 500ms each, sequenced with 200ms offsets. Easing inOutCirc. Source: CSS measured resting state plus JS measured timing.

Row 10, button label roll. Trigger: hover or focus. Element and property: paired labels, translateY 0 percent to -110 percent and 110 percent to 0 percent. Duration 500ms, delay 0ms. Easing outQuart. Source: CSS measured resting transforms plus JS measured timing.

Row 11, card selection. Trigger: click, tap, Enter, or Space on a card or its select button. Element and property: selected card scale and tilt, unselected cards opacity to one half, green shade bar width to 10rem, button label swap to SELECTED. Duration 500ms, delay 0ms, stagger 100ms across the three cards. Easing outExpo. Source: JS measured.

Row 12, pointer parallax. Trigger: mouse move over the stage. Element and property: card row and frame readouts, small translate following the pointer, capped at twelve pixels. Duration: continuous, smoothed over 500ms. Easing: linear tracking with exponential smoothing. Source: JS measured trigger type; cap is a build rule so text stays readable.

Row 13, ticker bar. Trigger: gate dismissal reveals it; movement is continuous. Element and property: ticker text translateX looping across the 1.4rem orange bar. Duration: one full loop in 20000ms as a build value, linear, infinite, paused on hover and under reduced motion. Source: CSS measured bar geometry; loop duration is a stated build choice because the served data hides the bar until entry.

Row 14, scrambled text cells. Trigger: headings entering or selection change. Element and property: character cells of a heading, opacity flicker as random glyphs resolve into final letters. Duration 500ms, stagger amount 1000ms total spread from random order. Easing: default. Source: JS measured library literal, duration 0.5 seconds with stagger amount 1 from random.

Row 15, video lazy play. Trigger: card entering the viewport intersection threshold. Element and property: video playback state, not a visual tween; fade the placeholder in over 500ms opacity. Source: JS measured observer pattern plus CSS measured fade.

Row 16, guidelines rows. Trigger: opening the guidelines panel. Element and property: row titles translateY 110 percent to 0 percent, child rows opacity 0 to 1. Duration 500ms, stagger 200ms, delays stepping through 800ms, 1800ms, and 2400ms for later groups. Easing inOutExpo. Source: JS measured.

## Responsive

At min-width 992px the full gated choreography applies: wipe panels, masked titles, pointer parallax, and the three-card row. Between 768px and 991px the cards shrink to 30rem height, the button column narrows from 36rem to 28rem, and mono labels widen slightly to stay legible. At max-width 767px the card row becomes a horizontal swipe strip with snap points, the swipe hint appears, the button column narrows to 20rem, and pointer-only effects switch off. At max-width 479px the fluid root rule takes over, cards take most of the viewport width, the ticker text shortens, and the poster headline stacks one word per line. A headless mobile capture at 390 by 844 showed no horizontal overflow, with document width equal to viewport width; keep that property. The stage height uses dynamic viewport units so mobile browser chrome does not crop the ticker.

## What does not exist

There is no document scroll narrative, no blog, no pricing table, no checkout, no account system, no search, and no footer link farm. There are no photographs of people, no real logos, no real device renders, and no downloadable press kit in this build; every such asset is a labelled placeholder. There is no spinner-based loading screen, no cookie banner in the identity layer, and no autoplay sound. Do not add sections the specification does not name.

## Build

Build one page with semantic landmarks: a header for the frame readouts, a main region for the gate, selection stage, and guidelines panel as three states, and a footer element for the ticker bar. Use CSS custom properties for the section 1 palette, the fluid root rules verbatim, and component classes named for their role, such as selection-pad, card-parent, btn-clipped, ticker-bar, and mono. Implement state with a small JavaScript module: gate open or closed, selected device index, guidelines open or closed, sound on or off. Drive tweens with GSAP core and ScrollTrigger from a public CDN or a local copy; the free alternative is the Web Animations API with IntersectionObserver, keeping every millisecond value and easing from the motion table. Videos use the lazy intersection pattern from section 7. The custom cursor is a fixed element moved with transform, disabled on touch and reduced motion. Keep all copy fictional and all media as labelled placeholders with dashed outlines and visible labels.

## Verify

Check each item before calling the build done. One: the gate opens by mouse, touch, and keyboard, and the guidelines path and home link both work without losing the selected device. Two: the clipped-button wipe measures 300ms with cubic-bezier(0.85, 0, 0.15, 1) in the browser animation inspector. Three: selection moves the SELECTED label and green bar, dims the other cards, and works with arrow keys. Four: root font size follows the three fluid rules at 1920px, 1440px, and 479px widths. Five: at 390 by 844 there is no horizontal overflow and the card strip swipes with snap. Six: reduced motion removes transforms, stagger, ticker movement, and the custom cursor, and sound stays off until explicitly enabled. Seven: no real brand, person, place, price, currency symbol, or external media appears anywhere, and every placeholder is labelled. Eight: palette hex values match section 1 exactly, including signal orange #ff5300 and approval green #6ec85c.
