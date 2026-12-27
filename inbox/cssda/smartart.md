---
title: Framewright Studio — Reality Is Only the Rough Cut
sourceUrl: https://smartart.agency/
siteType: Agency & Studio
author: agot
tags: cinematic agency, film and web, brass on black, entry screen, scroll choreography
---
# Framewright Studio — Reality Is Only the Rough Cut

## Role
You are a senior front-end engineer building a one-page marketing site for a fictional independent creative studio working across film, websites, visual communication, and digital strategy. You write semantic HTML, modern CSS with custom properties, and JavaScript using GSAP with ScrollTrigger plus a smooth-scroll library from a public CDN, because the reference page's choreography is built on exactly that stack. You must also describe a free fallback using IntersectionObserver, the Web Animations API, and native scrolling so the page works with no library at all. You do not invent extra pages, case-study detail screens, dashboards, or checkout flows. This is one long homepage behind an entry screen: a wordmark and start button first, then a full-screen film hero, a screen-transition statement, a horizontal-feeling work rail, a services index with a media preview, a portrait block, a journal teaser, a recognition row, a closing call to action with a contact form, and a footer.

## Goal
Recreate the reference page's structure, rhythm, palette, typography, and motion as closely as possible while every brand name, person, place, award, and sentence is fictional. The fictional studio is Framewright Studio, an independent practice making premium websites and cinematic direction for brands, developers, and agencies, from strategy to launch. The page should feel like a film title sequence that learned to scroll: near-black grounds, warm ivory type, one brass accent, huge tight display headlines in uppercase, tiny monospace labels, hairline rules, grain over everything, a custom cursor, and motion that is slow, weighted, and deliberate. Two light sections interrupt the darkness like intertitles. Nothing is playful, rounded, or pastel; if an element looks friendly, it is wrong.

## Rules
- One page only. Menu links, social links, and award links are inert anchors pointing at example addresses such as https://framewright.example/work and never navigate to a real service. The language toggle switches fictional copy locally between two fictional language sets; it loads nothing.
- Every film, photograph, portrait, and poster is a labelled placeholder box: a flat dark or ivory rectangle with a centred caption such as "Placeholder — hero film, slow aerial over a coastline at dusk". The reference page does carry real video, a hero film in three codec variants plus looping strip and gallery films named in its content script, so the placeholders must occupy true 16 by 9 film frames and be captioned as films, but no external media URL, stock footage, or embedded real video is used.
- Copy is fictional and written for Framewright Studio. Do not reuse sentences, award names, dates, or people from any real studio. The page carries no prices; any figure that resembles a price is written in words, never with currency symbols.
- Motion values in the motion table are measured values. Implement them exactly; do not round 380ms to 400ms or swap an easing for a similar one. Rows are labelled by evidence: CDP-rendered values were observed as real browser animation events during capture, CSS-measured values come from stylesheet declarations, and JS-measured values come from script literals in the reference page's own main script. The trust order is CDP first, then CSS, then JS; where CDP and CSS disagree, CDP wins and the difference is noted.
- The entry screen is part of the design, not a loader to apologise for: the page starts locked behind it, and the start button dismisses it and begins the hero choreography. Still, a visitor with JavaScript disabled, or with prefers-reduced-motion, must reach the full content without pressing anything.
- Respect prefers-reduced-motion as the reference does: its stylesheet collapses animation and transition durations to 0.01ms with a single iteration, and its script shortens loader and hero timings. Implement the same: entry screen dismissed instantly, hero type visible at once, grain and cursor still, smooth scrolling off.
- No analytics, no trackers, no form backend, no third-party embeds beyond the animation libraries. The contact form validates locally and shows a fictional success message. The sound toggle flips a fictional local state and label only; no audio file is loaded.

# Replica Specification

