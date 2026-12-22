---
title: Ferdinand Vale — The Saturday Listener
sourceUrl: https://www.frankelstner.de/
siteType: Portfolio
author: tole
tags: biography, broadcast, editorial, interactive, retro-television
---

# Ferdinand Vale — The Saturday Listener

## Role

You are a senior front-end developer and interaction designer building a single-page, scroll-driven biographical tribute for a fictional veteran radio and television presenter. You care about editorial rhythm, tactile retro-broadcast details, accessible controls, and motion that feels playful without turning the page into a theme park.

## Goal

Build one very long, chaptered homepage that feels like an evening of analogue broadcasting: an on-screen-display header, a television switching on, a friendly wager with the visitor, a life told in chapters, small playable moments between the prose, a programme guide, books, honours, an autograph-card payoff, a letter-writing finale, and closing credits. The fictional presenter is **Ferdinand Vale**. Every name, programme, place, quotation, date, statistic, book, and organisation in the finished page must be invented for this build; do not reproduce real biographical facts or real programme titles.

The emotional arc matters more than feature count: voice first, then picture, then the big Saturday-night idea, then listening, reinvention, encouragement, travel, gratitude, and finally an invitation for the visitor to write back.

## Rules

- One page only. In-page anchors are the navigation model; external links are plain outbound links and never load embedded third-party widgets.
- Use labelled placeholder boxes for every photograph, portrait, book cover, film still, map, signature, and decorative image. Each placeholder states what the image would show, its crop, and its aspect ratio. Never hotlink stock photography and never imitate a real person's likeness.
- Do not build a cookie banner, consent wall, newsletter pop-up, chat widget, account system, shop, checkout, or search overlay. None of those belong to this experience.
- Sound is off by default and only ever starts from an explicit button press. Provide a visible stop/pause control while any audio placeholder state is active. Do not autoplay music, applause, or a presenter voice.
- Every playful interaction must also work without it: keyboard focus reaches every control, buttons have text labels, drag interactions have button or range-input equivalents, and no essential copy is hidden behind a game.
- Respect `prefers-reduced-motion`: disable infinite rotation, floating notes, channel-change noise, blinking cursors, and scroll-triggered travel; content appears in its final state.
- Keep the teletext and remote-control jokes legible. Tiny mono labels are flavour, never the only carrier of important information.
- Email addresses and links in the build use `.example` domains only, for example `studio@vale-archive.example` and `https://vale-archive.example/programmes`.
- The letter form is a front-end demonstration: validate locally, show a composed-envelope success state, and state plainly in small print that nothing is transmitted by the demo build. Never pretend a message was delivered to a real inbox.
- Copy is warm, dry, and specific, in English throughout. Avoid generic claims such as "legendary icon" unless the surrounding invented detail earns them.

## Replica Specification

Overall shape: a fixed on-screen-display (OSD) bar; a dark hero built around a framed portrait placeholder and oversized spaced lettering; a wager card; nine numbered chapters plus an interlude and a resolution; a fixed programme-guide / teletext overlay opened from the header; a remote-control channel strip inside the programme chapter; and a credits footer that ends like a broadcast closedown. Desktop page height is intentionally monumental — roughly sixty thousand pixels of scroll in the reference rhythm — but density must come from chapters and whitespace, not from repeating filler cards. Alternate dark night sections, warm paper sections, saturated colour fields, and teletext-black panels so each chapter has its own channel identity.

Layout system: a fluid page padding of `clamp(1.25rem, 4.5vw, 4.5rem)`, a readable prose measure near 62–70 characters, full-bleed colour chapters, and asymmetric editorial grids that break at tablet and phone widths. Chapter openers use a small mono kicker ("Chapter 3 · The Night"), a huge serif headline, and a short standfirst. Reveal-on-scroll is the default entrance for headings, labels, cards, and prose blocks.

## §1 Palette and type

Measured palette — use only these seven colours as the core system, with tints made by opacity rather than new hues:

