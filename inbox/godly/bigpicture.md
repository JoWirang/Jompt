---
title: Wideframe Collective
sourceUrl: https://www.bpco.kr/
siteType: Agency & Studio
author: tole
tags: outdoor-advertising, scroll-driven, oversized-type, agency, 3d-words
---

# Wideframe Collective

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page agency homepage as a faithful, self-contained replica. The fictional studio in this specification is Wideframe Collective, an outdoor-advertising agency that plans, produces, and installs large-format campaigns in public space. Every name, person, project, place, address, and line of copy in this document is invented for the replica; reproduce the layout, rhythm, scale, and motion behaviour described here, not any real-world branding.

## Goal

Build one long, scroll-driven homepage that feels like walking past a sequence of enormous billboards. The page opens behind a brief loading veil with a percentage counter and a pill-shaped progress bar, then reveals a pale grey gradient field, a fixed centred pill navigation, a hero built from LED-panel frames over a building photograph, three numbered philosophy statements carried by viewport-width white display type, a recent-project interlude, a rotating three-dimensional ring of service words, and a full-viewport footer. Scrolling is the primary interaction: sections are pinned, translated, and scrubbed rather than simply revealed, so the whole page reads as one continuous camera move through the studio's argument.

## Rules

- Use only the fictional copy supplied in this specification. Do not invent additional claims, client names, awards, statistics, or contact details beyond what is written here.
- All media are labelled placeholder boxes with descriptive captions such as "Placeholder: LED billboard frame over a city building at dusk". Never hot-link, embed, or imitate real photography, logos, or artwork.
- Email addresses and links, where shown, use the `.example` domain only, for example `hello@wideframe.example`.
- Do not add a cookie banner, consent dialog, newsletter modal, chat widget, or any marketing popup. None of those exist in this design.
- Do not add sections that are not specified: no pricing table, no testimonial carousel, no blog grid, no team directory, no FAQ accordion.
- Keep the palette to the measured values in §1. Do not introduce new hues for hover states, charts, or decorative shapes.
- Motion timings must follow §8A exactly where a timing is given. Where §8A says "not recorded", choose a restrained implementation and label it as an approximation in a code comment; never present an invented duration as measured.
- The page must remain fully readable with JavaScript disabled or with reduced-motion preferences enabled: content may lose its scrub choreography, but no text may stay hidden behind the loading veil or an initial opacity of zero.

## Replica Specification

### Overall structure and scroll model

The document is a single vertical page with a very tall scroll length — on a 1440×900 desktop viewport the reference page measures roughly 17,800px of scroll height, about twenty viewport heights. That height is not filled with twenty screens of distinct content; it is the runway for pinned, scrub-driven sequences in which panels translate sideways, oversized words pass through the frame, and a ring of service terms rotates in three dimensions while the visitor keeps scrolling down. Implement this with a smooth-scroll wrapper and scroll-triggered timelines: a fixed background layer, a fixed header, and a main column whose major blocks are each at least one viewport tall, several of them pinned for multiples of their own height.

The background is not flat. A fixed layer behind everything carries a vertical light-grey gradient, slightly veiled with translucent white, so every section sits on the same misty concrete tone and white display type can pass over it like paint on a hoarding. Foreground ink is near-black. The overall impression is a pale, almost foggy field interrupted by enormous white letterforms, thin near-black rules and labels, and photographic placeholder panels.

### Fixed header and pill navigation

The header is fixed to the top of the viewport and stays visible for the entire scroll. On desktop it carries three zones: a small cluster of company facts at the left (studio name, a one-line descriptor, and a location line, each on its own line in small uppercase type), a centred pill navigation, and a small mark cluster at the right (a globe glyph, a star glyph, and a square code-like glyph, all rendered as simple labelled placeholder icons). The left fact cluster reads, in fictional form: "Wideframe Collective", "Un-ordinary", "Outdoor Collective", "Creativity_agency", "Offline_marketing", "Harbor City, Northland". The underscores in two of those lines are intentional and part of the design's file-name-like labelling style; keep them.

