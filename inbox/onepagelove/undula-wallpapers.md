---
title: Undula — Colourful Wallpaper Collection
sourceUrl: https://hector.me/wavey
siteType: E-commerce
author: tole
tags: wallpapers, product-page, colourful, minimal, digital-download
---

# Undula — Colourful Wallpaper Collection

## Role

You are a front-end developer building a single, polished product page for a small independent digital-goods studio. The page sells one downloadable wallpaper collection. It must feel like a quiet gallery wrapped around a single purchase decision: a slim navigation bar, a large slowly cross-fading artwork stage, a short product statement, one price, one buy button, a compatibility note, a row of sibling collections, and a small footer. Nothing else competes for attention. The craft is in restraint — generous whitespace, small precise type, pill-shaped controls, soft layered shadows, and artwork that does all the talking.

## Goal

Build a responsive one-page storefront for "Undula", a fictional set of eye-catching wallpapers in four colourful themes for desktop and mobile screens. A visitor should understand within seconds what the collection is, see the artwork cycling gently through its themes, read three short technical badges, and reach a single buy button carrying a small price pill. Below the fold, the page cross-sells four sibling collections from the same maker and closes with a one-line footer. A checkout dialog and a "retrieve previous purchases" flow exist as secondary layers, opened from the page, never as separate pages.

## Rules

- Fictional everything: the brand "Undula", the maker handle "@marlowe makes" written as @marlowemakes, sibling collections, prices, and all copy in this specification are invented. Do not substitute any real brand, person, product, or price.
- Contact and account links use .example addresses only, for example support@undula.example and https://undula.example/retrieve. Never use a real domain.
- All artwork is represented by clearly labelled placeholder boxes (for example "Placeholder: Undula theme artwork, coral and violet waves"). Do not hotlink, embed, or imitate any real image. Each placeholder keeps the exact aspect ratio and corner radius specified so layout can be judged without assets.
- Colour values given as hex in §1 are the only hex values allowed in the build; every other colour is described in words and should be mixed from those anchors plus black, white, and transparency.
- Type is described by character only. Use a clean neo-grotesque sans with tabular figures for prices; do not name or load any proprietary typeface.
- Motion timings in §8A are measured values. Use them as written; do not invent additional durations. Where the table says "not recorded", choose a calm default and do not claim it matches anything.
- Never render a cookie or consent banner of any kind.
- The page must work with JavaScript disabled as a static product sheet: navigation, artwork placeholder, statement, price, and sibling cards all visible; only the cross-fade, dialog, and hover refinements may depend on script.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, the artwork stops cross-fading, the rotating badge mark stops, and transitions collapse to instant state changes.
- Both a light and a dark appearance are required, following the visitor's system preference, with the artwork stage identical in both.

# Replica Specification

## §1 Palette and type

Measured anchor colours (the only hex values in this build):

- Ink near-black for dark surfaces and primary text on light: #121317
- Raised dark panel / dark-mode card surface: #21252b
- Deepest dark backdrop behind artwork: #181a1f
- Pale cool paper for the light background: #f4f6f7
- Hairline border grey on light: #e3e8ea
- Midnight blue-black used inside one artwork theme: #0c0e1b

Everything else is derived: secondary text is the ink colour at roughly half opacity on light and white at roughly three-quarter opacity on dark; hover states deepen text from half to three-quarter opacity; pill borders are ink or white at about one-quarter opacity; shadows are soft black at low opacity layered in three depths (a low resting shadow, a mid shadow for artwork cards, and a high shadow for the floating buy bar and dialog). The artwork itself is saturated and varied — coral, violet, teal, amber, magenta, and deep blue gradients in flowing wave bands — and is the only place strong colour appears. Interface chrome stays monochrome so the artwork reads as the product.

Type: one neo-grotesque sans family throughout, variable weight. The collection name is set large and medium-weight with tight tracking in the hero statement area; navigation and body copy are small (around 14px), sibling-card titles are around 18px, captions and badges are 12–14px. Line height is relaxed for the one-sentence product statement and tight for stacked label pairs. Prices use tabular figures inside small pills. No serif, no display face, no letterspaced uppercase eyebrows — hierarchy comes from size, weight, and opacity alone.

