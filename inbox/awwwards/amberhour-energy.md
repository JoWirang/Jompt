---
title: Amberhour Energy
sourceUrl: https://godaylight.com/
siteType: Business & Services
author: tole
tags: solar-battery, home-energy, cream-editorial, pill-navigation, energy-dashboard
---

# Amberhour Energy

## Role

You are a front-end developer building the marketing website of Amberhour Energy, a fictional company that finances rooftop solar panels and a home battery for households, so the equipment is installed with nothing paid on the day. The build has two views: a homepage as the main view, and an About view reached from the navigation. The homepage opens with a full-bleed photograph of a brick house with rooftop panels at golden hour, a large cream serif headline on the left, small live-energy data tiles overlaid on the right, and an address field with a qualification button. Below the hero sits a pale cream grid of benefit tiles about saving money, staying powered through outages, and charging the battery, followed by a "How Amberhour works" panel that explains the first step, qualifying. The About view carries a large serif headline, four short statement lines about rising electricity demand, and a set of wallpaper download buttons. A floating white pill navigation stays fixed at the top of both views. There is no shop, no pricing table, no testimonial wall, and no footer in this build, because none of those were reached during observation.

## Goal

The site should feel like late-afternoon light on a quiet street: warm cream grounds, dark brown text, an orange-to-amber gradient used sparingly for the sign-in button and one tile, and elegant serif headlines set large over dusk photography. The mood is calm and domestic rather than technical. Numbers do the persuading — kilowatt readouts, a thermostat reading, a stored-backup bar — presented as small quiet tiles floating over the hero photograph and inside the benefit grid, like a home energy dashboard glimpsed through a window. Motion is slow and soft: navigation labels roll and dim gently, photographs fade in over a full second, the qualification button sweeps an angled overlay across itself, and the mobile menu rows arrive in a staggered cascade. Nothing bounces, nothing spins for attention, and every section settles into a still, readable final state. All photography and video are labelled placeholder boxes; no real media is loaded.

## Rules

- Use only the fictional company name, navigation labels, copy, and figures written in this prompt. Invent no further sections, testimonials, prices, savings claims, partners, or contact details; the destinations of most navigation labels were not recorded, so they stay inert.
- Keep the palette to the six measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; any other tone — white, black, light grey, mid grey — is set as a named colour word or mixed from the measured colours at partial opacity, never as a new hex value.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- Only two controls switch views: "About" in the navigation opens the About view, and the "Amberhour" wordmark returns to the homepage. "System", "Installers", "Hearthside", and "Identity" are static, inert labels, because their destinations were not recorded.
- The address field, both qualification buttons, the sign-in button, and the wallpaper buttons are presentational: they show their hover motion where the motion table records it, but they submit nothing, open nothing, and download nothing, because no flow beyond them was observed.
- Benefit tiles that originally held video are built as static gradient or cream placeholder panels with their labels. Do not embed video, do not autoplay anything, and do not invent what those tiles were meant to show; that could not be confirmed.
- No loading screen is built. An orange wavy-gradient loading screen with the company wordmark was observed on arrival, but its duration was not recorded, so the hero is built directly in its final visible state.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: golden-hour photograph — brick house, rooftop panels, warm sky".
- Respect reduced-motion preferences: under reduced motion the photograph fade-in, navigation roll and dim, button overlay sweep, and mobile menu cascade are all skipped, and every element rests settled and fully opaque.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values. The measurements did not verify each colour's exact role, so the roles below are the build assignment, matched to the tones observed on screen — pale cream grounds, dark brown panel text, orange and amber gradient accents, and a violet gradient family on the About view:

- Pale cream #F7EED9: the background of the benefit-tile grid, the "How Amberhour works" panel, and the About view; also the cream of the serif headlines over photography.
- Dark brown #3D1F00: body text and headings on the cream sections, and the text of the steps panel.
- Signal orange #F66F00: the warm end of the sign-in button gradient and of the orange gradient tile.
- Amber yellow #FCCC3C: the bright end of those gradients, and small highlights inside placeholder faces.
- Pale violet #c8b2ff: the light end of the violet gradient tile on the About view.
- Deep violet #321f61: the dark end of that violet gradient, used only inside that tile's placeholder face.

Colour beyond these values is described in words only: white for the floating navigation pill and the backup progress bar, black for the qualification button in the steps panel, light grey for the active navigation link's rounded background and for the fill of the backup bar, and the warm brick, slate, and dusk tones inside the hero placeholder face. Hairlines and muted text are mixed from the dark brown at partial opacity over cream; no further hex value is introduced for them. The overall impression is cream and dark brown, warmed by orange and amber, with one violet interruption on the About view.

