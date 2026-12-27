---
title: Milo Varga — Artist, Designer & Creative Developer
sourceUrl: https://andreshunger.com/
siteType: Portfolio & Agency
author: tole
tags: portfolio, street-art, creative-developer, scroll-story, red-black
---

# Milo Varga — Artist, Designer & Creative Developer

## Role

You are a front-end developer building a single-page, scroll-driven portfolio for Milo Varga, a fictional artist, interface designer and creative developer whose biography runs from night-time street painting to award-listed client websites. This is not a conventional portfolio grid and there is no project index: the page is one long autobiographical descent in chapters, told with oversized type, sticky stages, a horizontal archive gallery, a rotating word drum, a paint-in wall, and a contact finale. In live order it contains: a full-screen red preloader with a percentage counter and four small metadata columns; a custom crosshair cursor on fine-pointer devices; a very tall red hero whose sticky stage carries the two-line name at viewport scale, a scroll cue, a three-digit progress counter and the line "Instinct, refined."; a black horizontal archive gallery of five numbered frames with an intro, an outro and a 01 / 05 progress readout; then six numbered chapters — 01 the street years with two counter-scrolling word trains, 02 two schools with a three-dimensional rotating drum of discipline words, 03 the painterly language with a large quotation and a scroll-painted wall frame, 04 nineteen-plus years of code with five numbered services, 05 awards and recognition with a jury note and four award rows, and 06 contact with an oversized invitation, a copy-the-email button, a four-column link grid, a services marquee, a giant surname and a slim footer bar.

Everything on the page serves that single narrative. There is no navigation menu, no case-study route, no blog, no shop and no form. The only actions are scrolling, copying the email address, following inert outbound-style links, and returning to the top. Keep the chronology and the chapter numbering exactly as specified, because the numbering is the wayfinding system: a reader who loses the thread finds it again from the bracketed chapter labels and the counters, not from a menu.

Add nothing beyond this specification: no second page, no project detail view, no testimonial carousel, no pricing, no newsletter field and no chat widget. Every link points to an in-page anchor or an address ending in .example and goes nowhere. All photography, video and painted artwork are labelled placeholder panels; load nothing external and play no audio.

## Goal

One self-contained page that alternates saturated signal red, near-black and white grounds, with paper off-white reserved for quiet moments and a single electric cyan reserved for a brief glitch shock. Display type is a neutral grotesque sans at medium weight, set huge, uppercase where specified, with tight negative tracking and line heights between 0.74 and 0.95, so words behave like architecture rather than text. Against it sits a dense layer of tiny uppercase micro-labels — bracketed, widely tracked, tabular where numeric — that annotate every stage like archive captions. A blackletter display character appears only as a short accent voice, and a monospace character carries counters, coordinates and the marquee. The mood is loud, physical and slightly confrontational: spray-paint energy disciplined by Swiss-style metadata.

Motion is scroll-led first and time-led second. Tall sticky stages convert vertical scroll into horizontal travel, drum rotation, paint reveal and counter changes; loops are limited to film grain, a slow spinning star, a services marquee and brief glitch flicker. Hover feedback is fast and typographic — colour shifts around 350 ms, underline or arrow movement around 450–600 ms. Where a duration is not recorded in §8A, do not invent one: the element rests settled. Reduced-motion visitors get the same content with loops stopped and scroll stages readable without travel.

## Rules

