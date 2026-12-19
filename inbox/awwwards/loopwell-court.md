---
title: Loopwell Court
sourceUrl: https://theinfinitysocks.com/
siteType: Shopping & Retail
author: tole
tags: basketball, socks, scroll-story, team-kit, performance
---

# Loopwell Court

## Role

You are a front-end developer building a single-page site for Loopwell Court, a fictional maker of high-performance basketball socks sold to teams in production runs. The page is a seven-chapter full-screen scroll story: a dawn-court hero with a huge two-tone headline, a trust statement, a horizontal technology strip of four large cards, a team-branding chapter with one enormous stitched word, handwritten player quotes, a cream order chapter with floating product pouches, and a night-arena closing chapter that doubles as the footer. A separate questions view sits after the closing chapter. Add nothing that is not specified here.

## Goal

One self-contained page that feels like a game told in seven possessions. Black and cream grounds alternate with full-bleed court imagery, terracotta orange carries every accent, and condensed poster type does the shouting while small mono labels keep score. A fixed chapter indicator in the bottom-right corner counts the visitor through the story, showing the current chapter out of seven beside a large falling number. The visitor should leave understanding four things: the socks grip, they cushion landings, they can carry a team's initials, and they are ordered by the run rather than by the pair. All photography is represented by labelled placeholder boxes; load nothing external.

## Rules

- Use only the fictional brand, player, prices, season, and copy written in this prompt.
- Keep the seven chapters in the stated order, followed by the questions view. Do not merge, reorder, or drop a chapter.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every headline, card, pouch, and gradient in its settled state, with no looping, drifting, blinking, or sweeping movement.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is teams@loopwell-court.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: players' legs in white socks on a court at dawn" or "Placeholder: sealed product pouch".
- Quote and order controls are visual only. Nothing is submitted, purchased, configured, or sent anywhere, and no sound ever plays; the sound control is a silent visual element.
- Do not add a shop, a cart, accounts, a size picker, a colour picker, or a checkout of any kind.

# Replica Specification

## §1 Palette and type

Measured main colours, used exactly as written:

- Terracotta orange `#C96F4A`: the single accent. Buttons, the stitched word, card names, the thin progress line, live dots, and every small highlight.
- Warm cream `#F6F0E2`: the light ground for the order chapter and the questions view, and the pale text colour on dark chapters.
- Pale sand `#EDE4D2`: secondary light surface, pouch placeholders, and hairline divisions on cream.
- Deep brown-black ink `#211A12`: main text on cream and the darkest headline tone.
- Near-black `#0B0A08`: the black chapter ground, the opening screen, and the foot of the sunset gradient.
- Soft tan `#E0C59E`: warm mid tone inside imagery placeholders and the pale second line of the hero headline, warmed toward candlelight.

Around those values, describe the rest in words: white for the brightest text on photography placeholders, a dark green-grey for the first hero headline line, a pale yellow for its second line, muted grey-brown for small readout labels, and a sunset ramp that runs from terracotta orange at its crest down into near-black. Imagery placeholders use deep court tones: dawn amber, arena shadow, polished wood brown, and night blue-black.

Typography by character only, never by name. Display headlines use a very heavy, condensed, blocky sans-serif in tight capitals, scaled fluidly with the viewport so a single word can span most of the screen width; line height is compressed until stacked lines nearly touch. Labels, buttons, readouts, and the chapter indicator use a small plain sans-serif or mono in wide-tracked capitals. Player quotes use a handwritten italic script at a conversational size, clearly smaller than the headlines around them. Body copy is a plain neutral sans-serif at a comfortable reading size. Corners are mostly square; buttons carry a small radius of about a quarter em, with a fully round pill variant for the primary quote button. Hairline rules separate label rows, and generous empty space separates chapters.

## Top bar and chapter indicator

