---
title: Veyra Mobility — Turn Vehicle Intelligence Into Action
sourceUrl: https://www.motorq.com
siteType: Tech & SaaS
author: tole
tags: connected-vehicles, fleet-intelligence, saas, data-platform, scroll-animation
---

# Veyra Mobility — Turn Vehicle Intelligence Into Action

> Status note: verified by rendered CDP capture on 26 Dec 2026 (desktop 1440x900 and mobile 390x844). Motion timings in §8A are measured CDP rows only; effects not observed in the capture are marked "not recorded". No cookie, consent, or pop-up control was clicked or hovered during capture.

## Role

You are a senior product designer and front-end developer building the marketing homepage for a connected-vehicle intelligence platform. You think in signals and decisions: every section should move the visitor from raw vehicle data, through understanding, to a confident next action. You are fluent in warm editorial SaaS design — cream grounds, deep brown dark sections, one confident orange accent, large calm headlines, tabbed product storytelling, animated counters, and scroll-triggered line reveals. You build one polished page, not a dashboard, and you keep every claim, logo, and testimonial clearly fictional.

## Goal

Build the homepage for Veyra Mobility, a fictional platform that connects directly to factory-installed vehicle modems so fleets, dealers, lenders, and rental operators get location, health, safety, and usage intelligence with no aftermarket hardware to install. The page must open with a research announcement bar and a mega-menu navigation, land a two-line hero promise with two calls to action and an on-demand webinar card, prove scale with animated statistics, explain a three-step Connect / Understand / Act model in auto-advancing tabs, show outcome metrics and a customer quote, present four products and six audiences as card grids, argue three differentiators, list three news stories, answer seven frequently asked questions in an accordion, and close with a dark gradient call to action and a full footer. The feeling is warm, assured, and operational: less neon tech, more trusted infrastructure.

## Rules

- Fictional content only. Every company, product, person, customer, statistic framing, and news headline in this specification is invented. Do not substitute real automaker names, real customer names, or real award names.
- All links are placeholders on a `.example` domain, for example `https://veyra.example/demo` and `hello@veyra.example`. Never use a real external address.
- All imagery is a labelled placeholder box: a flat panel with a thin border and a small caption naming what belongs there, for example "Placeholder — dashboard map with vehicle pins". No hotlinked photographs, logos, or screenshots.
- No cookie banner, consent dialog, chat widget, newsletter pop-up, or age gate of any kind. The only dismissible element is the research announcement bar at the very top.
- Keep the palette to the measured swatches in §1. Do not introduce blue links, green success states, or rainbow gradients; emphasis comes from orange, weight, and position.
- Motion timings come only from the Motion Table in §8A. Where the table says "not recorded", choose a tasteful duration yourself and do not present it as measured fact.
- Respect `prefers-reduced-motion`: counters show final values immediately, line reveals become simple fades, tab autoplay stops, and smooth scrolling is disabled.
- The page must remain fully legible and usable with JavaScript disabled: tabs show their first panel, the accordion answers are reachable, and no copy is hidden behind animation initial states.

# Replica Specification

## §1 Palette and type

### Palette (measured)

A warm, paper-like system: cream and beige surfaces, near-black ink, deep brown for dark sections, and a soft tangerine orange as the single action colour, with a muted yellow reserved for small highlights.

- Cream `#f3f0ec` — the primary page background and reversed text on dark ground. Most sections sit on this warm off-white rather than pure white.
- Soft orange `#f59958` — the action colour: primary buttons, active tab indicators, eyebrow accents, focus rings, and small signal markers. Text on orange is near-black, never white.
- Near-black `#1c1c1c` — body text, headlines on light ground, secondary button fill on hover, and hairline borders at reduced opacity.
- Deep brown `#2a211b` — the dark-section ground: the closing call to action uses a brown gradient built from this tone, and the footer sits in the same family.
- Light beige `#d5ccc4` — secondary surfaces: card fills on cream, tab tracks, placeholder-box interiors, and divider bands.
- Muted yellow `#f4de60` — a sparing highlight for badges, chart accents, and the occasional underline flourish. Never a background for long text.
- White `#ffffff` — the brightest card surface, raised panels over cream, and text at maximum contrast inside dark imagery placeholders.

