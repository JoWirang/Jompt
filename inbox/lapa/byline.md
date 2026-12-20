---
title: The Paperstatic Review
sourceUrl: https://www.bylinebyline.com
siteType: Art, Culture & Media
author: agot
tags: online magazine, print issue, editorial grid, marquee, culture essays
---

# The Paperstatic Review

## Role

You are a senior front-end engineer and editorial designer rebuilding a single magazine homepage as a faithful structural and motion replica with entirely fictional branding, headlines, writers, and subjects. Work from this specification alone. Match the grey paper field, near-black ink, oversized mixed-serif typography, dense article grid, issue marquee, fixed colour button, and every measured timing value below. Do not invent article pages, checkout, accounts, or a working shop.

## Goal

Build one very long editorial homepage for The Paperstatic Review, a fictional online and print culture magazine devoted to niche observations, costume sagas, deep cuts, and deep dives. The page opens with a spare navigation bar, a huge wordmark, two rotating cover features with previous and next controls, and a repeating issue marquee. Below, a dense river of article blocks mixes categories, headlines, standfirsts, and writer credits, interrupted by a cover section and an archives section near the end. A fixed colour-changing button floats at the lower right. Every photograph is replaced by a labelled placeholder panel; no person is pictured.

## Rules

- Fictionalize everything: the magazine name, issue name, headlines, standfirsts, writers, photographers, stylists, subjects, and credits in this specification are invented for the replica.
- Use no real logos, no real cover photography, and no photographs of people. Where a photograph would appear, render a labelled placeholder such as "Placeholder photograph: studio portrait study" inside a toned panel with a simple geometric motif.
- Amounts and prices, if mentioned at all, are written in words with no currency symbol and no currency code. Prefer to omit prices entirely; the shop is a navigation label only.
- Links are inert in-page anchors or fictional addresses ending in .example placed mid-sentence, for example send pitches to pitch@paperstatic.example with a short outline, never as the final token of a sentence.
- Keep the page a single homepage. Navigation labels, category labels, and article blocks must not navigate to invented sub-pages.
- The source stylesheet contained no reduced-motion block, so the fallback in this specification is an accessibility requirement added for the replica, labelled as such in code comments.
- Motion values are measured or rendered values. Where a component exists in CSS but was never triggered during capture, say so in the motion table source column and implement the measured CSS anyway.
- Headline typography mixes several serif voices. Use locally available serif families with distinct characters: a compressed Times-like serif for credits and categories, a soft display serif for headlines, a grotesque for interface labels, and a script-like accent sparingly. Never load a real publication font file.

# Replica Specification

## §1 Palette and type

### Palette

- Paper grey background: #dedede, held in a background custom property and used across the page, navigation panel, modal faces, and the colour button backing.
- Ink: #070707, held in a text custom property and used for type, borders, hamburger bars, search underline, and sparkle marks.
- Pure black #000000 for opaque modal backing and spinner border; pure white #ffffff for spinner face and inverse labels.
- Electric blue: #0533ff, with a pure blue #0000ff utility variant, for rare link and accent moments only. Blue must stay a surprise, never a theme.
- Dusty pink: #e5a1a8 for a single soft accent block or category wash.
- Pale panel: #efefef for raised surfaces on the grey field.
- Mid greys: #9ca3af for muted metadata, #e5e7eb for hairlines on light panels.
- Loading pulse greys: hsla(0, 0%, 65%, 0.8) at rest and hsla(0, 0%, 78%, 0.8) at the pulse midpoint, used behind every placeholder image while it loads.
- Modal scrim: rgba(0, 0, 0, 0.4). Scrollbar thumb: rgba(0, 0, 0, 0.3) with a five-pixel transparent border and padding-box clipping.
- The colour changer cycles the background and text custom properties through alternate pairings. Exact alternate pairings were not extracted, so implement three tasteful fictional pairings, grey with ink, pale pink with ink, and ink with paper grey, and label the cycle an implementation choice rather than a measured palette.

### Type

