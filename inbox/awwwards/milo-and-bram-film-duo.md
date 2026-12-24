---
title: Milo & Bram — Director and Photographer Duo
sourceUrl: https://ethanandtom.com
siteType: Portfolio
author: tole
tags: portfolio, film, photography, minimal, dark
---

# Milo & Bram — Director and Photographer Duo

## Role

You are a front-end developer and interaction designer rebuilding a stark, full-screen portfolio for a fictional director-and-photographer duo. Treat the page as a single-screen application rather than a conventional scrolling document: several full-viewport views exist at once, only one is active, and switching views replaces the whole stage instead of navigating to a visibly different page layout. Your job is to reproduce the restraint of the reference experience — near-black ground, white type, tiny monospace-style labels, huge areas of moving imagery, and almost no decorative chrome — while inventing every name, project, client, credit, and line of copy.

## Goal

Build one self-contained page for “Milo & Bram”, a fictional directing and photography partnership based in Bristol. A visitor should be able to:

1. Land on a selected-works stage where one project fills the screen at a time, identified only by a bracketed number, a client or artist name, and a short title.
2. Switch between four views labelled Selects, Index, Photo, and Info from a fixed top bar that also carries a live clock.
3. Open the Index to scan a numbered list of forty-nine works.
4. Open a project to watch a placeholder film in a minimal player with play, time, mute, and fullscreen controls, then move to the next project.
5. Open Photo to browse a grid of stills spanning several years.
6. Open Info as a blurred overlay carrying a one-sentence biography, contact details, accolades, and representation, then close it and return to exactly where they were.

The result must feel like a screening room with a printed programme taped to the door: quiet, exact, and confident enough to let the imagery do all the talking.

## Rules

- Invent all content. Use only the fictional duo, fictional projects, fictional clients, and fictional credits specified here. Do not reuse any real artist, brand, label, agency, award, or person from the reference.
- Media are labelled placeholder boxes only. Every film still, photograph, poster frame, and portrait is a flat rectangle with a centred label such as `[ FILM STILL 16:9 — harbour at dawn ]`. Do not hotlink images or video, and do not generate photorealistic stand-ins.
- Keep the palette to the measured values in §1. No accent colour, no gradient brand wash, no coloured buttons. If an element needs emphasis, use scale, spacing, or opacity.
- Type is described by character, never by proprietary name. Use a neutral grotesque sans for titles and a light monospace for numbers, clocks, and metadata.
- All links are inert placeholders. Email uses a `.example` address, for example `hello@miloandbram.example`. Social and representation links point to `#` with descriptive text. Never link to a real domain.
- No cookie banner, consent dialog, newsletter popup, chat widget, or marketing overlay of any kind.
- Motion values come only from the Motion Table in §8A. Where the table says “not recorded”, choose a quiet default and do not present it as measured.
- The page must remain fully usable with a keyboard: view switches are real buttons or links, focus is visible, the Info overlay traps focus while open and returns focus to its trigger on close, and Escape closes it.
- Respect `prefers-reduced-motion` by removing fades and transforms while keeping every view reachable.

# Replica Specification

## §1 Palette and type

Measured colour is extremely spare. The homepage stylesheet contains only two distinct hex values across three occurrences, and the rest of the colour system is expressed as black and white with alpha. Reproduce exactly that economy:

- Near-black ground: `#010101` — page background, overlay tint base, and the colour behind every media placeholder.
- White: `#ffffff` — all primary text, hairlines at full strength, and icon strokes. The stylesheet writes this as the short hex `#fff` and as pure white rgb; either spelling is the same colour.
- Veil black: black at roughly one-fifth opacity, used as the tint of the blurred Info and About layers so imagery underneath stays faintly visible.
- Deep shade: black at roughly four-fifths opacity, reserved for the darkest scrim behind player controls.
- Hairline white: white at roughly one-fifth opacity for rules, dividers, and inactive metadata.
- Transparent black and transparent white appear only as gradient mask stops that feather the blurred overlays; they are not surface colours.

