---
title: Orvessa Studio — Brand Identity Systems for Growing Companies
sourceUrl: https://baseline.agency/
siteType: Agency & Studio
author: agot
tags: brand-identity, agency, portfolio, monochrome, motion
---

# Orvessa Studio — Brand Identity Systems for Growing Companies

## Role

You are a senior front-end engineer rebuilding a one-person brand identity studio website with entirely fictional branding and copy. Every animation has a trigger, from-state, to-state, duration, delay or stagger where one exists, and an easing curve.

## Goal

Build a long, editorial, black-and-white studio site for Orvessa Studio, a fictional one-person practice run by fictional founder Tomas Lind in the fictional city of Northbridge. The studio sells brand identity systems, websites, and product design to established companies that have outgrown the identity they launched with. The home page must feel like a printed argument that happens to move: a huge two-tone headline, a cycling showreel stage, proof statistics, a manifesto, a client list, three case-study bands, a founder introduction, testimonials, a three-step process, a categorised question-and-answer section, a scroll-driven scrambled-text manifesto, a closing call to action, and a slide-up footer panel. Supporting pages cover a gallery, an about page, a services page, one full case study, a privacy page, and a terms page.

## Rules

- Fictional content only. The studio is Orvessa Studio, the founder is Tomas Lind, and every client, project, person, place, figure, and sentence of copy in this specification is invented. Do not substitute real names or real wording.
- No prices anywhere. There is no shop, no cart, and no checkout. Money appears only as client outcomes written out in words, for example "84 million US dollars raised across the client roster", never as a fee and never with a currency code or symbol.
- Contact is email and a booking panel only. There is no telephone number and no street address; show only the studio name, the fictional city Northbridge, and a region line. The email address is hello@orvessa.example and it must always appear mid-sentence or inside a link label, never as the last token of a sentence.
- All imagery is labelled placeholder boxes: flat rectangles with a centred caption such as "Placeholder — identity board, Velora Systems" and the intended aspect ratio printed in small mono type. Do not hotlink photographs, do not draw faces, and do not imitate a real person's signature; the signature graphic is an abstract looping stroke placeholder.
- One h1 per page. The home h1 is the two-tone headline specified in the hero section; do not duplicate it for mobile, restyle the same element instead.
- Motion values come from the table in section 8A. Where a row says "not recorded", choose a calm default at or under 300ms and say so in a code comment; never invent a precise-looking figure for an unrecorded movement.
- Honour prefers-reduced-motion everywhere, per the fallback column notes after the motion table. Reduced motion is a designed state, not an afterthought: content must be fully visible with no animation running.
- Keyboard and focus states are mandatory: visible focus rings, dialogs that trap focus and close on Escape, accordion buttons with aria-expanded, and carousel controls with descriptive labels.
- Sound is off by default. A mute toggle exists in the interface, starts in the muted pressed state, and no audio plays until a visitor explicitly unmutes and presses play.
- Keep the palette monochrome. Colour enters only inside placeholder boxes, which stay greyscale so the page never gains an accent hue.

# Replica Specification

## §1 Palette and type

Palette, measured values, used exactly as written:

- Paper white: #ffffff, the dominant page background and the text colour on black panels.
- Ink black: #000000, headline emphasis lines, footer panel, buttons, and body text on white.
- Near-black panel: #0d0d0d, showreel stage, dialog surfaces, and the closing call-to-action block.
- Hairline grey: #d9d9d9, rules between sections, table borders, and inactive carousel tracks.
- Wash grey: #f6f6f6, alternating section background and placeholder box fill.
- Headline grey: #cdcdcd, the de-emphasised first lines of the two-tone hero headline and large manifesto text before it resolves.
- Alpha blacks for overlays and secondary text: #000000ed for near-opaque scrims, #000000bf for dialog backdrops, #00000085 for secondary text on white, and #00000057 for captions, counters, and disabled states.
- Transparent black #0000 is used as the resting state of underline and highlight transitions so they can fade in without a colour jump.

