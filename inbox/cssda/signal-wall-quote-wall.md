---
title: The Signal Wall — What the World Says About AI
sourceUrl: https://aizeitgeist.tv
siteType: Art, Culture & Media
author: tole
tags: quote wall, ai debate, archive, canvas typography, dark editorial
---

# The Signal Wall — What the World Says About AI

## Role

You are a front-end developer building a single-page editorial experience for a fictional daily quote wall called "The Signal Wall". The centrepiece is a full-viewport animated wall: one short sentence about artificial intelligence at a time, set huge in the middle of a black screen, with no name attached. Smaller neighbouring sentences peek in from the sides. Below the wall sits a long, quiet archive page — every quote with its speaker, date, topic and source, plus a "what's hot" teaser, speaker groups, topic and year indexes, an FAQ, share and newsletter blocks, and a footer. Build it as one self-contained page with semantic HTML, modern CSS, and vanilla JavaScript. No frameworks, no build step, no external assets, no network calls: embed a fictional quote dataset of at least 36 entries directly in the script.

## Goal

Recreate the feeling of standing in front of a museum wall that keeps changing its mind. A visitor lands on a single unattributed sentence typing itself out in enormous type, watches it replaced by the next sentence — a warning after a promise, a slogan after a confession — and only learns who said each line by deliberately asking. Scrolling down turns the spectacle into a reference work: the same quotes become a dated, sourced, filterable archive, surrounded by indexes of people, topics and years, an explanation of the rules, and ways to follow, share or put the wall on a desk display. The page must stay fully usable with a keyboard, with touch, and with reduced motion enabled, and the archive, FAQ and a static hero quote must remain readable when scripting is unavailable.

## Rules

- Fictional content only. The project is "The Signal Wall", run by a fictional studio. Invent every quote, speaker, outlet, organisation and date; never copy real-world quotations, real people's names, or real publication names. Speakers are invented archetypes with invented names (for example "Mara Voss, lab founder" or "an unnamed night-shift nurse").
- No names on the wall. The hero shows sentences only; attribution appears only inside the quote view the visitor opens on purpose. This rule is the product — do not add bylines, avatars or logos to the wall itself.
- All imagery is labelled placeholder boxes (for example "HOT SPHERE — GLOWING THEME CLUSTERS" or "DESK DISPLAY — E-INK QUOTE CARD") drawn with CSS gradients, borders and dots. Do not hotlink or generate images. The wall itself is drawn typography on a canvas, with a DOM fallback.
- No cookie banner, consent dialog, analytics prompt, newsletter popup, or tracking prompt of any kind. The newsletter block is a plain inline form in the page flow.
- Links use `.example` domains only, such as `https://signalwall.example/archive` and `hello@signalwall.example`. Share actions copy a `.example` link or open a share sheet with that link; they never post anywhere real.
- Motion values come from the Motion Table in §8A. Where the table says "not recorded", choose a calm default and do not present it as measured.
- Honour `prefers-reduced-motion`: quotes swap instantly with no typing, scramble or sliding, reveals appear without travel, and no pulse or glow loops run.
- Every control is a real button or link, reachable by Tab, operable with Enter or Space, with a visible focus ring. Dialogs close on Escape and return focus to the control that opened them.
- Likes, speed, transition style and theme choices persist in `localStorage` only. Nothing is sent anywhere; say so in the FAQ copy.

## Replica Specification

## §1 Palette and type

Measured colours (use only these seven):

- Pure black `#000` — page background, the wall, and text on accent surfaces.
- Off-white `#f5f5f7` — primary text on black, and the light-theme background.
- Signal green `#00ff66` — the single accent: the "Who said that?" call to action, live dots, new-quote markers, focus emphasis, glowing theme lights.
- Deep signal green `#00d95c` — the accent's light-theme counterpart.
- Near-black panel `#101010` — popovers, dialogs and menu surfaces at high opacity over the page.
- Paper white `#fafafa` — the lightest popover surface in light theme; the floating control bars use the near-black panel colour at roughly 72% opacity with backdrop blur.
- Archive green `#007a33` — small "new today" date text and links on light surfaces.

Everything else is the off-white or black at reduced opacity: secondary text around 62%, tertiary around 50%, faint around 36%, hairlines around 14%, pill borders around 30%. Do not introduce new hues; the whole site is black, off-white and one electric green. A faint dotted or ruled grid sits behind the wall at very low alpha (about 7.5% in dark mode), like graph paper in the dark.

