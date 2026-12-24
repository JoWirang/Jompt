---
title: Ledgerwing — Agentic Back-Office Operations
sourceUrl: https://www.dayos.com/
siteType: Tech & SaaS
author: agot
tags: agentic ai, enterprise operations, erp automation, yellow accent, demo carousel
---

# Ledgerwing — Agentic Back-Office Operations

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional agentic-AI company that operates enterprise back-office systems on behalf of its customers. The pitch is blunt and confident: instead of another consulting firm billing by the ticket, software agents log into the systems a company already runs, do the configuration, reporting, compliance and close work, and validate the result. The design voice matches the pitch — black and white, condensed uppercase headlines at poster scale, one electric yellow accent, mono labels, and product demonstrations shown as framed films and interface panels rather than lifestyle photography. You care about exact measured motion values, honest labelling of evidence, and a page that reads like an operations console crossed with a manifesto.

## Goal

Build one self-contained page that recreates the reference structure and behaviour with entirely invented copy: a fixed header with grouped navigation and a demo call to action, an opening section with a two-line masked headline, supporting copy, two calls to action, a proof line and a framed product film with playback controls and example tabs, a manifesto sequence built around three giant words, a statement band with a second film, a use-case carousel, a back-office section with a logo marquee of generic system categories, a departments section with five selectable function panels, a final demo call to action, and a dense footer with contact, community, platform, resources and company columns. All company, product, customer, system and statistic names are invented or genericised for the fictional company in the title. Media appears as labelled placeholder boxes or locally generated panels, never as copied or hotlinked assets.

## Rules

- Invent every word of visible copy. Do not reuse any real company name, product name, customer name, partner name, slogan, statistic or sentence from the reference, and do not name real enterprise software vendors; refer to system categories generically, such as finance suite, people suite and procurement suite. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder boxes with short text labels for every film, screenshot, logo, portrait and illustration. A placeholder states what belongs there, for example a journal-entry validation film placeholder, and keeps the aspect ratio, border treatment and caption style specified below.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence. Write amounts and counts in words or plain numerals with no currency symbol and no currency code anywhere; a per-ticket cost is a plain number written beside its label.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, staggers and easing curves. Rows labelled CSS-measured or JS-measured were read from served code rather than triggered in a rendered session, so implement them faithfully but do not invent extra states around them.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML, roughly forty served stylesheets, the main JavaScript bundle, and rendered capture sessions that loaded and scrolled the page and recorded the animations the browser actually started. There was no freehand live browsing session. The rendered capture confirmed the opening masked-headline and supporting-element entrances listed as CDP-rendered in section 8A; deeper scroll, carousel and panel states are described from code literals and labelled accordingly. The captured document in the rendered session was partial, so mobile measurements from that session are not claimed; responsive behaviour below is described from the served stylesheet breakpoints.
- Reduced motion is a first-class requirement. Every animated row in section 8A names its reduced-motion fallback, and the global rule in the Responsive section applies on top of each row.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics and no network calls at runtime. Fonts may be loaded from a public font service or substituted with the free alternatives named in section 1.
- Demo honesty: schedule-a-demo buttons open a simple invented form or mailto-style panel using the example domain; they never attempt a real booking, never collect credentials for any real system, and never imply a real company exists behind the page. The product films are placeholders with play affordances, not real recordings.

# Replica Specification

## §1 Palette and type

The palette is black, white, a neutral grey ladder, one electric yellow, and a set of pastel pillar tints used to colour-code product areas. Use these exact values:

- Ink black: #000000, headlines, header text, dark sections and primary buttons.
- Paper white: #FFFFFF, page ground, light sections and text on black.
- Signal yellow: #FFF100, the accent — highlights, active tabs, marker strokes behind key words, focus emphasis and small status fills. Its translucent forms, yellow at roughly eighteen percent and twelve percent opacity, wash panels and hover states.
- Near-black panels: #0B0B0B, #1E1E1E and #212121, dark cards and the film frame.
- Grey ladder: #F3F3F3 and #E5E5E5 for light section grounds, #DBDBDB and #C6C6C6 for hairlines and disabled states, #979797 for secondary text, #444444 and #2F2F2F for strong secondary text on light grounds.
- Pillar tints, each a pale ground with a deep ink: blue #BEF3FF on #000A3D, green #D1FFCA on #0A2D05, orange #FFE0C4 on #4C0A01, pink #FFD5F8 on #3D0E35, purple #E7CFFF on #190031. Saturated partners #00D1FF, #00FD74, #FF6838, #FF7EF2 and #8000FF appear only as small dots, chart strokes and icon fills.
- Error red: #C9372C on #FFECEB, form validation only.

