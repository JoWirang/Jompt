---
title: Qivanta Systems
sourceUrl: https://weevolveit.com/
siteType: Agency & Studio
author: agot
tags: tech agency, dotted globe, horizontal method, diagnostics, dark interface
---
# Qivanta Systems

## Role
You are a senior front-end engineer and motion designer building a single-page marketing site for Qivanta Systems, a fictional technology agency that diagnoses and rebuilds business systems. Build the page as a polished, production-ready front end with semantic landmarks, keyboard-operable controls, visible focus states, and no dependency on real photography. Every person, company, place, review, statistic, and contact detail in this specification is invented for the build.

## Goal
Recreate the structure, rhythm, and interaction logic of a dark, data-rich agency homepage: an intro counter, a hero with a slowly rotating dotted globe, proof counters, an auto-advancing review carousel, a pinned horizontal five-step method rail, a floating friction-chip field with a full-screen name-capture takeover, a cure-card grid, a two-step plan, and a dense footer with city clocks. The result should feel diagnostic rather than decorative: dotted fields, star accents, spark trails, precise counters, and one hot accent colour carry the visual identity.

## Rules
- Use exactly one H1. Keep heading order logical through every section.
- Fictionalize everything. Contact links use the reserved example domain in mid-sentence positions, for example write to hello@qivanta.example for a first conversation, and never end a sentence directly after that address.
- Do not show currency symbols or currency codes anywhere. Pricing, where mentioned, is described in words only.
- Use labelled media placeholders and CSS or canvas-generated dotted graphics instead of photographs of people or real logos.
- Never invent a timing. Motion values in the motion table are labelled by source; anything marked not recorded must be implemented as a simple state change without a claimed measured duration, or omitted.
- Respect reduced-motion preferences globally: disable looping animation, reveal content immediately, and replace the horizontal rail with a normal vertical stack.
- Forms are demonstrative only. Do not submit, store, or transmit any entered value.
- Keep interactive targets at least 44px tall, preserve focus inside the takeover while it is open, and return focus to the chip that opened it on cancel.

# Replica Specification

## §1 Palette and type
Measured accent token: `--color-accent: #e4007c`. Build tokens around it: page background `#08080d`, raised panel `#101018`, panel edge `#23232f`, primary text `#f4f2f7`, muted text `#a7a3b5`, faint dotted field `#2c2c3a`, success pulse `#e4007c`, and inverse text `#ffffff`. The accent is used sparingly: pulse rings, active progress letters, key underlines, star glyphs, and the primary call to action. Avoid gradients as a substitute for layout; a soft radial candle glow behind selected cards is the only permitted glow effect.

Typography: a geometric display sans for headings at weight 800, tight letter spacing near -0.03em, line height 0.98 to 1.05; a neutral text sans for body copy at 16px to 18px with line height 1.55; a mono or tabular treatment for counters, clocks, percentages, and step numbers. Hero H1 scales from about 54px on a 390px phone viewport (rendered mobile measurement) to a large desktop display size near 96px. Eyebrow labels are 11px to 12px, uppercase, letter spacing 0.18em. Buttons are uppercase, 13px, weight 700, letter spacing 0.08em, pill or softly rounded rectangles with 16px to 20px vertical padding.

Layout rhythm: maximum content width near 1280px, side padding 24px on mobile and 48px to 72px on desktop, section spacing 96px to 160px. Cards use 20px to 28px radii, 1px borders in `#23232f`, and panel fill `#101018`. Dotted backgrounds are generated with a radial-gradient dot grid at roughly 22px spacing and low opacity, masked toward section edges.

## §2 Header and intro loader
On first load and on reload, show an intro loader before the hero settles: a percentage counter running from 000 percent to 100 percent, with the five method words cycling in sequence — Discover, Diagnose, Design, Deliver, Evolve. This loader was observed live on every load; its duration is not recorded, so implement it as a brief, skippable overlay and do not claim a measured timing. Under reduced motion, skip the loader entirely and show the hero immediately. Scroll returns to the top after reload.

The sticky header carries the fictional Qivanta Systems wordmark on the left, navigation links for Services, Method, Case Studies, Free Tools, More, Contact, and Search, and a compact progress indicator that appears while scrolling through the method rail: five letters separated by dashes, spelling the initials of the five steps, with the active letter in `#e4007c` and the full step names beneath or beside it. Hovering or focusing Free Tools opens a mega-menu panel headed as a free site-testing offer with three cards: Business Diagnosis, Visibility Check, and Free Speed Check, each described as free with no signup. Search opens an inline search field in the header. Keep the header legible over both dark hero and lighter panel sections with a translucent dark backdrop and blur.

