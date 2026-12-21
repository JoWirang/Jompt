---
title: Maren Voss
sourceUrl: https://atillataskiran.com
siteType: Portfolio
author: tole
tags: portfolio, product-designer, case-studies, minimal, monospace
---

# Maren Voss

## Role

You are a front-end developer building the portfolio of Maren Voss, a fictional independent software designer. Build one very long, quiet page in a narrow centred column on a warm off-white ground, plus a short legal section rendered as a following section of the same document. In order, the page holds: a small logo mark and a short designer introduction with an availability note and an email control; a showreel panel with a tap-to-play label; four short client testimonials; a personal-notes list; a services list; a client and partner name list; six app case studies, each pairing its text with a colourful side panel that stays sticky while the text scrolls; an experiments block; seven questions with answers; a closing contact block; and a small footer. A compact navigation dock of five small labels stays fixed near the bottom edge of the viewport. Add nothing beyond this specification: no pricing table, no blog, no newsletter form, no search, no sign-in, and no second marketing page.

## Goal

One self-contained page that reads like a designer's notebook rather than a sales site: warm off-white ground, dark ink, muted grey secondary text, hairline separators, small monospace-style type throughout, generous line spacing in a narrow measure, and wide empty margins on both sides. Colour arrives almost entirely through the case-study side panels, which are soft tinted placeholder blocks standing in for app imagery and muted looping clips. Motion is restrained and exact where measured: on load the header logo mark crossfades over 500 ms while a second vector mark fades away after a one-second delay; during scrolling a paired short fade of 200 ms out and 300 ms in was recorded on an unlabelled container and is applied here only to the navigation dock's backdrop; link hover changes are instant. Everything else rests in its final readable state. Load nothing external, play no audio, and use labelled placeholder panels for every image and clip.

## Rules

- Use only the fictional designer name, studio name, project names, client names, testimonial authors, and copy written in this prompt. No real person, company, product, platform, or social network is named anywhere.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@marenvoss.example.
- Every image and clip is a labelled placeholder panel, for example "Placeholder: showreel still", "Placeholder: app screens", or "Placeholder: looping clip". Draw no real logo and embed no external media.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet and appear-animation values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: the logo marks rest in their final state, the dock backdrop does not crossfade, and hover changes apply instantly.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Nothing is submittable: there is no form element on the page, and the email controls are inert links pointing at the .example address.
- The legal section describes a fictional postal address and tax identifier in words; do not reproduce any real street address or identifier.

# Replica Specification

## §1 Palette and type

Measured palette, at most seven values, used for the interface only:

- `#fff` — white, used for panel highlights and text on dark or saturated blocks.
- `#000` — pure black, used sparingly for the darkest marks and panel details.
- `#1f212b` — dark blue-grey ink, the primary text colour.
- `#12141f` — a deeper near-black ink for headings and the logo mark.
- `#001487` — a deep saturated blue, reserved for one strong accent moment.
- `#09f` — a bright sky blue accent for links and small highlights.

The page ground itself is a warm off-white, described in words rather than as a further measured value: keep it visibly warmer than the white panel highlights, like unbleached paper. Secondary text is a muted neutral grey, separators are pale warm hairlines, and the six case-study side panels use soft named tints — powder blue, pale sage, warm sand, lavender grey, cream, and pale aqua — so the column of text stays monochrome while colour lives in the panels. No further hex values are introduced; tints, greys, and the ground are specified by character only.

Typography by character only, never by name. The page is set predominantly in a monospace-style face at small sizes, which gives it its notebook character: the headline is semibold at about 15 px with a 130% line height, body paragraphs are plain at a similar small size with generous line spacing, and labels, list items, and navigation items are small and quiet. A clean grotesque sans may serve as the fallback character where a monospace face is unavailable, but nothing is set in a serif or display face, and no type is large: hierarchy comes from weight, spacing, hairlines, and position rather than from scale. The measure is narrow — a single centred column with wide empty margins — so lines stay short and the page feels like a printed sheet floating on the warm ground. Corners are modest and panels are gently rounded; there are no heavy shadows, gradients in the chrome, or decorative rules beyond hairlines.