- Night `#0b0b12` — hero, teletext, closedown, and dark chapter grounds.
- Ink `#15131c` — body text on paper and the darkest UI text.
- Paper `#f5eddd` — warm editorial ground, cards, letter paper, autograph card.
- Broadcast gold `#ffc42e` — primary accent, wager highlights, focus rings on dark, channel numbers.
- Signal red `#ff4a2a` — the television power button, wager stamps, small alarms, hover emphasis.
- Studio blue `#2231e0` — teletext blocks, links on paper, programme-guide fields.
- Deep green `#0e3a2c` — travel and nature chapter ground, quiet success states.

Type character, described rather than named: a high-contrast old-style serif with soft bracketed serifs and a large optical size range for headlines, chapter titles, and pull quotes, including a true italic; a neutral humanist sans for interface text and buttons; a plain monospace for OSD labels, timestamps, channel numbers, captions, and teletext; a loose handwritten script reserved for margin notes, card annotations, and the signature placeholder; and a typewriter face for the letter composer. Headlines run from about `clamp(2.5rem, 1.2rem + 6.2vw, 7rem)` for chapter titles to larger, letter-spaced display settings in the hero. Body copy sits near `clamp(1.02rem, .95rem + .32vw, 1.22rem)` with generous line-height. Mono labels are mostly 0.66–0.86rem, uppercase, and letterspaced. Corners are mostly square or barely rounded (2–6px) on editorial cards, fully pill-shaped (99px) on OSD and remote keys, and circular on power buttons, dots, and stamps. Photograph placeholders use a slight 8–10% corner radius to feel like rounded television tubes and album prints.

## §2 Fixed OSD header and teletext overlay

A slim fixed header, about 4.25rem tall, styled like a television on-screen display: left, a small gold channel bug and the wordmark "Ferdinand Vale" linking back to the top; centre or right, mono readouts such as "Saturday · 20:15" and a live-feeling clock that updates once per second; right, a pill button labelled "Teletext" and a text link "Straight to the autograph" that jumps to the resolution chapter. The bar is translucent night with a hairline bottom border, and it must never cover chapter headings when anchors land — use scroll margin on every section.

Pressing "Teletext" opens a full-screen teletext panel: black ground, blocky mono type, a header row with page number "100", the invented service name "VALETEXT", a date and a ticking clock, then a programme index listing the chapters with page numbers, plus shortcuts to the autograph, the letter, and the top of the page. Rows highlight in studio blue or gold on hover and focus. A clearly labelled "Close" button and the Escape key dismiss it, returning focus to the Teletext button. The panel entrance is a short stepped reveal, like text pages painting in rows, not a smooth fade. This overlay is a navigation toy, not a modal trap for content: everything in it is also reachable by scrolling.

## §3 Hero — good evening

The hero is a dark stage. A television frame switches on: a thin bright line expands into a full rounded rectangle, revealing a large portrait placeholder labelled "Portrait placeholder — presenter framing the camera with both hands, looking through the rectangle, 2:3 crop". Behind and around it, very slow rotating light rays in gold at low opacity suggest studio lamps. Small mono labels orbit the composition: "Saturday evening · 20:15", "Opening titles", "Side A", "33⅓ rpm", "Stereo", and a handwritten "good evening" note. Musical-note glyphs drift upward on a loop at low opacity.

The presenter's name is set enormous in the serif, letterspaced so widely it reads as individual letters — "F e r d i n a n d   V a l e" — with each letter rising into place in sequence. Above it, a short two-sentence hook in paper white: there were evenings when a whole country sat freshly bathed in front of the same television, and one man was to blame. Below, a standfirst: he made radio younger, Saturday evening bigger, and listening into an art. A pill button with a small animated equaliser invites the visitor to "Sound on — original announcement, 1974"; pressing it toggles an audio state (in the demo, a labelled placeholder player with play/pause and a progress line) and never starts on its own. A scroll cue at the bottom — a thin line or chevron with the words "Please keep switching" — pulses gently and links to the wager.

## §4 The wager

On warm paper, a bordered card styled like an audience suggestion card introduces the running joke: "I bet you will smile at least once on this page." Copy explains the stakes across six invented decades of radio and television: keep a straight face to the end and Ferdinand loses, settling the bet in the final chapter. A large red stamp-style button reads "You're on — the bet stands." Pressing it stamps the card with a rotated "Bet accepted" mark in signal red, stores the state for the session, and smooth-scrolls to Chapter 1. A quieter line underneath promises: "We will see each other at the end." The stamp lands with a quick scale-down and slight rotation, like rubber on card.