The centred navigation is a rounded pill, about 220px wide and 34px tall, sitting roughly 12px from the top, containing three uppercase text links — HOME, PROJECTS, CONTACT — spaced about 18px apart. Behind the active link sits a lighter rounded "back pill" roughly 26px tall whose left offset and width change to hug whichever label is active: about 57px wide under HOME, 87px under PROJECTS, and 79px under CONTACT at the mobile size, with the same proportions on desktop. As the visitor scrolls through the homepage's chapters, the active state moves and the back pill slides and resizes to follow it. This slide is the single most clearly measured motion on the page: 200ms, ease, animating both left position and width together (see §8A). The links themselves are plain near-black uppercase text at about 15px; there is no underline, no button fill on the inactive items, and no hamburger menu at any width.

## §1 Palette and type

Measured colours, and the only hex values permitted in the build:

- Ink near-black `#121212` — body text, rules, borders, labels, and the footer copy. This is the dominant foreground colour.
- White `#fff` — the oversized display words, the loading-bar fill, and text placed over photographic placeholders.
- Pale gradient stop one `#e5e5e5` — the top of the fixed background gradient.
- Pale gradient stop two `#f3f3f3` — the lighter middle of the background gradient, reached at about 79% of its height.
- Pale gradient stop three `#e2e2e2` — the foot of the background gradient.
- Mid grey `#c5c5c5` — the small pixel blocks of the scroll-down arrow cluster and other minor decorative marks.
- Signal red `#fe4534` — a sparing accent measured in the shared stylesheet, reserved for active or error emphasis. Use it at most for a single active marker or a form-error line on linked pages; the homepage itself is essentially monochrome, so red should be nearly invisible here. If in doubt, omit it from the homepage rather than decorating with it.

Everything else is expressed in colour words derived from those values: translucent white veiling over the gradient, soft grey shadows under LED frames, and photographic placeholders in muted grey-blue tones described in words only.

Type is a two-voice system. The first voice is a neutral grotesque sans in the Helvetica tradition, used for body copy, labels, navigation, and the huge display words; it is set tight, with letter-spacing around −0.04em on the largest sizes and −0.02em on small text, and it is frequently uppercase. The second voice is a monospace / technical sans pairing used for section titles, numbers, and file-like labels, giving the page its production-document flavour; a handwritten script face appears only as a minor decorative accent and may be replaced with a generic cursive fallback. Base body size is 20px on desktop. Working sizes measured across the page: 11–15px for labels, metadata, and navigation; 14–18px for descriptive paragraphs; 20–22px for section introductions; and viewport-relative display sizes of about 5.2vw for the service-word ring, 14vw for the mobile philosophy titles, and 19vw with a 20vw line-height for the desktop philosophy words. The footer wordmark reaches about 20vw on small screens. Paragraph line-heights are compact: roughly 16–17px on 14px text, 20px on 15px text, 23px on 15px secondary copy, and 26px on the 20px service introduction.

Spacing is architectural rather than card-based. Desktop gutters are 40px; mobile gutters shrink to 15px. Sections are separated by viewport-height pinning rather than margins. Corners are mostly square; the exceptions are the 20px radius on the loading bar and image frames, a 65px fully-rounded radius on pill buttons, and circular 50% radii on small round marks. Borders are hairlines: 1px solid ink for the intro fact box and list rules, 1px solid white for the loading track.

## Loading veil

On first load, before the hero is usable, a full-viewport loading layer covers the page on desktop. Near the centre it shows the word "LOADING" in small uppercase type beside a large percentage figure that counts from 0 to 100, with a percent sign. Below the counter sits the progress track: a 670px-wide, 20px-tall pill outline in white with a 20px radius, inside which a white filled bar grows from zero width, carrying a dashed ink hairline along its centre and a soft white glow. Near the bottom of the veil, centred, a paragraph of uppercase 14px text with a 17px line-height and a maximum width of about 850px states the studio's proposition in fictional form: "We are an outdoor advertising studio specialising in planning, production, and execution of large-scale public advertisements that stop people mid-stride. Our strength lies in building images so distinctive that they stay in the audience's mind long after the street is behind them." When loading completes, the veil lifts away and the hero sequence begins. The bar's width transition is measured at 200ms with ease easing, restarted repeatedly as the percentage updates, which makes the fill advance in small smoothed steps rather than one linear sweep (see §8A). The veil is a loading state only: it must never trap content, it is removed entirely on small screens, and with reduced motion or no scripting the page must present the hero directly. Do not replicate any consent or cookie interface in its place.

## Hero: LED frames over a building

