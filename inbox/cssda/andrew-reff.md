---
title: Rowan Ellis — Lead Product Designer, Playable Portfolio
sourceUrl: https://andrewreff.com/
siteType: Portfolio & Agency
author: tole
tags: portfolio, playable-hero, golf, case-studies, design-systems
---

# Rowan Ellis — Lead Product Designer, Playable Portfolio

## Role

You are a front-end developer building a one-page portfolio for Rowan Ellis, a fictional lead product designer who presents twenty-four years of product work as a round of golf. The first screen is not a headline over a photograph: it is a playable par-4 hole drawn on a canvas, with a ball the visitor can drag back and release, chalk traces of earlier visitors' strokes, water that costs a stroke, a caddie card that reads the lie, and a score that persists as "your round". Playing is always optional — the work is one scroll down, and a skip link says so in plain words.

Below the hole, in live order, the page contains: a short manifesto section ("Product design is course management.") with two counters; "The front nine", a grid of nine case-study cards styled as holes 1 to 9, each with a par, an employer label, a project name, a one-line promise, and a "Read the case" control; "How I play it", four working habits presented as a pre-shot routine; "Courses played", a five-row career timeline running from 2002 to now; a clubhouse section ("Still curious. Always.") with personal copy, photo placeholders, and a slowly scrolling row of fictional client wordmarks; an honors board listing six awards; and a closing "19th hole" section inviting a question, with footer details. Layered over the page are four overlays: a full menu, a case-study story sheet, a guide sheet with how-to-play rules, controls, a leaders list and settings, and a caddie question panel. A compact dock and a scorecard summary stay reachable while scrolling.

Everything is fictional: the designer, employers, projects, visitors, awards, and places named in this prompt are invented, and no real person, company, product, or award may be substituted. The golf metaphor is structural, not decorative — hole numbers, pars, lies, strokes, and the caddie carry the information architecture, so keep the vocabulary consistent everywhere it repeats. Add nothing beyond this specification: no blog, no contact form page, no separate case-study routes, no pricing, and no second page. Every link points to an in-page anchor or a .example address and goes nowhere; the case sheet, guide, menu, and caddie panel are the only overlays, each opened by its labelled control.

## Goal

One self-contained page on a deep fairway-green ground with mown stripes, cream card surfaces, warm near-black ink, and a single electric signal-yellow accent reserved for the visitor's own traces, the power ring, and live states. Display type is a heavy condensed sans in uppercase, very large and tightly leaded; body copy is a clean grotesque sans; labels, scores, yardages, and controls use a medium monospace in small uppercase with wide tracking. Several sections sit on cream "card" surfaces cut at a slant against the green, so the page alternates turf and paper like a scorecard laid on grass. The mood is confident, dry, and playful without being cute: chalk lines on grass, stamped verdicts, pencil-scorecard details, and short declarative sentences.

Motion is measured and specific: a 660 ms ball-drop entrance, 620 ms slanted menu reveal, 420 ms sheet entrances, 180 ms interface transitions, a 60-second logo marquee, small stamped and dealt-in card effects in the 200–460 ms range, and ambient signal bars for the caddie. Where a duration is not recorded in §8A, do not invent one. All imagery is represented by labelled placeholder panels or drawn shapes; load nothing external and play no audio unless the visitor explicitly turns sound on, and even then keep this build silent — the sound control is a toggle state only.

## Rules