Type system. Five families, self-hosted in the original spirit, with free substitutes named so the build never depends on a licence:

- Display sans: Inter Tight, weights 600 and 700, letter-spacing -0.02em to -0.04em, line-height 1.1 to 1.25. Free substitute: Inter with tracking tightened, or Archivo.
- Text sans: Inter, weights 400, 500, and 600, 16px to 18px body, line-height 1.5. Free substitute: system sans stack.
- Editorial serif: Hedvig Letters Serif for manifesto pull-lines and testimonial quotes, 28px to 44px, line-height 1.25. Free substitute: Source Serif 4 or Newsreader.
- Display serif accent: Averia Serif Libre for the oversized section numerals and the closing statement, used sparingly. Free substitute: Zilla Slab.
- Mono: a DM Mono style face for counters such as 1/3, category tabs, clock, booking status, and placeholder captions, 12px to 14px, uppercase where labelled. Free substitute: IBM Plex Mono or ui-monospace.
- A Geist style grotesque appears in interface chrome such as dialog titles; Inter Tight covers it if Geist is unavailable.

Scale and geometry. A fluid unit scales the hero headline with viewport width; the h1 sits lower-left in a full-viewport grid, bold, white at 60 percent opacity in its blended state, final line at full strength. Section headings run 40px to 64px. Radii: 0.25rem chips, 0.35625rem cards, 0.375rem buttons, 0.9375rem and 1.125rem media tiles, 2.6875rem pills, 50 percent cursor badge. Hairlines 1px, gutters 23px to 26px, fixed labels 26px from the left and 32px from the top. The home page is very long, sticky three-column through the middle, ending in a slide-up footer panel.

## §2 Header and navigation

A fixed header overlays the hero in mix-blend-difference white so it inverts over black and white sections alike. Left: the wordmark "Orvessa Studio" in bold 18px, line-height 1.25, tracking -0.02em. Centre or right: text links Home, Services, Gallery, Case Studies, About, and a pill action "Start a conversation". Two mono details sit in the header block: a live clock labelled "Northbridge" showing local time, updating once per second, and a booking status line reading "Booking projects for spring" with the season computed from the current date. Services does not navigate immediately; it opens a right-side dialog titled "Services." listing five numbered rows — Brand Strategy and Visual Identity 01, Website Strategy and Design 02, Product Design 03, Development 04, Motion in Two and Three Dimensions 05 — each row a link, plus a "View all services" link at the foot. Case Studies opens a similar dialog listing Velora Systems 01, Ternfield 02, and Alto Works 03. Gallery and About navigate to their pages. "Start a conversation" opens the booking panel described in the footer section. A fixed side label tracks scroll state, changing left offset per section and fading out when hidden (row 13). A mute toggle starts pressed and muted.

## §3 Hero

The hero is a full-viewport grid, overflow hidden, that plays a two-second intro on load and replays it on reload: the page first shows a blank light-grey screen, then the grid clips open while headline blocks shift horizontally and vertically, a column stretches, and the showreel frame settles. The six coordinated parts and their shared timing are row 1 of the motion table. Headline, one h1, three lines: the first two lines in headline grey #cdcdcd read "You arrived here with a brand that argues against you." and the final line in full ink reads "Picture it arguing for you." Supporting copy in two short paragraphs explains that the company has grown past the identity built when it was half its current size, that quiet losses follow, and that Orvessa rebuilds the brand as one system in three to five weeks. Three statistics sit in a row with a thin progress rule under the active one: "84+ completed projects", "3–5 weeks from kickoff to live", and "100 percent on-time launches"; the progress rule fills over 6000ms linear as the statistic carousel auto-advances. Two actions: a solid pill "Book an intro call" and an outlined pill "Send a message", the latter opening a dialog with Email, Service, Budget, and Message fields and a Send button; the dialog promises a reply within one working day, validates the email shape, and never submits anywhere in this replica — on submit it shows an inline confirmation state. A "Watch the showreel with sound" control opens the showreel stage: a near-black #0d0d0d overlay with a dim layer, rising caption lines, and a call-to-action that fades in; placeholder frames cycle through identity boards, geometric shapes, a dashboard collage, kinetic letterforms, a dot ring, and glitch blocks. The custom cursor is a 42px white circle in mix-blend-difference that follows the pointer; over the booking pill it expands into a circular badge labelled "call". Hero-adjacent contact shows the email address hello@orvessa.example inside a sentence about project enquiries, linking to a compose view in the visitor's mail client with a prefilled subject.

