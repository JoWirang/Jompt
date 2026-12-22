---
title: Moss and Mortar Studio
sourceUrl: https://www.mixd.co.uk/
siteType: Agency & Studio
author: tole
tags: public-sector, accessibility, bold-yellow, editorial, agency
---

# Moss and Mortar Studio

## Role

You are a senior front-end designer-developer building a single-page marketing site for a fictional user-centred digital agency. Work only from this specification. Every name, organisation, person, place, and line of copy below is invented for the build; use it as written and do not substitute real-world brands, clients, logos, or contact details.

## Goal

Recreate the feeling of a confident public-sector digital agency homepage: a saturated yellow hero with an oversized headline and a playful animated diagram, followed by calm cream sections that alternate between dense service listings, a large accessibility statement, numbered principles, a client testimonial, rows of client names, three featured case studies, a list of problems the agency solves, and a warm closing call to action above a thorough footer. The page should feel editorial and assured rather than salesy — big type, generous whitespace, hairline rules, and small moments of motion that reward scrolling and hovering without ever getting in the way of reading.

## Rules

- Build one self-contained page. No external images, fonts, or libraries are required; every visual is a labelled placeholder box, an inline SVG shape, or pure CSS.
- Media placeholders must be visibly labelled boxes (for example, a cream rectangle with a centred caption such as "Placeholder: team workshop photograph, 4:3"). Never hotlink photography or logos.
- All links point to in-page anchors or to fictional addresses on the `.example` domain, such as `hello@mossandmortar.example`. Never use a real domain.
- Accessibility is part of the design, not an afterthought: a skip link, visible focus outlines, semantic landmarks, sufficient contrast, descriptive link text, and a `prefers-reduced-motion` mode that stills every animation.
- Do not add a consent banner, consent dialog, chat widget, newsletter popup, pricing table, or search overlay. None of those belong in this build.
- Motion timings must match §8A exactly where a duration is given. Where §8A says "not recorded", keep the effect static or use an instant state change rather than inventing a duration.
- Keep the palette to the seven measured colours in §1. Do not introduce additional hues for decoration; tints come from opacity over those colours only.

# Replica Specification

## §1 Palette and type

Measured colours (the only hex values permitted in the build):

- Ink near-black `#141414` — body text, rules, dark panels, footer ground.
- Warm cream `#f5f3ed` — the default page ground and light text on ink.
- Signal yellow `#fcc202` — hero ground, header ground, highlights, focus accents.
- White `#fff` — hero underline bar, card grounds, text on ink buttons.
- Pale stone `#edebe5` — alternating section ground and quiet dividers.
- Light grey `#f7f7f7` — placeholder fills and subtle panel grounds.
- Mid grey `#5c5b5a` — secondary captions and meta text only.

Type character, described rather than named: three voices. First, a friendly humanist sans with open apertures and a slightly condensed feel for body copy, navigation, and buttons — set at a generous base around 1.1875rem to 1.3125rem with relaxed line height. Second, a soft, high-contrast serif with bracketed serifs for large display headlines and pull quotes, giving the page its editorial warmth. Third, a tall condensed sans, uppercase with tight tracking, for eyebrow labels, section kickers, and the big numbered markers. Display sizes are fluid: the hero headline clamps from about 3.4375rem up to 12.5rem, section headlines clamp roughly between 2.5rem and 5.625rem, and the largest statement lines can reach 7.5rem to 10.625rem on wide screens. Body text rarely drops below 1rem; captions sit near 0.9rem in mid grey. Headlines use tight line height (around 1.0–1.1) and slight negative letter spacing; body copy uses about 1.5.

Shape language: mostly square corners with hairline 1px ink rules. Buttons are pill-shaped (fully rounded ends) with a solid ink or white fill. Cards and image placeholders use a modest radius near 0.625rem. Circular badges and the rotating logo mark are true circles. A few oversized decorative shapes use very large radii (2.5rem and up) to soften section transitions.

Layout rhythm: a centred content column with wide side gutters (about 90% width on small screens, then fixed generous padding of roughly 3.75rem to 4.375rem on desktop). Sections breathe with vertical padding between 4.375rem and 8.75rem. Grids are simple: two columns for hero and split statements, three columns for services and case studies, collapsing to one column on narrow screens.

## Header