Opacity variants of near-black and cream create hairlines, muted captions, and frosted overlays. There are no other hues: no blue, no green, no red. If a state needs signalling, use orange, a weight change, or an icon — not a new colour.

### Type character

One humanist geometric sans carries everything, in the character of a rounded, open-aperture grotesque: friendly at text sizes, calm and confident at display sizes, with tabular figures for counters. Do not name or load a specific commercial face; pick a free sans with that character and use it for headlines, body, navigation, and labels alike — the unity is the point.

Headlines are regular weight, not bold, set large with tight line-height around 1.1 and no letter-spacing tricks; hierarchy comes from size and space, not weight. The hero headline is the largest text on the page, broken across two lines with the second line carrying the payoff phrase. Section headlines sit one step down, card titles another. Body copy is around 1rem with 1.4 line-height; lead paragraphs step up slightly with 1.3 line-height. Eyebrows and menu group labels are tiny, uppercase, and letterspaced, in muted ink or orange. Buttons are medium weight, sentence case, never uppercase. Fluid sizing scales type smoothly between phone and desktop widths rather than jumping at breakpoints. Never use a serif, a monospace, or a condensed display face anywhere on the page.

### Layout grammar

A centred container with generous side gutters holds every section; content aligns to a twelve-column feel with large vertical rhythm between sections. Cards are softly rounded rectangles with hairline borders and flat fills — shadows, if any, are faint and warm. Eyebrow, headline, and one supporting sentence open most sections, left-aligned or centred consistently within a section. Dark sections interrupt the cream flow twice: once mid-page for results and once at the close. Nothing is rotated, overlapped chaotically, or set at an angle; the energy comes from motion and the orange accent, not from layout tricks.

## §2 Announcement bar and navigation

At the very top sits a slim announcement bar in deep brown or orange-tinted cream carrying one line: "New research: most fleets now run factory-connected telematics. Read the report" with an arrow, linking to `https://veyra.example/research`, and a small close control at the right edge. Dismissing it hides it for the session and the navigation slides up to take its place; it never reappears mid-scroll.

Below it, a sticky navigation bar on cream with a hairline bottom border: the Veyra wordmark at left — simple lowercase lettering with a small orange signal dot — then four menu items, "Solutions", "Products", "Resources", and "Company", and a solid orange "Book a demo" button at right. Solutions opens a mega-menu in two columns: "By segment" listing Commercial fleets, Rental fleets, Fleet management companies, Dealerships, Lenders, and Automakers; "By use case" listing Fleet tracking, Maintenance, Safety, Asset recovery, Vehicle recycling, and Remarketing. Products opens a panel with three entries, each a title plus a one-line description — "Fleet portal — one view to manage every asset", "Beacon AI — instant answers and clear action", "APIs and data access — clean endpoints for your stack" — plus a small product-news card beneath. Resources lists Customer stories, Blog, Resource library, Press, and Events beside a featured research card. Company lists About us and Careers. Mega-menus open on hover on desktop and on tap on touch, close on escape, and every entry links to a `.example` placeholder. On narrow screens the menu collapses to a hamburger opening a full-height cream panel with the same groups as accordions and the demo button pinned at the bottom.

## §3 Hero and webinar card

The hero sits on cream with a soft, slowly drifting wave or contour graphic in beige and orange tints behind the type — drawn with SVG paths or a canvas, never a photograph. An eyebrow reads "Connected vehicle intelligence". The headline spans two lines: "Turn vehicle intelligence" then "into action", with the second line revealed word by word on load. Beneath it, one supporting sentence: "Veyra turns raw vehicle signals into confident decisions for fleets, dealers, and lenders — straight from the factory modem, with no hardware to install." Two calls to action follow: a solid orange pill, "Book a demo", and an outlined pill, "Check your fleet compatibility", both `.example` links. A row of small trust marks — labelled placeholder boxes reading "Placeholder — customer logo" — may sit under the buttons at low opacity.

To the right on desktop, or below the copy on mobile, sits a raised white card promoting an on-demand webinar: a placeholder video thumbnail with a centred play button and a pulsing ring, an "On-demand webinar" eyebrow, the title "The telematics tipping point: scaling connected fleets without hardware", one line of description, and a text link "Watch now". The card has a hairline border, soft radius, and a gentle hover lift. The play button is decorative in the replica; it links to `https://veyra.example/webinar` and must not autoplay anything.