## Navigation dock

A compact row of five small labels — "About", "Work", "Play", "Questions", and "Contact" — fixed near the bottom edge of the viewport and centred over the column, each pointing at its in-page anchor. The dock sits on a subtle pale backdrop so it stays legible over the colourful case-study panels as they scroll beneath it. One label reads as current through weight or ink darkness rather than colour. Hovering a label emphasises it instantly, with no transition; rendered capture recorded 0 ms ease-out state changes on dock links, so the change is effectively immediate. The dock never grows into a menu, carries no logo, no search field, and no call-to-action button, and it must never cover the footer text at the end of the page: leave enough bottom padding on the document for the last lines to scroll clear of it.

## Header and introduction

The page opens inside the narrow column with a small logo mark: two stacked placeholder marks, an incoming mark labelled "Placeholder: logo mark" and an outgoing vector-style mark labelled "Placeholder: logo vector mark", occupying the same small square. On load they crossfade at the exact measured timing in the motion table — the incoming mark fades from near-transparent to full opacity over 500 ms, and the outgoing mark fades from full opacity to transparent over 100 ms after a 1000 ms delay — leaving one settled mark. Below it, the single headline reads, in spirit, "Designing software that feels calm, clear, and quietly beautiful", set semibold at the small headline size. A two-sentence introduction follows, naming the designer's own fictional product studio, for example: "I am Maren Voss, an independent software designer. Through my studio, Northlight Works, I help product teams turn tangled workflows into apps people understand at a glance." A short availability note follows in muted text, in the spirit of "Currently booking one new collaboration for next quarter", and then a quiet email control reading "Email me", pointing at hello@marenvoss.example. Nothing else competes in the header: no portrait photograph, no statistics row, no client logos, and no scroll indicator.

## Showreel panel

Below the introduction sits one wide placeholder panel spanning the column, labelled "Placeholder: showreel still", with a small tap-to-play label centred or cornered on it, in the spirit of "Tap to play showreel". The panel is a static tinted block in this build: activating it does nothing, no video element is embedded, and no timing for a play state was recorded, so do not animate it, autoplay anything, or add a progress bar, mute toggle, or fullscreen control. Its aspect ratio is cinematic and its corners gently rounded, making it the first block of colour on the page.

## Testimonials

Four short client testimonials follow, each a plain stacked block separated by hairlines: a brief quoted sentence or two in ink, then the author's fictional name and role in muted text. Write them in this spirit, paraphrased and fictional throughout:

1. "Maren cut our onboarding from nine screens to three, and support tickets about setup simply stopped." — Jonas Lindqvist, Head of Product at a fictional logistics platform.
2. "She asks the questions our own team had stopped asking. The result felt obvious in hindsight, which is the highest praise I have." — Priya Raman, Founder of a fictional health startup.
3. "Every review came back calmer than the last. Our engineers shipped her flows almost exactly as drawn." — Tomas Weber, Engineering Lead at a fictional industrial software firm.
4. "Working with Maren is like hiring a whole design department that happens to fit in one calendar invite." — Sofia Marchetti, Chief Operating Officer at a fictional retail group.

No star ratings, company logos, photographs, carousel controls, or auto-rotation accompany the quotes; all four are simply present in the column.

## Personal notes

A short personal-notes section headed "Tidbits" lists a handful of small human facts as plain lines or a quiet list, for example: based in a northern European city and working remotely with teams in several time zones; collects mechanical pencils; keeps a paper sketchbook for every project; prefers prototypes over slide decks; and runs before standup. Keep the tone dry and brief, with no icons, emoji rows, or photographs, and separate the block from its neighbours with hairlines like every other section.

## Services