- Wordmark and issue marquee: enormous display serif, fluid between seventy-two and one hundred and seventy-six pixels, tight line height near zero point nine, uppercase for the marquee phrase.
- Cover feature headlines: sixty to ninety-six pixels on desktop, weight normal, line height near one, mixed case with occasional italic words.
- Article block headlines: twenty-four pixels on mobile rising to thirty-six pixels on large screens, line height tight, with orphan prevention so the last word never sits alone.
- Standfirsts: sixteen pixels rising to eighteen pixels on large screens, line height about twenty-eight to thirty-two pixels.
- Categories and credits: uppercase, twelve to fourteen pixels, letter spacing wide, compressed serif for credits and grotesque for categories. Writer credit pattern is the word "By" on its own line or inline, then the fictional name in uppercase.
- Navigation labels: fourteen to sixteen pixels, uppercase for categories, sentence case for utility links.
- Section headings such as Latest, On the Cover, and From the archives: thirty-six to seventy-two pixels display serif, sometimes split across two lines with the second line indented.

### Geometry tokens

- Article image aspect ratio sixteen to thirteen for grid blocks; cover feature image minimum height three hundred pixels.
- Modal radius ten pixels, padding twenty-four pixels, margin eight pixels. Search result block radius sixteen pixels. Pill buttons radius nine hundred and ninety-nine pixels. Colour button height thirty pixels and width one hundred and fifty pixels on mobile, height forty pixels and width one hundred and seventy pixels on larger screens, fixed one point five rem from the bottom and zero point four rem from the right, moving to one rem from the bottom on larger screens.
- Hamburger bars: forty pixels wide, three pixels tall, ink coloured, transitioning over four hundred milliseconds.
- Borders are one-pixel solid ink for category rules, article separators, and the open navigation panel. The page feels printed: rules and type do the work, shadows almost never appear.

## §2 Navigation bar

A top bar carries utility links About, Archive, Editors' Letter, Newsletter, Shop, Subscribe, and Sign In, with a category row beneath or beside it: Features, On The Rise, Essays, Culture, Internet Brain, Fiction. Each category item may carry tiny sparkle marks that fade in and out on a five-thousand-millisecond ease loop, opacity zero at the ends and full opacity between ten and eighty percent of the cycle, with both fill mode. The wordmark "The Paperstatic Review" sits large in the header area; the measured page title element is a single word, but the replica wordmark is the full fictional name set in the display serif.

On smaller screens a hamburger of three ink bars, each forty by three pixels with a four-hundred-millisecond transition, opens a full-height panel that slides in from translateX one hundred and ten percent and opacity zero to rest over five hundred milliseconds ease-in-out, transform origin right, background paper grey, one-pixel ink border, height one hundred small-viewport-height units. Closing reverses with the slide-out keyframes over five hundred milliseconds ease-in-out both fill, ending at translateX one hundred and ten percent and opacity zero with overflow hidden. Panel links repeat Archive, About, Shop, Subscribe, and Sign In. These panel timings are CSS measured; the panel was not opened during rendered capture, so do not claim rendered confirmation.

Search, when opened, shows a bar with a three-pixel ink underline that grows from width zero to one hundred percent over one thousand five hundred milliseconds with cubic-bezier(0.65, 0.03, 0.15, 0.95), infinite, positioned one point five pixels below the bar. Search result blocks scale from zero point five to one over two hundred milliseconds with cubic-bezier(0.25, 0.46, 0.45, 0.94) both fill, in a one-to-two column grid with twelve-pixel gap. Stagger result delays in one-hundred-millisecond steps; measured inline delays run from zero to at least one thousand nine hundred milliseconds in one-hundred-millisecond increments across the page, and stylesheet delay utilities run from one hundred to nine hundred milliseconds.

## §3 Cover features

Two large features rotate at the top. Each has a full-bleed placeholder photograph panel, a huge headline, a standfirst, and credit lines for writer, photographs, styling, and grooming, all fictional. Previous and next article buttons sit at the sides with accessible labels "view previous article" and "view next article". On hover, the first button pokes left and the last pokes right: keyframes translate X to minus or plus ten pixels at ten and thirty percent, back to zero at twenty, forty, and one hundred percent, running two thousand milliseconds ease-in infinite with important priority, and only when the button is not disabled.