## §3 Hero
Hero composition: left column copy, right column a dotted globe. Above the H1 sits a small pill reading ONLINE with a pulsing accent dot and a fictional city name. The single H1 reads: Your systems partner. Rebuilt. Supporting copy states, in invented wording, that there is no hype, no template, and no vanity metric, and that the agency diagnoses and rebuilds the systems a business runs on. Two calls to action follow: GET YOUR DIAGNOSIS as the filled accent button and OUR METHOD as an outlined button. A small award-style badge sits at the lower left of the hero as a labelled placeholder, not a real award logo.

The globe is a sphere of dots with continent-like density variation, rotating very slowly so that a two-second comparison shows only slight continental drift; live pixel sampling found about 3.01 percent of sampled pixels changed over roughly two seconds, concentrated on the globe, while text and background stayed still. Its rotation period is not recorded. Implement it on canvas with points projected from a sphere, pausing when off-screen and rendering a static dotted sphere under reduced motion. Do not use a photographic earth texture.

Below the calls to action, four counters in a row: 6 plus countries served, 2.5 times average revenue growth, 100 percent projects delivered, and 96 percent client retention. Present these as fictional proof figures with tabular numerals and small star or spark accents. A spark trail runs near the stats, with a travelling head point; its measured animation is listed in the motion table.

## §4 Reviews carousel
Section heading in invented copy: Loved by teams across three continents and beyond. Show an average score of 4.9 from 15 plus reviews. Four review slides rotate automatically; each slide shows a five-star row, a short invented quotation about an operational problem solved, a fictional reviewer name, a role such as Chief Executive, and an industry such as Logistics, Retail, Hardware Distribution, or Industrial Automation. Provide previous and next controls plus slide indicators, pause auto-advance on hover, focus, and reduced motion, and keep the active slide announced politely to assistive technology.

Behind or around the slides, an orbit treatment may carry review cards along a slow circular path with a fading parabola variant. Measured stylesheet values for that orbit system exist, but the orbit movement itself was not isolated live, so treat those rows in the motion table as measured-but-unconfirmed and keep the carousel fully usable without the orbit layer. Never let orbiting cards capture pointer events meant for controls.

## §5 Method rail — pinned horizontal scroll
Heading: What is your next move? The section pins while vertical scrolling translates a horizontal rail through five panels: 01 Discover, 02 Diagnose, 03 Design, 04 Deliver, 05 Evolve. Each panel contains a large step number, the step name, two or three sentences of invented explanatory copy, a labelled media placeholder panel with dotted texture, and a short deliverables list. The header progress indicator updates the active initial as panels pass. Scroll behaviour: the rail moves only while the section is pinned, then releases cleanly into the next section without scroll-jacking beyond the pin. Provide a visible progress track under the rail. On touch devices and under reduced motion, replace pinning with a horizontally swipeable snap row or a vertical stack, keeping all five steps reachable by keyboard.

Panel content guidance: Discover maps current tools and pain points; Diagnose quantifies cost, delay, and risk; Design prototypes the replacement workflow; Deliver builds, migrates, and trains; Evolve measures, tunes, and extends. Keep copy concrete and operational, naming artefacts such as process maps, data audits, prototypes, migration plans, and quarterly reviews.

## §6 Friction field and takeover
Heading: What is slowing you down? Over a dotted field, nine floating chips carry invented first-person business pains with small count badges: my site keeps slowing down 28, my ads do not bring clients 22, my website crashed again 9, my team cannot close deals 14, my business is not growing with its count left as a dash because that badge was not legible during observation, my team is not productive 11, I cannot control inventory 7, I run everything on spreadsheets 19, my leads disappear 13, and my support team is drowning 8. A line beneath reports a live-feeling total of frictions diagnosed; the observed total changed between visits, so render it as a plausible fictional counter and do not hard-code a claim of real data. Chips drift gently; drift timing is not recorded, so keep movement subtle, transform-only, and disabled under reduced motion.

Below the chips, a text field invites the visitor to describe their own business pain. Its placeholder auto-types rotating friction phrases, observed mid-phrase during capture; typing cadence is not recorded. The submit button stays disabled until text is entered, and submitting does nothing beyond a demonstrative acknowledgement. Clicking any chip opens a full-screen takeover repeating that pain, reassuring the visitor that others reported the same problem recently using the chip count, then asking for a first name before showing what works. The takeover has a name field, a submit button disabled until text is entered, and a clear Cancel control that closes it and returns focus to the chip. Trap focus while open and close on Escape.

A short bridge section follows: Not sure where to start? with a single TALK TO US button. Keep it visually quiet so the friction field remains the memorable moment.

