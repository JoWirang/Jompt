---
title: Rosevolt Studio
sourceUrl: https://somestrstudio.com/
siteType: Agency & Studio
author: tole
tags: design-studio, outline-wordmark, gradient-hero, project-grid, marquee
---

# Rosevolt Studio

## Role

You are a front-end developer building the website of Rosevolt Studio, a fictional digital design studio. The site has two views. The homepage is the primary build: a thin header, a full-screen white hero carrying two short slogan lines above a giant thin pink outline wordmark with a pink-to-orange gradient rectangle overlapping its centre, an intro paragraph with a bobbing scroll arrow, services presented as large stacked white rounded cards on a pale grey ground with a small pager, a numbered process list, projects in a loose scattered grid of large still panels with small captions, a feed row of square panels, and a black footer with huge "Let's talk" text. The second view is one project page, reached from its card on the homepage: a full-bleed pink-red panel hero carrying a giant white marquee line, client and services details, a large project heading with a short intro that ends mid-sentence, a "Similar Projects" row, a credits list, and the same black footer. No real photography, video, or artwork is loaded anywhere: every image area is a labelled placeholder box in a flat tone, and no video or audio element exists.

## Goal

The site should feel like a poster that learned to scroll. White space does most of the work, black text stays small and plain, and one electric magenta carries the identity: the outline wordmark, the bold half of the slogan, the loading letters, and the accents. A pink-to-orange gradient panel sits across the middle of the wordmark like a strip of sunset taped over a drawing, and the project panels below answer it with saturated blocks of orange, yellow, deep blue-purple, and red. Type splits into two voices: a large thin outline serif for the wordmark and the first word of each slogan line, and a bold plain sans-serif for the second word of each slogan line and for headings, with a small plain sans-serif for body copy and captions. Motion is restrained and mostly hover- and scroll-driven: content blocks fade in while rising as they enter view, project panels blur under the pointer, captions come and go, navigation labels change colour, and the small scroll arrow bobs up and down forever. The hero panel grows across the wordmark once on load, and everything ends settled and fully readable.

## Rules

- Use only the fictional studio name, project names, people, places, and copy in this prompt. Invent no further clients, statistics, prices, dates, awards, or contact details.
- Keep the palette to the three measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity. The hero gradient runs from the measured magenta to a plain orange named in words only.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- On load the slogan lines and giant outline wordmark are present first, then the gradient panel grows across the centre of the wordmark over 1100 ms with a strong ease-in-out curve, and rests there. The header wordmark fades in over 250 ms and the introductory overlay clears over 600 ms.
- The project page likewise renders in its final visible state, with its marquee line static. No spaced-letters loading screen and no marquee drift are built.
- Project media are still placeholder panels. No video element is built. Panels and text blocks reveal once as they enter view, fading in while rising over 300 ms, and panel artwork fades in over 300 ms as it arrives; everything then rests fully visible.
- The services pager is static text. No paging behaviour exists behind it.
- Navigation items, the view-all link, the follow button, the footer call to action, and the social labels are inert and navigate nowhere. The only working movements are opening the featured project view from its homepage card, returning via the wordmark, and "Back to Top" scrolling to the top.
- No banner, consent prompt, popup, chat widget, video, or audio element appears anywhere.

# Replica Specification

## §1 Palette and type

Only three measured colours were recorded for this site, and they carry the whole identity:

- `#FA07FF` — electric magenta-pink, the dominant accent: the outline wordmark, the bold slogan words, the loading letters, the gradient's starting colour, and small highlights throughout.
- `#05f800` — bright signal green, seen as a navigation hover colour.
- `#22f49d` — clear spring green, the second recorded green, used sparingly for hover and accent moments.