Feature one, exactly: headline "A fictional pop star's final fantasy is happening now", standfirst "The culture maven, former sketch cast member, and stage lead is still dreaming.", credits "By June Halloway", "Photographs by Petra Lind", "Styling by Marco Fenn for a fictional studio", "Grooming by Ana Ruiz". Feature two, exactly: headline "A painter's mystical worlds", standfirst "Inspired by old artifacts and spiritual symbolism, the city artist recreates her dreams in fantastical paintings.", credits "By Megan Hartley", "Photographs by Ruth Calloway". Placeholder panels are labelled "Placeholder photograph: cover portrait study" and "Placeholder photograph: painter in studio study", with no person depicted.

Feature images fade and settle with keyframes from opacity zero and scale zero point nine five to opacity one and scale one. The keyframes are measured; the duration applied to them was not isolated in the stylesheet census, so apply six hundred milliseconds ease-out as an implementation choice and label it as such in a code comment. Behind every image, the loading pulse runs three thousand milliseconds infinite, background shifting between the two measured greys; rendered capture recorded this pulse extensively, with per-image delays spread across the scroll, confirming the three-thousand-millisecond duration. Rendered easing for the pulse read as linear while the stylesheet shorthand carries cubic-bezier(0.4, 0, 1, 1); follow the rendered value, linear, and note the discrepancy in a comment.

## §4 Issue marquee

Directly under the cover features, a marquee repeats the phrase "THE DAYDREAM ISSUE" twenty times in enormous uppercase display serif. The measured animation is six thousand milliseconds linear infinite, translating the content from zero to minus one hundred percent; rendered capture recorded twenty marquee animation events at six thousand milliseconds linear with zero delay, one per repeated copy. Each copy is a full phrase unit; the track must loop without a visible jump, so size each unit identically and translate by exactly one unit width per cycle in implementation, while keeping the six-thousand-millisecond linear timing. Pausing on hover is supported by a measured paused play-state utility; apply it to the marquee.

## §5 Latest river of article blocks

Heading "Latest" introduces a dense grid of article blocks, close to two hundred in the measured page; the replica should render at least forty-eight blocks so the river feels endless, generated from a fictional data list with varied categories. Each block contains a placeholder image panel at sixteen-to-thirteen aspect ratio with the loading pulse behind it, a category label in uppercase, a headline at twenty-four to thirty-six pixels, an optional standfirst, an issue tag such as "The Daydream Issue" or "Evergreen", and a writer credit in uppercase compressed serif. Blocks are separated by one-pixel ink rules and generous vertical padding. Layout alternates: some rows pair a wide block with a narrow block, some rows run three across, and occasional full-width blocks break the rhythm. On large screens the grid uses the one-thousand-and-twenty-four-pixel breakpoint as its main switch, with fifty-six measured media queries at that width, plus height-aware variants at eight-hundred and six-hundred-and-fifty-pixel maximum heights for the cover area.

Fictional block examples, exactly, to seed the data list and then vary:
- Culture — "In the city, even the toddlers are performance artists" — standfirst "At a fictional performance space, fifty strangers took their cues from a one-year-old in an experiment in mimicry, play, and the dissolution of ego." — By Fern Alder.
- Essays — "My year of waiting rooms and despair" — By Isabel Hart.
- On The Rise — "A stylist makes getting dressed feel like a good fantasy" — By Tomas Grey.
- Fiction — "Tristes Tropiques, retold" — By Paris Reid.
- Internet Brain — "There are no gardens on the internet" — standfirst "What happens when we stop thinking of the internet as somewhere and start thinking of it as something?" — By Emily Marsh.
- Culture — "A corner restaurant is a study in friendship and food" — By Megan Hartley.
- Essays — "Where one of us begins" — standfirst "Losing my sister meant learning our existences were more tied, and more eternal, than I could have imagined." — By Emily Marsh.
- Features — "When private fantasies go public" — By Senna Vale.
- Style — "The out of body gift guide" — By Madeline Ortiz.
- Fiction — "The corner table" — By Jack Irwin.
- Culture — "How did you do it? A duo on the vision behind their new album" — By Ali Royal.
- Essays — "Too far" — By Ella Emory.