## §5 Chapter 1 — The Voice

Kicker "Chapter 1 · The Voice", headline "First came the voice." A vertical timeline of six invented stops — a riverside birthplace in the early 1940s, a childhood of moving cities, a first microphone as a child actor in a radio play, leaving school without the expected certificate, a lucky break at a border-blasting pop station in the mid-1960s, and the cheerful-wave years that followed. Each stop pairs a year-and-place mono label with two or three sentences and, for most stops, a small sepia-toned photograph placeholder with a handwritten caption. A route line connects the stops; as the visitor scrolls, a marker travels the line and each stop's card fades and rises in. A wide vinyl-record motif closes the chapter: a spinning disc placeholder with groove rings, a tonearm, and the caption "208 metres, medium wave", rotating slowly and continuously. Keep the tone affectionate and concrete; the school failure is framed as the happiest defeat of his life, and the borrowed first name story is told in two sentences.

## §6 Chapter 2 — The Picture, and the drawing game

Headline "Then the picture joined in." Copy introduces late-1960s television: a towns-versus-towns game show, then a drawing-and-guessing format where one person draws, everyone shouts, and a ring of blocks around the picture counts down. The centrepiece is a playable drawing panel: a canvas with a faint prompt word, pointer drawing in ink, a ring of teletext-style blocks that fills as a timer runs, and three controls — "New word", "Reveal", and a round red power button that wipes the canvas clean with a quick collapse-to-line effect. Provide a non-canvas fallback: the prompt word and answer as text, plus keyboard-operable buttons for new word and reveal. Guessing feedback is textual ("A dog? A cat! A mouse? Correct!") in handwritten script. Below, a photo-album strip: six portrait placeholders in a staggered grid with playful captions about the seventies — the look, the tie, the entrance, the calm ball, the duel, the stage — each tilting slightly on hover with a soft shadow. A small "Colour" badge and "New" flash imitate period television graphics.

## §7 Chapter 3 — The Night, and the big show

The darkest, most theatrical chapter. Headline "And then came that one night." Copy tells of a sleepless night in 1982, a kitchen table, a bottle of red wine, one sheet of paper, and a format invented in two hours: ordinary people attempt impossible things, celebrity guests bet on whether they will succeed, and whoever loses forfeits something delightful. Show the napkin as a paper card with three handwritten lines and a cork-pop moment: a small cork graphic that pops with a "plopp!" caption when scrolled into view. A sceptic's quotation — "Saturday evening is dead!" — is set huge, then answered by the premiere date and three invented statistics in oversized numerals: shows hosted personally, peak audience in millions, total editions across four decades. Numerals count up when they enter the viewport; with reduced motion they simply appear.

Two playable set pieces follow. First, the impossible bet: an illustrated scene placeholder of a lorry balanced on four drinking glasses, with a slider or press-and-hold button labelled "Lower him gently" — lower too fast and the glasses crack with a shake and a "Shattered!" caption plus a "Again, but slower" reset; lower slowly and the scene settles with "Held!" and a held-breath caption sequence. Second, the hall bet: an orange audience card placeholder explaining that viewers proposed what the host must produce before the show ended, with a handwritten example. A pull quote about giving ordinary people a platform closes the first half, followed by a short section on handing the show to a successor after a set number of editions, ending on the catchphrase the whole country learned, set as a gold display line.

## §8 Chapter 4 — The Programme, with remote control

Headline "A life in programmes." A programme guide of about sixteen invented shows across six decades: each entry is a card with broadcaster label, years, title, one-sentence description, and a still placeholder. Entries alternate alignment and background tint; on hover a card lifts, its shadow deepens, and its still scales very slightly. A remote-control strip sits above or beside the guide: numbered pill keys 1–17, an ellipsis key, programme up/down keys, and a TXT key. Pressing a number channel-changes the guide: a brief static-noise flash and vertical roll, an infrared blink dot, then the guide scrolls to and highlights that entry with a gold outline. Keys depress with a fast translate-and-shadow press effect. The TXT key opens the same teletext overlay as the header. A mono caption under the remote reads "Scrolling = channel surfing". The chapter ends with a shrug of a line: "…and that is only the selection."

