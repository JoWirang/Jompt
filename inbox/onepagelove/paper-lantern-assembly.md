---
title: Paper Lantern Assembly
sourceUrl: https://www.tokyodesignforum.com/
siteType: Landing Page
author: tole
tags: conference, speakers, editorial, waitlist, one-page
---

# Paper Lantern Assembly

## Role

You are a senior front-end designer and developer building a single-page conference site for a fictional three-day gathering of product designers, illustrators, design engineers, and independent makers. Treat this brief as a complete replica specification for layout, hierarchy, interaction, and mood, while inventing every name, biography, organisation, date label, venue detail, and piece of copy from the fictional material supplied below. Do not borrow real people, real companies, real neighbourhoods, or real event branding. The finished page should feel like a carefully printed programme that has learned to move: mostly black and warm off-white, dense with names and small mono labels, punctuated by portrait cards, a short looping reel, testimonial fragments, and a final full-house invitation. It is a landing page first, a programme second, and a waitlist capture surface throughout.

## Goal

Build one long scrolling page that persuades a designer to join a waitlist for a small, sold-out conference. The visitor should understand within the first viewport that the event lasts three days, that talks are in English, that the room is intentionally small, and that the only available action is leaving an email address. As they scroll, they should meet a large roster of speakers, understand the shape of the three days, glimpse the previous edition through short clips and photographs, read a few attendee reflections, sense the host neighbourhood as part of the experience, see partner marks, and arrive at a closing statement that repeats the waitlist action. Every section must earn its place; there is no generic feature grid, no pricing table, no countdown timer, and no dashboard chrome.

## Rules

- One page only. In-page anchors may jump to Speakers, Programme, Previous Edition, Neighbourhood, and Partners, but do not create separate routes for those sections.
- All copy, people, studios, prices, and contact details are fictional. Use only the invented names in this brief or clearly equivalent invented names. Email addresses and links must use the `.example` suffix, for example `hello@paperlantern.example` and `https://paperlantern.example/waitlist`.
- Media must be labelled placeholder boxes with descriptive alt text such as `[Placeholder: speaker portrait, three-quarter view, plain studio backdrop]`. Do not hotlink photographs, logos, maps, or video files.
- Do not add a cookie banner, consent banner, privacy pop-up, marketing pop-up, chat widget, or newsletter modal. The waitlist form lives inline in the hero and again near the close.
- Keep the palette to the measured colours listed in the palette section. Do not introduce additional hex colours. Tints needed for borders and muted text should be produced with opacity of those colours rather than new hex values.
- Typography is described by character only. Do not name or load a proprietary typeface. Use a grotesque sans for display and body, a mono for labels and metadata, a handwritten script only for tiny marginal notes, and a vertical secondary-script treatment for section markers described below.
- Motion must follow the motion table exactly where a duration is given. Where the table says not recorded, either omit the animation or use a plain instant state change; never invent a millisecond value.
- The page must remain fully readable with JavaScript disabled except for the reel, the language toggle, and hover lifts. Speaker names, programme days, and both waitlist forms must be present in the initial document.
- Respect reduced-motion preferences: disable marquee travel, card lift, blur reveals, and autoplay movement, while keeping content visible in its final state.
- Interactive elements need visible focus states, real buttons for actions, real links for navigation, labelled form fields, and a honeypot field that is hidden from sighted and assistive users alike with a clear "Leave this empty" label in the markup pattern.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- `#000` — page ground in the opening act, primary text on light sections, footer ground, and the strongest rules.
- `#fff` — text on black, card faces, form fields, and the brightest highlights.
- `#fafafa` — the main light section ground, slightly softer than pure white so portrait cards can sit on white against it.
- `#171717` — secondary dark panels, the solid header state, and deep grey text where pure black would be too harsh.
- `#e40014` — a single assertive red reserved for the vertical section markers, small stamps, the sold-out note, and one or two underlined calls to action. Never use it as a large background.
- `#5fd99c` — a fresh mint green for availability dots, tiny success states, and the waitlist confirmation tick.
- `#f99c00` — a warm amber for marginal highlights, tape-like labels on placeholder boxes, and the reel progress indicator.

