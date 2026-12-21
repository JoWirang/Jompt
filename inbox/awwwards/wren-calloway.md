---
title: Wren Calloway
sourceUrl: https://peytonblock.work/
siteType: Portfolio
author: tole
tags: portfolio, minimal, personal, one-page, clock
---

# Wren Calloway

## Role

You are a front-end developer building a one-screen personal calling-card page for Wren Calloway, a fictional independent producer. The entire page is a blank white screen holding one small centred block of muted text: a name that acts as an email link, a role line, a location line, and a live clock whose seconds tick. There is no navigation, no imagery, no work list, no biography, no form, and no footer. The restraint is the design. Add nothing that is not specified here, however helpful it might seem — no menu, no social links, no portrait, no tagline beyond the lines given, and no decorative element of any kind.

## Goal

One self-contained page that reads like a printed card left in the middle of an empty room. A visitor should understand everything within two seconds: who this is, what they do, where they are based, what time it is where the page is being viewed, and how to reach them — by choosing the name. The page must hold that single centred block calmly at desktop and phone sizes, with generous white space on every side, and the only continuing movement is the clock advancing once per second.

## Rules

- Use only the fictional person, role, place, copy, and contact address written in this prompt. The one contact address is hello@wren-calloway.example, and the name line links to it.
- Keep the palette to the two measured hex values in the palette section. The white ground and the muted grey of the text are described in words; do not add further hex values to represent them.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- The live clock is a clock, not an animation: update its text once per second so the seconds visibly tick.
- Respect reduced-motion preferences: skip the opening fade entirely and show the settled block at once. The clock may keep ticking, because it is information rather than decoration, but it must not flash, pulse, or slide.
- All links point to the .example address above. There are no other links.
- There is no media on this page, so there are no placeholder boxes. Do not invent an image, avatar, logo, or background texture to fill the space.
- Do not add a cookie banner, consent notice, newsletter prompt, chat widget, or any other overlay furniture.

# Replica Specification

## §1 Palette and type

Measured colours, and only these two hex values:

- Charcoal #282828: the measured body text colour. It is the darkest thing on the page and is used sparingly; the visible block reads softer than this value because the type is small and the surrounding field is white.
- Selection grey #A2A2A2: the measured text-selection background, and nothing else. If a visitor selects the name or any other line, the highlight behind the selected text is this mid grey.

Everything else is described in words. The page ground is plain white, uninterrupted from edge to edge, with no gradient, panel, border, or shadow. The text of the block is a muted mid grey in appearance — quiet against the white, clearly legible, and identical in tone from line to line, so that no line shouts over the others. There is no accent colour anywhere: no coloured link, no coloured dot, no coloured rule, and no hover colour. If a state must be shown, show it with the charcoal and the greys already named.

Typography is by character only. One small, clean, neutral sans-serif serves the whole block: even stroke, open apertures, no display character, no condensed or extended cut, and no second family for contrast. All four lines share one size and one regular weight. The name is not a headline — it is the first of equals, distinguished only by being first and by being the link. There is no bold, no italic, no uppercase transformation, no letter-spaced label style, and no large display size anywhere. Line spacing is tight and even, so the four lines read as one compact paragraph-like block rather than four separate statements, while still keeping each line clearly on its own row. All lines are centre-aligned. Corners, radii, and shadows do not arise, because there are no boxes, buttons, cards, or panels to shape.

## The single screen

The page is exactly one screen tall with nothing below the fold. Scrolling reveals no further content at either captured size; the document height matches the viewport height. The block sits at the optical centre of the screen — horizontally centred, and vertically centred as a group, so that the white space above it and below it is roughly equal. The column is narrow: only as wide as its longest line needs, floating in the middle of a much larger white field. Nothing anchors to the corners or edges of the viewport. There is no header, no footer, no fixed element, and no element that stays behind while another moves. On load the screen starts blank white and the block arrives through the opening fade described in the motion table; after that, the composition is completely still except for the clock.

## The centred block

Four lines, centre-aligned, in this order, with even spacing between them:

1. "Wren Calloway" — the name, and the page's only link, pointing to hello@wren-calloway.example.
2. "Independent producer" — the role line.
3. "Based in Porto, working worldwide" — the location line.
4. The live clock line, showing the visitor's current time with ticking seconds, for example "14:03:27". The digits are live data, never fixed copy; format them as a plain twenty-four-hour time with two-digit hours, minutes, and seconds separated by colons.

No line carries a label, prefix, icon, or punctuation flourish. The name has no underline in its resting state and no visible link styling that would separate it from the lines beneath it; it reads as plain text until a visitor points at it or tabs to it. Keyboard focus on the name must still be visible through a clear focus outline in the charcoal tone, because invisibility is not an acceptable focus state, but the outline appears only on focus and adds no resting decoration. The role and location lines are ordinary text, not links, and choosing them does nothing. The clock line is ordinary text as well; it is not a button and does not pause, reset, or change format when chosen.

## Interaction and state