## §9 Chapters 5 and 6 — The Listener, the Beginner

Chapter 5, "The art of being quiet at the right moment." A pull quote about interviewers who ask longer questions than the answers they receive. Copy describes the grey suit, the open ear, and treating a Nobel laureate and a couple from a small town exactly alike. A studio photograph placeholder sits beside the prose. The signature visual is a field of about 132 small dots, one per invented laureate interviewed, that light up in a wave as the section scrolls into view, captioned "Every dot is a conversation." Dots are decorative; the count is also stated in text.

Chapter 6, "Best newcomer. At seventy-seven." Copy covers starting again on a streaming platform in his late seventies, the guests who came, an award for best newcomer, and a masterclass passing on what no textbook holds. Two outbound pill links use `.example` addresses. A rotating-disc motif returns here as a smaller echo of Chapter 1, paired with a portrait placeholder of the presenter adjusting his glasses. A short quotation rejects nostalgia: the past was not better; today simply holds more potential.

## §10 Chapters 7 and 8 — Encouragement and travel

Chapter 7 handles a chronic-illness disclosure with restraint: he went public, asked questions of medicine, co-wrote a book whose title is half the attitude, and became an ambassador so others would feel less alone. An outbound support link uses a `.example` address. The playable moment is a training scene: a balance-cube placeholder with elastic cords and a figure tangled in them; the visitor drags, or uses arrow buttons, to pull the figure free while captions narrate ("And pull! And pull! Wait — which way was left? Don't help. I've nearly got it."). A ten-minute timer readout and the line "Ten minutes. A piece of cake." keep it light. Success ends with "Same time tomorrow!" The interaction must be fully operable by buttons alone.

Chapter 8, "Every day is precious." Six conservation journeys as destination cards — parrots, gorillas, elephants, orangutans, koalas, bears — each with destination number, invented place and year, a still placeholder, and three sentences about the people protecting the animals. Cards activate one at a time as they pass the centre of the viewport, scaling and brightening while neighbours dim. A journey counter shows total kilometres as an odometer-style number that counts up with scroll progress, ending at "back home" with a closing quotation and two `.example` outbound links.

## §11 Interlude — the bookshelf, honours, and the resolution

The bookshelf: ten invented books as a shelf of cover placeholders with year, co-author, publisher, one-line description, format note, and a bookshop link on a `.example` domain. Covers tilt on hover; a small-print affiliate-style disclosure is included as honest flavour text. Honours follow as a two-column list of about fourteen invented awards with years, set like closing-credit lines, under the headline "What accumulates when you keep thinking anew." A small caption jokes about having both arms full.

The resolution returns to the wager: "Hand on heart — did you smile?" Two large buttons, "Yes, caught me" and "Never cracked a smile". Either answer reveals the forfeit: an autograph card. The card shows a portrait placeholder, a handwritten dedication line the visitor can personalise with a name input, a signature placeholder, and a "Save card as image" button that renders the card to a downloadable image on the client. Below, three numbered steps explain the postal ritual with a fictional office address on a `.example` domain, a stamp motif that stamps in when revealed, and a note that good post takes a little time. If the visitor never pressed the wager button earlier, this chapter still works identically.

## §12 The letter, credits, and closedown

The final chapter invites a letter: "He asked questions all his life. Now he is listening to you." A button "Fetch the writing paper" opens a letter composer styled as a sheet of paper sliding up, with a choice of fountain-pen or typewriter typeface that restyles the textarea, three prompt chips ("A Saturday evening I will never forget", "Thank you for…", "A question I always wanted to ask") that seed the first line, fields for message, name, email, and optional town, a consent checkbox with plain-language wording, and a honeypot field that stays hidden and empty. Submitting valid input plays an envelope sequence — sheet folds in, envelope floats, flap closes, stamp lands — and ends on a thank-you card with the honest demo-mode small print. Invalid input shakes gently and marks the missing fields in text, not colour alone.

