---
title: Velora Vale — Wedding Photographers
sourceUrl: https://www.ausrineweddings.com/
siteType: Portfolio
author: tole
tags: wedding-photography, fullscreen-video, minimal, portfolio, serif
---

# Velora Vale — Wedding Photographers

## Role

You are a senior front-end developer and interaction designer rebuilding a single, cinematic homepage for a fictional wedding-photography studio. Treat this document as the complete specification. Build exactly the one-screen experience described here: a full-viewport moving image, a centred wordmark, two quiet side labels, an automatic onward journey, and a slide-in enquiry form. Do not add marketing sections, pricing tables, testimonials, blog cards, footers, or any of the furniture of a conventional business website. The restraint is the design.

## Goal

Recreate the feeling of arriving at a darkened screening room where a wedding film is already playing. The visitor should understand, within a few seconds and without reading a paragraph, that this is a wedding photographer, that there is a gallery to enter on one side and an enquiry route on the other, and that doing nothing is also a valid choice because the page will presently carry them onward by itself. Every element earns its place; nothing competes with the imagery.

The fictional studio is called Velora Vale. All names, copy, imagery, and destinations in the build are placeholders for that fictional studio. Use `https://velora-vale.example/` for the home destination, `https://velora-vale.example/gallery` for the gallery destination, `https://velora-vale.example/inquire` for the enquiry destination, and `https://velora-vale.example/portfolios` for the all-portfolios destination. Never link to a real business.

## Rules

- Build one homepage only. The gallery, enquiry, and portfolio destinations are navigation targets, not pages you must design in full; where a target is needed for the prototype, a plain placeholder screen in the same visual language is enough.
- Use placeholder media only: a muted, looping, autoplaying wedding-film clip or, where video is unavailable, a full-bleed still photograph of a couple in soft light. Do not hot-link real photography.
- No cookie banner, consent bar, newsletter pop-up, chat widget, or promotional overlay of any kind.
- No scrolling on the homepage. The document is exactly one viewport tall, overflow is hidden, and the composition is centred in that fixed stage.
- Motion timings in §8A are measured values. Implement them as written; do not substitute generic fade durations.
- Anything marked "not recorded" must stay unspecified in the build rather than being invented. Choose the simplest behaviour that does not contradict the specification.
- Keep the wordmark as live text or a simple inline SVG you draw yourself. Do not trace or reproduce any real logo artwork.
- The page must remain usable with a keyboard and must respect a reduced-motion preference by removing the automatic onward journey.

# Replica Specification

## §1 Palette and type

### Palette

The visible design is almost entirely black, white, and the colours of the film itself, with one warm bronze reserved for the enquiry form. Measured values, homepage only:

| Role | Measured value | Where it is used |
| --- | --- | --- |
| Stage black | `#000000` | Page background, darkened nav text, mobile menu background |
| Paper white | `#ffffff` | Nav labels, wordmark, loading text, submit button |
| Veil black | `rgba(0,0,0,0.8)` | Loading overlay |
| Deep veil black | `rgba(0,0,0,0.9)` | Dark overlay variant |
| Soft white | `rgba(255,255,255,0.95)` | Light overlay variant |
| Bronze form wash | `rgba(143,116,65,0.9)` | Enquiry form background |

That is the whole palette. Do not introduce accent colours, gradients, drop shadows in colour, or tinted greys. The black overlay above the film sits at 0.6 opacity by default and lifts to 0 on the hover state described in §5, so the imagery itself supplies every other colour on screen. Form fields are transparent or white-on-bronze with white text and white placeholders; the submit button inverts to white with black text. Validation colours are not part of the visible homepage design and are not recorded; if you need an error state, use white text with an underline rather than a new hue.

### Type

One elegant, high-contrast serif family carries the entire interface, including the small navigation labels. There is no sans-serif anywhere in the visible design. The root font size steps down with viewport width: 22px above 1600px, 20px at or below 1600px, 18px at or below 1280px and at or below 1024px, and 14px at or below 767px. Line height at the root is 1.2, and common ligatures are enabled for body text while the body itself disables them for the interface labels — in practice, keep ligatures on for the large form heading and off for the tracked-out labels.