Do not introduce grey as a named surface. Secondary text is white at reduced opacity over the near-black ground, which produces the greys optically. Placeholder boxes may use a very slightly lifted near-black fill with a hairline white border so their edges read against the ground, but the fill must stay within the black family above.

Typography has two voices:

- Display and interface sans: a neutral, slightly tight grotesque in regular, medium, and semibold weights. Navigation labels, project titles, and the biography sentence use this voice. Navigation size is about 1.2rem with 1.6rem line height, semibold, and letter-spacing tightened by a hair. Body and list text sit near 1rem. Nothing is set in a serif, and nothing is italicised for effect.
- Metadata monospace: a light monospace for bracketed numbers such as `[12]`, the live clock, timecodes, percentages, and small captions. It should feel like a slate or a contact-sheet annotation, never like code.

Headline scale is achieved with viewport-relative sizing rather than a fixed ramp: the duo's name in the preloader and the project title on the stage grow with the window, while metadata stays small and fixed. Keep line height at or near 1 for large text so titles lock into compact blocks. Uppercase is used sparingly — view labels are title case, and only tiny captions may be tracked-out capitals.

## §2 Preloader

On first load a full-screen near-black preloader covers everything. At its centre sits the duo's wordmark as a tall, narrow stacked mark — render it as the two fictional names stacked vertically in large white grotesque type inside a labelled placeholder region, since the original mark is artwork. A soft blurred halo sits behind the mark, and a monospace percentage counter, beginning at `0%`, reports loading progress.

The preloader is a loading state, not content. It must dismiss itself once the stage is ready, must never block interaction for more than a few seconds even if placeholder media are instant, and must be skipped entirely for returning view switches inside the session. Its exit timing and easing were not recorded; use a plain opacity fade and do not claim a measured value. Exclude the preloader from any count of genuine interface motion. Screen readers should hear a polite “Loading” status and then the main heading; the percentage itself is decorative and hidden from assistive technology.

## §3 Fixed top bar

A slim fixed bar spans the top of every view, transparent over imagery, with white text and no background fill, border, or shadow. From left to right:

- The duo's wordmark as a compact text logo, linking back to the Selects view. It is small — the same visual weight as the navigation labels, not a hero lockup.
- The view switcher: `Selects / Index / Photo / Info`, separated by spaced slashes. Selects, Index, and Photo behave as view links; Info is a button that opens the overlay in §7. The active view is indicated by full opacity while inactive labels sit at reduced opacity; there is no underline pill or background chip.
- A live clock in monospace showing local time to the second with an AM/PM marker and a timezone abbreviation in parentheses, for example `09:48:23 AM (GMT)`. It updates once per second and is hidden from assistive technology so it does not chatter.
- The contact email `hello@miloandbram.example` as a plain text link at the far right on wide screens.

Navigation labels carry a measured opacity transition of 300 ms with the easing `cubic-bezier(0.39, 0.575, 0.565, 1)`, used for hover and active-state changes. On narrow screens the email drops out first, then the clock, so the four view labels and the wordmark always fit on one line without wrapping or a hamburger menu. The bar never gains a solid background on scroll, because the stage itself does not scroll in the Selects view.

## §4 Selects stage

The default view is a full-viewport stage, exactly one screen tall, with no page scroll. One project occupies the whole stage: a full-bleed placeholder film still labelled `[ FILM STILL 16:9 — project poster frame ]`, with the project identification set over it in white.

Each project header follows a strict formula: a monospace bracketed number such as `[7]`, then the client or artist name, then the project title, set as one or two tight lines of grotesque type. For example: `[7] The Paper Kites — Harbour Lights`. A small caption may add format or year, for example `Music film, 2025`. Nothing else competes: no synopsis, no call-to-action button, no progress dots.

The catalogue behind the stage contains forty-nine works, and the stage cycles or steps through them. Provide previous and next controls as large invisible click zones at the left and right edges plus visible monospace `(prev)` and `(next)` text controls in a corner, so the mechanism is discoverable without adding chrome. Arrow keys move between projects when the stage has focus. A counter in monospace, for example `07 / 49`, may sit in a corner; keep it small.

