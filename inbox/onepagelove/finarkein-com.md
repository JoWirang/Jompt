---
title: Ledgerlane — Consent Signals Into Decisions
sourceUrl: https://finarkein.com/
siteType: Finance
author: agot
tags: finance platform, consent data, decision intelligence, case slider, angled buttons
---

# Ledgerlane — Consent Signals Into Decisions

## Role

You are a senior front-end designer and creative developer building a complete, polished one-page marketing site for a fictional financial-data platform. You care about warm paper surfaces, deep green ink, mono-spaced labels, angled split buttons, dashed flow lines, and motion that feels engineered rather than decorative. Every company, client, person, product, statistic, and contact detail in this specification is fictional placeholder content. Build the experience described here as a self-contained page; do not copy any real company identity, client work, photography, film, or copy from elsewhere.

## Goal

Create a long scrolling homepage that opens with a sticky header and a two-line hero, proves itself with a client logo marquee and a sliding case-story rail, explains a four-layer platform stack with lazy video placeholders and floating signal dots, switches between three solution stories with a sliding track, introduces four team personas who use the platform, and closes with a contact form and a deep green footer. Dropdown menus, a mobile accordion menu, angled split buttons, heading belt sweeps, and dashed flow lines must all work. Motion should feel like one system: short ease feedback for controls, a signature in-out curve for buttons and tracks, and a soft long-tail curve for cards entering view.

## Rules

- Use only the fictional brand, clients, people, products, and contact details written in this prompt.
- Treat every photograph, logo, and film as a labelled media placeholder with a descriptive caption, an aspect ratio, and a tasteful gradient or pattern fill; never hotlink real client imagery.
- Write all copy in English, in a confident platform voice, with no invented prices, awards, or statistics presented as fact.
- Keep the signature easing curves consistent across interface motion unless a row in the motion table names a different curve.
- Make every interactive element keyboard reachable with a visible focus state, an accessible name, and a logical tab order.
- Respect reduced-motion preferences for every animation, including the logo marquee, dash flows, floating dots, canvas rain, and heading sweeps.
- Do not add a shop, a blog index, a pricing table, a map, live chat, a cookie banner, or a social feed; none of those belong on this page.
- Contact actions may use the fictional address hello@ledgerlane.example inside a sentence or button label, and that address must never be the final token of a sentence.
- The finished page must work as one self-contained build with no external accounts, keys, or private assets.

# Replica Specification

## §1 Palette and type

Use these exact colours as design tokens. Deep green ink is #132318, warm stone is #E4E1DA, paper white is #FFFCF5, soft cream is #F6F2EA, muted grey-green is #8D8C83, mid grey is #4A4A44, leaf green is #759534, slate teal is #43737C, signal lime is #E1FF76, bright lime is #D4FA36, and alert red is #D9383A. Pure white #FFFFFF appears only inside media placeholders and form fields. The page ground alternates paper white and soft cream, framed by hairline borders in warm stone, while the footer and selected dark panels invert to deep green ink with paper text. Signal lime is reserved for heading belt sweeps, small pins, active markers, and the arrow block of split buttons; it never carries body text. Alert red appears only for form validation hints.

Typography pairs a clean grotesque sans for display and body with a mono face for eyebrows, labels, numbers, and buttons. A free pairing in the same spirit is a neutral grotesque with a true monospace; choose licensed or freely available fonts and do not embed proprietary files. Body copy is commonly 16px, small body and navigation are 14px, captions and mono labels run 11px to 13px with open letter spacing, card titles sit near 24px to 32px, section headings near 40px to 48px, and the hero heading reaches 64px. Headings use tight line height near 105 percent and slight negative tracking; mono eyebrows are uppercase with wide tracking. Layout is a centred container with left and right hairline borders, so sections read as columns in one ledger sheet.