## §7 Cure cards and two-step plan
Heading: The cure for every friction. Five cards, each with a bold invented statement, one supporting sentence, and a text link: your website is not the problem, your business system is, linking to the diagnosis; technology is not the goal, results are, linking to the method; do not wait for the crash, linking to contact; automation will not replace your team, it will make them faster, linking to services; growth is not luck, it is a system, linking to growth services. Cards lift on hover with the measured card-lift transition in the motion table, and selected cards carry the breathing candle glow behind them.

Next, a section headed And every business is different presents a two-step plan. Step 1: start with a diagnosis, described as a sixty-second business diagnosis with no email required. Step 2: talk to us, with a response promised within twenty-four hours. Number the steps large, keep the copy short, and end with one primary button. A cookie consent banner may appear on first visit with Reject and Accept controls; choosing Reject dismisses it and the choice persists across reload. Implement consent storage locally and never block content behind it.

## §8 Footer
The footer opens with the wordmark and navigation columns: Services with twelve invented service links spanning automation agents, cloud migration, custom software, data and analytics, operations systems, connected devices, commerce, web design, web applications, mobile development, business intelligence, and search visibility; Company with About, Case Studies, Journal, Reviews, Business Diagnosis, Visibility Check, and Free Speed Check; Contact with a fictional email written mid-sentence, for example reach hello@qivanta.example for new work, plus a messaging link labelled without a real number; and Social with five labelled placeholder icon links. Three city clocks show fictional office cities with live local times in tabular numerals. A language selector offers five language codes. The closing line carries a fictional copyright notice and the tagline. A footer phrase accent changes colour on hover using the measured footer transition, and link underlines sweep in using the measured link-sweep transition.

## §8A Motion Table
Source order: CDP rendered first, then CSS measured, then JS literal, then live impression. Where CDP and the stylesheet disagree on easing for looping keyframe animations, the CDP rendered value is listed first and the stylesheet declaration is noted. Unobserved or unmeasured movement is marked not recorded; do not invent a duration for it.

| Movement | Trigger | Element and property | From to | Duration | Delay or stagger | Easing | Source |
|---|---|---|---|---|---|---|---|
| Star twinkle | Always on | Small star glyphs, opacity and scale | Dim to bright loop | 6000ms | 0ms | linear rendered; ease-in-out declared | CDP rendered, 9 events; CSS measured |
| Card candle glow | Always on | Card pseudo-element glow, opacity | Soft to stronger loop | 8000ms | 0ms | linear rendered; ease-in-out declared | CDP rendered, 6 events; CSS measured |
| Stats spark trail head | Always on | Spark head point along trail | Start to end loop, mirrored copy offset | 12000ms | 0ms and -6000ms mirror | linear | CDP rendered; CSS measured |
| Stats star twinkle | Always on | Stats star glyph | Dim to bright loop | 2400ms | 0ms | linear rendered; ease-in-out declared | CDP rendered; CSS measured |
| Pulse ring | Always on | Online dot ring, scale and opacity | Tight ring to expanded fade | 1500ms | 0ms | linear rendered; cubic-bezier(0,0,.2,1) declared | CDP rendered; CSS measured |
| Arrow swap | Hover or focus | Arrow inside link, transform | Resting arrow to swapped arrow | 200ms | 0ms | cubic-bezier(.16,1,.3,1) | CSS measured |
| Link sweep underline | Hover or focus | Link underline pseudo-element, transform | ScaleX 0 to ScaleX 1 | 250ms | 0ms | cubic-bezier(.16,1,.3,1) | CSS measured |
| Card lift | Hover | Cure and service cards, transform, border, background, shadow | Resting to lifted | 340ms | 0ms | cubic-bezier(.16,1,.3,1) | CSS measured |
| Footer phrase accent | Hover | Footer phrase, colour | Muted to accent | 320ms | 0ms | Not stated | CSS measured |
| Base colour, opacity, shadow, transform utilities | State change | Interactive elements | Resting to hover or active state | 150ms | 0ms | cubic-bezier(.4,0,.2,1) | CSS measured |
| Duration utility overrides | State change | Elements carrying longer utility durations | Resting to state | 200ms, 300ms, 500ms, 700ms | 0ms | cubic-bezier(.4,0,.2,1) | CSS measured |
| Multi-property duration list | State change | Composite interactive element | Resting to state | 250ms, 250ms, 140ms | 0ms | Site custom ease family | CSS measured |
| Inline-styled element fade and move | State change | Inline-styled homepage element, opacity then transform | Hidden offset to visible rest | 250ms opacity; 350ms transform | 0ms | ease-out; cubic-bezier(.16,1,.3,1) | CSS measured |
| Review orbit | Always on | Review orbit slots | Circular path loop | 80000ms | Negative offset observed in family | linear | CSS measured only; orbit not isolated live |
| Review parabola | Always on | Parabola orbit anchors | Arc path loop | 32000ms | 0ms | linear family | CSS measured only; orbit not isolated live |
| Page crossfade | Route change | Page transition pseudo-elements | Old page out, new page in | 300ms out; 450ms in | 0ms | cubic-bezier(.55,.055,.675,.19) out; cubic-bezier(.16,1,.3,1) in | CSS measured; navigation observed live |
| Intro loader counter | Load and reload | Percentage and method words | 000 percent to 100 percent | Not recorded | Not recorded | Not recorded | Live observation |
| Dotted globe rotation | Always on | Canvas dotted sphere | Slow continuous rotation | Not recorded | 0ms | Not recorded | Live observation and pixel sampling |
| Method rail horizontal travel | Scroll while pinned | Five-panel rail, transform | Discover panel to Evolve panel | Scroll-linked | Not applicable | Scroll-linked | Live observation |
| Friction chip drift | Always on | Nine chips, transform | Gentle float | Not recorded | Not recorded | Not recorded | Live observation |
| Auto-typing placeholder | Idle in friction field | Placeholder text | Phrase typed, held, replaced | Not recorded | Not recorded | Not recorded | Live observation |
| Service and diagnosis enter animations | Sub-page entry | Service cards and diagnosis steps | Offset fade to rest | 450ms to 800ms range by component | 0ms | cubic-bezier(.16,1,.3,1) | CSS measured; not homepage movement |
| Underline loop | Always on | Looping underline element | Draw and retract | 2800ms | 0ms | ease-in-out | CSS measured; not isolated live |

