---
title: Lumenveil Suites
sourceUrl: https://www.glowguide.com/
siteType: Health & Wellness
author: tole
tags: invitation-gate, access-code, dark-landing, serif-headline, video-card
---

# Lumenveil Suites

## Role

You are a front-end developer building a single-screen, invitation-gated landing page for Lumenveil Suites, a fictional private treatment studio. The whole page is one quiet gate: a slim header, a left column with a nomination message and two inert entry panels, a square treatment-film card on the right, and a slim footer. There is no navigation, no second page, and nothing beyond the gate. Every name, line of copy, and contact address in this prompt is invented for this build. The two entry panels look like forms but never submit anything: no access code is checked, no email address is sent, and no invitation is requested.

## Goal

One self-contained page that feels like a sealed envelope from an expensive clinic: a near-black ground with a faint warm glow behind the main content, warm off-white text, muted lavender accents, a pale cream primary button, and dark translucent fields. A very large elegant serif headline carries the page, set partly in italic, while small wide-spaced uppercase labels and typewriter-style field text give it the air of a printed invitation card. Motion is almost absent: only two short measured transitions exist, and everything else rests still. The film card is a labelled placeholder panel with an inert circular play button; nothing plays and no audio exists.

## Rules

- Use only the fictional studio name, copy, and contact address written in this prompt. Never substitute a real clinic, product, or person.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including gradients, borders, shadows, and placeholder fills. Any other tone is described in words and mixed from the measured colours at partial opacity.
- The access-code and email panels are inert. Render them as labelled field groups with buttons that do nothing: no form submission, no validation message, no success state, and no network request of any kind.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, change state plainly or rest still; never invent a timing for the page load, the film, field focus, or the footer link.
- Respect reduced-motion preferences by removing both recorded transitions.
- All links point to in-page anchors or to addresses ending in .example. The footer contact address is hello@lumenveil.example.
- The film card is a labelled placeholder, for example "Placeholder: square film of a calm facial treatment in a dim treatment room". It never loads, plays, or shows native controls.
- No banner, popup, chat widget, award badge, or consent notice of any kind appears anywhere on the page, in any language.
- Add nothing beyond this specification: no pricing, no treatment menu, no testimonials, no booking calendar, no login, and no view of anything past the gate.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Near-black #0e0d0b: the page ground and the darkest part of the film card.
- Warm charcoal #1a1815: the raised panel tone behind the main content and inside the fields.
- Warm off-white #fcf5f2: the headline, body text, and the wordmark.
- Pale cream #faf3e7: the primary Continue button ground and the play-button disc.
- Muted lavender #cbc1ed: the eyebrow line, the short dash before it, the invitation label, and the focused-field border.
- Warm taupe #b9b0a3: secondary text, the request line, and the footer.
- Grey-brown #625f5d: field borders, divider lines, and placeholder text.

A faint warm glow behind the main content is described in words only: mix pale cream at very low opacity over the near-black ground, strongest behind the headline column and fading to nothing at the edges. The request button's hover tint and the film card's inner shading are likewise opacity mixes of the colours above, never new hex values. Corners are gently rounded: about ten pixels on fields and buttons, slightly more on the film card, and a full circle for the play button. Borders are hairlines in grey-brown; there are no drop shadows worth naming, only the soft glow.

Typography by character only, never by name. The headline is a very large, elegant, high-contrast serif, fluidly sized between a large mobile size and a poster size on desktop, with tight leading; its second part is set in italic across two or three lines. The eyebrow, field label, invitation label, film tag, and time label are small, wide-spaced, uppercase, typewriter-style text. Body and instruction lines are a plain, neutral sans-serif at a modest reading size. Text inside the two fields, including their placeholder examples, is typewriter-style with wide letter spacing, so a typed code looks stamped rather than typed. Buttons use the plain sans at a small size. Nothing else is set in the serif face.

## Header

A slim top bar, roughly sixty-eight pixels tall on desktop, spans the full width over the near-black ground, separated from the main content by a faint grey-brown hairline. On the left sits the wordmark "Lumenveil" in warm off-white, rendered as text at a modest height, with no logo image loaded. On the right, aligned with the wordmark, is the invitation label "By Invitation" in small wide-spaced uppercase typewriter-style text in muted lavender. There is no menu, no navigation link, and no button in the header. The header does not stick, shrink, or change on scroll, because the page is a single screen that barely scrolls at all; no header motion was recorded.