Hover behaviour on blocks is restrained: a wiggle keyframe exists, rotating minus two degrees and translating minus five pixels at twenty-five percent, then plus two degrees and plus five pixels at eighty percent, and buttons or links marked no-wiggle suppress animation on hover, as do disabled buttons. The element that triggers the wiggle and its duration were not isolated, so apply the wiggle to category labels on block hover over four hundred milliseconds as an implementation choice, labelled in a comment, and honour the no-wiggle suppression exactly. Utility transitions on interactive elements run one hundred and fifty milliseconds with cubic-bezier(0.4, 0, 0.2, 1) for colour, background, border, opacity, shadow, transform, and filter.

## §6 On the Cover and archives

Midway, a section headed "On the Cover" repeats the painter feature as a wide block with its category, standfirst, and credit, acting as a printed contents highlight. Near the end, a section headed "From the archives" with a link "Explore past issues" presents three archive cards: "World Wide Wonder" with standfirst "How the selfie set us free" by Taylor Lorne; "The Beauty Issue" with standfirst "The truth in our digital reflections" by Sable Yong; and "Evergreen" with standfirst "Sext education: a decade of messages became a study in intimacy, performance, and control" by Tomas Grey. Each card has a placeholder cover panel labelled with its issue name, a category or issue label, headline, standfirst, and credit. Keep the same block anatomy as the river so the page reads as one system.

## §7 Newsletter modal, generic modal, and colour button

A newsletter modal exists in CSS: a fixed full-viewport flex wrapper at z-index nine thousand nine hundred and ninety-nine, centring its card, appearing with keyframes from scale zero and rotate zero to scale one and rotate three turns over one thousand milliseconds with cubic-bezier(0.31, 0.62, 0.5, 1.1). That playful spin is measured; implement it exactly, triggered by the Newsletter and Subscribe labels, with an email field and a submit button that does nothing beyond closing. A generic modal wrapper is fixed full-screen with scrim rgba(0, 0, 0, 0.4), z-index one hundred, fading the scrim from transparent to the scrim colour over three hundred milliseconds with cubic-bezier(0.39, 0.575, 0.565, 1) both fill, while the card scales from zero to one over three hundred milliseconds with cubic-bezier(0.25, 0.46, 0.45, 0.94) both fill, radius ten pixels, padding twenty-four pixels. An opaque variant fades the scrim to pure black instead. Neither modal was opened during rendered capture; timings are CSS measured only.

The fixed colour button at lower right transitions scale over one hundred milliseconds ease-in-out, scaling to one point one on hover and back to one on active press. Its backing panel is inset six pixels from the top and eight from the left on mobile, eight and six on larger screens, filled with the background custom property. Clicking cycles the background and text properties through the fictional pairings in section one. A loading spinner exists for async states: a circular bordered badge rotating from zero to three hundred and fifty-nine degrees over two thousand milliseconds linear with a five-hundred-millisecond delay, infinite, padding eight pixels, white face, two-pixel black border. A generic spin utility rotates one turn over one thousand milliseconds linear infinite.

## §8 Footer

Footer links: Instagram and Twitter as fictional text labels, FAQ, Pitch, a fictional copyright line with the year written as two thousand twenty-four, and a Back to Top control that scrolls to the top. Keep the footer spare, one rule above it, uppercase small labels, and no address, phone, or real handle. Pitch copy may invite writers to send pitches to pitch@paperstatic.example with a short outline and two clips, placed mid-sentence as shown.

## §8A Motion Table

