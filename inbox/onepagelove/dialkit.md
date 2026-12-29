---
title: Feelboard — Tune Interfaces by Feel
sourceUrl: https://dialkit.dev
siteType: Tech & SaaS
author: tole
tags: developer-tool, live-controls, dark-ui, code-examples, interactive-demo
---


# Feelboard — Tune Interfaces by Feel

## Role

You are a front-end developer building a single-page product site for a fictional developer tool called Feelboard: a live control panel that sits beside the interface being built, so a maker can tune motion, layout, colour, and animation timing by feel instead of by editing numbers blind. Every name, code sample, and label in this prompt is invented for the build and must be used exactly as written. Do not substitute any real product, person, company, framework, package manager, or repository.

In live order the page contains: a slim top bar with a two-way audience toggle ("Human" / "Agent") and a small code-host icon link; a centred hero whose three-line headline contains three variable words that periodically swap into decorative display styles and accent colours; a "Copy prompt" button that opens a small sheet containing a ready-made setup prompt for a coding assistant; a live demo panel floating beside the hero with sliders and a toggle that visibly change the headline; a "Demo" section; an "Install" section with package-manager tabs and a one-line install command; a "Usage" section with framework tabs and a syntax-highlighted code block; a "Save changes" section explaining how edits can be written back to code, with two build-tool tabs; a "Prompts" section with three category tabs (Motion, Layout, Timeline) and example prompt cards; a long "Control reference" catalogue, one entry per control type, each with a short description, a code snippet, and a working miniature of the control; a "Panels and versions" section; a "Timeline" section with a draggable clip editor miniature; and a one-line footer credit. There is no pricing page, no blog, no sign-up form, and no commerce anywhere.

The signature idea is that the page demonstrates itself: the hero headline is the thing being tuned, and the floating panel next to it really changes the headline's weight and decorative styling as the visitor drags. The control catalogue likewise pairs every explanation with a live miniature rather than a screenshot. Tone is quiet, precise, and workshop-like — dark ground, small labels, monospace code, and colour used only where a value is being played with.

## Goal

One self-contained page that feels like a precision instrument's manual crossed with a toy: near-black ground, white type, hairline borders, small 12–13px interface labels, generous vertical rhythm between sections, and code blocks treated as first-class content with token-level syntax colour. The hero must read in one glance — three short lines, centred, with the variable words carrying the only saturated colour on the first screen. Motion is small and mechanical where it exists: quick 140–150ms hover and state transitions and a soft 800ms hero entrance, as measured in rendered capture (see §8A). Anything not measured there rests still. Load nothing external and play no audio.

## Rules

- Use only the fictional product, names, code samples, and copy written in this prompt. Do not substitute real people, products, frameworks, or companies anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and syntax highlighting; derive tints with opacity over the ground instead.
- Type is described by character only. Do not name or load any proprietary font; use generic stacks that evoke a neutral grotesque sans for interface text, a monospace for code, and three contrasting decorative display styles (pixel/blocky, italic serif, handwritten) for the hero's variable words.
- Motion must follow §8A, whose timings are measured in rendered capture; anything not listed there is not recorded and must rest settled — no invented parallax, reveals, ambient loops, or page transitions.
- Respect reduced-motion preferences: when reduced motion is requested, entrances and ambient loops stop, toggles swap instantly, and nothing drifts, pulses, or floats.
- All links point to in-page anchors or to addresses ending in .example. The code-host icon, reference links, and footer credit are inert .example links.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: miniature slider control with value readout".
- No banner, popup, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Every interactive miniature must also work by keyboard, and no text may exist only after a hover, drag, or click.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used for everything including code tokens and placeholders:

- Ground, near-black: #111 (measured short form; use this value only).
- Primary text, white: #ffffff.
- Soft ink for light surfaces and secondary panels: #171715.
- Variable-word accent one, warm yellow: #fae54d.
- Variable-word accent two, cyan: #0cdcff.
- Variable-word accent three, magenta-pink: #ee79f7.
- Demo card fill, soft violet: #a78bfa.

Borders, muted labels, hover fills, and shadows are white or black at low opacity over the ground; never introduce an eighth hex. A light colour-scheme variant exists in the source (white ground, soft-ink text, deepened accents), but the dark scheme is the primary presentation; if a light variant is built, reuse the same seven values with roles swapped and opacity-derived tints.

Type character: interface and body text in a neutral grotesque sans at small sizes (12–15px for labels and controls); code and numeric readouts in a monospace; the hero headline in a large light-weight grotesque, tightly leaded, with each variable word able to swap into one of three decorative display characters — a blocky pixel style for the first, an italic serif for the second, a loose handwritten style for the third — each swap also taking its accent colour from the palette. Section headings are modest and left-aligned above their content; control names in the catalogue pair a plain-language title with a small monospace type label beside it.

## §2 Top bar and audience toggle