Type is described by character, not by name:

- One humanist grotesque family does everything: a clean, slightly warm sans with open apertures, used from the giant wall sentences down to 12px meta labels. Weights run 400 for body, 500–600 for controls and labels, 700 for headings and the call to action, 800 for the wall sentences and big display lines.
- Wall sentences: weight 800, fluid size fitted to the viewport so a short sentence fills most of the width, tight leading (about 1.05), letter-spacing slightly negative (about −0.02em), centred, wrapping to at most a few lines. Neighbouring sentences render smaller and dimmer at the edges.
- Section headings: fluid, roughly 1.5rem–2.6rem, weight 700–800, letter-spacing about −0.02em to −0.03em.
- Body and archive text: 0.95rem–1.05rem, line-height about 1.45; meta, dates and captions 0.78rem–0.9rem; eyebrow labels uppercase at about 0.08em letter-spacing.
- Controls: 0.95rem, weight 600, sentence case, never uppercase.

## §2 Global frame, top bar and menu

The page is a black column. The first viewport is the wall (§3); everything else flows beneath it in a container capped around 1760px, with side padding fluid between 20px and 96px and very generous vertical rhythm — section gaps of roughly 128px–280px on desktop, about 96px on small screens.

Fixed chrome floats over both the wall and the archive:

- Top-left: the brand lockup — a small circular logo mark (a ring with a dot, drawn in SVG) that beats once when clicked, then the wordmark "The Signal Wall", a middle-dot separator, and the claim "What the world says about AI" in dimmer text. The whole lockup links back to the top. On narrow screens the claim drops away first, then the wordmark shortens.
- Top-right: a cluster of translucent pill controls, each 44px tall, fully rounded, dark pill background with an 18px backdrop blur and a hairline border. First a segmented switch with three options — "All Quotes", "New Today" with a small green count badge, and "What's hot" with a tiny flame glyph — with a sliding thumb behind the active option. Then, when the visitor has liked anything, a heart pill with the like count. Then a round search button. Last, a "Menu" pill with a two-bar glyph.
- Bottom-centre: the control pill (§4), 60px tall on desktop, 56px on mobile, sitting at least 20px above the bottom edge and respecting the safe-area inset.

The Menu pill opens a full-screen menu dialog: a dark panel whose links are arranged as a grid of large tiles — The Wall (marked "live" with a green dot), What's hot, Archive, Speakers, Topics, Years, then a "More" group (Data as JSON, Desk Display, Think Big, RSS, About, How to Use It, FAQ, Sources, Press), a "Follow" group (Newsletter, and three fictional social channels), and a footer row with studio credit, Awards, Contact, Imprint and Privacy. Tiles stagger in; the dialog closes on Escape, on its close button, or by choosing a destination, and focus returns to the Menu pill. On mobile the same content becomes a single-column list with grouped headings.

A skip-to-content link is the first focusable element. Scrolling is smooth for in-page jumps unless reduced motion is set, and anchored sections leave roughly 100px of scroll padding so the fixed chrome never covers a heading.

## §3 The wall (hero)

The hero is exactly one viewport tall (use `100svh`), black, overflow hidden, with the faint grid behind everything. A canvas fills it and draws the current quote as enormous centred type. The quote set is the fictional dataset: each entry has text, speaker, role, date, topic tags, a one- or two-sentence context note, and a fictional source name.

Behaviour:

- On load, an intro overlay (§10) may play once; behind it the first quote is already set. The opening line is a short provocation such as "Everything you know is training data." — invent your own equivalent.
- Quotes advance automatically. Dwell time scales with reading length: a base factor derived from word count (short lines get proportionally longer), multiplied by the visitor's speed setting, then the next quote replaces the current one using the chosen transition (§5). Pausing stops the clock; the wall never advances while a dialog is open or the tab is hidden.
- The previous and next quotes are visible as smaller, dimmer sentences at the left and right edges, partially clipped by the viewport. Clicking a neighbour steps to it. Dragging or swiping horizontally scrubs between quotes with the neighbours following the pointer; releasing past a threshold commits the step, otherwise it settles back. Arrow keys step too, and Space toggles play/pause when the wall has focus.
- Under the current quote, once it has settled, a green pill button fades in: an eye glyph plus "Who said that?". It is black text on signal green, 40px tall, fully rounded. Clicking the quote itself does the same thing. Both open the quote view (§6). The button hides again while a transition runs.
- A visually hidden live region announces each new quote politely for screen readers; the canvas itself is `aria-hidden`. Without JavaScript, a static article shows one classic quote with its attribution and a note that the moving wall needs JavaScript while the archive below works without it.
- A subtle 3D treatment is allowed: the wall sits on the front face of a shallow cube with a side face, inside a 1400px perspective, so stepping can tilt the plane very slightly. Keep it restrained; the type is the spectacle.