Type uses one family in three cuts. The text cut is a neutral grotesque in weights from light to black for body copy at 16px to 18px with line-height near 1.45; substitute Inter or Neue Haas-style free grotesques. The condensed cut carries the giant uppercase headlines, tight letter-spacing near -0.01em and line-height near 0.92, scaled with viewport units so a three-word manifesto line can fill the width; substitute Archivo Expanded is wrong — use a true condensed such as Oswald, Archivo Narrow or Barlow Condensed in semibold. The mono cut labels eyebrows, tabs, captions, counters and footer headings, uppercase at 11px to 13px with letter-spacing near 0.08em; substitute IBM Plex Mono or Azeret Mono. Eyebrows often pair a small yellow square or dot with mono text. Buttons are pill or near-pill, black on white or yellow on black, with an arrow glyph that nudges on hover.

Section rhythm alternates white, pale grey and black grounds with large vertical padding, roughly 96px to 160px on desktop. Content width is fluid with side padding near 24px to 48px. Cards use 16px to 24px corner radius, 1px hairlines, and soft shadows only on the film frame and floating panels.

## §2 Header and navigation

A fixed header carries the wordmark at left, grouped navigation in the centre — platform, use cases, resources, company — and a schedule-a-demo button at right. Groups open dropdown panels listing entries with small descriptions; on the reference these entries repeat in the served markup for desktop and mobile, and the replica should implement one accessible menu per group with button, expanded state and Escape to close. The header starts transparent over the opening section and gains a white ground with hairline after scrolling. A mobile menu button opens a full-screen panel with the same groups as accordions and the demo action pinned at the foot.

## §3 Opening section and product film

The opening section is white. An eyebrow in mono names the product category. The headline is two masked lines in condensed uppercase, each line rising from behind an overflow-hidden mask, stating that the company was born in the agent era rather than bolted onto it — invent equivalent wording. Supporting copy explains that the agent logs into the customer's existing systems, does the work and validates the result, with implementation, support and custom automation on one platform. Two actions follow: calculate savings, and watch the agent complete real work. A proof line promises production readiness in a short stated window and measurable outcomes within a stated number of weeks; invent the figures.

Below or beside the copy sits the product film: a framed, rounded panel labelled as a live demo environment, showing a placeholder interface for a general-ledger implementation request that blocks invalid company, cost-centre and product-line values at journal entry. The frame carries a play button, a playback-speed label, and a progress hairline. Under the frame, three example tabs — implement, operate, automate — each with a count of examples, switch the film placeholder and its caption. Selecting a tab marks it with the yellow accent and restarts the placeholder progress. No real video file is required; a labelled animated placeholder panel is correct, although the reference does serve real muted films and the replica structure must keep the film slot, poster area and controls.

## §4 Manifesto sequence and statement band

A black manifesto section builds an argument in three giant condensed words, each word its own full-width line with a short paragraph beside or beneath it: first the supply of new engineers, then the gap legacy software leaves, then the claim that the agent closes that gap with software rather than labour. Words reveal with masked rises as they enter the viewport, and the section may pin briefly while the three beats advance; if pinning is implemented it must release cleanly and never trap scrolling. Invent the statistics and wording; keep the three-beat structure and the scale.

A statement band follows, white or yellow-washed, with a large condensed claim about revolutionising how good work gets done, two short paragraphs contrasting per-ticket consulting costs with agents operating across existing systems, and a second film placeholder with a play control showing a lifecycle loop of implementing, operating and compounding. The band ends with a heading inviting the visitor to supercharge their existing finance and people systems, with one supporting sentence.

## §5 Use-case carousel

A carousel presents use-case cards: exploring a use-case library, going beyond keep-the-lights-on support with an annual custom agent, streamlining manual processes with agentic workflows, and reducing month-end close time by a stated percentage. Each card has a pillar tint, a heading, two sentences and a more-details link. Controls include previous and next buttons, slide indicators labelled by number, and play-pause for autoplay. Autoplay, if implemented, pauses on hover, focus and reduced motion, and advances at a calm interval; the reference carousel library defaults are acceptable if the measured transition rows in section 8A are honoured for card entrances. Cards are reachable by keyboard and the carousel region is labelled.

