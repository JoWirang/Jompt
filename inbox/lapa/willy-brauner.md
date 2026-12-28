---
title: Tomas Veldmar — Front-End Engineer and Design Systems Index
sourceUrl: https://willybrauner.com/
siteType: Portfolio
author: agot
tags: portfolio, front-end engineer, works index, design systems, minimal
---
# Tomas Veldmar — Front-End Engineer and Design Systems Index

## Role

You are a senior front-end engineer building a single-page portfolio homepage for Tomas Veldmar, a fictional freelance front-end engineer who builds design systems and interactive experiences for ambitious studios and agencies. The mood is quiet, precise and almost typographic: a near-white ground, black Inter text at one modest size almost everywhere, one large section title, a long chronological index of work rows, and motion that is felt in the entrances and hovers rather than seen as decoration. You care about exact measured motion, honest labelling of which timings were recorded in a rendered browser session and which were read from served code, and never inventing a hero, a portrait, a testimonial or a pricing block the reference does not have.

## Goal

Build one self-contained page that recreates the reference homepage structure and behaviour: a slim header carrying the name and role on the left, an availability note, four navigation entries and a round theme button; a works section titled with a year range, three filter entries with counts, and a long list of year, title and collaborator rows whose thumbnails fade in as they load and whose hover state is a single sliding background panel; a short closing statement with links to an about page and a journal; and a footer with a newsletter form, a copy-email control, social links, a local clock line and a copyright line. Every name, project, collaborator, date and link in your build is invented for Tomas Veldmar. Every thumbnail is a labelled placeholder panel, never a copied or hotlinked asset.

## Rules

- Invent all copy. Do not reuse any real person name, studio name, project title, client name or place name from any reference; the fictional identity above is the only identity on the page.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence; for example, write to hello@tomasveldmar.example for a first conversation about a project. Include no telephone number, no postal address and no amount of money anywhere on the page.
- No video element and no autoplaying media: the served homepage contains no video tag, so thumbnails are still placeholder panels with a text label naming the invented project.
- Keep the page to one column of index rows on a near-white ground. Do not add a hero image, a marquee, a logo wall, a services grid, a testimonial carousel or a contact form beyond the footer newsletter field.
- Motion values in section 8A are measured. Where a row says CDP, the timing was recorded from animation events in a rendered session; where it says CSS, it was read from the served stylesheet and not separately recorded. Do not round the easings into generic keywords.
- Respect prefers-reduced-motion: entrances become instant, the sliding hover panel stops sliding, and the theme icon stops rotating, while all content and controls remain fully usable.
- The newsletter form and the copy-email control are front-end only. Submitting shows an inline confirmation state; copying writes the example address to the clipboard and swaps the label to a copied confirmation. Nothing is sent to a server.

# Replica Specification

## §1 Palette and type

Ground and ink, measured from served custom properties and computed styles at a 1920 by 1000 viewport:

- Page background: #FAFAFA, a warm near-white. Body text and headings: #000000.
- Separator and hairline colour: #EBEBEB. Works-row hover background and thumbnail ground: #EBEBEB, deepening to #E0E0E0 on thumbnail hover. Tag ground: #E6E6E6.
- Accent, used sparingly for the active filter label and focus states: #22968F, with the softer companion #52B7B3 for tinted tag grounds at low opacity.
- Secondary ink for collaborator labels and footer meta: a neutral grey in the #3D3D3D family, lightening toward #9E9E9E for the quietest meta text.
- Dark theme, toggled by the round header button: background #0C1017, primary text #ACB5C7, separators and panels stepping through #121A21, #172029 and #1E2A36 tones. The theme swap itself is a colour transition, not a flash: colour, background-color and border-color each run 150ms with cubic-bezier(0.25, 0.46, 0.45, 0.94), the single most repeated transition in the served stylesheet, appearing 65 times.
- Focus ring: a 2px solid outline in the accent family with a 2px offset on filter entries and buttons, visible only for keyboard focus.