A services section headed "Services" lists what the designer offers as a plain stacked list, each item a short label with at most one muted clarifying phrase: product strategy and discovery; user-experience design for mobile and tablet apps; interface design and design systems; interactive prototyping; design audits of existing products; and embedded design leadership for small teams. No prices, packages, timelines, or booking calendar appear; the list is informational and ends with the same quiet email control style used in the header if a contact prompt is needed.

## Clients and partners

A section headed "Selected Clients & Partners" lists sixteen fictional client and partner names as plain text in the column, separated by commas, line breaks, or hairlines rather than logos: Northwind Logistics, Helios Health, Fernway Retail, Copperfield Bank, Atlas Industrial, Bluepine Energy, Kite Systems, Marble Works, Solstice Media, Harborline Ferries, Juniper Foods, Feldspar Labs, Ostwind Rail, Caldera Games, Linden Insurance, and Brighthaus Studio. The names rest in muted ink and do not link anywhere real; if they are links at all, they point at .example addresses and emphasise instantly on hover.

## Case studies

Six case studies form the long middle of the page. Each one pairs its text column with a colourful side panel that stays sticky while the paragraphs scroll past; in this build each panel is a static tinted placeholder block, labelled for the imagery it stands in for, holding its position beside its text on wide screens and stacking above or below the text on narrow ones. Each study has a heading, two paraphrased paragraphs, and a short discipline list. Write them in this spirit:

1. **CourtVision Trainer** — a basketball training tablet app. Paragraphs describe turning drill libraries and shot tracking into a courtside tool a coach can operate with one thumb, and simplifying session review into a single timeline. Disciplines: product design, tablet interface, motion studies. Panel tint: powder blue, labelled "Placeholder: training app screens and looping clip".
2. **Stadtwerke Companion** — a municipal utility app, renamed here to the fictional "CivicFlow Utilities". Paragraphs describe making meter readings, bills, and outage notices understandable for residents who open the app twice a year. Disciplines: service design, accessibility, design system. Panel tint: pale sage.
3. **PartsBridge** — an industrial spare-parts platform. Paragraphs describe search across hundreds of thousands of parts, compatibility checking, and an ordering flow that respects how maintenance teams actually work. Disciplines: platform design, information architecture, prototyping. Panel tint: warm sand.
4. **HearthHome Apps** — home-appliance companion apps. Paragraphs describe one calm control language across ovens, washers, and heating, with states a tired person can read from across a kitchen. Disciplines: connected-product design, interface design, iconography. Panel tint: lavender grey.
5. **Fieldstone Data** — a data platform. Paragraphs describe dense operational data made scannable: saved views, honest empty states, and charts that never decorate. Disciplines: data visualisation, product design, design system. Panel tint: cream.
6. **Postmark Identity** — a postal identity app. Paragraphs describe proving identity at a parcel locker in under a minute, with fallbacks for people whose phones or documents are not new. Disciplines: identity flows, mobile interface, trust and safety design. Panel tint: pale aqua.

The sticky behaviour is positional only: panels hold still while text scrolls, and the change from one study's panel to the next is a plain cut in this build. A cross-fade between side panels was observed on the reference page, but no measured timing for it exists in rendered capture or measured values, so it is marked not recorded in the motion table and must not be given invented timing. Likewise, section text rests fully visible; scroll fade-ins were observed but carry no measured timing, so nothing starts hidden waiting for a reveal.

## Experiments

An experiments block headed "Imagination playground" follows the case studies: a short paragraph explaining that evenings go to small interactive sketches, followed by a few labelled placeholder tiles or lines naming fictional experiments, for example a tide clock, a generative poster toy, and a one-button weather diary. The tiles are static placeholders; nothing runs, plays, or links anywhere real, and no timing for any experiment interaction was recorded.

## Questions and answers