Layout rhythm: a centred column with a maximum content width, side padding that grows slightly on wider screens, sections separated by large vertical gaps, and every interactive element fully rounded or softly rounded (small radius on artwork cards, full pill radius on buttons and badges). Borders are hairlines; depth comes from shadow, not outlines.

## §2 Top navigation bar

A slim bar, about 64px tall, spans the top. On the left, a maker block: a small round avatar placeholder (24px circle, hairline border) beside two stacked lines — "Wallpapers" at 14px, and beneath it "By @marlowemakes" at 12px with the handle in medium weight. The whole block is one link to the collection index; on hover its opacity rises from three-quarter to full.

In the centre or right of the bar sits a row of five sibling-collection links, each a text label with horizontal padding, full bar height, and a bottom hairline border that is transparent at rest. The current collection's label is full-strength ink (white in dark mode) with a visible half-opacity underline border; the other four labels sit at half opacity and, on hover, deepen in colour and reveal a quarter-opacity underline. Colour changes transition smoothly (see §8A). On narrow screens the maker block may shrink to avatar plus one line and the link row scrolls horizontally without wrapping; labels never truncate mid-word.

At the far right of the bar, a compact buy button: a dark pill (ink background, white text on light mode; inverted on dark) reading "Buy Undula" with a small outlined price pill inside it showing "$3". The collection name inside the button is hidden on very narrow screens, leaving "Buy" plus the price pill. On hover the background deepens to pure black; on press the button nudges down by one pixel. This button opens the checkout dialog described in §5.

## §3 Artwork stage

The hero is the artwork itself. A large rounded rectangle, centred, with a mid-depth soft shadow and an inner hairline highlight, displays the collection's themes as full-bleed placeholder panels stacked on top of each other. Four themes cross-fade in a slow endless loop: each theme holds, then dissolves into the next. The measured loop for a four-theme set runs on a long cycle (see §8A for the dissolve timings by set size); the dissolve is a pure opacity cross-fade with no scale, slide, or blur. Behind the panels sits the deepest dark backdrop colour so no white flash appears between themes.

Each theme placeholder is labelled inside its box in small text, for example "Placeholder: Undula theme one — coral and magenta wave bands" through theme four, so a reviewer can tell the panels apart even though the boxes are flat. In a finished build these become the real gradient artwork; in this replica they remain labelled boxes with representative flat colour washes in the described hues.

Beneath or overlaid at the stage's lower edge, a row of small progress indicators — one slim segment per theme — fills in step with the cross-fade, showing which theme is on stage and how far through its hold the loop has progressed. Segments are white at low opacity with the active fill at full white; they are indicators only, not buttons, and carry no labels.

A circular badge mark, roughly 198px across, overlaps the stage area as a decorative rotating emblem: a ring of small text or wave glyphs around the collection initial, turning very slowly and continuously, only when reduced motion is not preferred. It is clipped by a soft circular mask, sits above the artwork with pointer events disabled, and never obscures the buy controls. Its rotation period is 40000ms, linear and infinite, observed in rendered capture on both desktop and mobile viewports — a slow, barely perceptible turn.

While artwork is still loading, the stage shows a centred small line of muted text, "Loading wallpapers…", on the dark backdrop, pulsing on a 2000ms linear cycle (observed in rendered capture on both viewports); it is replaced by the first theme panel with a gentle fade once ready. This loading line must never be the only content if scripts fail — the first placeholder panel is present in the static markup.

## §4 Product statement and purchase block

Directly under the stage, centred: the collection name "Undula" as the page's single top-level heading, large and medium-weight. Beneath it, one sentence at a comfortable reading size, muted: "A set of eye-catching wallpapers in four colourful themes, for desktop and mobile." The sentence wraps to at most two lines on desktop and stays centred at every width.

Below the sentence, a row of three small technical badges separated by centred dots, in muted 14px text: "Wide-gamut colour", "High resolution", and "Dynamic". The badges are plain text with dot separators, not pills, and do not link anywhere.

Then the primary purchase control: a wide pill button, about 44–48px tall, dark ink background with white text (inverted in dark mode), containing a small price pill on the left showing "$3" in muted tones and the label "Buy Undula Collection" — with the collection name dropping out on narrow screens so it reads "Buy Collection". The button carries the high-depth shadow, deepens to black on hover, and nudges down one pixel when pressed. It opens the checkout dialog in §5; it never navigates away.