- Use only the fictional designer, employers, project names, visitor names, awards, and copy written in this prompt. Do not substitute real names, real companies, real products, or real contact details anywhere.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, chalk lines, water, sand, trees, placeholder fills, and focus rings. Derive every other tone from these seven with opacity or mixing between them.
- Type is described by character only. Do not name or load any proprietary font; use a generic heavy condensed sans stack for display, a generic grotesque sans stack for body, and a generic monospace stack for labels and scores.
- Motion must follow §8A, whose timings come from rendered capture first, then measured stylesheet values, then script literals. Anything not listed is not recorded and must rest settled — no invented parallax, reveals, or page transitions.
- Respect reduced-motion preferences and the in-page "Hold the course still" setting: when either is active, stop the water, flag, trees, marquee, and signal loops, and show every element settled at once.
- Playing the hole is optional and never gates content. The skip link, menu, and scroll cue must always reach the work without a single stroke being played.
- All links point to in-page anchors or addresses ending in .example. The contact address is hello@rowan-ellis.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: designer with partner and dog on a porch".
- No banner, popup, award badge, chat widget, or consent or cookie banner of any kind appears anywhere. The only overlays are the menu, case sheet, guide sheet, and caddie panel described below.
- Keep hole numbers, pars, project names, employer labels, and scores consistent everywhere they repeat, including the menu, scorecard, guide, and case sheet.
- The visitor's own strokes are always signal yellow; earlier visitors' strokes are always chalk cream. Never swap the two.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Fairway green: `#0F7B3F` — main page ground, turf, primary surfaces.
- Mown stripe green: `#0C6B37` — alternating mow stripes, rough, shaded turf bands.
- Deep green: `#06381F` — deepest ground, water shadow, footer depth, text on cream where green is needed.
- Chalk cream: `#F4EFE1` — lines on grass, text on green, chalk stroke traces, hairlines.
- Scorecard cream: `#F2EDDF` — card and sheet surfaces, slanted paper sections.
- Warm ink: `#26241F` — headings and body text on cream, scorecard pencil marks.
- Signal yellow: `#E4FF3A` — the visitor's strokes, power ring, live and selected states, small stamps.

Use opacity of the ink and deep green for muted text, shadows, water, sand, and tree masses rather than new colours; mix the two greens for intermediate turf. Text on signal yellow is warm ink. Focus rings are signal yellow on green and deep green on cream, always visible.

Type character: display headings in a heavy condensed sans, weight in the 700–900 range, uppercase, tight leading, sizes fluid from about 64px to 176px for the largest display, 40px to 96px for headlines, and 34px to 56px for section titles. Body copy in a clean grotesque sans at 16px, lead paragraphs fluid from 18px to 22px. Labels, yardages, pars, and scores in a medium monospace at 10px to 12px, uppercase, letter-spacing near 0.14em. Controls are at least 48px tall. Card radius is about 14px; small chips and stamps use 4px to 6px; circular controls and the ball are fully round; pill controls use a full-round radius. Gutter is fluid from 16px to 32px. Breakpoints that matter: an aspect-ratio switch near 21/20 separates the wide course composition from the stacked one, 860px and 1000px widen grids and the timeline, 760px and 640px collapse navigation and cards, and 560px tightens the marquee, dock, and scorecard. Height-based queries at 800px, 740px, 700px, 680px, 640px, 620px, 600px, and 580px compress the hero so the hole, headline, and dock never collide on short screens.

## §2 Top bar, skip link, and dock

First in the tab order, a skip link reading "Skip the hole. Go to the work." jumps straight to the front-nine section. A slim top bar overlays the hero: left, the wordmark "Rowan Ellis" as a back-to-the-first-tee control; centre or beside it, a mono "where" label naming the current section, starting with "The first tee" and updating as sections pass; right, a sound toggle labelled "Sound" (off by default, state only in this build) and a menu button labelled "Open the menu. You are at: The first tee", with the section name updating in the label.

A compact dock stays pinned near the bottom of the viewport over the hero and remains reachable while scrolling: three mono controls — "Your caddie", "Leaders", and "Guide" — plus a "You" score chip showing the visitor's round state, which reads "Your round –" before any stroke and the stroke count afterwards. A scroll cue labelled "Scroll to the work" sits at the hero's lower edge and nudges gently per §8A. On narrow screens the dock compresses to icons with mono labels beneath, never covering the ball or the caddie card.

## §3 The first tee — playable hole

The hero is a full-viewport canvas course viewed from above at a slight angle: striped fairway in the two greens, darker rough, a water hazard on the tempting line, sand, tree masses in deep green at low opacity, a green with flag near the top, chalk traces of the last 36 strokes played by earlier visitors, small rings where balls went in the water, and the visitor's ball on the tee. A labelled placeholder note for assistive text reads "Placeholder: top-down golf hole, striped fairway curving past water to a flag". The headline sits over the quiet area of the turf in huge condensed uppercase: "Take your shot." Beside it, mono scorecard facts: "Par 4.", "Stroke 1.", "The first tee", "Wind 9 SW", and "612 strokes played on this hole".