Type character: the display face is a compact grotesque sans with tight letter-spacing, large x-height, and blunt terminals; headlines are set very large, often split across two lines with the second line indented or carrying a small inline image chip. Body copy is the same grotesque at a comfortable reading size with generous line-height. Metadata, dates, eyebrows, button labels, and speaker affiliations use a mono face in uppercase or sentence case with wide tracking. A handwritten script appears only for short marginalia such as "one room only" scrawled beside a rule. Each major section heading pairs a huge English word with a vertical column of secondary-script glyphs set in a clean sans, stacked one glyph per line, in red or black; for the fictional build, render those glyphs as abstract vertical marks in labelled placeholder spans if a suitable script is unavailable, keeping the column height aligned with the heading. Numerals are tabular in the mono labels so dates and durations align.

Layout rhythm: a maximum content width with wide side margins on desktop, sections separated by hairline rules and very large vertical padding, and a recurring pattern of eyebrow label, oversized heading, then a dense grid. The page alternates black and off-white grounds so scrolling feels like turning programme pages. Corners are mostly square; portrait cards and form fields may use a small radius. Shadows are soft and low, used under lifted cards and the solid header, never as decoration elsewhere.

## §2 Top utility bar and header

Above the main header sits a slim utility strip on black with one line of mono text: "Buying for a group or sponsoring a pass? Email us or message us" with the email and message actions as underlined links to `.example` addresses. The strip collapses away once the visitor scrolls, folding its height and padding to zero while the header below gains a solid dark ground and a backdrop blur.

The header itself is fixed. Left: a small square mark placeholder beside the wordmark "Paper Lantern Assembly" in grotesque bold. Centre or right: anchor links labelled Speakers, Programme, Neighbourhood, and Partners. Far right: a language toggle showing "EN" and a secondary-script label separated by a hairline, a pill-shaped "Waitlist" button in white on black or black on white depending on the header state, and a "Menu" button that appears on narrower widths. On desktop the header begins transparent over the black hero with white text; after scrolling it becomes solid `#171717` with white text and a hairline bottom rule. Link hover changes colour only. The menu button opens a full-height overlay panel listing the same anchors in very large type, the waitlist action, and contact links; closing returns focus to the menu button. The exact overlay entrance timing is not recorded, so use an instant or opacity-only change without inventing a duration.

## §3 Hero: three days, full room, waitlist

The hero fills the first viewport on `#000`. A mono eyebrow reads "Mar 12-14, 2027 · Lantern Quarter" in white with the date separated by a middle dot. The headline is enormous, two lines: "Three days of design" then "in one small room", with the second line offset and a small rounded placeholder image chip inline after the final word. Beneath it, two short lines of supporting copy: "A design and product conference in the Lantern Quarter" and "A welcome night and two days of talks in English". Keep the copy left-aligned with a wide measure; do not centre it.

To the right or below the headline, depending on width, place a layered collage of labelled placeholder boxes: a reader holding a programme, a pass card with a lanyard, and a shallow pool or courtyard scene, each with a soft shadow twin offset behind it to suggest paper layers. The collage is decorative; give it empty alt text and keep it out of the tab order. A thin marquee strip may run along the hero foot repeating "One room · One track · English talks ·" in mono; its travel timing is not recorded in the evidence used for this brief beyond a linear loop pattern in the stylesheet, so either omit the marquee or implement it as a slow linear loop and label the duration as not recorded in code comments rather than presenting an invented figure as measured.

The hero conversion block is a white card or a ruled panel stating "The room is full" in bold grotesque, followed by "Leave your email and we will write the moment a pass opens up." The form contains one email field labelled "Email address", a hidden honeypot labelled "Leave this empty", and a submit button labelled "Join the waitlist". On submit, validate the address in place; on success replace the form with a mint `#5fd99c` tick and the message "You are on the list. Watch your inbox." On error, show a red `#e40014` message under the field without clearing the typed value. Do not navigate away. A small mono note under the form reads "Partners" as an anchor to the partners section, echoing the way the original page threads sponsorship into the hero foot.

## §4 Speakers