Interface labels are 12px, bold, uppercase, with 6px letter-spacing, and because tracking adds space after the final letter, labels are nudged with a matching 6px text indent or left margin so they appear optically centred. The mobile menu labels grow to 20px with the same 6px tracking. The form heading is a large serif line, centred, in a column half the viewport wide on desktop, widening at smaller breakpoints as described in §9. Field text and placeholders use the same serif; placeholder copy is sentence case, not uppercase, which is the one place the voice softens.

The wordmark is not set in the interface serif as plain text: it is a drawn, calligraphic-leaning serif logotype, wide and low, roughly six times as wide as it is tall. Recreate that proportion with your own lettering for "Velora Vale" rather than typing it in the UI font.

## §2 Stage and layout

The stage is `100vw` wide and 100% tall, positioned relative, with overflow hidden on both the root and the body. Nothing scrolls; there is no scrollbar, no scroll cue, and no content below the fold because there is no fold. Layers, back to front:

1. The film, absolutely positioned at the top-left, sized to cover the viewport while preserving a 16:9 frame. On a viewport taller than 16:9 the film is scaled by height and centred with negative margins so it always bleeds off both sides; on a wider viewport it is scaled by width and centred vertically. It never letterboxes and never leaves a black bar.
2. A still-image fallback layer beneath the film, used when video is unavailable or the viewport is at or below 1024px. The still covers the stage the same way.
3. The black veil, a full-stage layer above the film at 0.6 opacity.
4. The centred wordmark, above the veil, blended with `mix-blend-mode: overlay` so it sits inside the image rather than on top of it.
5. The side navigation, vertically centred, above everything except the form and indicators.
6. The enquiry form panel, the loading overlay, the continuing indicator, and the mobile toggle, in that ascending order of stacking.

There are no margins, gutters, cards, or containers to align. Every position is expressed as a percentage of the stage or a fixed offset from an edge, which is why the composition survives any aspect ratio unchanged.

## §3 The film and the veil

The film autoplays, loops, is muted, plays inline on mobile browsers, and shows no controls, poster frame text, or play button. It begins at opacity 0 and fades to full opacity over 5000ms once the page reports itself loaded, using `cubic-bezier(0.28, 0, 0.18, 1)`. That long, slow fade is the opening gesture of the site: the room lights do not snap on, they rise. The film also carries a transform transition of 2000ms with the same easing, used only for the gentle scale described in §5.

At or below 1024px, and whenever the browser cannot play the video, the film is hidden entirely and the still photograph takes its place as a full-bleed background. The veil remains above it at 0.6 opacity. Do not attempt to autoplay video on small screens to "improve" this; the still is the intended mobile experience.

The veil itself transitions opacity over 1500ms with `cubic-bezier(0.28, 0, 0.18, 1)`. It is pointer-transparent in effect — clicking anywhere on the stage is a navigation act, described in §6 — so it must never block the click.

## §4 The wordmark

The wordmark is centred both ways: positioned at 50% from the top and 50% from the left, then translated back by half its own width and height. Its width is 20% of the viewport on large screens. It carries `mix-blend-mode: overlay`, which makes the white lettering take on the luminance of the film behind it; over a bright frame it softens, over a dark frame it glows. Preserve that behaviour exactly — a flat white logo pasted over the film looks wrong.

The wordmark transitions opacity and transform together over 1000ms with `cubic-bezier(0.28, 0, 0.18, 1)`. When the visitor moves on to an interior state, it fades to opacity 0. On the homepage it simply rests at full opacity. It is not a link on the homepage; clicking it does the same thing as clicking anywhere else on the stage.

At or below 1024px in portrait orientation the wordmark widens to 30% of the viewport. At or below 767px in portrait it moves up to sit at 33.3% from the top and widens to 66.6% of the viewport, because the mobile menu toggle claims the bottom centre of the screen. In landscape phones it is 50% wide and stays centred. The veil stays at 0.6 opacity in all of these.

## §5 Side navigation and the hover state

Desktop navigation is two words. "Gallery" sits on the left, "Inquire" on the right. The nav bar itself is absolutely positioned across the full width, 40px tall, vertically centred at 50% of the stage height and translated up by half its height. It starts at opacity 0 and fades to opacity 1 over 1000ms with `cubic-bezier(1, 0, 0, 1)` when the page loads. That easing — a hard, almost mechanical curve — is the signature of every interface movement on the site, in contrast to the softer curve used for the film and veil.