## §4 Statement and scale statistics

A full-width statement section follows, centred, with a large headline: "Skip telematics devices. Connect directly to factory-certified data and exclusive insights — without extra costs, device administration, or installation delays." Words brighten from muted to full ink as the visitor scrolls through the section, a scrubbed reading effect. Beneath it, a muted eyebrow: "The infrastructure powering every decision".

Then a statistics band of three counters separated by hairlines, each a large tabular number with a suffix and a label beneath: "25+ automotive brands", "500K+ connected vehicles daily", and "250B+ vehicle signals processed monthly". Numbers count up from zero when the band enters the viewport, easing out, with thousands separators where needed, and settle exactly on the final value. Labels are small, muted, and uppercase or sentence case consistently. On mobile the three statistics stack with hairlines between them.

## §5 How it works — Connect, Understand, Act

An eyebrow "How Veyra works" opens a tabbed section with three large tab labels: "Connect.", "Understand.", and "Act." — each with its full stop, set in headline type. The active tab is full ink with an orange underline or progress bar; inactive tabs are muted. Tabs auto-advance on a timer with a visible progress fill, pause on hover or focus, and can be selected by click or arrow keys. Each panel pairs copy with a large placeholder visual: Connect — "Start at the source. Vehicle-direct data from more than twenty-five automotive brands, no hardware required", beside a placeholder map of vehicle pins; Understand — "Cut through the noise. See what is happening across every vehicle in real time, with Beacon AI surfacing what needs attention first", beside a placeholder prioritised alert list; Act — "Act with confidence. Recommended actions with supporting context help your team respond immediately", beside a placeholder action card with approve and dismiss buttons. Panel changes cross-fade and slide slightly; the placeholder visual may parallax a few pixels against scroll. Only one panel is visible at a time, and with JavaScript disabled the first panel shows with the others reachable below it.

## §6 Results and testimonial

A dark section in deep brown interrupts the cream: eyebrow "Proven results across the mobility ecosystem", then three outcome cards on slightly lighter brown or cream-tinted panels. Each card names a fictional segment, a large metric, and one sentence: a fleet management company with "5x return on investment by expanding connected coverage and improving customer performance"; lenders with "68% reduction in vehicle recovery time through factory-connected recovery intelligence"; and a large telecom operator with "15,000+ vehicles migrated off legacy tracking hardware onto direct connectivity, with zero disruption". Metrics count up on entry like the statistics band.

Below, a testimonial block: a small eyebrow "What people say about working with us", a large quote — "What is most exciting to us is the ease of getting started: no third-party hardware or software." — attributed to a fictional name and role, for example "Mara Ellison, Senior Vice President, Northgate Tyre Group", with a circular placeholder portrait. The quote is set in headline type at regular weight, centred or left-aligned with an orange quotation mark.

## §7 Products, audiences, and differentiators

A section headlined "Turn scattered signals into clear priorities" with the supporting line "Veyra unifies vehicle data from every source and pinpoints what needs your attention first" introduces four product cards in a two-by-two grid on desktop. Each card has a small icon in an orange-tinted circle, a title, two sentences, a "Learn more" link, and a placeholder visual area: "Factory connectivity — built on a decade of direct automaker partnerships, delivering secure, reliable data straight from your vehicles"; "Beacon AI — the assistant that shows what is happening across your fleet, what it is costing, and what to do next"; "Fleet portal — the operational home base for your assets: location, health, safety, and alerts, all in real time"; "API and data access — skip the raw telemetry mess and take clean, normalised data by API, stream, or warehouse export". Cards lift slightly and their border warms to orange on hover.

Next, "Who we serve" presents six audience cards in a three-by-two grid — Commercial fleets, Rental fleets, Fleet management companies, Lenders, Dealers, and Automakers — each with one sentence of benefit and a "Learn more" link, for example lenders: "Protect financed assets with earlier risk detection and more targeted intervention." Then an eyebrow "Why Veyra" and the headline "A simpler, smarter, and more flexible foundation for mobility operations" introduce three differentiator columns: "Factory connectivity is in our DNA — we did not adapt to hardware-free connectivity, we were built for it"; "Action-ready intelligence — while other platforms flood you with raw alerts, Beacon AI reasons through the noise"; and "Flexible by design — access intelligence through our interface or your existing systems, and scale without long-term lock-in". Each column carries a small numbered marker or icon and a short paragraph.