Everything else is a colour word, never a further hex value. The page ground is white, with a pale grey ground behind the services cards so the white cards read as stacked sheets. Text on light grounds is black. The hero panel is a gradient from the measured magenta into plain orange. Project placeholder panels use flat saturated tones described in words only: orange, yellow, dark blue-purple, and red, with the featured project hero in pink-red. The footer ground is black with white text. Placeholder labels sit centred on their panels in black or white at partial opacity, whichever reads against the tone.

Type works in two contrasting voices. The display voice is a large thin outline serif: hollow letterforms drawn with a fine magenta stroke and a transparent fill, used for the giant wordmark and for the first word of each slogan line. The working voice is a plain sans-serif: bold and tight for the second word of each slogan line and for section headings, regular and small for body copy, service items, captions, and footer details. Navigation labels are small, uppercase, and plain. Section headings are large but not enormous, left-aligned, and quiet next to the hero. Captions under project panels are small plain text, a project name followed by a dash and its services. The footer call to action is huge, bold, and white, by far the largest text after the wordmark. Corners are square everywhere except the services cards, which have generously rounded corners, and the project panels, which stay sharp-edged like printed posters pinned to a wall.

## Header

A thin header sits at the top of both views. On the left is the wordmark "ROSEVOLT" in small plain lettering; on the right are three uppercase text items in a row: "PROCESS", "WORK", and "CONTACT". The header ground is white on the homepage and transparent over the project hero, with black text on the homepage and white text over the pink-red panel. The three items are inert: clicking them does nothing and navigates nowhere. Hovering an item changes its colour — green for the first two, an orange-yellow-green for "CONTACT" — and the change is fast; its exact duration was not recorded, so the colour simply swaps on hover and swaps back when the pointer leaves, with no timed transition claimed. The wordmark is the one working header element on the project view, returning the visitor to the homepage; on the homepage it rests still. On wide screens nothing in the header shrinks, sticks, or changes shape on scroll; it scrolls away with the page like ordinary content, and there is no search field or button anywhere in it. On narrow screens it stays fixed and collapses to the wordmark and an inert burger button, as described under Responsive.

## Hero

The homepage opens with a full-screen white hero. Near the top, two slogan lines sit one above the other, left-aligned with generous white space around them. The first line reads "IMAGINE TODAY": "IMAGINE" in the thin magenta outline serif, "TODAY" in bold solid magenta sans-serif, the two voices sharing one baseline. The second line reads "BECOME TOMORROW" in the same pairing, outline first word, bold second word. The pairing is the studio's whole argument in four words: the outline word dreams, the solid word commits.

Below the slogan, the wordmark "ROSEVOLT" is set giant, spanning nearly the full width of the screen in the thin magenta outline serif, hollow letters on white. Overlapping the centre of the wordmark is a wide rectangle filled with the magenta-to-orange gradient, sitting across the middle letters so the outline letterforms disappear behind it and re-emerge on either side. The rectangle is flat, sharp-cornered, and unlabelled; it carries no text, logo, or button. The composition is deliberately poster-like: slogan at the top, name across the middle, gradient strip through the name, and white space holding it all apart.

On load, the slogan lines and the giant outline wordmark are visible first, and the gradient panel then grows into place across the centre of the wordmark: its width, height, position, and visibility all transition together over 1100 ms with the easing cubic-bezier(0.87, 0, 0.13, 1), a slow-start, fast-middle, soft-landing curve. A pale introductory overlay clears over 600 ms with a plain ease at the same time, and the header wordmark fades in over 250 ms. After that the hero is still: slogan, wordmark, and panel rest in the composition described above while the visitor reads them. Nothing in the hero is a link or a button, and hovering any part of it changes nothing. Under reduced motion the panel, overlay, and wordmark simply rest in their final state.

## Intro

Below the hero, on white, sits a single intro paragraph in small plain black sans-serif, set in a moderately narrow column so the lines stay short. It reads: "We are a digital design studio from Valmere. We develop, design and code to create outstanding digital products and experiences. We collaborate with brands and start-ups, building identities, websites, and digital products that imagine today and become tomorrow." The paragraph is the only body copy on the homepage outside captions and lists, and it does the explaining for the whole page: what the studio is, where it sits, and who it works with.