| Trigger | Element / property | From to | Duration / delay / stagger ms | Easing | Source |
|---|---|---|---|---|---|
| Continuous | Issue marquee content transform | translateX 0 to translateX minus 100 percent | 6000 / 0 / twenty copies | linear | CDP rendered |
| Image loading | Placeholder image background pulse | hsla grey 65 percent to 78 percent and back | 3000 / per-image spread / none, infinite | linear rendered, cubic-bezier(0.4, 0, 1, 1) in CSS | CDP rendered |
| Hover, not disabled | Previous feature button transform | 0 to minus 10px at 10 and 30 percent, 0 at 20, 40, 100 percent | 2000 / 0 / none, infinite | ease-in | CSS measured |
| Hover, not disabled | Next feature button transform | 0 to plus 10px at 10 and 30 percent, 0 at 20, 40, 100 percent | 2000 / 0 / none, infinite | ease-in | CSS measured |
| Feature change | Feature image opacity and scale | opacity 0 scale 0.95 to opacity 1 scale 1 | not isolated / 0 / none | not isolated | CSS measured keyframes only |
| Continuous | Category sparkle opacity | 0 at ends, 1 between 10 and 80 percent | 5000 / 0 / none, infinite both | ease | CSS measured |
| Menu open | Navigation panel transform and opacity | translateX 110 percent opacity 0 to rest opacity 1 | 500 / 0 / none | ease-in-out | CSS measured |
| Menu close | Navigation panel transform and opacity | rest opacity 1 to translateX 110 percent opacity 0 | 500 / 0 / none, both fill | ease-in-out | CSS measured |
| Menu toggle | Hamburger bars, all properties | rest to crossed state | 400 / 0 / none | ease, not stated | CSS measured |
| Search open | Search underline width | 0 to 100 percent | 1500 / 0 / none, infinite | cubic-bezier(0.65, 0.03, 0.15, 0.95) | CSS measured |
| Search results | Result block transform scale | 0.5 to 1 | 200 / stagger 100 steps to 1900 inline / both fill | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CSS measured |
| Modal open | Modal scrim background | transparent to rgba(0, 0, 0, 0.4) | 300 / 0 / none, both fill | cubic-bezier(0.39, 0.575, 0.565, 1) | CSS measured |
| Modal open | Modal card transform scale | 0 to 1 | 300 / 0 / none, both fill | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CSS measured |
| Modal open, opaque | Opaque scrim background | transparent to #000000 | 300 / 0 / none, both fill | cubic-bezier(0.39, 0.575, 0.565, 1) | CSS measured |
| Newsletter open | Newsletter wrapper scale and rotate | scale 0 rotate 0 to scale 1 rotate 3 turns | 1000 / 0 / none | cubic-bezier(0.31, 0.62, 0.5, 1.1) | CSS measured |
| Hover | Colour button scale | 1 to 1.1, active back to 1 | 100 / 0 / none | ease-in-out | CSS measured |
| Hover | Interactive utility properties | rest to hover colours and transform | 150 / 0 / none | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured |
| Hover | Article category wiggle rotate and translate | 0 to minus 2deg minus 5px, then plus 2deg plus 5px | not isolated / 0 / none | not isolated | CSS measured keyframes only |
| Hover, suppressed | Disabled or no-wiggle button and link animation | any to none | instant / 0 / none | none | CSS measured |
| Scrollbar hover | Scrollbar thumb background | rgba(0, 0, 0, 0.3) to darker | 1000 / 0 / none | ease | CSS measured |
| Loading | Spinner badge rotation | 0deg to 359deg | 2000 / 500 / none, infinite | linear | CSS measured |
| Loading | Generic spin utility rotation | 0 to 1 turn | 1000 / 0 / none, infinite | linear | CSS measured |
| Delay utilities | Staggered element animation delay | 100 to 900 in stylesheet, 0 to 1900 inline | delay only / 100 steps / stagger | inherits element easing | CSS measured |

Library notes: no motion library literals were found in the JavaScript chunks; there are no duration, stagger, stiffness, damping, or spring values to report, and the two ease arrays found belong to framework internals, not page choreography. Intersection observers exist, two references, consistent with lazy image loading; thresholds were not extracted. Implement everything with plain CSS keyframes and transitions; no animation library is needed, and the free alternative to any framework is vanilla CSS plus a small script for the feature rotator, menu, modals, search, and colour cycle.

Reduced-motion fallback, added for the replica because the source had none: under prefers-reduced-motion reduce, stop the marquee, sparkles, pulse, poke, wiggle, and newsletter spin, show modals and the menu panel instantly at their end states, and keep the colour button functional without scale.