Under the button, a quiet text link with a small magnifier-style glyph: "Retrieve previous purchases", linking to https://undula.example/retrieve. It is muted at rest and deepens on hover. This is the only secondary action on the page.

## §5 Checkout dialog and retrieve flow

Activating either buy button opens a modal dialog over a dimmed page. The dialog panel is a centred card, softly rounded, high shadow, light surface in both modes (a light-theme island even in dark mode), containing: a small price pill and the line "Buy Undula Collection", a single email field with the placeholder "you@undula.example", a full-width dark submit button, and a small square close button with a "✕" glyph in the corner. A back chevron button appears when the dialog moves to a second step (for example payment details), returning to the email step.

The dialog enters with a quick scale-and-fade: from slightly smaller and transparent to full size and opaque, with a spring settle (timing in §8A); it leaves by reversing. The backdrop fades in behind it. While open, the page behind does not scroll, focus is trapped in the dialog, the email field is focused first, and Escape or the close button dismisses it, returning focus to the buy button that opened it.

Email validation is inline and forgiving: an invalid address on submit or blur shows a small red message under the field, "Please enter a valid email address", and no request is sent. During a simulated submission the submit button shows a small pulsing dot indicator and is disabled; a failure shows a short red line, "Something went wrong. Please try again." In this replica the submission is stubbed — it must not send anything anywhere; show the states only. The retrieve flow is a plain link out to the .example address and is not built as a page here.

## §6 Compatibility note

Below the purchase block, a centred paragraph of small muted text, at most a few lines, explaining platform requirements in fictional terms: "The Undula companion app requires the latest desktop operating system; desktop installer packages require the previous two major releases or later, and dynamic wallpapers require a much older release or later." Keep it one paragraph, no list, no icons, no links. It sits quietly between the purchase block and the sibling collections, separated by generous whitespace rather than rules or boxes.

## §7 More collections and footer

A section headed "More wallpaper series" with a sub-line "Made by @marlowemakes", both centred, the heading medium-weight and the sub-line muted. Beneath, four sibling collection cards in a row on desktop, wrapping to two-by-two and then one column as width shrinks. Each card is a link composed of: an artwork placeholder box exactly 180×110px, softly rounded, black-backed, mid shadow, with an inner hairline highlight and a centred label such as "Placeholder: sibling artwork"; then below it, centred within the same 180px width, the collection name at 18px and a one-line muted caption at 14px.

The four fictional siblings and captions are: "Solace — Eight editions of a dynamic wallpaper"; "Brume — Modern takes on a classic wallpaper"; "Tindra — Desktop wallpapers colour-matched to your machine"; "Quatorze — Wallpapers inspired by a flagship phone". Card artwork does not animate at rest; on hover the card's shadow deepens slightly and the title stays put — no lift, no zoom, no tilt. Each card links to a .example address such as https://undula.example/collections/solace.

The footer is a single centred muted line: "Wallpapers © 2026 Marlowe Makes · All rights reserved", followed by the collection name as a small wordmark link back to the top. No footer navigation, no social icons in the footer itself. (Share actions, if included at all, belong near the purchase block as two small round icon buttons with generic glyphs linking to .example share addresses; they are optional and must not distract from the buy button.)

## §8A Motion Table

Evidence note: rendered CDP capture completed on 24 Dec 2026 at desktop (1440×900) and mobile (390×844) viewports, with no capture errors on either; both viewports are therefore verified as rendering, though exact pixel layout was not visually inspected. Genuine started animation events (excluding one loading-pulse artifact per viewport; no consent, banner, or spinner artifacts were present): desktop 244 of 382 raw events, mobile 90 of 177 raw events. The capture clicked nothing — no allowlisted click or gate targets were found on either viewport — so dialog-open, submit, and press behaviour below remains script-literal or stylesheet evidence only and was not observed rendered. Hover transitions were recorded on desktop only; none were recorded on mobile. Timings marked "CDP capture" were measured rendered; stylesheet and script-literal timings are labelled as such; anything not measured is marked "not recorded" and must not be presented as observed behaviour.