Typography by character only, never by name. Headlines are a large, elegant serif with fine strokes and a literary calm — "Run your home for less", "More power", "A gentler way to power a house" — set large, in cream over photography and in dark brown over cream. Everything else is a small, plain sans-serif: navigation labels, eyebrows in spaced capitals, body copy, tile labels, buttons, and the kilowatt readouts. The readouts and small labels sit in the same plain sans, never in a monospace face, and the eyebrow labels are letter-spaced capitals in the small sans. Buttons are sentence-case small sans, medium weight.

## Floating pill navigation

Fixed at the top of both views, floating above the page with a small margin from the viewport edges, sits a white pill-shaped bar with fully rounded ends and a soft shadow mixed from dark brown at partial opacity. Inside, in this exact order: the wordmark "Amberhour", then "System", "Installers", "About", "Hearthside", "Identity", and at the right end an orange-to-amber gradient button labelled "Sign in", its gradient running from the signal orange to the amber yellow. Labels are small plain sans in near-black. The current view's label carries a light-grey rounded background: on the About view, "About" sits on that grey pill-within-the-pill; on the homepage no label was recorded as active, so none is highlighted there. Only "About" and the wordmark act; "System", "Installers", "Hearthside", "Identity", and "Sign in" are inert. Hovering a navigation label dims it toward roughly two-thirds opacity and rolls its inner text upward in a slow masked roll, per the motion table; the sign-in button showed no visible hover change when tested, so it rests static.

## Hero

The homepage opens with a full-bleed, full-viewport-height placeholder face labelled "Placeholder: golden-hour photograph — brick house with rooftop solar panels, warm dusk sky, quiet street". Over the photograph lies a faint grid of thin white lines at low opacity, like survey lines drawn across the scene. On the left, in cream: the eyebrow "POWER YOU HOLD" in spaced capitals, then the serif headline on two lines, "Run your home / for less", then the subtext "Panels and a battery, nothing down. Make power on your own roof, keep it for the evening, and watch the bill shrink.¹" Beneath the subtext sits a qualification pill: a rounded field with the placeholder text "Enter your address" joined to a dark button labelled "Check my home". Under the pill, a small footnote: "¹Savings differ from house to house, depending on use and local rates." The exact colour of the hero's qualification button was not recorded; it is given the same dark treatment as the steps-panel button as a stand-in choice. The hero photograph fades in over the measured fade-in timing in the motion table and then rests still. No loading screen precedes it in this build.

## Hero data tiles

Overlaid on the right side of the hero photograph, stacked with generous gaps, sit three small translucent data tiles with cream text in the small plain sans. The first reads "kWh made today" over the figure "6.4kWh – 7.8kWh". The second reads "Backup stored" above a thin white progress track with a light-grey fill; the fill level was not recorded, so the bar rests at a neutral three-fifths as a stand-in choice and does not animate. The third reads "Thermostat" over "71°F". The tiles have softly rounded corners and a dark translucent ground mixed from the dark brown at partial opacity, so the photograph shows through them. They are readouts, not controls: nothing in them is clickable, and their figures never change.

## Benefit tile grid

Below the hero, on the pale cream ground, a grid of large rounded tiles carries the benefits. The tiles are roomy, with wide empty areas; some faces are plain cream, one is an orange-to-amber gradient, and the rest are labelled placeholder panels, because the original video tiles could not be confirmed and which tile carried which gradient was not recorded — the distribution in this prompt is the build assignment. In order: a tile with the eyebrow "SAVE" and the serif line "Lower your electric bill"; a readout tile showing "GRID 0 kW" in large plain sans; a tile with the eyebrow "PROTECT" and the serif line "Stay powered through outages"; a tile headed "Running on backup" with the line "Your home is drawing on stored energy."; and a tile headed "Charging the battery" with the line "Extra sunshine is topping up your battery for later." and a row of four readouts: "GRID 0 kW", "SOLAR 3 kW", "HOME 1 kW", "BATTERY 2 kW". Section headings in this grid were observed fading in from very pale to dark as they entered the viewport; that fade's duration was not recorded, so headings are built in their final dark state with no invented timing. Where a tile face is a placeholder for moving imagery, its face fades in quickly per the motion table when it appears, then rests as a still labelled panel.

## How Amberhour works

After the tile grid, still on cream, a steps panel in dark brown text. The eyebrow reads "HOW AMBERHOUR WORKS" and the serif headline "A gentler way to power a house". Below, the first step: the label "STEP 1" beside the word "Qualify", then the label "NOTHING DOWN", then the paragraph "Amberhour covers the upfront cost of your equipment and installation. The battery comes with the panels, with no extra payment." A black pill button labelled "Check my home" closes the panel. Only this first step was observed; no further steps, prices, or terms are built. The button carries the same angled overlay sweep on hover as the hero qualification button, per the motion table, but it leads nowhere.