## §1 Palette and type
Palette, as CSS custom properties on :root, measured from the reference stylesheet variables:
- --black: #0A0A0A (page ground, entry screen, hero surround)
- --black-2: #080808 (deepest panel tone)
- --graphite: #141310 (raised dark surface)
- --graphite-2: #1B1916 (second raised surface)
- --graphite-3: #201E1A (third raised surface, hover fills)
- --line: #2A2723 (hairlines on dark)
- --line-soft: rgba(242, 240, 234, 0.08) (soft hairlines on dark)
- --ivory: #EDE9E1 (light section ground)
- --ivory-2: #E8E3DA (second light tone)
- --ink: #171613 (text on light)
- --ink-soft: #47443D (secondary text on light)
- --off-white: #F2F0EA (primary text on dark)
- --warm-gray: #8F8A7E (secondary text on dark)
- --warm-gray-dim: #5C584F (quiet labels on dark)
- --brass: #B68F56 (the single accent: wordmark detail, active states, focus)
- --brass-soft: #8A7550 (muted brass)
- --brass-bright: #D1AC74 (brass hover and highlight)
- --brass-ink: #7A5C34 (brass dark enough for light grounds)
- --gray-functional: #A39D8F (functional grey for minor controls)
Brass #B68F56 is used like a title-sequence credit: sparingly, never as a background flood. Light sections use ivory #EDE9E1 with ink #171613; everything else is black, graphite, and off-white.

Type, measured from the reference stylesheet:
- Display and body sans: "DM Sans" with the system stack behind it. The display variable points at the same family; there is no separate serif.
- Monospace labels: "IBM Plex Mono" with ui-monospace behind it, used for eyebrows, numbers, tags, and the sound toggle, mostly between 0.62rem and 0.78rem, uppercase, letterspaced.
- Hero headline: clamp(2.6rem, 8vw, 7.4rem), weight 500, line-height 1.05, letter-spacing -0.02em, colour #F2F0EA, uppercase, two stacked lines each masked by an overflow-hidden line wrapper.
- Section headlines: clamp(1.7rem, 4.2vw, 3.9rem). Major display words: clamp(2.6rem, 6.4vw, 5.2rem). At very wide viewports the clamps re-base to clamp(7.4rem, 6vw, 8.6rem), clamp(3.9rem, 3.2vw, 4.6rem), and clamp(5.2rem, 4vw, 6rem) respectively; implement both tiers.
- Layout: content maximum clamp(1400px, 92vw, 1680px), a twelve-column mental grid, gutters clamp(20px, 4.4vw, 64px). Body copy near 1rem; supporting copy 0.85rem to 0.95rem; nothing readable below 0.62rem except mono labels.

## §2 Entry screen, cursor, grain, sound toggle
The body starts locked, scroll disabled, behind a fixed entry screen on #0A0A0A. Centred: a thin loader line whose fill grows, the FRAMEWRIGHT wordmark in large uppercase off-white with a sweeping highlight passing across it (motion row 2), a hairline, and a start control that fades and rises in when loading completes (row 3). The start button is text only, uppercase mono, bordered, its colour and border colour transitioning over 350ms on hover (row 4). Pressing it runs the dismissal timeline (row 5) and unlocks scroll. A custom cursor, a narrow ring following the pointer, grows and shrinks over interactive elements with 300ms transitions on width, height, background, and opacity, and carries a text label that fades over 250ms (rows 6 and 7); hide it entirely on coarse pointers. A grain overlay sits above the page at very low opacity, barely visible, and is absent until the page marks itself grain-ready so the first screen is never held up by it. A fixed sound toggle, bottom corner, shows a dot and the label "SOUND OFF"; toggling flips the dot background over 300ms and the label to "SOUND ON" (row 8). It controls no real audio in this replica.

## §3 Header and menu
Fixed header: FRAMEWRIGHT wordmark left, a two-line menu trigger right. The trigger lines transition transform over 400ms and opacity over 300ms into a close mark (row 9). Opening slides a full-height menu panel in over 700ms while a backdrop fades over 600ms (rows 10 and 11). The panel holds a large uppercase link list, each link colour transitioning over 300ms on hover (row 12), and a footer row inside the panel: a two-option language toggle, an email anchor reading hello@framewright.example placed mid-line so it never ends a sentence, and two social anchors, all pointing at example addresses. Menu items are fictional: Work, Studio, Journal, Contact. Closing reverses panel and backdrop with the same durations. Escape closes the menu and returns focus to the trigger; aria-expanded and aria-hidden track state honestly.