- Use only the fictional person, studio, town, awards, services, dates and copy written in this prompt. Do not substitute any real name, real award body, real client, real address or real contact detail anywhere.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, selection colour or focus rings; derive tints from those seven with opacity.
- Type is described by character only. Do not name or load any proprietary font; use a generic neutral grotesque sans stack for display and body, a generic blackletter stack for the short accent words, and a generic monospace stack for counters and micro-labels.
- Motion must follow §8A, whose timings come from rendered capture first, then measured stylesheet values, then script literals. Anything not listed is not recorded and must rest settled — no invented parallax, page transitions or reveal choreography.
- Respect reduced-motion preferences: stop the grain, star, marquee and glitch loops, remove transitions, and present every sticky stage in a settled, readable state.
- All links point to in-page anchors or addresses ending in .example. The contact address is hello@milo-varga.example and the copy button copies exactly that address.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: archive photograph, masked figure with sunglasses against a painted wall, 1994".
- No banner, popup, award badge, chat widget, or consent or cookie banner of any kind appears anywhere, and no consent settings control is reproduced.
- Counters, chapter numbers, years and coordinates stay consistent everywhere they repeat, including the preloader, the hero progress readout and the gallery progress readout.
- The page never plays sound on its own. Any sound toggle is silent by default, clearly labelled, and in this build changes only its own pressed state.
- Text remains selectable and readable if scripting fails: counters show their final or zero state, chapters stack in order, and no content depends on hover to be discovered.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Signal red: `#E32604` — preloader ground, hero ground, chapter accents, giant numerals, contact type on light ground.
- Near-black ink: `#0A0A0A` — gallery ground, dark chapter grounds, body ink on light ground.
- White: `#FFFFFF` — type on red and near-black, hairlines at reduced opacity, placeholder grounds on dark stages.
- Paper off-white: `#F7F5F0` — quiet light ground for the awards chapter and footer area.
- Light grey: `#D3D3D3` — crosshair cursor lines, grain and glitch texture, muted hairlines.
- Deep red: `#A81C02` — pressed and hover depth on red controls, shadow side of red panels.
- Electric cyan: `#00FFF7` — a single glitch-shock accent only; never a background, never body text.

Use opacity of white, near-black and light grey for hairlines, muted captions and shadows rather than new colours. Hairlines are half-pixel to one pixel. Corners are mostly square: small controls and frames use a 10px radius, the jury pill and copy button use a fully round 999px radius, circular toggles are 50%, and large stages have no radius at all.

Type character: display headings in a neutral grotesque sans, medium weight, tight tracking from −0.03em to −0.07em at the largest sizes, line height 0.74–0.95; body copy in the same grotesque at 15–17px with 1.45–1.7 line height; micro-labels at 11–13px, uppercase, letter spacing around 0.04–0.08em, often bracketed like "[ the street — 1992 / 2007 ]"; counters and coordinates in a monospace character with tabular figures; occasional single words in a blackletter character as a street-poster accent. Measured display sizes are fluid: the hero name reaches about 26vw per line, chapter titles clamp roughly from 2.2rem to 8rem, the word-train rows clamp from 3rem to 11rem, the drum words clamp from 3.4rem to 16rem, and the years numeral clamps from 9rem to 44rem at about 36vw. Page gutters are 20px. Breakpoints that matter: 768px and below for compact controls and stacked grids, 900px and below for the single-column chapter layout, 901px and above for the wide layout, and a hover-plus-fine-pointer query that enables the custom cursor.

## §2 Preloader

A fixed, full-viewport signal-red stage sits above everything while the page prepares, white type on red, nothing else visible behind it. Across the top, four metadata columns in micro-labels: "[ name ]" over "MILO VARGA", "[ practice ]" over "Artist · Designer · Creative developer", "[ studio ]" over "Valdora — Italy", and "[ local time ]" over a live clock reading in hours, minutes and seconds. The centre carries a canvas-style placeholder panel labelled "Placeholder: animated spray-can line drawing itself across the red ground", and the lower area carries a huge three-digit percentage counter starting at "000" with a "%" sign, plus the four stacked words "passion", "art", "canvas", "code" in display type. The counter climbs to 100 as loading completes, then the whole red stage leaves and reveals the hero beneath; a brief white flash of measured 340 ms marks the handover. If scripting fails, the preloader must not trap the page: it is removed and the hero shows settled. The clock keeps ticking in the contact chapter later; the two readings always agree.

## §3 Crosshair cursor and sound toggle

On devices with hover and a fine pointer, the native cursor is hidden and replaced by a full-viewport crosshair: one horizontal and one vertical hairline in light grey at low opacity, blended in difference mode so they invert over red, black and white alike, meeting at a small plus mark that follows the pointer. The lines fade with the measured 300 ms opacity transition when the pointer leaves the window. On touch devices none of this exists and nothing is hidden. A small circular sound toggle, 52px across, sits fixed at a corner with a tiny uppercase label and a speaker glyph; its ground carries a slow stepped noise shimmer on a 5-second loop. It starts silent, never autoplays anything, and in this build pressing it only toggles its own pressed appearance and label between sound off and sound on.