Type:

- One family does almost everything: Inter, with a generic sans-serif fallback, antialiased, geometric precision text rendering. A display cut of the same family may be named for the largest title, but the visual difference is negligible and the fallback must look identical in weight.
- The root font size is fluid, computed from viewport width and height, so the rem-based sizes in the stylesheet land near their nominal pixel values at desktop widths. At 1920 by 1000 the header name, navigation, work rows and footer all compute to about 17.7px, the filter entries to about 17.2px, and the works section title to about 47.9px. At a 390 by 844 mobile viewport the header name computes to about 17.1px and the page is about 2888px tall against about 2683px on desktop, with no horizontal overflow at either size.
- Weights: 400 for body and rows, 500 for filter entries and emphasised labels, 600 sparingly for the section title. Line height is generous, roughly 27px on 17px text, so rows breathe.
- The section title is the only large type on the page. Everything else, including the name in the header, stays at reading size; hierarchy comes from position, counts and whitespace, not from scale.

## §2 Header

A slim, full-width header on the page ground, height roughly the header token plus 12px, contents vertically centred, with 24px side margins aligning to the content grid. Left: the name and role as one link, set as Tomas Veldmar, a slash, then Front-end engineer, in the standard 17.7px size. Beside or beneath it, a quiet availability note in the form Next availability: Q1 2027, invented for this build and kept as a plain text note, never a badge with a pulsing dot.

Right: four ghost navigation entries, Works, Journal, About and Contact, each a borderless button-like link with 8px vertical and 16px horizontal padding, a 6px radius, and a transparent ground that fills on hover over 200ms with cubic-bezier(0.25, 0.46, 0.45, 0.94). The current entry carries an active state. Contact behaves as a button rather than a page link, opening the footer contact area or a small panel; keep it a button element for honesty. At the far right, a round theme button about 19px across for its rotating inner mark, with a faint 5 percent black ground at rest.

On narrow screens the four entries collapse behind a Menu toggle in the header; the opened mobile menu lists the same four entries, then a row of social links. The toggle and entries keep the same padding, radius and hover timing as desktop. The header wrapper itself has a long transform transition, 2200ms with cubic-bezier(0.19, 1, 0.22, 1), used when it slides by 12px between states; preserve that slow settle rather than snapping, and disable it under reduced motion.

## §3 Works heading and filters

Below the header, generous top whitespace, then the section title Works 2013–2026 at about 48px, weight 600, black on the near-white ground, aligned to the same 24px margin. The title words enter with the page entrance described in section 8A.

Under the title, a filter row of three entries: Selected with count 26, All with count 53, and Discover with count 156. Each entry is inline-flex, 5px vertical and 12px horizontal padding, 6px radius, 500 weight, about 17.2px, with the count set smaller and raised beside the label. The active entry, Selected by default, takes the accent colour #22968F; inactive entries are black and fill with the ghost hover ground on hover or keyboard focus over 150ms to 200ms with cubic-bezier(0.25, 0.46, 0.45, 0.94). Pressing an inactive entry removes the transition duration for the pressed state, so the press feels instant, then restores it on release. Choosing a filter re-renders the row list with the same entrance stagger as first load; counts never change.

## §4 Works index

The core of the page: a chronological index of 26 selected rows by default, newest first, spanning 2026 back to 2013. Each row is one link, about 58px tall, laid out as year, project title, and a right-aligned collaborator label in grey, for example a year, an invented title such as Harbourlight Configurator, and a label in the form with North Pier Studio or freelance. Invent all 26 titles and collaborators; mix studio collaborations and freelance rows, and let a few rows be marked private, shown with a small lock-like label and no thumbnail strip, exactly as a quiet index would.