A slim bar sits over the first chapter and stays legible over every later one: the wordmark "LOOPWELL COURT" at the left in small tracked capitals, and a single "MENU" label at the right. The menu label is inert; no panel opens from it. Fixed in the bottom-right corner for the whole story is the chapter indicator: a small chapter name, the fraction "1/07" advancing chapter by chapter to "7/07", and beside it one very large number that falls as the visitor scrolls, beginning near 24 and ending below 1 in the closing chapter. The exact pacing of that falling number is not recorded, so tie it plainly to overall scroll progress without inventing a timed sequence. A small sound control with four equalizer bars sits near the indicator; its bars animate only in the sound-on state described in the motion table, and it never produces audio.

## Opening screen

Before the hero, a black opening screen shows one giant numeral counting upward, its letterforms filled with a knitted texture placeholder labelled "Placeholder: knit texture inside giant numerals". A thin terracotta progress line runs beneath the numeral and a small "SKIP" control sits at the top right. The count runs fast, over a few seconds, and then the hero is revealed; the precise count duration is not recorded, so the opening may also be skipped instantly and must never block the page. Reloading returns to the opening screen and then to the hero. Under reduced motion, go straight to the settled hero.

## Chapter 1 — Hero

The hero fills the first viewport with a full-bleed placeholder labelled "Placeholder: players' legs in white socks on a court at dawn". Overlapping the image, a huge two-tone headline stacks in condensed capitals: "BUILT FOR THE BREAKAWAY" in dark green-grey on the first line and "COURT SOCKS THAT HOLD" in pale yellow on the second, each line close to the full width of the screen. Beneath the headline a rotating tagline cycles through four short lines, changing with a quick fade; the rotation interval is not recorded, so either cycle them plainly or show the first line settled. The four lines are "SMALL THINGS DECIDE GAMES.", "MADE FOR THE LAST QUARTER.", "DRY FROM JUMP BALL TO BUZZER.", and "GRIP THAT STAYS PUT." Two buttons sit below: a bordered pill reading "REQUEST A QUOTE" and a terracotta button reading "SEE THE TECHNOLOGY". The terracotta button carries the measured hover sweep described in the motion table; the bordered pill shows no clearly visible hover change. Small mono readouts line the hero edges: a track label, a crew label carrying a quarter number, and a coordinate-style readout, all rendered as quiet descriptive labels such as "TRACK 04", "CREW / Q2", and a pair of invented coordinates. A product card element carries a small pulsing live dot. Under the hero, a scroll cue shows a bouncing ball with chevrons, a travelling comet streak, and a blinking cursor beside the word "LEARN", all at the measured loop timings in the motion table.

## Chapter 2 — On the court

The second chapter is a full-bleed placeholder labelled "Placeholder: player driving past a defender under arena lights", carrying one huge line in cream condensed capitals: "TRUSTED ON EVERY TRIP DOWN." The move from the hero into this chapter is a full-screen transition in which a bright light beam sweeps across the frame like a spotlight crossing the court; its duration is not recorded, so render it as a plain crossfade or a simple sweep with no claimed timing. A fixed radial lantern glow follows the scroll through this chapter, its movement easing at the rendered value in the motion table. Keep the chapter spare: the statement, the imagery placeholder, the chapter indicator advancing to "2/07", and nothing else competing for attention.

## Chapter 3 — The technology

The third chapter presents four large photo cards in a horizontal strip that travels sideways as the visitor scrolls vertically, while the chapter heading "THE TECHNOLOGY" slides horizontally across the screen in the opposite sense. The exact scroll mapping is not recorded; a plain scroll-linked translation of the strip is acceptable, and without scripting the four cards simply sit in a row. Each card is a tall placeholder with a terracotta name and one short line of copy. The four systems, in order, are: LockStep, "No slide on the cut, no drift on the pivot."; LandSoft, "Cushion that meets every landing halfway."; WrapHold, "Compression exactly where the foot loads."; and AirChannel, "Feet still dry when the game is decided." As each card arrives it boots in with a quick opacity flicker and a scan bar sweeping down its face, and idle product cards carry slower scan bars drifting over them, all at the measured timings in the motion table. Card placeholders are labelled, for example "Placeholder: close view of a sock sole gripping the court".

## Chapter 4 — Branding