Seven questions with paraphrased answers stack in the same narrow measure, each question in ink and its answer in plain body text beneath it, separated by hairlines. They are always expanded; no accordion behaviour or timing was recorded, so do not hide answers behind toggles. Cover, in spirit: what kinds of products she takes on; how a collaboration usually starts; whether she works embedded with a team or independently; what she needs from engineers to ship faithfully; how she handles research when there is no research team; what her availability and booking horizon look like; and how fees are structured, answered qualitatively with no figures, in the spirit of fixed-scope engagements agreed before work begins.

## Contact and footer

A closing contact block headed "Let's connect" invites the reader to write about a product that needs untangling, repeats the quiet "Email me" control pointing at hello@marenvoss.example, and lists a few fictional social links as plain text pointing at .example addresses. The footer closes the page with a copyright line carrying a fictional year and the designer's name, in the spirit of "© 2026 Maren Voss", plus two quiet links reading "Legal notice" and "Privacy policy", the first anchoring to the legal section below and the second pointing at a .example address. Footer links emphasise instantly on hover with no transition.

## Legal section

After the footer, the legal notice renders as a following section of the same document in the same narrow column: a quiet "Back" control anchoring to the top, a heading in the spirit of "Legal Notice", the designer's fictional name with a fictional city address described in words rather than as a reproducible street address, the .example email address, and a tax identifier described as present rather than printed. A second heading, "Copyright", sits above a short paragraph stating that the site's text and imagery belong to the designer and may not be reused without permission. The block is plain text with hairlines, no imagery, and no form.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet and appear-animation values. The desktop rendered capture at 1440 by 900 recorded 15 started animation events on a page about 40,710 px tall, and the mobile capture at 390 by 844 recorded 16 started events on a page about 37,459 px tall, with no errors in either capture and no consent control clicked. The headline findings: the header logo crossfade genuinely runs on load in both captures at exactly the measured appear-animation values — the incoming mark fading in over 500 ms and the outgoing vector mark fading out over 100 ms after a 1000 ms delay — and it replayed once when the page was reloaded during capture; a paired 200 ms and 300 ms fade on an unlabelled container repeated during the scroll passes in both captures; and link hover state changes fired at 0 ms. No keyframed section reveal, parallax, or heavy scroll animation was recorded. Anything marked not recorded must stay in its final state or change plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Header logo mark (incoming) | Opacity fades from near-transparent to full, settling as the settled mark | 500 ms | cubic-bezier(0.25, 0.03, 0, 0.99) |
| Load, after delay | Header logo vector mark (outgoing) | Opacity fades from full to transparent after a 1000 ms delay, completing the crossfade | 100 ms | cubic-bezier(0.44, 0, 0.56, 1) |
| Load | Header logo container | A long linear animation runs alongside the crossfade with no separate visible transform; opacity still settles at full. Build as a no-op hold, not as visible motion | 10000 ms | linear |
| Scroll | Unlabelled container, applied here only to the navigation dock backdrop | Paired short opacity fades repeated during scroll passes in both captures; the exact visual target could not be identified, so the timings are attached to the dock backdrop state change and to nothing else | 200 ms out, 300 ms in | cubic-bezier(0.41, 0.13, 0.64, 0.91) out; cubic-bezier(0.25, 0.1, 0.35, 1) in |
| Hover / focus | Navigation dock labels and text links | Emphasis changes effectively instantly; rendered capture fired 0 ms state changes | 0 ms | ease-out |
| Scroll | Section text and panels | Fade-ins were observed on the reference page, but no measured timing exists; content rests fully visible | not recorded | not recorded |
| Scroll | Case-study side panels | Panels hold sticky position while text scrolls; the change between studies is a plain cut, as no cross-fade timing was measured | not recorded | not recorded |
| Click | Showreel panel | Static placeholder with a tap-to-play label; no play state or timing recorded, so it does nothing | not recorded | not recorded |
| Click | Questions and answers | Answers are always expanded; no accordion timing recorded | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and the logo crossfade, the paired dock-backdrop fades, and the instant link states behave identically in both; the page is very long in both, roughly forty thousand pixels on desktop and thirty-seven thousand on mobile. Measured stylesheet breakpoints step at 810 px, 1000 px, and 1440 px, and the served markup repeats some blocks across breakpoint variants, but the narrow layout itself was not separately verified beyond the mobile capture, so treat the following as honest construction rather than measured fact: the single centred column simply narrows with the viewport, keeping comfortable side margins; each case study's sticky side panel stacks above its text on narrow screens instead of holding beside it; the navigation dock stays fixed and centred near the bottom edge, shrinking its label gaps so all five labels fit at 390 px; and the showreel and experiment placeholders keep the full column width. Nothing may scroll horizontally at 390 px wide, type stays at its small sizes rather than ballooning, and every link stays keyboard reachable with a visible focus outline, emphasising on focus exactly as on hover.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, award badge, or chat widget anywhere.
- No pricing table, blog, search, sign-in, account area, or booking calendar.
- No real person, company, product, platform, or social-network name or logo; fictional names and labelled placeholders only.
- No embedded video, canvas artwork, or external media; the showreel and case-study clips are static labelled placeholder panels.
- No form, input, or submittable control of any kind; email controls are inert .example links.
- No accordion behaviour, testimonial carousel, star ratings, or client logo wall.
- No scroll-triggered entrances with invented timing, no parallax, and no hover lift or growing shadows.
- No real street address or tax identifier; the legal section describes both in words.
- No audio anywhere.