## About view

Choosing "About" replaces the homepage with the About view; the floating pill navigation stays fixed at the top, now with "About" on its light-grey rounded background, and the wordmark returns to the homepage. The view opens on cream with the eyebrow "ABOUT AMBERHOUR", the large serif headline "More power", and the intro line "Amberhour is adding capacity to the grid by financing panels and batteries for homes." Then four statement lines, each set large in the serif, in this exact order: "Electricity demand is climbing fast", "We cannot wait for the usual fixes", "A new kind of energy company", and "The financial layer that ties it together". One tile in this view is a violet gradient placeholder face running from the pale violet to the deep violet, labelled "Placeholder: violet gradient artwork". Near the end sit the wallpaper controls, all inert: three size buttons "1920", "2560", "3840", a "COPY IMAGE" button, a "DOWNLOAD WALLPAPER" button, and the line "PAINT > SNAP > SHARE — SPREAD THE AMBER HOUR". No team list, history, or contact block follows; none was recorded.

## §8A Motion Table

Rendered timings take priority; measured stylesheet values are used only where nothing rendered. Counts are not repeated here — each row is one behaviour, however many times it fired.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Photograph fade-in | load and scroll into view | hero and section photographs (placeholder faces) | opacity from 0 to 1, fill forwards | 1000ms | 0ms | cubic-bezier(0.075, 0.82, 0.165, 1) at both keyframe offsets | fade-in, offsets 0% and 100% | Rendered on desktop and mobile |
| Video tile face fade | tile media becomes ready | benefit tile media faces | opacity change | 100ms | 0ms | cubic-bezier(0.26, 1.04, 0.54, 1) | none | Rendered on desktop and mobile; placeholder faces rest still after the fade |
| Navigation label dim | hover | navigation links | opacity toward roughly 0.65 and back | 320ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | none | Rendered on desktop |
| Navigation inner roll | hover | inner text of navigation links | masked vertical roll of the label | 950ms | 0ms | cubic-bezier(0.16, 1, 0.3, 1) | none | Rendered on desktop; interrupted rolls restart from their current position |
| Qualification pill border | hover / focus | address qualification pill | border colour change on all four sides | 200ms | 0ms | ease-out | none | Rendered on desktop |
| Qualification button label colour | hover | "Check my home" button label | colour change | 300ms | 0ms | cubic-bezier(0.16, 1.08, 0.38, 0.98) | none | Rendered on desktop |
| Qualification button overlay sweep | hover | angled overlay inside the qualification button | overlay resting at translateY(200%) rotate(15deg) scale(1.8) sweeps across the button | 1000ms | 0ms | cubic-bezier(0.16, 1.08, 0.38, 0.98) | none | Rendered on desktop |
| Button visibility settle | hover state change | pill and panel buttons | visibility transition paired with the overlay sweep | 1000ms | 0ms | cubic-bezier(0.16, 1.08, 0.38, 0.98) | none | Rendered on desktop and mobile |
| Mobile menu icon | tap | mobile menu icon | icon transform (open/close morph) | 600ms | 0ms | cubic-bezier(0.16, 1, 0.3, 1) | none | Rendered on mobile |
| Mobile menu container | tap | mobile menu panel | max-height expansion | 600ms | 0ms | cubic-bezier(0.16, 1, 0.3, 1) | none | Rendered on mobile |
| Mobile menu shadow | tap | mobile menu panel | box-shadow change as the panel opens | 500ms | 0ms | cubic-bezier(0.16, 1, 0.3, 1) | none | Rendered on mobile |
| Mobile menu backdrop tint | tap | mobile menu backdrop area | background colour change | 350ms | 0ms | ease | none | Rendered on mobile |
| Mobile menu row fade | menu opening | each mobile menu row | opacity from 0 to 1, staggered by row | 500ms | calc(90ms + var(--i) * 45ms) | cubic-bezier(0.22, 1, 0.36, 1) | none | Rendered on mobile; delays observed at 90ms, 135ms, 180ms, 225ms, 270ms, 315ms |
| Mobile menu row rise | menu opening | each mobile menu row | transform rise into place, staggered by row | 800ms | calc(90ms + var(--i) * 45ms) | cubic-bezier(0.16, 1, 0.3, 1) | none | Rendered on mobile, same stagger as the row fade |
| Mobile menu row rest state | menu closed | each mobile menu row | opacity and transform transition at rest | 200ms | not recorded | ease | none | Measured stylesheet value only; not rendered |
| Grain background | continuous | grain overlay | animated grain background shift, looping | 1000ms | not recorded | steps(10) | grain shift keyframes | Measured stylesheet value only; not rendered — build it only as a still, near-invisible grain or omit it |
| Spinner | loading state | spinner element | rotation | not recorded | not recorded | not recorded | spin | Measured stylesheet value only; duration not recorded, so no spinner is built |
| Loading screen | load / reload | full-screen intro | orange wavy gradient with the cream wordmark appearing at centre; violet variant on the About view | not recorded | not recorded | not recorded | none | Observed, not built; hero rests in its final visible state |
| Section heading scroll fade | scroll into view | benefit and panel headings | fade from very pale to dark | not recorded | not recorded | not recorded | none | Observed, duration not recorded; headings built in final dark state |
| Sign-in hover | hover | "Sign in" button | no visible change | not recorded | not recorded | not recorded | none | Observed static; rendered without hover motion |

