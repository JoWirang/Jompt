---
title: Parlorwave
sourceUrl: https://desktop.fm
siteType: Landing Page
author: tole
tags: waiting-list, landing-card, sound-and-visuals, webgl-scene, grey-ui
---

# Parlorwave

## Role

You are a front-end developer building a single-screen waiting-list page for Parlorwave, a fictional shared room where people connect through sound and moving images. The whole experience is one fixed, non-scrolling viewport: a soft, slowly living three-dimensional scene fills the background, and a single small rounded card floats over it near the lower middle of the screen. The card is the entire interface. In its resting state it shows a bold wordmark, a tiny round information button, a small animated sound-wave mark, a small toggle switch, and one wide dark pill button inviting the visitor to join the waiting list. Pressing the information button grows the card into a taller panel with a version label, a logo placeholder, the wordmark again, one centred sentence, and a small dark pill showing the address parlorwave.example. Pressing the join button reshapes the card into a compact form with name and email fields. A slim header pill appears above the card in the taller and form states, carrying a close control on the left, a centred state title, and — in the form state only — a confirm tick on the right. Submitting a valid form shrinks the card to a small square with a spinner, then returns it to the resting state with the join button replaced by a disabled thanks message. Invalid submissions shake the card. That is the whole page: background scene, one morphing card, three states plus a brief loading state. There is no navigation, no scrolling content, and no footer.

## Goal

One self-contained page that feels like a quiet piece of consumer hardware: a pale grey-blue ground, a light grey card with generously rounded corners and a soft shadow, near-black bold text, and pill-shaped controls throughout. Everything is small, centred, and unhurried. Motion is short and mechanical — fades of 100–200 ms, a backdrop blur that deepens when the card leaves its resting state, a twelve-bar loading spinner, and seven thin sound-wave lines breathing at different rates. The background scene is represented by a labelled placeholder panel with a gentle abstract treatment in the palette greys; do not embed external media, load external assets, or play audio. Where a duration is not recorded in §8A, do not invent one.

## Rules

- Use only the fictional name, copy, and address written in this prompt. Do not substitute real names, real products, or real contact details anywhere.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Type is described by character only. Do not name or load any proprietary font; use a generic system sans-serif stack.
- Motion must follow §8A, whose timings are confirmed by rendered capture in both viewports and by measured stylesheet and script values. Anything not listed is not recorded and must rest settled — no invented slides, parallax, or reveals.
- Respect reduced-motion preferences: when reduced motion is requested, show the card settled in its current state at once, with no spinner rotation, no sound-wave movement, and no shake.
- The form posts to a .example address and stores nothing. All links point to in-page anchors or addresses ending in .example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: soft three-dimensional room scene with drifting light".
- No banner, popup, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind. The card states are the only overlays.
- The page never scrolls. The card, its header pill, and the background scene are the only elements, in every state and at every width.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Pale grey-blue #bec2c4: the page ground behind and around the background scene.
- Light grey #ddd: the card ground, and the round header action buttons.
- Near-black #2d2d2d: primary text, the wordmark, the header title pill, the dark join button, and the information panel sentence.
- White #fff: text on dark pills and buttons, and the focus outline.
- Warm mid grey #b5adad: the secondary button ground where a secondary action appears.
- Mid grey #949494: the secondary button ground on hover.
- Green #009942: the confirm tick in the form-state header, the only saturated colour on the page.

No other colours appear. The background scene placeholder is built from the pale grey-blue ground and soft washes of the greys above; the spinner bars and sound-wave lines use near-black at varying opacity. Disabled controls simply drop to low opacity.

