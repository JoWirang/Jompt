---
title: Quiet Circuit
sourceUrl: https://beem.computer
siteType: Tech & SaaS
author: tole
tags: pre-launch, waitlist, manifesto, minimal, dark
---

# Quiet Circuit

## Role

You are a front-end developer building Quiet Circuit, a fictional pre-launch page for a computer that has not been released yet. This is not a product site in the usual sense: there is no hero image, no feature list, no pricing, no specifications, no testimonials, no navigation menu, and no footer columns. The whole experience is a single black screen holding three things — a small centred wordmark near the top, a short five-paragraph manifesto centred in the viewport, and two quiet links, "Enquiries" and "Waitlist", centred near the bottom. A second screen, the waitlist, repeats the same top and bottom bars and centres one large email entry field with a join control beneath it. Build both screens, stacked as two full-height sections in one page so each can be reviewed in turn, and add nothing beyond this specification.

## Goal

One self-contained page that feels like a held breath: pure black, thin white type, generous emptiness, and a slow, staged reveal in which the manifesto arrives first, the top and bottom bars follow about a second later, and the wordmark then crossfades from text into a small logo mark. The restraint is the design. Every element earns its place, nothing decorative is added, and the only action offered anywhere is joining the waitlist or sending an enquiry. Motion is exact where it was measured in rendered capture; where a duration was not recorded, the element rests in its final readable state or changes plainly. Load nothing external, play no audio, and submit nothing.

## Rules

- Use only the fictional name Quiet Circuit and the copy written in this prompt. No real brand, product, company, or person name appears anywhere.
- The manifesto below is original fictional copy written for this prompt. Use it as written; do not substitute any other manifesto text.
- All links point to in-page anchors or to addresses ending in .example. The enquiries address is hello@quietcircuit.example.
- The email field and join control are static and inert: no form element, no submission, no validation, no success message, and no address is ever sent anywhere.
- Placeholder media carry a short label naming what belongs there, for example "Placeholder: Quiet Circuit logo mark".
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for link hover, for the join control's reveal, or for switching between the two screens.
- Respect reduced-motion preferences: when reduced motion is requested, show the manifesto, bars, wordmark, and waitlist panel fully visible and settled at once, with no fades, no rise, and no crossfade.
- No banner, popup, newsletter prompt, award badge, chat widget, or consent or cookie banner of any kind appears anywhere on the page.
- The page must remain fully readable with scripting disabled: every element is present in its final visible state in the markup, and any entrance animation is an enhancement layered on top, never a gate on reading.

# Replica Specification

## §1 Palette and type

Measured interface colours, at most seven values, used exactly as listed:

- #000 — the page ground, pure black, and the solid end of both bar gradients.
- #fff — primary text: wordmark, manifesto, links, and the email field text.
- #9ca3af — muted mid-grey: the email field's bottom border and its hint text.
- #3d3d3d — a dark grey reserved for hairline details and the resting edge of inert controls.
- #111111 — a near-black panel tone, barely lifted from the ground, for the waitlist entry area if a surface is needed at all.
- #e5e7eb — a pale grey for any secondary text that must sit below white in emphasis.
- #333 — a mid-dark grey for disabled-looking or de-emphasised marks.

Most colour on the reference page is declared in functional notation rather than hex, and the visible result is simply black, white, and one muted grey; do not add accent colours, brand colours, or coloured states of any kind. The top bar fades from black at its top edge to transparent at its bottom edge, and the bottom bar fades from transparent at its top edge to black at its bottom edge, so the centred text sits in uninterrupted darkness with no visible panel boundaries. There are no shadows, no glows, and no borders except the single bottom border under the email field.

Typography by character only, never by name. No webfont is loaded; text uses a generic system sans-serif stack at the lightest weight, around weight 100, throughout — wordmark, manifesto, links, and email field alike. The wordmark and the bottom links are small, around twenty pixels for the wordmark. The manifesto paragraphs are larger, stepping up one size on wider screens, centred, with generous line height and small gaps between paragraphs. The email field is very large thin type, the single biggest text on either screen. Letterforms are plain and unadorned; nothing is set in a serif, a display face, italics, or bold. Corners are square everywhere; nothing on the page is rounded, pill-shaped, or card-like.

## Screen one — the manifesto

A single full-viewport black screen with no scrollable content below it and no heading element. Three layers, in order:

