---
title: Meridian Market Design System
sourceUrl: https://playbook.ebay.com/
siteType: Tech & SaaS
author: tole
tags: design-system, brand-guidelines, documentation, color, typography
---

# Meridian Market Design System

## Role

You are a senior front-end engineer and brand-systems designer building a single, polished marketing homepage for a fictional global marketplace and its fictional design system. You care about editorial scale, generous whitespace, saturated color fields, rounded media cards, and motion that feels playful without becoming noisy. You will recreate the structure, rhythm, and interaction character described below with entirely fictional branding, copy, people, products, and imagery. Nothing on the page may imply a real company, a real marketplace, or a real design system.

## Goal

Build one long scrolling homepage that introduces a fictional brand and design system called Meridian Loop for a fictional marketplace called Meridian Market. The page should persuade designers, engineers, marketers, and partners that one shared system can stay consistent across many countries while still flexing for local relevance. It opens with a confident hero, moves through a tall stack of vivid media cards, explains discovery and passion, shows an accessible color-chip showcase, presents a topic index for the full guideline library, includes large video-style placeholder panels, and closes with a bold three-word sign-off and a compact footer. The result should feel like a flagship brand-guideline homepage: bright, spacious, typographic, and unmistakably systematic.

## Rules

- Use only the fictional names Meridian Market and Meridian Loop. Invent every headline, paragraph, label, person, product, and place. Do not copy real-world brand copy.
- Use only the seven measured colours listed in §1. Do not introduce additional hex values anywhere, including shadows, gradients, charts, icons, or placeholder art. Where more variety is needed, reuse the seven colours at different sizes, pair them as foreground and background, or describe tints in words without adding new hex values.
- Describe type by character, not by proprietary name: a friendly humanist sans for almost everything, supported by a plain monospace for small technical labels, counters, and specification notes.
- Every photograph, illustration, icon set, and video is a labelled placeholder box with a short caption describing what the final asset should show. Do not hotlink stock imagery and do not draw a real logo.
- Do not include any cookie banner, consent dialog, privacy notice bar, age gate, newsletter pop-up, chat widget, or app-install prompt.
- Links are in-page anchors or fictional paths on a reserved example domain using the .example suffix, for example https://meridian-market.example/foundations. Contact addresses, if shown, must also use .example.
- Motion must respect a reduced-motion preference: when reduced motion is requested, cards arrive in their final position, the marquee stops, colour chips do not flip, and video placeholders show a still poster state.
- Keep the page usable with a keyboard: a skip link first, visible focus rings, logical heading order, descriptive placeholder captions, and buttons that are real buttons.
- One homepage only. Topic cards may look like links to deeper guideline pages, but do not build those deeper pages.

# Replica Specification

## §1 Palette and type

The visual identity is a near-black ink on a very light neutral ground, interrupted by large fields of saturated blue, yellow, green, violet, and red. Colour is not decoration at the edges; it is the main event. Whole cards, chips, and panels are flooded with one colour at a time, and text placed on those fields switches to whichever of the listed colours keeps contrast comfortable. The overall impression is a printed brand manual that has learned to move: flat colour, big type, rounded corners, almost no drop shadow, and photography treated as colourful still life.

Use exactly these seven measured colours and no others:

- Ink, for primary text, the footer ground, and the darkest panels: #191919
- Paper, for the page ground and quiet card surfaces: #F7F7F7
- Signal blue, for links, focus rings, primary buttons, and one family of colour fields: #0968F6
- Sun yellow, for the brightest fields, highlights, and playful accents: #FFD80E
- Meadow green, for positive fields, success-like accents, and nature-leaning cards: #4EE04B
- Violet, for expressive fields, illustration panels, and secondary accents: #993EE0
- Coral red, for energetic fields, badges, and moments of emphasis: #FF4242

Use the paper colour as the only light tone; borders and secondary text are ink at reduced opacity, never new colours. Never place yellow text on paper or red text on violet, and check every pairing against the contrast labels in §6.

Typography is a friendly humanist sans with open apertures and a slightly condensed feel at display sizes. Headlines are tight, sentence case, with slightly negative letter spacing. A plain monospace appears only for tiny specification labels, counters, and contrast grades.

The measured type scale to follow is: small labels around 12 to 14 pixels, body text at 14 to 16 pixels, medium interface text at 16 pixels, large supporting text at 20 pixels, section headlines stepping through roughly 30, 36, and 46 pixels as the viewport widens, and hero display type rising toward 72 pixels on wide screens. Hero and section headlines should scale fluidly between those steps rather than jumping. Body line height sits near 1.5; headline line height sits near 1.05 to 1.15. Buttons and navigation use medium weight; headlines use a semibold to bold weight; body copy stays regular. Avoid italics except for one or two emphasised words in supporting copy.