A slim top bar on the signal-yellow ground, separated from the hero by a hairline ink rule. Left: a small circular logo mark — an inline SVG disc with a simple leaf or asterisk cut-out — beside the wordmark "Moss and Mortar" in the humanist sans, semibold. Centre or right: primary navigation in a single row — About, Services, Work, Journal, Careers, Contact — in ink, 1.0625rem, with generous spacing. Far right, a pill button "Start a project" in ink with cream text. On narrow screens the navigation collapses behind a "Menu" toggle button with two horizontal lines; tapping it opens a full-width cream panel listing the same links stacked, and the toggle lines morph into a close cross (see §8A). A visually hidden skip link, "Skip to main content", appears on keyboard focus at the very top. Hovering the logo mark slowly rotates the disc (see §8A); hovering a nav link underlines it with a thick ink bar. Focus states show a bold ink outline offset from the element, never removed.

## Hero

The hero sits on the signal-yellow ground and fills most of the first viewport. Top-left, a small condensed uppercase eyebrow: "Digital services for the public good". Below it, the display serif headline in ink, set across two or three lines at the fluid maximum size: "Supporting our frontline, online." Under the headline, a thick white bar — about 1rem to 2.0625rem tall depending on viewport — grows from zero width to roughly 40% of the headline width shortly after load (see §8A). To the right or below, a short paragraph in the humanist sans: "Moss and Mortar is a user-centred digital agency for public services. We design and build fast, accessible, sustainable websites that help the people who help everyone else." Beneath the paragraph, a white pill button with ink text: "See our work", linking to the case-study section.

The hero's signature visual is an animated inline-SVG diagram occupying the right half: four stacked rounded rectangles, each a labelled placeholder tile naming a fictional sector — "Health boards", "Councils", "Central government", "Emergency services" — alternating ink tiles with yellow text and cream tiles with ink text. A simple cursor arrow shape travels down the stack, pausing at each tile while that tile's colours invert, as if an invisible visitor is clicking through the sectors (timing in §8A). The diagram is decorative; give it an accessible label summarising it, or hide it from assistive technology and keep the sector names as real text beside it. On mobile the diagram stacks below the headline at full width and the same sequence plays once.

## Partnership introduction

On the cream ground, a two-column split. Left, a large serif headline: "Building enduring partnerships with health, safety, and civic teams." Right, two paragraphs of body copy: the agency was founded in 2006 in the fictional city of Northbridge; it is a multidisciplinary team of researchers, designers, engineers, and delivery specialists; it works with hospitals, councils, and charities to create and run public services people can actually use. A row of three small labelled placeholder photographs sits beneath the text — "Placeholder: workshop sticky notes", "Placeholder: pair programming at a desk", "Placeholder: researcher interviewing a resident" — each in a 4:3 box with the pale stone fill and a caption under it. No animation is required here beyond the global hover states; content is simply present on scroll.

## Services

A section headed by a condensed uppercase kicker "Our services" and a short intro line: "We use user-centred research and design to transform how people experience public services." Below, a three-column grid of six service entries, each separated by hairline ink rules rather than boxed cards. Each entry has a serif title around 2rem, one or two sentences of body copy, and a small circular placeholder icon (a labelled 48px circle). The six fictional services:

1. User research — "Helps us learn about your users and create inclusive services that meet real needs."
2. Experience design — "Beautifully crafted, easy-to-use websites that make people's lives a little better."
3. Engineering — "Fast, accessible, responsive front-end code that meets recognised accessibility standards."
4. Accessibility audits — "Audits, training, and consultancy that help you meet your legal duties with confidence."
5. Managed hosting — "Secure, scalable hosting and support designed for public-sector organisations."
6. Content platforms — "Enterprise content management for large public websites and intranets."

Hovering an entry darkens its title rule and nudges the icon circle; the exact hover duration is not recorded, so use an instant or near-instant state change rather than a slow fade. On mobile the grid becomes a single stacked list with the same rules.

## Accessibility statement

A full-bleed ink panel with cream text. Left, an enormous serif statement stacked over three lines: "Accessibility / comes as / standard." Right, a column of body copy explaining that the studio has specialised in accessible design for almost twenty years, that accessible delivery is built into every project stage, and that audits and training are available separately for teams responding to monitoring reviews. Behind or beside the text, a large decorative circle in signal yellow drifts slowly sideways as the visitor scrolls, travelling from its resting position toward the right and slightly upward, tied directly to scroll position rather than to a clock (see §8A). The circle must never sit behind body text at low contrast; keep it in the panel's empty space or behind the headline only. A cream pill button, "Our accessibility approach", links to a fictional `.example` address.

