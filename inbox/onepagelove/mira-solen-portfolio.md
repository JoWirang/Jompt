---
title: Mira Solen Portfolio
sourceUrl: https://www.chesney.dev
siteType: Portfolio
author: tole
tags: developer-portfolio, dark-theme, case-studies, contact-form, personal-site
---

# Mira Solen Portfolio

## Role

You are a front-end developer building the personal portfolio website of Mira Solen, a fictional interface and systems developer. The build is a single dark page, reconstructed honestly from measured stylesheet evidence: an earlier direct visit rendered a completely blank white screen, and the served homepage was a small application shell with a single empty root element, so no section order, wording or imagery was ever observed visually. What the fetched site stylesheet does prove is a component set: a loading screen with two coloured glows and a circular progress ring; a welcome pill and tagline; very large name display text; an about text block; case cards carrying a type pill and a website logo that fades on hover; project items opening a project modal with image, title, description, tool list and link; social links with icon, label and value; and a contact form with fields, an avatar ring and a submit control. This prompt arranges those proven components in a sensible single-column order with entirely fictional copy, and labels every place where the arrangement is a reconstruction choice rather than an observed layout.

Add nothing beyond this specification: no shop, no checkout, no account area, no blog, no search, no chat widget and no second page. Every project, social and contact control is an inert placeholder unless this prompt says otherwise. The contact panel is drawn as static fields with a submit-shaped control; nothing can be typed into a real backend, sent or stored.

## Goal

One self-contained page that feels like a late-night developer studio: a deep navy ground, white and off-white type, a pink primary accent, a yellow secondary accent, soft blurred colour glows, translucent white card surfaces with hairline borders and pill-shaped labels. Typography pairs a geometric sans-serif body face with a tall condensed display face for the very large name text, which reaches viewport-relative sizes. Motion is specified only where it was measured; where nothing was observed moving, elements rest in their final readable state and no timing is invented. All imagery, logos and the avatar are labelled placeholder panels, never embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional person, projects, figures and copy written in this prompt. Do not substitute real names, real clients or real contact details anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills; translucent surfaces are described in words as translucent white.
- Type is described by character only. Do not name or load any proprietary font; use a generic geometric sans-serif stack for body text and a generic tall condensed sans-serif stack for the display name.
- Motion must follow the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element settled or moving plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, suppress the loading sequence, glows, reveals and hover movement, and show everything settled and fully opaque at once.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@mira-solen.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: project cover image, a dashboard glowing on a dark desk".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- The page must stay fully readable with scripting disabled: the loading panel must never trap the content behind it, the modal content must also be reachable as plain page content, and no text may stay hidden waiting for a reveal.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values, taken from the fetched site stylesheet (68 hex entries, 32 distinct values, most of them translucent white and off-white variants described in words below):

- Deep navy #070921: the page ground, the loading screen ground and the deepest panel tone.
- Pink #ef476f: the primary accent — the welcome pill, type pills, links, the progress ring, focus states and one of the two loading glows.
- Deep pink #d63d62: the darker companion to the primary accent, used for pressed and hover-deepened states.
- Yellow #ffd166: the secondary accent — highlights in the tagline, the second loading glow, small markers and the submit control accent.
- Off-white #f5f5f5: primary body type on the navy ground and about-text colour.
- White #fff: the brightest type, the huge display name and text on pink fills.
- Mid grey #9ca3af: secondary text, captions, meta lines and quieter labels.

Translucent surfaces are described in words only and never written as further hex: card surfaces are translucent white at low opacity over the navy, card borders are hairlines of translucent white, pill fills are translucent white or translucent pink, and the two loading glows are soft blurred radial washes of pink and yellow at low opacity. Placeholder panels use the navy, pink, yellow and grey tones above with off-white labels; do not introduce extra hues for them. Corner rounding is mostly pill-shaped at a fully rounded radius, with card corners at roughly three quarters to one rem.

Typography by character: the huge name uses a tall condensed display sans-serif, set at viewport-relative sizes up to about forty-five percent of viewport width for the largest line, tight leading, uppercase or title case as a single statement. One heading scale clamps between about three and four and a half rem. Body and about text use a geometric sans-serif, the about block at a light weight; body and label sizes run from about 0.6875rem for the smallest labels to about 1.25rem for lead text. Pills, type labels and social labels are small, semibold and widely tracked. Numerals in the progress ring and meta lines are tabular so they do not jitter.