## §4 Hero
Full-viewport film frame: a 16 by 9 placeholder captioned "Placeholder — hero film, slow cinematic movement, muted, looping", with a dark overlay so type stays legible. The film area itself is revealed by a clip-path opening from inset(50% 0 50% 0) to inset(0% 0 0% 0) over 1600ms with power3.inOut (row 13, JS-measured). Headline, two masked lines: "REALITY WAS ONLY" and "THE FIRST DRAFT", each line rising 34px and fading in over 1100ms with power4.out, staggered 120ms, the whole timeline delayed 550ms after entry dismissal (row 14). Sub-copy beneath: "Premium websites and cinematic direction for brands, developers, and agencies — from strategy to launch.", rising 22px over 1100ms at the 450ms position of the same timeline (row 15). A scroll cue, hairline plus the mono word "Scroll", fades in over 800ms at the 750ms position (row 16). No buttons in the hero, no badge, no client logos.

## §5 Screen transition and editorial columns
A statement section on black: a two-line headline at section size, "THE SCREEN IS NOT" and "THE END OF IT", each line sliding in from x -55px with opacity over 1000ms, power4.out, triggered when the line reaches 85% of the viewport height (row 17, JS-measured). Beside or beneath it, a wide film strip placeholder, captioned as a looping film, revealed by a clip-path transition over 1400ms with cubic-bezier(0.16, 1, 0.3, 1) when it enters (row 18, CDP-rendered), with a compact sound label whose opacity, colour, and border colour transition over 300ms (row 19). Two editorial columns follow: a mono label "FRAMEWRIGHT STUDIO" over a sentence describing an independent practice across film, web, visual communication, and digital strategy; and a mono label "BUILT AROUND" over "Direction, technology, visual craft, and hands-on execution." Each column fades and rises 18px over 900ms, power2.out, delayed by its index times 100ms, triggered at 88% viewport height (row 20, JS-measured).

## §6 Work rail
A mono tag "FILM — WEB — VISUAL" over a hairline rail whose fill scales across over 1100ms with cubic-bezier(0.16, 1, 0.3, 1) (row 21). Below, a horizontally travelling track of work pieces driven by scroll with a linear, no-easing scrub (row 22, JS-measured ease "none"). One piece is a gallery: a grid of four film-cell placeholders, each captioned with a fictional project title, the cell media scaling and filtering over 600ms and 380ms respectively on hover (row 23). Other pieces are single film placeholders with mono tags; the active piece transitions transform and filter over 380ms with cubic-bezier(0.16, 1, 0.3, 1), and each piece carries a compact sound label fading over 300ms (rows 24 and 25, CDP-rendered repeatedly during scroll capture). A work-stage variant scales its media over 600ms and filters over 400ms, both cubic-bezier(0.65, 0, 0.15, 1) (row 26). All project titles are fictional; no real client, festival, or campaign is named.

## §7 Services, portrait, journal, recognition, closing, footer
Services: a display headline of four words, "FILM", "VISUAL", "WEBSITES", "STRATEGY", set as major display type, then a list of service rows. Each row carries a mono number, a name, and a short line; rows transition opacity over 400ms as the active row is emphasised and the rest dim (row 27, CDP-rendered), numbers transition colour over 300ms (row 28), and a preview stage beside the list crossfades over 500ms while its media transitions opacity over 280ms and transform over 500ms with cubic-bezier(0.16, 1, 0.3, 1) (row 29). Four fictional services matching the four display words, each described in one sentence, no prices. Portrait block: a headline "FRAMEWRIGHT" over "IN PERSON", lines rising 28px over 1000ms, power4.out, delayed 150ms (row 30, JS-measured), beside a portrait placeholder whose image transitions opacity over 800ms and transform over 700ms (row 31); caption it as a founder portrait placeholder and name a fictional founder, "Founder and Creative Director — Mara Venn". Journal teaser on ivory: rows with titles whose colour transitions over 300ms on hover (row 32), three fictional article titles, no dates copied from anywhere. Recognition on ivory: three award blocks with fictional awarding bodies, fictional categories, and fictional dates, each with a "View award" example link; proof labels transition colour over 400ms (row 33), and a note reads "Three independent international recognitions." Closing: a two-part reveal where upper and lower panels travel to rest over 650ms each with linear easing, shades fade over 90ms at the 650ms position, and the call to action, "MAKE THE NEXT FRAME" with a "START A PROJECT" link, appears at the 850ms position rising 24px over 150ms, power3.out (row 34, JS-measured). Contact form fields carry an underline that grows to full width over 450ms with cubic-bezier(0.16, 1, 0.3, 1) on focus (row 35); the submit button transitions border colour and colour over 300ms (row 36). Footer on black: wordmark, copyright line with a fictional year, the three recognition lines repeated at minor size with 400ms colour transitions (row 37), and a person row whose arrow slides over 400ms on hover (row 38).