At the bottom edge of the wall, small status text reports the fictional live state: how many people are "watching right now" with a smiley glyph, and a countdown ring around today's date showing progress toward the next daily update at noon, labelled "New quotes in" with hours, minutes and seconds. Clicking the watcher count releases that many small green smiley faces that jump onto the wall, land on the letters, can be dragged around and stacked on the quote, and fade away after a while. Clicking the countdown opens a small popover explaining the daily noon update, the 30-day wall life, and that hand-picked classics stay for good.

## §4 Control pill and settings

The bottom pill is the wall's remote control. Left to right: a circular logo button that also shows the countdown ring; a play/pause toggle; previous and next buttons; a "Settings" button with a label; a share button; and a fullscreen toggle. Buttons are round, transparent, off-white glyphs; the active or pressed state is marked with a filled background or green glyph. Tooltips name each control on hover and focus. The pill fades and slides away when the visitor scrolls deep into the archive and returns near the top or on upward scroll intent; it never covers the footer content, which carries extra bottom padding.

Settings opens a popover panel anchored to the pill with grouped radio-style segmented controls:

- Speed: Very Slow, Slow, Medium, Fast. Medium is the default. The choice scales dwell time and typing pace together.
- Transition: Morph, Scramble, Typewriter, Carousel, Instant. Typewriter is the default on desktop; on narrow screens the wall uses the carousel slide regardless, and choosing Carousel on desktop falls back to typewriter behaviour for the main line while neighbours slide.
- Appearance: Dark, Light. Dark is the default and the page stays dark unless the visitor switches; light swaps background and text, uses the deep green accent, and lowers the grid alpha.
- Keyboard: a static list of shortcuts — Space for play/pause, arrow keys for previous/next quote, L for light/dark, F for fullscreen, S for settings, and the share shortcut — rendered with key-cap styling (hairline border, faint fill, small radius).

Choices apply immediately, persist in `localStorage`, and the popover closes on Escape or outside click, returning focus to the Settings button.

## §5 Transitions between quotes

Five transition styles, all drawn on the canvas so letters can move independently:

- Typewriter: characters appear one by one at a steady per-character pace (faster for the very first line), with a blinking block cursor trailing the text; the cursor keeps blinking for a short beat after the line completes, then the "Who said that?" pill appears. A faint ghost of the outgoing line may linger behind.
- Scramble: the new line resolves out of random glyphs, each character flickering through symbols before locking into place, left to right with a wave; total duration grows with line length but is capped.
- Morph: characters shared between the old and new lines travel from their old positions to their new ones while unmatched characters fade out and in; the line reflows smoothly between the two layouts.
- Carousel: the whole line slides horizontally like a belt, neighbours entering from the side the visitor stepped toward; on mobile this is the standard step, combined with a quick type-in of the settled line.
- Instant: the line simply swaps, no animation. This is also what reduced-motion visitors always get.

While any transition runs, the attribution pill is hidden and stepping input is queued or ignored gracefully — never let lines overlap into mush. Ambient mode, toggled from the pill, hides all chrome except the quote for a clean display; any pointer move or key press brings the chrome back.

## §6 Quote view

Opening a quote — from the wall, the archive, search, or a liked list — shows a dialog over a dimmed page. Layout: the quote set large (fluid, roughly 1.5rem–2.6rem, weight 700), then the speaker's invented name and role, the date, topic tags as small pills, a context paragraph explaining where and why it was said, and the fictional source as a `.example` link labelled with the source's invented headline. Actions row: Like (heart, fills green and bumps once when activated; liking again unlikes), Share, Download Image, and previous/next quote buttons. A "Who else?" tab lists other fictional voices on the same point — opposing and agreeing lines side by side, each opening its own quote view — because the editorial rule is juxtaposition, not commentary. Download Image offers three labelled placeholder sizes — Square 1080 × 1080, Portrait 1080 × 1350, Story 1080 × 1920 — and renders the quote card to a canvas download in the browser; no server is involved. The dialog is scrollable on small screens, closes on Escape or backdrop click, and returns focus to where it was opened from. Liking from anywhere updates the top heart pill count and the "only liked quotes" wall mode immediately.