Shape language is consistently rounded. The measured corner system is built on an 8-pixel unit: small elements use about 8 pixels of radius, medium cards about 16 pixels, and large media panels about 24 pixels. Pills and circular icon buttons are fully rounded. Images always sit inside rounded masks; no photograph or placeholder should have square corners except a full-bleed colour field that touches the viewport edge. Spacing also follows the 8-pixel unit, with section padding growing from roughly 72 pixels on small screens to 120 and then 160 pixels on wide screens.

## §2 Header and navigation

The page begins with a slim, sticky header on the paper ground. On the left sits a fictional wordmark placeholder: the words Meridian Market in bold ink, preceded by a small rounded square divided into four colour quadrants using blue, yellow, green, and violet. The wordmark is a link back to the top of the homepage and must be labelled as a placeholder logo in its accessible name, for example "Meridian Market home, placeholder logo".

In the centre or right of the desktop header are six navigation links in this order: Get started, Foundations, Design system, Expressions, Resources, and Articles. They are plain text links in medium-weight ink, evenly spaced, with no underline at rest. On hover or focus, the link colour shifts to signal blue and a short underline grows beneath the word. The current section is not highlighted on this homepage; all six links look equal, because the homepage belongs to the whole system rather than one chapter.

At the far right are three circular icon buttons, each about 44 pixels across: search, appearance toggle, and menu. Search opens a panel that slides and fades in from the top, appearance toggles light and dark presentations of the same seven colours, and menu opens a compact link panel. Panels close with their close button or Escape, returning focus to the opener. No working search index or account system is needed.

On narrow screens the six text links disappear and the header keeps only the wordmark and the three circular buttons, with the menu button revealing the six links in a full-width panel beneath the header. The header height stays near 72 pixels in both layouts. A skip-to-content link is the first focusable element and becomes visible only when focused. The header gains a hairline bottom border once the page has scrolled, but it never shrinks, changes colour dramatically, or hides on scroll down.

## §3 Hero

The hero is a left-aligned editorial block on the paper ground, occupying most of the first viewport without being forced to exactly one screen height. A small monospace eyebrow above the headline reads "Meridian Loop, the shared system" or similar fictional wording. The headline itself is one short sentence in very large type, for example "One shared system, made to be loved." Keep it to two or three lines on desktop and three or four lines on mobile. The words should feel warm and confident rather than technical.

Beneath the headline is one paragraph of supporting copy, no wider than about 640 pixels, explaining in fictional terms that Meridian Loop is the brand and design system that helps the marketplace show up consistently around the world while leaving room for local relevance. Two or three sentences are enough. Below the paragraph sits a single pill-shaped call to action labelled "See what is new", in ink with paper-coloured text, or in signal blue with paper-coloured text; choose one and use it consistently for primary actions. A secondary text link beside it may read "Start with the foundations". No email field, no statistics row, and no customer logos belong in this hero.

Beside or below the copy sits a large rounded 16-to-9 media placeholder captioned as a colourful still life of collectibles, jewellery, and fashion against saturated backgrounds. Small pill chips in the seven colours, labelled Logo, Colour, Type, or Motion, may overlap its corners without covering the caption.

## §4 Card stack and playground

Immediately after the hero comes the signature moment of the page: a tall card-stack section, roughly one and a half viewport heights per card group on desktop, where large rounded cards are fanned, rotated slightly, and layered like oversized playing cards on a table. Six cards take part. Each card is a media placeholder with a bold colour field, a short caption, and one simple graphic idea: a globe drawn as a line icon on an orange-leaning field described in words, a giant pair of letterforms on yellow, a floating set of collectible illustrations on a lilac-leaning field described in words, a laptop showing a fictional product page, a phone showing a fictional marketplace home screen, and a workshop scene with a car on a lift described in words. Because only seven hex values are allowed, the actual card grounds must be the listed blue, yellow, green, violet, red, ink, and paper; any additional hues exist only inside the written captions.

At rest before scrolling, the cards overlap in a neat fan with small rotations, each card offset from its neighbour. As the reader scrolls through the tall section, the fan opens: cards translate outward, rotate toward upright, and settle into a readable row or loose grid, then hold still while the section finishes passing. The movement is tied to scroll position rather than playing once on a timer, so scrolling back up reverses it. On mobile the same six cards form a simpler vertical stack with much smaller rotations, because a wide fan does not fit a 390-pixel viewport; the opening movement becomes a gentle rise and straighten as each card enters.