Two easing curves carry the system. The signature in-out curve is cubic-bezier(0.65, 0, 0.35, 1) for split buttons, case tracks, and persona cards. The soft arrival curve is cubic-bezier(0.16, 1, 0.3, 1) for stack cards and expanding panels. A third curve, cubic-bezier(0.25, 1, 0.35, 1), drives solution headings and the solution track, and the heading belt uses cubic-bezier(0.76, 0, 0.24, 1) in the stylesheet, although the rendered capture reports that sweep as linear, so preserve the rendered linear timing for the belt itself. Plain ease handles most colour and opacity feedback.

## §2 Sticky header and dropdown menus

The header is sticky at the top of the viewport, full width, with a bottom hairline and a transparent ground that gains a paper background once the visitor scrolls. That background change runs over 300ms with ease. On the left sits a simple wordmark for the fictional platform; in the centre, navigation links labelled Products, Solutions, Company, and Resources, with chevrons on the two links that open dropdowns; on the right, an angled build-with-us link. Navigation links change background and colour over 250ms with ease, chevrons rotate over 250ms with ease when their menu opens, and dropdown items change background and colour over 200ms with ease.

Each dropdown is a floating card under its link, holding three item cards with a small icon container, a title, and a one-line description. The Products menu lists Signal Collection, Signal Intelligence, and Decision Intelligence; the Solutions menu lists Lending, Insurance, and Wealth. The dropdown card fades, rises, and toggles visibility over 220ms with ease, each item card warms its background over 200ms, and each icon container nudges with a transform over 200ms. Menus open on hover and on keyboard focus, close on escape and on focus leaving, and never trap the pointer. On smaller screens the centre navigation collapses into a mobile menu with accordion rows; accordion chevrons rotate over 250ms with ease and sublinks change colour over 200ms with ease.

## §3 Hero with canvas rain and angled call to action

The hero fills the first viewport inside the bordered container. A mono eyebrow reads Powered by Ledgerlane, followed by a two-line display heading reading Systems of Intelligence, a second line reading Autonomous learning systems for regulated finance, and an angled split button labelled Build with us. Behind the type, a canvas layer draws a quiet field of falling signal marks and connecting threads in deep green and lime at low opacity, generated in script and paused when the hero leaves the viewport or reduced motion is preferred. A small email-style capture row may sit under the button, its wrapper and input changing background over 200ms with ease on focus, with an icon button that warms over 200ms. The hero heading is duplicated in a visually hidden accessible copy only if needed for the belt effect; screen readers must hear it once.

Section headings across the page use a belt sweep reveal: a lime belt wipes across the heading line while the text itself appears at the midpoint. The belt animates left and width from 0 to full width and out to the right over 900ms, rendered as linear, and the heading text fades to full opacity in 10ms after a 450ms delay. Script also nudges the whole heading block with opacity and transform transitions of 280ms and 320ms ease as it enters, so the belt, the text reveal, and the block settle read as one gesture. Trigger the sweep once per heading when it first enters view.

## §4 Logo marquee and case-story slider

Under the hero, a logo marquee carries fictional client wordmarks as labelled placeholders in a single track that translates from 0 to negative fifty percent over 30000ms linear, infinite, with the track content duplicated so the loop is seamless. Logos sit in muted grey-green, and each logo image changes filter and opacity over 250ms with ease on hover, warming toward full ink. A second, faster marquee variant used in an investor strip runs the same keyframes over 9000ms linear. Pause both marquees on hover, on focus within, and under reduced motion, where the track simply rests.

The case-story section is headed Intelligence at work and holds five fictional story cards on a horizontal track. Each card carries a mono category label such as Lending, New Business, or Wealth, a headline naming a fictional client outcome in plain words, a labelled image placeholder, and a Learn more split button. The track moves with a transform transition of 850ms on the signature in-out curve. Round slider buttons step the track one card at a time, changing background, transform, and opacity over 200ms with ease, and their arrow icons nudge over 200ms. Dragging the track with a pointer is supported, with a short script delay before a drag counts as a drag rather than a click, and keyboard arrows move the track when it is focused. Cards are about seventy-two percent of the track width up to 720px, with a maximum height near 400px, so the next card always peeks in from the edge.