Invent the forty-nine entries in the same spirit — a mix of music films, fashion campaigns, sportswear spots, and charity films for fictional clients. Twelve fully written examples are enough to render, with the remainder generated from the same pattern so the count honestly reaches forty-nine:

1. `[1] The Paper Kites — Harbour Lights`
2. `[2] Atelier Voss — Winter Runway 004`
3. `[3] Brightpath Trust — Signal Check`
4. `[4] Atelier Voss — Winter Runway 005`
5. `[5] Keepsake Club — Museum Nights`
6. `[6] Northlight Social — Watch While`
7. `[7] Velvet Static — Glasshouse`
8. `[8] Kestrel Motors — City Coupe`
9. `[9] June Hartley — Father of Nine Hills`
10. `[10] Atelier Voss — Trail Runner 02`
11. `[11] Fell & Co. — Mountain Layers`
12. `[12] Marlowe Finch — Second Skin`

Clicking the stage media or the project title opens that project in the player view of §6. Hovering the title may raise its opacity or nudge an underline; the exact hover treatment beyond the navigation opacity transition was not recorded, so keep it to opacity only.

## §5 Index view

The Index replaces the stage with a full-screen list view headed `works [49]` in lowercase grotesque with the count in monospace brackets. Below the heading, all forty-nine projects appear as numbered rows using the same formula as the stage: bracketed monospace number, client or artist, then title. Rows are separated by hairline white rules at low opacity, with generous vertical padding and no thumbnails in the resting state.

Each row is a single link to the corresponding project. On hover or keyboard focus the row's text goes to full opacity and a small placeholder thumbnail may fade in at the row's right edge; the thumbnail reveal timing was not recorded, so either omit it or use the 600 ms opacity easing from §8A and label it as an implementation choice, not a measurement. The list scrolls internally within the viewport while the top bar stays fixed. Keep the row type at the same 1rem to 1.2rem scale as the navigation so the index reads like a printed programme rather than a dashboard table. There are no filters, search box, sort controls, or category chips.

## §6 Project player view

Opening a project shows a dedicated full-screen view. At the top, a project header repeats the bracketed number, client, and title, with a small progress or loading percentage in monospace while the placeholder “loads”. The centre is the film area: a large 16:9 placeholder box labelled `[ FILM 16:9 — project title ]`, letterboxed against the near-black ground.

Player controls are text-and-icon minimal, set in white over or directly beneath the film area:

- A `(play)` / `(pause)` text toggle in monospace parentheses at the left.
- A timecode readout `00:00:00` in monospace that advances while playing; since the media is a placeholder, simulate playback with a timer against a stated fictional duration, for example 3 minutes 24 seconds, and stop at the end.
- A `mute` text toggle.
- A `fullscreen` text toggle accompanied by a small corner-brackets icon. The icon's paths carry a measured transform transition of 600 ms with the easing `cubic-bezier(0.19, 1, 0.22, 1)`, scaling from a reduced size toward full on hover; reproduce that icon micro-interaction at exactly those values.

Beneath or beside the film, a gallery of stills from the project appears as placeholder boxes in a mixed layout: some full-width single-column frames and some two-column split pairs, each labelled with a short fictional caption such as `[ STILL — rooftop rehearsal ]`. This gallery scrolls while the header stays put.

At the end of the project, a “next project” block previews the following entry: the words `next project`, its bracketed number, client, and title, over a dimmed placeholder still, acting as one large link. Following it loads the next project in sequence, wrapping from `[49]` back to `[1]`. A close or back control returns to whichever view — Selects or Index — the visitor came from, preserving their place.

## §7 Photo view and Info overlay

The Photo view is a full-screen stills archive headed `Photographic works 2019—Present`. It presents a grid of placeholder photographs in mixed aspect ratios — portrait, landscape, and square — each labelled `[ PHOTO — caption ]` with a short fictional caption such as `harbour wall, dawn` or `backstage, winter tour`. The grid scrolls internally under the fixed top bar. There is no lightbox requirement; if you add one, it must follow the same near-black, white-text, text-control language as the player, and its motion is not recorded. A `Close` text control returns to Selects.

