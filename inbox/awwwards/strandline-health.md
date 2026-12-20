---
title: Strandline Health
sourceUrl: https://traced.life/
siteType: Health & Wellness
author: tole
tags: health, hair-test, dark-hero, serif, carousel
---

# Strandline Health

## Role

You are a front-end developer building a single-page site for Strandline Health, a fictional at-home environmental exposure test that reads the record kept in a single strand of hair. The page opens on a dark split hero, then moves through large serif statement sections, an image carousel, five numbered steps with a sticky image, research partners, a science section, a closing call to action, a footer built as a white rounded card, and a second story view below the footer. Add nothing that is not specified.

## Goal

One self-contained page that feels calm, scientific, and quietly dramatic: a very dark green-black hero beside a full-height city-at-dusk image placeholder, cream statement sections with oversized serif lines, a horizontal carousel whose centre card is sharp and side cards blurred, a vertical five-step timeline, and a soft gradient closing invitation to begin with one strand. All media is labelled placeholder boxes; load nothing external.

## Rules

- Use only the fictional brand, partners, people, prices, and copy written in this prompt.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values, then script literals; where a duration is marked not recorded, implement it as a scroll-linked or plain state change with no invented duration, or keep the element in its settled state.
- Respect reduced-motion preferences: with reduced motion requested, every section, carousel card, and step appears settled and fully legible, with no blur, zoom, cycling, or sliding.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@strandline-health.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: city skyline at dusk" or "Placeholder: hand resting in grass".
- No popups, discount offers, email capture overlays, or consent banners of any kind.

# Replica Specification

## §1 Palette and type

No measured hex values are available for this design, so colours are described in words only. Do not invent hex values; choose named or clearly described colours that match these descriptions:

- Very dark green-black: the hero text panel and the darkest stage areas, carrying white text.
- Off-white cream: the statement, difference, steps, and expertise section backgrounds, carrying near-black text.
- White: hero text, the product card, the step cards, and the footer rounded card.
- Pale sage green: the science section accent panel.
- Soft teal melting into soft pink: the final call-to-action gradient.
- Muted grey: secondary text, hairlines, the timeline rule, and quiet footer links.
- Deep slate: image placeholder panels where a photograph would sit.

Typography by character only: headlines are a large, elegant, high-contrast serif with tight leading, set very large and often spanning most of the width. Labels, eyebrows, and buttons are small plain sans-serif in all capitals with wide letter spacing. Body copy is a plain, comfortable sans-serif at a modest size with generous line height. Corners are mostly soft: cards and the footer are clearly rounded, pills and buttons are fully round, and hairline rules separate quiet rows.

## Header

A slim header over the hero: the wordmark "Strandline" on the left in the serif, and right-aligned uppercase links Shop, Learn, Account, and Cart. The links are in-page anchors. No hover effect was clearly visible on the tested controls, so keep hover states to a plain, instant colour change or none at all; do not add an animated underline with an invented timing.

## Hero

The hero fills the first viewport and splits in two. The left panel is very dark green-black with white text; the right half is a full-height placeholder panel labelled "Placeholder: city skyline at dusk". A thin horizontal timeline line crosses the middle of the whole hero, running through both halves like a strand of hair laid across the page.

Above the headline sits a small dark pill that cycles through element names — arsenic, nickel, cadmium — each name fading in and out a few seconds apart. Rendered capture records a 4000 ms linear cycle for the pill on desktop; build that cycle, and with reduced motion show all three names side by side, static. The headline reads "Time keeps a record. Now you can read it." in the large serif. Below it, a white pill button reads "Read your exposures" and scrolls to the steps section.

Under the button, three quiet stats sit in a row: "1 cm of hair = 30 days of exposure history", "640+ participants in validation studies", and "Research partner: Northgate Institute of Environmental Health". Beside or below the stats, a white rounded product card shows "The Strandline Exposure Test", one line describing a thirty-day elemental exposure map from a single strand, and the price "$279.00" with a small order link to an .example address.

As the visitor scrolls away, the hero image blurs heavily and zooms while the headline words blur and fade out, tied directly to scroll position with no fixed duration. Keep the settled hero fully legible before any scrolling, and disable the blur and zoom entirely under reduced motion.