1. A fixed top bar spanning the full width, with generous vertical padding of about forty pixels, a black-to-transparent gradient, and the lowercase wordmark "quiet circuit" centred in small thin white type. The wordmark begins as text; after the entrance sequence it crossfades into a small centred logo mark, represented here by a placeholder panel labelled "Placeholder: Quiet Circuit logo mark", sized to sit in the same centred position without shifting the bar.
2. A full-viewport centred region holding a narrow text column, at most about thirty-two rem wide, centred both horizontally and vertically, with side padding that grows on wider screens. Inside it, five centred manifesto paragraphs in thin white type, separated by small gaps, with this exact fictional copy:
   - "We are building a computer that asks for less of you."
   - "No badges. No feeds. No small red numbers counting your attention."
   - "A machine should wait quietly until it is needed, then do one thing well and return to silence."
   - "Quiet Circuit is our attempt at that machine: present when called, absent when not."
   - "It is not ready yet. When it is, the people on the list will hear first."
3. A fixed bottom bar spanning the full width, with about forty pixels of vertical padding, a transparent-to-black gradient, and two links centred side by side as a pair with a modest gap between them: "Enquiries", pointing to hello@quietcircuit.example, and "Waitlist", pointing to the waitlist section anchor. Both are small thin white text with no underline, no button chrome, and no icons.

Nothing else is on the screen: no scroll indicator, no date, no copyright line, no social marks, no imagery besides the logo placeholder, and no call to action beyond the two links.

## Screen two — the waitlist

A second full-height black section repeating the same fixed-feeling top wordmark bar and bottom link bar, so the two screens read as two pages of one site. On this screen the "Waitlist" link is shown at half opacity to mark the current page, while "Enquiries" remains full white. The wordmark here rests in its final logo-mark state, again as the labelled placeholder.

Centred in the viewport is one entry panel, narrow like the manifesto column. It holds a single large thin-weight email field spanning the panel width: no box, no background fill, no side or top borders, only a mid-grey bottom border in #9ca3af, with the hint text "Email" in the same muted grey at the same large size. Beneath the field, with clear space above it, sits the join control labelled "Join Waitlist" in small thin white type. On the reference page this control is served invisible and revealed at runtime; the reveal timing was not recorded, so in this build it simply rests visible and inert. There is no form element, the field accepts typing visually but submits nothing, and pressing the join control does nothing — no confirmation, no error state, no spinner. No explanatory paragraph, privacy note, or counter of existing signups appears anywhere on the screen.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. Both a desktop capture at 1440 by 900 and a mobile capture at 390 by 844 were recorded; each caught exactly six started animations, all of them load-sequence transitions, on a page exactly one viewport tall with no errors in either capture. The sequence is staged, not simultaneous: the manifesto fades in while rising twenty pixels first; about 1.07 seconds later the top and bottom bars fade in together; about 1.4 seconds after that the wordmark text fades out; and about 0.3 seconds later the logo mark fades in over the same spot, completing a slow crossfade. Every measured transition runs 700 ms with no delay. Consent controls were never clicked in either capture and no consent element is built. The waitlist screen was not part of the rendered capture; its panel timing below comes from measured stylesheet values for that page. A handful of keyframe animations exist in the reference stylesheet but belong to classes absent from both served pages, so none of them is built. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Manifesto column | Fades in from opacity 0 while rising 20 px into place; transform and opacity transition together, first in the sequence | 700 ms | cubic-bezier(0, 0, 0.2, 1) |
| Page load, about 1.07 s after the manifesto starts | Fixed top wordmark bar | Fades in from opacity 0; gradient and wordmark arrive together | 700 ms | cubic-bezier(0, 0, 0.2, 1) |
| Page load, with the top bar | Fixed bottom link bar | Fades in from opacity 0; both links arrive together | 700 ms | cubic-bezier(0, 0, 0.2, 1) |
| Page load, about 1.4 s after the bars start | Wordmark text | Fades out from full opacity to 0, vacating the centred position | 700 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Page load, about 0.3 s after the wordmark text starts fading | Logo mark placeholder | Fades in from opacity 0 into the same centred position, completing the crossfade | 700 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Page load, waitlist screen | Waitlist entry panel | Email field and join control fade in together from opacity 0; measured stylesheet value, not rendered capture | 1000 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Pointer hover | Enquiries and Waitlist links | Subtle emphasis change only; no timed rule recorded, so apply an instant shade change with no transition declaration | not recorded | not recorded |
| Runtime, waitlist screen | Join control reveal | Served invisible and revealed at runtime on the reference page; timing not recorded, so the control rests visible in this build | not recorded | not recorded |
| Scroll | Either screen | Nothing further is revealed; each screen is exactly one viewport tall and scrolling shows no additional content | not recorded | not recorded |

