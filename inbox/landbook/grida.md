---
title: "Vellum Canvas — An Open Canvas to Design and Create"
sourceUrl: https://grida.co/
siteType: Tech & SaaS
author: agot
tags: saas, design-tool, canvas, ai-models, landing-page
---

# Vellum Canvas — An Open Canvas to Design and Create

## Role

You are a senior product designer and creative developer building a single-page marketing site for a fictional open-canvas design tool called Vellum Canvas. You work with semantic HTML, modern CSS, and vanilla JavaScript, adding a small animation library only where this specification names one. Every brand, model name, person, project, and address on the finished page is invented for this build; nothing on the page refers to a real company, product, model provider, or person.

## Goal

Build one long, bright, editorial product page that feels like a working studio table rather than a software brochure. A quiet top bar carries the wordmark, four navigation items, a sign-in link, and one dark pill call to action. Below it, an oversized two-line headline sits over a scattered collage of tilted artboards: a type study, a colour study, a form study, and small annotations, as if ideas were pinned to a wall. The page then walks through three ways of working — design, present, automate — before opening into a darker, more playful middle: a scene generator, a looping layered world the visitor can drag, a sketch taken in three material directions, one product adapted into a whole campaign, and a rail of fictional generation models. The final third returns to calm: ownership cards about real files, agents, keys, and local models, then forms, a small database table, slides, a closing call to action, and a spare multi-column footer. Motion is soft and exact: short fades with an eight-pixel rise, one very slow infinite pan, and hover states that settle in one hundred fifty milliseconds.

## Rules

- One page only. No routing, no pricing page, no sign-in flow, no working editor, no checkout, no cookie banner, and no chat widget. Every link is an in-page anchor or a labelled placeholder.
- Every visual is a labelled media placeholder: a flat colour field, a generated gradient, or a simple inline SVG study with a caption such as "Placeholder image — chalk terraces study". Never hotlink photography and never reproduce a real screenshot, logo, or model-provider mark.
- Three tiles are video placeholders: a muted, looping, inline video element with a poster placeholder, or an animated gradient labelled "Placeholder video — looping motion study" when no asset exists. Video never carries sound.
- All copy is fictional. Model names, project titles, client names, and statistics are invented, and any amount or count written as copy is spelled out in words, never as a bare figure with a unit attached.
- No prices, no currency symbols, and no currency codes anywhere on the page.
- The only contact address is hello@vellum-canvas.example and it must appear mid-sentence, never as the final token of a sentence.
- Motion values in the motion table are exact. Do not round durations, do not substitute a generic ease, and do not add entrance animation to elements the table leaves still.
- The page must remain readable with JavaScript disabled: artboards, cards, table, and footer render in document order on the white ground.
- Respect prefers-reduced-motion everywhere, following the fallback column of the motion table. On this page the reduced-motion treatment is unusually strict: transitions and animations collapse to effectively instant, and the looping world holds still.

# Replica Specification

## §1 Palette and type

The ground is white #ffffff with a near-white panel tone #fafafa. Primary ink is #202020 for headlines and #0a0a0a for the darkest text and the primary button fill. Secondary text uses #171717 and #262626 at reduced emphasis, hairlines use #e5e5e5 and #e3e3e3, and soft fills use #f5f5f5 and #eeeeee. One deep blue-grey, #101828, appears in product-chrome mockups, and a pale grey #f0f1f2 backs the preview windows. Saturated colour is rationed to small workbench accents only: sky #00a5ef, violet #8d54ff, orange #fe6e00, red #fb2c36, pink #f6339a, and yellow #edb200. Use those six accents for tiny tags, layer chips, and annotation marks — never for large fills, never for body text, and never more than two accents in one viewport-height band. Placeholder artboards may use muted invented fields — fog #d1d5dc, slate #364153, warm stone #44403b, and pale mist #e5e7eb — so the collage reads as studies rather than finished art.

Typography is one grotesque sans family throughout, with a system sans fallback stack, plus a monospace companion for file names, terminal lines, and small technical labels. A serif appears only inside one fictional type-study artboard, as an exhibit, never as page chrome. The hero headline renders at one hundred fourteen pixels on a wide desktop, weight five hundred, line height just above one, tight but not tracked-in. Section headlines render near seventy-eight pixels at the same weight. Body copy is sixteen pixels, small meta text is fourteen pixels, and navigation is sixteen pixels. Headlines break into two short lines by hand — never let a headline wrap wherever it likes; set explicit line breaks so the second line lands as a deliberate echo of the first. Numbers in counters and layer lists use tabular figures.