The first chapter fills the viewport. At the top, an introductory statement in large grotesque type spans the width, in fictional form: "We are an outdoor advertising studio specialising in planning, production, and execution of large-scale public advertisements that stop people mid-stride." A second sentence follows: "Our strength lies in building images so distinctive that they stay in the audience's mind long after the street is behind them." The text is set as a headline block, not a paragraph, and it is the first thing read after the veil lifts.

Below the statement sits a row of four LED billboard frames, evenly spaced across the width. Each frame is a constructed object, not a flat image: a top rail, left and bottom edges suggesting panel thickness, and a soft drop shadow beneath, so the four panels read as physical screens mounted in space. Inside each frame is a labelled placeholder: "Placeholder: LED screen showing a campaign visual above a city street". On mobile only the first frame remains visible and the rest are hidden. Under the frames, a wide building photograph placeholder occupies the lower portion of the chapter — "Placeholder: wide photograph of a city building facade carrying a large-format advertisement" — masked so its top edge is revealed as the visitor begins to scroll, with a soft gradient fade to the pale background at its foot on small screens.

Anchored at the lower left of the hero, about 40px from the left edge and sitting just above the viewport's bottom edge, is a bordered fact box roughly 316px wide with a 1px ink border, 14px uppercase text on a 16px line-height, and wrapped rows. Its leftmost cell is a narrow 34px column containing the studio name rotated −90 degrees so it reads bottom-to-top. The remaining cells carry the copyright line "© Wideframe", the descriptor "outdoor advertising studio specialising in planning, production, and large-format public advertisements", a short service list, and a year range. The box starts transparent and is faded in by the scroll choreography once the hero settles; its fade timing is not recorded (see §8A), so implement a gentle opacity fade tied to scroll progress and ensure the box is fully visible in the no-script fallback.

Centred at the bottom of the viewport, fixed while the early chapters play, is the scroll prompt: the words "PLEASE SCROLL DOWN" in small uppercase type beside a cluster of tiny 5px square pixel blocks arranged as two staggered arrow groups, rendered in mid grey with a difference blend mode so they invert over dark imagery. The blocks blink on and off in sequence to suggest downward motion. Their exact blink timing is not recorded; implement a stepped opacity cycle and label it an approximation. On mobile the prompt shrinks slightly, the arrow cluster scales to about 70%, and the prompt sits about 15px from the bottom.

## Philosophy chapter: three numbered statements

The second chapter is a horizontal-feeling sequence driven by vertical scroll. A row container carries five full-height panels that translate sideways as the visitor scrolls down, so the chapter feels like a camera tracking along a wall of statements. Three of the panels are the numbered philosophy statements; between and after them sit an image panel and a recent-project panel, described in their own sections below. Each statement panel shares the same anatomy: an enormous white display word at about 19vw with a 20vw line-height, bold, letter-spacing −0.04em, positioned so it overflows the panel edges; a small numbered label such as "(1)"; a title word; an English descriptive paragraph at 15–18px; and a secondary paragraph in smaller type beneath it, which in this replica is also fictional English copy — do not reproduce any non-English text. Small decorative labels and star glyphs punctuate the panels, and fragments of the display word may be split across lines or partially masked by neighbouring panels as the row translates.

Statement one is titled "Un-ordinary" and is introduced by the line "We highly value joy and discover it in various aspects of life. Pleasure is at the core of what we do." Its paragraph reads, in fictional form: "People walk past countless advertisements every day. What makes them look up is never the ordinary. We observe streets and spaces daily to discover scenes no one else has seen, even in the most familiar places." The secondary paragraph restates the same idea in different words: "Familiar streets hide unfamiliar frames. Our work begins by standing where the audience stands, at the hour the audience passes, and noticing what everyone else has stopped seeing."

Statement two is titled "Fit" and is introduced by the line "We prove the power of the studio through fresh, creative, and cutting-edge advertisements." Its paragraph reads: "Every brand has a different challenge, so every answer is different. Free from any single medium, we design the media plan each brand truly needs. And when the right medium does not exist, we build it." The secondary paragraph reads: "A rooftop, a bus shelter, a harbour wall, a staircase: the medium is chosen after the problem is understood, never before. If the city offers no surface that fits, we fabricate one."