## §5 Four-layer stack with video placeholders and signal dots

The platform section is headed The Stack That Makes It Possible, with the word Stack bracketed in mono type. Four numbered layers run in sequence: 01 Signal Collection, capture every signal with consent; 02 Signal Intelligence, turn data into insights that matter; 03 Decision Intelligence, decisions you can trust; 04 Autonomous Actions, act with confidence and a human in the loop. Each layer is a card about 260px wide on desktop, arranged around a central shield mark, connected by dashed flow lines whose mask position drifts from 0 to negative 240px over 5000ms linear, infinite. The central shield fades over 800ms with ease and settles with a transform over 800ms on the soft arrival curve. Layer cards start transparent and lowered by 30px, then arrive over 700ms on cubic-bezier(0.16, 1, 0.3, 1) for both opacity and transform, staggered with delays of 100ms, 250ms, 400ms, and 550ms in reading order. Inside a card, hover lifts the inner surface with transform and shadow over 300ms ease, the action arrow button changes background, colour, and transform over 250ms, and its arrow icon moves over 250ms.

Each layer card holds a muted, looping, inline video placeholder that loads lazily only when its card approaches the viewport, plays only while visible, and pauses when the tab hides. Label every placeholder with its layer name and a poster gradient in cream, stone, and lime; never autoplay with sound. Nine small signal dots float around the stack on independent cycles: durations of 3800ms, 4200ms, 3500ms, 4500ms, 3900ms, 4100ms, 3600ms, 4400ms, and 3200ms, delays of 0ms, 500ms, 1000ms, 1500ms, 800ms, 2000ms, 1200ms, 300ms, and 1800ms, all ease-in-out, infinite, alternate, rising 4px and scaling to 1.15 at the midpoint. Small pins on the flow lines change transform and background over 250ms with ease when their layer is active.

## §6 Solution stories with sliding track

The solutions section is headed Turn financial signals into lending advantage, with three switchable stories labelled Personal Finance Management, Lending, and Insurance, each with its own heading, description, icon set, and Learn more split button. Switching stories slides a track of story panels with a transform transition that the stylesheet declares at 750ms on cubic-bezier(0.25, 1, 0.35, 1) but the rendered capture measures at 650ms on the same curve, so build the track at the rendered 650ms. The story heading fades and moves over 350ms, opacity with ease and transform on cubic-bezier(0.25, 1, 0.35, 1), while script-driven description swaps run at 280ms ease. Heading preparation states for upward and downward travel disable transitions entirely so the incoming heading never slides from the wrong side. Story tabs are real buttons with selected state, arrow-key movement, and a lime pin marker that changes background over 250ms with ease. Only one story is visible at a time, and switching never changes page scroll position.

## §7 Persona cards

A section headed Built to work with you presents four personas in a row of expanding cards: Risk, Operations, Sales, and Product. Each card carries a mono role label, a one-line promise, and a short paragraph; Risk develops policies to foster growth and minimise risk, Operations cuts inefficiencies and boosts margins, Sales reaches targets with lead intelligence, and Product improves the experience with faster journeys. Cards rest at a compact height near 52px for their header row and expand to reveal the paragraph, moving with transform and background transitions of 350ms, transform on the signature in-out curve and background with ease. The active persona title fades over 300ms with ease. On desktop, hovering or focusing a card expands it while siblings compress; on touch, tapping toggles. Exactly one persona is expanded at a time, and the expanded card keeps its text fully readable without covering its neighbours.