## §2 Top bar

A container bar, maximum width near fourteen hundred pixels, centred, with sixteen pixels of side padding and generous vertical padding that grows on extra-wide screens. Left: the wordmark "Vellum Canvas" as plain text, no icon. Centre: a navigation group of four items — "Features", "Resources", "Pricing", "Download" — the first two carrying a small chevron that implies a dropdown panel. Right: a quiet "Log in" text link and a dark pill button "Get Started" with fully rounded corners, white text, and forty pixels of height. The bar has no background fill, no border, and no shadow; it floats on the white ground and scrolls away with the page rather than sticking. Dropdown panels, when opened, are white cards with a hairline border, a soft shadow, and the enter treatment from the motion table. Keyboard focus shows a three-pixel ring in a muted tone. On narrow screens the centre navigation collapses behind a single menu button; the wordmark and the dark pill remain visible.

## §3 Hero and artboard collage

The hero opens with the two-line headline "Make room" over "for your ideas." set across nearly the full viewport width, left-aligned, with a short supporting line beneath: "Design, create, and explore on an open canvas." Below that sits one dark download button whose label pairs an operating-system name with a small platform glyph, for example "Download for Linux", and beside it a quieter secondary link. The rest of the hero is the collage: a large central artboard, slightly lowered, flanked by smaller studies at different heights so the group feels arranged by hand. One study is lifted and rotated minus three degrees; the central board sits thirty-six pixels low; a colour study and its annotation sit seventy-two pixels low. Those offsets are layout, not animation — the boards rest there. Artboard captions are small and dry: "Untitled possibilities", "A thought, taking shape", "A study in possibility", "What if", "Leave room for a little unexpected", "A new perspective", "Form and feel", "Explorations", a counter reading "zero zero one to infinity" spelled as words in copy, "Find the feeling", "Warmth, with a little contrast", and "Try the unexpected", with two small diagonal arrows pointing outward. One board shows a percentage readout reaching one hundred percent as its study completes. A "Trusted by people at" strip closes the hero: a single muted line followed by a row of invented wordmarks in grey, evenly spaced, never coloured.

## §4 Three ways of working

A section headline in two lines, "Follow" over "an idea.", introduces three large cards in a row: "Design — Make room to explore, arrange, and design", "Present — Turn your work into slides worth sharing", and "Automate — Connect models and steps to create something new", each with a text link such as "Explore the canvas", "Explore slides", and "Explore the studio engine". Selecting a card, or letting the section scroll into view, swaps a shared preview window beneath the cards. The preview window is a pale #f0f1f2 rounded rectangle with a thin chrome bar on top — three dots and a file name in monospace — and inside it a different miniature scene per card: a canvas with a type exploration reading "Good things take shape" and a specimen line "Regular, forty-eight", a slides scene, and an automation scene with connected steps. A progress indicator under the window fills as the active card advances, and a row of small step labels tracks which scene is showing. The swap uses the preview-enter motion from the table; the outgoing scene is removed, not cross-faded. Cards themselves are white with hairline borders and a radius near sixteen pixels; the active card carries a slightly darker border and full-strength text while inactive cards sit at reduced emphasis.

## §5 Scene generator

A playful panel introduces the generation engine with a two-line headline, "Worlds start here.", repeated once as a large outlined echo behind the solid line. Inside the panel, a prompt field labelled "Describe a world" holds an invented prompt in three short beats, for example "Chalk terraces. Pale fan trees. Room to wander." A button labelled "Generate layers" sits beside a format chip reading "Landscape, sixteen by nine" in words. The generated result is a stack of five labelled layer rows — sky, hills, trees, ground, foreground — each row a thin placeholder strip with its name and a small visibility eye. A caption under the panel reads "One idea. A world of possibilities." Three audience chips — "Game studios", "Product design", "Marketing" — sit above the panel, and a status line reports "Five layers connected" in words. The panel ground is a very dark tone with white text so this section reads as the lights going down before the looping world.

## §6 Looping layered world