Typography by character: a clean, neutral system sans-serif throughout, set bold almost everywhere. The base size is about 18 px at weight 500, but the card speaks in smaller, heavier type: the wordmark is about 28 px at weight 800 with tight letter spacing, centred, on one line. Buttons and form fields are about 16 px at weight 700 with slightly tight spacing. The information sentence is about 16 px at weight 700 on a 20 px line height, centred. The header title pill and the address pill use about 10–12 px bold text. The version label in the information state is about 10 px, weight 800, letter-spaced, at very low opacity in the top-right corner. Hierarchy comes from size and weight alone; nothing is uppercase except by the copy itself, and nothing is italic.

Layout character: the viewport is fixed and full-height, with the scene layer behind everything and a full-screen overlay layer above it that carries the backdrop blur. The card container is centred horizontally and sits low, its resting position roughly 20 px above the vertical centre line of its own height — in practice it reads as floating in the lower-middle of the screen. The card has a 25 px corner radius, a soft wide shadow, hidden overflow, and 10 px inner padding. Its size is state-driven: about 280 × 200 px at rest, about 340 × 480 px in the information state, about 280 × 140 px in the form state, and about 100 × 100 px while loading. Content inside is centred both ways. Text inside the card is not selectable.

## Loading state

Before the scene is ready, the page shows only the pale ground and a centred twelve-bar spinner: twelve short rounded bars arranged in a circle inside a roughly 54 px square, each bar fading in sequence so a bright point appears to travel around the ring (timing in §8A). When the scene becomes ready, the spinner fades out, the scene fades in over it, and after a short pause the card rises into its resting position. The same spinner returns inside the small square card during form submission.

## Resting card

The resting card contains, in visual order: a small round information button marked "i" in a corner; a sound-wave mark of seven thin vertical lines of differing heights that gently grow and shrink at staggered rates, acting as a mute toggle for the scene's sound; a small pill toggle switch with a round knob, acting as a scene-mode toggle; the wordmark "Parlorwave" centred at about 28 px; and one wide dark pill button, about 55 px tall with a 20 px radius, labelled "Join the waiting list" with a small chevron at its right edge. The button label sits left-of-centre with the chevron pushed to the right. Pressing any card button scales it very slightly (timing in §8A). After a successful signup this button is disabled, its chevron is replaced by a tick, and its label reads "Thanks for joining!".

## Header pill

In the information and form states a slim header row appears above the card, offset about 36 px above its top edge and inset about 30 px from each side. It holds a round light-grey close button with a grey cross on the left, a dark pill in the middle carrying the state title in white bold 12 px text ("Info" or "Join waiting list"), and, in the form state only, a round light-grey confirm button with a green tick on the right. In the resting state the whole header is invisible and inert. Pressing close, or pressing Escape anywhere, returns the card to its resting state and clears the backdrop blur.

## Information state

The card grows to about 340 × 480 px and the background blurs deeply behind it. Inside, from top: the faint version label "0.0.1" in the top-right corner; a centred logo placeholder panel with generous top padding, labelled "Placeholder: soft rounded mascot logo"; the wordmark again at about 28 px; one centred sentence, "A shared room for people, sound, and moving images."; and a small dark pill, about 20 px tall, reading "parlorwave.example". There are no links, lists, or further paragraphs.

## Form state

The card reshapes to about 280 × 140 px, the background stays blurred, and the header pill shows "Join waiting list" with its green confirm tick. Inside are two stacked pill fields, each about 55 px tall with a 20 px radius and 7.5 px gaps: "Type your name..." and "Type your email...", the second accepting an email address. The first field is focused automatically. Fields rest at half opacity and come to full opacity on focus; placeholder text is muted grey. Confirming with the header tick or by submitting the form validates both fields: a non-empty name and a well-formed email move the card to the loading square for about a second, then back to the resting card with the disabled thanks button. Anything invalid shakes the card sideways and stays in the form state.

## §8A Motion Table

Timings confirmed by rendered capture in both viewports, then measured stylesheet values, then script values. Anything not listed is not recorded.