## §8A Motion Table

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Page scroll | Header background colour | Transparent to paper white | 300ms | ease | Sticky header reacts to scroll | CSS transition, or WAAPI | Instant change | CDP rendered |
| Nav link hover or focus | Link background and colour | Rest to warm wash | 250ms | ease | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Dropdown open | Dropdown card opacity, transform, visibility | Hidden and lowered to visible | 220ms | ease | None | CSS transition, or WAAPI | Instant show | CSS-measured |
| Dropdown open | Chevron transform | Level to rotated | 250ms | ease | None | CSS transition, or WAAPI | Instant rotate | CSS-measured |
| Dropdown item hover | Item background, icon transform | Rest to warm wash, icon nudges | 200ms | ease | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Mobile accordion toggle | Chevron transform, sublink colour | Level to rotated, colour warms | 250ms chevron, 200ms colour | ease | Menu scrolls internally | CSS transition, or WAAPI | Instant change | CSS-measured |
| Heading enters view | Lime belt left and width | Width 0 to full, then out to right | 900ms | linear as rendered, cubic-bezier(0.76, 0, 0.24, 1) as declared | Scroll-triggered once | CSS animation, or WAAPI | Heading visible, no belt | CDP rendered |
| Heading enters view | Heading text opacity | 0 to 1 at belt midpoint | 10ms, delay 450ms | linear | Scroll-triggered once | CSS animation, or WAAPI | Text visible at once | CDP rendered |
| Heading enters view | Heading block opacity and transform | Lowered and transparent to rest | 280ms and 320ms passes | ease | Scroll-triggered | Script-set CSS transition, or WAAPI | Block at rest | CDP rendered |
| Hero idle | Canvas signal rain | Falling marks and threads, looping | Continuous while visible | Script-driven | Pauses offscreen | Canvas script, or static pattern | Static pattern | JS-measured |
| Hero capture focus | Email wrapper and input background | Rest to warm wash | 200ms | ease | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Logo strip idle | Logo track transform | TranslateX 0 to negative 50 percent | 30000ms, infinite | linear | None, pauses on hover | CSS animation, or WAAPI | Track rests | CDP rendered |
| Investor strip idle | Logo track transform | TranslateX 0 to negative 50 percent | 9000ms, infinite | linear | None, pauses on hover | CSS animation, or WAAPI | Track rests | CSS-measured |
| Logo hover | Logo image filter and opacity | Muted to full ink | 250ms | ease | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Case slider step or drag | Case track transform | Card position to next card position | 850ms | cubic-bezier(0.65, 0, 0.35, 1) | Manual buttons, drag, keys | CSS transition, or WAAPI | Instant slide swap | CSS-measured |
| Slider button hover | Button background, transform, opacity, arrow | Rest to highlighted, arrow nudges | 200ms | ease | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Split button hover or focus | Button gap | Closed gap to open gap | 300ms | cubic-bezier(0.65, 0, 0.35, 1) | None | CSS transition, or WAAPI | Instant gap | CSS-measured |
| Split button hover or focus | Main block background, colour, padding, clip-path | Rest to highlighted, angled edge shifts | 300ms | ease colour, cubic-bezier(0.65, 0, 0.35, 1) shape | None | CSS transition, or WAAPI | Instant change | CDP rendered |
| Split button hover or focus | Arrow block background, colour, width, padding, clip-path | Narrow to wider lime block | 300ms | ease colour, cubic-bezier(0.65, 0, 0.35, 1) shape | None | CSS transition, or WAAPI | Instant change | CDP rendered |
| Split button hover or focus | Arrow icon transform | Rest to nudged forward | 300ms | ease | None | CSS transition, or WAAPI | Instant move | CSS-measured |
| Stack section enters | Central shield opacity and transform | Transparent and lowered to rest | 800ms | ease opacity, cubic-bezier(0.16, 1, 0.3, 1) transform | Scroll-triggered | IntersectionObserver with CSS, or WAAPI | Shield visible at once | CDP rendered |
| Stack section enters | Layer card opacity and transform | Opacity 0 and translateY(30px) to rest | 700ms, delays 100ms, 250ms, 400ms, 550ms | cubic-bezier(0.16, 1, 0.3, 1) | Scroll-triggered, staggered | IntersectionObserver with CSS, or WAAPI | Cards visible at once | CDP rendered |
| Stack idle | Dashed flow line mask position | 0 to negative 240px, repeating | 5000ms, infinite | linear | None | CSS animation, or WAAPI | Dashes rest | CDP rendered |
| Stack idle | Nine signal dots transform | Rest to translateY negative 4px and scale 1.15, alternating | 3200ms to 4500ms, delays 0ms to 2000ms, infinite | ease-in-out | None | CSS animation, or WAAPI | Dots rest | CSS-measured |
| Layer card hover | Card inner transform and shadow | Rest to lifted | 300ms | ease | None | CSS transition, or WAAPI | Instant lift | CSS-measured |
| Layer action hover | Action button background, colour, transform, arrow | Rest to highlighted | 250ms | ease | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Pin activation | Pin core transform and background | Rest to lime active state | 250ms | ease | Follows active layer or story | CSS transition, or WAAPI | Instant change | CSS-measured |
| Solution switch | Story track transform | Story position to next story position | 650ms as rendered, 750ms as declared | cubic-bezier(0.25, 1, 0.35, 1) | Manual tabs only | CSS transition, or WAAPI | Instant story swap | CDP rendered |
| Solution switch | Story heading opacity and transform | Outgoing to incoming heading | 350ms | ease opacity, cubic-bezier(0.25, 1, 0.35, 1) transform | Manual tabs only | CSS transition, or WAAPI | Instant swap | CSS-measured |
| Solution switch | Story description opacity | 1 to 0 and 0 to 1 dissolve | 280ms | ease | Manual tabs only | Script-set CSS transition, or WAAPI | Instant swap | CDP rendered |
| Persona expand | Persona card transform and background | Compact to expanded | 350ms | cubic-bezier(0.65, 0, 0.35, 1) transform, ease background | None | CSS transition, or WAAPI | Instant expand | CSS-measured |
| Persona switch | Persona title opacity | Dim to full | 300ms | ease | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Form field focus | Field background, border, shadow | Rest to warm focus ring | 200ms | ease | None | CSS transition, or WAAPI | Instant ring | CSS-measured |
| Form error | Validation hint opacity and transform | Opacity 0 and translateY negative 4px to rest | 200ms | ease | None | CSS animation, or WAAPI | Hint visible at once | CSS-measured |
| Form submit | Primary button background, transform, shadow, arrow | Rest to pressed highlight | 250ms colour and shadow, 150ms transform, 200ms arrow | ease | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Form success | Submission banner opacity and transform | Lowered and transparent to rest | 300ms | ease | None | CSS animation, or WAAPI | Banner visible at once | CSS-measured |
| Footer idle | Footer dashed line mask position | 0 to negative 240px, repeating | 5000ms, infinite | linear | None | CSS animation, or WAAPI | Dashes rest | CSS-measured |
| Footer link hover | Link colour | Paper at low opacity to full paper | 250ms | ease | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Footer split button hover | Icon and text block colour, clip-path, transform, padding | Rest to lime highlight, angled edge shifts | 300ms | ease colour, cubic-bezier(0.65, 0, 0.35, 1) shape | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Generic fade-in | Small panel opacity and transform | Opacity 0 and translateY(3px) to rest | 300ms class timing | ease | Scroll-triggered where used | CSS animation, or WAAPI | Panel visible at once | CSS-measured |