| Trigger | Element | Effect | Duration / timing | Evidence |
|---|---|---|---|---|
| Page load / loop | Artwork theme panels | Opacity cross-fade dissolve between stacked themes, infinite loop | Observed rendered as a two-panel set: 8000ms linear, infinite, second panel delayed 4000ms, on both viewports. Measured stylesheet loops: 8000ms for a two-panel set, 24000ms for six-, eight-, and sixteen-panel sets; exact four-panel cycle for this fictional set not recorded | CDP capture (both viewports) + measured CSS |
| Loop | Progress segments under the stage | Segment fill advances in step with the dissolve, infinite | Observed 8000ms linear, infinite, both segments, on both viewports; same cycle as the dissolve it tracks (8000ms / 24000ms by set size in the stylesheet) | CDP capture (both viewports) + measured CSS |
| Loop | Single-panel quick dissolve variant | Faster opacity dissolve, infinite | 6000ms | Measured CSS |
| Entrance | Small badge / pop-in element | Bounce-in scale entrance, ease-out, forwards fill | 500ms ease-out | Measured CSS |
| Hover / state change | Navigation labels, buttons, links, selector buttons | Colour, background, border-bottom, box-shadow, opacity, and translate transitions | 150ms cubic-bezier(0.4, 0, 0.2, 1) observed repeatedly on desktop; no hover transitions recorded on mobile. Stylesheet variants at 200ms, 300ms, 500ms, and 1000ms for slower fades; one 500ms transition delay on a colour change | CDP capture (desktop) + measured CSS |
| Artwork ready / entrance | Theme panel container, artwork backdrop spans, badge row, statement text | Fade from transparent to opaque (and reverse on exit) | 400ms ease-out, observed on both viewports | CDP capture (both viewports) + script literal |
| Page entrance | Staggered content blocks; small capitalised label | Staggered fade/scale-in blocks; label rises and fades | Blocks 400ms with 200ms, 300ms, and 400ms delays and one 500ms block, cubic-bezier(0.4, 0, 0.2, 1); label 200ms ease-out; observed on both viewports | CDP capture (both viewports) |
| Artwork overlay | Clock-style time overlay inside the artwork placeholder | Fade in over the artwork | 800ms cubic-bezier(0.4, 0, 0.2, 1), observed on both viewports | CDP capture (both viewports) |
| Loading | Small muted loading line on the stage | Gentle opacity pulse while artwork loads | 2000ms linear cycle, observed on both viewports (excluded from the genuine-event count as a loader artifact) | CDP capture (both viewports) |
| Dialog open / close | Checkout dialog panel | Scale from 0.9 to 1 with fade; spring on scale | 200ms tween; spring stiffness 1000, damping 80. Not observed rendered — the capture found no allowlisted click target and clicked nothing | Script literal (not observed) |
| Dialog step change | Dialog inner content | Cross-fade between steps | 400ms tween | Script literal |
| Submitting | Small dot in submit button | Pulsing / ping indicator while busy | not recorded | Script literal (presence only) |
| Ambient | Circular badge mark over the stage | Slow continuous rotation, motion-safe only | 40000ms linear, infinite, observed on both viewports | CDP capture (both viewports) |
| Press | Buy buttons | One-pixel downward nudge while active | not recorded | Measured CSS class behaviour |
| Scroll | Content blocks during the scroll pass | Entrance fades re-observed during stepwise scrolling; no distinct scroll-trigger timing isolated | 400ms ease-out entrance fades (see above); a separate scroll-reveal duration is not recorded | CDP capture (both viewports), trigger not isolated |
| Hover | Sibling cards | Shadow deepening only; no transform | not recorded for the cards themselves; desktop hover did record 150ms background/box-shadow transitions on selector buttons (see hover row) | Measured CSS class behaviour + CDP capture (desktop, selector buttons) |

Easing: the default transition curve is cubic-bezier(0.4, 0, 0.2, 1) as observed rendered; entrance fades are ease-out; the dissolve, progress, loading pulse, and badge rotation are linear; the bounce-in entrance is ease-out; dialog scale uses the spring values above. Do not add parallax, scroll-jacking, marquees, cursor followers, or page-transition effects — none are recorded for this page.

## Responsive

Rendered capture completed without errors at desktop 1440×900 and mobile 390×844 on 24 Dec 2026, so both viewports are verified as rendering; exact pixel layout was not visually inspected, and intermediate widths were not rendered, so treat exact pixel behaviour at other widths as specified intent from the stylesheet's own breakpoints and utility classes, not observation. Breakpoints present in the measured stylesheet: 480px, 40rem, 48rem, 64rem, 80rem, and 96rem, plus hover-capable and coarse-pointer media queries and reduced-motion queries in both directions.