Beside the stack is a playground strip where a sample card's corner radius animates from square to rounded and back, with a monospace readout and a pause button. It is a teaching toy and changes nothing else.

No card in the stack is a link. Hovering a card may lift it very slightly and deepen its outline, but clicking does nothing. Captions remain visible at all times, either on the card or directly beneath it, so the section still makes sense with motion disabled and images absent.

## §5 Discovery and passion chapters

Two editorial chapters follow, each built from a large headline, a short paragraph, and a wide media placeholder. The first chapter headline is in the spirit of "Inspired by how people discover." Its paragraph explains, in fictional terms, that browsing, searching, and stumbling onto unexpected objects shaped the system's layout, photography, and writing. The accompanying placeholder is a 16-to-9 video-style panel with a play button, a duration counter starting at 00:00, and a caption describing a thirty-second film about making marketing and product photography: smiling fictional people enjoying fashion, sports objects, and collectibles in real moments and studio setups, ending on a three-word overlay. Pressing play may animate a progress bar and counter for demonstration, but no real video file is required; the poster placeholder and caption carry the meaning.

The second chapter headline is in the spirit of "Powered by passion." Its paragraph describes how hobbyists, collectors, sellers, and fans give the marketplace its energy, and how illustration, iconography, a proprietary-feeling typeface described only by character, an accessible colour palette, and story-driven photography help the brand feel real, smart, spirited, and dependable. Those four adjectives appear as a row of four large words, each word separated by a full stop, set in the display sans at section-headline size. On mobile the four words wrap two per line without shrinking below readability.

Between or beneath these chapters, include a slow horizontal marquee of short fictional phrases separated by dots or small colour squares, for example "Real. Smart. Spirited. Dependable." repeated with variations such as "Made to grow." and "Built to scale." The marquee moves continuously and linearly, pauses when hovered or when reduced motion is requested, and is marked decorative for assistive technology so it is not read out repeatedly. It should be a single line at medium-large size, not a wall of text.

## §6 Designed to grow: accessible colour showcase

The next chapter headline is in the spirit of "Designed to grow." The supporting paragraph explains that the system has grown over several fictional years, modernising the interface while keeping a contemporary feel, and that accessibility is built into the palette rather than checked afterwards.

The centrepiece is a grid of colour chips. Twelve chips flip in sequence when the section first appears: each chip begins showing one colour pairing and flips to reveal its pair, with a contrast grade label, either AA or AAA, printed in monospace on the chip. Use only the seven listed colours for chip grounds and text. Sensible pairings include ink text on yellow, paper text on blue, ink text on green, paper text on violet, paper text on red, yellow text on ink, green text on ink, and paper text on ink. Each chip is a rounded rectangle, roughly square, with the grade label in one corner and a short fictional pairing name such as "Ink on Sun" or "Paper on Signal" in another. The flip is a three-dimensional rotation of the chip's inner face; the back face shows the same pairing with foreground and background swapped, so the reader sees both directions of the combination.

Beneath the grid, one sentence of caption text explains that the chips show tone-on-tone and high-contrast pairings with their contrast grades, and that every pairing used in product must meet at least the AA grade. A text link labelled "Explore the colour foundations" points to a fictional .example path. Do not add a colour picker, hex input, or copy-to-clipboard tool; this is a showcase, not a utility. If motion is reduced, all twelve chips simply appear showing their final faces with grades visible.

## §7 Designed to scale, and the three-word sign-off

The following chapter headline is in the spirit of "Designed to scale the world." Its paragraph describes a guidebook of tools and rules that can scale globally and flex locally: shared foundations, shared components, and room for regional photography, language, and seasonal expression. A wide placeholder panel shows a fictional globe icon inside a fine grid over a bright field, captioned as an illustration of global reach. Beside it, three small stat-like blocks may appear with fictional figures, for example a number of markets, a number of languages, and a number of guideline topics, each figure in large type with a monospace label. Keep the figures clearly fictional and round; do not present them as real company data.

The chapter ends with the page's loudest typographic moment: three short words separated by full stops, set at the largest display size on the page, for example "Objects. People. Cherish." Each word may take a different listed colour, or all three may stay ink with the full stops coloured. The line should span most of the content width on desktop and wrap word by word on mobile. It is a sign-off, not a headline for further content, and nothing interactive sits on top of it.