## §4 Manifesto and client list

Below the hero, a manifesto block in large editorial serif states the studio's premise in invented words: years spent inside other people's products taught the founder that a business moves faster than the way it presents itself, each piece looks acceptable alone, and the expensive problem is that nothing looks broken. Words resolve from scrambled glyphs as the block scrolls into view; the per-character opacity ticks behind that effect are row 6 of the motion table. The client list follows under a heading equivalent to "Clients who have raised 84 million US dollars between them", naming six fictional clients: Velora Systems, Ternfield, Alto Works, Miren Health, Cobalt and Pine, and Sable Metrics. Client names also run in a horizontally looping logo strip with a fade mask at both edges, translating continuously over 24000ms linear, duplicated once so the loop is seamless; two such strips exist on the page. A short statement line, set very large, reads "We rebuild the ground the brand stands on." in the display serif accent.

## §5 Case-study bands

Three stacked case-study bands, each a sticky three-column row: index and client name, a paragraph of problem and approach, and result figures, with a placeholder media tile that reveals by clip-path on scroll. Velora Systems, a design practice: the problem is looking identical to every rival studio; results are "420 thousand US dollars generated across six months" and "2 years of continuous support". Ternfield, a network platform: rival brands in its category blur together; results are "9 sub-brands", "1 mark", and "3 weeks". Alto Works, a creator marketplace: the founder needed recognition fast; results are "4 weeks", "300+ creators", and "3 times the return visits". Each band links to a case-study page. A founder introduction follows: a portrait placeholder with previous and next controls and a 1/4 counter that steps through four placeholder frames, beside text stating the founder has designed and built more than eighty brands, websites, and products, and that one pair of hands carries strategy, identity, and build so nothing is lost between specialists.

## §6 Testimonials

A testimonial carousel shows one quote at a time with a mono counter (1/3, 2/3, 3/3) and previous and next controls; next wraps from the last quote back to the first. Three fictional quotes: Priya Anand, founder of Velora Systems, says her own studio still brings Tomas in on client work it cannot afford to get wrong, across more than forty shared projects. Jonas Feld, head of design at Sable Metrics, says there was no single moment where the redesign clicked, it was every screen, deck, and page arriving at the same answer. Ruth Okafor of Alto Works says the brand repaid its cost twice over. Transition timing is not recorded; use a 300ms crossfade as a chosen default.

## §7 Process

Heading: "Three steps. The first one costs nothing." Step 01, "We find what is actually holding you back", a 30-minute free call that audits positioning, identity, and website against the companies the client wants to win. Step 02, "We rebuild it as one system", with three named sub-steps: The words, covering positioning and naming; The look, covering identity, type, and colour; The rules, covering the guidelines that keep the system coherent after handover. Step 03, "People understand it before you explain it", launch support beginning as soon as a week after delivery, inside the same three-to-five-week engagement. Each step is a sticky row with an oversized serif numeral, and a "Watch" control beside the process opens the same showreel stage as the hero. Step rows reveal with the layer-reveal movement in the motion table.

## §8 Questions and answers