Two chalk annotations with yardages mark the choice: "The clever idea — 163 yds carry" toward the island line over water, and "The right shot — 148 yds, dry" toward the safe fairway edge. Three small wet-ring tags name earlier visitors who found the water: "Wet — Captain Divot", "Wet — Lady Backspin", "Wet — Dr. Dogleg", plus a "Played before you" legend. A live readout chip shows the last result, starting at "0 yds", and a stamp area can show verdicts such as "Stroke 1. Wet." in a rotated stamped style.

The hint line reads "Pull back. Let go." with the fuller instruction available to assistive text and in the guide: drag back from the ball and release to swing, the further the pull the harder the shot; or use arrow keys to aim and set distance, Enter to swing, and hold Space to fill the power ring and release to swing. While aiming, a signal-yellow power ring grows around the ball and a dotted aim line shows direction; on release the ball flies, lands with the measured drop-and-settle in §8A, and comes to rest where it lies. Water or off-map costs one stroke and returns the ball to where it was hit from; rough and sand shorten the next shot; on the green the ball putts. The visitor's strokes draw in signal yellow and stay on the course. When the ball is holed, a "Round over" line and a "Play it again" button appear; the score chip and scorecard update to the finished round.

A caddie card floats at the hero's edge: heading "Your caddie", an "Ask me anything" control, and three mono readouts — "To flag 303 yds", "Lie: Fairway", "Play: Lay up 148" — above one dry sentence of advice: "The island is the clever shot. The left edge of the fairway is the right one." The readouts update with the ball's position after each stroke. A small credit line in mono reads "Canvas · shaders · 3D modelling". On mobile the course rotates to a portrait composition, the headline stacks above the tee, the caddie card becomes a bottom sheet strip, and touch drag replaces mouse drag with the same power ring.

## §4 Manifesto

Directly below the hole, on green, a role line in mono: "Lead product designer, Northgate Home — the Carolina foothills". Then the headline in condensed uppercase across stacked lines: "Product design is course management." A supporting line in larger type: "Play the right shot, not the clever one." One paragraph of body copy: "I turn complicated products into a clear next step. Working across design and front-end development taught me how an idea becomes a real experience. Today, at Northgate Home, the work connects customers, associates, platforms and teams."

Beneath, three mono counters in a row: "Years 24", "Case studies 9", and "Your round –", the last mirroring the dock score and updating after play. A small line underneath reads "Nine holes · nine case studies". The section rests settled; no scroll reveal is recorded for it.

## §5 The front nine — case-study cards

Section heading in condensed uppercase: "The front nine", with a mono eyebrow "Nine holes · nine case studies" and a small walking-ball marker that travels the section edge as the visitor scrolls, if implemented; its timing is not recorded, so it may also rest at the section start. Nine cards in a grid — three columns on wide screens, two on medium, one stacked column on narrow — each styled as a scorecard hole: mono header "Hole 1 · Par 4", employer label, project name in condensed uppercase, one-line promise, a labelled placeholder panel for project imagery, and a "Read the case" control that opens the case sheet in §10. The nine, in order:

1. Hole 1, Par 4 — Northgate Home — Shopwise — "Ask first. Shop second." Placeholder: "Placeholder: conversational shopping advisor answering a project question".
2. Hole 2, Par 4 — Northgate Home — Hearthside Care — "One visit, kept as a relationship." Placeholder: "Placeholder: home-services booking flow on a phone".
3. Hole 3, Par 3 — Hartwell Security — Beacon — "One language. Many products." Placeholder: "Placeholder: design-system component wall in cream and ink".
4. Hole 4, Par 4 — Hartwell Security — Access Desk — "The clever idea was not the right one." Placeholder: "Placeholder: access-management console with role list".
5. Hole 5, Par 5 — Lotline — Lotline CRM — "Every conversation. One customer." Placeholder: "Placeholder: dealership conversation timeline".
6. Hole 6, Par 4 — Hartwell Security — Specboard — "See the result as you build it." Placeholder: "Placeholder: door-hardware configurator with live preview".
7. Hole 7, Par 3 — Northgate Home — Northgate Rewards — "Make the value hard to miss." Placeholder: "Placeholder: loyalty balance and offers screen".
8. Hole 8, Par 3 — Northgate Home — Milestones — "Small achievements. Lasting connections." Placeholder: "Placeholder: achievement badges on a project checklist".
9. Hole 9, Par 4 — Archive — This Course, 2025–26 — "A portfolio that answered back." Placeholder: "Placeholder: this playable hole seen from above".

