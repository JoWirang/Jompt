---
title: Petal Links
sourceUrl: https://link-kit.com
siteType: Tech & SaaS
author: tole
tags: link-in-bio, profile-builder, creator-tools, phone-preview, saas-landing
---

# Petal Links

## Role

You are a front-end developer building a one-page product site for Petal Links, a fictional link-in-bio builder for design-conscious independent creators. The product is presented as itself rather than described from a distance: the homepage is the working builder. A slim top bar carries the wordmark on the left and two account controls on the right. Below it, one wide rounded panel holds two columns. On the left sits a phone-shaped preview card showing how the finished profile page will look: a profile name heading, a short information block with sample profile text, and six example link cards, each with a colourful background panel, a link title, a see-more label and a small content block. On the right sits the editing panel under a large heading, containing account-type choices, a light-or-dark appearance choice, a profile-icon upload row, a profile-address row, a link-count selector, three numbered link accordions each holding title and address fields plus card title and description fields, a media-type choice with an upload row, a save button, and a closing prompt inviting the visitor to create an account. On narrow screens a preview button appears fixed at the foot of the viewport.

Below the builder, the page also contains the sign-in screen as a second, compact view: the same slim top bar, then a centred narrow panel with a heading, a line offering account creation instead, a details label, email and password fields, a continue button and a password-recovery link.

Add nothing beyond this specification. There are no feature-marketing sections, no pricing table, no testimonial wall, no logo strip, no blog, no help centre and no footer link farm. The builder, the preview and the sign-in panel are the whole product story. Every field, choice, upload row, accordion and button is an inert visual placeholder: nothing can be typed into, uploaded, saved or submitted, and no account is ever created.

## Goal

One self-contained page that feels like a calm, precise design tool. The ground is off-white and very pale grey; text is black and near-black; the preview panel is a muted tan-grey against which the example cards carry saturated blue, yellow and green imagery; a small bright blue accent appears sparingly. Type is a clean geometric sans-serif throughout, with uppercase micro-labels, large regular-weight headings and small dense builder labels. Corners are generously rounded — the preview card most of all — and borders are hairlines. The only motion is quiet and functional: example-card imagery fades in as it loads, the save button darkens under the pointer, and the narrow-screen preview button fades as it appears. Everything else rests settled. Where a duration was not recorded, do not invent one. All imagery is represented by labelled placeholder panels; load nothing external and play no audio.

## Rules

- Use only the fictional brand, names, addresses, figures and copy written in this prompt. Do not substitute real names, real addresses or real product copy anywhere.
- Keep the palette to the seven measured hex values in the palette section, plus the accent colours described in words there. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills. The bright blue accent, the tan-grey preview surface and the blue, yellow and green card colours are named colours or colour words only, never hex.
- Type is described by character only. Do not name or load any proprietary font; use a generic clean geometric sans-serif stack for everything.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every panel and label settled and fully opaque at once, with no fades and no hover darkening animation.
- All links point to in-page anchors or to addresses ending in .example. The fictional profile address shown in the builder is petal-links.example/your-name, and the support address is hello@petal-links.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: saturated blue studio photograph behind the first example link card".
- No banner, popup, dialog, toast or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, and no timed or scroll-triggered sign-up dialog, even though such a dialog exists in the reference behaviour; it is a promotional popup and is never replicated.
- The builder and sign-in fields are inert boxes. Build no working form, no real input behaviour, no upload, no password handling and nothing that can be submitted.
- The three link accordions are shown settled and readable; do not hide their fields behind expanding behaviour, and do not animate them open or closed.
- The example cards in the preview are settled in place. Do not build carousel sliding, autoplay or swipe motion; no slide timing was recorded.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #fff: the page ground at its lightest, card grounds, field boxes and light text on dark buttons.
- Ink slate #242930: the principal near-black for headings, button grounds and strong text.
- Charcoal #333: body text and secondary headings.
- Soft black #1e1e1e: the darkest text, the save button ground and the wordmark.
- Pale grey #f1f1f1: the off-white page ground, panel grounds and quiet fills behind choice rows.
- Mid grey #aaa: hairline borders, placeholder field text and disabled-looking labels.
- Deep grey #666: secondary labels, helper text and the quieter account control.

Accent colours, described in words only and never written as hex: a small bright saturated blue used sparingly for the active choice marker and tiny highlights; a muted tan-grey for the phone preview panel surface; and saturated blue, warm yellow and fresh green for the six example-card background panels, two cards in each colour. Translucent white label chips sit over the card imagery. Shadows are soft, wide and low-contrast, tinted with the pale and mid greys rather than black.