The footer is closing credits on night black: "You have been watching Ferdinand Vale", then credit lines — Idea: Ferdinand Vale; Book: Life itself; Direction: Curiosity; Costume: grey suit, shirt, tie; Also appearing: a deer, a lorry on four glasses, 132 laureates, one couple from a small town; Special thanks: everyone who switched on on Saturdays. Then "Closedown. Good night, and thank you for watching." A copyright line with the fictional archive name, imprint and privacy links on `.example` addresses, and a "Back to the beginning" link. A final mono strip imitates the OSD one last time.

## §8A Motion Table

Durations below are measured values to implement as written. "Not recorded" means the timing was not established and must be chosen conservatively rather than presented as observed fact.

| Trigger | Element | Effect | Duration | Easing / notes |
| --- | --- | --- | --- | --- |
| Page load | Television frame | Bright line expands into the hero frame | 750ms | cubic-bezier(.7, 0, .2, 1), forwards |
| Page load | Hero light rays | Slow continuous rotation | 90000ms | linear, infinite |
| Page load | Hero name letters | Rise and settle, staggered per letter | 1100ms each | cubic-bezier(.2, 1.25, .3, 1); delays step from about 150ms to 850ms |
| Page load | Hero labels | Rise into place, staggered | 1000ms each | cubic-bezier(.2, .8, .2, 1); delays step about 45ms from 1000ms |
| Page load | Sound button, scroll cue | Pop in, then cue pulses | 600ms pop; 2200ms cue loop | pop cubic-bezier(.2, 1.4, .3, 1) after 2000ms/2350ms delays; cue loops |
| Page load | Hero standfirst | Fade in late | 900ms | after 2100ms delay |
| Idle | Musical notes | Drift upward and fade, four offset copies | 2400ms | ease-out, infinite, negative delays |
| Idle | Equaliser bars | Bounce while sound state is offered/active | 1000ms | ease-in-out, infinite |
| Idle | Vinyl disc | Continuous rotation | 3600ms | linear, infinite |
| Idle | Decorative swirl / duck motif | Rotate / bob loops | 2600ms / 1600ms | linear / ease-in-out, infinite |
| Scroll into view | Headings, cards, prose | Fade and rise | 900ms | cubic-bezier(.2, .8, .2, 1) |
| Scroll into view | Secondary blocks | Fade and rise, shorter travel | 500ms | same easing family |
| Hover / focus | Programme and book cards | Lift, shadow deepens, still scales | 300ms shadow/background; 400ms scale | scale uses cubic-bezier(.2, .8, .2, 1) |
| Hover / focus | Text links | Colour change | 200ms | ease |
| Press | Remote-control keys | Depress with shadow collapse | 80ms | ease; translate and box-shadow together |
| Channel change | Guide panel | Static noise flash, then vertical roll | 360ms noise; 400ms roll | steps(1) for both — stepped, never smooth |
| Channel change | Infrared dot | Blink | 320ms | steps(1) |
| Teletext open | Teletext rows | Stepped row-by-row reveal | 180ms | steps(3) |
| Teletext idle | Cursor block | Blink | 1600ms | steps(2, jump-none), infinite |
| Wager press | Stamp mark | Scale down onto card with slight rotation | 450ms | cubic-bezier(.2, .8, .2, 1), delayed about 1100ms in the postal variant |
| Bet scene | Lorry sag / crack / shake | Sag, then crack or settle | 1400ms sag; 1700ms crack; 500ms shake | shake delayed 140ms; success caption timing not recorded |
| Drawing wipe | Canvas | Collapse to a line, then clear | 600ms | cubic-bezier(.3, 0, .2, 1) |
| Chapter marker | Timeline and destination cards | Marker travel; card activation | 350ms rotate/translate on cards | scroll-linked progress itself not recorded |
| Letter open | Paper sheet | Slide and settle | 900ms | cubic-bezier(.2, .8, .2, 1), 100ms delay |
| Letter send | Envelope | Rise in, float, flap closes, stamp lands | 1000ms in; 5000ms float loop; 700ms flap; 450ms stamp | flap delayed 500ms, stamp delayed 1100ms |
| Clock | OSD and teletext clocks | Tick once per second | 1000ms interval | text update only, no animation |
| Statistics | Oversized numerals | Count up on entry | not recorded | choose about 1200ms, ease-out, final value in text for assistive tech |