## §7 Archive

Below the wall, the archive section is headed by a large line such as "What everyone said about AI, over the years" with a count of total quotes. Filter controls sit above the list: topic filter, year filter, speaker filter, a reset button, and a "most often quoted" sort toggle; active filters show as removable chips. The list itself is a stack of quote rows separated by hairlines. Each row shows the quote text at about 1.15rem–1.6rem weight 600, a meta line with a green "New" marker and date for today's additions (archive green on light, signal green on dark), the speaker and role, topic tags, then the context sentence and the source headline as a dimmer link. Rows reveal on scroll (§11) and the whole row is clickable into the quote view, with the source link separately focusable. Filtering animates rows out and in without layout jumps, updates the visible count, and an empty state explains that no quotes match and offers reset. A closing link reads "All 3,000+ quotes on one page" with your fictional total. At least 24 archive rows must render from the embedded dataset, spanning several topics, years and speaker groups, newest first.

## §8 What's hot, people, topics and years

"What's hot" is a teaser block: heading, one sentence explaining that themes are ranked by heat and updated daily, and a wide placeholder panel labelled "HOT SPHERE — GLOWING THEME CLUSTERS" showing a field of green dots of varying brightness clustered into constellations, slowly pulsing, with three theme labels and voice counts (for example "AI in healthcare — 59 voices"). A "See what's hot" link follows. The panel is decorative; the labels and counts are real text.

"The people on the wall" groups speakers by what they do, never by what they think: The builders, The researchers, The politicians, The writers, The investors, The thinkers, The makers, and Everyone Else. Each group is a card or column with a count, a one-line description, five or six invented names, and an "and N more" line; a closing link offers all speakers. Beside or below it, "The topics" lists ten fictional topic names with quote counts (Culture, Safety, Philosophy, Politics, Hype, Science, Money, Security, Jobs, Learning — rename freely but keep ten), and "The years" lists year buckets with counts, ending in a "Before the chatbots" bucket. Topic and year rows act as archive filters when clicked. A short autoplaying muted loop placeholder ("PEOPLE DEMO — NAMES FANNING OUT", labelled, with a still fallback) may sit beside the people heading; it must pause under reduced motion and never play sound.

## §8A Motion Table

Measured motion only. "CDP" means observed in a live capture of the reference page; "CSS" means read from the homepage stylesheet; "JS" means a literal in the homepage scripts. Anything not observed is "not recorded" — do not invent values for it.