Layout character: a single dark column on the navy ground, wide centred measure, large vertical rhythm between sections, fluid viewport-scaled type and spacing. The hero name dominates the first viewport. Case cards form a grid on wide screens and stack on narrow ones. The contact panel closes the page. This order is a reconstruction from component evidence, not an observed layout, and the build should keep it simple and legible rather than inventing elaborate choreography.

## Loading screen

A full-screen navy panel covering the page on load, in the live character of the page. Two soft blurred glows — one pink, one yellow — sit behind the centre. In the centre, a circular progress ring in pink on a translucent white track, with a small percentage figure in tabular numerals inside it, and beneath it a short line in off-white: "Warming up the studio". The panel then fades and scales away to reveal the hero, following the motion table. It appears once and never returns. With scripting disabled or reduced motion requested it is absent entirely, so the hero is immediately readable. There is no skip button and no other control on the panel. Because the earlier direct visit showed only a blank white screen, this loading sequence was never observed; it is specified from component class names and measured stylesheet values, and the build must never let it trap content.

## Hero: welcome pill, huge name and tagline

The first viewport on the navy ground, with a faint pink glow bleeding from one corner and a faint yellow glow from the other, both described in words and resting still. Near the top, a small pill-shaped label with a translucent white fill and hairline border reading "Welcome — available for new projects", with a small pink dot before the text. Beneath it, the name in the tall condensed display face at viewport-relative size across two lines: "MIRA" then "SOLEN", in white, with the second line optionally outlined or tinted pink at low emphasis. Beneath the name, a tagline in off-white at lead size, paraphrasing a decade of practice in fictional words: "Interface and systems developer with more than ten years building dynamic web applications, interactive configurators and the backend automation behind them." The words "configurators" and "automation" may carry yellow highlight underlines. A centred row of four small category chips follows the tagline — "Web apps", "Configurators", "Dashboards", "Automation" — as translucent pills, then a small row of meta items in mid grey: "Based in Northbridge", "Working worldwide", "Replies within two working days". A scroll hint line sits at the bottom centre. There is no hero photograph, no video and no call-to-action button beyond a plain text link "See the work" pointing to the case section anchor.

## About

A section with a small pink pill label reading "About", followed by a large heading in the clamped heading scale: "Interfaces people enjoy, systems that hold up." Beneath it, two or three paragraphs of light-weight geometric sans-serif in off-white at a comfortable measure, in fictional words: a first paragraph about starting in interface work and drifting toward the systems underneath; a second about liking projects where a configurator, a dashboard or a booking flow has to stay fast and legible under real use; a third about automating the dull parts so small teams can ship more. A short list of plain-text capability names follows in two columns: "Interface engineering", "Interactive configurators", "Design systems", "API design", "Backend automation", "Performance budgets", "Accessibility passes" and "Prototype to production". These are plain text, never logos, and no client names appear. A small static line of figures may sit beneath: "10+ years", "40+ launches", "3 time zones of clients" — fictional, static, nothing counts up.

## Case cards

A section with a pink pill label reading "Selected work" and a heading "Cases that shipped". Beneath, a grid of six fictional case cards. Each card is a translucent white surface with a hairline border and rounded corners, carrying: a placeholder cover panel labelled with the project subject; a type pill in pink or yellow naming the kind of work; a bold off-white project title; a one-line descriptor in mid grey; and a small website-logo placeholder panel that, in the live character of the page, fades on hover to reveal the cover beneath — in the build the logo placeholder simply rests above the cover label and the fade follows the motion table where measured. Activating a card opens the project modal described below; with scripting disabled the same details appear as plain text under the grid.

The six fictional cases, in order, with their type pills: "Harbour Configurator" (Interactive Configurator) — a boat-builder tool that prices options live; "Ledger Lane" (Web Application) — a bookkeeping dashboard for small studios; "Fernway Booking" (Booking Flow) — a garden-visit reservation flow with timed entry; "Signal Garden" (Data Visualisation) — a live sensor map for a community greenhouse; "Paper Route Automations" (Backend Automation) — invoice and reminder pipelines for a courier co-operative; "Night Market Finder" (Mobile Web) — a stall map that works offline at crowded events. Summaries are invented one-liners; no real client, brand or campaign is named anywhere, and no prices or results figures are claimed beyond plain fictional description.