Near the paragraph is the label "Scroll ↓" in small plain text. Its down arrow bobs continuously, moving up and down in a smooth ease-in-out loop of 1300 ms, forever, whether or not anyone is looking at it. The label itself is not a button and clicking it does nothing; it is a polite suggestion rendered as furniture. Like the other content blocks, the intro paragraph reveals once as it enters view, fading in while rising a short distance over 300 ms with a plain ease, then rests fully readable; neighbouring blocks arrive with small staggered delays rather than all at once.

## Our Services

The services section opens with the heading "Our Services" in large bold black sans-serif on a pale grey ground. Below it, three large white cards with generously rounded corners stack one over another with slight offsets, like sheets of paper fanned on a desk, so the edges of the cards beneath peek out behind the one on top. Each card carries one big heading and a short list of service items in small plain text:

- "Design" — "Visual Identity", "Digital Products", "Software UI design", "Portfolio Websites".
- "Digital" — "Creativity led interface design", "Motion, UI/UX", "E-Commerce Websites", "Creativity led interface design".
- "Develop" — "UI Design", "Web Development", "Mobile App Development".

The repeated item "Creativity led interface design" appears twice, exactly as listed; do not deduplicate it. The cards are large and mostly empty, with the heading and items occupying the upper portion and white space doing the rest, which keeps the section feeling calm despite the saturated hero above it. A small pager reading "1/3, 2/3" sits with the cards as plain static text. It does not page, cycle, or respond to clicks, and the three cards rest in their stacked arrangement permanently; no card slides, flips, or comes to the front. Hovering a card changes nothing. The exact assignment of items to cards follows the order above.

## Our Process

Below the services, back on white, the heading "Our Process" introduces a numbered list of six steps in large plain text, each on its own line with a hairline separation and generous vertical spacing:

- "01. Understand"
- "02. Ideate"
- "03. Design"
- "04. Deliver"
- "05. Support"
- "06. Sustain"

The steps carry no body copy, icons, numbers in circles, or expandable detail; the list is exactly six lines and nothing more. Nothing highlights as the visitor scrolls, no line fills in, and hovering a step changes nothing. The restraint is the point: after the stacked cards, the process reads as a plain table of contents for how the studio works, from understanding a brief to sustaining what was shipped.

## Our Projects

The projects section opens with the heading "Our Projects" and, aligned with it, the small link text "View all projects", which is inert and navigates nowhere. Below, thirteen projects sit in a loose scattered grid: large still panels of varying widths and heights, offset from one another rather than locked to a strict column rhythm, so the section feels like posters pinned at slightly different heights. Each panel is a labelled placeholder box in a flat saturated tone — orange, yellow, dark blue-purple, red, magenta — with a small caption beneath it giving the project name, a dash, and its services. The thirteen captions, in order, are:

- "Tulip — Brand Identity, Communication, Print, Website"
- "Northless — Brand Identity, Website"
- "Vaultline — Brand Identity, Website, Motion"
- "Framehouse — Brand Identity, Website"
- "Open Courtyard Valmere — Brand Identity, Communication, Print, Website"
- "Orchardine — Brand Identity, Website, Communication, Print"
- "Grainly — Brand Identity, Website"
- "Pergola — Brand Identity, Website"
- "Wagon — Brand Identity, Website"
- "Fashion System — Brand Identity, Motion, Print"
- "Disruptor — Brand Identity, Motion, Website"
- "gonzalo — Brand Identity, Website"
- "Yonder Studio — Brand Identity, Website"