## §6 Back-office section and system marquee

A section headed with a claim about finally understanding the back office explains that the company operates systems rather than merely connecting to them, encoding decades of implementation experience into agents that execute inside the system of record. Beneath it, a marquee scrolls generic system-category names — finance suite, people suite, procurement suite, service desk, planning suite, collaboration suite — repeated twice for a seamless loop, in mono or condensed type with small separator marks. The marquee pauses under reduced motion and on hover. Do not name real vendors.

## §7 Departments, final call to action and footer

A departments section claims every department runs on systems engineering — configuration, reporting, compliance and close — and that the agent automates the portion platforms cannot solve out of the box. Five selectable panels cover accounting, human resources, procurement, information technology and finance, each with a pillar tint, an icon placeholder, a heading, two sentences and a more-details link. On desktop the panels form a row or grid with the selected panel expanded; on mobile they become an accordion or stacked cards. Previous and next controls move selection.

The final call to action is a dark or yellow band: schedule a demo, one sentence about transforming how work works, a button to book an intro, and a secondary about-us link. The footer is black with a contact block inviting questions by email at the example domain, a community-support block, and columns for platform, use cases, resources and company, followed by a back-to-top control, a copyright line with an invented company name and year, an invented address, social links as text, and legal links for terms, privacy and cookie settings. A cookie-settings control may exist in the footer; no consent banner is required in the replica structure.

## §8A Motion Table

Evidence labels: CDP-rendered means the animation was recorded starting in rendered capture sessions that loaded and scrolled the page. CSS-measured means the value was read from transition and animation declarations across the served stylesheets, with custom properties resolved. JS-measured means the behaviour was read from the served script bundle. The stylesheet defines a five-step duration scale and one shared easing used throughout: micro 150ms, interface 280ms, state 420ms, narrative 750ms and cinematic 1100ms, all with cubic-bezier(0.22, 1, 0.36, 1) unless a row says otherwise. A library of named easings also exists in the tokens — quad, cubic, quart, quint, back, expo and sine variants — but component declarations overwhelmingly use the shared easing; implement the shared easing and keep the named library available. Under prefers-reduced-motion, every row below collapses to an instant state change, loops stop, carousels do not autoplay, and content is fully visible without scrolling; this global fallback applies even where a row repeats it.