## Project modal

One modal pattern shared by the six cases. In the live character of the page it opens over a dimmed navy backdrop as a centred panel with rounded corners: a wide placeholder image at the top labelled with the project subject, the type pill, a large title, a description paragraph of two or three fictional sentences, a tool list as small pills (plain generic words such as "Typed front-end code", "Canvas rendering", "REST APIs", "Relational database", "Queue workers" — generic technology descriptions only, never brand names or logos), and a link "Visit the project" pointing to a .example address such as https://harbour-configurator.example. A close control sits at the panel corner; its border, background and colour change on hover at the measured timing in the motion table. The modal traps nothing: closing returns to the grid, the page behind stays readable, and with scripting disabled the six project descriptions are listed as ordinary page content instead. Only one modal exists in the build; its content swaps per case.

## Social links

A section with a pink pill label reading "Elsewhere" and a heading "Find me around the web". Beneath, a vertical list of four social link rows. Each row is a translucent white surface with a hairline border and pill or rounded shape, carrying: a small generic icon placeholder drawn as a simple shape (never a copied platform logo), a semibold label naming the kind of profile in fictional words, and a value in mid grey. The four fictional rows: "Code profile" with value "@mira-solen" pointing to https://code.example/mira-solen; "Design notes" with value "mira-solen.example/notes" pointing to https://mira-solen.example/notes; "Professional profile" with value "Mira Solen" pointing to https://profiles.example/mira-solen; "Email" with value "hello@mira-solen.example". Row borders, backgrounds and colours change on hover at the measured timing; the icon background, colour and transform shift on the same timing, and the label colour follows. No follower counts, no embedded feeds and no real platform names appear.

## Contact

The closing section, with a pink pill label reading "Contact" and a heading "Tell me what you are building". A lead line in off-white invites a short message about the project, the timeline and the budget range in plain words. Beside or above the fields sits an avatar placeholder: a circular panel with a pink ring border, labelled "Placeholder: portrait of the developer smiling at a desk", with the name "Mira Solen" and the line "Interface and systems developer" beneath it. The form fields are drawn as static labelled boxes: "Your name", "Your email", "Project type" and a taller "About the project" box, each a translucent white surface with a hairline border and rounded corners; a focused field, in the live character of the page, deepens its border, background and shadow and lifts slightly, and its label turns pink, at the measured timings. A pill-shaped submit control in pink with white text reads "Send the message", with a yellow overlay sweep on hover in the live character of the page at the measured timing. The panel is inert in the build: nothing can be submitted, sent or stored, and a plain line beneath offers the direct address hello@mira-solen.example instead. There is no map, no phone number and no office address.

## Footer