| Element / trigger | Effect | Duration | Easing | Source |
|---|---|---|---|---|
| Wall typewriter | characters appear one by one | 45ms per character (first line about 34ms) | stepped | JS |
| Typewriter cursor | blink, then linger after line completes | 300ms blink toggle; 700ms linger | steps(1) | JS/CSS |
| Scramble transition | glyphs resolve into the new line | grows with length, capped at 1400ms | not recorded | JS |
| Morph transition | shared characters travel to new positions | not recorded | not recorded | JS |
| Carousel step | line and neighbours slide horizontally | not recorded | not recorded | JS |
| Quote dwell | pause between automatic advances | speed factor × 1000ms × reading factor (1.7–6 by length); speed settings 2.2 / 1.3 / 0.8 / faster | n/a | JS |
| Neighbour cells refresh | side quotes re-pick at random intervals | up to speed × 2500ms | n/a | JS |
| "Who said that?" pill | fade/slide in under settled quote | 200ms fade; 250ms rise | ease-out | CSS |
| Section reveal on scroll | fade in while rising 48px | 900ms | cubic-bezier(.2,.7,.2,1) | CSS |
| Archive row reveal | fade/rise, staggered by row | 320ms opacity and transform | cubic-bezier(.22,1,.36,1) | CDP |
| Top pill controls | opacity/transform on show and hide | 250ms (pill hide 600ms) | ease | CSS |
| Brand lockup | transform settle on load/scroll | 550ms | cubic-bezier(.2,.8,.2,1) | CSS |
| Segmented switch thumb | slide behind active option | 320ms | cubic-bezier(.2,.7,.2,1) | CSS |
| Control colour changes | color/background/border hover states | 150ms | ease | CSS |
| Menu tiles | stagger in on open | not recorded | not recorded | CDP |
| Dialog / popover entry | rise and fade | 320ms with 60ms delay | cubic-bezier(.22,1,.36,1) | CSS |
| Bottom sheet (mobile dialogs) | slide up from below | 550ms | cubic-bezier(.2,.7,.2,1) | CSS |
| FAQ row expand | height and content reveal | 400ms | cubic-bezier(.2,.8,.3,1) | CSS |
| Like button | heart bump, then pulse ring | 1600ms pulse loop while liked | ease-in-out | CSS |
| Live/new badge | soft pulse | 1800ms loop | ease-out | CSS |
| Watcher smileys | glow and wave loops | 1600–1800ms glow; 1100ms wave | ease-out | CSS |
| Countdown ring | glow/beat each second | 1000–1200ms loop | ease-in-out | CSS |
| Logo mark | single beat on click; ring sweep | 550ms | cubic-bezier(.2,.8,.3,1) | CSS |
| Intro overlay words | words rise in sequence, then exit | 650ms per word in; 600ms out, 30ms stagger; supporting lines rise 750ms; overlay fades in 600ms | cubic-bezier(.215,.61,.355,1) in; cubic-bezier(.55,.085,.68,.53) out | CDP |
| Intro progress bar | fills while intro plays | 4000ms | linear | CSS |
| Hint toast | pop in, float, fade out | 500ms in | cubic-bezier(.2,1.2,.4,1) | CSS |
| Search dialog | fade/slide in | not recorded | not recorded | CSS |
| Hot sphere dots | slow glow pulse | 2400ms loop | ease-out | CDP |
| Smooth scrolling | eased anchor jumps | not recorded | not recorded | JS |

## §9 FAQ, share, newsletter, desk display, think big, awards

The FAQ is an accordion of questions with expanding answers, one or more open at a time, each row a button with a rotating chevron. Write at least ten fictional answers covering: what this is; why it exists; why there are no names on the wall; whether it is balanced (by rule, not opinion — opposing voices side by side); who says these things and how sources are linked; how quotes are chosen (hand-picked classics plus a daily distilled batch, checked by a person before noon); what "What's hot" shows; whether it is written by AI (partly, and labelled); when it updates (daily at noon, 30 days on the wall, then archive); who else is watching (anonymous count, smiley demo button); what liking does (browser-only, anonymous public count); the daily mail; the desk display; reusing a quote; who runs it; press material; an Easter egg that is never explained; and privacy (no ads, no profiles, settings stay in the browser). Two answers carry small actions: "Show Intro" replays the intro overlay, and "Watch Reel" opens a labelled placeholder video dialog with a written transcript summary beneath it.

"Share the wall" offers a share button opening the same share sheet as the quote view (Copy Link plus fictional channel names), an embed snippet in a read-only text field with a copy button, and "Follow the wall": one quote a day on fictional social channels and an RSS feed carrying every new quote. The newsletter block, "Daily by mail", is an inline email form with a subscribe button, the promise "Free, one mail a day, unsubscribe with one click", a link to see the latest mail, and an inline confirmation state ("Almost there. Check your inbox and confirm your address") after a valid submit; invalid addresses get an inline error, never an alert.

"On your desk" promotes a fictional e-ink desk display plugin: a new quote every hour with speaker, source and a QR placeholder, light or dark. "Think big" pitches the wall as an installation for galleries, clubs, museums, lobbies and shop windows, with a row of venue words and a "Let's talk" mail link. "Awards for the wall" is a slim strip naming fictional award categories (Best UI, Best UX, Best Innovation, a special kudos) without naming any real award body. The footer repeats the wordmark and claim, follow links, archive/speakers/topics/years/sources/data links, studio credit, and Contact / Imprint / Privacy links, with bottom padding clearing the control pill.

## §10 Intro overlay, search and dialogs

First visit (and on demand from the FAQ) an intro overlay plays: a black full-screen layer where a short manifesto sentence appears word by word in large type, a thin progress bar fills along the bottom, then a choice appears — "Yes, show me" to continue into a guided look, or "No thanks" to go straight to the wall. Choosing either dismisses the overlay with the words exiting upward and the layer fading; a "New here?" prompt may re-offer it later. The intro never blocks the archive: Escape or any scroll intent dismisses it, and it does not replay on later visits unless requested.