Heading: "The things worth asking before you hire anyone." Six category tabs in mono uppercase: General, Scope, Pricing, Progress, Timelines, Legal. General is selected on arrival and shows five questions; the first is open by default. Questions include who Orvessa is and what it does, who the best fit is, whether the founder works alone, how feedback rounds run, and what happens after launch. The answer to the first explains that Orvessa builds brand identity systems — the positioning, the identity, and the rules that hold them together — designed and built by one person. Clicking a question expands it and collapses the previously open one; the answer container animates grid-template-rows and the chevron rotates, both 450ms on the curve in the motion table. Other categories each hold four to six invented questions with short answers; Pricing answers state plainly that fees are not published and the proposal sets the fee, that a deposit and milestone payments apply, that retainers are monthly, and that figures exclude value-added tax. Tab timing is not recorded; crossfade at 200ms as a chosen default.

## §9 Scrambled manifesto and closing call to action

A long scroll-driven manifesto occupies several viewport heights. Two statements resolve character by character from scrambled glyphs as the visitor scrolls: the first argues that every judgement starts before a word is read, in a colour, a weight, the space between two lines; the second observes that most things online now resemble each other, the same gradients and rounded corners, and that sameness is a choice rather than a law. Characters flicker through opacity steps while scrambling; the measured tick durations are row 6 of the motion table, and the scroll linkage itself carries no time value. The closing block on near-black #0d0d0d carries the heading "So let us make you unmistakable." followed by three short lines: it is not about being louder, not more colour or motion or words, it is coherence; and a final line about the ground line that type rests on, nothing rising until that line exists. A single pill action, "Book a call", opens the booking panel. A film-grain canvas overlays the whole page at low opacity, jumping position every 500ms in step-end increments, pointer-events none.

## §10 Footer panel and booking

The footer is a slide-up panel that rises over the closing block at the end of scroll. It contains: navigation (Back to the top, Process, Services, Gallery, About); social links labelled X, LinkedIn, Instagram, and Telegram, each pointing at https://orvessa.example/social as a placeholder destination; the address block "Orvessa Studio, Northbridge" with a region line and no street or postcode; legal links to the privacy and terms pages; contact links for Telegram and the email address hello@orvessa.example shown inside a labelled row; a philosophy paragraph beginning from the belief that perception is more real than reality, rewritten in invented words; the abstract signature stroke placeholder, which draws itself path by path when the panel first appears, with per-path durations and delays in the motion table; and a "Book a call" action. The home footer carries no copyright line. The booking panel is an embedded calendar styled as a third-party widget: host name Tomas Lind, "30 minute meeting", video-call location, a month grid for the current month with unavailable days greyed, a timezone selector defaulting to the visitor's zone, and time slots in the afternoon and evening; selecting a slot shows a confirmation state inside the panel and books nothing. An "Ask an assistant about Orvessa" row links to https://orvessa.example/ask as a placeholder for prefilled assistant prompts.

## §11 Gallery page

The gallery page reuses the header with the tagline "(Brand partner for growing companies)" in parentheses under the wordmark, keeps the same h1 text as the home page, and shows a dense grid of 38 media tiles cycling a repeating set of ten fictional client visuals: Velora Systems, Ternfield, Alto Works, Miren Health, Cobalt and Pine, Sable Metrics, Northloop, Fenwick Labs, Harrow and Grey, and Pellinore. Tiles are placeholder boxes; hover scales the inner placeholder and reveals the client name. Hover timing is not recorded; use the 200ms scale curve as a chosen default. Grid: three columns, then two, then one, 12px gaps.

## §12 About page

The about page h1 reads "ABOUT ORVESSA" in oversized display sans. Copy states that Orvessa is a one-person brand identity studio in Northbridge run by Tomas Lind, followed by four statistics: "12+ years inside products", "84+ projects", "100 percent on-time launches", and "1 million+ people using products built". A line invites booking a free 30-minute intro call and links to https://orvessa.example/intro as a placeholder destination, while every booking button still opens the embedded panel. Each section of this page carries a small "(c) 2026 Orvessa" line, unlike the home footer. The looping client strip from the home page appears here as well, and the founder portrait placeholder carousel is repeated with its counter.