The speakers section sits on `#fafafa`. Its heading is the word "Speakers" at display size with the vertical secondary-script column beside it, preceded by a mono eyebrow repeating "Speakers". Below, a dense grid of speaker entries, three columns on desktop, each entry a portrait placeholder card above a name in bold grotesque, a role line in mono, a short biography paragraph, and a home city in parentheses in mono. Cards lift on hover: the portrait image translates within its frame while the card shadow deepens, using the measured transform timings in the motion table. Clicking a card may expand the full biography in place; the expansion timing is not recorded, so keep it instant or opacity-only.

Use eighteen fictional speakers, for example: Mara Ellison, design director at Northlight Studio (North Field); Tomas Reyes, independent product designer (Port Sable); June Park, author and decision researcher (Harbour City); Elias Brandt, writer on robotics (North Field); Priya Nair, brand designer (Port Sable); Noah Feld, design educator (Harbour City); Sofia Lindqvist, co-founder of a research studio (North Field); Andre Boateng, illustrator (Port Sable); Hana Kovac, software author (Harbour City); Leo Marchetti, three-dimensional artist (North Field); Ana Duarte, generalist designer (Port Sable); Miriam Cole, head of design at a research lab (Harbour City); Ren Ishida, product founder (Port Sable); Felix Wagner, studio founder (Harbour City). Continue with: Clara Jensen, game and interface designer (North Field); David Osei, social product designer (Harbour City); Ingrid Halvorsen, design strategist (Port Sable); and Samuel Ortiz, founder of a localisation studio (Lantern Quarter). Each biography is two to four sentences about craft, community, and what they will discuss, written in a warm editorial voice without superlatives. Portrait placeholders are labelled with the speaker name and a neutral description, for example `[Placeholder: portrait of Mara Ellison, plain backdrop]`.

Long biographies are truncated visually only by layout, never hidden from assistive technology. The grid must not use masonry; rows align to a shared baseline rhythm so names form a readable index. A mono count line above the grid reads "18 speakers · 1 track · English".

## §5 Programme

The programme section returns to black or deep `#171717` ground with white text. Heading: "Programme" with the vertical glyph column, eyebrow "One room and one track · The full schedule is coming soon". Three day rows follow, each a full-width ruled row with a mono day label, a large title, and a venue note: "Wed · Mar 12 — Welcome night — Lantern Quarter · venue soon"; "Thu · Mar 13 — Talks · Day 1 — Lantern Quarter"; "Fri · Mar 14 — Talks · Day 2 — Lantern Quarter". Rows are separated by hairlines in white at low opacity. Hovering a row shifts its title slightly and reveals an arrow; the shift uses the measured transform timing. A link labelled "What to expect" sits under the rows, anchoring to the previous-edition section. Do not invent session times, talk titles, or a timetable grid; the restraint is the point. A small note reads "No parallel tracks. Everyone hears the same talks."

## §6 Previous edition: moments, reel, and talks

Heading: "Previous Edition" with the vertical glyph column and a mono line "117 people from 14+ countries came to the first one · Open the pack to meet its 23 speakers". The phrase "open the pack" refers to a playful card-pack interaction: a fanned stack of labelled placeholder cards that spreads on hover or focus. Its exact spread timing is not recorded; implement the spread with the measured card transform timing and no invented values.

Below, a "Moments from last year" reel: a wide video placeholder box with a play button, a "Watch with sound" toggle, a "Close" control when expanded, a progress bar in amber `#f99c00`, and a time readout in mono such as "0:00 / 0:33". The reel must not autoplay with sound. Provide a list titled "All the talks" with rows giving a fictional speaker name and a duration in mono, for example "Mara Ellison 0:33", "June Park 0:32", "Tomas Reyes and Ana Duarte 0:23", "Sofia Lindqvist 0:22". Selecting a row loads that clip into the reel placeholder and updates the readout; actual media files are placeholders, so show a labelled box with the talk title instead of a real video. A link "All the photos from last year" anchors to a simple grid of six labelled photograph placeholders showing audience, stage, hallway conversations, and evening social scenes.

## §7 From the room: testimonials