Reduced-motion fallback: the measured stylesheet contains a substantial reduced-motion branch. Under that preference, looping animations stop, transitions are removed, reveal elements are forced to full opacity, the page crossfade is disabled, and the build must additionally stop globe rotation, chip drift, auto-typing, carousel auto-advance, and rail pinning.

Library guidance: plain CSS transitions plus a small canvas globe and an IntersectionObserver are sufficient; no animation library is required. If a library is preferred, use a free scroll-trigger library for the pinned rail only, and keep every measured duration above unchanged. Scroll behaviour must never trap the visitor: the pin releases at both ends, anchor links still work, and keyboard focus order follows document order rather than rail position.

## Responsive
At 390px wide, rendered capture measured the H1 at 54px with no horizontal overflow; preserve that. Stack hero copy above the globe, reduce the globe diameter, wrap counters into two columns, and let friction chips flow in a loose two-column field with counts still visible. The method rail becomes a snap-scrolling row or vertical stack. Cure cards stack in one column. Footer columns collapse into accordions or a single stacked list, city clocks wrap, and the header reduces to wordmark, search, and menu button. At tablet widths, counters may use four columns, cure cards two columns with the fifth spanning, and the rail may remain pinned only if panel text stays above 16px. Touch targets stay at least 44px, and hover-only effects gain focus equivalents.

## What does not exist
There is no shop, cart, checkout, booking calendar, account sign-in, or published price list on this homepage; the only pricing guidance anywhere in the observed material was qualitative, so the build shows no figures and no currency. There is no real client logo wall, no photographic team grid, and no video hero. The diagnosis flow itself, the visibility check, and the free speed check are linked destinations, not homepage sections, so do not build their full flows; link placeholders are enough. A keyword search results experience was not verified, so search is an inline field only. The count badge on one friction chip was not legible and is shown as a dash rather than invented.

## Build
Build one self-contained page with semantic sections in the order specified: header, hero, reviews, method rail, friction field, bridge, cure cards, two-step plan, footer, plus the intro loader, mega-menu, cookie banner, and friction takeover as overlays. Generate dotted fields and the globe with canvas or CSS. Use invented copy throughout, labelled placeholders for any imagery, and the example-domain contact pattern shown in the rules. Implement the motion table exactly where a duration is given, and keep not-recorded movements subtle and optional. Ensure the page works with scripting partially disabled: content visible, chips listed, steps stacked, footer complete.

## Verify
Check exactly one H1 and logical heading order. Confirm the loader appears on load, can be skipped, and disappears under reduced motion. Confirm the globe rotates slowly, pauses off-screen, and is static under reduced motion. Advance the review carousel by button, indicator, and keyboard, and confirm auto-advance pauses on hover and focus. Scroll the method rail end to end and confirm the header progress letters update and the pin releases. Open a friction chip takeover, confirm focus trapping, disabled submit, Cancel, Escape, and focus return. Confirm the friction submit stays disabled until text exists. Reject cookies, reload, and confirm the banner stays dismissed. Resize to 390px wide and confirm no horizontal overflow and a readable H1 near 54px. Finally, search the finished page for currency symbols, real brand names, and real contact details; there must be none.