## Why Strandline

A cream section with the eyebrow "WHY STRANDLINE?" and very large serif lines explaining that hair keeps the record: time leaves its mark in the water you drink, the air you breathe, and the places you live; hair grows about a centimetre a month, and each centimetre holds a record of the elements you were exposed to, which the test reads back. As the visitor scrolls, the lines sharpen from blurred to clear and fade in one by one, tied to scroll position. The finished state is fully sharp, dark text on cream, and that finished state is what reduced-motion visitors see immediately.

## The difference

A cream section with the eyebrow "THE DIFFERENCE" and the positioning line "Not a wellness test. A time machine." in the large serif, followed by a short paragraph presenting the test as a way of looking back through past exposures rather than a general wellness check, and a text link, "Read the science", scrolling to the science section.

Below sits a horizontal image carousel of rounded cards, each a labelled placeholder such as "Placeholder: morning kitchen light", "Placeholder: commute through the city", and "Placeholder: garden soil and hands". The centre card is sharp and fully opaque; the side cards are blurred and softened. Moving through the cards slides them sideways at a moderate pace and the newly centred card sharpens. Rendered capture records card width easing in 500 ms cubic-bezier(.4,0,.2,1) on desktop, so use that timing for the slide, provide previous and next buttons for keyboard users, and show all cards sharp and static under reduced motion.

## How it works

A cream section with the eyebrow "HOW IT WORKS" and the sub-line "Five steps. One strand." Five numbered step cards run down a vertical timeline on the left, with a sticky image placeholder panel on the right that swaps its label as each step is reached. The steps are:

1. Collect — a small hair sample taken at home, without pain, in a few minutes, with everything needed included in the kit.
2. Send — the sample goes back in the prepaid envelope provided.
3. Measure — the laboratory measures the elements held in the strand.
4. Understand — the findings arrive as a clear thirty-day map, explained in plain language.
5. Act — practical guidance turns the map into changes at home, at work, and in daily habits.

The sticky panel labels follow the steps, for example "Placeholder: collecting a strand at home" through "Placeholder: acting on the report". The swap is tied to scroll position with no recorded timing; keep all five steps readable in order even if the sticky panel never swaps, and stack the panel above the steps on narrow screens.

## Our expertise

A cream section with the eyebrow "OUR EXPERTISE" and a paragraph about research that can be followed back to its sources, every method published and every result checked against reference laboratories. Below, a quiet row of fictional partner names in text form — Northgate Institute, Harborview Clinic, the Alder School of Medicine, and Kingsway Medical Centre — each with a small labelled logo placeholder, and a "Meet our partners" link to an .example address.

## The science

A section carrying a pale sage-green accent panel, with the eyebrow "THE SCIENCE" and a serif heading about reading a strand the way a tree ring is read. The copy explains that the method began as university research at the Northgate Institute and was refined by a fictional laboratory partner, Strandline Labs, into a test that maps selected elements across roughly thirty days of growth. Two or three short supporting lines describe validation against reference samples and repeatability checks, without invented statistics beyond the participant count already given in the hero.

## Final call to action

A full-width band with a soft teal-to-pink gradient and white text. The serif headline reads "Begin with a single strand of hair". One supporting line offers a thirty-day map of the elements you have been exposed to, plus practical guidance for what to change first. A white pill button reads "Order your test" and points to an .example address. No form, countdown, or discount mechanic appears here or anywhere on the page.

## Footer

The footer is a white rounded card floating on the cream ground, with three link columns grouped in this order: Home, Order a test, What we test; Our story, The science, The report; Journal, FAQs, Contact us, Account, Refund Policy. Social links appear as small text labels. A quiet line reads "© 2026 Strandline Health Ltd. All rights reserved", the contact address hello@strandline-health.example, and a short disclaimer beginning: this test is an exposure assessment laboratory test measuring selected elements in a hair sample, and it does not diagnose or treat any condition. Keep the disclaimer short and complete as written here; do not extend it with invented legal copy.

## Our story — second view

Below the footer, a second full-width view presents the story page: a full-bleed placeholder panel labelled "Placeholder: a hand resting in grass" with opening serif text over or beneath it about the marks time leaves in the cities we live in, the materials we work near, and the choices made for us; hair has been keeping count all along, and the test simply brings that record to the surface. This view is part of the same page, reached by scrolling, and needs no separate navigation state.