| # | Element and trigger | Property, from to | Duration, delay, stagger | Easing | Source | Reduced-motion fallback |
|---|---|---|---|---|---|---|
| 1 | Opening headline line one, page load | transform translateY(100 percent) to 0 inside overflow mask | 550ms, delay 150ms | cubic-bezier(0.22, 1, 0.36, 1) in CSS; rendered capture reported linear, implement the CSS curve | CDP-rendered, mask-up animation recorded | Line visible instantly |
| 2 | Opening headline line two, page load | transform translateY(100 percent) to 0 inside overflow mask | 550ms, delay 230ms, an 80ms stagger after line one | cubic-bezier(0.22, 1, 0.36, 1) in CSS; rendered capture reported linear | CDP-rendered, mask-up animation recorded | Line visible instantly |
| 3 | Supporting copy, call-to-action row and proof line, page load | opacity 0 to 1, transform translateY(16px) to 0 | 550ms, delay 350ms, all three together | cubic-bezier(0.22, 1, 0.36, 1) in CSS; rendered capture reported linear | CDP-rendered, three rise animations recorded | Visible instantly |
| 4 | Product film frame, page load | opacity and filter resolve from dimmed placeholder to full | 600ms, delay 500ms | cubic-bezier(0.22, 1, 0.36, 1) in CSS; rendered capture reported linear | CDP-rendered, resolve animation recorded | Frame visible instantly |
| 5 | Section reveal blocks, scrolled into view | opacity 0 to 1, transform translateY(24px) to 0 | 750ms narrative token, both properties | cubic-bezier(0.22, 1, 0.36, 1) | CSS-measured, repeated pattern | Visible instantly |
| 6 | Card reveal variant, use-case and department cards | opacity 0 to 1, transform translateY(20px) to 0, box-shadow deepening | 750ms, shadow on same token | cubic-bezier(0.22, 1, 0.36, 1) | CSS-measured | Cards visible instantly |
| 7 | State change, tabs and selectable panels | opacity, transform and border-color between rest and selected | 420ms state token | cubic-bezier(0.22, 1, 0.36, 1) | CSS-measured, repeated pattern | Instant selection change |
| 8 | Interface micro-interaction, buttons and menu items | color, background and border-color between rest and hover | 150ms micro token | ease for colour-only rows; shared easing where transform is included | CSS-measured, repeated pattern | Instant colour change |
| 9 | Navigation link colour, hover and focus | color between grey and black | 280ms interface token | ease, token carries duration only | CSS-measured, most frequent transition | Instant colour change |
| 10 | Dropdown and overlay panels, open and close | opacity 0 to 1, transform translateY(8px) to 0, visibility toggled at end | 280ms, visibility delayed by the same 280ms on close | cubic-bezier(0.22, 1, 0.36, 1) | CSS-measured | Panel appears instantly |
| 11 | Cinematic band reveal, manifesto and statement sections | opacity 0 to 1, transform translateY(40px) to 0 | 1100ms cinematic token | cubic-bezier(0.22, 1, 0.36, 1) | CSS-measured | Visible instantly |
| 12 | Stagger system A, list and card rows entering | transition-delay calc(index times 140ms) | delay only, paired with rows 5 and 6 | inherits row easing | CSS-measured | No stagger |
| 13 | Stagger system B, denser rows entering | transition-delay calc(index times 120ms), with fixed 120ms and 240ms steps in places | delay only | inherits row easing | CSS-measured | No stagger |
| 14 | Caption entrance, film and panel captions | opacity 0 to 1, transform translateY(8px) to 0 | 420ms state token | cubic-bezier(0.22, 1, 0.36, 1) | CSS-measured | Caption visible instantly |
| 15 | Hold pulse, press-and-hold affordances | transform scale breathing while held | 1300ms single cycle | ease-in-out | CSS-measured | No pulse |
| 16 | Wire draw, connector lines in diagrams | stroke-dashoffset from full to zero | 420ms state token | cubic-bezier(0.22, 1, 0.36, 1) | CSS-measured | Line fully drawn |
| 17 | Spinner, loading states in panels | transform rotate full turn, linear, infinite; companion dash cycle 2000ms | 1000ms rotation, 2000ms dash | linear | CSS-measured, many scoped duplicates count once | Static indicator with text label |
| 18 | Progress fill, film and carousel progress | width or scaleX from 0 to full over the item duration | token-driven duration variable, linear | linear | CSS-measured | Progress shown as static fraction |
| 19 | Carousel slide change | transform translateX between slides | library default near 300ms; card entrances keep row 6 values | ease-in-out family | CSS-measured and JS-measured, carousel library present | Instant slide change, no autoplay |
| 20 | Marquee, system-category strip | transform translateX from 0 to -50 percent, seamless loop | long linear loop, duration set so text stays readable, roughly 30s | linear | CSS-measured structure; exact loop duration not isolated, label as approximate | Strip static, all names visible |
| 21 | Arrow nudge, buttons and more-details links | transform translateX(0) to translateX(4px) on hover | 280ms interface token | cubic-bezier(0.22, 1, 0.36, 1) | CSS-measured transform pattern | Arrow static |
| 22 | Image and panel zoom, card hover | transform scale(1) to scale(1.03) inside clipped frame | 750ms narrative token | cubic-bezier(0.22, 1, 0.36, 1) | CSS-measured | No zoom |
| 23 | Width grow, bars and meters in proof panels | width from 0 to value, background colour settling | 750ms width, 420ms background | cubic-bezier(0.22, 1, 0.36, 1) | CSS-measured | Bars at final width |
| 24 | Smooth scrolling, whole page | eased scroll interpolation | library-driven | n/a | JS-measured, smooth-scroll library present in bundle | Native scrolling only |
| 25 | Scroll-triggered timelines, manifesto beats | masked word rises tied to scroll position | scroll-driven, values per rows 5 and 11 | cubic-bezier(0.22, 1, 0.36, 1) | JS-measured, scroll-trigger library present; CSS-measured durations | Words visible without scrolling |
| 26 | Three-dimensional tilt, selected panels | transform rotateX and rotateY following pointer | pointer-driven with 280ms settle | cubic-bezier(0.22, 1, 0.36, 1) | CSS-measured component presence | No tilt |
| 27 | Lottie-style icon loops, pillar icons | vector icon animation loops | asset-driven | n/a | JS-measured presence; implement as static icon placeholders | Static icons |