Each label is 12px, bold, uppercase, tracked out by 6px, white, and 20% of the viewport wide. The left label's box begins at 20% from the left edge, is left-aligned, and has 30px of left padding; the right label mirrors it from the right. In other words the words float in from the edges toward the wordmark, leaving the outer fifths of the screen empty. Each label has a 1px white rule, 20px long, vertically centred on the text, sitting in the 30px padding gap: to the left of "Gallery", to the right of "Inquire". The rule begins with a max-width of 0 and grows to 20px; its transition is 1000ms with `cubic-bezier(1, 0, 0, 1)`. The labels themselves transition over 1000ms with the same easing and no delay.

Two further labels exist in the markup but are hidden on the homepage: a "Home" label on each side, set to opacity 0 with pointer events and visibility off, ready to replace Gallery and Inquire when the visitor is on an interior page; and an "All Portfolios" link, which is not displayed in the desktop nav at all. Build the hidden Home labels so the state change in §6 can swap them in, but do not show All Portfolios on desktop.

Hovering either label for 400ms puts the page into its hover state: the veil fades from 0.6 to 0 over its 1500ms transition, and the film scales to 1.1 over its 2000ms transform transition. The effect is that leaning toward a choice literally brightens and enlarges the wedding film, as if the room lights came up. Leaving the label removes the state and both properties ease back. The 400ms delay matters: a cursor merely crossing a label on its way elsewhere must not trigger the brightening.

Where the underlying imagery is bright, a darkened variant flips the left label, the right label, or both to black, including their rules. On the homepage the film is veiled, so the labels stay white; implement the darkened classes anyway so interior states can use them, but do not darken the homepage labels.

## §6 Navigation behaviour and the automatic journey

The labels are not ordinary links. Activating one records the destination state — gallery, inquire, or home — updates the address bar without a full page load, fetches the destination, and swaps it into the stage while the homepage layer slides away. The outgoing layer translates upward to −100% and the incoming layer arrives from 100% below; the page-layer transition is 1500ms with `cubic-bezier(1, 0, 0, 1)`. After 2000ms the old layer is removed from the document. A loading overlay (§7) covers the swap.

Clicking anywhere on the stage itself is equivalent to activating "Gallery". This includes clicking the wordmark and the film. There is no dead area on the homepage except the labels themselves, which go to their own destinations.

Most distinctively, the homepage does not wait forever. On viewports wider than 1024px, if the visitor does nothing, a "Continuing in: 3" indicator appears at the bottom centre after 11000ms, counts down once per second, and at 15000ms the page activates "Gallery" by itself. Moving the mouse resets this clock: activity clears the timers, and after 3000ms of stillness the 11000ms and 15000ms timers are armed again. Hovering a nav label also clears the timers. Resizing the window or the window losing focus clears them too. On viewports at or below 1024px the automatic journey does not run at all; the visitor taps when ready, and tapping the stage still means Gallery.

Implement the countdown honestly: the indicator shows 3, then 2, then 1, at one-second intervals, and the navigation fires as the count completes. If the visitor interacts at any point, the indicator hides and the whole sequence restarts from stillness. A visitor who prefers reduced motion must never be auto-navigated.

Keyboard support: the labels must be focusable and activatable with Enter or Space, with a visible focus indication that does not rely on colour alone — growing the 20px rule to full length on focus is in keeping with the design. Arrow keys belong to the gallery state and do nothing on the homepage; that behaviour is not recorded for the homepage and should not be invented.

## §7 Loading and continuing indicators

Two small pieces of text, both in the 12px bold uppercase 6px-tracked style, handle all feedback.

The loading overlay is fixed over the whole stage, background `rgba(0,0,0,0.8)`, opacity 0 and pointer-transparent when idle, transitioning opacity over 1000ms with `cubic-bezier(0.28, 0, 0.18, 1)`. Its word — "Loading" — is white, centred, and vertically centred. Behind the word sits a 300px black circle, fully round, centred both ways, so the text rests in a darker disc within the veil. Show the overlay while a destination is being fetched; hide it when the new layer is ready. There is no spinner, progress bar, or percentage in this overlay, and none should be added.