## §8 News, FAQ, closing call to action, and footer

"What's new" opens a news section: one supporting sentence, a "Visit the blog" link, and three article cards with placeholder cover images, category eyebrows, fictional headlines — a fleet telematics study, a connected-vehicle award, and a lender recovery-time story — and "Read more" links. Cards are white on cream with hairline borders and a hover lift.

The FAQ section pairs a headline "Frequently asked questions" with an accordion of seven questions: whether the platform is a data aggregator or marketplace (it is neither; data goes only to the customer who enrolled the vehicle), how the fictional name is pronounced, what onboarding and support look like, what data is captured (location, trip history, health diagnostics, odometer, and electric-vehicle battery metrics), how fast activation is (hours, month to month), whether hardware-free management really works (yes, via the factory modem), and which brands are supported (more than twenty-five, described generically without naming real automakers). One answer opens at a time, with a smooth height animation and a rotating plus icon; questions are real buttons with expanded state announced.

The closing call to action is a full-width deep-brown gradient panel with a soft wave graphic echoing the hero: headline "See what connected vehicles can do", one sentence inviting the visitor to meet an expert, and an orange "Book a demo" button. The footer follows on the darkest ground: the wordmark and the line "The connected vehicle intelligence company", then link columns — Solutions, Products, Resources, Learn more, and Company — mirroring the navigation, and a bottom row with a fictional copyright line, "© 2026 Veyra Mobility. All rights reserved.", plus Privacy and Legal placeholder links. A back-to-top control appears after scrolling and returns smoothly to the top.

## §8A Motion Table

Timings below are measured from the rendered page by CDP capture (desktop 1440x900: 89 genuine animation/transition events; mobile 390x844: 61 genuine events from 62 raw, one unnamed canceled event excluded). "Not recorded" means the effect is specified but was not observed as a CDP animation or transition event in this capture; choose a tasteful value and do not present it as measured.

| Trigger | Element | Effect | Duration / easing |
|---|---|---|---|
| Idle loop | Hero wave graphic circles | Slow continuous wave drift, five layered circles | 5000ms, linear, infinite (CDP-measured, desktop and mobile) |
| Idle loop | Footer wave graphic circles | Slow continuous wave drift echoing the hero, four layered circles | 4000ms, linear, infinite (CDP-measured, desktop and mobile) |
| Idle loop | Webinar play-button pulse rings | Expanding pulse ring fading out, two rings offset from each other | 2000ms, cubic-bezier(0.215, 0.61, 0.355, 1) keyframe easing, infinite, second ring delayed 1000ms (CDP-measured, desktop and mobile) |
| Idle loop | Orange status-icon circles | Pulsing icon halo, paired circles offset from each other | 2000ms, linear, infinite, paired circle delayed -1000ms (CDP-measured, desktop and mobile) |
| Hover | Navigation and link underline | Underline line grows in width | 400ms, ease (CDP-measured, desktop and mobile) |
| Scroll | Navigation bar and announcement banner | Background colour shifts into the scrolled state | 300ms, ease (CDP-measured, desktop and mobile) |
| Scroll | Navigation layout | Top and bottom padding contract into the scrolled state | 400ms, ease (CDP-measured, desktop) |
| Scroll | Navigation wordmark | Transform settles into the scrolled state | 400ms, linear (CDP-measured, desktop and mobile) |
| Tab change | How-it-works tab panels | Outgoing and incoming panels cross-fade with stacking-order change | 300ms, ease, opacity and z-index (CDP-measured, desktop) |
| Tab change | How-it-works tab link content | Content rows expand and collapse | 300ms, ease, grid-template-rows (CDP-measured, desktop) |
| Tab change | How-it-works tab accordion icon | Icon rotates or shifts with panel state | 300ms, ease, transform (CDP-measured, desktop) |
| Hover | Buttons, text links, and card links | Colour shifts on hover | 300ms, ease (CDP-measured, mobile) |
| Hover | News carousel navigation button | Border, background, and text colour shift on hover | 300ms, ease (CDP-measured, mobile) |
| Hover | Button underline lines | Paired lines slide in sequence | 400ms, cubic-bezier(0.19, 1, 0.22, 1), second line delayed 300ms (CDP-measured, mobile) |
| Hover | News card cover image | Image transform, a gentle zoom or shift inside its frame | 600ms, cubic-bezier(0.19, 1, 0.22, 1) (CDP-measured, mobile) |
| Page load / scroll into view | Headline lines and words | Masked slide-up reveal, staggered per line or word | not recorded |
| Scroll into view | Card grids and column groups | Children fade in and rise in stagger | not recorded |
| Scroll through section | Statement headline words | Word opacity scrubs from muted to full ink with scroll position | not recorded |
| Scroll into view | Statistic and metric counters | Number counts from zero to final value | not recorded |
| Timer | How-it-works tabs | Auto-advance to next tab with progress fill | not recorded |
| Hover | Product and audience cards | Slight lift, border warms toward orange | not recorded |
| Hover | Navigation item | Mega-menu fades and slides down a short distance | not recorded |
| Click | FAQ question | Answer expands in height while fading in, plus icon rotates | not recorded |
| Click | Announcement bar close | Bar hides, navigation slides up | not recorded |
| Scroll | Whole page | Smooth eased scrolling with gentle inertia | not recorded |
| Scroll | Placeholder visuals in tab panels | Subtle parallax against scroll | not recorded |
| Click | Back-to-top control | Smooth scroll to top | not recorded |