A light section headed "From the room" with three testimonial blocks in large grotesque type, each followed by a name and role in mono. Invent the quotes: "The care in every detail was astonishing. I left with a notebook full of decisions, not just inspiration." — Elena Brooks, product designer at Fieldnotes Studio. "The small room made it possible to go deep on topics that never surface at larger events." — Marco Silva, independent design leader. "I met designers at every stage of their careers and came away rethinking how our team works. Already hoping for next year." — Grace Liu, experience designer at Harbour Bank. Add a fourth fragment styled as a social post card with a handle such as `@paperlantern.example`, a short reflection, and a lantern emoji-free text treatment; keep it clearly fictional and do not imitate any real platform chrome beyond a simple bordered card. Testimonials may fade and rise on scroll into view using the measured reveal pattern; if that cannot be implemented without inventing timing, present them statically.

## §8 Neighbourhood and partners

Neighbourhood section: heading "Your week in the Lantern Quarter" with the vertical glyph column, followed by two place cards labelled "Lantern Quarter" and "Market Steps", each a labelled placeholder photograph with a short paragraph about galleries, coffee, stationery shops, and evening walks. Include practical mono notes: "Nearest station: Lantern Quarter", "Talks in English", "Welcome night venue announced by email". Do not embed a real map; a labelled placeholder box reading `[Placeholder: simple neighbourhood map]` is sufficient, with a text list of the same places for accessibility.

Partners section: heading "Partners" with the vertical glyph column, a row of six partner logo placeholder boxes in mono wordmarks such as "Northlight", "Fieldnotes", "Harbour Bank", "Studio Mono", "Paper Trail", and "Lantern Press", rendered in black on white with hairline borders. A link "Partner with us" points to `https://paperlantern.example/partners`. Logos are text placeholders only; do not draw or fetch real brand marks. Hovering a logo box changes its border or background colour using the measured colour timing.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Only measured values appear with numbers; everything else is marked not recorded.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Hover / focus | Header and inline links | Colour change | 200 ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Scroll past hero | Fixed header | Background colour and backdrop blur settle into solid state | 240 ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Scroll past hero | Utility strip text block | Max-height and vertical padding collapse | 240 ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Hover | Speaker portrait image, quick layer | Transform shift within card frame | 160 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Hover | Speaker portrait image, settle layer | Transform settle after lift | 520 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Hover | Buttons and cards, background | Background colour change | 200 ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Hover | Opacity-only controls | Opacity change | 200 ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Load | Intro elements | Fade in while rising 20px | 400 ms | not recorded |
| Scroll into view | Section blocks | Fade in, blur from 10px, rise 30px | not recorded | linear |
| Language toggle | Page text | Fade and blur swap | 160 ms out; in timing not recorded | cubic-bezier(0.4, 0, 1, 1) out |
| Card deck | Deck cards rising into place | Fade in while rising 8px, delayed start | 360 ms with 200 ms delay | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Card flip | Flipping card faces | Rotate on vertical axis | 640 ms | cubic-bezier(0.77, 0, 0.175, 1) |
| Marquee | Repeating strip | Translate to -50% and loop | not recorded | linear |
| Menu overlay | Full-height panel | Entrance | not recorded | not recorded |
| Reel | Progress and controls | Width and opacity changes | not recorded | not recorded |
| Waitlist submit | Success message | Replacement of form | not recorded | not recorded |

Notes for the builder: the 160 ms and 520 ms transform pair on portrait images was observed repeatedly during hover passes, so implement the quick shift and the slower settle as two layers or two phases rather than averaging them. The 200 ms colour and opacity timing is the general interface timing; reuse it for links, buttons, and logo boxes. The 240 ms timing belongs specifically to the header solidifying and the utility strip collapsing together, so those two must stay in sync. Do not add entrance animations to every element; the page relies on a few strong reveals, not constant movement.

## §9 Closing and footer

Closing section on black: heading "Full house. See you in the Lantern Quarter" at display size, a repeat of the waitlist form with the same fields and validation, and a mono line "Paper Lantern Assembly 2027". Footer below with columns of links: "What to expect", "Previous edition moments", "Library", "Sponsor the Assembly", plus contact `hello@paperlantern.example`. Footer text is white on `#000` with hairline top rule. Include a small print line: "A fictional gathering. All names and organisations are invented." Keep the footer compact; it is a sign-off, not a sitemap.