The Info overlay is the one piece of genuine rendered motion captured with certainty, so build it carefully. Activating `Info` in the top bar opens a fixed full-screen layer above the current view. Its backdrop is the veil-black tint with a backdrop blur, feathered by a vertical gradient mask so the blur strengthens toward one edge. The backdrop fades in with an opacity transition of 600 ms and easing `cubic-bezier(0.39, 0.575, 0.565, 1)`; in capture its sampled opacity rose from 0 toward roughly 0.89 during the transition. The overlay container itself carries a slower 1000 ms transition on all properties with the same easing in the stylesheet, so layer the two: container settles over 1000 ms while the blur veil's opacity runs at 600 ms.

Overlay content, in white grotesque with monospace metadata, arranged in loose columns with large empty space:

- A heading repeating `Photographic works 2019—Present` and a `Close` text button that dismisses the overlay.
- The biography sentence, set large: “Milo & Bram are a director and photographer duo based in Bristol, UK.” Keep it to one sentence; the restraint is the point.
- A Contact block: the label `Contact`, the email `hello@miloandbram.example`, and the social handle `@miloandbram` as an inert link.
- An Accolades block with one fictional line, for example `2024 Harbour Film Awards for Velvet Static — Glasshouse`.
- A Representation block listing fictional territories and partners, for example `UK / Europe — Northlight Films` and `North America — Field Office Pictures`, as inert text links.
- A credit line at the foot: `Design by Studio Fern` and `Code by A. Whitaker`, both fictional, set small.

The overlay must not navigate away, must return focus to the Info button on close, and must leave the underlying view exactly as it was, including which project the stage was showing.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is written as “not recorded” and must not be presented as measured. Loader and preloader behaviour is excluded from genuine interface motion. In rendered capture the desktop viewport produced zero animation events, while the mobile viewport produced five genuine events, all the same Info backdrop opacity transition firing across layered elements; the table reflects that asymmetry honestly rather than inventing desktop motion.

| Element / trigger | Property | Duration | Easing | Evidence |
|---|---|---|---|---|
| Info overlay backdrop, on opening Info | opacity 0 toward ~0.89 sampled | 600 ms | cubic-bezier(0.39, 0.575, 0.565, 1) | Rendered capture, mobile viewport, 5 events |
| Info overlay container | all properties | 1000 ms | cubic-bezier(0.39, 0.575, 0.565, 1) | Measured stylesheet |
| Top-bar links, slash separators, clock, Info button — hover and active state | opacity | 300 ms | cubic-bezier(0.39, 0.575, 0.565, 1) | Measured stylesheet |
| Fullscreen icon paths and rect, on hover | transform scale | 600 ms | cubic-bezier(0.19, 1, 0.22, 1) | Measured stylesheet |
| Script-driven view and stage reveals | transform / opacity | literals of 200, 400, 600, and 800 ms appear in script, most often 600 ms | a strong ease-out curve dominates the script literals, with a gentler ease-in for exits | Script literals only; not rendered in capture, exact element mapping not recorded |
| Preloader dismissal | opacity | not recorded | not recorded | Loader; excluded from genuine motion |
| Selects stage project change | not recorded | not recorded | not recorded | Desktop capture produced 0 events; do not invent |
| Index row hover thumbnail | opacity | not recorded | not recorded | Not observed |
| Photo grid entrance | not recorded | not recorded | not recorded | Not observed |
| Next-project block hover | not recorded | not recorded | not recorded | Not observed |
| Clock second tick | text update | 1000 ms interval | none | Behavioural; no easing applies |

No keyframe animations exist in the homepage stylesheet: every measured motion is a transition or script-driven. Do not add looping, pulsing, marquee, or parallax effects. If a reveal is needed for a view switch, use a 600 ms opacity fade with the cubic-bezier(0.39, 0.575, 0.565, 1) easing as an implementation choice consistent with the measured system, and keep it out of any claim about the reference.

## Responsive

Two viewports were captured: a desktop stage at 1440×900 and a mobile stage at 390×844. The desktop capture produced no animation events and the mobile capture produced the five Info backdrop events, so responsive motion claims rest on the mobile evidence plus the stylesheet. The stylesheet's single breakpoint family sits at a maximum width of 767 px, repeated throughout; below it, layout adapts rather than merely shrinking.