## Principles

Back on cream. A huge serif headline: "Simple. Fast. Inclusive." Beneath it, three numbered columns, each led by an oversized condensed numeral — 01, 02, 03 — in signal yellow with an ink outline or in pale stone, followed by a serif subheading and a short paragraph:

- 01 Simple — "We test and prototype to understand the real problem, re-orient around what people actually need, and then deliver on it."
- 02 Fast — "An obsession with efficiency keeps load times and data use low, which improves the experience for everyone, on every connection."
- 03 Inclusive — "We consider the barriers different groups of people might face, and turn those pain points into design opportunities."

The numerals are decorative; the subheadings carry the meaning for assistive technology. Columns stack on narrow screens with the numeral shrinking to sit beside its heading.

## Testimonial

A centred, quiet section on pale stone. A decorative flower-like SVG — two petals and four leaves in yellow, cream, and ink — blooms open as the section scrolls into view: petals and leaves rotate outward from a closed bud to a spread arrangement (timings in §8A). Beside or below it, a large serif pull quote: "It was important that our new website not only met accessibility regulations but was also visually engaging. We are absolutely thrilled with the outcome." Attribution in small condensed uppercase: "Priya Shah, Communications Lead — Northbridge Integrated Care Board" (a fictional person and organisation). Keep the quote as real text, not an image.

## Client roster

Two stacked blocks on cream. First, a serif headline: "Leading supplier of digital services to regional health organisations." Below it, a two-column list of fictional client names in the humanist sans, each row separated by a hairline rule: Northbridge University Hospitals; Riverbend Teaching Hospitals; St. Aldhelm's Children's Hospital; South Vale Integrated Care Board; Westmoor Ambulance Service; Harbourlight Health Partnership; Eastfield Community Trust; Kingsmere Mental Health Trust. Second, a smaller headline, "We also work with other public bodies and charities", with one sentence of copy and a row of six labelled placeholder logo boxes — grey rectangles captioned "Placeholder logo: council", "Placeholder logo: charity", and so on. Names are text, never images of real logos.

## Featured work

Kicker "Our work" and an intro line about collaboration and pride in shared results. Three case-study cards in a row, each with a large labelled placeholder image (16:10), a small condensed client label, a serif headline, two sentences of summary, a pill button "View the project", and an "Expertise used" list of four to six small tags. The fictional projects:

1. Harbourlight Family Trust — "Redesigning for a smoother journey for families." Summary: a national charity giving grants to families raising a disabled or seriously ill child needed a calmer, clearer application journey. Expertise: accessibility audit and training; content design strategy; front-end development; experience design; user research; platform development. Placeholder image caption: "Placeholder: parent and child reading together".
2. St. Aldhelm's Children's Hospital — "Creating digital simplicity for a busy children's hospital." Summary: an accessible, experience-led redesign and platform migration for one of the region's largest children's hospitals. Expertise: front-end development; user research; experience design; web accessibility; content platform. Placeholder caption: "Placeholder: nurse and young patient smiling".
3. Northbridge University Hospitals — "A patient-first redesign after a merger." Summary: a collaborative redesign bringing two hospital websites together into one clear, patient-first service. Expertise: front-end development; user research; experience design; web accessibility; content platform. Placeholder caption: "Placeholder: hospital team in a corridor".

Cards sit on white with the modest 0.625rem radius and a hairline ink border. Hovering a card lifts its button colour from ink to a lighter state over the measured button transition (see §8A); the card itself does not move. On mobile, cards stack full width.

## How we can help

A section headed "We can help you with:" followed by four wide rows, each a serif subheading with one or two sentences, separated by hairline rules, alternating with generous whitespace:

- Designing health websites and intranets — two decades of experience with what works, plus long-term sustainable solutions.
- Responding to an accessibility monitoring demand — auditing, training, and hands-on help fixing the errors reviewers actually flag.
- Solving digital transformation problems — audience insight and design thinking to find the best way forward.
- Rapid digital service design — strategy, prototyping, interface and experience design, impact measurement, and analytics, end to end.

Each row may carry a small arrow link, "Talk to us about this", pointing to the contact anchor. No accordion behaviour is required; all copy is visible.

## Closing call to action