## Responsive

Desktop capture was completed at 1440 by 900 and showed a page height of roughly eighteen thousand pixels, confirming a very long single scroll with the header, hero, speaker grid, programme rows, reel, testimonials, neighbourhood, partners, and closing stacked in that order. Mobile capture at 390 by 844 timed out before completing, so mobile behaviour below is specified from the stylesheet breakpoints and must be treated as not verified by rendered capture: state that limitation honestly in any handoff. Breakpoints in the stylesheet occur at 40rem, 48rem, 64rem, 80rem, and 96rem. Below 48rem, the speaker grid collapses to one column, then two columns at intermediate widths; header anchor links hide behind the Menu button; the hero headline scales down while keeping its two-line structure; the collage moves below the headline and shrinks; programme rows stack day label above title; testimonial type steps down; partner logos wrap to two per row; and both waitlist forms become full width with the button below the field. Touch targets must be at least 44 pixels tall. The vertical glyph columns remain beside headings at all widths but reduce in size so they never push the heading off screen. No horizontal scrolling is permitted at 390 pixels wide; the marquee, if present, is clipped by its container.

## What does not exist

- No ticket purchase flow, pricing tiers, or checkout; the event is full and only a waitlist exists.
- No schedule grid with session times, talk titles, or parallel tracks.
- No speaker detail pages, search, filtering, or sorting.
- No real photographs, logos, maps, or video files; everything visual is a labelled placeholder.
- No cookie or consent banner, marketing pop-up, chat widget, or social feed embed.
- No account system, login, or attendee directory.
- No countdown timer, seat counter, or urgency banner.
- No blog, news section, or press page.
- No dark-mode toggle; the black and off-white alternation is fixed by section.
- No language versions beyond the EN and secondary-script toggle treatment; toggling may swap headings and labels only, and full translation is out of scope.

## Build

Build a single static page with semantic landmarks: header, main, section elements with labelled headings, and footer. Use CSS custom properties for the seven palette colours, the 200 ms interface timing, the 240 ms header timing, and the two easing curves from the motion table, so timings stay consistent. Speaker entries should be generated from a small data array in the build or written as repeated article elements with identical structure; either way the rendered document must contain all eighteen names and biographies. The header solid state and utility strip collapse are driven by a scroll listener toggling one class on the header. Hover lifts use transform only, never layout properties, except for the utility strip collapse which animates max-height and padding as measured. The reel is a labelled placeholder with working play, sound-toggle, close, and talk-selection controls that update the readout and progress bar without loading media. Both waitlist forms share one validation routine and one success treatment. The language toggle swaps the toggle label state and applies the measured fade-blur treatment to headings; it must not reload the page. Add a skip link to the speakers section. Ensure the page works from a plain file open with no build step and no external requests: no web fonts, no icon libraries, no analytics, no embedded frames.

## Verify

- Open the page at desktop width and confirm the order: utility strip, header, hero with waitlist, speakers, programme, previous edition, testimonials, neighbourhood, partners, closing waitlist, footer.
- Scroll and confirm the header becomes solid while the utility strip collapses, both over 240 ms, and that link hovers change colour over 200 ms.
- Hover several speaker cards and confirm the portrait quick shift at 160 ms and settle at 520 ms, with no layout jump in the grid.
- Submit both waitlist forms with an invalid address and then a valid `.example` address; confirm inline error and mint success states without navigation.
- Activate the language toggle, menu overlay, reel controls, and talk list rows by keyboard alone; confirm visible focus and sensible focus return.
- Resize to 390 by 844 and confirm one-column speakers, stacked programme rows, full-width forms, no horizontal scroll, and remember that this width was not verified by rendered capture in the source evidence, so report any deviation honestly rather than claiming a match.
- Search the finished file for real brand names, real speaker names, non-`.example` email addresses, external media URLs, and any hex colour outside the seven-colour palette; all searches must return nothing.
- Enable reduced motion and confirm marquee, lifts, and blur reveals stop while all content remains visible.
- Check that every placeholder box carries a descriptive label and that decorative collage elements are hidden from assistive technology.