## §4 Hero — the red stage

The hero is a signal-red section roughly six viewport heights tall with a sticky inner stage one viewport high, so the composition stays pinned while scroll progress drives its internal states. The sticky stage holds, in order: a top metadata row repeating practice, year "2026", base "Studio Lume" and the one-line summary "Milo Varga — interface designer, creative developer & theme developer"; the name itself in two enormous uppercase lines, "Milo" over "Varga", each about 26vw, white, tracking near −0.045em; a bracketed cue "[ scroll to break it ]"; a three-digit counter starting at "000"; the statement "Instinct, refined." set large, shown once as display type and once as a quieter echo; and the line "He was a breaker named Coldstep" in the blackletter accent character, naming the fictional street alias. A labelled placeholder panel for moving imagery sits within the stage: "Placeholder: grainy night footage of a painted train passing a platform, red light". A small star glyph near the cue rotates continuously on the measured 9-second linear loop. As the visitor scrolls through the tall section, the counter advances, the name and imagery shift and break apart in stages, and the stage finally releases into the black gallery; the exact intermediate transforms follow §8A, and anything not recorded there stays still. On mobile the name lines remain viewport-wide, metadata wraps to two columns, and the cue and counter stay visible without overlapping the name.

## §5 Archive gallery — my story

A near-black section with a sticky full-viewport stage converts vertical scroll into horizontal travel. Its header carries the chapter furniture used throughout: a large number "00", the bracketed label "[ my story — 1992 / 2026 ]", the title "My story" in white display type, and the introduction "What I lived: the places, the people and the nights that made me. Scroll to walk through it." The horizontal track then carries an intro panel, five portrait frames in 3:4 proportion, and an outro panel. Each frame is a labelled placeholder photograph with a caption row: a bracketed index and a short title — "[ 01 ] Partner in crime — Rocco", "[ 02 ] Passion", "[ 03 ] Glow-up", "[ 04 ] Studio Lume Team", "[ 05 ] Bug", followed by a small "+ love" coda on the outro. Placeholder labels describe the fictional archive images in order: a masked figure with sunglasses against a painted wall; the studio interior at night; a polaroid-style portrait marking a new life; friends talking on sofas at an evening studio event; and a red beetle crawling across lines of code. A progress readout in monospace shows the current frame as "01 / 05" and advances with travel, with a thin progress line beneath the track. Frames keep their captions attached while travelling; nothing auto-advances without scroll. On mobile the frames narrow to most of the viewport width and travel still follows scroll, one frame dominant at a time.

## §6 Chapter 01 — from the street

The first numbered chapter opens over the tail of the gallery, its header in signal red: number "01", bracketed label "[ the street — 1992 / 2007 ]", and the title "From the street" with the year "1992" set as a large ghost numeral beside it. The lead paragraph reads: "It starts early, in the metropolitan scene, moving between Italian and European cities. Back then writing was not a trend yet but a gesture of belonging: trains, walls and abandoned warehouses became the first, enormous canvases. Those nights built a physical relationship with colour and space that no school could have taught the same way." Below, two full-bleed word-train rows in uppercase display type, clamp 3rem to 11rem, white and red alternating, separated by small star and smiley glyphs: the first row repeats "trains · walls · warehouses · nights" and the second repeats "spray · marker · europe · italy", the rows travelling in opposite directions with scroll. A closing year marker "1992" anchors the chapter foot. The chapter head can veil — fading to transparent over the measured 500 ms filter transition — while the trains pass, then return.

## §7 Chapter 02 — two schools

