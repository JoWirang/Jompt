---
title: Tropaloma Juice
sourceUrl: https://iamsuperjuice.com/
siteType: Food & Drink
author: tole
tags: tropical-juice, flavour-cards, pill-navigation, floating-fruit, bright-editorial
---

# Tropaloma Juice

## Role

You are a front-end developer building the single-page marketing site of Tropaloma, a fictional brand of 100% natural exotic fruit juice sold in aluminium cans. The page is one long scrolling homepage with no second page: a slim header with a logo and a shop link, a floating pill navigation that tracks the section in view, a three-slide hero built around a juice can with giant display type and drifting fruit, a benefit strip, a grid of eight flavour cards, a manifesto section headed by a large image wordmark, a sustainability section, a retailer section under a drifting sky of clouds and a bird, a photo strip, a social strip, a contact and distributor-enquiry section with a form, and a small footer. Every photograph, can render, splash artwork, cloud, bird, and logo is a labelled placeholder box; no real media is loaded, and no shop, checkout, login, or submission flow exists.

## Goal

The page should feel like a bright tropical drinks poster come to life: cream grounds, deep green and warm brown text, saturated green, orange, pale blue, and pink flavour colour, chunky rounded display lettering set enormous in the hero, and fruit, clouds, and a bird perpetually drifting on slow loops. Motion is playful but gentle — the loading veil fades, the hero headline unfolds, fruit bobs on a four-second loop, clouds cross on an eight-second loop, flavour cards spring their info panels up with an overshooting ease on hover, the pill navigation's progress bar slides as sections change, and a retailer logo marquee scrolls endlessly. Nothing is frantic; every loop is slow, and every section settles into a still, readable state between drifts.

## Rules

- Use only the fictional brand name, flavour names, copy, and figures written in this prompt. Invent no further sections, prices, retailers, testimonials, or contact details.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; any other tone — white, black, pale blue, pink — is a named colour word or a measured colour at partial opacity, never a new hex value.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The header shop link, every flavour-card buy link, the social links, and the form's submit button are presentational: they show the hover motion the motion table records, but they navigate nowhere, buy nothing, and submit nothing, because no flow beyond them was observed.
- The hero shows one slide at a time with left and right arrows; the three slides are coconut, lychee, and mango. The can in each slide is a static placeholder panel — no interactive 3D viewer is built, and no juice-fill motion is invented, because its timing was not recorded.
- Flavour-card info panels rest hidden below the card and spring up on hover exactly as the motion table records; on touch devices, where hover does not apply, show the panels in their revealed state so the copy stays readable.
- The retailer marquee is a row of labelled placeholder logo boxes scrolling on the recorded loop; no real retailer names appear.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: coconut splash artwork behind the can".
- Contact details use only the fictional `.example` address and placeholder phone and street lines given in this prompt.
- Respect reduced-motion preferences: under reduced motion the loading fade, hero unfold, fruit and cloud drift, bird flight, card spring, progress-bar slide, and marquee are all skipped, and every element rests settled and fully opaque.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values. The measurements did not verify each colour's exact role, so the roles below are the build assignment, matched to the tropical impression observed on screen — cream grounds, deep green and warm brown text, orange calls to action, and green and red flavour accents:

- Warm cream #fff5e5: the main page ground and the ground of the benefit strip, manifesto, and contact sections.
- Deep leaf green #0d6230: headings and body text on cream, the pill navigation's active label, and the sustainability section's accents.
- Cocoa brown #593700: secondary body text, footer text, and the warm dark tone inside placeholder faces.
- Marigold orange #f29400: the shop and buy buttons, the pill navigation's progress bar, and small highlights.
- Pale peach #fcddac: soft panel grounds behind flavour cards and the photo strip.
- Bright leaf green #47b54b: flavour accents, benefit-claim markers, and the coconut and soursop card colour.
- Berry red #a01a2a: the deepest flavour accent, used sparingly for the pink-guava and mangosteen cards and small markers.

Colour beyond these values is described in words only: white for the loading veil, the pill navigation bar, and card info panels; black for the darkest text accents; pale blue for the retailer section's sky and one hero slide ground; pink for one hero slide ground and the guava artwork; and the saturated fruit tones inside placeholder faces. Hairlines, shadows, and muted text are mixed from the cocoa brown or deep green at partial opacity over cream; no further hex value is introduced for them. The overall impression is cream, leaf green, and marigold, with each flavour carrying its own saturated colour.