The centrepiece is a wide stage showing a five-layer landscape — sky, hills, trees, ground, foreground — built from repeating placeholder strips with transparent tops so the layers overlap like cut paper. The joins are repainted so each strip loops seamlessly, and the layers drift at different speeds to create depth: foreground fastest, sky slowest. A heading pair reads "Build a world." over "Layer by layer.", with a paragraph explaining that the visitor can drag the background horizontally or use the left and right arrow keys, and pause or adjust the motion below. Controls under the stage: a play and pause toggle labelled "Play motion", a speed slider labelled "Speed", and four small tabs — "Artwork", "Seams", "Depth", "Loop" — that switch an annotation overlay explaining each idea, with a "Source artwork" label and a small function glyph marking the generated origin. Dragging moves all five layers together with their relative rates preserved; arrow keys nudge the same offset; releasing the drag lets the slow automatic pan resume from the new position. The automatic pan is the seventy-second linear loop in the motion table, and the speed slider rescales that duration through the observed steps rather than inventing new ones. When the section is off screen or the tab is hidden, the pan pauses. The stage has rounded corners near twenty-four pixels and a hairline border; layer strips never intercept clicks meant for the controls.

## §7 Sketch directions and campaign

Two editorial blocks follow. First, "Same form. New possibilities." — a sketch placeholder on the left captioned "Your sketch, form study zero one", and three material directions on the right, numbered in words: "One — Natural oak, bent plywood", "Two — Brushed aluminium, satin finish", "Three — Smoked resin, translucent", under the lines "Explore materials", "Keep the silhouette. Change the material.", and "Same angle. Same form." Each direction is a figure with a placeholder render, and the three figures arrive with the staggered rise from the motion table. Second, "One product. A whole campaign." — a product placeholder captioned with a monospace file name, a short invented campaign line such as "Quiet sound. A little space for yourself.", and three format figures labelled "Poster, two by three", "Social, one by one", and "Motion, nine by sixteen", the third being one of the muted video placeholders. A status line reads "Three formats, one direction" in words, and a "Works with" row of invented tool wordmarks closes the block. Both blocks sit on white with generous vertical spacing; figures have hairline borders and small captions beneath, never overlaid.

## §8 Model rail

A headline "More ways to create." introduces a horizontal rail of eight fictional model cards. Each card is a tall placeholder image with a model name beneath it in a heading, for example "Halcyon Image Two", "Omni Reel One", "Vector Forge Four", "Fluxfield Pro", "Gemstone Image Three", "Wander Video One", "Seedbed Pro Five", and "Triad Mesh Three" — all invented, none resembling a real provider. The rail scrolls horizontally with scroll snapping, edge fade masks on both sides that reveal as the rail moves, and drag support; a hint line reads "Click an image, scroll to explore, drag horizontally, or use the left and right arrow keys." Clicking a card marks it selected with a darker border and shows its name in a small status line; it never navigates away. A text link "Explore all models" closes the section. Card images keep a fixed portrait aspect ratio, and the rail must not cause page-level horizontal overflow at any width.

## §9 Ownership cards

A calm two-line headline, "Your work." over "Your workspace.", with the supporting line "Real files, in your own folders. Keep your projects on your computer, and keep using the tools you love." Beneath it, a masonry-like grid of six cards. One: "Make it your own" — a miniature file browser showing an invented project file and a still-life placeholder, captioned with a projects path. Two: "Your agent" — copy explaining that a coding agent or personal scripts can create assets and save them into the project through a command-line tool, with a small terminal block showing a prompt glyph and an invented command, and two invented agent names as chips. Three: "Connect your subscription" — copy about bringing an existing plan, marked "Experimental, supported text models". Four: "Library" — "Great references are already built in", marked "Free to use". Five: "Zero data retention" — copy about choosing how requests are handled through supported providers. Six: "Bring your own key" — one balance or a personal key, with two invented provider rows. A seventh wider card, "Local models", explains running supported text models on the visitor's own computer so requests stay on the machine. Cards are white or #fafafa with hairline borders, radius near sixteen pixels, a small heading, two lines of copy at most, and one text link each. Nothing in this grid animates on scroll beyond the shared reveal.

## §10 Forms, database, and slides

Three quieter product blocks share one rhythm: headline, one sentence, one text link, one miniature interface. Forms: "Design a form, share it, and collect responses. Give the questions the same care as the rest of your work." The miniature is a small event form with fields for a name, an email address, and an open question, plus a dark submit button; submitting shows an inline thank-you line and sends nothing. Database: "Bring your records into view. Organize data and work with the details behind your projects." The miniature is a table with columns for project, status, and owner, and four invented rows with statuses such as "In progress", "Review", "Draft", and "Ready", owners given as invented first names. Slides: "Turn ideas into a story worth sharing. Make slides with the freedom of an open canvas." The miniature is a slide strip of three thumbnails with one enlarged. Each miniature sits in a pale rounded frame with the same thin chrome bar as the preview window, so the whole page feels like one product seen from several sides.