## §13 Services page

The services page h1 reads "Brand systems and websites, designed and built by one team." Five service blocks follow, matching the header dialog: Brand Strategy and Visual Identity with a "3 to 5 weeks" duration note; Website Strategy and Design; Product Design; Development; and Motion in Two and Three Dimensions. Each block has an index numeral, scope copy, a mono deliverables list, and a placeholder tile. The three case-study bands repeat at the foot. No fees appear.

## §14 Case-study page

One full case study for Velora Systems. H1: "Repositioning a design practice for the founders it builds for." A meta table lists Client: Velora Systems; Services: Brand identity, Web design, Development, Motion; Industry: Design practice, emerging technology; Timeline: 2 weeks brand, 1.5 weeks web design, 1 week development. Body sections cover problem, positioning, identity, website, and motion. Results repeat the band figures and add "84 million US dollars raised by clients" and "40+ projects" as outcome lines, explicitly framed as client outcomes rather than prices. A next-case-study link closes the page.

## §15 Privacy and terms pages

Privacy page: h1 "Privacy Policy", a "Last updated" line, and invented sections stating that no advertising trackers run, that privacy-respecting analytics count visits in aggregate, and that data is shared only with the booking provider, messaging and email tools, document-sharing and invoicing tools, accountants, and authorities where required. Terms page: h1 "Terms and Conditions", a "Last updated" line, and fourteen short numbered sections covering scope, proposals, the rule that fees are not published and the proposal sets the fee, deposit and milestone payments, monthly retainers, exclusion of value-added tax, intellectual property transfer on final payment, confidentiality, liability limits, and governing law in the studio's home jurisdiction, all in invented wording. Both pages use a narrow 720px text column, 18px body text, and hairline rules between sections.

## §8A Motion Table

Source labels rank as follows: CDP rendered first, then CSS measured, then JS literal, then live impression. A row marked "not recorded" has no measured value and takes the calm default stated in the rules.