Typography by character only, never by name. Display lettering is a chunky, rounded, slightly hand-drawn display face used for the giant hero headline, the flavour names, and section headings, set very large — the hero type runs to several hundred pixels on desktop. Everything else is a plain, friendly rounded sans-serif: navigation labels, benefit claims, card taglines and descriptions, body paragraphs, form labels, and buttons. Body text is small, in the low-to-mid teens of pixels; buttons are bold small sans, often in capitals. The manifesto heading is not live text at all but a large image wordmark, built here as a labelled placeholder panel carrying the words as artwork.

## Header and loading veil

On first load a fixed full-screen white veil covers the page with a single juice can centred on it, built here as a labelled placeholder panel reading "Placeholder: lone juice can on white". The veil fades out on load over the recorded timing in the motion table, revealing the hero, and never returns. Beneath it, the header is a slim bar: the Tropaloma logo as a labelled placeholder panel on the left, and a bold marigold "Shop now" link on the right. The header carries no menu, dropdown, or hamburger in this build; none was present in the page body. The shop link is inert.

## Pill navigation

Floating over the page sits a white pill-shaped navigation bar with fully rounded ends and a soft shadow mixed from cocoa brown at partial opacity. Inside, in this exact order: "Tropaloma", "Flavours", "Manifesto", "Sustainable", "Find yours", and "Connect". A marigold progress bar inside the pill slides to the item matching the section in view as the page scrolls, and the active label takes on the deep leaf green colour and a heavier weight, both per the motion table. The items are on-page anchors in spirit but inert in this build: clicking them does not scroll or navigate. On the phone viewport the pill gives way to a compact bar with menu bars; the bars' transform timing is recorded in the motion table, but the opened menu's layout was not transcribed, so the bars rest as a static affordance.

## Hero

The hero is a full-viewport stage showing one of three slides — coconut first, then lychee, then mango — with left and right arrow controls at the sides. Each slide layers, back to front: a saturated splash-artwork placeholder panel in the flavour's colour; seven floating fruit placeholder panels scattered around the stage, drifting on the recorded four-second loop; a tall juice-can placeholder panel at the centre; and giant display type reading "Pure fruit, nothing else" with the subline "No nasties, only the good stuff" beneath it. On load and on slide change the headline block unfolds — scaling, translating, and fading into place — and the splash artwork transitions with it, both per the motion table. The arrows switch slides; their own hover timing was not recorded, so they rest static. The can does not rotate, fill, or respond to dragging in this build.

## Benefit strip

Directly under the hero, on warm cream, sits the benefit strip: the display heading "All punch, no compromise" followed by five benefit claims in a row, each with a small bright-green marker: "No added sugar", "No preservatives", "No artificial colouring", "100% natural", and "Never from concentrate". The strip is static; no motion was recorded for it.

## Flavour cards

The flavour section opens with layered tropical artwork placeholder panels and six floating fruit panels drifting on the recorded four-second loop, in the opposite vertical direction to the hero fruit. Below sits a grid of eight flavour cards: Coconut Water 1L, Coconut, Mango, Lychee, Passion Fruit, Soursop, Mangosteen, and Pink Guava. Each card has very rounded corners with an arched top, a saturated background-artwork placeholder panel in the flavour's colour, a can placeholder panel, two side artwork panels resting below the card's lower edge, and a white info panel resting translated below the card, carrying the flavour name in display lettering, a short tagline, a two-sentence description, and a marigold "Buy now" link. On hover the info panel springs up into the card, the can and side panels rise, and the background artwork's filter shifts, all with the overshooting easings in the motion table; on hover-out everything settles back. Taglines and descriptions are cheerful one-liners in the brand voice — for example, the mango card promises a pocketful of sunshine — written fresh for this fictional brand, one per flavour. The buy links are inert.

## Manifesto

The manifesto section centres a large image-wordmark placeholder panel carrying the words "Our super powers" as artwork, a glass-of-juice placeholder panel, and two short paragraphs about fruit picked ripe, pressed gently, and canned without anything added. The section is static; no motion was recorded for it.

## Sustainability

The sustainability section carries a circular icon placeholder panel, the display heading "Made kindly, for the kind", and three short paragraphs covering recyclable aluminium cans, farm-sourced fruit, and packaging chosen to tread lightly. The section is static; no motion was recorded for it.

## Find yours

The retailer section opens under a pale blue sky layer holding five cloud placeholder panels and one bird placeholder panel. Four clouds drift sideways and back on the recorded eight-second loop; the fourth cloud drifts in the reverse direction; the bird follows a small dipping flight path on the same eight-second loop with its recorded easing. Below the sky, the display heading "Where to find us" introduces an endlessly scrolling marquee of retailer logo placeholder boxes, moving at a constant linear pace per the motion table. No real retailer names appear, and the marquee never pauses for interaction in this build.