## §8A Motion Table

Rendered capture completed at desktop 1440 by 900 and mobile 390 by 844, hovering per scroll step, no consent control clicked: 165 started animations on desktop and 307 on mobile. Marketing-popup and email-capture animations seen in capture are excluded and never built. The element pill cycles in 4000 ms linear on desktop; carousel card width eases in 500 ms cubic-bezier(.4,0,.2,1); panel opacity and filter ease in 500 ms cubic-bezier(.4,0,.2,1) in both viewports; step dots and expanding labels ease width and background colour in 300 ms cubic-bezier(0,0,.2,1) in both viewports; and white buttons ease opacity and filter in 250 ms cubic-bezier(.4,0,.2,1) on mobile. Scroll-linked blur and zoom effects produced no discrete duration and stay not recorded; never substitute an invented number.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Auto | Hero element pill | Cycles through arsenic, nickel, and cadmium | 4000 ms | linear |
| Scroll | Hero image placeholder | Blurs heavily and zooms as the visitor scrolls away from the hero | not recorded, scroll-linked | not recorded |
| Scroll | Hero headline words | Blur and fade out while leaving the hero | not recorded, scroll-linked | not recorded |
| Scroll | Why-section serif lines | Sharpen from blurred to clear and fade in one by one | not recorded, scroll-linked | not recorded |
| Click or scroll | Difference carousel cards | Cards slide sideways; centre card sharp, side cards blurred | 500 ms | cubic-bezier(.4,0,.2,1) |
| Scroll | How-it-works sticky panel | Panel label swaps as each of the five steps is reached | not recorded, scroll-linked | not recorded |
| Hover | Header links and white buttons | Colour, scale, opacity and filter ease on hover | 250 ms | cubic-bezier(.4,0,.2,1) |
| Scroll | Step dots and expanding step labels | Width and background colour ease as steps change | 300 ms | cubic-bezier(0,0,.2,1) |
| Scroll | Section panels | Opacity and filter ease as panels settle | 500 ms | cubic-bezier(.4,0,.2,1) |

## Responsive

Rendered capture ran at both desktop and mobile sizes and confirmed the same core timings at each, but small-screen arrangement itself was not pinned down in observation, so the layout choices below are build decisions. Make conservative choices that preserve order and hierarchy: stack the hero with the text panel first and the image placeholder below it, keep the timeline line crossing the stacked hero, collapse the stats and product card into one column, show carousel cards one at a time with the same previous and next controls, place the sticky steps panel above the timeline instead of beside it, wrap the partner row, and collapse the footer columns into one. Keep headline sizes fluid so the serif lines never overflow, and ensure no horizontal scrolling at a 390 px width.

## What does not exist

- No discount popup, email-capture overlay, or consent banner anywhere on the page.
- No checkout, account area, login flow, or working order form; order links point to .example addresses.
- No real photography, logos, or external media; labelled placeholders only.
- No invented timings, easings, or hex values for any effect or colour.
- No additional steps, partners, statistics, or legal copy beyond what is written above.
- No separate story page navigation; the story is the second view below the footer.

## Build

One self-contained page with semantic landmarks and sections in the stated order. Custom properties for the described colours, fluid clamp serif display type, and transform, opacity, and filter for the scroll-linked effects, driven by scroll position or an intersection observer, using only the rendered durations in the motion table. The carousel is a labelled region with previous and next buttons and a visible centre card; the steps timeline keeps its numbers in the markup order; the element pill exposes all three names to assistive technology even while cycling. Visible focus states on every link and button, and alt-style labels on every placeholder panel.

## Verify

Check the finished page against this prompt: dark split hero with the timeline line crossing both halves; element pill cycling or showing all three names under reduced motion; cream statement sections with oversized serif lines that end fully sharp; carousel centre card sharp with blurred sides and working controls; five steps in order beside or above the swapping panel; sage science panel; teal-to-pink closing band; white rounded footer card; story view below the footer; no popups, no external media, no real brand names, no addresses other than .example; and a 390 px layout with no horizontal scrolling and every section reachable in order.