## Build

One self-contained page with semantic landmarks: a header for the logo mark and introduction, a main region holding the showreel panel, testimonials, personal notes, services, clients, the six case studies, experiments, questions, and contact block, a footer, the legal section after it, and the fixed navigation dock as a navigation landmark. Custom properties for the six measured palette values, with the warm off-white ground, muted grey, hairlines, and panel tints described by character. The narrow column is centred with wide margins; case-study panels use sticky positioning beside their text on wide screens. Motion uses opacity only, at the exact measured values: the incoming logo mark fades in over 500 ms with cubic-bezier(0.25, 0.03, 0, 0.99), the outgoing vector mark fades out over 100 ms after a 1000 ms delay with cubic-bezier(0.44, 0, 0.56, 1), the dock backdrop crossfades at 200 ms out and 300 ms in with its recorded curves, and link emphasis is instant with no transition declaration. Every placeholder carries a text alternative naming what belongs there, the outgoing logo mark is hidden from assistive technology once settled, and the page remains fully readable with scripting disabled because every section is present in its final state and the only motion is the decorative logo crossfade and the dock backdrop.

## Verify

Check the finished page against this prompt: a narrow centred column on a warm off-white ground with small monospace-style type throughout; a header logo crossfading on load at 500 ms in and 100 ms out after a 1000 ms delay, above a semibold headline, a two-sentence introduction naming a fictional studio, an availability note, and an "Email me" control; a static showreel placeholder with a tap-to-play label; four fictional testimonials with names and roles; a "Tidbits" personal-notes list; a "Services" list; sixteen fictional client and partner names as plain text; six case studies — basketball training tablet app, municipal utility app, industrial spare-parts platform, home-appliance apps, data platform, and postal identity app — each with two paragraphs, a discipline list, and a tinted sticky placeholder panel, changing between studies with a plain cut; an "Imagination playground" experiments block of static placeholders; seven always-expanded questions and answers; a "Let's connect" contact block and a footer with fictional copyright, "Legal notice", and "Privacy policy"; a legal section describing a fictional address and tax identifier in words; a fixed bottom navigation dock of five labels emphasising instantly on hover, its backdrop crossfading at 200 ms out and 300 ms in; the column narrowing cleanly at 390 px with panels stacked and nothing scrolling horizontally; and no real name or brand anywhere, no addresses other than .example, no consent banner, no form, no embedded media, and reduced-motion mode resting every element in its final state.