Placeholder labels inside the panels describe the intended artwork in plain words, for example "Project panel: orange identity artwork" or "Project panel: dark blue-purple website still". Each card reveals once as it enters view, fading in while rising over 300 ms with a plain ease and a small staggered delay, and the panel artwork itself fades in over 300 ms ease-out as it arrives, then rests fully visible. Hovering a panel blurs its artwork over 200 ms, and its caption title and service line toggle their visibility over 400 ms ease-out as the pointer moves across the card. Leaving the panel restores it sharp and settles the caption back. Only one card works as a door: "Orchardine" opens the project view described below. Every other card is inert, and clicking it does nothing. No panel plays video, shows a play button, or carries a date, tag chip, or award badge.

## Our Feed

Below the projects, the heading "Our Feed" introduces a single row of square placeholder panels, evenly sized and tightly spaced, each labelled in plain words such as "Feed panel: studio still life". The squares carry no captions, dates, like counts, or handles. Beside the heading sits a small button reading "Follow Us"; it is inert, navigates nowhere, and hovering it changes nothing beyond the pointer. The row does not scroll sideways, auto-advance, or open anything when a square is clicked; on narrow screens the squares' background colour transitions over 200 ms with a plain ease as they are touched or scrolled past. It reads as a quiet strip of recent studio snapshots, present for texture rather than information.

## Footer

The footer is a black block with white text. It opens with the small heading "Have a project in mind?" and then the words "Let's talk" set huge and bold, spanning much of the footer's width, the largest text on the page after the hero wordmark. "Let's talk" is inert: it is not a link, opens no form, and clicking it does nothing, though it is clearly meant to be read as an invitation.

Below, in small plain white text, sit the studio's details: the copyright line "© Rosevolt", the email "hello@rosevolt.example", and the address "14 Lantern Quay, Valmere". Three social labels follow in a row: "Photo Feed", "Portfolio Board", and "Video Channel", all inert and navigating nowhere. At the footer's edge is "Back to Top ↑", the one working footer element, which scrolls the page back to the top. The footer has no newsletter field, no link columns, no legal row beyond the copyright line, and no map. It ends the page the way the hero began it: one enormous piece of type on a flat ground, with everything else kept small.

## Orchardine project hero

Opening the "Orchardine" card replaces the homepage with the project view. The same thin header sits at the top, its text white over the artwork. The hero is a full-bleed pink-red placeholder panel filling the screen, labelled in plain words, for example "Project hero: pink-red photographic panel". Across it runs a giant white marquee line in bold plain lettering, cropped by both edges of the screen so it reads as a fragment of a longer repeating phrase: "…EATE ✳ EAGER TO CREA…" with a small generic mark between the words where a logo would sit. The line is static: a slow continuous sideways drift was observed on the reference, but its timing was not recorded, so the text rests exactly where it is, cropped mid-word at both ends, and never moves. A spaced-letters loading screen that preceded this hero on the reference is likewise not built; the project view appears directly in this final state. Nothing in the hero is a link or button, and no video plays inside the panel.

## Orchardine intro

Below the hero, on white, two small plain lines give the facts: "Client: Orchardine" and "Services: Brand Identity, Website, Communication, Print". Beneath them, the heading "ORCHARDINE" stands in large bold black sans-serif, and under it a short intro paragraph in small plain text: "A team made of storytelling magic, video miracle and tasty direction. Orchardine (noun, "orchard keeper") is" — and there the sentence stops. It ends mid-thought, exactly as written here; do not complete it, punctuate it, or add a following paragraph. The abruptness is part of the page's character, a blurb that trails off before it explains itself. The block is otherwise still: no image sits beside the text, nothing fades in, and the client and services lines are plain text, not links.

## Similar Projects

Below the intro, the heading "Similar Projects" introduces a row of large still placeholder panels in flat saturated tones, labelled in plain words such as "Similar project panel: yellow identity artwork". The panels carry no project names, captions, or dates, because none were verified; do not invent names for them. They rest fully visible, do not blur or respond on hover in any recorded way, and clicking them does nothing. The row simply suggests that more work exists in the same spirit, without saying what it is.

## Credits

The credits block opens with the heading "Credits" and lists five lines in small plain black text, role first, then names:

- "Creative Direction: Mara Voss"
- "Graphic Design: Mara Voss, June Hartley"
- "Animation: Theo Lindqvist"
- "Website Design: Ana Beltrán"
- "Type Design: Mara Voss in collaboration with Elemental Type"

The credits are plain text with no links, portraits, or hover behaviour, and they sit above the same black footer as the homepage, with the same huge "Let's talk", the same details, and the same working "Back to Top ↑".

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Loading-letters blur | Load | Spaced loading letters of the wordmark | Letters blur in and out alternately; recorded for completeness, but no loading screen is built and both views render in their final state | 1500 ms | 0 ms | linear | blur-text |
| Hero panel expansion | Load | Gradient panel over the giant wordmark | Panel grows into place across the wordmark, width, height, position, and visibility transitioning together, then rests | 1100 ms | 0 ms | cubic-bezier(0.87, 0, 0.13, 1) | not recorded |
| Intro overlay clearing | Load | Pale introductory overlay | Overlay fades away to reveal the hero | 600 ms | 0 ms | ease | not recorded |
| Header wordmark arrival | Load | Header wordmark | Wordmark fades in | 250 ms | 0 ms | ease | not recorded |
| Content block reveal | Scroll | Text blocks and project cards | Block fades in while rising a short distance, once, with a small staggered delay between neighbours | 300 ms | staggered | ease | not recorded |
| Panel artwork arrival | Scroll | Project placeholder artwork | Artwork fades in as it arrives, then rests fully visible | 300 ms | 0 ms | ease-out | not recorded |
| Project panel hover blur | Hover | Project placeholder panel | Panel artwork blurs under the pointer and sharpens again on leave | 200 ms | not recorded | not recorded | bluranimation |
| Project panel hover clip | Hover | Project placeholder panel | Clipping variant recorded in the stylesheet; not built as a separate effect | 200 ms | not recorded | not recorded | clipanimation |
| Project panel hover zoom | Hover | Project placeholder panel | Zooming variant recorded in the stylesheet; not built as a separate effect | 200 ms | not recorded | not recorded | zoomanimation |
| Project overlay fade-in | Hover | Project panel overlay | Overlay fades in over the panel; recorded only, the caption hover carries the visible effect | 350 ms | not recorded | not recorded | overlayfadein |
| Scroll arrow bobbing | Load, continuous | "Scroll ↓" down arrow | Arrow moves up and down in an endless smooth loop | 1300 ms | not recorded | ease-in-out | MoveUpDown |
| Navigation hover colour | Hover | "PROCESS", "WORK", "CONTACT" | Label colour swaps to green, or orange-yellow-green for "CONTACT", fast; exact timing not recorded, so the swap is instant | not recorded | not recorded | not recorded | not recorded |
| Project caption visibility | Hover | Project caption title and service line | Caption lines toggle visibility as the pointer crosses the card | 400 ms | 0 ms | ease-out | not recorded |
| Feed item background change | Hover or scroll | Feed squares | Background colour transitions on the feed items on narrow screens | 200 ms | 0 ms | ease | not recorded |
| Long sideways drift | Load, continuous | Unidentified wide strip on narrow screens | A 30-second linear sideways drift was recorded on narrow screens; its element was not identified, so it is not built | 30000 ms | 0 ms | linear | not recorded |
| Project marquee drift | Load, continuous | Giant white marquee line on the project hero | Line was observed drifting sideways in a slow loop; not built, the line rests static and cropped | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the scroll arrow rests still, the hero panel and overlay rest in their final state, reveals rest fully visible, and the hover blur becomes an instant state change.

## Responsive