## §8A Motion Table
Evidence labels: CDP-rendered beats CSS-measured beats JS-measured. Capture ran load, scroll, start-button and menu interaction, hover, and media-blocked variants; the media-blocked interaction variant produced 93 events and the load variant 19. Entry-screen loader events are listed for completeness but the genuine count below excludes loader, sweep, and dismissal artefacts. Easing variables: --ease is cubic-bezier(0.65, 0, 0.15, 1) and --ease-out is cubic-bezier(0.16, 1, 0.3, 1), both CSS-measured and confirmed in CDP events.
| # | Element and trigger | Property, from to | Duration, delay, stagger | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Loader fill, page load | width to 70% | 600ms, delay 0ms | power2.out | JS-measured; loader, excluded from genuine count |
| 2 | Entry wordmark sweep, load | highlight sweep across wordmark | 1600ms, delay 500ms, once, both fill | ease-out declared, rendered linear | CDP-rendered; loader artefact, excluded |
| 3 | Start control, load complete | opacity and transform rise in | 800ms, delay 0ms | cubic-bezier(0.65, 0, 0.15, 1) | CDP-rendered |
| 4 | Start button, hover | colour and border colour | 350ms, delay 0ms | cubic-bezier(0.65, 0, 0.15, 1) | CDP-rendered |
| 5 | Entry dismissal, start pressed | lines scaleX to 0 over 600ms stagger 50ms; wordmark and start fade 500ms at 50ms; screen fade 500ms at 350ms; screen opacity and visibility 900ms | 500ms to 900ms | power3.inOut lines; cubic-bezier(0.65, 0, 0.15, 1) screen | JS-measured plus CDP-rendered; excluded from genuine count |
| 6 | Custom cursor, hover states | width, height, background, opacity | 300ms, delay 0ms | cubic-bezier(0.65, 0, 0.15, 1) | CDP-rendered |
| 7 | Cursor label, show and hide | opacity | 250ms, delay 0ms | cubic-bezier(0.65, 0, 0.15, 1) | CSS-measured |
| 8 | Sound toggle dot, press | background colour | 300ms, delay 0ms | cubic-bezier(0.65, 0, 0.15, 1) | CDP-rendered |
| 9 | Menu trigger lines, open and close | transform 400ms, opacity 300ms | 400ms and 300ms | cubic-bezier(0.65, 0, 0.15, 1) | CSS-measured |
| 10 | Menu panel, open and close | transform slide | 700ms, delay 0ms | cubic-bezier(0.65, 0, 0.15, 1) | CDP-rendered |
| 11 | Menu backdrop, open and close | opacity | 600ms, delay 0ms | cubic-bezier(0.65, 0, 0.15, 1) | CDP-rendered |
| 12 | Menu link, hover | colour | 300ms, delay 0ms | cubic-bezier(0.65, 0, 0.15, 1) | CSS-measured |
| 13 | Hero film frame, entry dismissed | clip-path inset(50% 0 50% 0) to inset(0% 0 0% 0) | 1600ms | power3.inOut | JS-measured |
| 14 | Hero headline lines, entry dismissed | y 34px and opacity 0 to rest, two lines | 1100ms, timeline delay 550ms, stagger 120ms | power4.out | JS-measured |
| 15 | Hero sub-copy, same timeline | y 22px and opacity 0 to rest | 1100ms at 450ms position | power4.out | JS-measured |
| 16 | Scroll cue, same timeline | opacity 0 to 1 | 800ms at 750ms position | power4.out | JS-measured |
| 17 | Statement headline lines, scroll to 85% | x -55px and opacity 0 to rest | 1000ms | power4.out | JS-measured |
| 18 | Film strip, scroll into view | clip-path reveal | 1400ms, delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP-rendered |
| 19 | Strip sound label, hover | opacity, colour, border colour | 300ms | cubic-bezier(0.65, 0, 0.15, 1) | CSS-measured |
| 20 | Editorial columns, scroll to 88% | autoAlpha 0 and y 18px to rest | 900ms, delay index times 100ms | power2.out | JS-measured |
| 21 | Work rail fill, scroll | transform scale across | 1100ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP-rendered |
| 22 | Work track travel, scroll scrub | horizontal translation tied to scroll | scrubbed, no fixed duration | none, linear | JS-measured |
| 23 | Gallery cell media, hover | transform 600ms, filter 380ms | 600ms and 380ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS-measured |
| 24 | Work piece active state, scroll | transform and filter | 380ms, delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP-rendered, repeated |
| 25 | Piece sound label, hover and active | opacity | 300ms | cubic-bezier(0.65, 0, 0.15, 1) | CDP-rendered |
| 26 | Work stage media, hover | transform 600ms, filter 400ms | 600ms and 400ms | cubic-bezier(0.65, 0, 0.15, 1) | CSS-measured |
| 27 | Service rows, active emphasis | opacity dim and restore | 400ms, delay 0ms | cubic-bezier(0.65, 0, 0.15, 1) | CDP-rendered, repeated |
| 28 | Service number, active | colour | 300ms | cubic-bezier(0.65, 0, 0.15, 1) | CDP-rendered |
| 29 | Services preview, row change | stage opacity 500ms; media opacity 280ms, transform 500ms | 500ms, 280ms, 500ms | cubic-bezier(0.65, 0, 0.15, 1) stage and media opacity; cubic-bezier(0.16, 1, 0.3, 1) media transform | CDP-rendered plus CSS-measured |
| 30 | Portrait headline lines, scroll | y 28px and opacity 0 to rest | 1000ms, delay 150ms | power4.out | JS-measured |
| 31 | Portrait image, scroll and hover | opacity 800ms, transform 700ms | 800ms and 700ms | cubic-bezier(0.65, 0, 0.15, 1) | CSS-measured |
| 32 | Journal row title, hover | colour | 300ms | cubic-bezier(0.65, 0, 0.15, 1) | CDP-rendered |
| 33 | Award proof label, hover | colour | 400ms | cubic-bezier(0.65, 0, 0.15, 1) | CSS-measured |
| 34 | Closing reveal, scroll | panels travel 650ms linear; shades 90ms at 650ms; call to action rise 24px, 150ms, at 850ms | 650ms, 90ms, 150ms | none panels; power3.out call to action | JS-measured |
| 35 | Form field underline, focus | width 0 to full | 450ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS-measured |
| 36 | Form submit, hover | border colour and colour | 300ms | cubic-bezier(0.65, 0, 0.15, 1) | CSS-measured |
| 37 | Footer award lines, hover | opacity and colour 300ms; link colour 400ms | 300ms and 400ms | cubic-bezier(0.65, 0, 0.15, 1) | CSS-measured |
| 38 | Footer person arrow, hover | transform slide; link colour 400ms | 400ms | cubic-bezier(0.65, 0, 0.15, 1) | CSS-measured |
Filled rows: 37 of 38 carry a measured duration; row 22 is a scroll scrub with linear easing and no fixed duration, so it stays unfilled by the duration rule while remaining fully specified. Genuine CDP events excluding entry loader, sweep, and dismissal artefacts: the load variant alone produced work-piece, film-strip, service, and preview transitions, and the interaction variant added menu panel, backdrop, cursor, sound dot, journal title, and service-row events, so the genuine count is comfortably above zero across both variants. Library: GSAP with ScrollTrigger and a smooth-scroll library, matching the reference; free alternative: IntersectionObserver to trigger the same reveals, Web Animations API with the same durations and cubic-bezier curves, and native scrolling with the work track translated from scroll position. Reduced motion: durations collapse to 0.01ms in CSS, script timings shorten as the reference script does, the entry screen never locks scroll, and all type is visible immediately.