The continuing indicator is fixed at the bottom, full width, centred text, initially translated down by 100% of its height and at opacity 0, transitioning over 1000ms with `cubic-bezier(1, 0, 0, 1)`. When shown it rises to sit 30px from the bottom at full opacity — 60px from the bottom in the smaller-viewport variant. Its text reads "Continuing in: 3" with the numeral updating each second. The transform, opacity, and bottom offset all animate together over the same 1000ms. It never intercepts clicks.

## §8 The enquiry form

The form is a full-stage panel that lives off-canvas, translated 100% to the right, and slides in over 1000ms with `cubic-bezier(1, 0, 0, 1)` when the enquiry state calls for it. Its background is the bronze wash, `rgba(143,116,65,0.9)`, so the film ghosts through it slightly. It scrolls vertically if its content exceeds the stage; horizontally it never scrolls. Top padding is 15vw and bottom padding 10vw on desktop, text is centred, and the content column is the form heading followed by four fields and a submit button.

The heading reads "Send us a message." in the large serif, in a column 50% of the viewport wide with 10vw of horizontal padding, centred. Below it, stacked with line breaks rather than a grid:

- A text field with the placeholder "Your Name", required, maximum 400 characters.
- An email field with the placeholder "Your Email", required, validated as an email address, maximum 400 characters.
- A text field with the placeholder "Your Number", required, maximum 400 characters.
- A textarea of five rows with the placeholder "Your Message*" followed by a blank line and "*Please include dates, location, and other important details.", required, maximum 2000 characters.
- A submit button labelled "Send".

Fields are transparent against the bronze, with white serif text and white placeholders, no boxes or heavy borders; separation comes from spacing. Exact field border treatment beyond that is not recorded, so use a single hairline underline in white at reduced opacity and nothing more. The submit button is uppercase, 12px, tracked 6px with a 6px text indent, white background, black text, padding of 1.25vw vertical and 2.5vw horizontal, a 5px border radius, no border, and margins of 2.5vw above and 1.25vw below. It is the only rounded rectangle in the design; everything else is square or a full circle.

When the form opens, focus moves to the first field after 1500ms, giving the slide time to finish. A close control — a 60px square at the top right, 30px from each edge, drawn as two 1px white diagonal lines crossing at 45 degrees — fades and slides in with a 1000ms transition delayed by 1000ms, so it arrives after the panel. On small screens the close control moves to the bottom centre, 30px from the bottom. Activating it slides the form away and returns the nav labels, which had slid off to the sides and faded while the form was open. After a successful send, the page returns home automatically after 2000ms. There is no success illustration, confetti, or thank-you page in the specification; do not invent one. Spam-protection and captcha mechanics exist behind the scenes in the original and are not part of the visible design; omit them from the build.

Note the sequencing honestly in your build: on the homepage itself the form is present in the document but off-canvas and unreachable until the visitor chooses Inquire. Do not add a homepage button that opens it directly.

## §8A Motion Table

Measured rows only. "CDP" rows were observed firing on the live homepage; "CSS" rows are declared in the homepage stylesheet for elements present on the homepage; "JS" rows are timer values in the homepage script. Durations are milliseconds.