A slim footer on the navy ground with a hairline top border: on the left, "© 2026 Mira Solen. Built by hand, no trackers."; in the centre, plain anchor links "About", "Work", "Elsewhere" and "Contact"; on the right, the email address hello@mira-solen.example. Footer links turn pink on hover at the measured colour timing. There is no back-to-top button, no newsletter field and no award badge.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered capture timings take priority, then measured stylesheet values, then script literals. The honest starting point: an earlier direct visit rendered a completely blank white screen with zero elements before and after scrolling, one reload and extended waits, and the served body was a single empty root element with every component class present zero times. No keyframes and no animation declarations exist in either fetched stylesheet. What exists is a set of measured transition values in the site stylesheet — sixteen shorthand declarations plus longhand utilities — and the table below maps them to the components their selectors name, labelled as stylesheet-measured and never as observed. A later rendered capture at desktop 1440 × 900 and mobile 390 × 844 did load the page (page heights about 6172 px and 5873 px, no capture errors) and recorded started transition events at both viewports — 141 desktop and 165 mobile — dominated by case-card logo opacity at 150 ms, cover-image opacity at 500 ms, secondary-text colour at 450 ms, form-field colours at 300 ms, social and modal colour at 250 ms and the submit overlay transform at 600 ms. Those rendered values are used below where they exist; the loading sequence itself produced no started event in either capture, so its rows remain stylesheet-measured only. Hover and scroll passes were exercised; consent controls were never activated.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Loading screen fades and scales away | Page load, once progress completes | Full-screen loading panel | 1100 ms | not recorded | ease | Measured stylesheet value: opacity and visibility transition at 1100 ms; the inner content transforms and fades on the same 1100 ms. Never observed — the direct visit showed a blank white screen. With scripting disabled or reduced motion, the panel is absent. |
| 2 | Loading glows settle | Page load | Pink and yellow glow washes | 600 ms | not recorded | ease | Measured stylesheet value: glow opacity and transform at 600 ms. The glows then rest still; no looping pulse is measured, so none is built. |
| 3 | Progress ring fills | Page load, as loading advances | Circular progress ring stroke | 450 ms | not recorded | cubic-bezier(0.22, 1, 0.36, 1) | Measured stylesheet value: stroke-dashoffset at 450 ms on the stated curve. The percentage figure is tabular; no counting duration is measured, so the figure may simply step. |
| 4 | Text colour shifts | Hover and state change | Primary and secondary text classes | 450 ms | not recorded | ease | Measured stylesheet value: colour at 450 ms on the primary and secondary text classes, and colour, background, border and shadow at 450 ms on loading glows, modal type and link, social icon and focused form label. |
| 5 | Case-card logo fade | Hover | Website-logo placeholder over each case cover | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture measured logo opacity transitions at 150 ms repeatedly at both viewports (the most frequent started event on desktop). The logo fades as the cover beneath strengthens. |
| 5b | Case cover image fade | Hover or scroll into view | Cover image placeholder inside each case card | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture measured cover-image opacity at 500 ms repeatedly at both viewports, paired with the 150 ms logo fade above. Placeholder panels cross-fade in emphasis on the same timing; no image loads. |
| 6 | Modal close and link hover | Hover | Modal close control and modal link | 250 ms | not recorded | ease | Measured stylesheet values: close border, background and colour at 250 ms; modal link colour and border at 250 ms. The modal open and close travel itself has no measured duration and is not recorded. |
| 7 | Social row hover | Hover | Social link rows, icons and labels | 250 ms | not recorded | ease | Measured stylesheet values: row border, background, shadow and colour at 250 ms; icon background, colour and transform at 250 ms; label colour at 250 ms. |
| 8 | Form field focus | Focus | Contact fields and their labels | 300 ms | not recorded | ease | Measured stylesheet values: field border, background and shadow at 300 ms with transform at 200 ms; label colour at 300 ms. Fields are inert in the build; focus styling may still be shown. |
| 9 | Submit control hover | Hover | Submit pill and its overlay sweep | 250 ms | not recorded | ease | Measured stylesheet values: submit transform, shadow and opacity at 250 ms; the overlay sweep transform at 600 ms ease. Nothing submits. |
| 10 | General utility transitions | State change | Elements using the general, all-property and opacity utilities | 150 ms | not recorded | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet longhands: each utility at 150 ms on the stated curve, with duration utilities at 500 ms, 700 ms and 1100 ms and an ease-out timing utility at cubic-bezier(0, 0, 0.2, 1). Applied only where a component above does not already carry its own measured value. |
| 11 | Page content appears after load | Page load | Whole page beneath the loading panel | not recorded | not recorded | not recorded | Nothing rendered in the earlier direct visit, so no entrance choreography was observed and none is invented. Content is simply present, fully opaque, once the loading panel leaves or is absent. |
| 12 | Scroll reveals | Scrolling into view | Headings, cards and sections | not recorded | not recorded | not recorded | No keyframes, no animation declarations and no observed reveal exist in the evidence. Sections rest in their final state; do not add fade-and-rise reveals with invented timings. |

No other motion exists. There is no parallax, no scroll-jacking, no marquee, no counting-up statistics, no cursor follower and no page-transition effect. Anything not listed above rests in its final state from the moment the page loads.

## Responsive