- Wide desktop (1440×900 class): centred column, full navigation row visible, artwork stage at its largest, four sibling cards in one row, buy button shows the full "Buy Undula Collection" label.
- Small laptop / tablet (around 768–1024px): stage and column shrink proportionally with side padding; sibling cards wrap to two per row; navigation labels keep full height with slightly tighter padding.
- Mobile (390×844 class): maker block condenses, collection links may scroll horizontally, the collection name drops out of both buy buttons leaving "Buy" plus the price pill, the statement wraps to several centred lines, badges may wrap, sibling cards stack in one centred column at their fixed 180px width, and the checkout dialog becomes a near-full-width sheet with comfortable touch targets (minimum 44px). Touch-specific styling removes the price pill's border and adjusts its contrast on coarse pointers.
- Dark mode follows the system at every width; the dialog remains a light island.

What is not verified: exact stage height ratios at intermediate widths, whether the badge mark overlaps the statement on short viewports, and horizontal-scroll behaviour of the navigation row on the narrowest screens. Build defensively so none of these can overlap the purchase controls.

## What does not exist

- No cookie or consent banner, and no privacy-preference dialog.
- No shopping cart, quantity picker, discount field, or multi-product checkout — one collection, one price, one button.
- No account system, login, or library page; only the retrieve-purchases link.
- No gallery grid, lightbox, zoom, or per-theme detail pages; the four themes exist only as the cross-fading stage.
- No reviews, ratings, testimonials, FAQ, feature comparison table, or press logos.
- No blog, newsletter signup, or social feed.
- No search, filtering, sorting, or category navigation beyond the five collection links.
- No video, audio, canvas scene, or WebGL; artwork motion is opacity cross-fade only.
- No sticky purchase bar beyond the navigation buy button; nothing follows the scroll.
- No pricing tiers — the single fictional price is $3 everywhere it appears.

## Build

Build one static page with a small amount of script for the cross-fade loop, progress segments, dialog, and form states. Structure: navigation bar, main column (artwork stage, statement, badges, purchase block, retrieve link, compatibility note, sibling collections), footer, and the dialog as a final overlay element. Use semantic landmarks, a single top-level heading for the collection name, real buttons for both buy controls and dialog controls, and real links for navigation, retrieve, and sibling cards. Placeholder artwork boxes carry visible labels and an accessible name describing the intended artwork; decorative elements (progress segments, badge mark) are hidden from assistive technology. Colour tokens come only from §1 anchors plus black, white, and opacity mixes. Dark mode is a media-query variant of the same tokens, not a separate theme file. The cross-fade must pause when the tab is hidden and must not run at all under reduced-motion; the first theme is visible without script. Form submission is stubbed locally with the busy and error states from §5 and sends nothing. All links point to .example addresses; the only email shown anywhere is on an .example domain.

## Verify

- Open at desktop and mobile widths in light and dark mode: navigation, stage, statement, badges, buy button with $3 pill, retrieve link, compatibility note, four sibling cards at 180×110px, and the one-line footer are all present, centred, and unobstructed; no horizontal scrollbar appears.
- Watch the stage for one full cycle: themes cross-fade by opacity only, progress segments advance in step, and there is no white flash between panels. Enable reduced motion and confirm the stage is static and the badge mark does not rotate.
- Hover every navigation label and button: colour and underline changes are smooth at the §8A durations; the current collection stays full-strength; buy buttons deepen and nudge one pixel on press.
- Open the checkout dialog from both buy buttons: it scales and fades in with the spring settle, traps focus, focuses the email field, closes on Escape and on the close button, and returns focus to the opener. Submit an invalid email and see the inline message; submit a valid .example email and see the busy dot state with no network request.
- Disable scripts and reload: the full product sheet, first artwork placeholder, price, and sibling cards remain readable and the page makes sense as a static sheet.
- Search the built files: no hex values outside the §1 anchors, no real brand or person names, no non-.example email or link, no cookie banner markup, and no placeholder box without a label.
- Confirm timings in the built stylesheet and script match §8A exactly where recorded, and that nothing marked "not recorded" is described anywhere as measured.