| Trigger | Element | Effect | Duration | Easing / notes |
| --- | --- | --- | --- | --- |
| Page load, scene not ready | Twelve spinner bars | Opacity fades from full to quarter, each bar offset by a negative delay in 83.3 ms steps around the ring | 1000 ms, infinite | linear |
| Scene ready | Background scene layer | Opacity fades in | 1000 ms | linear |
| Scene ready | Spinner | Fades out, holding full opacity to 60% then dropping to zero | 200 ms | ease |
| Card state change | Outgoing card content | Fades out, full to 60%, then to zero | 200 ms | ease |
| Card state change | Incoming card content | Fades in, holding zero to 40%, then rising to full | 200 ms | ease |
| Leaving / returning to resting state | Full-screen overlay | Backdrop blur deepens from none to about 60 px, and reverses on return | 200 ms | linear |
| Header pill appears / hides | Header row | Opacity fades between zero and full | 100 ms | linear |
| Resting state, continuous | Seven sound-wave lines | Heights breathe between small and larger values, each line with its own duration (500, 700, 700, 800, 800, 900, 900 ms) and delay (100–600 ms) | 500–900 ms, infinite | ease-in-out |
| Press | Card buttons | Scale to 0.98 while pressed | 50 ms | linear |
| Hover | Secondary button | Background colour shifts from warm mid grey to mid grey | 100 ms | linear |
| Toggle | Switch knob and track | Knob slides across; track and knob colours swap | 100 ms | linear |
| Invalid submission | Whole card | Sideways shake: −10 px, +10 px, −5 px, +5 px, settling at zero | 500 ms | linear |
| Card state change | Card container | Width, height, and vertical position spring to the new state size | not recorded | spring character; do not invent a duration |
| Card first appears | Card container | Rises from below into resting position after the scene is ready | not recorded | do not invent a duration |
| Hover | Join button, information button, header buttons | No recorded visual change beyond the press scale | not recorded | keep settled |

## Responsive

The composition is the same at wide and narrow widths: one fixed full-height viewport, scene behind, card centred horizontally in the lower-middle. The card sizes are fixed per state and do not stretch; on a narrow phone-width screen the 340 px information card nearly fills the width with a small margin each side, and the 280 px resting and form cards sit comfortably inside it. The header pill insets scale with the card width. Nothing reflows into columns, nothing scrolls, and no element is hidden at small widths. Exact behaviour below the information card's width is not recorded; keep the card centred and allow it to shrink to fit with a small margin rather than overflowing.

## What does not exist

No navigation bar, menu, or logo link. No hero headline, subheading, or marketing copy beyond the one information sentence. No pricing, plans, features list, testimonials, FAQ, blog, or footer. No social links, no contact address beyond the .example pill, and no second page. No search, no account area, no settings screen — the toggle switch and sound-wave mark are scene controls only and open nothing. No frequency or notification options in the form. No consent or cookie banner, popup, award badge, or chat widget of any kind.

## Build

Build one self-contained page with no external assets, fonts, or media. Layer it as: pale ground, background scene placeholder panel filling the viewport, full-screen blur overlay, then the card container with its header pill and card. Implement the four card states (resting, information, form, loading) with the sizes, copy, and controls specified above, cross-fading content on every change and animating the backdrop blur and header opacity with them. Wire the information button, join button, close button, confirm tick, Escape key, form validation with shake on failure, the loading square, and the disabled thanks state exactly as described. The sound-wave mark and toggle switch flip their own visual state only; they control no real audio or scene. The form posts to a .example address and discards its input.

## Verify

Check that the page never scrolls at wide or narrow widths; that the spinner shows first and the card settles in the lower-middle; that information, form, loading, and thanks states match the specified sizes and copy; that close and Escape always return to rest and clear the blur; that invalid submissions shake and valid ones pass through the loading square; that every timing matches §8A and nothing else moves; that only the seven palette hex values appear; that no real brand, domain, or contact detail appears anywhere; and that no consent banner or other overlay exists.