## §11 Closing and footer

The closing block centres a headline "Start creating." with the dark download button repeated and two quiet links beside it, one for installing the command-line tool and one for documentation. The footer is a container with five columns: a brand column with the wordmark and three community links, then "Product", "Resources", "Contact", and "Legal" columns of small text links, all invented destinations rendered as in-page anchors. A bottom row carries a copyright line with an invented company name and the words "All rights reserved". The footer ground stays white with a hairline top border; no dark footer band, no newsletter field, no social icons beyond text labels. Write to hello@vellum-canvas.example for press and partnership questions, and that sentence is the only place the address appears.

## §8A Motion table

Source labels are exact: CDP means the value was captured from the rendered page, CSS means it was measured in the served stylesheet, and JS means it was read as a literal in the served script chunks. Where CDP and CSS disagree, the table keeps both and says which one to build.

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Source | Reduced-motion fallback |
|---|---|---|---|---|---|---|
| 1 | Preview window scene swap, card select or scroll into view | opacity zero to one, translateY eight pixels to zero | five hundred twenty milliseconds, no delay | cubic-bezier(0.22, 1, 0.36, 1) in the stylesheet; the rendered capture reported the same duration with a linear easing field, so build the stylesheet curve | CDP duration, CSS easing | Scene appears instantly, no rise |
| 2 | Looping world layer pan, automatic while on screen | background position from zero to minus one tile width, repeating | seventy thousand milliseconds per loop at the default speed; the speed control rescales through ninety-three thousand three hundred thirty-three, one hundred fifty-five thousand five hundred fifty-six, three hundred eighteen thousand one hundred eighty-two, and eight hundred seventy-five thousand milliseconds | linear | CDP and CSS agree on the base loop | Pan stopped, layers rest at the dragged offset |
| 3 | Buttons and pills, hover | background colour to the hover tone | one hundred fifty milliseconds, no delay | cubic-bezier(0.4, 0, 0.2, 1) | CDP | Colour changes instantly |
| 4 | Story panel activation | opacity point four five to one, translateY eight pixels to zero | five hundred milliseconds, fill both | default ease, no curve stated in the stylesheet | CSS | Panel appears instantly |
| 5 | Material and campaign figures, section reveal | opacity zero to one, translateY twelve pixels to zero | six hundred fifty milliseconds, stagger zero, eighty-five, and one hundred seventy milliseconds across the three figures | cubic-bezier(0.22, 1, 0.36, 1) | CSS | Figures appear instantly, no stagger |
| 6 | Wordmark and logo marquee, automatic | translateX zero to minus fifty percent, repeating | duration set per instance by a custom property, no single value stated | linear | CSS | Marquee holds still, list remains readable |
| 7 | Dropdown and popover enter and exit | opacity and a small translate, in and out | one hundred fifty milliseconds each way | ease | CSS | Panels appear and vanish instantly |
| 8 | Accordion open and close | height zero to content height and back | two hundred milliseconds | ease-out | CSS | Height changes instantly |
| 9 | Text caret blink in fields | opacity one to zero and back, repeating | one thousand two hundred fifty milliseconds | ease-out | CSS | Caret steady |
| 10 | Progress indicator fill | width zero to full | one thousand milliseconds, repeating while loading | ease-in-out | CSS | Static full bar with a text status |
| 11 | Shimmer placeholder sweep | background position across the tile, repeating | two thousand milliseconds | linear | CSS | Flat placeholder, no sweep |
| 12 | Rail edge fade masks, horizontal scroll | mask opacity at each edge as the rail moves | scroll-driven, one millisecond nominal duration bound to the scroll timeline | ease-in-out | CSS | Static edge fades |
| 13 | Section reveal, scroll into view once | opacity zero and a small rise to rest | eight hundred fifty milliseconds, triggered when twelve percent of the block is visible, once only | cubic-bezier(0.22, 1, 0.36, 1) | JS | Content visible immediately |
| 14 | Story description expand and collapse | height zero to auto with opacity zero to one | three hundred fifty milliseconds | cubic-bezier(0.22, 1, 0.36, 1) | JS | Height changes instantly |
| 15 | Mobile drawer slide | translateY from off-canvas to rest, with overlay fade | five hundred milliseconds | cubic-bezier(0.32, 0.72, 0, 1) | JS | Drawer appears instantly |
| 16 | Shared keyframe presets for small overlays | opacity and scale keyframes | eight hundred milliseconds for the long preset, three hundred milliseconds for the short preset, four hundred fifty milliseconds for the exit preset | cubic-bezier(0.25, 0.1, 0.35, 1) short, cubic-bezier(0.4, 0, 0.1, 1) exit | JS | Overlays appear instantly |
| 17 | Utility transitions on links, chips, and inputs | colour, border colour, opacity, or transform | one hundred, one hundred fifty, two hundred, three hundred, or five hundred milliseconds depending on the utility | cubic-bezier(0.4, 0, 0.2, 1) default | CSS | Instant |
| 18 | Whole-page reduced-motion override | every transition and animation on the page | point zero one milliseconds, effectively instant, with smooth scrolling disabled | not applicable | CSS | This row is the fallback |