| # | Trigger | Element / property | From → to | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load and reload | Hero grid clip, headline shift-x, shift-y, shift-xy, column stretch-y, showreel frame | Clipped and offset → settled grid | 2000 / delay 300 / stagger 0, six parts together | cubic-bezier(.77,0,.175,1) in the stylesheet; the rendered animation reports linear because the curve lives in keyframes | CDP rendered |
| 2 | Pointer move and hover | Custom cursor circle, transform, width, height | 42px circle following pointer → expanded badge over booking pill | 400 / 0 / 0 | cubic-bezier(0.165,0.84,0.44,1) | CSS measured |
| 3 | Hover on booking pill | Cursor clip-path and badge label opacity, transform | Hidden label → "call" badge visible | clip-path 450; opacity 250–300; transform 350 | cubic-bezier(0.19,1,0.22,1) for clip; ease for opacity; cubic-bezier(0.165,0.84,0.44,1) for transform | CSS measured |
| 4 | Continuous | Film-grain canvas overlay, background position jump | Offset A → offset B, looping | 500 loop / 0 / 0 | step-end | CDP rendered |
| 5 | Auto-advance timer | Statistic progress rule, width | 0 percent → 100 percent, then next statistic | 6000 / 0 / 0 | linear | CDP rendered |
| 6 | Scroll into view, then continuous ticks | Scrambled manifesto characters, opacity per character span | Scrambled glyph at low opacity → resolved character at full opacity | Ticks of 92, 130, 154, 164, 180, 186, 204, 210, and 224 across hundreds of spans; no single duration | ease-out for the 92 and 154 ticks; ease-in for the 180–224 ticks | CDP rendered |
| 7 | Continuous | Client logo strip, transform translate-x | 0 → -50 percent, duplicated strip, looping | 24000 loop / 0 / 0, two strips on the page | linear | CDP rendered |
| 8 | Click question | Answer container grid-template-rows and chevron transform | 0fr and chevron down → 1fr and chevron up, previous answer closes | 450 / 0 / 0 | cubic-bezier(0.165,0.84,0.44,1) | CSS measured |
| 9 | Hover link | Site link opacity, colour, background, padding; arrow width, margin, opacity | Resting → arrow grown into padding | Colour group 250; padding and arrow 450 | cubic-bezier(.19,1,.22,1) for padding and arrow | CSS measured |
| 10 | Scroll into view | Layer reveal clip-path; inner text and icon transform | Clipped layer → open layer | 450 / 0 / 0 | cubic-bezier(.19,1,.22,1) | CSS measured |
| 11 | Showreel stage opens | Stage dim opacity; caption lines transform and opacity; call-to-action opacity and visibility | Dim 0, captions lowered → dim on, captions risen, action visible | Dim 400; captions 1000 with delays 220, 340, 420 and opacity 700 on the same delays; action opacity 300, visibility 0 with delay 300 | cubic-bezier(.22,1,.36,1) dim; cubic-bezier(.19,1,.22,1) captions; ease opacity | CDP rendered |
| 12 | Hover, focus, state change | Utility transitions on buttons, tabs, tiles: colour, opacity, transform | Resting → hover or active state | Base 150, overridden per element to 200, 300, or 500 | cubic-bezier(.4,0,.2,1) default | CSS measured |
| 13 | Scroll section change | Fixed side label left offset and opacity | About offset → steps, questions, then footer offset; hidden state opacity 0 | 500 / delay 300 in footer state / 0 | cubic-bezier(0.19,1,0.22,1) | CDP rendered |
| 14 | Footer panel first appears | Signature stroke paths, stroke-dashoffset | Undrawn → drawn, four paths | Durations 1000, 360, 780, 100 with delays 50, 1120, 1560, 2440 | cubic-bezier(.6,0,.3,1) | CDP rendered |
| 15 | Text reveal in hero-adjacent blocks | Inline spans, max-width | Collapsed span → natural width | 200–220 / 0 / 0 | cubic-bezier(0.165,0.84,0.44,1) | CDP rendered |
| 16 | Toggle and icon state | Sound toggle icon scale; toggle opacity and background | Resting icon → pressed icon | Scale 200; opacity 150–200; background 150 | cubic-bezier(.23,1,.32,1) scale; ease-out opacity | CDP rendered |
| 17 | Mobile load | Mobile hero headline rise | Lowered, transparent → settled | 700 / 0 / 0 | cubic-bezier(.165,.84,.44,1) | CSS measured |
| 18 | Scroll | Hero drift, scroll-linked transform | Start position → drifted position across first viewport height | No time value; scroll range 0 to 100lvh | linear | CSS measured |
| 19 | Scroll into view | Image reveal clip-path and inner image transform | Clipped → open | 1200 / 0 / 0 | cubic-bezier(.19,1,.22,1) | CSS measured |
| 20 | Page navigation | Full-screen wipe clip-path, then target children rise | inset(0 0 100% 0) → inset(0 0 0% 0), wipe exits upward, children y 24 and opacity 0 → settled | Wipe in 550, wipe out 600, children 650 / stagger 70 | Custom curve cubic-bezier(0.77,0,0.175,1) registered as a named ease | JS literal |
| 21 | Hero intro, secondary elements | List items x, opacity, blur; media clip-path; two framed blocks clip-path with inner scale | x -12, opacity 0, blur 5px → settled; clip inset(100% 100% 0% 0%) → open; inner scale 0.82 → 1 | Items 280 / delay 1800 plus 120 per group / stagger 30; media 1200 / delay 1800; frames delay 1900 and 2050 | power2.out items; power3.out media | JS literal |
| 22 | Carousel or panel change | Sliding panels y percent with clip-path | Outgoing y 0 → 100 percent; incoming y -100 percent → 0, overlapping | 500 / stagger 8 per character or row | Named custom ease, value not recorded | JS literal |
| 23 | Draggable showreel card | Drag with scale while dragging; panel resize spring | Resting → scale 1.02 while dragging; size spring settles | Spring stiffness 500, damping 34 for drag; stiffness 420, damping 38 for panel; panel tween 600 | cubic-bezier(.32,.72,0,1) for the 600 tween | JS literal |
| 24 | Scroll-driven manifesto | Word opacity timelines, long fades | Opacity 0 → 1 per word group, then group fades out | Word fade 4000 / stagger 1000 in timeline units; group fade 6000 | none (linear) | JS literal |
| 25 | Click testimonial next or previous | Quote text and attribution | Current quote → next quote, counter updates, wraps 3/3 → 1/3 | not recorded | not recorded | live impression |
| 26 | Click portrait next or previous | Portrait placeholder frame, counter 1/4 → 2/4 | Current frame → next frame | not recorded | not recorded | live impression |
| 27 | Click category tab | Question list filter | Previous category list → new category list | not recorded | not recorded | live impression |
| 28 | Dialog open and close | Services, case-studies, message, and booking dialogs | Closed → open panel | not recorded | not recorded | live impression |