Global easing token: `cubic-bezier(.2, .8, .2, 1)`. Overshoot variant for pops and stamps: `cubic-bezier(.2, 1.4, .3, 1)`. Nothing essential may depend on an animation finishing; if animations are disabled, every element rests in its final, readable state.

## Responsive

Measured breakpoints to honour: 1500px (extra-wide measure), 900px, 860px, 760px (the main phone switch, also combined with square-or-taller aspect ratios), 620px, 600px, 520px, and a short-viewport rule at 760px wide by 700px tall. Hover-only effects are gated behind `(hover: hover) and (pointer: fine)`; touch devices get tap states instead. At phone widths the OSD keeps the wordmark, clock, and Teletext button but drops secondary readouts; hero lettering wraps without shrinking below legibility; timeline stops stack with the route line at the left edge; programme cards become a single column with the remote strip sticky at the bottom of its chapter; destination cards stack full-width; the bookshelf becomes a two-column grid; honours collapse to one column; the letter sheet fills the viewport with comfortable touch targets. The drawing canvas, bet slider, and training controls must remain fully usable at 390px wide. Honest limit: exact intermediate layouts between 760px and 1100px were not separately verified, so treat that range as a fluid interpolation of the desktop grid rather than a distinct design.

## What does not exist

- No cookie or consent banner, and no consent-gated content.
- No real photographs, real signatures, real programme stills, or real book covers — placeholders only.
- No video player, live stream, or embedded third-party media.
- No shop, prices, basket, or checkout; book links are outbound only.
- No account, login, comments, likes, sharing widgets, or social feeds.
- No search, filtering, or pagination; the page is one continuous scroll.
- No working postal or email delivery; the letter form is a labelled front-end demo.
- No autoplay audio at any point, including after the wager or letter interactions.
- No separate mobile site or app prompt; one responsive page serves every viewport.

## Build

Build as a single static page with semantic landmarks: header for the OSD, main with one section per chapter, footer for credits. Use CSS custom properties for the seven-colour palette, the easing token, page padding, and header height. IntersectionObserver drives reveal-on-scroll, statistic count-ups, dot-field lighting, and destination-card activation; scroll handlers are passive and throttled through requestAnimationFrame. Canvas is used only for the drawing game, with a device-pixel-ratio-aware backing store and pointer events unified for mouse and touch. The autograph-card download renders from DOM state to an image entirely on the client. Keep JavaScript dependency-free or near it; the page must remain readable with JavaScript disabled, with games replaced by their text fallbacks and the teletext index present as ordinary anchor links. Fonts are self-hosted variable fonts matching the described character, with `font-display: swap` and system fallbacks that preserve the serif/mono/handwritten contrast.

## Verify

- Load the page with sound off and confirm nothing plays, moves unexpectedly, or blocks reading before the first scroll.
- Tab through the whole page: OSD, Teletext open/close with focus return, wager, drawing controls, remote keys, bet slider, training buttons, answer buttons, card personalisation, and the letter form all show a visible gold focus ring.
- Press every remote key and confirm the static flash, roll, scroll, and highlight land on the matching programme entry; confirm TXT opens teletext.
- Play each game both ways: drawing wipe and reveal, lorry lowered too fast and then slowly, training figure freed by buttons alone.
- Answer the wager both ways and confirm the autograph card, personalisation, and image download work either way.
- Submit the letter empty, invalid, and valid; confirm textual errors, the envelope sequence, and the demo-mode small print.
- Resize through 1500px, 1100px, 860px, 760px, 600px, 520px, and 390px; confirm no horizontal scroll, no covered headings, and usable touch targets.
- Enable reduced motion and confirm rays, notes, disc, cursor, and channel noise stop while all content remains visible.
- Disable JavaScript and confirm the biography, programme guide, books, honours, and credits still read in order.
- Search the finished build for real names, real programme titles, non-`.example` addresses, and placeholder boxes missing labels; there must be none.