- At desktop width the top bar shows wordmark, view switcher, clock, and email on one line; the Selects stage is a single full-bleed frame; the project gallery mixes single-column and two-column split rows; the Info overlay spreads its blocks across loose columns.
- At mobile width the email and then the clock leave the top bar, the four view labels remain, project titles wrap to two or three tight lines over the still, the Index rows stay full-width with the number above or beside the title, the gallery collapses to a single column, and the Info overlay stacks its blocks vertically with the Close control reachable by thumb.
- Type scales with viewport width for the largest elements and stays fixed for metadata, so bracketed numbers and timecodes never become illegibly small.
- Touch targets for view labels, prev/next controls, and player toggles are at least 44 px tall on mobile even though the visible text is small.
- Views between the two captured sizes were not separately verified; the 767 px breakpoint is the only measured dividing line, so intermediate widths should follow the desktop layout fluidly rather than inventing extra breakpoints.

## What does not exist

- No hero headline, tagline, or marketing copy beyond the one-sentence biography in Info.
- No services list, pricing, process section, testimonials, client logo wall, or awards shelf beyond the single accolade line.
- No blog, news, journal, or case-study text pages; projects are films and stills, not articles.
- No search, filtering, sorting, or category navigation in the Index.
- No hamburger menu at any width; the four view labels are always visible.
- No footer in the conventional sense — credits live inside the Info overlay only.
- No social feed embeds, share buttons, or follow prompts beyond the plain handle in Info.
- No newsletter signup, contact form, booking widget, or chat.
- No cookie or consent banner, and no marketing popup.
- No colour accent, gradient branding, drop shadows, rounded cards, or pill buttons anywhere in the interface.
- No autoplay sound; the placeholder player starts paused and muted state is explicit.

## Build

Build a single page with four switchable full-viewport views — Selects, Index, Photo, and a project player — plus the Info overlay layered above any of them. Keep one active view at a time using hidden state and `aria-hidden` management so inactive views are neither visible nor focusable. The top bar and clock persist across views. Data for the forty-nine projects lives in one array of number, client, title, format, and year; Selects, Index, player, and next-project all read from that same array so counts and ordering can never disagree.

Use semantic landmarks: a header for the top bar, a main region whose labelled heading changes per view, a list for the Index rows, and a dialog role for the Info overlay. Placeholder media are figure elements with visible labels and descriptive alternative text. The simulated player uses a timer only while playing, pauses when the view changes, and never pretends to load real media. Everything must work from a single file with no external requests: no webfonts, no image hosts, no analytics. System font stacks chosen for character — a neutral grotesque stack and a light monospace stack — are the correct implementation.

## Verify

- Open the page: the preloader appears briefly, then the Selects stage fills the viewport with one project, its bracketed number, client, and title, and the top bar shows wordmark, four view labels, live clock, and email.
- Step through projects with the prev/next controls and arrow keys; the counter and header change together and wrap from 49 back to 1.
- Open Index: the heading reads `works [49]`, forty-nine numbered rows are present, and each row opens the matching project.
- In a project, press play and watch the timecode advance, pause it, toggle mute, hover the fullscreen icon and confirm its 600 ms scale transition, scroll the stills gallery, then follow next project and confirm the sequence advances.
- Open Info from two different views: the blurred veil fades in over 600 ms, content matches §7, Escape and Close both dismiss it, focus returns to the Info button, and the underlying view is unchanged.
- Resize to a narrow mobile width near 390 px: email and clock are gone, view labels remain on one line, gallery is single-column, and nothing overlaps the top bar.
- Check the palette with a colour picker: ground is `#010101`, text is `#ffffff`, and no other hue appears outside placeholder labels.
- Tab through the whole interface: every control is reachable, focus is visible, inactive views never receive focus, and the clock does not announce itself.
- Enable reduced motion: fades and the icon scale are removed while every view and control still works.
- Confirm there is no cookie banner, no external network request, no real brand or person named anywhere, and every email and link uses a `.example` address or an inert `#`.
