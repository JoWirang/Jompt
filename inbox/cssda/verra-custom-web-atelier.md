---
title: Verra — Custom Web Atelier
sourceUrl: https://www.viziom.si/
siteType: Portfolio & Agency
author: tole
tags: webgl-portfolio, black-and-red, custom-cursor, one-person-studio, overlay-panels
---

# Verra — Custom Web Atelier

## Role

You are a front-end developer building a one-page homepage for Verra, a fictional one-person studio that designs and builds custom web experiences for clients who value quality. This is not a conventional scrolling marketing page with stacked sections and a footer. It is a single full-viewport stage: a black ground, a real-time 3D scene occupying the whole screen, a fixed header floating over it, an entry gate asking whether to enter with or without sound, and a small set of full-screen overlay panels — About, Services, Selected work and Contact — that open over the scene and close back to it. The visitor's main job is to look, move the pointer, and open one of the two header actions. Everything else is restraint: very little copy, no pricing, no blog, no team grid, no testimonial carousel, no newsletter form, no chat widget, no second page, and no visible footer. Every project name, person and address in this prompt is invented, every link is an in-page action or a .example address that goes nowhere, and the 3D scene is represented by a labelled placeholder panel with a subtle animated treatment, never by external imagery.

## Goal

One self-contained page that feels like a dark gallery room with a single object in it. Pure black and pure white do almost all the work; one signal red marks the interactive edges — the ring of the custom cursor, the small uppercase kickers under the header actions, focus outlines and active states. Type is a humanist grotesque sans for statements and a monospace for labels, kickers and the Back control. The native cursor is hidden on fine pointers and replaced by a small white dot inside a thin red ring that follows the pointer. The header is centred on a wordmark, flanked left by a services action and right by a contact action, each with a duplicated rolling label and a red monospace kicker beneath it. Motion is quiet and exact: the header fades in, the cursor ring resizes, labels roll, panels replace the stage, and the scene itself drifts. Every timing in §8A comes from rendered capture or measured stylesheet values; anything not recorded there rests settled. Load nothing external and play no audio.

## Rules

- Use only the fictional studio name, person, project names, copy and contact details in this prompt. No real brand, client, person, address or product name appears anywhere.
- Keep the palette to the five measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills; tints and shades are expressed with opacity over those values.
- Type is described by character only. Do not name or load any proprietary font; use a generic humanist grotesque sans stack, with a generic monospace only where specified.
- Motion must follow §8A exactly. Anything not listed is not recorded and must rest settled — no invented fades, parallax or reveals beyond the table.
- Respect reduced-motion preferences: show everything settled at once, stop the scene drift and the label roll, restore the native cursor, and open and close panels instantly.
- All links point to in-page anchors or addresses ending in .example. The contact address is hello@verra.example.
- The 3D scene and any project imagery are labelled placeholder panels, for example "Placeholder: real-time 3D scene, dark sculptural form turning slowly over black".
- No banner, popup, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Keep the four selected-work projects and the three services consistent wherever they repeat, including inside the overlay panels.
- The page is one stage with overlays, not a long scroll. Do not add a footer, a pricing table, a process timeline or a statistics row to fill space.

# Replica Specification

## §1 Palette and type

Measured colours, and only these five hex values:

- Black #000000: the page ground, the scene's void, panel grounds and the header's top gradient.
- White #ffffff: primary text, the wordmark, the cursor dot and hairlines at low opacity.
- Signal red #dd0009: the cursor ring, header kickers, focus outlines and active or pressed accents.
- Bright red #ff1a22: the hotter red reserved for emphasis and hover intensity on red elements.
- Off-white #f7f7f7: the softest light surface, used sparingly for panel text blocks that must sit a step below pure white.

No other colour appears: no link blue, no success green, no grey ramp. Secondary text is white at reduced opacity; hairlines are white at very low opacity; shadows, where they exist at all, are black at low opacity with large blur. The only gradient is black fading to transparent beneath the header so the wordmark stays legible over the scene.

Typography by character: a humanist grotesque sans with open apertures carries the statements, the header actions and panel body copy, mostly at regular weight (400) with medium (500) for emphasis; bold grotesque is rare and never used for shouting. Header actions sit at about 18 px with a 1.15 line-height. A monospace with a slightly technical, squared character carries every kicker, label and control: header kickers at about 12 px, bold, uppercase, line-height 1.2, in signal red; the Back control at about 14 px, bold, uppercase, letterspaced about 0.08em, in white. Panel headings scale fluidly and stay tight-tracked; body copy stays near 16–18 px with generous leading. Hierarchy comes from size, case and the red-versus-white contrast, never from colour variety.

Layout character: one fixed full-viewport stage with no visible scrollbar and no page scroll in the resting state. The header is fixed across the top with 60 px padding on wide screens, its three elements spread left, centre and right, each side action about 250 px wide. Panels, when open, cover the stage. Corners are square everywhere except the cursor, which is a perfect circle; there are no cards with rounded corners, no pill buttons and no drop-shadowed boxes. Favour emptiness: the scene and the black around it are the design.

## Custom cursor