## Responsive
Measured breakpoints: 1800px for the wide type tier, 901px and 900px as the main divide, 800px, 641px and 640px, and 560px, plus a hover-none and coarse-pointer query that removes the custom cursor. At and below 900px the editorial columns stack, the services preview moves beneath the list or is replaced by inline media, the work rail pieces widen, and menu type steps down. Mobile capture at 390 by 844 rendered the h1 at 41.6px, matching the clamp floor of 2.6rem, with no horizontal overflow and a body height of 9489px; match that: headline wrapping inside its masked lines, no sideways scroll, entry wordmark and start button centred and reachable, sound toggle clear of the menu trigger. The hero film placeholder keeps its 16 by 9 frame and crops by object-fit rules rather than distorting. Touch targets for menu trigger, start button, and sound toggle stay at least 44px.

## What does not exist
No pricing, packages, or rate card. No case-study detail pages, client list, testimonial carousel, team grid beyond the single portrait block, blog index beyond the journal teaser rows, newsletter form, cookie banner, messaging widget, search, or account area. No light mode toggle; the two ivory sections are fixed intertitles, not a theme. No real audio, no real video file, no real award, person, or client. No preloader percentage counter; the entry screen is a wordmark, a line, and a start button only. If a component is not named in this specification, it does not exist on the page.