## Nomination intro

The main area is a two-column grid with generous side padding: the nomination column takes the wider share and the film card column is capped at a narrower width, with a wide gap between them. The nomination column opens with an eyebrow line: a short horizontal dash in muted lavender, then the words "A nomination has arrived" in small wide-spaced uppercase typewriter-style lavender text. Below it, the headline reads "Congratulations!" on its own line in upright serif, followed by an italic serif block reading "You have been put forward to apply for Lumenveil Suites." across two or three lines. Under the headline, an instruction line in plain sans warm off-white reads "Enter your access code to read more and begin your application." The spacing is airy and editorial, with the headline dominating the left half of the screen. No entrance animation was recorded for any of this; every line rests in its final position on load. The copy in this section is invented for this build to fill the same roles the structure calls for.

## Access-code panel

Below the instruction line sits the access-code panel: a small wide-spaced uppercase typewriter-style label reading "Access code", then a row pairing a wide dark field with a pale cream button. The field is a dark translucent rectangle with a grey-brown hairline border and gently rounded corners, about fifty-two pixels tall, holding typewriter-style placeholder text in the format "XXXX-XXXX" with extra-wide letter spacing. The button beside it, the same height, is solid pale cream with dark text reading "Continue" followed by a small rightward arrow. The panel is inert: typing is allowed to look natural, but pressing the button or the Enter key submits nothing, checks nothing, and shows no message. Focusing the field turns its border muted lavender; no transition duration was recorded for that change, so it happens plainly. Hovering the button shifts its background to a near-identical pale cream over a measured 150 ms ease, so subtle that it is barely perceptible; keep it that subtle or omit the visible shift while keeping the timing.

## Request panel

A thin grey-brown divider line separates the access-code panel from the request panel below. The request panel opens with a line in warm taupe plain sans reading "No code yet? Leave an email address and ask for one." Below it, a second field-and-button row mirrors the first at a slightly shorter height: a dark field with the placeholder example "you@lumenveil.example" in wide-spaced typewriter style, and an outlined button reading "Request code" in smaller sans text, its ground transparent or faintly warm-tinted against the near-black page. This panel is equally inert: no address is collected, sent, or confirmed, and no thank-you state exists. Hovering the request button warms its background tint and turns its border lavender; only the background change is transitioned, over the same measured 150 ms ease, while the border change is instant. Field focus again turns the border lavender with no recorded duration.

## Film card

The right column holds one square card, aspect ratio one-to-one, capped at a moderate width, with gently rounded corners and a very dark ground. Inside it, a labelled placeholder panel stands in for a short square film of a facial treatment: "Placeholder: square film of a calm facial treatment in a dim treatment room". Centred over the card is a large circular play button, roughly ninety-three pixels across, a pale cream disc with a dark triangular play glyph. A small tag in the bottom-left corner of the card reads "The Suite" in tiny wide-spaced uppercase typewriter-style text on a small dark chip, and a matching time label in the bottom-right corner reads "0:00". The card is the only imagery on the page besides the wordmark. Nothing plays: the placeholder never becomes a video, the play button is inert, and no sound exists. In rendered capture the play button's opacity transition of 200 ms ease was confirmed as it faded when playback began on the reference page; in this build the button simply rests visible, and if a builder chooses to fade it on click, that fade must use exactly 200 ms ease and reveal nothing behind it but the same placeholder.

## Footer