A second wide video-style placeholder belongs near this chapter: a sixty-second film panel with play button and counter, captioned as an animated tour of the system showing typography, icons, colours, and interface elements, with scenes of a photo-studio shoot and text overlays about one unified system. As with the earlier film panel, a poster placeholder, caption, play and pause behaviour, and an advancing counter are sufficient; no real media file is required.

## §8 Topic index

After the chapters, present the full guideline library as an index of fourteen topic cards in a responsive grid: Logo, Colour, Typography, Photography, Iconography, Illustration, Motion, Writing, Brand strategy, Accessibility, Artificial intelligence, Composition, Interaction, and Object styles. Each card is a rounded rectangle on paper or a pale field described in words, with a small colour square or simple line icon at the top, the topic name in medium-large type, and one short fictional sentence describing what the chapter covers. Cards are links to fictional .example paths such as https://meridian-market.example/foundations/colour.

The grid shows three or four cards per row on wide screens, two on tablets, one on phones, with matched row heights. On hover or focus the ground shifts toward its accent and a corner arrow appears. Introduce it with a heading such as "Explore the system". No search or filter controls belong above it.

## §9 Footer

The footer sits on the ink ground with paper-coloured text and closes the page quietly after the loud sign-off. At the top of the footer, repeat the six navigation links and the four utility links: About the design team, Careers, Press, and Privacy policy. Press is a mail link to a fictional .example address; the others point to fictional .example paths. Links are plain text, medium weight, arranged in columns on desktop and stacked on mobile, with the same blue hover treatment adapted so it stays visible on ink, for example shifting to yellow instead.

Below the links, a hairline divider in paper at low opacity separates the legal line. The legal copy is fictional: a copyright line with the current year and the fictional company name, a sentence stating that the fictional system name, trademark, and logo are the intellectual property of the fictional company, and a short note that this is a demonstration homepage. No social-media icon row, app-store badges, language selector, or country list is required; if a language note is included, keep it as plain text. The footer must not repeat the hero call to action.

## §8A Motion Table

Motion on this page is measured, not guessed. The rows below are the only timings to implement; anything not listed here should either not move or move with one of these measured patterns. Rendered capture evidence takes priority, then measured stylesheet values, then script literals. Where a behaviour could not be observed, it is marked not recorded and must be kept still or given the closest measured pattern without inventing a new duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load and section entry | Twelve colour-chip inner faces | Three-dimensional flip to reveal the paired face, staggered in sequence | 600ms each, delays stepping by 50ms from 0ms to 550ms | ease-in-out per keyframe | Rendered capture, both viewports |
| Continuous, while visible | Marquee phrase strip | Linear horizontal scroll, infinite loop, duplicated content | 30000ms per loop | linear | Rendered capture, both viewports |
| Scroll through tall section | Six stack cards | Translate outward and rotate toward upright, tied to scroll position | 750ms transition on translate and rotate | cubic-bezier(0.65, 0, 0.35, 1) | Rendered capture plus measured stylesheet |
| Hover or focus | Navigation links and topic cards | Width of underline or accent bar grows; background colour shifts | 400ms | ease | Rendered capture plus measured stylesheet |
| Hover or focus | Buttons and circular icon buttons | Background colour, text colour, and border colour cross-fade | 400ms | ease | Measured stylesheet |
| Click search or menu button | Search and menu panels | Slide in from top with fade; slide out and fade on close | 250ms | cubic-bezier(0.33, 1, 0.68, 1) entering, cubic-bezier(0.32, 0, 0.67, 0) leaving | Rendered capture on mobile, measured stylesheet |
| Click appearance toggle | Whole page | Background and foreground colours cross-fade between light and dark presentations | 400ms to 500ms | ease | Rendered capture |
| Element entering viewport | Chapter headlines and media placeholders | Opacity fade with slight rise | 250ms to 300ms | ease-out to ease-in-out | Measured stylesheet |
| Small state change | Badges, chips, and icon glyphs | Opacity cross-fade | 125ms to 150ms | ease-out | Rendered capture plus measured stylesheet |
| Hover | Stack cards and topic cards | Slight lift and shadow or outline deepening | 500ms for shadow, 200ms for transform | ease-in-out for shadow, ease for transform | Measured stylesheet |
| Dialog open and close | Any modal panel | Fade in and out, with a short slide for sheet-style panels | 250ms fade, 350ms to 400ms slide | cubic-bezier(0.33, 1, 0.68, 1) entering, cubic-bezier(0.32, 0, 0.67, 0) leaving | Measured stylesheet |
| Video placeholder play | Progress bar and time counter | Linear advance while playing, pause on toggle | Matches the labelled film length, 30s or 60s | linear | Page structure and captions |
| Radius playground | Sample card corners and monospace readout | Corner radius animates between square and rounded and back | 5000ms per cycle as labelled | not recorded | Captioned demonstration |
| Hero entrance sequence | Headline, paragraph, and call to action | Exact stagger and travel distance | not recorded | not recorded | Not observed separately from load |
| Card-stack scroll mapping | Six stack cards | Exact scroll distance per card and final rotation angles | not recorded | not recorded | Scroll-linked; implement smoothly without inventing angles |
| Topic-card arrow reveal | Corner arrow on each topic card | Exact travel and opacity curve | not recorded | not recorded | Keep within the 400ms hover pattern above |