Cards deal in with the measured dealt easing when the grid first appears, stagger not recorded; hovering a card lifts it slightly and sharpens its border within the fast transition in §8A. Par values are content, not decoration: keep them identical in the grid, menu, scorecard, and case sheet.

## §6 How I play it — four habits

A slanted scorecard-cream section: mono eyebrow "The pre-shot routine — four habits, every project", heading "How I play it", and four habit blocks in a two-by-two grid on desktop, stacked on mobile. Each block has a condensed title, a one-line principle in larger type, a short paragraph, and a mono cross-link "See it played · {project}" pointing at the matching hole:

- "Read the lie" — "Find the question underneath the request." — "What people are trying to do, and what the organisation needs. That is where the ball actually sits." — See it played · Shopwise.
- "Roll one first" — "Give people something real to respond to." — "A tangible example the whole team can challenge together. Nobody settles a green by arguing." — See it played · Specboard.
- "Call the shot" — "Show the thinking, not just the work." — "Designers present their own decisions to the whole team: the line they picked, and what stayed in the bag." — See it played · Access Desk.
- "Groove the swing" — "Leave a team that gets better without you." — "Shared libraries and practices the team can repeat, with or without me on the bag." — See it played · Beacon.

Ink text on cream, deep-green mono labels, hairlines in ink at low opacity. The cross-links scroll to the named card and do not open the case sheet by themselves.

## §7 Courses played — career timeline

Back on green: mono eyebrow "Courses played · 2002 to now", heading across two lines "A few courses. One swing." Five timeline rows, each with a mono date range, role line, employer in condensed uppercase, one paragraph, and a small row of fictional wordmark placeholders where relevant. A thin chalk rule draws across each row as it arrives, using the measured rule timing in §8A:

- 2020–Now — Senior Product Designer → Lead Product Designer — Northgate Home — "A big course, and the work connects everything in play: customers, associates, platforms, and teams. From Hearthside Care and loyalty to Shopwise, the conversational shopping advisor, I help turn complex journeys into a next shot people can take with confidence."
- 2019–2020 — Senior UX Designer · Contract — Clearfield — "One season at an environmental compliance startup, building the course as well as playing it. A design system from the ground up, then the greenkeeping: onboarding and design operations that helped the team grow."
- 2018–2019 — Senior Designer · Contract — Hartwell Security — "The game grew past a single hole: one digital language across a portfolio of security brands. That foundation carried into Specboard and Access Desk."
- 2013–2018 — Creative Director / UX Lead — Lotline — "First on the tee. As the founding design leader, I shaped the brand and the product together. Customer conversations, sales workflows, and a reusable system became parts of one coherent platform."
- 2002–2013 — Designer & Developer — Agencies, startups & Fairway Retail — "Where the bag got filled. Working across design and front-end development taught me how an idea becomes a real experience. Six roles, each one adding a club."

On mobile each row stacks date, role, employer, then paragraph, with the chalk rule above the row instead of beside it.

## §8 Clubhouse and honors board

A slanted cream clubhouse section: mono eyebrow "The clubhouse — off the course — the Carolina foothills", heading stacked "Still curious. Always.", and one paragraph: "Twenty-plus years in design, and I still get excited when a well-crafted experience comes together. It is the one clean strike that brings you back the next morning. I tend to dig deeper into things than I probably should, but that is just my curiosity taking over." Two photo placeholders sit beside the copy: "Placeholder: designer with partner and dog on a porch" and "Placeholder: designer in evening dress at a charity gala". Below, a mono label "Also played with" introduces a slowly scrolling marquee of fictional client wordmarks rendered as styled text — Northgate Home, Lotline, Hartwell Security, Clearfield, Fairway Retail, Beacon Works, Specboard, Hearthside, Shopwise, Milestones — duplicated once for a seamless loop, pausing on hover or focus, per §8A.