Animation groups, library choice, free alternative, and reduced-motion fallback:

- Group A, hero intro and navigation wipe (rows 1, 17, 20, 21): a GSAP-style timeline with a registered custom ease carries the wipe and secondary hero elements, while the six-part hero grid is pure CSS keyframes. Free alternative: the Web Animations API with the same cubic-bezier values, or CSS keyframes plus a small scroll and load coordinator; GSAP itself is free for this use, and Motion One is a free substitute for the spring work in row 23. Reduced motion: skip the blank grey screen, render the settled grid immediately, no clip, shift, stretch, blur, or wipe; navigation becomes an instant jump.
- Group B, ambient loops (rows 4, 5, 7): CSS keyframes only, no library needed; free alternative is the same CSS, since keyframes are native. Reduced motion: grain overlay removed entirely, logo strip static with the full list visible, statistic progress rule shown full and auto-advance paused with manual controls still working.
- Group C, scramble and scroll text (rows 6, 18, 24): a scroll-linked timeline drives word opacity while per-character spans tick opacity between glyph states. Free alternative: IntersectionObserver plus requestAnimationFrame with the same tick durations, or GSAP ScrollTrigger, which is free. Reduced motion: final text rendered immediately at full opacity, no scrambling, no drift, no scroll linkage.
- Group D, micro-interactions (rows 2, 3, 8, 9, 12, 13, 15, 16): CSS transitions on inline and utility styles; no library required, and the free alternative is the same native CSS. Reduced motion: cursor badge appears without travel or scaling, accordion opens instantly, links change colour only, side label jumps to its offset, spans render at natural width.
- Group E, stage and signature (rows 11, 14, 19, 22): CSS transitions for the stage and image reveals, stroke-dashoffset transitions for the signature. Free alternative: native CSS throughout, with Motion One if spring settling is wanted. Reduced motion: stage opens already dimmed with captions in place, signature shown fully drawn, images unclipped.
- Group F, drag and springs (row 23): a Motion-style spring with the stiffness and damping values in the table. Free alternative: Motion One springs or a hand-rolled spring integrator in requestAnimationFrame. Reduced motion: dragging still works but without the 1.02 scale, and panels resize instantly.
- Group G, unrecorded movements (rows 25–28): chosen defaults at or under 300ms, implemented in CSS. Reduced motion: instant state change with focus management unchanged.

## Responsive