A slim bar across the top holds a pill-shaped two-option toggle, "Human" and "Agent", centred or left-of-centre, and a small circular code-host icon link at the edge. Switching the toggle swaps the page's framing between the human-facing presentation and an agent-facing one with a short dissolve and a slight signal-jitter effect (see §8A); the underlying sections stay the same. The toggle is a real pair of links or buttons with a clearly marked active state, reachable by keyboard.

## §3 Hero and live panel

The hero is centred, three lines: "Feelboard is a tool" / "for shaping your" / "ideas by feel." The words "tool", "shaping", and "feel" are the variable words; each character is individually wrapped so the word can shuffle through glyphs and settle into its decorative style and accent colour, then later settle back to plain. Beneath the headline sits a "Copy prompt" button; activating it opens a small sheet titled "Set up Feelboard with your coding agent" containing a short paragraph of setup instructions the visitor can copy, and a "Close" control. Floating beside the hero composition is the live panel: a compact dark card with a "Strength" slider (readout shown as a decimal), a "Weight" slider (readout in hundreds), and a "Fancy" Off/On toggle. Dragging Weight changes the headline's font weight live; turning Fancy on forces the variable words into their decorative styles. A small status line under the panel states the current setting in words, for example "The headline is set to font weight 300. Fancy type is off." A tiny live indicator dot pulses beside the demo label. Behind or beside the composition, two soft blurred orbs drift slowly and a miniature card floats with a fake cursor gliding across it, suggesting someone tuning the card in real time.

## §4 Demo, Install, and Usage

The "Demo" section presents the interactive composition at larger scale. "Install" offers four package-manager tabs (label them Manager A, Manager B, Manager C, Manager D) above a single monospace command line, "install feelboard", with a copy affordance. "Usage" offers six framework tabs (Framework A through Framework F); each tab shows the same short code sample adapted to that framework: an import line, a hook call declaring a card with a radius range and the violet fill, and a rendered card element reading "Card". Code blocks sit on a slightly raised dark panel with hairline border, rounded corners, token colours drawn only from the palette and opacity tints, and horizontal scrolling on narrow screens rather than wrapping.

## §5 Save changes and Prompts

"Save changes" explains that adding a plugin and restarting the dev server saves edits directly back to code, with two build-tool tabs (Tool A, Tool B) each showing a short config snippet, and a small animated save glyph: a check-like mark that dips, pops, and redraws its two strokes in a loop (see §8A). "Prompts" has three tabs — Motion, Layout, Timeline — each revealing example prompt cards such as "Add Feelboard to this card's hover animation. Let me tune spring duration, bounce, scale, and shadow blur." Cards are quiet dark panels with the prompt text in plain language.

## §6 Control reference catalogue

A long catalogue, one entry per control type, in this order: Slider, Toggle, Text, Select, Color and gradient, Image, Pad, Range, Angle, Vector, Anchor, Stepper, Seed, Progress, Monitor, Bézier path, Spring, Easing, Action, Folder, Panels and versions, Timeline. Each entry has a heading, a small monospace type label (for example "number", "boolean", "string"), one sentence of explanation, a short code snippet showing the declaration, and a working miniature of the control: sliders drag, toggles flip, the pad drags in two axes, the angle dial rotates, the gradient stops drag, the monitor plots a live value such as scroll position, the path editor shows an editable curve on a small stage. Entries are separated by hairlines with generous spacing; the catalogue is the bulk of the page and must remain scannable, not dense. A "Full API reference" .example link follows the catalogue. Representative explanations: Slider — "Set the default, minimum, maximum, and optional step." Toggle — "Use a boolean to switch between two states." Pad — "Drag to adjust two values. Hold Shift to lock an axis." Angle — "Hold Shift to snap to 15° increments." Monitor — "Plot a live value. Try scrolling the page." Spring — "Tune duration and bounce, or switch to physics." Easing — "Drag the handles to shape the easing curve."

## §7 Panels, versions, timeline, and footer

"Panels and versions" explains capturing a variation with a "New version" action and switching versions by selecting a thumbnail, with a short code snippet showing a stable id and persistence flag. The "Timeline" section shows a miniature clip editor: a horizontal track with at least one clip that can be dragged to move, dragged at its edges to resize, and clicked to edit its curve, beside a code snippet declaring an enter clip (offset, opacity, spring bounce) and a preview card reading "Make room to play." A "Timeline guide" .example link follows. The footer is a single quiet line: "Created with care by A. Maker", linking to an .example address.

## §8A Motion Table