A tall near-black chapter, about four viewport heights, white type, with a sticky stage. Header: number "02", bracketed label "[ two schools — drawing and the street ]", title "Two schools: the art institute and the street". The stage centre holds a three-dimensional drum: six discipline words — "Drawing", "Composition", "Colour", "Graphics", "Painting", "Street" — arranged around a horizontal cylinder with 1600px perspective, each word uppercase display type clamp 3.4rem to 16rem, tracking −0.05em, back faces hidden, the drum rotating as scroll progresses so each word takes its turn facing the reader, with a small counter "01 / 06" tracking the facing word. Beneath the stage, the copy block reads: "Graduated from the Valdora State Art Institute — applied arts, visual education, advertising graphics and painting. That is where the discipline of design was born: every work, a painting or a website, is made first in the head and then by hand." Then the chapter's aphorism in two large lines: "School gives you the tools." and "The street gives you a voice." On mobile the drum words scale to viewport width and the copy stacks below without overlap.

## §8 Chapter 03 — the painterly language

A near-black chapter, white type. Header: number "03", bracketed label "[ the painterly language ]", title "The mark, the colour, the energy". A large quotation follows in display type: "The mark, the energy, the very essence of colour and passion is the force that drives me to paint. The horror, the fears, the violence of life are stopped, frozen in an ironic, grotesque universe." attributed "— Milo Varga". Two short statements flank the wall stage: "Colour does not describe: it acts." and "Grotesque universe", with a caption "[ archive — 1992 ]". The wall stage is a full-bleed framed placeholder, wider than tall on desktop and taller on mobile, labelled "Placeholder: 1992 archive painting, red brushstrokes painting themselves in as you scroll", with a small hint caption telling the visitor to keep scrolling. As scroll progresses, red brushstroke shapes reveal across the placeholder in stages, as if the work were being painted in; the reveal follows scroll position, reverses when scrolling back, and rests fully painted at the chapter end. No other imagery appears in this chapter.

## §8A Motion Table

Evidence order: rendered capture first, then measured stylesheet values, then script literals. Rendered capture at desktop and mobile widths confirmed the spinning stars (9000 ms), the services marquee (38000 ms), the preloader flash, crosshair fades (300 ms), service-row and award-row colour transitions (350 ms) and chapter-header veils (500 ms) running live; scroll-linked stages are described by order and end state where exact transforms were not recorded.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Load | Preloader counter | Counts 000 to 100 with % sign | not recorded | Steps follow loading progress |
| Load complete | Preloader handover flash | White flash fading out | 340 ms | ease-out, measured stylesheet |
| Continuous | Hero star glyph | Rotates 360 degrees | 9000 ms | linear, infinite, measured stylesheet |
| Continuous | Hero imagery grain | Stepped position jumps, eight steps | 600 ms | steps(8), infinite, measured stylesheet |
| Continuous | Hero imagery glitch layer | Brief opacity flicker at set percentages | 5000 ms | steps(1, end), infinite, measured stylesheet |
| Continuous | Sound toggle ground | Stepped noise position cycle | 5000 ms | steps(6), infinite, measured stylesheet |
| Continuous | Services marquee | Translates −50% for a seamless loop | 38000 ms | linear, infinite, measured stylesheet |
| Scroll | Hero sticky stage | Counter, name and imagery states advance through the tall section | scroll-linked | Exact transforms not recorded beyond stage order |
| Scroll | Gallery track | Horizontal travel through five frames, progress 01 / 05 | scroll-linked | Frame order and captions fixed |
| Scroll | Word trains, chapter 01 | Two rows travel in opposite directions | scroll-linked | Rows repeat their four words |
| Scroll | Word drum, chapter 02 | Cylinder rotates, counter 01 / 06 follows facing word | scroll-linked | 1600px perspective, back faces hidden |
| Scroll | Wall painting, chapter 03 | Red brushstrokes reveal, reversible | scroll-linked | Rests fully painted at chapter end |
| Scroll | Chapter 01 header veil | Fades to transparent and returns | 500 ms | ease, filter transition, measured stylesheet |
| Hover / focus | Text links | Colour shift | 350 ms | ease, measured stylesheet |
| Hover / focus | Link underline / arrow | Background-size or transform travel | 450–600 ms | cubic-bezier(0.7, 0, 0.2, 1) and cubic-bezier(0.2, 0.8, 0.2, 1), measured stylesheet |
| Hover | Cards and frames | Filter and opacity settle | 350–500 ms | ease, measured stylesheet |
| Pointer leave | Crosshair lines | Opacity fade | 300 ms | ease, measured stylesheet |
| Script literal | Short interface tweens | Small fades and moves | 120–800 ms | power2.out / power3.out family, script literals |
| Script literal | Longer staged tweens | Hero and chapter staging | 1000–1200 ms | expo.out / power4 family, script literals |
| Script literal | Staggered groups | Per-item offset | 40–80 ms | stagger literals |
| Any | Everything not listed above | Rests settled | not recorded | Do not invent motion |