## Responsive

Desktop at 1440 by 900 and mobile at 390 by 844 were both rendered and measured, and in both captures the page was exactly one viewport tall — 900 px and 844 px respectively — with the same six-transition entrance sequence and the same staged timing. The layout is a centred narrow column on black at every width, so it adapts by padding rather than rearrangement: measured breakpoint rules at 640 px, 768 px, and 1024 px widen the side padding and step the manifesto text up one size on wider screens. Beyond those measured rules and the two captured viewports, responsive behaviour is not verified, so choose conservative fluid behaviour: the column stays centred with a maximum width near thirty-two rem, side padding never lets text touch the screen edge, the top and bottom bars keep their centred contents and gradient fades, and the two bottom links stay side by side as a pair even at phone width. The email field keeps its very large thin type and full panel width on narrow screens, shrinking only enough to keep the hint text on one line. Nothing may scroll horizontally at 390 px wide, both links and the email field stay keyboard reachable with a visible focus outline, and the half-opacity current-page link on the waitlist screen remains legible.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No hero image, product render, photography, video, canvas artwork, or external media; the only visual mark is the labelled logo placeholder.
- No feature list, specifications, pricing, release date, countdown, testimonials, press quotes, blog, team, about section, or footer columns.
- No navigation menu, search, account, sign-in, or settings of any kind; the two bottom links are the entire navigation.
- No working form, submission, validation, confirmation, error state, or signup counter; the email field and join control rest inert.
- No accent colour, brand colour, shadow, glow, rounded corner, card, or button chrome anywhere.
- No scrollable content, scroll indicator, back-to-top control, or scroll-triggered animation.
- No audio, autoplay, or sound of any kind.

## Build

One self-contained page with semantic landmarks: a header for the top wordmark bar, a main region holding the manifesto section and the waitlist section as two full-height screens, and a footer for the bottom link bar, with the bars repeated in spirit on the second screen so each reads as its own page. Custom properties for the seven measured colours, transform and opacity for all movement, and the measured durations applied exactly: the manifesto fades and rises over 700 ms with cubic-bezier(0, 0, 0.2, 1); the top and bottom bars fade over 700 ms with the same curve, staged about 1.07 seconds behind the manifesto; the wordmark text fades out over 700 ms with cubic-bezier(0.4, 0, 0.2, 1) about 1.4 seconds after the bars; the logo placeholder fades in over 700 ms with the same curve about 0.3 seconds later; and the waitlist panel fades over 1000 ms with cubic-bezier(0.4, 0, 0.2, 1). Staging may be expressed as animation delays derived from those measured start offsets, but every element must end fully visible, and with scripting disabled or reduced motion requested the page rests complete and readable. Link hover is an instant shade with no transition. The email field is a bare input with no form element around it, and the join control is an inert labelled button.

## Verify

Check the finished page against this prompt: a pure black first screen exactly one viewport tall with a small lowercase "quiet circuit" wordmark centred in a gradient top bar, five centred thin-weight manifesto paragraphs in a narrow column using the exact fictional copy above, and "Enquiries" and "Waitlist" centred as a pair in a gradient bottom bar; the entrance running in the measured order — manifesto fading and rising 20 px over 700 ms, bars fading over 700 ms about 1.07 seconds later, wordmark text fading out over 700 ms about 1.4 seconds after the bars, logo placeholder fading in over 700 ms about 0.3 seconds after that; a second full-height waitlist screen with the same bars, the "Waitlist" link at half opacity, one very large email field with only a #9ca3af bottom border and "Email" hint text, and an inert "Join Waitlist" control beneath it, the panel fading in over 1000 ms; only the seven measured colours used, thin system sans type throughout, square corners, and no accent colour anywhere; at 390 px wide nothing scrolls horizontally and both screens remain one viewport tall; no real brand name, no address other than .example, no form or submission, no consent banner, no extra sections, and reduced-motion mode showing everything settled at once.