The fourth chapter announces that team branding is available. Over a full-bleed placeholder labelled "Placeholder: player lacing up, initials visible on the sock cuff", one enormous terracotta word dominates: "STITCHED." A short line explains that a club crest, a squad number, or a player's initials can be woven into every pair in the run. A vertical player name runs up one edge of the chapter in tracked capitals, "MARCUS HALE", beside the small label "PLAYER INITIALS". A quiet link reads "TRY YOUR INITIALS" and points to an .example address; it opens no configurator. The arrival into this chapter is a full-screen transition of zigzag torn-paper strips sliding across the frame; its duration is not recorded, so keep it a plain state change if it cannot be rendered simply. The chapter indicator reads "4/07".

## Chapter 5 — Player quotes

The fifth chapter opens with the huge heading "WORD FROM THE FLOOR." above a full-bleed placeholder labelled "Placeholder: team huddle at centre court". Two handwritten italic quotes sit on cream cards with a small pulsing eyebrow dot above them. The first reads, in script, "Ninety minutes, overtime, and my feet were still dry at the handshake." The second reads "I stopped thinking about my shoes somewhere in the second quarter. That never happens." Neither quote carries an author name or role; leave both unattributed, exactly as spare as they are written here. The eyebrow dot pulses at the measured loop timing. The chapter indicator reads "5/07", and the falling number beside it is by now in single figures.

## Chapter 6 — Get ready

The sixth chapter turns cream. The huge ink heading reads "GET READY." with a season label "SEASON 27/28" in small tracked capitals and a short line inviting clubs to reserve a production slot before the fixture list is set. An order link labelled "RESERVE A RUN" points to an .example address and completes no order. Sealed product pouches, shown as sand-coloured placeholders labelled "Placeholder: sealed product pouch", float and drift slightly as the visitor scrolls; the drift timing is not recorded, so keep the movement gentle and scroll-linked or leave the pouches settled. This is the lightest, quietest chapter: cream ground, ink type, terracotta reserved for the link and small markers. The chapter indicator reads "6/07".

## Chapter 7 — Final whistle and footer

The closing chapter begins with a sunset gradient, terracotta at its crest falling to near-black, rising as the visitor scrolls into it; the rise timing is not recorded. Above the footer headline sits the line "EARNED, NOT ADVERTISED." The footer itself is a full-bleed placeholder labelled "Placeholder: night arena, one sock centred under a spotlight", carrying the huge cream headline "ONE PAIR OF SOCKS. FOUR QUARTERS OF HOLD." Beneath it, the copyright line reads "© 2026 LOOPWELL COURT", the contact address teams@loopwell-court.example appears as a quiet link, and a row of small footer labels reads, in order: PAUSE MOTION, PRIVACY, TERMS, LEGAL, ACCESSIBILITY, FAQ, GET IN TOUCH. The pause-motion label is inert plain text. Footer labels change colour on hover at the measured timing. The chapter indicator completes at "7/07" with its falling number below 1.

## Questions view