Reduced motion: every continuous loop above stops, transitions are removed, and scroll-linked stages present their settled end state or a readable stacked equivalent.

## §9 Chapter 04 — years of code

A near-black chapter, white type, pulled up to overlap the previous chapter's tail. Header: number "04", bracketed label "[ the digital side ]". The dominant element is the numeral "19" in signal red at clamp 9rem to 44rem, line height 0.74, tracking −0.07em, tabular figures, with "+" and the words "years of code" set beside and beneath it so the full title reads "19+ years of code". The introduction reads: "Web designer, interface designer and creative front-end developer — now part of the team at Studio Lume. Street-art DNA inside digital work: visual courage, synthesis, instant impact." Below, five numbered service rows separated by hairlines, each with a monospace index, a display-size title and a paragraph:

1. "01 — Interface Design": "From research to wireframes to the final design system. Every visual choice has a reason, every interaction is designed to feel simple."
2. "02 — Creative Development": "HTML, CSS, JavaScript, animation and WebGL: the point where design stops being a picture and becomes a living experience."
3. "03 — Theme Developer": "Custom themes and plugins written from scratch: clean code, fast pages and a back office clients actually enjoy using. No page builders dressed up as custom."
4. "04 — Creative Coding": "A personal lab of experiments: shaders, generative type, motion and new web APIs tested the day they land. Research first — the useful ideas end up in real projects."
5. "05 — Generative AI": "Images, video and workflows composed with AI as a creative partner, not a shortcut: prompting, curating and art-directing the machine with a painter's eye."

Rows brighten on hover with the measured filter and colour transitions; on mobile the numeral spans the viewport width and rows stack with the index above the title.

## §10 Chapter 05 — recognised worldwide

The light chapter: paper off-white ground, near-black ink, signal-red chapter header. Header: number "05", bracketed label "[ awards and recognition ]", title "Recognised worldwide". A jury block follows: a small uppercase kicker "Jury", then "Judge at the Northlight Web Design Awards — the international platform celebrating the best websites in the world." with the award name set inside a fully round outlined pill. Four award rows follow, each a hairline-separated line with the award body in display type, the honour beside it, and a quiet credit note where shown: "Northlight Web Design Awards — Website of the Day / team credit"; "Atlas Design Honours — Honorable Mention / team credit"; "Pixel Winner — Site of the Day"; "Northlight — Site of the Day / team credit". The closing paragraph reads: "Awards earned on client projects as part of the Studio Lume team. The sites belong to the clients — the craft, the late nights and the obsession with details are shared. An international standard, reached from a small studio in the hills of Italy." Award rows shift colour on hover over 350 ms; nothing here links anywhere real, and no award logos or badges are drawn.

## §11 Chapter 06 — contact and footer

The finale returns to signal red type on the light ground. Header: number "06", bracketed label "[ contact — commissions open 2026 ]", and the oversized title in stacked lines: "Got a wall, / a canvas or / a site to / set alight?" Beneath it, the email control: a large button showing the address hello@milo-varga.example with an outward arrow "↗" and a small state label reading "copy"; activating it copies the address and the state label briefly confirms, then returns to "copy". The address is real text for assistive technology, never an image, and the button never opens a mail client by itself.