## Responsive

At desktop widths the container is wide with large gutters, the hero is two columns, product cards form a two-by-two grid, audience cards three across, and mega-menus span the navigation width. Around tablet widths (roughly 991px and below) grids drop to two columns, the hero stacks with the webinar card below the copy, and headline sizes step down fluidly. Around phone widths (roughly 767px and below) everything is single column: statistics stack with hairlines, tabs become a horizontally scrollable row or stacked accordion-like list with the panel beneath, cards fill the width, and the navigation collapses to a hamburger panel. At the smallest widths (roughly 479px and below) padding tightens, buttons may go full width, and the announcement bar text truncates gracefully while keeping its close control reachable. Touch targets stay at least 44px, hover-only effects have tap equivalents, and no section ever scrolls horizontally.

## What does not exist

- No cookie banner, consent dialog, or privacy pop-up of any kind.
- No chat widget, support bubble, or newsletter modal.
- No pricing table, plan comparison, or checkout flow on this page.
- No login form, sign-up form, or demo form fields; every call to action is a placeholder link.
- No real customer logos, automaker logos, award badges, or photographs; all imagery is labelled placeholders.
- No map with real geography, live vehicle data, or working dashboard; visuals are static placeholder panels.
- No blog article body, search box, language switcher, or dark-mode toggle.
- No autoplaying video or audio; the webinar card is a still placeholder with a play affordance.
- No horizontal scroll-jacking, pinned full-screen chapters, or cursor follower effects.

## Build

Build a single static page with semantic HTML, one stylesheet, and one script; a small framework is acceptable but not required. Define the §1 palette and type scale as custom properties, build the announcement bar, sticky navigation with mega-menus, hero with drawn wave graphic, statement, counters, tabbed how-it-works, dark results, testimonial, product and audience grids, differentiators, news, FAQ accordion, closing call to action, and footer as independent sections. Implement smooth scrolling, masked line reveals, staggered fade-rises, scrubbed statement words, counters, tab autoplay with progress, and the accordion in vanilla script or a lightweight animation library, honouring the §8A table and `prefers-reduced-motion`. Every link points to a `.example` placeholder, every image is a labelled placeholder box, and all copy is the fictional copy specified above.

## Verify

Check that the announcement bar dismisses and stays dismissed for the session; mega-menus open by hover, tap, and keyboard and close on escape; the hero headline reveals once and never replays awkwardly; counters land exactly on 25+, 500K+, 250B+, 5x, 68%, and 15,000+; tabs auto-advance, pause on hover and focus, and respond to arrow keys; the statement words brighten smoothly with scroll; the FAQ opens one answer at a time with announced state; the closing call to action and footer render on the brown ground with legible cream text; at phone width nothing overflows horizontally and the hamburger panel contains every navigation group; with JavaScript disabled all copy is readable; and with reduced motion enabled counters, reveals, autoplay, and smooth scrolling are all stilled.