## Responsive

Two viewports were captured: a desktop viewport and a phone-sized viewport. On the phone viewport the floating pill collapses to the wordmark and a menu icon; tapping the icon opens the mobile menu panel with the container, shadow, backdrop, icon, and staggered row motions in the motion table, and the photograph fade-in and tile face fade run with the same timings as desktop. The exact phone layout of the hero, data tiles, benefit grid, and steps panel was not transcribed, so their stacking is a build assignment rather than a recovered fact: stack the hero headline above the data tiles, let the qualification pill span the width, run the benefit tiles in a single column, and keep the steps panel full width, all without changing copy, colours, or order. Between phone and desktop widths, keep the pill navigation centred with its labels in one row until they no longer fit, then switch to the menu icon; that breakpoint was not recorded. Nothing in the layout may overlap the fixed pill, and the hero headline must remain readable over its placeholder face at every width.

## What does not exist

- No loading screen — observed on arrival, duration not recorded, and not built; the hero appears directly in its final state.
- No real photography or video — every image and moving tile is a labelled placeholder box or a static gradient panel, and nothing autoplays.
- No qualification flow, address lookup, sign-in flow, or wallpaper download — those controls are presentational and inert.
- No further steps beyond "STEP 1 / Qualify", no pricing, no savings calculator, and no terms.
- No testimonial, risks, energy guide, questions-and-answers, closing call-to-action, or footer sections — none were reached during observation, so none are built.
- No separate System, Installers, Hearthside, or Identity pages — those labels are inert.
- No team list, company history, contact form, or contact details on the About view.
- No banner, popup, chat widget, or consent prompt anywhere.
- No spinner, because its duration was not recorded.
- No audio of any kind.

## Build

Build a single static page with two views switched in place: the homepage and the About view, sharing the fixed floating pill navigation. Use semantic landmarks, real buttons for the inert controls, and a real text input for the address field with its placeholder, while wiring no submission, navigation, or download behaviour to any of them. Placeholder faces are plain elements with their labels visible in small plain sans, sized to the proportions described: full-viewport hero, large benefit tiles, one violet tile on the About view. Implement the motion table exactly — the one-second photograph fade-in with its keyframe easing, the quick tile face fade, the navigation dim and roll, the qualification pill border, label colour, and angled overlay sweep, and the mobile menu cascade with its 90ms-plus-45ms-per-row stagger. Keep every colour inside the six measured hex values plus named colour words and partial-opacity mixes of them. Honour reduced-motion preferences by resting everything settled and fully opaque. The page must read complete and calm with all motion disabled and all placeholder faces still.

## Verify

Check the build against this prompt before finishing: the pill navigation shows "Amberhour", "System", "Installers", "About", "Hearthside", "Identity", and the gradient "Sign in" button in that order on both views, with the grey active background on "About" only in the About view; the hero headline, subtext, footnote, address placeholder, and three data tiles match the copy and figures given; the benefit grid carries the SAVE and PROTECT tiles, both backup tiles, and all five kilowatt readouts; the steps panel shows only step one with its paragraph and black button; the About view shows the headline, intro, four statement lines in order, the violet tile, and the wallpaper controls; only the six measured hex values appear anywhere in the code; the photograph fade-in runs 1000ms with cubic-bezier(0.075, 0.82, 0.165, 1), the navigation dim 320ms, the inner roll 950ms, the overlay sweep 1000ms, and the mobile rows fade over 500ms while rising over 800ms on the recorded stagger; no loading screen, banner, popup, video, audio, or spinner appears; and with reduced motion enabled, every element is settled, opaque, and readable.