On devices with a fine pointer the native cursor is hidden everywhere on the page and replaced by a two-part custom cursor that follows the pointer: a solid white dot 8 px across, centred on the pointer, inside a thin ring 36 px across with a 2 px signal-red border. The whole cursor layer is fixed, ignores pointer events itself, sits above everything else, and fades in and out as the pointer enters and leaves the window (timings in §8A). The ring smoothly resizes when the pointer is over an interactive element (timing in §8A); the dot does not change. On coarse pointers — touch screens — the custom cursor does not appear and the native behaviour is untouched. The cursor is decorative: it never blocks a click, never carries a label, and disappears entirely under reduced-motion preferences.

## Fixed header

The header is fixed across the top of the stage, full width, above the scene and below the cursor, with a black-to-transparent gradient about 200 px tall behind it. It starts invisible and fades in once the page is ready (timing in §8A). Three elements sit in a row. On the left, a button about 250 px wide, left-aligned: its main label reads "Custom Web Experiences" in 18 px grotesque, duplicated in a clipped rolling stack so the label can roll vertically on hover, and beneath it a red monospace kicker reads "Designed. Developed. Optimized." Pressing it opens the Services panel. In the centre, the wordmark "VERRA" as a wide, low logotype about 161 px by 24 px, non-interactive, with the Back control hidden beneath it until a panel is open. On the right, a mirror button about 250 px wide, right-aligned: label "Get in Touch" in the same rolling stack, red monospace kicker "I work globally." beneath it. Pressing it opens the Contact panel. Both side buttons show a 1 px signal-red focus outline offset by 6 px when reached by keyboard. There is no navigation menu, no hamburger, no language switcher and no search.

## Entry gate — with or without sound

Before the stage settles, an entry gate covers the black ground: the wordmark near the top centre and, low on the screen, two buttons side by side on desktop — "Enter with sound" on the left and "Enter without sound" on the right — stacked vertically on narrow screens. Choosing either dismisses the gate and reveals the stage and header; the choice only sets whether ambient sound would play, and in this build no audio actually plays either way. After entry, a small sound indicator remains: four thin equalizer bars animating in a staggered loop beside two softly pulsing dots (timings in §8A), signalling the sound state without a label. The gate itself fades as it leaves (timings in §8A). There is no skip link beyond the two choices, no age check and no form.

## The stage — 3D scene

The resting page is the scene. A real-time 3D composition fills the entire viewport over the black ground: a dark sculptural form with restrained red and white highlights, turning and drifting slowly, reacting subtly to pointer movement. Represent it as a full-bleed labelled placeholder panel — "Placeholder: real-time 3D scene, dark sculptural form turning slowly over black, faint red rim light" — with a slow, subtle animated treatment so the stage feels alive without imagery: a gentle scale or position drift and a soft light shift, nothing that reads as a video. No headline is printed over the scene, no call to action sits in the middle of the screen, and no scroll cue is shown. The header actions and the scene are the whole invitation. If the scene cannot run, the black ground, header and panels still form a complete page.

## About panel

Opening About replaces the stage with a full-screen black panel. A small red monospace kicker reads "About". The statement, in large grotesque, reads: "Mara Voss builds custom web experiences for people that value quality. You work with her, not a chain of accounts — a modern framework when it has to feel like a product, a content system when you need to own the content, real-time 3D when a flat page is not the point." Nothing else is in this panel: no portrait photograph, no biography timeline, no list of awards, no client logos. A Back control returns to the stage. The emptiness around the statement is deliberate; set it with wide margins and let the black do the framing.

## Services panel

The Services panel, opened from the left header action, is a full-screen black panel headed by a red monospace kicker "Services" and exactly three service lines, each a short grotesque statement separated by hairlines of white at low opacity:

1. "Custom framework sites and interactive 3D — product showcases, campaign sites, interactive storytelling."
2. "Custom content-system themes with structured fields and smooth motion — not a plugin pile."
3. "Real-time 3D scenes that stay smooth, with motion that does not hitch."

There are exactly three services, no icons beside them, no pricing attached to any of them, and no call to action inside the panel beyond Back. Keep the wording identical wherever the services are summarised.

## Selected work panel

The Selected work panel lists exactly four fictional projects as large grotesque names in a column, each name a link to a .example address: "Northlight Club", "Pine & Post", "The Meridian Rooms" and "Table Nine". Each row may carry a small red monospace index or year label, but no thumbnail grid, no case-study text and no metrics. Hovering a name intensifies it — white at full opacity with the red accent appearing — using only the timings in §8A; anything beyond that rests settled. There is no fifth project, no archive link and no filter.

## Contact panel

The Contact panel, opened from the right header action, is a full-screen black panel headed by a red monospace kicker "Contact". It shows a plain fictional address block in grotesque: "VERRA, Mara VOSS, studio" on the first line, "14 Foundry Lane" on the second, "2000 Northfield" on the third, then the email link hello@verra.example and a telephone link +000 40 000 000, both inert .example-style destinations that go nowhere real. One short line above or below the block reads "I work globally." There is no contact form, no booking widget, no map and no social-media row. Back returns to the stage.