## Photo strip and social strip

The photo strip carries the display heading "From the tropics, with love", one short paragraph about the fruit's journey, and a row of photo placeholder panels. The social strip follows with the display heading "Join the grove", the fictional handle "@tropaloma.example" as inert text, and a social-icon placeholder panel. Both strips are static; no motion was recorded for them.

## Connect

The contact section carries the display heading "Go with the flow", a short paragraph inviting distributors and business buyers to get in touch, and contact lines using only fictional details: "hello@tropaloma.example", a placeholder phone line, and a placeholder street line. Beside them sits the enquiry form as static labelled fields: two radio options, "Become a distributor" (pre-selected) and "Business orders"; four required fields labelled "Name", "Email address", "Phone no.", and "Message"; and a marigold "Submit" button. The form submits nothing and validates nothing.

## Footer

The footer is a slim cream bar with the line "© 2026 Tropaloma" on the left and four inert social placeholder panels on the right. Nothing else follows it.

## §8A Motion Table

Rendered timings take priority; measured stylesheet values are used only where nothing rendered. Counts are not repeated here — each row is one behaviour, however many times it fired.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Loading veil fade | page load | full-screen white loading veil | opacity and visibility fade out, revealing the hero | 500ms | 0ms | ease | none | Rendered on desktop |
| Hero fruit drift | continuous from load | seven floating fruit panels per hero slide | translateY 0 to 10px and back, looping | 4000ms | 0ms | linear overall, ease at each keyframe | offsets 0%, 50%, 100% | Rendered on desktop and mobile |
| Flavour fruit drift | continuous from load | six floating fruit panels in the flavour section | translateY 0 to -10px and back, looping | 4000ms | 0ms | linear overall, ease at each keyframe | offsets 0%, 50%, 100% | Rendered on desktop and mobile |
| Cloud drift | continuous from load | four of the five cloud panels in the retailer sky | translateX 0 to 100px and back, looping | 8000ms | 0ms | linear overall, ease at each keyframe | offsets 0%, 50%, 100% | Rendered on desktop and mobile |
| Reverse cloud drift | continuous from load | the remaining cloud panel | translateX 0 to -100px and back, looping | 8000ms | 0ms | linear overall, ease at each keyframe | offsets 0%, 50%, 100% | Rendered on desktop and mobile |
| Bird flight | continuous from load | bird panel in the retailer sky | small dipping translate path out and back, looping | 8000ms | 0ms | ease-in at each keyframe | offsets 0%, 25%, 50%, 75%, 100% | Rendered on desktop and mobile |
| Retailer marquee | continuous from load | retailer logo placeholder row | constant linear horizontal scroll, looping | 26614ms on desktop, 13471ms on mobile | 0ms | linear | offsets 0% and 100% | Rendered on desktop and mobile; pace differs by viewport |
| Flavour info panel spring | hover on a flavour card | white info panel inside each card | translateY from below the card up into place, and back on hover-out | 800ms | 0ms | cubic-bezier(0.47, 1.64, 0.41, 0.8) | none | Rendered on desktop |
| Flavour can and side panels rise | hover on a flavour card | can panel and two side artwork panels | translateY rise into the card, and back on hover-out | 500ms | 0ms | cubic-bezier(0.47, 1.6, 0.41, 0.8) | none | Rendered on desktop |
| Flavour background filter | hover on a flavour card | card background artwork panel | filter shift | 300ms | 0ms | ease | none | Rendered on desktop |
| Pill progress-bar slide | scroll, section change | progress bar inside the pill navigation | width slide to the active item | 500ms | 0ms | ease | none | Rendered on desktop |
| Pill active label | scroll, section change | active pill navigation label | colour and font-weight change to the active state | 300ms | 0ms | ease | none | Rendered on desktop |
| Menu bars transform | tap / state change | compact menu bars | transform of the bars | 90ms | 0ms | ease | none | Rendered on desktop and mobile; opened menu layout not recorded |
| Hero headline unfold | page load / slide change | hero headline block | scale, translate, and opacity into place | 1000ms | not recorded | not recorded | none | Measured stylesheet value only; not rendered |
| Hero splash transition | slide change | hero splash artwork panel | transition into the new slide's splash | 1000ms | not recorded | not recorded | none | Measured stylesheet value only; not rendered |
| Hero arrow hover | hover | hero left and right arrows | not recorded | not recorded | not recorded | not recorded | none | Not recorded; arrows rest static |
| Can fill / rotation | scroll / slide change | hero can | not recorded | not recorded | not recorded | not recorded | none | Not recorded; can rests as a static panel |
| Flavour section bounce-in | section activation | flavour section | not recorded | not recorded | not recorded | not recorded | none | Not recorded; section rests settled |