Then the honors board on green: mono eyebrow "Honors board", heading "A nod to the work.", counters "On the board 6" and "The goal: all of them", and six award rows, each with award name, project label, and month, pointing to .example addresses with an "opens in a new tab" note for assistive text:

- Honorable Mention — Previous portfolio — March 2026.
- Site of the Day — Previous portfolio — April 2026.
- Special Kudos — A portfolio you can play — December 2026.
- UI Design — A portfolio you can play — December 2026.
- UX Design — A portfolio you can play — December 2026.
- Innovation — A portfolio you can play — December 2026.

Rows stamp in with the measured stamp timing when the board first appears; under reduced motion they rest settled.

## §8A Motion Table

Timings in priority order: rendered capture first, then measured stylesheet values, then script literals. Anything not listed is not recorded and must rest settled. No consent, popup, or third-party widget motion is replicated. The two interface speeds behind most rows are 180 ms (fast) and 420 ms (slow), both with easing cubic-bezier(0.2, 0.8, 0.2, 1); a struck easing cubic-bezier(0.16, 1, 0.3, 1) is reserved for stamps and rules, and a dealt easing cubic-bezier(0.2, 0.85, 0.25, 1.12) for cards.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Ball on the tee | Drops from above at 1.7 scale, lands, small bounce, settles | 660 ms | linear with per-keyframe easing |
| Page load | Hero stage | Settle fade-in of the whole course stage | 450 ms | ease-out |
| Page load | Hero headline and scorecard facts | Fade and rise | 420 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Scroll away / return | Caddie card | Deals in, then undeals out with a fast accelerating exit | 340 ms in / 200 ms out | cubic-bezier(0.2, 0.85, 0.25, 1.12) in; cubic-bezier(0.6, 0, 0.9, 0.3) out |
| Continuous | Scroll cue | Two gentle 4px nudges after a pause | 1800 ms, 1200 ms delay, 2 iterations | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Aim / drag | Power ring and aim line | Ring grows with pull; line follows pointer | not recorded | not recorded |
| Swing | Ball flight and landing | Arc to rest where it lies; stroke draws in signal yellow | not recorded | not recorded |
| Verdict | Stroke stamp | Scales from 1.9 with rotation, stamps to rest at −3 degrees | 260 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Open | Menu overlay | Slanted clip-path wipe from below | 620 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Open | Menu rows | Fade while rising 0.34em | 600 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Open | Case sheet, guide sheet | Rise 24px while fading in | 420 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Open | Caddie panel from the side | Slides 32px while fading in | 420 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Open | Caddie chat messages | Rise 10px while fading in | 420 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| First appear | Case-study cards | Deal in from below with 3-degree rotation | 340 ms | cubic-bezier(0.2, 0.85, 0.25, 1.12) |
| First appear | Timeline chalk rules | ScaleX draw from left | 460 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| First appear | Honors rows | Stamp in from 1.5 scale | 200 ms after 140 ms delay | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover / focus | Cards, links, controls | Colour, border, opacity, and small transform shifts | 180 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Hover | Card placeholder | Cross-fade and shadow deepen | 420 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Continuous | Client wordmark marquee | Linear horizontal loop, duplicated set, pauses on hover/focus | 60000 ms per loop, infinite | linear |
| Caddie listening | Signal bars | ScaleY wave, low amplitude | 1600 ms, infinite alternate | ease-in-out |
| Caddie speaking | Signal bars | ScaleY wave, high amplitude | 520 ms, infinite alternate | ease-in-out |
| Caddie idle | Signal putt and roll | Dot putts across and fades, looping | 2200 ms, infinite | linear |
| Typing | Caddie reply text | Stepped clip reveal | 320 ms, 260 ms delay | steps(20, end) |
| Typing | Short caddie label | Stepped clip reveal | 160 ms | steps(6, end) |
| Continuous | Cursor blink in caddie input | Opacity blink | 320 ms, infinite | steps(2, end) |
| Close | Sheets and overlays | Fade and settle out | 450 ms | ease-out |
| Score update | Score chip tick | 2px rise and settle | 120 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Walking-ball marker, section where-label | Position and label update | not recorded | not recorded |