Below, a four-column grid between hairlines. Column one, "[ art & book ]": links "Paintings ↗", "The book ↗", "All books ↗". Column two, "[ digital ]": "Studio Lume based ↗", then the plain lines "E-commerce", "Interface design", "Creative development". Column three, "[ profiles ]": links "Linked profile ↗", "Awards profile ↗", "Photo profile ↗", "Code profile ↗", all pointing to .example addresses. Column four, "[ studio ]": "Valdora", "Hill country — Italy", "local time" with the same live clock as the preloader, and the coordinates "43.10°N 12.40°E" in monospace. Under the grid, the services marquee: a hairline-bounded strip, uppercase monospace at 13px, repeating "Interface design · Creative development · Theme developer · Creative coding · Generative AI" and looping seamlessly on the measured 38-second linear cycle. Then the surname "VARGA" at viewport scale as the final graphic gesture. The footer bar closes the page: "© 2026 Milo Varga — artist, designer & creative developer", a "Privacy" link to a .example address, and a "back to top ↑" button that returns to the hero. No consent or cookie settings control appears.

## Responsive

At 901px and above the wide layout applies: 20px gutters, twelve-column chapter grids, four-column contact grid, drum and trains at full fluid scale. At 900px and below chapters stack to a single column, chapter titles step down their clamp ranges, the gallery frames widen relative to the viewport, the wall stage turns taller than wide, and the contact grid drops to two columns. At 768px and below micro-labels stay legible at 11–12px, the sound toggle remains 52px, metadata rows wrap to two columns, service rows put index above title, and the marquee keeps its size and speed. Display type is fluid throughout, so no headline ever overflows horizontally; the page clips horizontal overflow at the body level. Touch devices get no crosshair cursor, no hover-dependent content, and tap targets of at least 44px for the copy button, links and back-to-top control. Sticky stages use small-viewport-height units so mobile browser chrome does not crop the composition.

## What does not exist

No navigation menu or header bar. No project index, case-study page or client logo wall. No blog, shop, pricing table, booking form or newsletter field. No search, account, cart or checkout. No testimonial carousel and no star ratings. No map embed; coordinates are text only. No social feed embeds and no real profile links. No award logos, badges or certificate images. No consent or cookie banner and no cookie settings control. No chat widget, popup or exit overlay. No audio that plays without an explicit press, and in this build no audio file at all. No second route: the whole experience is this one scrolling page, and every outbound-looking link is inert.

## Build

Build one self-contained page with semantic landmarks: a main element containing the hero, gallery and six chapter sections in order, each chapter headed by its numbered header, and a footer inside the contact chapter. Use sticky positioning for the hero, gallery and drum stages inside their tall sections, and drive counters, track travel, drum rotation and brushstroke reveal from scroll position with a single scroll handler or intersection logic; keep the arithmetic simple and reversible. The preloader is a fixed overlay removed once loading completes, with a no-script fallback that never blocks content. The clock updates once per second in both places from one source. The copy button uses the clipboard where available and falls back to selecting the address text. Placeholder panels are styled boxes with centred labels, sized by aspect ratio so layout never shifts. All colour comes from the seven hex values in §1, all type from generic stacks described by character, and all motion from §8A. Nothing external is loaded: no web fonts, no images, no video files, no analytics.

## Verify

Check the page top to bottom at desktop and mobile widths. The preloader shows four metadata columns, a counter from 000 to 100 and the four stacked words, then leaves with the brief flash and never traps a no-script visit. The hero name fills the viewport width in two lines, the cue, counter, statement and alias line are all present, and scrolling advances the counter before the stage releases. The gallery travels horizontally through five captioned frames with the progress readout moving from 01 / 05 to 05 / 05. Chapter numbers run 01 to 06 in order with their bracketed labels; the word trains counter-scroll; the drum faces each of its six words with its counter following; the wall painting reveals and reverses with scroll; the red 19 numeral dominates chapter 04 above five service rows; chapter 05 is the light chapter with four award rows and the jury pill; chapter 06 shows the stacked invitation, a working copy button for hello@milo-varga.example, the four-column grid, the looping marquee, the giant surname and the footer bar with back-to-top. Confirm only the seven palette hex values appear, no real name or real link appears anywhere, every link is an anchor or .example address, reduced-motion stops all loops, touch devices show no crosshair, and nothing plays sound on its own.