Statement three is titled "Satisfaction" and is introduced by the line "An idea is complete only when it comes alive on site." Its paragraph reads: "From two- and three-dimensional simulation and design to filming after the campaign runs, we stay until the end. Client satisfaction is what drives us, and it is where our next wide frame begins." The secondary paragraph reads: "Planning intent is finished in the field, in weather and traffic and real light. We remain on site until the installed work matches the simulated promise, then we record it."

The panels alternate alignment: the second statement's copy block reverses its column order so its display word sits below its paragraph, and the third carries its decorative label at the lower left. An image panel within the row holds a rounded-corner photographic placeholder — "Placeholder: rounded-corner photograph of an installed billboard seen from street level" — with a small caption graphic above it. The sideways translation of the row, the masking of the display words, and any parallax between word, paragraph, and image are scrubbed to scroll position; their durations are therefore scroll distances, not milliseconds, and §8A records them as such rather than inventing timings.

## Recent project interlude

After the third statement, the row reaches a full-viewport panel devoted to recent work. A small section label reads "Recent project", followed by a title in the form "4P—CREATIVE—Campaign" and a parenthetical date line "(2018 – NOW, WHAT WE DO)". Beneath it, a quoted line in fictional form: "We will, as always, seek the answers just like we have always done." The panel is centred, uppercase, about 16px for its supporting text, and it acts as a held breath between the philosophy sequence and the service ring. A fixed three-dimensional "dice" stage also belongs to this part of the page on desktop: a 40vw by 26vw perspective stage, centred in the viewport, in which a cube-like assembly of project faces rotates as scrolling continues, with a barcode-like decorative strip along one face and a 17px description paragraph, 22px line-height, centred beneath the stage at about 40vw wide. The cube faces are labelled placeholders: "Placeholder: project face — harbour wall campaign", "Placeholder: project face — transit shelter takeover", "Placeholder: project face — rooftop lettering", and so on for each face. The stage is hidden entirely on mobile. Its rotation is scroll-scrubbed; a continuous spin keyframe exists in the stylesheet for related components (a full turn around the vertical axis at a −20vw depth), but no duration for this stage was recorded, so §8A lists the timing as not recorded.

## Service-word ring

The fourth chapter is a full-viewport stage with a 70vw perspective. At its centre, an introduction block: a section title at about 22px in the technical sans, and a centred descriptive paragraph about 800px wide at 20px with a 26px line-height, in fictional form: "From the first site survey to the final photograph, one team carries the campaign. Planning, design, production, installation, and documentation happen under one roof, so nothing is lost between the drawing and the street." Around and behind this introduction, fourteen service words are arranged as a three-dimensional ring, each word absolutely positioned at the centre of a 1200px-wide, full-height container and rotated into place with preserved 3D transforms, backfaces hidden. The words, in order, are: OOH, POP-UP, OUTDOOR, DIGITAL, CREATIVE, EVENT, DESIGN, PLAN, PROPOSAL, PHOTO, VIDEO, LEASE, FOOD, ETC. They are set at about 5.2vw with a matching 5.2vw line-height and −0.01em letter-spacing, centred, in pale ink against the gradient. As the visitor scrolls, the ring rotates around its vertical axis so words pass from the front of the stage to the back, shrinking with perspective, while the introduction stays readable in the middle. On mobile the ring collapses: the words stack as a plain vertical list at about 12vw, left-aligned within 15px gutters, with no 3D transform, and the introduction becomes full-width 15px text. The rotation is scrubbed to scroll; no millisecond duration applies.

## Footer

The final chapter is a full-viewport footer, flex-aligned to the bottom, with 30px by 40px padding on desktop and 15px on mobile. Near its centre, positioned above the bottom block, the studio wordmark appears at enormous scale — a canvas-rendered or display-type rendering of "Wideframe" that on small screens reaches about 20vw and is centred across the width. Decorative star and code-like glyph placeholders sit in a column at one side on desktop and are hidden on mobile. The bottom block, about 1100px wide on desktop, stacks a logo placeholder, a row of company fact cells, and contact lines. The fact cells repeat the studio descriptor and carry, in fictional form: a telephone number written as "+00)000 000 0000", the email `hello@wideframe.example`, and a "credential.pdf" text link pointing to a placeholder document. One fact cell is hidden on mobile. The footer closes with the same proposition paragraph used on the loading veil, set as plain text, so the page ends where it began. There is no sitemap, no social icon row beyond the decorative glyphs, and no legal small print beyond the copyright line in the fact cells.