| # | Trigger | Element | Effect | Duration | Easing | Source |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Page loaded | Side navigation bar | Opacity 0 → 1 | 1000 | cubic-bezier(1, 0, 0, 1) | CDP + CSS |
| 2 | Page loaded | Film | Opacity 0 → 1 | 5000 | cubic-bezier(0.28, 0, 0.18, 1) | CDP + CSS |
| 3 | Continuing indicator shown | Indicator panel | Transform translateY(100%) → 0 | 1000 | cubic-bezier(1, 0, 0, 1) | CDP + CSS |
| 4 | Continuing indicator shown | Indicator panel | Opacity 0 → 1 | 1000 | cubic-bezier(1, 0, 0, 1) | CDP + CSS |
| 5 | Continuing indicator shown | Indicator panel | Bottom offset → 30px | 1000 | cubic-bezier(1, 0, 0, 1) | CDP + CSS |
| 6 | Nav label hover held | Black veil | Opacity 0.6 → 0 | 1500 | cubic-bezier(0.28, 0, 0.18, 1) | CSS |
| 7 | Nav label hover held | Film | Transform scale(1) → scale(1.1) | 2000 | cubic-bezier(0.28, 0, 0.18, 1) | CSS |
| 8 | Hover begins | Hover state engages | Delay before veil/film react | 400 | — | JS |
| 9 | Label state change | Nav labels | Position/opacity transition | 1000 | cubic-bezier(1, 0, 0, 1) | CSS |
| 10 | Label state change | 20px label rule | Max-width 0 → 20px | 1000 | cubic-bezier(1, 0, 0, 1) | CSS |
| 11 | Navigation | Page layers | TranslateY swap, incoming from 100%, outgoing to −100% | 1500 | cubic-bezier(1, 0, 0, 1) | CSS |
| 12 | Navigation | Old page layer | Removed from document | after 2000 | — | JS |
| 13 | Loading begins/ends | Loading overlay | Opacity transition | 1000 | cubic-bezier(0.28, 0, 0.18, 1) | CSS |
| 14 | Form opens/closes | Form panel | TranslateX(100%) → 0 and back | 1000 | cubic-bezier(1, 0, 0, 1) | CSS |
| 15 | Form opens | Close control | Opacity/transform in, delayed | 1000, delay 1000 | cubic-bezier(1, 0, 0, 1) | CSS |
| 16 | Form opens | First field | Receives focus | after 1500 | — | JS |
| 17 | Mobile menu toggles | Mobile menu panel | TranslateX(−100%) → 0 and back | 1000 | cubic-bezier(1, 0, 0, 1) | CSS |
| 18 | Mobile menu toggles | Toggle button | Transition | 1000 | cubic-bezier(1, 0, 0, 1) | CSS |
| 19 | Mobile menu toggles | Toggle lines | Transition; top line max-width delayed 200 | 1000 | cubic-bezier(1, 0, 0, 1) | CSS |
| 20 | Idle on desktop | Continuing indicator | Appears | after 11000 | — | JS |
| 21 | Idle on desktop | Countdown numeral | 3 → 2 → 1, one step per interval | 1000 per step | — | JS |
| 22 | Idle on desktop | Automatic Gallery navigation | Fires | after 15000 | — | JS |
| 23 | Mouse stops moving | Idle timers | Re-armed | after 3000 stillness | — | JS |
| 24 | Message sent | Return home | Fires | after 2000 | — | JS |
| 25 | Wordmark state change | Wordmark | Opacity/transform transition | 1000 | cubic-bezier(0.28, 0, 0.18, 1) | CSS |

Not recorded, and therefore not to be invented: any entrance stagger for the wordmark letters; a hover effect on the submit button; field focus transitions; a pressed state for the mobile toggle beyond its line movement; scroll-triggered motion of any kind, since the stage does not scroll; and any animation on the still-image fallback. The one looping keyframe animation present in the document belongs to a hidden form spinner and is excluded from the visible design; do not reproduce it.

Two easings govern everything. `cubic-bezier(1, 0, 0, 1)` is the interface curve: nav, form, menu, indicators, page swaps. `cubic-bezier(0.28, 0, 0.18, 1)` is the photographic curve: film, veil, wordmark, loading overlay. Never mix them up; the contrast between the mechanical interface and the soft imagery is the character of the site.

## §9 Responsive behaviour

Breakpoints measured in the homepage stylesheet: 1600px, 1280px, 1024px, and 767px, with portrait and landscape variants at 1024px and 767px.

Above 1024px the design is as described: film, 20%-wide wordmark, side labels at the 20% marks, automatic journey armed. At or below 1024px the film is replaced by the still photograph and the automatic journey is disabled. In portrait at or below 1024px the side labels move inward to 60px from each edge. At or below 767px the side navigation disappears entirely and the mobile pattern takes over.