Behind the list sits a single absolutely positioned hover panel, full list width, 58px tall, 8px radius, ground #EBEBEB, initially transparent. When any row is hovered or keyboard-focused, the panel fades to full opacity over 200ms and slides vertically to the hovered row index, transform running 400ms with cubic-bezier(0.165, 0.84, 0.44, 1), so moving down the list feels like one panel gliding rather than 26 separate highlights. The hovered row title and year deepen to full black. On touch devices there is no hover panel; rows simply remain tappable links.

Some rows carry a horizontal strip of small thumbnails, each about 32px tall, auto width, inline-block with 16px gaps, starting at opacity 0 and fading to opacity 1 over 400ms with cubic-bezier(0.215, 0.61, 0.355, 1) once loaded. In the recorded session 23 such thumbnail fades fired. In your build each thumbnail is a labelled placeholder panel in #EBEBEB with the invented project name in small grey text; simulate the load fade by revealing them in row order after first paint, never by hotlinking imagery. A shimmering placeholder animation exists in the wider stylesheet for other pages; it was not a genuine homepage event and must not be replicated here.

Rows enter on load and on filter change with a Web Animations entrance: 600ms duration, a spring-like linear easing curve that overshoots slightly past 1 around the middle before settling, delays staggered by 15ms per row starting at 0ms, so the first rows land at 0, 15, 30, 45ms and so on through the visible list. The same 600ms curve and 15ms stagger drive the section title words and the filter entries, which enter just before the rows. Keep the overshoot subtle; this is a settle, not a bounce.

## §5 Closing statement

After the last row, a short paragraph at reading size, maximum width roughly two thirds of the content column: a freelance front-end engineer since 2013, working with ambitious studios and agencies, with inline links to an about page and a journal, and an invitation to write a few lines. Write it in your own invented wording for Tomas Veldmar; write to hello@tomasveldmar.example for a first conversation, with the address mid-sentence as shown here. Inline links take the standard 150ms colour, background and border transition and a visible focus ring.

## §6 Footer

A footer separated by a 1px #EBEBEB top border, 48px vertical padding, columns wrapping with 42px and grid-gutter gaps. Contents, in order:

- A newsletter block: a line asking whether the reader wants the next article, an invitation to subscribe, an email input with only a bottom border, 43px tall, 17px text, placeholder in quiet grey, border colour transitioning over 300ms with cubic-bezier(0.215, 0.61, 0.355, 1) on focus, and a Subscribe button in the ghost style. Submitting a valid address swaps in an inline confirmation; an invalid one marks the field without shaking or moving layout.
- A contact block repeating the availability note, then a copy-email control showing the example address with a Click to copy hint that swaps to a copied confirmation after use, the label change animated with the header icon timing in section 8A.
- A link column: Email, then social entries for a code host, a microblog, a professional network and a photo network, plus an RSS entry, all invented labels pointing at example-domain addresses, ghost style, 200ms hover fill.
- A meta line: Legal, Newsletter and Login entries, a location and live local time line in the form Studio city, 05:28 AM with the clock updating once a minute, and a copyright line with an invented year and the fictional name.

Nothing in the footer is a form posting to a server, a map, or a postal address.

## §7 Theme and states

The round header button toggles the dark theme: background #0C1017, text #ACB5C7, hover panel and thumbnail grounds stepping to the dark panel tones, accent unchanged. The swap animates colour, background-color and border-color at 150ms with cubic-bezier(0.25, 0.46, 0.45, 0.94) across the page. The button inner mark rotates 30 degrees on hover, transform 800ms with cubic-bezier(0.175, 0.885, 0.32, 1.275), transform origin centred, and the recorded session captured that 800ms rotation transition firing. Persist the choice in local storage and respect the operating system colour scheme on first visit. Every interactive element has a keyboard focus state at least as visible as its hover state; the works hover panel must also respond to row focus, not only to the pointer.

## §8A Motion Table