## §8A Motion Table

Evidence hierarchy used here: rendered capture observations first, then measured stylesheet values, then script literals, then live impression. Anything not observed is marked "not recorded" and must not be presented as measured. Desktop capture recorded 37 animation-started events in total; 7 of those were the loading bar's width transition and are excluded from the genuine count as a loader-veil artifact, leaving 30 genuine started events, all of them the navigation back pill sliding and resizing. The mobile capture did not complete — the desktop pass alone consumed the capture window on this very tall page — so no mobile timings are claimed; mobile behaviour below is described from the stylesheet only.

| Motion | Trigger | Timing | Evidence |
| --- | --- | --- | --- |
| Navigation back pill slides and resizes between HOME / PROJECTS / CONTACT | Scroll chapter change and hover over nav links | 200ms, ease, animating left and width together, no delay | Rendered capture: 30 genuine started events (15 left + 15 width), all 200ms ease |
| Loading bar fill advances in smoothed steps | Loading progress updates | 200ms, ease, width transition restarted per update | Rendered capture: 7 started events on the bar, excluded from genuine count as loader artifact; stylesheet transition-duration 0.2s agrees |
| Loading veil lifts to reveal hero | Load completion | not recorded | Live structure only; no duration observed |
| Smooth-scroll wrapper easing | Wheel / touch scroll | not recorded | Script uses a smooth-scroll and scroll-trigger library; no duration literal measured |
| Hero LED frames and building mask reveal | Scroll into first chapter | not recorded (scroll-scrubbed) | Stylesheet structure; scrubbed motions have scroll distance, not milliseconds |
| Intro fact box fades in | Scroll settling in hero | not recorded | Initial opacity 0 in stylesheet; no rendered timing captured |
| Scroll-down pixel arrows blink downward | Continuous while prompt visible | not recorded | 5px blocks at initial opacity 0; cycle timing not observed |
| Philosophy row translates sideways | Vertical scroll through pinned chapter | not recorded (scroll-scrubbed) | Row of five 100vh panels; translation tied to scroll progress |
| Display words mask / parallax against paragraphs | Same pinned scroll | not recorded (scroll-scrubbed) | Oversized 19vw words overflow panels by design |
| Recent-project cube stage rotates | Scroll through interlude | not recorded (scroll-scrubbed) | Perspective stage with preserve-3d faces; a full-turn spin keyframe exists in the stylesheet with no recorded duration for this stage |
| Service-word ring rotates in 3D | Scroll through fourth chapter | not recorded (scroll-scrubbed) | Fourteen words, preserve-3d, backface hidden, 70vw perspective |
| Panel rise-in (related components) | Component mount | 400ms, translateY from 100vh to 0 | Measured stylesheet keyframes |
| Fade-in (related components) | Component mount | 300ms and 700ms variants, opacity 0 to 1 | Measured stylesheet animation values |
| Opacity show-in, forwards (related components) | Component mount | 500ms, opacity 0 to 1, fill forwards | Measured stylesheet keyframes |
| Play-button flicker (related components) | Hover | 500ms and 1000ms variants, opacity flickering through 0/1 steps before settling at 1 | Measured stylesheet keyframes |
| Rotating button ring (related components) | Loading state | 700ms, linear, infinite, full rotation | Measured stylesheet keyframes |
| Small hover transitions | Hover on buttons and play controls | 150–200ms | Measured stylesheet transition-duration values |
| Stagger on grouped reveals | Scroll-triggered group entry | 20ms stagger literal in script | Script literal; which groups it applies to was not isolated |

Implement the two rendered motions exactly as timed. For scrubbed motions, map progress linearly to scroll position within each pinned chapter and keep the mapping reversible: scrolling back up must play every sequence backwards. For "not recorded" timed motions, pick restrained values, comment them as approximations, and never surface them in the UI as facts.

## Responsive