Search opens a dialog with a large input ("Search for…"), the hint that Enter shows all results in the archive and Esc closes, live suggestions as the visitor types (matching quote text, speakers and topics), and "Or browse by topic" chips. Submitting applies the search to the archive filters and scrolls there. All dialogs share the dark panel surface, 28px radius on desktop, hairline borders, and the entry motion from §8A; on mobile they become bottom sheets with a grab handle.

## §11 Scroll behaviour and reveals

The wall is a full-viewport stage; scrolling past it reveals the archive page beneath, with the fixed chrome persisting. Sections and archive rows start transparent and 48px low, then fade and rise once when they enter the viewport, staggered slightly within groups; they do not re-hide on scroll-up. The brand lockup shrinks subtly once the visitor leaves the wall. The control pill hides while reading deep content and returns on scroll-up or near the top. A "back to top" affordance appears in the footer area. Parallax, if used, is limited to the wall grid drifting a few pixels against the quote plane. Nothing hijacks the scrollbar, and keyboard scrolling always works.

## Responsive

The main breakpoint is 640px, with refinements around 900px, 720px, 480px, 450px, 374px and 340px. Above 640px: full brand claim, long segmented labels ("All Quotes", "New Today", "What's hot"), 60px control pill, multi-column people/topic/year indexes, centred dialogs. At or below 640px: the brand claim hides, segmented labels shorten ("All", "New", "Hot"), the control pill is 56px with tighter padding, the wall always steps carousel-style with swipe, indexes stack to one column, dialogs become bottom sheets, archive rows go full-width with meta wrapping under the quote, and the "Who said that?" pill shrinks to 38px. At very small widths (about 374px and below) the like pill shows only the heart, and the segmented switch compresses further; nothing may overflow horizontally at 320px. Touch targets stay at least 40px, the wall accepts horizontal swipe without blocking vertical scroll, and safe-area insets are respected top and bottom. Test at 1440×900 and 390×844.

## What does not exist

No accounts, login, comments, voting, ranking or leaderboard. No names, avatars or logos on the wall itself. No cookie or consent banner, no analytics prompt, no advertising, no paywall, no pricing. No real quotations, real people, real outlets or real award bodies. No external images, fonts, scripts or network requests; no server-side anything. No infinite scroll — the archive is a finite list with filters. No autoplay sound, ever; the reel placeholder is silent until deliberately played, and even then it is a labelled placeholder. No light theme by default, and no theme flash on load.

## Build

Deliver one self-contained HTML file: semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), the canvas wall with a DOM fallback and live region, an embedded fictional dataset of at least 36 quotes (text, speaker, role, date, topics, context, source) covering all speaker groups and topics, the archive rendered from the same dataset, and vanilla JavaScript for the wall engine (dwell timing, five transitions, drag/swipe, keyboard), dialogs, filters, search, likes, settings persistence, countdown, watcher smileys and reveals. Use CSS custom properties for the seven measured colours and their opacity derivatives, fluid `clamp()` type, and the breakpoints above. Placeholder panels for the hot sphere, desk display and reel are CSS/SVG only, each with a visible label. The page must work opened directly from disk with no server and no network.

## Verify

- Load at 1440×900: the wall fills the viewport, one unattributed quote types in at 45ms per character, neighbours peek from both edges, and the green "Who said that?" pill appears only after the line settles.
- Wait through two automatic advances: dwell scales with line length, transitions match the chosen style, and pausing stops advancement completely.
- Step with neighbour clicks, drag, swipe and arrow keys; open the quote view from the wall and from an archive row; like and unlike, and confirm the top heart pill and liked-only wall mode update.
- Change speed, transition and theme in Settings, reload, and confirm the choices persisted with no theme flash.
- Filter the archive by topic, year and speaker, search for a word, and confirm counts and the empty state behave.
- Open and close the menu, search, settings, share and intro with keyboard only; Escape closes each and focus returns to the opener.
- Resize to 390×844 and 320px wide: short labels, 56px pill, carousel stepping, bottom-sheet dialogs, no horizontal overflow.
- Enable reduced motion: instant quote swaps, no typing, no pulses, reveals without travel.
- Disable JavaScript: a static hero quote with attribution, plus the full archive and FAQ, remain readable.
- Confirm there is no cookie banner, no external request, and no real name, quote or domain anywhere except the single source reference in the header.