A signal-yellow panel echoing the hero. Large serif headline: "Let's work together." One paragraph: "Have a project in mind, or want to find out more? We are always happy to have a chat about how we can help. Book a call today to speak with our team." An ink pill button with cream text: "Get in touch", linking to `hello@mossandmortar.example`. Keep this panel short — headline, paragraph, button — so the page ends with confidence rather than clutter.

## Footer

An ink footer with cream text, organised in columns. First column: the circular logo mark, the wordmark, and the line "Moss and Mortar provides user-centred design services to the public sector." plus a copyright line with a fictional year range, "© 2006–2026 Moss and Mortar. All rights reserved." Second column, "Contact": the fictional email `hello@mossandmortar.example` and a clearly fictional phone number such as 01632 960 410. Third column, "Find us": a fictional address — "Moss and Mortar, Platform House, New Station Street, Northbridge, NB1 4JB" — with a "View map" link to a `.example` address. Fourth column, "Social": text links labelled with fictional handles on generic networks, pointing to `.example` addresses. Fifth column, "Responsibility": Accessibility statement, Carbon reduction plan, Privacy policy, Cookie policy, Terms and conditions — plain text links, no banner or dialog attached. A final row, "Certifications", holds four small labelled placeholder badge boxes. Footer links underline on hover; focus outlines switch to signal yellow on the ink ground.

## §8A Motion Table

All durations below are measured values. "Not recorded" means the effect was not observed with a trustworthy timing; do not invent one.

| Trigger | Element | Effect | Duration | Easing | Notes |
| --- | --- | --- | --- | --- | --- |
| Page load / hero enters view | White bar under hero headline | Width grows from 0 to about 40% of headline width while opacity goes 0 to 1 | 500 ms | ease-in-out | Plays once; final width varies slightly by breakpoint (about 38–43%) |
| Hero enters view, after a short delay | Cursor arrow in hero diagram | Travels downward through four stops (0%, 19%, 41%, 61% vertical offsets), resting at the last stop | 4000 ms, delay 1000 ms | linear | Plays once, fills forwards |
| Hero enters view, after a short delay | Four sector tiles in hero diagram (tile and label each) | Colours invert in sequence as the cursor reaches each tile | 4000 ms, delay 1000 ms | linear | Eight synchronised colour animations plus the cursor; plays once, fills forwards |
| Hover | Pill buttons throughout the page | Background colour shifts between ink, white, and yellow states | 500 ms | ease | Reverses on hover-out; interrupted hovers cancel mid-transition |
| Hover | Circular logo mark in header | Disc rotates a full turn | 2000 ms | ease | Hover-out interrupts and reverses it part-way |
| Scroll into view | Testimonial flower petals (two) | Rotate outward from closed to open | 2400 ms | cubic-bezier(0.4, 0, 0.2, 1) | Triggered once when the section is substantially visible |
| Scroll into view | Testimonial flower leaves (four) | Rotate outward, two leaves on the shorter timing, two on the longer | 1800 ms and 2400 ms | ease-out | Same trigger as petals |
| Scroll (continuous) | Decorative circle in accessibility panel | Translates sideways up to about 40% of its width and up about 19.6% as the panel crosses the viewport | not recorded (scroll-linked, no clock duration) | not recorded | Position is a direct function of scroll progress; respect reduced motion by leaving it static |
| Scroll (continuous) | Principles/mission decorative element | Vertical translation tied to scroll progress | not recorded (scroll-linked) | not recorded | Same treatment as the circle |
| Tap / click (narrow screens) | Menu toggle lines | Two lines transform into a close cross; panel opens | 200 ms | ease | Panel itself appears without a measured fade; do not add one |
| Hover | Navigation links, service entries, footer links | Underline / rule emphasis | not recorded | not recorded | Use an instant state change |
| Load | Any preloader or spinner | None in this design | not recorded | not recorded | Do not add one |

Excluded from the genuine motion count: hover colour transitions on consent-banner buttons and any other third-party widget animation. Those belong to tooling that is deliberately not replicated here; the build contains no consent banner and no widget motion. Genuine observed motion is the hero sequence, the headline bar, button and logo hovers, the testimonial flower, the scroll-linked shapes, and the mobile menu toggle.

Reduced motion: under `prefers-reduced-motion`, the hero diagram shows its final state immediately, the headline bar is shown at full width, the flower is shown open, scroll-linked shapes do not move, and hover transitions become instant.

## Responsive