After the closing chapter, a separate questions view on the cream ground carries the huge ink condensed heading "FREQUENTLY ASKED QUESTIONS" and the line "Last updated 14 October 2026". Three plain question-and-answer pairs follow in hairline rows. First: "Can I buy a single pair?" — "Not through this site. Loopwell Court is not a shop; socks are made in team production runs." Second: "What does a team run cost?" — "Indicative prices per pair: 11.40 euros for 120 pairs, 10.20 euros for 240 pairs, and 9.10 euros for 360 pairs or more." Third: "What is the smallest order?" — "120 pairs per run, in one colourway, with initials included." No further questions, no size chart, and no form appear in this view.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. Delays are part of the effect where listed. The loops below were measured in the stylesheet; the scroll-driven chapter machinery was observed in behaviour but its pacing was not extracted, and those rows say so plainly.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover | Terracotta hero button | Fill sweeps in from the bottom-left, rising and un-rotating into place; letters lift by 1.6em; icon slides across; icon ground rotates 90 degrees | 525 ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Hover | Terracotta hero button ground and shadow | Background and shadow settle | 200 ms | cubic-bezier(0.32, 0.72, 0, 1) for the shadow |
| Auto | Hero scroll-cue ball | Ball bounces with a squash at the floor, with ghost, ring, floor, and shadow companions | 1350 ms rendered floor, ghost, ring, and spin loops, ghosts offset by minus 80 ms and minus 160 ms; 1150 ms main and 2800 ms wide variants in the stylesheet | cubic-bezier(0.5, 0, 1, 0.6) down; cubic-bezier(0, 0.4, 0.5, 1) up; linear spin |
| Auto | Hero scroll-cue comet | Streak travels from minus 34 percent to 104 percent across its track | 3200 ms loop | cubic-bezier(0.6, 0.05, 0.3, 0.95) |
| Auto | Hero scroll-cue chevrons | Opacity rises from 0.18 to 1 early in the cycle; third chevron delayed 440 ms | 1900 ms loop | ease-in-out |
| Hover | Hero scroll-cue chevrons | Chevrons shift down by a quarter em | 300 ms | not recorded |
| Auto | Hero scroll-cue cursor | Cursor blinks off at the midpoint; a faster two-blink buzzer state exists | 1100 ms loop; 300 ms buzzer | steps(1) |
| Auto | Hero product-card live dot | Opacity falls to 0.25 at the midpoint and returns | 1800 ms loop | not recorded |
| Auto | Quote eyebrow dot | Opacity falls to 0.25 at the midpoint and returns | 1800 ms loop | not recorded |
| Auto | Product-card scan bars | Bar sweeps from above the card to below it, fading in early and out late; two bar heights | 4600 ms loop and 3400 ms loop | ease-in-out and linear |
| Scroll into view | Technology card | Card boots in with an opacity flicker through several partial values | 620 ms | steps(1, end) |
| Scroll into view | Technology card scan bar | Scan bar sweeps down the card face after a 180 ms delay | 750 ms | ease-out |
| Auto | Scene live dot | Opacity falls to 0.25 at the midpoint | 1600 ms loop | steps(2) |
| Auto | Recording dot | Opacity falls to 0.25 at the midpoint | 1600 ms loop | steps(1) |
| Auto, sound-on state | Equalizer bars | Bar heights rise and fall between 18 and 95 percent, alternating; bars delayed 0 ms, 130 ms, 260 ms, and 390 ms | 850 ms loop | ease-in-out |
| State change | Equalizer bars | Height settles between states | 300 ms | not recorded |
| Scroll-linked | Court lantern glow | Fixed radial light follows the scroll by transform, rendered repeatedly through the story; stylesheet opacity value 400 ms ease | 700 ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Scroll or appear | Technology card | Filter settles as the card arrives | 450 ms | ease |
| State change | Custom cursor pill | Opacity and transform settle | 250 ms | not recorded |
| Hover | Footer labels | Colour changes | 250 ms | not recorded |
| State change | Sound control | Control slides, with colour and opacity settling alongside | 700 ms slide; 300 ms colour; 600 ms opacity | cubic-bezier(0.625, 0.05, 0, 1) slide; ease opacity |
| Scroll into view | Technology card panel | Panel reveals by clip-path as it becomes live | 2000 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll into view | Technology card name and claim | Name fades and moves after a 900 ms delay; claim line follows after a 1000 ms delay | 450 ms | ease |
| Scroll into view | Technology card heads-up row | Row reveals by clip-path after a 700 ms delay | 550 ms | ease |
| Load or chapter change | Chapter indicator face and lamp | Indicator boots and flickers as it switches on | 500 ms | not recorded |
| Chapter change | Chapter indicator face, lamp, and ticks | Buzz frame and blink run together; face then switches off after an 820 ms delay | 780 ms buzz and blink; 300 ms off | not recorded |
| Scroll | Chapter indicator rows | Row colour settles at the button easing; row borders settle faster | 525 ms colour; 200 ms borders | cubic-bezier(0.625, 0.05, 0, 1) colour; ease borders |
| Load | Top bar and hero seam | Bar fades in; hero seam fades in more slowly; wordmark colour settles | 600 ms bar; 800 ms seam; 400 ms wordmark | ease |
| Load | Opening numeral count | Giant numeral counts upward over a few seconds, then the hero appears | not recorded | not recorded |
| Auto | Hero tagline rotation | Four lines rotate, each change a quick fade | not recorded | not recorded |
| Scroll | Chapter transitions | Light-beam sweep into chapter 2; torn-paper strips into chapter 4; about a second in feel | not recorded | not recorded |
| Scroll-linked | Chapter indicator number | Large number falls from near 24 to below 1 across the story | not recorded | not recorded |
| Scroll-linked | Technology strip | Vertical scrolling drives the horizontal card strip and heading | not recorded | not recorded |
| Scroll-linked | Product pouches | Pouches float and drift slightly | not recorded | not recorded |
| Scroll-linked | Sunset gradient | Gradient rises into the closing chapter | not recorded | not recorded |