Ambient course motion — water shimmer, flag flutter, tree sway, drifting leaves — exists on the canvas and stops under "Hold the course still" or reduced motion; its individual timings are not recorded, so keep it slow, subtle, and looped without inventing measured values. Script timeouts in the 2500–6500 ms range govern hint and toast lifetimes only; do not turn them into entrance animations.

## §9 The 19th hole and footer

A final slanted cream section: mono eyebrow "The 19th hole — round over — the Carolina foothills", heading stacked "Have a question in mind?", and two controls: "Ask the caddie", which opens the caddie panel, and "Back to the first tee", which scrolls to the hero. A small outro ball marker rests beside the heading; its idle motion is not recorded.

Footer details in mono, on cream with an ink hairline above: "Playing as: You", "Your round –" (updating with play), "Low round —" until a round is finished, "Strokes played here 612", "© 2026 Rowan Ellis", and links labelled "Professional profile", "Photo profile", "Privacy", and "How it's built", all pointing to .example addresses or in-page anchors, plus the contact address hello@rowan-ellis.example. The same footer block repeats inside the menu overlay so it is reachable without scrolling. On mobile the footer stacks into two mono columns, copyright last.

## §10 Overlays — menu, case sheet, guide, caddie, scorecard

Menu: a full-screen deep-green overlay revealed with the slanted wipe in §8A, headed "Rowan Ellis · Product designer", listing section links in order — "The first tee", "The front nine", "How I play it", "Courses played", "The clubhouse", "Ask the caddie" — each with its mono where-label, followed by the footer block from §9 and a "Close the menu" control. Rows rise in per §8A; Escape closes and returns focus to the menu button.

Case sheet: opening "Read the case" on any card raises a cream sheet for that hole with the hole number, par, employer, project name, promise, a larger placeholder panel, and four labelled blocks — "The problem", "The decision", "What changed", "What shipped" — each one short fictional paragraph consistent with the card's promise, then controls "Read the full story" and "Ask the caddie about it", both inert .example or panel actions, and a "Close the case" control. Only one case sheet exists; its content swaps per hole so names and pars cannot drift from the grid.

Guide sheet: opened from the dock "Guide" control or by pressing "/" anywhere, headed "Guide · The first tee · Par 4", with four tab-like sections. "How to play": pull back from the ball and let go, the further the pull the harder the swing, the ring shows how hard; mouse or thumb, or keyboard — Tab to the ball, arrow keys aim and set distance, Enter swings, hold Space to fill the power ring and let go; play it where it lies, rough and sand shorten shots, on the green you putt; water and off-map cost a stroke and return the ball; par is four and the ball stays where you leave it; playing is optional and the work is one scroll down; "/" opens the rules from anywhere. "Controls": a key table — mouse or thumb pull back and let go; Tab go to the ball; left and right arrows aim; up and down arrows set distance, ten yards a press; Enter swing; Space held fill the power ring; "/" open this guide; Esc close it. "What the lines mean": other visitors are the last 36 strokes in chalk; a wet ring marks where a ball went in the water; your strokes are yellow; a scale bar reads "50 — 100 yds" with the note "The bar is 100 yards on your screen." "Leaders": a mono table headed "Low rounds on the first tee, par 4" with columns Pos, Player, Strokes, To par, fictional rows, and a highlighted "You" row once a round exists. "Settings": a sound toggle and a "Hold the course still" toggle described as "Stops the water, the flag, the trees and the leaves." A credit line reads "Made with a canvas, two shaders and 3D modelling", with a "How it's built" link to a .example address. A loading state for the course, if shown, reads "Loading the course" with a percentage; it must never block the skip link or the work below.

Caddie panel: a side sheet headed "Your caddie" with signal bars that wave while listening and speaking per §8A, a short greeting, a text field with blinking cursor, and suggested questions; replies type on with the stepped reveal in §8A and stay fictional and on-topic about the nine holes. It answers nothing about real people or companies. Closing returns focus to the control that opened it.