Trust order: CDP recorded events first, then served CSS, then JS literals. The recorded session produced 70 genuine animation events after excluding any consent, loader, spinner, skeleton, player, challenge and shimmer artefacts; none of those artefact classes appeared as genuine homepage motion. JS chunks contained a general animation engine with a default duration of 1000ms and linear easing, but the homepage entrances override it with the 600ms curve below, so the engine default must not be used for visible motion.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Section title words, transform and opacity | Offset and transparent to resting and opaque | 600ms, delays 0ms and 15ms | Spring-like linear curve overshooting to about 1.028 near 42 percent, settling to 1 | None, load only | Web Animations API; free alternative is CSS keyframes with the same curve | Instant, no offset | CDP |
| 2 | Page load | Filter entries, transform and opacity | Offset and transparent to resting and opaque | 600ms, delays 30ms, 45ms, 60ms | Same spring-like linear curve | None | Web Animations API; CSS keyframes alternative | Instant | CDP |
| 3 | Page load and filter change | Work rows, transform and opacity | Offset and transparent to resting and opaque | 600ms, stagger 15ms per row from 0ms through at least 255ms | Same spring-like linear curve | Rows below the fold still run on load, not on scroll | Web Animations API; CSS keyframes alternative | Instant, all rows visible | CDP |
| 4 | Thumbnail load | Row thumbnail panels, opacity | 0 to 1 | 400ms, no delay, 23 recorded | cubic-bezier(0.215, 0.61, 0.355, 1) | Fires as each panel is revealed | CSS transition on a loaded class; no library needed | Opacity 1 immediately | CDP and CSS |
| 5 | Pointer hover or keyboard focus on a row | Sliding hover panel, transform and opacity | Previous row position and transparent to hovered row and opaque | Transform 400ms, opacity 200ms | Transform cubic-bezier(0.165, 0.84, 0.44, 1); opacity cubic-bezier(0.25, 0.46, 0.45, 0.94) | Panel tracks row index while list scrolls normally | CSS transition with a custom property for row index; no library needed | Panel appears instantly at the row, no slide | CSS |
| 6 | Hover on navigation, footer and social entries | Ghost button background-color | Transparent to ghost hover ground | 200ms, no delay | cubic-bezier(0.25, 0.46, 0.45, 0.94) | None | CSS transition | Colour change instant | CDP and CSS |
| 7 | Hover on filter entries | Filter background-color and colour | Transparent and black to hover ground; active label accent #22968F | 150ms to 200ms; pressed state duration 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | None | CSS transition | Instant | CSS |
| 8 | Header state change | Header wrapper transform | Resting to translated by 12px and back | 2200ms, no delay, recorded twice | cubic-bezier(0.19, 1, 0.22, 1) | Tied to header state, not scroll position | CSS transition | No translation | CDP and CSS |
| 9 | Hover on theme button | Theme mark rotation | 0 degrees to 30 degrees | 800ms, no delay | cubic-bezier(0.175, 0.885, 0.32, 1.275) | None | CSS transition | No rotation | CDP and CSS |
| 10 | Header icon swap, including copy confirmation | Header entry icons, play in and play out | Hidden to shown, then shown to hidden | In 600ms, out 400ms | In: spring-like linear curve overshooting to about 1.067; out: cubic-bezier(0.165, 0.84, 0.44, 1) | None | Web Animations API; CSS keyframes alternative | Instant swap | CDP |
| 11 | Theme toggle | Page colour, background-color, border-color | Light tokens to dark tokens and back | 150ms each property | cubic-bezier(0.25, 0.46, 0.45, 0.94) | None | CSS transition on custom properties consumers | Instant swap | CSS |
| 12 | Focus in newsletter input | Input border-color | #EBEBEB to accent family | 300ms, no delay | cubic-bezier(0.215, 0.61, 0.355, 1) | None | CSS transition | Instant | CSS |
| 13 | Hover on inline text links | Link colour, background-color, border-color | Resting to hover state | 150ms each property | cubic-bezier(0.25, 0.46, 0.45, 0.94) | None | CSS transition | Instant | CSS |