Responsive behaviour was not verified across viewport sizes, so no breakpoint values are claimed. The build keeps a centred layout that holds up at narrow widths: the slogan lines and giant wordmark scale down with the screen while keeping their outline-versus-bold pairing, the gradient panel stays across the wordmark's centre, the services cards stack in a single column with their rounded corners and pager intact, the process list stays six plain lines, the scattered project grid settles into a single column of full-width panels with captions beneath, the feed squares wrap into rows, and the footer's huge "Let's talk" shrinks to fit while the details and social labels stack. The project hero panel stays full-bleed with its marquee line cropped at both edges, and the intro, similar projects, and credits stack in reading order. On narrow screens the header stays fixed at the top and collapses to the wordmark on the left and a burger button on the right; what the burger opens was not verified, so the button renders but stays inert, and the three navigation items are not shown. Nothing else is hidden on narrow screens.

## What does not exist

- No cookie banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; all project media are still labelled placeholder panels.
- No hero motion beyond the recorded 1100 ms panel growth, 600 ms overlay clearing, and 250 ms wordmark fade; no further load choreography exists.
- No spaced-letters loading screen on the project view.
- No marquee motion; the giant white line on the project hero is static and cropped.
- No scroll motion beyond the recorded 300 ms fade-and-rise reveals and 300 ms artwork fades; nothing parallaxes, pins, or scrubs.
- No services paging; the "1/3, 2/3" pager is static text and the cards never reorder.
- No navigation behind "PROCESS", "WORK", "CONTACT", "View all projects", "Follow Us", "Let's talk", or the social labels; they are inert.
- No body copy under the six process steps, no captions on the feed squares, and no names under "Similar Projects".
- No completion of the Orchardine intro sentence; it ends at "is".
- No prices, statistics, awards, dates, testimonials, or client logos anywhere.
- No further hex colours beyond the three measured values, and no proprietary typeface names.

## Build

Build two views in one page: the homepage and the Orchardine project view, switching between them when the Orchardine card or the wordmark is activated, with "Back to Top ↑" scrolling to the top of whichever view is showing. Use the three measured hex values exactly as given and colour words for everything else; the hero gradient runs from the measured magenta to plain orange. Set the wordmark and slogan first-words in a thin outline serif with a magenta stroke and transparent fill, headings and slogan second-words in a bold plain sans-serif, and everything else in a small plain sans-serif. Render every image area as a labelled placeholder box in a flat tone with its label centred at partial opacity. Implement only the recorded motion: the 1100 ms cubic-bezier(0.87, 0, 0.13, 1) hero panel growth with the 600 ms overlay clearing and 250 ms wordmark fade, the 300 ms ease fade-and-rise reveals with small staggers, the 300 ms ease-out artwork fades, the 400 ms ease-out caption visibility toggle, the 200 ms blur on project panel hover, and the 1300 ms ease-in-out infinite bobbing of the scroll arrow, with instant colour swaps on navigation hover. Keep every other element settled, and honour reduced motion by resting everything in its final state.

## Verify

Check that the hero shows both slogan lines and the giant outline wordmark, that the gradient panel grows across its centre over 1100 ms while the overlay clears over 600 ms and the header wordmark fades in over 250 ms, and that content blocks reveal over 300 ms as they enter view; that the intro paragraph and bobbing "Scroll ↓" follow; that the three services cards stack on pale grey with the static "1/3, 2/3" pager and the repeated service item intact; that the process is exactly six numbered lines with no body copy; that thirteen project panels appear in the loose grid with the captions as listed, blur on hover over 200 ms with captions toggling over 400 ms, and only Orchardine opens the project view; that the feed row and inert "Follow Us" follow; and that the black footer carries "Have a project in mind?", the huge inert "Let's talk", the copyright, example email, fictional address, three inert social labels, and a working "Back to Top ↑". On the project view, check the full-bleed pink-red panel with the static cropped marquee line, the client and services lines, the "ORCHARDINE" heading, the intro ending mid-sentence at "is", the unnamed Similar Projects panels, the five fictional credit lines, and the shared footer. Confirm no banner, video, audio, extra hex colour, or invented copy appears anywhere, and that navigation hover swaps colour instantly while the scroll arrow alone loops.