Scorecard: a compact summary reachable from the dock score chip, headed "Scorecard — the Carolina foothills", naming "Rowan Ellis, product designer, nine case studies", with a table of Hole, Case study, and Par for all nine holes, a "You" row for the visitor's round, and a "Local rules" note: "Your ball. Play it where it lies. Or put the club down and just read. The first hole is a game drawn with JavaScript. Everything else on this page reads without it."

## Responsive

Wide composition (aspect ratio at or above 21/20, and widths from 1000px): full canvas course with headline over the turf, caddie card floating at the edge, three-column case grid, two-by-two habits, timeline rows with dates in a left rail, dock centred at the bottom. Medium widths (860px to 1000px): two-column case grid, habits stay two-by-two, timeline rail narrows. Narrow and portrait (below the 21/20 aspect switch, and under 760px): the course recomposes vertically with headline above the tee, caddie card becomes a bottom strip, case cards stack in one column, habits and timeline stack, honors rows wrap with month beneath award, and the dock compresses without covering the ball. Under 560px the marquee wordmarks shrink, scorecard table scrolls within its sheet, and mono labels keep their tracking without clipping. Short screens use the height queries in §1 to compress hero type and spacing before anything overlaps. Touch targets stay at least 48px where they are primary controls and never under 44px. Nothing scrolls horizontally except the clipped marquee. The page composes cleanly at both 1440×900 and 390×844 with the hole playable, the headline readable, and the skip link reachable in both.

## What does not exist

No blog, article index, or news section. No separate case-study pages — the case sheet is the whole story surface. No contact form, booking flow, pricing, or services page. No live chat with a human, help widget, or floating badge; the caddie is the fictional panel in §10 only. No consent or cookie banner, and no popup on load, scroll, exit, or timer. No video, autoplay audio, or sound before the visitor asks for it. No dark-mode toggle, language selector, or currency selector. No account, login, or saved profile; "your round" is a local score only. No real photography, logos, employers, awards, or people — every image is a labelled placeholder, every wordmark is styled fictional text, and every name is invented. No scroll-jacking or pinned sequences; the canvas hero scrolls away like any other section. No leaderboard submission, sharing flow, or social feed.

## Build

Build one self-contained page with semantic landmarks: skip link, header top bar, main with one section per numbered part above in order, footer, and dialog-style overlays for menu, case sheet, guide, caddie, and scorecard. Draw the course on a canvas with the seven palette colours only; keep the ball, power ring, aim line, chalk traces, and wet rings as drawn shapes, and expose the hole's state — stroke, lie, distance to flag, score — as live text for assistive technology. Keyboard play must work exactly as the guide describes, with visible focus on the ball. Case data for the grid, menu, scorecard, and case sheet comes from one shared list so hole numbers, pars, names, and promises cannot drift. Buttons carry expanded and selected states where they toggle overlays or tabs; Escape closes any overlay and returns focus. Placeholder panels are styled blocks with centred labels, palette-only, landscape for cards and portrait for clubhouse photos. Keep all styling and behaviour inline; load no external fonts, images, scripts, or stylesheets. Honour reduced motion and "Hold the course still" across every animation in §8A, including the marquee, signal bars, and ambient course motion, and keep the page fully readable with the canvas disabled.

## Verify

Check at 1440×900 and 390×844: skip link reaches the front nine; top bar, where-label, sound toggle, menu button, and dock compose without covering the ball; the hole can be played by drag and by keyboard, water costs a stroke and returns the ball, the caddie readouts update, and finishing shows "Round over" with "Play it again"; manifesto counters read 24 years and 9 case studies; the front nine shows nine cards in order with correct holes, pars, employers, names, and promises; habits cross-link to the right projects; timeline shows five roles from 2002 to now; clubhouse marquee loops seamlessly and pauses on hover; honors board lists six awards; the 19th hole and footer complete the page; menu, case sheet, guide, caddie, and scorecard open, close with Escape, and return focus; pressing "/" opens the guide. Confirm only the seven palette hex values appear, no proprietary font is named or loaded, every link is an anchor or .example address, no banner or popup appears, no real name appears anywhere, and with reduced motion or "Hold the course still" enabled everything rests settled with no loop running.