No scroll-triggered reveal, parallax, marquee or pinned section was recorded on this homepage; scrolling is plain document scroll, and rows already entered on load stay entered. Do not add scroll animations to fill the page.

## Responsive

Breakpoints in the served stylesheet: 375px, 540px, 768px, 1024px, 1280px, 1440px and 1680px, with the heaviest changes at 768px. Below 768px the header collapses to name, availability note and Menu toggle; the works title stays large but wraps within the 24px margins; filter entries wrap to a second line if needed; work rows keep year, title and collaborator on one line where possible, truncating the title before the year, and thumbnail strips shrink or hide rather than causing overflow. At 390 by 844 the recorded page had no horizontal overflow, header text about 17.1px, and total height about 2888px. Footer columns stack vertically with the newsletter block first. Hover-only behaviour, the sliding panel and theme rotation, is disabled where hover is unavailable, replaced by focus and tap states with the same colours. The fluid root size means text grows gently on very wide screens; cap the content column so rows never stretch beyond a readable index width, keeping the 24px minimum side margins.

## What does not exist

- No hero photograph, portrait, video, canvas scene or WebGL element on the homepage, despite the wider site containing interactive experiments elsewhere.
- No services, pricing, testimonial, client logo or awards section; the index and its counts carry the credibility.
- No search field, tag cloud or sorting control beyond the three filter entries.
- No cookie or consent banner is part of the design, and no consent control may be added or replicated.
- No loading spinner, skeleton screen or shimmer placeholder is part of the finished homepage experience.
- No postal address, telephone number, map or amount of money anywhere.
- No back-to-top button and no sticky call-to-action bar; the header alone persists.

## Build

Build as one self-contained HTML page with embedded CSS and a small script, or as a component page in any framework that can reproduce the measured values exactly. Use semantic landmarks: header, main, a works section with a list of row links, and footer. Data-drive the 26 rows from an array of year, invented title, invented collaborator and private flag, so filter changes re-render with the 15ms stagger. Implement entrances with the Web Animations API using the 600ms spring-like linear curve; a CSS keyframes version with the same curve and delays is an acceptable free alternative, and no animation library is required. Implement the sliding hover panel with one absolutely positioned element, a row-index custom property, and the 400ms and 200ms transitions from the table. Theme tokens live in custom properties switched by a data attribute on the root, persisted in local storage, initialised from the colour scheme preference. Thumbnails are placeholder panels with labels and the 400ms opacity fade. The copy-email control uses the clipboard API with a graceful fallback message. The clock updates once a minute. Keep total script small; the page must remain fully readable with JavaScript disabled, showing all rows, filters as plain labels, and the footer intact.

## Verify

- Header shows the fictional name and role, availability note, four entries and theme button; mobile shows the Menu toggle with the same entries.
- Works title, three filters with counts 26, 53 and 156, and 26 invented rows from 2026 to 2013 render with no real names anywhere; search the built page for any reference identity and confirm zero matches.
- Entrances run at 600ms with 15ms stagger and the spring-like curve; thumbnails fade at 400ms; hover panel slides at 400ms and fades at 200ms; ghost hovers fill at 200ms; theme mark rotates 30 degrees over 800ms; header wrapper settles over 2200ms; all easings match section 8A exactly.
- Dark theme swaps to #0C1017 ground and #ACB5C7 text over 150ms and persists across reload.
- At 390 by 844 there is no horizontal overflow and the footer stacks; at 1920 by 1000 text computes near 17.7px and the title near 47.9px.
- With reduced motion enabled, content appears instantly, the panel does not slide, and every control still works by keyboard with a visible focus ring.
- Newsletter validation, copy-email confirmation and the minute clock all work without any network request, and no video, spinner, skeleton, consent banner or shimmer appears at any point.