Responsive behaviour was not verified in the earlier direct visit, which rendered nothing at any width, and only stylesheet breakpoint declarations were fetched: min-width steps at 600, 640, 728, 768, 984, 1024, 1240, 1280 and 1400 px. The later rendered capture verified that the page loads and scrolls at both 1440 × 900 (about 6172 px tall) and 390 × 844 (about 5873 px tall), with case cards, the modal close control, social icons and form fields present and transitioning at both sizes; it did not verify exact column counts or spacing, so those remain governed by the measured breakpoints and described as reconstruction. The build therefore uses a simple fluid column governed by those steps: the huge name scales with viewport width and wraps to two lines without overflowing; the welcome pill and tagline stay left-aligned or centred consistently; case cards sit three across on wide screens, two across in the middle range and one across on narrow screens; the about capability list steps from two columns to one; social rows stay full-width at every size; the contact avatar stacks above the fields on narrow screens; the footer wraps to two lines. Nothing scrolls horizontally, tap targets stay comfortably large, and the modal panel fits within the viewport with its own scroll if needed.

## What does not exist

- No consent or cookie banner of any kind, and no popup, modal promotion, toast or newsletter prompt; the project modal is the only overlay.
- No shop, checkout, account, login, search or booking interface.
- No working form backend, file input or submit action; the contact panel is inert and every call to action is a placeholder.
- No embedded video, audio, map or social feed; all media are labelled placeholder panels and no sound ever plays.
- No pricing table, rate card or client logo wall; case cards carry fictional titles and type pills only, with logo placeholders rather than real logos.
- No real brand names, real people, real clients or real contact details anywhere; every name, figure and address is the fictional one given in this prompt, and every address ends in .example.
- No parallax, scroll-jacking, counting-up numbers, marquee, cursor follower or page-transition effect.
- No light mode; the page is deep navy at all times, and the blank white screen of the earlier visit is a rendering failure, not a design state to reproduce.
- No second page, blog, article body or case-study detail page behind the cards; the modal is the deepest layer.

## Build

Build one self-contained page with embedded styles and a small amount of embedded script for the loading exit and the project modal. Load no external fonts, images, scripts or stylesheets. Use a generic geometric sans-serif stack for body text and a generic tall condensed sans-serif stack for the display name. Use only the seven measured hex values; translucent surfaces, glows and hairlines are described in words and built from those tones at low opacity, never as extra hex. Render every cover image, logo, icon and the avatar as a labelled placeholder panel or simple drawn shapes in the specified colours. Keep all copy, counts and addresses exactly as written in this prompt, including the six case cards and four social rows. Implement the motion table at its exact measured durations; where a value is not recorded, do not invent one. Honour reduced-motion preferences by settling everything immediately. Make sure the page is fully readable and correctly laid out even with scripting disabled: the loading panel must not block the hero, project details must remain reachable as plain content, and no text may stay hidden.

## Verify

Check the finished page against this list before calling it done:

- The loading panel, when present, fades over 1100 ms with glows settling over 600 ms and the ring stroke moving over 450 ms on its stated curve, or is absent with scripting disabled or reduced motion requested, and never traps content.
- The hero shows the welcome pill, the huge two-line display name, the tagline with yellow highlights, the meta row and the scroll hint, over the navy ground with pink and yellow glows.
- The about section shows the pill, heading, light-weight paragraphs, eight plain-text capabilities and the static figure line.
- Six case cards carry the exact fictional titles and type pills, each with a labelled cover placeholder and a logo placeholder; activating a card opens the single modal with image placeholder, title, description, tool pills and a .example link, and the same details exist as plain content without scripting.
- Four social rows carry the exact fictional labels and values, point only to .example addresses, and shift border, background, icon and label over 250 ms on hover.
- The contact section shows the avatar ring placeholder, four static fields with 300 ms focus styling and 200 ms field lift, and the pink submit pill with its 250 ms hover and 600 ms overlay sweep; nothing submits.
- Modal close and link hovers run at 250 ms; primary and secondary text colour shifts run at 450 ms; general utility transitions run at 150 ms on their stated curve; nothing else moves, and reduced-motion preferences settle everything at once.
- At wide and narrow widths the layout follows the responsive section with no horizontal scrolling, and the reconstruction honesty notes remain accurate: section order is a component-based reconstruction, not an observed layout.
- No banner, popup, chat widget, working form, embedded media or external request exists anywhere on the page, and every address ends in .example.