Evidence: rendered CDP capture of the sourceUrl on 26 Dec 2026 (R15 re-capture), desktop 1440×900 and mobile 390×844. Desktop recorded 305 CDP events (254 started, 51 canceled) and mobile 266 (235 started, 31 canceled). Counting started genuine events only, and excluding canceled events and one zero-duration mobile artifact, genuine counts are desktop 254 and mobile 234. No loader, spinner, consent, or banner animation was among the started events, and no gate target was found in either viewport. Every duration and easing below was measured in that capture; interrupted transitions that reported only a partial remaining duration are counted above but are not listed as separate design timings. Anything not observed in the capture is recorded as not recorded and must rest settled — do not invent a millisecond value for it.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Hero composition | Fade in while scaling up to rest (sampled from opacity 0 and scale 0.9 on mobile) | 800ms | cubic-bezier(.22,1,.36,1) keyframe easing, fill both, both viewports |
| Page load / state change | Live hero panel entrance wrapper | Transform settle into place | 280ms | cubic-bezier(.22,1,.36,1), both viewports |
| Hover / state change | Copy buttons in code and usage blocks | Transform, opacity, colour, and background-colour change | 140ms | ease, both viewports |
| Hover / state change | Tab buttons | Colour change | 140ms | ease, both viewports |
| Hover / state change | Reference link beside the usage block | Colour and background-colour change | 140ms | ease, both viewports |
| Hover / state change | Segmented control buttons | Colour change | 150ms | ease, both viewports |
| Hover / state change | Slider fill and value readout | Background-colour and colour change | 150ms | ease, both viewports |
| Hover / state change | Slider handle | Opacity change | 150ms | ease-out, both viewports |
| Hover / state change | Select trigger, toolbar add button, and (mobile) preset, action, and panel buttons | Background-colour change, with colour change on the mobile panel buttons | 150ms | ease |
| Hover / state change | Slider hashmarks | Background-colour change | 200ms | ease, both viewports |
| State change (mobile) | Unidentified pseudo-element | Opacity change | 120ms | ease-out, mobile only; do not assign it to a named element |
| Audience toggle | Page framing dissolve and signal jitter | not recorded | not recorded | No measured CDP event; swap instantly |
| Hero variable words | Character shuffle into decorative style | not recorded | not recorded | No measured CDP event; swap instantly |
| Scroll into view | Reveal cards and section entrances | not recorded | not recorded | No measured CDP event; keep settled on scroll |
| Ambient loop | Indicator pulse, background orbs, floating demo card, fake cursor | not recorded | not recorded | No measured CDP event; no ambient loop may be added |
| Save action | Save glyph dip, pop, and stroke redraw | not recorded | not recorded | No measured CDP event; keep the glyph still |
| Panel, sheet, popover, accordion | Open, close, expand, collapse | not recorded | not recorded | No measured CDP event; change state instantly |
| Drag interactions | Sliders, pad, angle, timeline clips | Direct manipulation following pointer | not recorded | No measured CDP duration; do not invent easing |
| Loading | Spinner or loader | not recorded | not recorded | None observed; build none |

## Responsive

Desktop presentation is a centred column with the hero composition and live panel side by side; catalogue entries pair explanation and code with the miniature beside them. Measured breakpoints cluster around 1100px, 760px, 720px, 700px, 600px, and 440px. Below roughly 700px, or on coarse pointers, the hero stacks, the live panel moves beneath the headline, catalogue entries stack explanation above miniature, tab rows scroll horizontally, and code blocks scroll horizontally without wrapping. The headline's three lines stay intact and centred at 390px width, scaling down rather than reflowing mid-line. Touch targets for sliders, toggles, and timeline clip edges remain comfortably large, and hover-only affordances gain visible equivalents on touch.

## What does not exist

No pricing, plans, or checkout. No blog, changelog, or documentation tree beyond the two reference links. No sign-up, login, or account area. No newsletter form. No photography or video — all visuals are interface miniatures, code, and soft blurred orbs. No chat widget, award badge, or social feed. No consent or cookie banner of any kind. No footer sitemap; the footer is one credit line only.

## Build

Build one self-contained page with inline styles and scripts and no external requests. Structure it in the live order given in the Role section. Implement the audience toggle, copy-prompt sheet, live hero panel (weight and fancy state really driving the headline), tab groups, and every catalogue miniature as working controls with keyboard support, using the exact fictional copy and code samples from this prompt. Keep colour to the seven palette values with opacity-derived tints, type to generic stacks by character, and motion to §8A only. Honour reduced-motion by settling every loop and entrance instantly. All links are in-page anchors or .example addresses.

## Verify

Check at 1440×900 and 390×844: the hero reads in three centred lines with the variable words in their accent colours; dragging Weight visibly changes headline weight and the status line updates; Fancy on/off swaps the decorative styles; the copy-prompt sheet opens and closes; every tab group switches its panel; each catalogue miniature responds to pointer and keyboard; the timeline clip drags, resizes from its edges, and selects; no horizontal page scroll at 390px; code blocks scroll internally. Confirm no hex value outside the seven in §1 appears anywhere, no real brand, person, framework, or product name appears anywhere, every link is an anchor or ends in .example, and no banner or popup of any kind is present. Note: timings in §8A are measured in rendered capture; unlisted motion is not recorded and must rest settled.