## §9 Contact form with angled fields

A get-in-touch section invites a conversation beside a second quiet canvas rain field. The form holds first name, last name, business name, work email, phone, and a message area, arranged in pairs. Field wrappers are angled: the left field of a pair slants on its right edge and the right field slants on its left edge, so each pair reads as one split block. Wrappers and inputs change background over 200ms with ease on focus, and the text field itself changes background, border colour, and shadow over 200ms. Validation hints appear under a field in alert red, fading and rising from translateY negative 4px over 200ms with ease, and errors are announced to assistive technology with the field named. The primary button is an angled split button whose background and shadow change over 250ms, whose transform presses over 150ms, and whose triangle arrow moves over 200ms, all with ease. Submitting in this fictional build validates locally and shows a success banner fading and rising over 300ms with ease; it sends nothing anywhere. A direct line beside the form offers hello@ledgerlane.example within a sentence about writing instead of using the form.

## §10 Footer

The footer inverts to deep green ink inside the same bordered container. A dashed flow line runs across its top, drifting its mask position to negative 240px over 5000ms linear, infinite. Columns list Products with Signal Collection, Signal Intelligence, and Decision Intelligence; Solutions with Lending, Wealth, and Insurance; and Company with About, Questions, Terms and Privacy, and Sitemap. Footer links change colour over 250ms with ease. A large footer split button repeats the build-with-us invitation, its icon and text blocks changing colour, clip-path, transform, and padding over 300ms with the signature curve for shape and ease for colour. The closing row carries a fictional copyright line, two trust-badge placeholders labelled as independent audit placeholders, and social destinations as plain text links. No real certification, registration number, or client name appears anywhere.