Typography by character: one clean geometric sans-serif family carries everything. Headings are large and regular in weight rather than bold, with tight leading — the builder heading is the largest type on the page, and the preview profile name is a clear step smaller. Builder labels are small and dense, many of them uppercase micro-labels with slight letterspacing. Field text and helper notes are small; button text is a comfortable mid size in a medium weight. Example-card text inside the phone preview is deliberately tiny, scaled to the phone card rather than to the page. Numerals in the link-count selector and the numbered link slots are plain tabular figures.

Layout character: a slim top bar, then a wide rounded panel holding the two columns with generous internal padding. The preview card is capped at a phone-like width of about 350 px with a corner radius of about 20 px; smaller radii of roughly 3, 5, 10 and 30 px appear on fields, chips, cards and pill buttons, with some controls fully pill-shaped. The builder column stacks grouped choice rows, bordered field boxes and three bordered accordions, ending in full-width buttons. The sign-in view centres a single narrow panel. Type sizes run from about 10 px micro-labels to about 38 px for the largest heading, with preview-card text around 11 px, buttons around 16 px and link headings around 20 px.

## Top bar

A slim bar in normal document flow at the very top of the page, on the pale ground with a hairline bottom border. At the left, the wordmark "Petal Links" in the geometric sans-serif at a modest size in soft black, preceded by a small simple petal or rounded-square mark drawn in ink slate with a bright blue dot. At the right, two account controls: a quiet text control reading "Log in" in deep grey, and a pill-shaped button reading "Create account" in ink slate with white text. The controls sit on one line at every width; on narrow screens the bar tightens its padding but neither the wordmark nor the controls disappear, and no hamburger menu is specified. Hovering the controls produces at most a subtle colour change; no hover timing was recorded, so render them static or change colour plainly with no invented transition duration.

## Builder panel and phone preview

The main section is one wide rounded panel on the pale grey ground, split into two columns on wide screens: the phone preview on the left, the editing panel on the right. There is no separate hero headline above it and no marketing copy around it; the tool itself is the hero.

### Phone preview

The preview is a phone-shaped card, capped at about 350 px wide, with large rounded corners, a hairline border and a soft shadow, resting on the muted tan-grey surface. Inside, from the top: a small circular profile-icon placeholder; the profile name heading "Your name here" in near-black at a clear heading size; a short information block labelled "About" with two or three lines of sample profile text in small deep grey, for example "Independent illustrator sharing new prints, studio notes and the occasional workshop. Everything worth opening, gathered in one place."; then the six example link cards stacked down the card.

Each example card is a tall rounded rectangle — roughly twice as tall as it is wide in proportion to its slot — filled with a labelled placeholder background panel in saturated blue, warm yellow or fresh green, two cards per colour, alternating so no two neighbours share a colour. Over the lower part of each card sits a translucent white label area carrying three short lines in tiny type: a link title such as "Latest print drop", a "See more" label, and a content title such as "Spring studio collection". Vary the fictional titles across the six cards — a print drop, a workshop booking, a playlist, a portfolio, a newsletter and a shop — while keeping the same three-line structure on every card. The cards are settled and fully visible; in the reference they sit inside a sliding carousel, but no slide or autoplay timing was recorded, so build them as a calm stacked set with no sliding motion. As each card's background panel first appears it fades in over 300 ms with an ease curve, matching the measured loaded-image fade; under reduced motion the panels are simply present.

### Editing panel

The editing panel opens with the large regular-weight heading "Assemble your pocket page", followed by a short supporting line in deep grey explaining that the visitor can arrange their links now and save the page when it looks right. Beneath it, the controls stack in labelled groups, each group introduced by an uppercase micro-label:

1. Account type: two side-by-side choice chips reading "For myself" and "For my business", the first shown selected with an ink-slate ground and white text, the second quiet on white with a hairline border.
2. Appearance: two choice chips reading "Light" and "Dark" with a small toggle-like knob drawn beside them; "Light" is selected. The page itself stays light at all times; the choice is a visual state only and never switches the page into a dark theme.
3. Profile icon: an upload row with a small square placeholder thumbnail, a quiet button reading "Add an icon", and a helper note giving a fictional size limit, for example "Square image, up to 5 MB".
4. Profile address: a bordered field box showing the fictional prefix and name as one line, "petal-links.example/your-name", with the prefix in mid grey and the name in near-black.
5. Number of links: a selector row showing the count options from 2 to 12 as a compact row of figures or a single field reading "6", with a helper note that more slots can be added later. Keep the 2-to-12 range visible or stated.
6. Three numbered link accordions, headed "Link 1", "Link 2" and "Link 3", each a bordered rounded box containing: a title field with placeholder text such as "Link title", an address field with placeholder text such as "petal-links.example/…", a media-type choice of two small chips reading "Image or GIF" and "Video", an upload row with a quiet button and a fictional size-limit note, and card title and card description fields with short placeholder text. All three accordions are shown open and readable, identical in structure, differing only in their number and placeholder examples.
7. A full-width save button in soft black with white text reading "Save my progress". On hover its ground darkens subtly over 450 ms with an ease curve — the one measured hover transition on the page.
8. A closing prompt beneath the save button: a centred line in deep grey noting that the page is nearly ready, followed by a full-width pill button reading "Create my account" in ink slate.

Every field is an inert bordered box with placeholder-style text in mid grey; nothing accepts typing. Choice chips, upload buttons and accordions do not respond to clicks. The panel is a faithful picture of a builder, not a working one.

## Sign-in view

Below the builder, separated by generous space, the sign-in screen appears as its own view under a repetition of the slim top bar. A single narrow panel is centred on the pale ground with rounded corners, a hairline border and a soft shadow. Inside, from the top: a heading reading "Welcome back" in the large regular weight; a line in deep grey offering the alternative, "New here? Create an account instead", with the second half styled as a quiet link to an in-page anchor; an uppercase micro-label reading "Your details"; an email field box with placeholder text "you@petal-links.example"; a password field box showing masked dots; a full-width ink-slate button reading "Continue"; and a centred quiet link reading "Forgot your password?" pointing to an in-page anchor. Nothing is submittable, the password box accepts no input, and no error, success or loading state is specified.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered capture timings outrank stylesheet values; stylesheet values outrank impressions. Capture at both a desktop and a mobile viewport recorded the example-card image fades, a promotional dialog fade and the narrow-screen preview button fade; the save-button hover timing comes from the measured stylesheet. The promotional dialog is recorded here for honesty and is never built.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Example-card background imagery fades in as it loads | Page load, as each card image finishes loading | Six example-card background panels in the phone preview | 300 ms | 0 ms | ease | Rendered capture measured the opacity transition at 300 ms on the loaded card images at both viewports, six starts on desktop and six on mobile. Placeholder panels fade from transparent to fully opaque once; under reduced motion they appear settled. |
| 2 | Save button ground darkens | Hover | Full-width save button at the foot of the editing panel | 450 ms | 0 ms | ease | Measured stylesheet transition on the alternate submit-button rule with a darker hover ground. This is the only built hover transition; no other control animates on hover. |
| 3 | Narrow-screen preview button fades as it appears | Scroll or layout state change on narrow screens | Fixed preview button at the foot of the viewport | 300 ms | 0 ms | ease | Rendered capture on the mobile viewport measured the opacity transition at 300 ms, twice. The button fades in and out with opacity only; it does not slide. On wide screens it never appears. |
| 4 | Promotional sign-up dialog fades in over a dimmed page | Timed or scroll trigger during browsing | Sign-up dialog layer | 500 ms | 0 ms | ease per keyframe | Measured in rendered capture at both viewports and in the stylesheet. This is a promotional popup and is never replicated: build no dialog, no dimmed overlay and no animation for this row. |
| 5 | Top-bar account controls change colour | Hover | Log-in and create-account controls | not recorded | not recorded | not recorded | Observed only as a subtle colour change; the darker hover state was not present in the served markup, so no timing is mapped. Render the controls static or change colour plainly. |
| 6 | Example cards slide as a carousel | Load, scroll or swipe | Six example cards in the phone preview | not recorded | not recorded | not recorded | The cards sit in a carousel container in the reference, but no autoplay or slide duration was measured in capture or stylesheet. Build the cards settled and stacked with no sliding motion. |
| 7 | Appearance toggle, accordions and upload rows respond | Click | Light-or-dark toggle, three link accordions, upload rows | not recorded | not recorded | not recorded | These controls are inert placeholders in the build. No opening, closing, toggling or uploading animation is specified, and the page never switches to a dark theme. |

No other motion exists. There is no scroll-triggered reveal on headings or panels, no parallax, no marquee, no counting-up numbers, no page-transition effect and no loading spinner. Anything not listed above rests in its final state from the moment the page loads. Other stylesheet timings exist for states that never occur in the served page — a scrolling-text loop, a confirmation fade, an unused carousel preloader spin — and none of them is built.