## Responsive

Two viewports were captured: a desktop viewport and a phone-sized viewport. The desktop capture scrolled the full page; the phone capture was partial — the page load timed out and scrolling did not complete — so phone evidence covers the hero, the drifting fruit and clouds, the bird, the marquee at its faster phone pace, and the menu bars, but not the lower sections' phone layout. On the phone viewport the pill navigation gives way to the compact menu bars, the hero fruit and flavour fruit keep their four-second drift, the clouds and bird keep their eight-second loops, and the marquee runs at its recorded phone duration. The exact phone stacking of the flavour grid, manifesto, sustainability, photo strip, and contact sections was not transcribed, so their stacking is a build assignment rather than a recovered fact: run the flavour cards in a single column with info panels shown revealed, stack the contact lines above the form fields, and keep every section full width, all without changing copy, colours, or order. Between phone and desktop widths, keep the pill navigation centred until its labels no longer fit, then switch to the compact bars; that breakpoint was not recorded. The giant hero type must scale down with the viewport and never overflow its slide.

## What does not exist

- No second page — the navigation items are on-page anchors in spirit and inert in this build, and no shop page is built.
- No real photography, can renders, splash artwork, logos, or social icons — every image is a labelled placeholder box.
- No interactive 3D can viewer, no can rotation or juice-fill motion, and no video or audio of any kind.
- No working shop, checkout, buy flow, login, or form submission — those controls are presentational and inert.
- No real retailer names in the marquee, and no prices anywhere.
- No header dropdown or hamburger menu panel — only the logo, the shop link, the pill navigation, and the compact menu bars.
- No banner, popup, chat widget, award badge, or consent prompt anywhere.
- No testimonials, frequently-asked-questions, or newsletter sections — none were recorded, so none are built.

## Build

Build a single static page with the header, loading veil, pill navigation, three-slide hero, benefit strip, flavour grid, manifesto, sustainability, retailer sky and marquee, photo strip, social strip, contact section, and footer in that order. Use semantic landmarks, real buttons for the arrows, radio options, and submit control, and real labelled inputs for the form fields, while wiring no navigation, purchase, or submission behaviour to any of them; the only working interaction is switching hero slides with the arrows and the hover reveals on the flavour cards. Placeholder panels are plain elements with their labels visible in small plain sans, sized to the proportions described: full-viewport hero stage, arched flavour cards, wide sky layer. Implement the motion table exactly — the 500ms veil fade, the four-second fruit drifts in opposite directions, the eight-second cloud, reverse-cloud, and bird loops, the marquee at its two recorded viewport paces, the card springs with their overshooting easings, and the pill progress and active-label timings. Keep every colour inside the seven measured hex values plus named colour words and partial-opacity mixes of them. Honour reduced-motion preferences by resting everything settled, opaque, and readable, with card info panels shown. The page must read complete and cheerful with all motion disabled and all placeholder panels still.

## Verify

Check the build against this prompt before finishing: the header shows only the logo panel and the inert shop link; the white veil with its lone can fades out over 500ms with ease on load and never returns; the pill navigation shows "Tropaloma", "Flavours", "Manifesto", "Sustainable", "Find yours", and "Connect" in that order, with the marigold progress bar sliding over 500ms and the active label changing colour and weight over 300ms; the hero cycles coconut, lychee, and mango slides with seven drifting fruit panels per slide on the 4000ms loop and the headline "Pure fruit, nothing else" over its subline; the benefit strip carries all five claims; the flavour grid carries all eight flavours, each info panel springing up over 800ms with cubic-bezier(0.47, 1.64, 0.41, 0.8) while the can and side panels rise over 500ms with cubic-bezier(0.47, 1.6, 0.41, 0.8) and the background filter shifts over 300ms; the manifesto wordmark panel, sustainability heading and three paragraphs, retailer sky with four clouds drifting one way, one cloud the other, and the bird on its dipping path, all on 8000ms loops; the marquee scrolls linearly at 26614ms on desktop and 13471ms on mobile with placeholder logos only; the photo strip, social strip with the `.example` handle, contact section with `.example` details, both radio options, four fields, and inert submit; the footer line; only the seven measured hex values appear anywhere in the code; no banner, popup, video, audio, 3D viewer, or consent prompt appears; and with reduced motion enabled, every element is settled, opaque, and readable.