Reuse the measured easing families: cubic-bezier(0.33, 1, 0.68, 1) for arrivals, cubic-bezier(0.32, 0, 0.67, 0) for departures, cubic-bezier(0.2, 0, 0, 1) and cubic-bezier(0.3, 0, 0, 1) for small interface transitions, and cubic-bezier(0.65, 0, 0.35, 1) for the 750ms card fan. No bounce, overshoot, or elastic motion anywhere. Loading spinners and skeleton pulses are artefacts, not brand motion, and must not be recreated.

## Responsive

Breakpoints are mobile-first at 512, 768, 1024, 1280, and 1440 pixels, with minor steps near 320 and 1920. At 768 navigation links appear and grids gain columns; at 1024 and 1280 display type grows toward 72 pixels and the card stack gains room to fan.

At a 1440-by-900 desktop viewport the page is long, roughly sixteen viewport heights of scrolling, because the card-stack section and the two film panels are deliberately tall. At a 390-by-844 phone viewport the page is shorter in absolute pixels but still many screens long; the header collapses to wordmark plus icon buttons, the hero stacks copy above media, the card fan becomes a vertical stack, the colour grid drops to two or three chips per row, the four adjectives wrap two per line, the three-word sign-off wraps word by word, and the topic index becomes a single column. Touch targets stay at least 44 pixels tall, and no horizontal scrolling is allowed at any width; the marquee is the only element that moves sideways, inside an overflow-hidden strip.

Honest limits: grounded in two rendered viewports plus the measured stylesheet. Tablet behaviour is inferred from breakpoints, not observed; keep it a simple interpolation. Screens above 1920 pixels are not verified; cap and centre the column. Exact dark pairings beyond swapping the seven colours, and print styles, are not recorded.

## What does not exist

There is no pricing table, no product catalogue, no shopping cart, no checkout, no seller dashboard, and no search results page on this homepage, even though the fictional company is a marketplace. There is no blog feed with dates and authors; Articles is a navigation label only. There is no testimonial carousel, no logo wall of partners, no awards strip, and no team-member grid with portraits and job titles. There is no newsletter signup form, no contact form, and no map. There are no real photographs, real videos, real icons from a library, or a real logo; every asset is a labelled placeholder. There is no cookie or consent banner of any kind, no chat bubble, no back-to-top button, and no sticky call-to-action bar following the reader down the page. Deeper guideline pages, component documentation, code snippets, and downloadable asset kits do not exist in this build; topic cards link to fictional paths only.

## Build

Build one static homepage with semantic landmarks. Use a small amount of JavaScript for the card fan, chip flips, marquee, header panels, appearance toggle, radius playground, and film counters. With JavaScript disabled, all copy, captions, cards, and links must still be present and readable.

Define the seven colours, 8-pixel unit, radius steps, and easing curves as custom properties. Placeholder boxes share one style: rounded mask, flat colour field, centred glyph, and caption bar. Film placeholders add a play button, progress track, and monospace counter.

Headings descend in order with one top-level headline. Captions and contrast grades are real text. Panels trap and return focus. Decorative marquee content is hidden from assistive technology. Reduced motion leaves final states visible. Focus rings use signal blue, switching to yellow on ink and blue grounds.

## Verify

Check: header with wordmark, six links, three circular buttons, collapsing on phones; hero with one call to action and no form; six captioned stack cards opening on scroll; discovery and passion chapters with film placeholders and four large adjectives; twelve graded colour chips flipping at 600ms with 50ms stagger; three-word sign-off; fourteen topic cards; ink footer with fictional legal line.

Then search the output for hex values and confirm only the seven listed colours appear; confirm no real brand, domain, or product name appears; confirm all links use .example or anchors; confirm no consent banner or pop-up; test keyboard order and visible focus; test at 390, 1440, and one tablet width; and confirm reduced motion leaves the page fully readable.