## Back control and panel behaviour

Whenever a panel is open, a Back control appears centred beneath the wordmark: monospace, bold, uppercase, about 14 px, letterspaced about 0.08em, white, reading simply "Back". Pressing it closes the panel and returns to the resting stage, and the control hides again. Only one panel is open at a time; opening a second panel replaces the first. Panels cover the scene but the header, wordmark and cursor remain visible above them. Escape closes an open panel as well. Panel changes use only the timings in §8A; if a transition is not recorded there, the change is instant and settled.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page ready | Fixed header | Opacity from 0 to 1 | 500 ms | ease-out |
| Pointer enters/leaves window | Custom cursor layer | Visibility and opacity fade | 150 ms visibility, 400 ms opacity | ease |
| Pointer over interactive element | Cursor ring | Width, height and border resize | 200 ms | ease |
| Hover | Button label | Label slides right in two phases | 200 ms, then 300 ms after 200 ms delay | linear |
| Hover | Button background layers | Pseudo-element layers sweep across | 300 ms (second layer resets in 10 ms after 300 ms delay) | cubic-bezier(0.7, 0, 0.2, 1) |
| Hover | Button label | Colour shifts | 300 ms after 100 ms delay | ease-out |
| Enter choice pressed | Entry gate | Gate and its layers fade out | 600 ms gate, 500 ms layers | ease-out |
| Enter choice pressed | Header and side layers | Opacity from 0 to 1 | 500 ms | ease-out |
| Idle after entry | Sound indicator dots | Two dots pulse in a loop | 1500 ms, infinite | linear |
| Idle after entry | Equalizer bars | Four bars bounce alternately, staggered | 500 ms, infinite alternate, delays 0/300/600/900 ms | linear |
| Press header action / Back | Overlay panel | Panel replaces stage, or stage returns | not recorded | not recorded |
| Idle / pointer move | 3D scene placeholder | Slow drift and light shift | not recorded | not recorded |
| Hover | Selected-work name | Opacity and red accent intensify | not recorded | not recorded |

Measured easing curves available to the page, to be used only where a row above names a duration: a strong ease-out curve cubic-bezier(0.8, 0, 0, 1), a softer curve cubic-bezier(0.43, 0.195, 0.02, 1), and cubic-bezier(0.5, 0, 0, 1). No loader, spinner or scroll-triggered reveal was recorded; the only looping keyframes are the sound-indicator pulse and equalizer bars above; do not invent one. Anything not in this table is not recorded and must rest settled.

## Responsive

At viewport widths of 1024 px and below, the header padding tightens to 35 px at the top with 3 rem side gutters, the two side action buttons are hidden, and the Back control becomes the visible centred control whenever a panel is open; the wordmark stays centred. At 700 px and below the wordmark shrinks to about 120 px wide with automatic height. Panels keep their wide margins but stack their lines in a single column with smaller fluid type, and the selected-work names remain a single column. On coarse pointers the custom cursor is removed and the native cursor behaviour returns. The stage remains one full viewport at every size; it never becomes a long scrolling page. Exact panel layouts at intermediate widths were not recorded beyond these breakpoints, so keep them as the same single-column composition scaled down rather than inventing new arrangements.

## What does not exist

No footer. No pricing table or rate card. No blog, journal or news index. No team grid, portrait or biography timeline. No testimonial, quote or client-logo wall. No statistics row, counter or award badge. No newsletter form, contact form, booking widget or map. No chat widget, popup or banner of any kind, and in particular no consent or cookie banner. No navigation menu, hamburger, search or language switcher. No social-media row. No second page: About, Services, Selected work and Contact are overlays on the one stage, and every outbound link is a .example address that goes nowhere.

## Build

Build one self-contained page: a fixed full-viewport black stage, the labelled 3D-scene placeholder filling it, the fixed header with its two rolling-label actions, centred wordmark and hidden Back control, the two-part custom cursor, and the four overlay panels (About, Services, Selected work, Contact) sharing one panel shell. Use semantic landmarks — header, main, section per panel, address for the contact block — with the side actions and Back as real buttons carrying clear aria labels ("Open services", "Open contact", "Back"). Keep the five measured hex values as the only colours, the grotesque-plus-monospace type pairing described by character, square corners everywhere except the cursor, and hairlines in white at low opacity. Wire panel open, close, replacement and Escape exactly as specified, restore the native cursor on coarse pointers and under reduced motion, and load nothing external.

## Verify

Check that the resting page shows only the black stage, scene placeholder, header and cursor, with no footer and no scroll. Confirm both header actions open their panels, Back and Escape close them, and only one panel is open at a time. Confirm the palette contains exactly the five hex values in §1 and no others, that every link ends in .example or is an in-page action, and that no real brand, person, project or address appears anywhere. Confirm the cursor dot and ring match their sizes and colours, the ring resizes over interactive elements, and the native cursor returns on touch and under reduced motion. Confirm every duration on the page appears in §8A and that everything else rests settled. Finally, resize through 1024 px and 700 px and confirm the header, wordmark and Back control behave as specified.