Scroll behaviour: reveals trigger once on entry and do not reverse. Smooth scrolling is library-driven in the reference; the replica may use a free smooth-scroll alternative or native scrolling, but must disable smoothing under reduced motion and must never hijack keyboard scrolling. The manifesto pin, if implemented, is the only pinned sequence. Carousel autoplay pauses on hover, focus, hidden tab and reduced motion.

## Responsive

Breakpoints in the served stylesheets cluster at 1023px, 767px and 599px, with a wide band from 1024px. At or below 1023px: department panels reflow to two columns or an accordion, the opening film stacks under the copy, and manifesto words scale with viewport width. At or below 767px: the header collapses to wordmark, demo button and menu button; navigation groups become accordions in a full-screen panel; headline lines remain masked but at smaller viewport-scaled sizes; example tabs scroll horizontally or stack; carousel cards show one at a time with controls below; footer columns become two, then one at 599px. Tap targets are minimum 44px. Nothing may cause horizontal scrolling; the marquee is clipped by its container. Film placeholders keep a 16 by 9 aspect ratio at every width. Because the rendered capture document was partial, no mobile pixel measurements are claimed from it; verify the replica at 390px wide against the breakpoint rules above rather than against a captured number.

Global reduced-motion rule: under prefers-reduced-motion reduce, set transition and animation durations to 1ms or none, remove delays and staggers, stop the marquee, spinner and icon loops, disable smooth scrolling, pinning, tilt and carousel autoplay, and show all reveal content immediately. The reference carries dedicated reduce blocks and gates some wide-screen animation behind no-preference queries; match that coverage.

## What does not exist

There is no pricing table, no public product login, no documentation portal, no blog index on the homepage beyond footer links, no customer logo wall of real companies, no testimonial carousel with named people, no chat widget in the captured structure, no dark-mode toggle, and no language switcher. Real muted product films do exist in the served homepage — two film slots with posters — so the replica must keep film placeholders with controls rather than replacing them with static images. Statistics, customer counts and outcome percentages in the replica are invented and must not match the reference. No real enterprise vendor may be named anywhere.

## Build

Build one self-contained HTML document with inline styles and scripts. Structure: header with grouped navigation, main with opening and film, manifesto, statement band, use-case carousel, back-office marquee section, departments, final call to action, footer. Use semantic landmarks, real buttons for tabs, carousel controls, panels and menu groups, and a labelled carousel region. Implement the motion system from the five duration tokens — 150ms, 280ms, 420ms, 750ms, 1100ms — and the shared easing cubic-bezier(0.22, 1, 0.36, 1), then add the exceptional rows from section 8A individually, starting with the opening sequence: mask lines at 550ms with 150ms and 230ms delays, supporting elements rising at 550ms with a 350ms delay, film resolving at 600ms with a 500ms delay. Reveal on scroll with IntersectionObserver, threshold near 0.15, once only. The carousel may be hand-built or use a free library; the marquee is a duplicated list with a linear translate loop; smooth scrolling, if added, uses a free alternative and respects reduced motion. Free font alternatives: Inter for text, Barlow Condensed or Oswald for condensed headlines, IBM Plex Mono for mono labels.

## Verify

Check the following before calling the build done. On load, headline lines rise at 550ms with 150ms and 230ms delays, supporting copy, actions and proof line rise together at 550ms after 350ms, and the film frame resolves at 600ms after 500ms. Example tabs switch the film placeholder and caption with 420ms state transitions. The carousel advances, pauses on hover and focus, and its controls are keyboard reachable. Department panels select with 420ms transitions and correct pillar tints. The marquee loops seamlessly and pauses on hover. At 390px wide there is no horizontal overflow, navigation is an accordion panel, and film placeholders keep 16 by 9. Under reduced motion every loop, autoplay, pin and smooth-scroll effect stops and all content is visible without scrolling. Search the built page for any real company, product, customer or vendor name, any currency symbol or code, and any non-example email domain; all must return nothing. Confirm every film and logo is a labelled placeholder and the page makes no network calls.