There is exactly one interactive element: the name link. Choosing it opens the visitor's mail client addressed to hello@wren-calloway.example. Hovering the centred text produces no obvious visual change — no colour shift, no underline sweep, no lift, no scaling — and the build adds no hover styling beyond the browser's ordinary pointer cursor over the link. There is no menu to open, no section to expand, no form to submit, no search, no sign-in, no theme toggle, and no state that persists between visits. Reloading the page simply replays the same quiet arrival: blank white, the opening fade, then the still block with the clock already ticking. Text selection is allowed and uses the measured selection grey. Nothing on the page traps the pointer, intercepts scrolling, or responds to scroll position, because there is nowhere to scroll to.

## §8A Motion Table

Rendered timings first. One animation was recorded rendered at both captured sizes: a single container fade on arrival. The clock tick was observed as behaviour, not as a stylesheet animation, and is listed separately so its one-second update is never mistaken for a measured animation duration. Hover and scroll produced no recorded animation at either size.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Arrival container covering the block | Opacity holds at full through the first part of the cycle, then falls to effectively zero, revealing the settled centred block beneath; the hold point sits at 62.5% of the cycle | 800 ms, no delay, one iteration, identical at desktop and mobile sizes | ease-in-out through the hold, ease on the final fall |
| Passage of time | Clock line at the foot of the block | Seconds digit advances once per second; this is a text update, not a stylesheet animation, and no animation duration was measured for it | not recorded as an animation; update the text every 1000 ms | not recorded |
| Hover | Name link and centred text | No obvious visual change; no hover animation recorded at either size | not recorded | not recorded |
| Scroll | Whole page | No scrolling content and no scroll-linked motion recorded at either size | not recorded | not recorded |
| Reload | Arrival container | The same blank start and container fade replay; no separate reload timing was measured | not recorded beyond the 800 ms load row above | not recorded beyond the load row above |

Build the arrival as a plain white covering layer over the already-placed block: it holds fully opaque for the first 62.5% of its 800 ms cycle, then fades to transparent by the end, and is removed or made inert so it can never block the name link once the fade completes. Do not fade the text itself up from grey, do not stagger the four lines, do not move the block while it appears, and do not extend the fade beyond the measured 800 ms in search of a slower, more dramatic arrival. Under reduced-motion preferences, omit the covering layer entirely and present the block immediately.

## Responsive

The same arrangement holds at both captured sizes: a desktop viewport of 1440 by 900 and a phone viewport of 390 by 844. At each size the block is a single narrow centre-aligned column at the centre of a white screen, the name line sits just above the vertical midpoint, the four lines keep their order and even spacing, the document does not scroll, and the arrival fade runs at the same measured 800 ms. Nothing reflows into columns, nothing is hidden on the smaller screen, no navigation appears or collapses, and the type does not change character between sizes. On narrow screens the longest line may wrap naturally if it must, staying centre-aligned, but the block must never touch the screen edges or lose its surrounding white space. Behaviour at sizes other than the two captured widths is not recorded; keep the centred single-column arrangement and let the white space absorb the difference rather than inventing breakpoints, side rails, or enlarged display type.

## What does not exist

No navigation, menu, header, or footer. No portrait, avatar, logo, monogram, photograph, illustration, icon, or background image. No portfolio grid, project list, case study, client list, testimonial, statistic, biography, services list, price, or call-to-action button. No social links and no second contact route. No form, input, search field, sign-in, or newsletter signup. No cookie banner or consent overlay. No second page: the name's mail link is the only way off the screen. No dark mode, theme toggle, language switcher, or sound. No hover effect, cursor effect, parallax, marquee, carousel, or scroll sequence. If an element is not named in this specification, it is not on the page.

## Build

Build one self-contained page with no external assets: no web fonts, no images, no libraries, and no network requests. Use a generic sans-serif stack, the two measured hex values, and word-described white and muted grey for everything else. Centre the four-line block with ordinary layout — a full-viewport flex or grid container placing one narrow centre-aligned column in the middle — and keep the document exactly one viewport tall with no scrollable overflow. The only script needed is the clock: read the visitor's local time, format it as two-digit hours, minutes, and seconds, write it into the clock line immediately on load, and update it every 1000 ms. The arrival fade is a single stylesheet animation on the covering layer at the measured values in the motion table, disabled under reduced-motion preferences. The name is a real link to hello@wren-calloway.example with a visible focus outline; the remaining lines are plain text. Set the page title to the fictional name. Keep the markup as small as the design: one container, four lines, one link, one clock element, and the covering layer.

## Verify

Check the finished page against this list before calling it done. At 1440 by 900 and at 390 by 844 the screen is plain white, the block is centred both ways, the four lines read name, role, location, and ticking clock in that order, and the page does not scroll. The name is the only link and points to hello@wren-calloway.example; tabbing to it shows a clear focus outline, while hovering it changes nothing visually. Selecting text shows the measured selection grey. On load the white covering layer holds, then fades within the measured 800 ms, and afterwards it never intercepts a click on the name; with reduced motion enabled the block is simply present. The clock shows the current local time on arrival and its seconds advance once per second without flashing or moving the lines around it. Only the two measured hex values appear in the stylesheet. There is no navigation, imagery, form, banner, footer, or second page anywhere in the build, and reloading reproduces the same quiet arrival.