Library guidance: rows thirteen to sixteen come from a declarative animation library in the original build; a free alternative is the Web Animations API with an IntersectionObserver for the twelve-percent trigger, which reproduces every value in the table without a dependency. Rows one, four, and five are plain CSS keyframes. Row two is a CSS background-position loop per layer with different tile widths per layer to fake parallax rates. Row twelve uses scroll-driven animations where supported and falls back to static masks elsewhere.

## Responsive behaviour

At three hundred ninety by eight hundred forty-four the hero headline renders at forty-six pixels, the page shows no horizontal overflow, and the collage stacks into a single column with the central artboard first and the studies below it at reduced rotation. The three working cards stack vertically with the preview window beneath the active card. The looping world keeps all five layers and both controls, with the speed slider full width. The model rail still scrolls horizontally inside its own container. Ownership cards become one column, the database table scrolls inside its frame rather than widening the page, and footer columns wrap two per row. Touch targets stay at least forty pixels tall. Between tablet and desktop widths the container caps near fourteen hundred pixels for the top bar and wider for the footer, headlines scale fluidly between the mobile and desktop sizes, and the collage offsets shrink proportionally rather than jumping.

## What not to build

- No real editor, canvas engine, generation backend, or model integration; every scene is a labelled placeholder.
- No pricing table, plan comparison, checkout, or account creation.
- No real provider names, logos, or model names; the eight model cards stay invented.
- No dark-mode toggle, theme switcher, or language picker.
- No cookie banner, consent wall, chat widget, or newsletter form.
- No autoplay audio, no sound-on video, and no video longer than a short loop.
- No parallax on ordinary sections; only the looping world layers move with scroll or drag.
- No entrance animation on the footer, table rows, or ownership card text beyond the single shared reveal.

## Build order

1. Semantic skeleton: top bar, hero with collage, three working cards with preview window, scene generator, looping world, sketch and campaign blocks, model rail, ownership grid, forms, database, slides, closing, footer.
2. Palette and type tokens from section one, then placeholder artboard and figure components with captions.
3. Preview-window scene swapping and the progress indicator.
4. Looping world layers, drag and arrow-key control, play and pause, and the speed steps from the motion table.
5. Model rail scrolling, edge masks, and selection state.
6. Motion table rows in order, then the reduced-motion override as a single global rule.
7. Responsive passes at mobile, tablet, and wide desktop, checking for horizontal overflow at each.

## Verification

- Confirm the hero headline is one hundred fourteen pixels on a wide desktop and forty-six pixels at three hundred ninety pixels wide, with no horizontal overflow at either size.
- Select each of the three working cards and confirm the preview scene swaps with the five hundred twenty millisecond rise and no cross-fade.
- Watch the looping world for one full cycle at default speed, drag it, nudge it with both arrow keys, pause it, and step the speed control through every value in row two.
- Hover every button and confirm the one hundred fifty millisecond background transition with the specified curve.
- Scroll the material and campaign figures into view and confirm the eighty-five millisecond stagger steps.
- Enable reduced motion and confirm transitions collapse to instant, the world holds still, and all content remains reachable.
- Disable JavaScript and confirm the page reads top to bottom with every placeholder labelled.
- Search the finished page for prices, currency marks, real provider names, and any contact address other than the single fictional one placed mid-sentence.