## Responsive

Measured breakpoints: four hundred, four hundred and fifty, six hundred and forty, seven hundred and sixty-eight, one thousand and twenty-four, one thousand two hundred and eighty, one thousand four hundred, and one thousand five hundred and thirty-six pixels, with height-aware cover variants at maximum heights of eight hundred and six hundred and fifty pixels combined with the one-thousand-and-twenty-four width. Below one thousand and twenty-four, article blocks stack in one column, cover headlines step down, utility links move into the slide-in panel, and the colour button uses its smaller thirty-by-one-hundred-and-fifty size. At seven hundred and sixty-eight and above, two-column rows appear. At one thousand and twenty-four and above, the full mixed grid, category row, and larger colour button apply. Rendered mobile emulation at three hundred and ninety by eight hundred and forty-four pixels gave scroll width equal to viewport width with no horizontal overflow and a very tall page, about sixty thousand pixels, reflecting the near-two-hundred-block river; the replica with forty-eight or more blocks must still show no horizontal overflow at that width.

## What does not exist

- No article pages, no shop catalogue, no checkout, no account dashboard, and no comment system on this homepage.
- No video element and no video file reference in the served homepage code; do not add a hero video.
- No source maps were available for any JavaScript chunk; every map request returned not found, so no original source recovery is claimed.
- No reduced-motion stylesheet block in the source; the fallback above is an added accessibility requirement, not a measured behaviour.
- No spring physics, no scroll-linked parallax, and no JavaScript motion literals were measured.
- No live-browser observation was performed for this specification; structure comes from served markup and text, motion from CSS dissection and rendered capture during load and stepped scroll. The menu panel, search, modals, newsletter spin, colour cycle pairings, feature fade duration, and wiggle trigger remain CSS-measured or not isolated, exactly as labelled in the table.
- No real people, real headlines, real credits, real addresses, or real contact details.

## Build

Build a single static page with semantic landmarks: header navigation with category row, main with cover features, marquee, latest river, cover highlight, archives, and footer, plus fixed colour button and modal layers. Generate article blocks from a fictional data array so the river can reach forty-eight or more blocks without hand-writing each one, varying category, headline, standfirst presence, issue tag, and credit from the seed examples. Placeholder panels use layered CSS gradients and simple inline SVG geometry with visible labels and accessible names, and the loading pulse sits behind each panel until a simulated load completes. The feature rotator swaps the two cover features with previous and next buttons, honouring the poke hover and disabled suppression. The marquee duplicates its phrase unit, pauses on hover, and stops under reduced motion. Keep JavaScript small: rotator, menu panel, search overlay, modals, colour cycle, and back-to-top only.

## Verify

- Check the header fences, title uniqueness, and that the fictional magazine name appears consistently while no real brand root appears outside the source address.
- Confirm the marquee runs six thousand milliseconds linear, loops seamlessly, and pauses on hover.
- Confirm placeholder panels pulse over three thousand milliseconds linear while loading and settle without layout shift.
- Hover the previous and next feature buttons and confirm the ten-pixel poke over two thousand milliseconds ease-in, and that disabled or no-wiggle controls do not animate.
- Open the menu panel and confirm the five-hundred-millisecond ease-in-out slide from translateX one hundred and ten percent, then close it with the reverse.
- Open search and confirm the underline grows over one thousand five hundred milliseconds with the measured easing, and result blocks scale in over two hundred milliseconds with one-hundred-millisecond stagger steps.
- Open the newsletter modal and confirm the one-thousand-millisecond spin to three turns with cubic-bezier(0.31, 0.62, 0.5, 1.1), and the generic modal scrim and card at three hundred milliseconds with their measured easings.
- Hover the colour button and confirm scale one point one over one hundred milliseconds ease-in-out, then click to cycle the paper and ink pairing.
- Check three hundred and ninety pixel width for no horizontal overflow, stacked blocks, and a readable wordmark.
- Confirm no currency symbol or code appears, fictional addresses end in .example mid-sentence, and no person photograph or real contact detail exists.