## Responsive

At 1100px and below, stack cards narrow and the case cards widen toward the full track. At 1024px and below, persona cards wrap two by two and solution panels stack heading above description. At 860px and below, the centre navigation gives way to the mobile accordion menu, dropdown cards become accordion rows, and the hero heading steps down from 64px toward 48px. At 768px and below, stack layers list vertically around the shield, flow lines turn vertical, form pairs stack with their angled edges softened, and footer columns wrap. At 600px and below, split buttons stretch full width, the logo marquee keeps its 30000ms loop at smaller logo height, and case cards take nearly the full width with the next card still peeking. At 480px and below, mono labels stay at least 11px, tap targets stay at least 44px tall, and the page never scrolls sideways. At 360px and below, hero type steps down again and persona headers truncate gracefully. These values come from the stylesheet breakpoints; phone-width rendered confirmation was not captured in this pass, so verify the smallest widths on a real device before release.

## What does not exist

There is no shop, no checkout, no pricing table, no blog index, no documentation portal, no account sign-in, no live product dashboard, no map, no live chat, no cookie banner, no advertising, and no social feed. There are no real client logos, no real certification marks, no registration numbers, and no statistics presented as fact. Video exists only as the four labelled layer placeholders, and sound never plays. If an element is not described in this specification, leave it out rather than inventing a new feature.

## Build

Build one self-contained page with semantic landmarks: sticky header with navigation and dropdowns, main with hero, marquee, case slider, stack, solutions, personas, and contact sections, then the footer. Keep fictional clients, stories, layers, solutions, and personas in one data list so headings, tracks, and menus never disagree. Drive heading belt sweeps, stack card arrivals, and shield entry from an intersection observer that fires once per element, drive the hero and contact canvas rain from a small script that pauses offscreen and under reduced motion, and load each layer video placeholder lazily as its card approaches. Implement dropdowns, solution tabs, persona expansion, the case slider, and the mobile accordion as real buttons with expanded and selected states, escape-to-close where a panel opens, and visible focus throughout. Announce story switches, slider position, and form outcomes through a polite live region.

## Verify

Check the header first: dropdowns open by hover, focus, and touch, close on escape, and the header ground changes on scroll. Read the hero, confirm the canvas rain pauses offscreen, and watch each section heading sweep once with its text appearing at the belt midpoint. Let the logo marquee loop, pause it by hover and focus, step and drag the case slider through all five stories, and confirm the next card always peeks. Scroll the stack into view and confirm the shield, the four staggered cards, the drifting dashes, the nine floating dots, and lazy video placeholders that play only while visible. Switch all three solution stories and confirm the track timing, heading swap, and description dissolve agree. Expand each persona by hover, focus, and tap. Submit the form empty to see validation hints, then complete it to see the success banner, and confirm nothing is sent. Resize through 1100px, 1024px, 860px, 768px, 600px, 480px, and 360px widths and confirm no sideways scrolling and no covered controls. Enable reduced motion and confirm marquees, dashes, dots, rain, and sweeps stop while all content remains reachable. Finally, search the finished build for any real-world company name, any currency symbol or code, and any contact address that ends a sentence, and confirm none are present.