Measured breakpoints cluster at 400px, 600px, 800px, 1100px, and 1500px, with a dedicated range up to 800px for the compact layout. Behaviour by width:

- Below about 800px: single column throughout; header navigation hides behind the Menu toggle; hero headline uses the small end of its fluid clamp; the hero diagram stacks under the copy; services, principles, and case studies stack; client names form one column; footer columns stack with hairline separators. This compact layout was directly observed at a 390×844 viewport, including the menu toggle and the full hero sequence.
- Between 800px and 1100px (tablet): two-column grids for services and case studies, hero copy and diagram side by side with reduced gutters, navigation visible if it fits, otherwise the toggle remains. Tablet behaviour is inferred from the measured breakpoints rather than directly observed at a tablet viewport; keep it conservative and test at 834px wide.
- 1100px and above: the full desktop composition — three-column grids, wide gutters around 3.75rem, hero diagram at full size. Directly observed at 1440×900.
- 1500px and above: gutters widen to about 4.375rem and display type reaches the top of its clamps; content does not stretch edge to edge.

Fluid type does most of the responsive work; avoid fixed pixel headline sizes. Images and placeholder boxes keep their aspect ratios at every width, and no horizontal scrolling occurs at any breakpoint.

## What does not exist

- No cookie or consent banner, dialog, or settings panel of any kind.
- No chat widget, help bubble, or third-party embed.
- No pricing, plans, or checkout.
- No blog index, article pages, or pagination on this page — the Journal nav link is a placeholder anchor.
- No search field or search overlay.
- No login, account area, or form fields; contact is a mailto-style fictional link and a phone number only.
- No carousel, slider, accordion, tabs, or modal. All content is visible in the scroll.
- No real client logos, photography, or brand assets — labelled placeholders only.
- No preloader, splash screen, or entry gate; the hero is readable immediately.
- No dark-mode toggle; the ink panels are part of the fixed design.

## Build

Build a single HTML page with embedded CSS and a small amount of vanilla JavaScript. Structure: skip link, header with navigation and menu toggle, main containing hero, partnership introduction, services, accessibility statement, principles, testimonial, client roster, featured work, how-we-can-help, and closing call to action, then the footer. Use semantic landmarks and a logical heading order: one `h1` in the hero, `h2` for section headlines, `h3` for entries within sections.

Implement the hero diagram and testimonial flower as inline SVG so their parts can be animated with CSS keyframes matching §8A. Trigger the hero sequence and flower with an intersection observer that adds a class once, when the element is substantially visible (roughly three-quarters for the hero figure, fully for the headline bar). Implement the scroll-linked circle and principles shape with a passive scroll listener throttled by animation frames, mapping viewport progress to a transform; disable under reduced motion. The menu toggle flips `aria-expanded`, swaps its label between "Menu" and "Close", and toggles the panel's visibility class. Buttons are pill-shaped links with the 500 ms background transition; the logo disc rotates on hover over 2000 ms. Focus outlines are thick, offset, and always visible. Placeholder boxes use the pale stone or light grey fill, a dashed or hairline ink border, and a centred caption in mid grey naming what would sit there.

## Verify

- Palette audit: search the finished file for hex values; only the seven measured colours in §1 appear, and no other hues are introduced.
- Copy audit: every organisation, person, place, email, phone number, and handle is fictional; all links use in-page anchors or `.example` addresses; no real brand or client name appears anywhere.
- Motion audit: hero bar 500 ms ease-in-out; hero cursor and tiles 4000 ms linear after a 1000 ms delay, once, filling forwards; buttons 500 ms; logo 2000 ms; flower petals 2400 ms with the specified cubic-bezier, leaves 1800/2400 ms ease-out; menu lines 200 ms; scroll-linked shapes have no clock duration; nothing else animates with an invented timing.
- Reduced-motion check: with the preference emulated, the page is fully readable, final states are shown, and nothing moves on scroll or hover.
- Responsive check: at 390×844 the menu toggle works, grids stack, and there is no horizontal scroll; at 1440×900 the three-column composition and hero diagram match the specification; at a tablet width near 834px the inferred two-column layout holds without overlap.
- Accessibility check: keyboard-only traversal reaches every link and the menu toggle with a visible focus outline; heading order is logical; placeholder captions and the hero diagram have sensible text alternatives; contrast of cream on ink and ink on yellow passes for body text.
- Absence check: no consent banner, chat widget, form, carousel, modal, or preloader exists in the build.