## Responsive

The layout is verified in character at two captured viewports: a desktop viewport of 1440 × 900 and a mobile viewport of 390 × 844. Only behaviour at those sizes is claimed as captured; intermediate widths follow the same rules by interpolation and are not separately verified. Measured breakpoints in the underlying design recur around 768, 900, 991 and 1400 px; the build may use its own values as long as the two captured viewports match the behaviour below.

At desktop width: the top bar shows wordmark left and both account controls right on one line; the wide rounded panel holds the phone preview and the editing panel side by side, preview left and editor right; choice chips sit in pairs; the three link accordions stack full width within the editor column; the save and create-account buttons span the editor column; the sign-in panel centres at its narrow width beneath.

At mobile width: the top bar tightens but keeps the wordmark and both controls visible; the two columns stack with the editing panel first in reading order and the phone preview below it, or the preview first if that keeps the heading adjacent to its controls — in either case nothing overlaps and nothing scrolls horizontally; field grids collapse to a single column; choice chips remain paired but shrink; the preview card keeps its phone-like cap and rounded corners, centred; and a fixed preview button appears at the foot of the viewport, fading with the 300 ms opacity transition in the motion table, so the visitor can jump to the preview. The sign-in panel spans nearly the full width with comfortable margins. Tap targets stay comfortably large and micro-labels remain legible.

## What does not exist

- No consent or cookie banner of any kind, and no promotional sign-up dialog, popup, modal, toast or newsletter prompt — the measured dialog fade in the motion table is recorded only and never built.
- No feature-marketing sections, pricing table, testimonials, logo strip, statistics band or footer link farm; the builder, preview and sign-in panel are the entire page.
- No working form, input, upload, save, sign-in or account creation; every field and button is an inert placeholder.
- No carousel sliding, autoplay or swipe behaviour on the example cards, and no expanding or collapsing accordion animation.
- No dark mode; the light-or-dark choice is a visual state and the page stays light.
- No sticky or fixed header, and no floating chat or help control; the only fixed element is the narrow-screen preview button.
- No embedded video, audio, map or social feed; all media are labelled placeholder panels, and no tracking pixel or hidden image is reproduced.
- No marquee, parallax, scroll-jacking, counting-up statistics or scroll-triggered text reveals.
- No real brand names, real people, real addresses or real product copy anywhere; every name, figure and address is the fictional one given in this prompt, and every address ends in .example.

## Build

Build one self-contained page with embedded styles and, only where the motion table requires it, a small amount of embedded script for the card-image fade and the narrow-screen preview button. Load no external fonts, images, scripts or stylesheets. Use a generic clean geometric sans-serif stack throughout. Use only the seven measured hex values plus the named accent colours; never write an accent as hex. Render the profile icon, the six example-card backgrounds and every upload thumbnail as labelled placeholder panels in the specified colours. Keep all copy, the 2-to-12 link-count range, the three numbered link slots and the .example addresses exactly as written in this prompt. Implement the motion table at its exact measured durations — 300 ms card-image fade, 450 ms save-button hover, 300 ms preview-button fade — and build nothing for the dialog row. Honour reduced-motion preferences by settling everything immediately. Make sure the page is fully readable and correctly laid out even with scripting disabled: fades must never leave content hidden.

## Verify

Check the finished page against this list before calling it done:

- Top bar shows the Petal Links wordmark left and the log-in and create-account controls right, in normal flow, at both viewports.
- The wide rounded panel pairs the phone preview with the editing panel on desktop and stacks them without overlap or horizontal scrolling on mobile.
- The preview card is capped at a phone-like width with large rounded corners, a profile name heading, an information block and six settled example cards in blue, yellow and green, each with a link title, a see-more label and a content title.
- The editing panel shows the heading, account-type and appearance choices, profile-icon upload row, the petal-links.example/your-name address row, the 2-to-12 link-count selector, three numbered link accordions with title, address, media-type, upload and card fields, the save button and the closing create-account prompt.
- The sign-in view centres its narrow panel with heading, create-account alternative, details label, email and password boxes, continue button and password-recovery link.
- Card background panels fade in over 300 ms, the save button darkens over 450 ms on hover, and the narrow-screen preview button fades over 300 ms; nothing else moves, and no dialog ever appears.
- Every field, chip, upload row and button is inert; there is no working form, upload or submission anywhere.
- No banner, popup, chat widget, embedded media or external request exists anywhere on the page, and every address ends in .example.