## Responsive

The design was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844. At the mobile size the scroll-cue ball, ghost, ring, and spin loops at 1350 ms, the recording-dot blink at 1600 ms, the lantern following the scroll at 700 ms, and the technology card reveals (2000 ms clip-path, 450 ms name and claim after 900 ms and 1000 ms delays, 550 ms heads-up row after 700 ms) were all observed in rendered form, so those behaviours must exist on small screens; the equalizer bars, product-card scan, live-dot pulse, and chapter-indicator boot sequence were not observed at the mobile size, so keep them settled or plain there rather than claiming the desktop behaviour. Measured stylesheet breakpoints sit at 479 px, 767 px, and 991 px maximum widths, with 768 px and 992 px minimum widths, short-viewport variants at 560 px and 700 px maximum heights, and hover-capable, hover-less, portrait, and landscape variants. Below 767 px, stack the technology cards vertically in their stated order instead of travelling sideways, let the hero headline wrap to three lines while keeping its two tones, keep the chapter indicator fixed but smaller, and let the footer labels wrap onto two lines. The stitched word and the closing headline may shrink fluidly but must remain single statements. Exact mobile spacing, readout placement, and pouch arrangement were not verified; preserve order and hierarchy and do not claim pixel-level small-screen fidelity.

## What does not exist

- No shop, cart, checkout, account area, or single-pair purchase anywhere on the page.
- No real photography, film, logos, or external media; labelled placeholders only.
- No working quote, initials, or order flow; those controls are inert labels or .example links.
- No audio of any kind, and no menu panel behind the menu label.
- No author names or roles attached to the two player quotes.
- No size chart and no questions beyond the three stated pairs.
- No invented timings for the opening count, tagline rotation, chapter transitions, falling indicator number, horizontal strip mapping, pouch drift, or gradient rise.

## Build

One self-contained page with semantic landmarks and the seven chapters plus questions view in the stated order. Custom properties for the six measured colours, fluid viewport-scaled condensed display type, and transform and opacity for all animation. The chapter indicator, falling number, horizontal technology strip, pouch drift, and gradient rise are scroll-linked state that degrades to a readable static sequence without scripting: cards in a row, pouches settled, gradient shown in full, indicator resting at "1/07". The opening screen must be skippable and must never trap the visitor. Visible focus states throughout, and every placeholder box labelled in text, not by colour alone.

## Verify

Check the finished page against this prompt: seven chapters in order, then the questions view; hero headline in its two tones over the dawn placeholder; four tagline lines; terracotta button hover sweeping in 525 ms; scroll-cue ball, ghost, and ring looping in 1350 ms, comet in 3200 ms, chevrons in 1900 ms; four technology cards revealing by clip-path in 2000 ms and booting in 620 ms with scan bars at 4600 ms and 3400 ms; the stitched word with the vertical player name; two unattributed handwritten quotes; cream order chapter with season 27/28; closing headline, copyright, and seven footer labels; three questions with the invented run prices; no external media, no real brand names, and no addresses other than .example; reduced-motion mode showing everything settled; and a narrow layout with no horizontal scrolling and every chapter still reachable in order.