A slim bottom bar mirrors the header, roughly sixty-eight pixels tall, separated from the main content by a faint hairline. On the left is the contact link hello@lumenveil.example in small warm taupe sans text, pointing to that .example address. On the right is a small copyright line reading "© 2026 Lumenveil Suites" in the same muted tone. Hovering the contact link lightens its colour toward pale cream; no transition duration was recorded, so the change is plain. There are no social links, legal links, or newsletter entry in the footer.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Delay | Easing | Keyframes / notes | Status |
|---|---|---|---|---|---|---|---|
| Hover | Continue and Request code buttons | Background colour shifts to a near-identical pale cream or faint warm tint | 150 ms | 0 ms | ease | Confirmed repeatedly in rendered capture at both captured sizes; the shift is barely perceptible and the request button's border change is instant | Rendered |
| Playback start | Circular play button | Opacity fades out as the film begins | 200 ms | 0 ms | ease | Confirmed in rendered capture at both captured sizes; in this build the button rests visible and any optional fade on click uses exactly this timing | Rendered |
| Load | Whole gate screen | Rests in final position | not recorded | not recorded | not recorded | No intro, loader, fade, or rise was observed | Not recorded |
| Load | Film card | Still labelled placeholder; nothing plays | not recorded | not recorded | not recorded | No playback timing is built; the card never becomes a video | Not built as video |
| Focus | Access-code and email fields | Border turns muted lavender | not recorded | not recorded | not recorded | Colour change observed in the stylesheet with no transition declaration | Not recorded |
| Hover | Footer contact link | Colour lightens toward pale cream | not recorded | not recorded | not recorded | No transition declaration recorded | Not recorded |
| Click | Continue and Request code buttons | Nothing happens | not recorded | not recorded | not recorded | Panels are inert by design; no submission, validation, or confirmation state | Inert |

Inspection-only values that must not be built: a slow infinite spin, a short fade-in, and a one-second spinner defined in stylesheets for other pages and components that do not appear on this gate screen, plus small utility transition durations attached to classes absent from this page. Do not add a spinner, a rotating stamp, or a page fade, and do not borrow those values for any element above.

## Responsive

Two viewport sizes were captured for this specification: a desktop size of 1440 by 900 and a mobile size of 390 by 844, and the stylesheet's own breakpoints were measured. At the desktop size the layout is as described: header and footer bars, two columns with the nomination and panels on the left and the square film card on the right, the whole gate fitting roughly one screen. Below a measured breakpoint near 1080 pixels wide, the two columns collapse into a single stacked column, nomination first and film card after; below a measured breakpoint near 680 pixels, the header and footer bars shorten slightly. At the captured mobile size the page is that single stacked column and scrolls vertically, with the field-and-button rows keeping comfortable tap heights and the film card spanning the column width. Claim nothing about intermediate or tablet layouts beyond simple fluid stacking between the captured sizes, which is a build convenience rather than an observation.

## What does not exist

- No view beyond the gate: no application form, treatment menu, pricing, booking, account area, or member content of any kind.
- No working access-code check, email collection, invitation request, validation message, or confirmation state; both panels are inert.
- No navigation menu, second page, blog, careers page, or press section.
- No playing video, audio, native media controls, loader, intro sequence, or scroll-jacking.
- No banner, popup, chat widget, award badge, countdown, or consent notice in any language.
- No testimonials, statistics, team portraits, social links, or newsletter form.
- No real clinic, brand, person, email address, or copy from any existing site; everything is fictional and written for this build.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no scripts loaded from elsewhere, and no network calls of any kind. Use generic font stacks chosen by character — an elegant high-contrast serif for the headline, a plain sans for body and buttons, and a typewriter-style monospace for labels and field text. Draw the dash, divider lines, play triangle, and tag chip with plain shapes and borders. The film card and wordmark are text and labelled placeholder only, using the seven measured colours at full or partial opacity. The two button background transitions use exactly 150 ms ease, and the optional play-button fade, if built at all, uses exactly 200 ms ease; everything marked not recorded changes state plainly or rests still. Both panels must be incapable of submitting: use no form element, or a form whose submission is fully prevented with no feedback. Links point only to in-page anchors or .example addresses. The page must remain fully readable with motion disabled.

## Verify

- Check that the only hex values anywhere in the build are the seven listed in the palette section.
- Check that both buttons transition their background over exactly 150 ms ease, that any play-button fade uses exactly 200 ms ease, and that no other invented durations exist anywhere.
- Check that pressing either button, pressing Enter in either field, and clicking the play button all do nothing observable: no submission, no message, no playback, no navigation.
- Check that no banner, popup, menu, second page, video, audio, loader, or chat widget exists in the build.
- Check that every name, line of copy, and the contact address are the fictional ones written in this prompt, and that the only email addresses end in .example.
- Check the layout at 1440 by 900 and at 390 by 844, including the single-column stack and shortened header and footer at narrow widths, and make no claim about any other size.
- Check that the film placeholder carries its descriptive label and that the page reads coherently with the placeholder unfilled.