Desktop is the reference layout at 1920px wide: full-viewport hero grid, sticky three-column middle sections, fixed side label, custom cursor, and dialogs anchored to the right edge. Breakpoints at 40rem, 48rem, and 64rem, with an additional wide adjustment at 1728px where gutters and the hero unit stop growing. Below 64rem the three-column rows collapse to two columns and the case-study meta table stacks. Below 48rem, the mobile layout takes over: the hero grid becomes a single column, the headline uses the rise movement in row 17, the fixed side label and custom cursor are removed, hover-only affordances are replaced with always-visible labels, and dialogs become full-screen sheets. At a 390px wide phone viewport the page must not scroll horizontally, the body runs to roughly 15271px tall, and the h1 computes to about 12.6px in its blended mobile presentation because the fluid unit scales down — replicate that small blended headline over the showreel frame rather than enlarging it, while the supporting copy, statistics, and actions below it stay at readable 16px sizes. Statistic row stacks vertically with the progress rule under the active item, testimonial and portrait counters stay mono and tappable at 44px minimum targets, the question tabs wrap to two rows, gallery becomes one column, and the footer panel content stacks with navigation first. Media queries for hover capability gate the cursor and arrow-grow effects to devices with a fine pointer; touch devices never see a stuck hover state.

## What does not exist

- No prices, fee tables, shop, cart, checkout, or payment of any kind.
- No telephone number, no street address, no postcode, and no map.
- No blog, newsletter, search, client login, or gated content.
- No cookie consent dialog; analytics are aggregate and cookieless in spirit.
- No autoplay sound, no background music, and no video with sound until the visitor unmutes and presses play.
- No real photography, real logos, real signatures, or real people; every visual is a labelled placeholder.
- No copyright line in the home footer, although the about page carries one per section.
- No dark-mode toggle; black and white sections are fixed by design.
- No chat widget; the only conversational entries are the message dialog and the booking panel.

## Build

Build a self-contained page set with semantic landmarks and CSS custom properties for palette, fluid unit, gutters, and easings, so each motion value is declared once. Hero intro and ambient loops are CSS keyframes, micro-interactions CSS transitions, wipe and scramble timelines GSAP with ScrollTrigger or the named free alternatives. Dialogs trap focus, close on Escape, and return focus to the opener. Booking and message dialogs are front-end simulations with inline confirmation only. Placeholder boxes carry role img and an aria-label. Every duration traces to a motion-table row or a comment marking a chosen default.

## Verify

- Load the home page: blank light-grey screen, then the six-part hero intro runs once over 2000ms after a 300ms delay; reload and confirm it replays.
- Confirm exactly one h1 on each page and that the home headline shows two grey lines and one ink line.
- Hover the booking pill: the 42px difference-blend cursor expands into the circular call badge; move away and it contracts.
- Watch the statistic progress rule fill over 6000ms and the client strip loop seamlessly at 24000ms; confirm the grain overlay jumps every 500ms and never blocks clicks.
- Open Services and Case Studies dialogs, close each with Escape, and confirm focus returns to the nav link; open the message dialog, submit an invalid then a valid email, and confirm inline states with no network request.
- Step testimonials forward past 3/3 and confirm wrap to 1/3; step portraits from 1/4 to 2/4; open the second question and confirm the first closes with the 450ms grid-rows movement.
- Scroll the scrambled manifesto slowly and confirm characters resolve through short opacity ticks, then reach the footer panel and confirm the signature strokes draw with their staggered delays.
- Switch the operating system to reduced motion and reload: no blank screen, no grain, no looping strip, all text resolved, accordion and dialogs instant, content fully visible.
- Resize to 390px wide: no horizontal scroll, blended headline near 12.6px, readable supporting copy, stacked statistics, one-column gallery, full-screen dialogs.
- Search the finished build for currency symbols, telephone numbers, and real names; there must be none, and the only email address present ends with the placeholder domain used throughout this specification.