There is a single measured breakpoint: 900px. At or below it, the page becomes a conventional vertical document and most of the choreography is dismantled. The loading veil and page block are removed entirely, so mobile visitors land directly on the hero. The header stays fixed with the same 220px pill navigation centred 12px from the top, but the left company-fact cluster is hidden. The hero gains about 90px of top padding; its introductory statement becomes 15px text on a 19px line-height with 15px side padding and manual line breaks suppressed. Only the first LED frame shows, within 15px gutters; the building placeholder becomes full-width and about 113vw tall with a 200px gradient fade at its foot. The philosophy chapter stacks vertically with 30px gaps: display words shrink to about 14vw and some are hidden where the paragraph carries the statement alone, copy blocks reverse or reorder so text precedes imagery, images become full-width at about 55vw tall with square corners, and secondary paragraphs set at 14px on a 20px line-height. The recent-project cube stage is hidden. The service ring becomes a stacked 12vw word list. The footer shrinks to about 450px tall with 15px padding, decorative glyphs hidden, one fact cell hidden, and the wordmark centred at about 20vw. Horizontal overflow is suppressed on the main column at this size. Above 900px, all desktop behaviour applies with no intermediate tablet layout; the design relies on viewport-relative type to scale between 901px and wide desktop widths. Verify at 1440×900, at 901px, at exactly 900px, and at 390×844.

## What does not exist

- No cookie or consent banner, and no privacy-preference dialog.
- No newsletter signup, lead-capture modal, or chat widget.
- No pricing, packages, or rate card.
- No client logo wall; project faces are unbranded placeholders.
- No testimonials, ratings, or review scores.
- No blog, news list, or article cards.
- No team portraits or staff directory.
- No search field, filter bar, or sorting control on the homepage.
- No hamburger menu at any viewport width; the three-link pill is the whole navigation.
- No social-media feed embeds; decorative glyphs are static placeholders.
- No map embed; location appears only as a text line in the header facts and footer cells.
- No video autoplay with sound; any moving imagery is silent, labelled placeholder material.
- No dark-mode toggle; the pale gradient field is the only theme.

## Build

Build a single-page site with semantic landmarks: a fixed header, a main column containing the loading veil, hero, philosophy chapter, recent-project interlude, service ring, and footer in that order. Use a smooth-scroll wrapper with scroll-triggered timelines for the pinned chapters, or an equivalent scroll-driven animation approach, keeping every scrubbed sequence reversible. Define the seven palette values from §1 as custom properties and reference them everywhere; do not hard-code additional hex values. Load a Helvetica-like grotesque as the primary face, a monospace/technical sans for labels and section titles, and a generic cursive fallback for the decorative script accent. Render all imagery as labelled placeholder boxes with descriptive captions and muted grey-blue fills described in words. Keep the navigation back pill as a single absolutely-positioned element whose left and width transition over 200ms with ease. Ensure the loading veil is removed from the accessibility tree once loading completes, that the percentage counter is not announced repeatedly to assistive technology, and that all interactive elements are reachable and operable by keyboard with a visible focus indicator that does not rely on colour alone. Honour reduced-motion preferences by disabling the veil, the blink cycle, and scrub choreography while presenting all content in document order.

## Verify

- Header pill measures about 220×34px, centred, 12px from the top; the back pill slides and resizes in 200ms with ease when the active chapter changes, hugging each label.
- Loading veil shows a counting percentage and a 670×20px pill track whose white fill advances in 200ms eased steps; the veil never traps content and is absent at or below 900px.
- Hero shows four LED frames on desktop and one on mobile, the bordered fact box with its rotated name cell at lower left, and the centred scroll prompt with blinking pixel arrows.
- Philosophy chapter presents three numbered statements with 19vw white display words on desktop, translating sideways under vertical scroll, and stacks cleanly at or below 900px with 14vw titles.
- Recent-project interlude shows its label, title, date line, and quote; the cube stage appears on desktop only.
- Service ring shows all fourteen words rotating in 3D on desktop and as a stacked 12vw list on mobile.
- Footer fills the viewport on desktop, centres the wordmark, and shows the fact cells with the `.example` email and credential link.
- Only the seven §1 hex values appear anywhere in the build; the only real URL in the document is the source reference in the header metadata, and every email or link uses the `.example` domain.
- No cookie banner, modal, pricing, testimonials, blog, team grid, search, hamburger menu, map, or dark-mode toggle exists anywhere on the page.
- With scripting disabled and with reduced motion enabled, every paragraph, statement, service word, and footer line is readable in order with nothing hidden behind opacity or the veil.
- Layout holds at 1440×900, 901px, 900px, and 390×844 with no horizontal scrollbar and no overlapping text.