## Build
Build one static page: entry screen, cursor, grain, sound toggle, header, menu panel and backdrop, then main with hero, screen transition, work rail, services, portrait, journal, recognition, closing, and footer. Use CSS custom properties from section 1, the two easing variables everywhere, and GSAP with ScrollTrigger plus smooth scrolling for rows 13 to 17, 20, 22, 30, and 34, with CSS transitions for the rest. Content for services, work pieces, journal rows, and awards lives in one script manifest object, mirroring the reference structure, so copy can change without touching markup. All links point at https://framewright.example/ paths, for example https://framewright.example/journal in the menu list, never at a real domain. All media are labelled placeholder boxes in film frames. Fonts: DM Sans and IBM Plex Mono from a public font CDN with system fallbacks. The no-library fallback must still dismiss the entry screen, reveal every section, and open the menu.

## Verify
Check each item before calling the page done. One: every hex in section 1 appears verbatim, brass stays an accent, and ivory appears only in the journal and recognition sections. Two: load the page and confirm the locked entry screen, the 1600ms sweep with 500ms delay, the 800ms start-control rise, and dismissal on start with scroll unlocking. Three: confirm the hero sequence timings, 550ms timeline delay, 1100ms lines staggered 120ms, sub-copy at 450ms, scroll cue at 750ms, film clip opening over 1600ms. Four: scroll the full page and confirm the 1400ms film-strip reveal, 1100ms rail fill, 380ms work-piece transitions, 400ms service-row dimming, and the closing reveal positions. Five: open and close the menu and confirm 700ms panel and 600ms backdrop; hover links, rows, and labels for the 300ms and 400ms colour transitions. Six: resize through 1800px, 900px, 640px, and 560px, and confirm no overflow at 390px with the h1 near 41.6px and no custom cursor on coarse pointers. Seven: enable prefers-reduced-motion and confirm instant entry dismissal and fully visible content; disable JavaScript and confirm the same. Eight: search the finished file for any real studio, person, award, or domain other than the example addresses, for currency symbols, and for any placeholder left unlabelled. Caveats to carry honestly: hero and several scroll reveals are JS-measured from script literals rather than CDP-rendered, because GSAP-driven transforms do not surface as CSS animation events; the work-track scrub has no fixed duration; and media-blocked capture means film playback behaviour itself was not observed, only the frames and transitions around it.