The mobile pattern: a 60px white circle, fully round, fixed at the bottom centre — 30px from the bottom, centred with a −30px left margin — containing three 1px black lines, 30px wide, stacked at 20px, 30px, and 40px from the top of the circle, the top line shortened to 25px. In landscape phones the circle moves to the top right, 30px from the top and right. Tapping it slides in a full-stage black menu from the left over 1000ms with the interface easing; the menu has 90px padding (30px in the smallest variant) and lists Home, Gallery, and Inquire as 20px uppercase tracked labels, 30px apart vertically, centred in portrait and left-aligned in the smallest variant. The All Portfolios link is hidden in the mobile menu as well. Tapping the toggle again, or choosing a destination, closes the menu. The wordmark adjustments for small screens are given in §4. The form heading widens to 75% and then 100% of the viewport as width shrinks, the form's top padding drops to 2.5vw with 25vw bottom padding on the smallest screens, and the close control moves to the bottom centre as described in §8.

Root font size steps are listed in §1. The nav labels stay 12px at every size; only the mobile menu labels are larger. Test at 1440×900 and 390×844 at minimum, plus a portrait tablet and a landscape phone, because the orientation variants change the composition materially.

## §10 What does not exist

Do not add any of the following; their absence is deliberate and measured:

- No header bar, top navigation, footer, or sitemap.
- No headline, tagline, paragraph, or call-to-action button on the homepage. The wordmark and two labels are all the text.
- No pricing, packages, availability calendar, or booking widget.
- No testimonials, reviews, awards, press logos, or social-media icons.
- No blog, journal, or news section.
- No cookie or consent banner, newsletter capture, exit-intent pop-up, or chat widget.
- No scrollbar, scroll indicator, or below-the-fold content.
- No visible All Portfolios link on desktop or mobile, despite the destination existing.
- No spinner or progress bar in the loading overlay; the word and the black disc are enough.
- No success page after sending the form; the return home is the confirmation.

## §11 Build

Build a single self-contained page with semantic landmarks: a navigation region for the side labels, a main stage region containing the film or still and the wordmark, a form region for the enquiry panel, and status regions with polite live announcements for the loading and continuing indicators so assistive technology hears "Loading" and the countdown without seeing the animation. The labels should be real buttons or links with the destinations from the Goal section, enhanced by script to perform the in-place swap; without script they should still navigate to the placeholder destinations.

Implementation notes, in order of importance:

1. Size the film by script to cover the stage at 16:9 with centred negative margins, recalculating on resize; fall back to a covering still image at or below 1024px or when video cannot play.
2. Drive every state from classes on the body — loaded, hover, form-open, menu-open, interior — and let CSS transitions do all the moving. The script sets timers and classes; it does not animate properties frame by frame.
3. Arm the idle journey only above 1024px, only while the homepage state is active, and never under reduced motion. Any mouse movement, label hover, resize, or window blur clears it; stillness for 3000ms re-arms it.
4. Keep the two easing curves as named custom properties so they are never confused.
5. The form panel must be inert and unreachable by keyboard while off-canvas, and focus must move into it on open and return to the Inquire label on close.
6. Placeholder media: one muted looping clip or still of a wedding couple, plus nothing else. No image grid, no thumbnails.

## §12 Verify

Check the finished page against this list before calling it done:

- At 1440×900 the film fades in over a full five seconds, the nav labels fade in over one second, and the wordmark sits centred at 20% width, blended into the image.
- The veil visibly darkens the film; holding a hover on Gallery or Inquire for over 400ms lifts the veil and scales the film slightly, and leaving restores both.
- Doing nothing on desktop shows "Continuing in: 3" at about eleven seconds, counts down each second, and navigates to the gallery placeholder at about fifteen seconds. Moving the mouse at any point resets the sequence.
- Clicking the stage navigates to the gallery; clicking Inquire goes to the enquiry state; the form slides in from the right over one second on its bronze wash, focus lands in the name field, and the close control arrives a second later.
- At 390×844 there is no film, no side nav, and no automatic journey; the still image fills the stage, the wordmark sits high and wide, and the white circular toggle opens the black menu from the left.
- The page never scrolls at any size, no banner or pop-up appears, and no text exists on the homepage beyond the wordmark, Gallery, and Inquire.
- With reduced motion enabled, nothing auto-navigates and transitions are effectively instant.
- Every duration and easing in the build matches §8A exactly, and nothing marked "not recorded" has been embellished.
