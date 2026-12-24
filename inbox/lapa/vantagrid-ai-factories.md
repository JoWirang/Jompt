---
title: Vantagrid — Integrated AI Factory Platform
sourceUrl: https://www.ori.co/
siteType: SaaS
author: tole
tags: ai-infrastructure, datacenter, dark-hero, megamenu, scroll-animation
---

# Vantagrid — Integrated AI Factory Platform

## Role

You are a senior front-end engineer building a single marketing homepage for a fictional company that builds and operates large-scale AI computing campuses end to end: powered land, datacenter shells, accelerator hardware, managed compute, and the software layer that runs customer workloads on top. Build it as one self-contained page with semantic HTML, modern CSS, and vanilla JavaScript. No frameworks, no build step, no external assets. Every visual asset is a labelled placeholder box drawn with CSS gradients, borders, and inline SVG linework, so the page is complete and reviewable with zero network requests.

## Goal

Recreate the structure, visual rhythm, and motion character of a premium infrastructure-platform homepage: a thin announcement bar, a fixed navigation with a wide mega-menu, a full-viewport dark hero with a looping background-media placeholder and a huge two-line statement, a large manifesto paragraph whose words brighten as you scroll, a numbered four-layer "stack" diagram that stacks from datacenter up to control surface, a foundations section with four pillars, a three-question FAQ accordion, a three-card news row, and a dense footer with a newsletter form. The page must feel engineered and architectural: hairline borders, corner ticks, mono uppercase labels, numbered layers, diagram icons, and restrained orange-on-black contrast, alternating with calm off-white sections.

All names, people, companies, figures, and copy in this specification are fictional. Use exactly the fictional copy given here; do not substitute real brands, real people, or real statistics.

## Rules

- One page only. Every link is a placeholder pointing to `#` or to an in-page anchor; the only email-style address allowed is `hello@vantagrid.example`.
- Never add a cookie banner, consent bar, chat widget, pop-up, modal, pricing table, testimonial carousel, logo marquee, or search overlay. None of those exist on this page.
- Media is always a labelled placeholder box: a bordered rectangle with a small mono caption such as `[ HERO VIDEO — AERIAL CAMPUS LOOP ]`. Do not hotlink images or video, and do not use stock-photo URLs.
- Colour comes only from the measured palette in §1. Do not introduce additional hues; tints and shades must be opacity blends of the listed values over black or off-white.
- Motion timings come only from the §8A Motion Table. Where the table says "not recorded", use a plain instant state change or the nearest listed pattern from the same component family — never invent a new duration.
- Respect `prefers-reduced-motion`: disable smooth scrolling, parallax, line-mask reveals, and the hero media loop; show all text in its final state.
- Keep every interactive element keyboard reachable with a visible focus outline in the accent colour. Mega-menu, mobile menu, and FAQ must work with keyboard alone and expose `aria-expanded`.
- Text must never overflow its container at 360px wide. The mega-menu and the layered diagram must collapse cleanly rather than squeeze.

# Replica Specification

## §1 Palette and type

Measured palette — use only these seven values, plus pure black and pure white as named colours where a section needs them:

- Signal orange `#ff4f2b` — the single brand accent: primary button fill, active labels, corner ticks, selection background, focus outline, diagram highlights, link hover.
- Deep ember `#e43c18` — pressed/hover state of the signal orange, used only where a filled orange surface darkens on hover.
- Carbon `#1f1f1f` — dark section background tint and raised panels on black.
- Graphite `#3c3c3c` — secondary text on light sections, hairline borders on dark sections, diagram linework.
- Silver `#bfbfbf` — muted text and inactive diagram labels on dark backgrounds, borders on light sections.
- Bone `#f5f5f5` — the light section background and primary text on black.
- Cobalt `#4d65ff` — a rare secondary accent measured in form and utility styling; restrict it to the newsletter input focus ring and small utility marks. It must never compete with the orange.

Type character (describe, do not name proprietary faces): headings use a tight, grotesque sans with slightly condensed proportions, weight 400–500, letter-spacing near zero, line-height 0.95–1.0, set large and left-aligned. Body copy uses a neutral humanist sans, 16–20px, line-height 1.4. Labels, eyebrows, numbers, table-like rows, and button text use a mono face, uppercase, 12–14px, letter-spacing roughly 0.04em, line-height 1.0–1.2. The contrast between huge grotesque headlines and tiny mono labels is the core typographic gesture; preserve it everywhere.

Scale anchors: hero headline clamps from about 44px on small phones to roughly 96–120px on wide desktop; section headlines 40–56px; layer titles 32–40px; body 16px minimum; mono labels never below 11px. Container: max-width about 1360px with 24–40px side padding on desktop, 20px on mobile. Corner radius is small and technical: 4px on chips and inputs, 8px on cards, 16px only on the largest panels. Buttons are mostly square-cornered rectangles with a hairline border and a sliding fill (see §8A).

Recurring furniture: hairline rules separating every row; small L-shaped corner ticks at panel corners in orange or silver; numbered mono eyebrows such as `01 / DATACENTERS`; tiny square bullets; diagram icons drawn as thin-line squares, grids, and node clusters inside bordered icon boxes, with a filled orange variant on hover.

## Announcement bar

A slim full-width bar above the navigation, black background, bone text, one centred line of small text: "Halcyon Compute has joined Vantagrid to build one end-to-end AI infrastructure platform." followed by an underlined inline link "Read the announcement." The bar is part of the fixed header stack on load and collapses away once the visitor scrolls (grid-rows collapse, 300ms, §8A). On mobile the sentence wraps to two centred lines and the link stays inline. No close button.

## Navigation and mega-menu

Fixed header, transparent over the hero, gaining a solid background and hairline bottom border after roughly 80px of scroll (background/border colour transition 400ms, §8A). Left: wordmark "VANTAGRID" in the grotesque face with a small orange square before it. Centre-left: two dropdown toggles labelled "Platform" and "Resources" with a small chevron that rotates on open (200ms, §8A), then plain links "Hyperscaler Solutions", "Sovereign Solutions", "About". Right: a text link "LOG IN" in mono uppercase and a filled orange button "SIGN UP" with black text. Nav link labels use the rolling duplicate-text hover: the label slides up and an identical copy rolls in beneath it (525ms, §8A).

The Platform mega-menu is a full-width panel dropping from the header, bone background, organised in four columns with mono column headings and item rows of title plus one-line description, each row with a small diagram icon box at its left:

- Column "PLATFORM": Overview — "The componentry of AI infrastructure"; ControlDeck — "Observe and operate your infrastructure".
- Column "MANAGED COMPUTE": Bare Metal — "Dedicated accelerator servers"; Virtual Machines — "Tenant-isolated instances"; Managed Services — "The operational layer above compute", with sub-links Container Orchestration, Batch Scheduling, Managed Storage, Managed Networks.
- Column "AI HARDWARE": Accelerators — "Dense GPU systems, deployed and operated"; Storage — "The persistent layer beneath every workload"; Network — "Cluster fabric, built and operated".
- Column "POWERED SITES": Datacenters — "The site and capacity portfolio".

The Resources mega-menu is narrower, a single column list: Library, Newsroom, Careers, Events, Documentation, Blog, Contact. Menu items brighten and their icon box fills orange on hover; descriptions stay graphite. Only one menu open at a time; opening one closes the other; Escape closes both and returns focus to the toggle.

Mobile: wordmark left, a two-line hamburger button right (lines morph to an X, 250ms, §8A). Tapping opens a full-screen black menu panel listing Platform and Resources as expandable groups, then the plain links, then LOG IN and a full-width SIGN UP button pinned near the bottom. Menu rows fade/slide in with a short stagger (600ms with 100ms stagger delay on later rows, §8A). Body scroll locks while the menu is open.

## Hero

Full-viewport section, black background. Behind everything, a cover media placeholder labelled `[ HERO VIDEO — AERIAL CAMPUS LOOP ]`, rendered as a dark gradient field with faint contour linework and a slow-drifting grid; in the finished build this stands in for a muted, looping, autoplaying aerial video of a datacenter campus at dusk. A soft black gradient rises from the bottom so text stays legible. Content sits in the lower-left of the container: a mono eyebrow "INTEGRATED AI INFRASTRUCTURE", then the headline in two lines, "We Are" / "Powered Intelligence." with the second line in bone and a full stop in signal orange. Under it, a paragraph at most 560px wide: "Vantagrid is a fully integrated AI infrastructure platform. From the capital stack to the software stack, we build and operate the AI factories behind the next industrial era." Then a mono trust line: "Trusted by technology giants. Adopted by builders. Partnered with nations." Then two buttons side by side: filled orange "TALK TO AN ARCHITECT" and outlined bone "SIGN UP", both with the sliding-fill hover and rolling label (§8A). Bottom edge of the hero: a hairline rule with three small mono stats spread across — "2.4 GW POWERED CAPACITY", "140K+ ACCELERATORS OPERATED", "9 CAMPUS SITES" — fictional figures, set in silver. On load, headline lines rise from behind masks, the media placeholder settles from a slight scale, and the supporting blocks fade up in sequence (timings in §8A). A thin orange progress hairline under the header fills linearly over 7000ms and resets in a loop-like cycle while the hero is in view; it is decorative and must be `aria-hidden`.

## Manifesto statement

Off-white section with generous vertical padding. One very large grotesque paragraph, left-aligned, wrapping across most of the container: "From shovel to model, Vantagrid builds and operates the infrastructure that turns power, land and capital into working AI." As the visitor scrolls through the section, the words brighten one by one from silver to black, scrubbed to scroll position (§8A). No buttons, no images; the type is the entire section. A small mono eyebrow above reads "THE THESIS".

## The stack — one stack, four layers

Dark section. Header row: eyebrow "THE PLATFORM", headline "One stack." on one line and "From datacenter to workload." on the next, plus a short right-aligned paragraph: "Four layers, owned end to end. Each layer reports into one control surface, so capacity, health, and cost are visible in a single place." Below, four full-width layer panels stacked vertically, numbered from the top layer down — 04, 03, 02, 01 — each panel a bordered carbon rectangle with corner ticks, a left column with the mono number and layer name, a middle column with a headline and description, and a right column with a diagram placeholder and a row of mono micro-labels. Panels reveal on scroll with fade-and-rise (§8A). The four layers, top to bottom:

1. **04 — ControlDeck.** Headline: "One control surface across the platform." Copy: "Every layer reports into ControlDeck. Fleet state, capacity, health, and break-fix are observed and operated from a single pane." Micro-labels: `FLEET STATE & CAPACITY`, `HEALTH & BREAKFIX`. Diagram placeholder: `[ DIAGRAM — CONTROL SURFACE DASHBOARD ]`.
2. **03 — Managed Services.** Headline: "Compute delivered as a primitive." Copy: "Orchestration, scheduling, storage, and networking — provisioned through one API." Micro-labels: `CONTAINER ORCHESTRATION`, `BATCH SCHEDULING`, `TENANT FABRIC`, `FILE + OBJECT STORAGE`. Diagram placeholder: `[ DIAGRAM — SERVICE MESH ]`.
3. **02 — Managed Compute.** Headline: "Dedicated machines, ready in minutes." Copy: "Bare metal and tenant-isolated virtual machines, accelerator-attached and placed by topology." Micro-labels: `BARE METAL — DEDICATED`, `VIRTUAL MACHINES — ISOLATED`, `TOPOLOGY & PLACEMENT`, `NETWORK & INTERCONNECTS`. Diagram placeholder: `[ DIAGRAM — RACK TOPOLOGY ]`.
4. **01 — AI Hardware and Datacenters.** Headline: "Engineered as one machine." Copy: "Dense accelerator systems, high-throughput storage, and a non-blocking network fabric, inside powered shells we build ourselves." Micro-labels: `ACCELERATOR SYSTEMS`, `NVME FABRIC`, `IDENTITY & SECURITY POLICY`, `AUDIT & GOVERNANCE`, `RESOURCE DISCOVERY`, `OPERATIONAL INTERFACES`. Diagram placeholder: `[ DIAGRAM — CAMPUS CROSS-SECTION ]`.

Each panel's diagram icon boxes swap from outline to filled orange on hover (background transition 400–600ms, §8A). On mobile the three columns stack: number and name first, then headline and copy, then diagram, then micro-labels wrapping two per row.

## Foundations

Light section. Eyebrow "WHY VANTAGRID", headline "The foundations." / "Owned end to end." Four pillar rows separated by hairlines, each row: mono index and pillar name on the left, a paragraph in the middle, and a small diagram placeholder on the right. The pillars:

- **Capital.** "Vantagrid is backed by the fictional Meridian Infrastructure Fund, with more than $80 billion in deployable capital — enough to take on the largest projects in the AI ecosystem without syndication delays."
- **Powered Land.** "A portfolio of grid-connected sites paired with vertically integrated energy across hydro, wind, geothermal, and storage, giving below-market power economics at campus scale."
- **Compute.** "As a certified partner of leading accelerator vendors, Vantagrid designs and operates AI factories on the newest architectures, from datacenter design to software certification."
- **Software.** "A complete AI cloud — scheduling, node automation, multi-tenancy, and distributed control — managed by ControlDeck and scaling from ten thousand to over a hundred thousand accelerators."

Rows fade in as a staggered group on scroll (§8A). A wide media placeholder band labelled `[ IMAGE — CAMPUS AERIAL, GOLDEN HOUR ]` closes the section, with a subtle scroll parallax on the inner gradient (§8A).

## FAQ

Off-white section, two-column on desktop: left column holds eyebrow "QUESTIONS", headline "Frequently Asked Questions", and a mono note "Still curious? hello@vantagrid.example". Right column holds three accordion items, each with a mono number, the question in grotesque 24px, and a plus/minus toggle icon whose vertical dash rotates away when open. Answers expand with a grid-rows transition (600ms; the taller variant measured at 1200ms, §8A). Only one answer open at a time. The three fictional questions:

1. "Is Vantagrid the same company as Halcyon Compute?" — "Vantagrid is the new company formed by combining Halcyon Compute's cloud platform and team with Meridian's powered-land and energy portfolio. The technology and the people continue; the name and the balance sheet are new."
2. "What is Meridian's role?" — "Meridian is one of the world's largest fictional infrastructure investors. It brings the capital, the powered sites, and decades of experience building and operating heavy infrastructure."
3. "Why now?" — "The bottleneck in AI is no longer software. It is power, land, and capital. Combining a proven compute platform with physical foundations is how capacity gets built at the speed the industry needs."

## Latest news

Dark section. Header row: headline "Check Our Latest News" and an outlined button "VIEW ALL" at the right. Three article cards in a row; each card has a media placeholder thumbnail labelled `[ ARTICLE IMAGE ]`, a mono meta line "AUTHOR: [NAME] — AI FACTORY", a grotesque headline, a two-line excerpt in silver, and a "READ MORE" mono link with an arrow. Thumbnail inner gradient scales slightly on hover (600ms, §8A); the whole card is one link. Fictional articles:

1. Author: Dr. Lena Hart. "Future Ready Without Overbuilding" — "How AI factories can adapt to new generations of compute without overbuilding for an uncertain future."
2. Author: Priya Nair. "Bring Your Own OS Image to Bare Metal" — "Deploy accelerator clusters with the kernel, drivers, and tools that are perfect for your workload."
3. Author: Tomas Beck. "Six Decisions That Bring AI Factories Online Faster" — "The choices that shorten the critical path from equipment orders to commissioning."

## Footer

Black footer. Top area: a huge grotesque line "We are powered intelligence." spanning the container, with the full stop in orange. Below, four link columns with mono headings — SERVICES (Platform, ControlDeck, Sovereign Solutions, Hyperscaler Solutions), COMPANY (About Us, Blog, Careers, Trust Center), RESOURCES (Library, Newsroom, Events, Documentation), LEGAL (Privacy, Terms of Use). Right column: newsletter block with heading "Subscribe to our newsletter", copy "The latest news, articles, and resources, sent to your inbox.", an email input with placeholder "Work email", and an orange "SUBSCRIBE" button; submitting shows an inline success line "You're on the list." without navigation, and an inline error in ember for an invalid address. Bottom bar: hairline rule, "© 2026 Vantagrid. All rights reserved." left, mono links "PRIVACY" and "TERMS OF USE" right, and a "BACK TO TOP ↑" mono button that smooth-scrolls to the top over 2500ms (§8A). Footer links use the rolling-label hover where they are set in mono, plain colour change elsewhere (250ms, §8A).

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are exactly as measured; anything unobserved is marked "not recorded" and must not be given an invented timing.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero headline lines | Rise from behind line masks (translateY 115% → 0), staggered per line | 1000ms, stagger 50ms | power3.out |
| Page load | Hero media placeholder | Fade in while settling from scale 1.1 → 1, starting 250ms into the load timeline | 1200ms | power3.out |
| Page load | Hero eyebrow, copy, trust line, buttons, stats | Fade up 1.5rem, staggered, starting 500ms into the load timeline | 1000ms, stagger 500ms | power3.out |
| Page load / cycle | Orange progress hairline under header | Width fill, linear, repeats as a cycle while hero in view | 7000ms | linear |
| Scroll into view | Section headlines (line-split) | Lines rise from masks, translateY 115% → 0, 750ms delay after entering | 1000ms, stagger 10ms | power3.out |
| Scroll into view | Word-split headlines | Words rise from masks, translateY 115% → 0, 200ms delay | 1000ms, stagger 10ms | power3.out |
| Scroll through | Manifesto paragraph words | Colour brightens word by word, scrubbed to scroll between viewport centre marks | 400ms per word, stagger 100ms, scrubbed | power1.out |
| Scroll into view | Fade-in blocks and children groups | Opacity 0 → 1 (children staggered), 750ms delay | 800ms, stagger 100ms | not recorded |
| Scroll into view | Slide-in children groups | Opacity 0 → 1 and rise 1.5rem, 750ms delay | 800ms, stagger 100ms | not recorded |
| Scroll through | Parallax media placeholders | Inner layer drifts translateY −10% → 0, scrubbed with smoothing | scrubbed (smoothing factor 1) | none (linear) |
| Scroll past ~80px | Fixed header | Background and border colours settle to solid state | 400ms | ease |
| Scroll past threshold | Announcement bar | Collapses via grid-template-rows and padding | 300ms | ease |
| Hover / focus | Mono nav and footer link labels | Duplicate label rolls up through a mask (translateY −1.5em cycle) | 525ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Hover / focus | Buttons | Background fill slides/scales in; border and background colours shift | 600ms | cubic-bezier(0.165, 0.84, 0.44, 1) for transform; ease for colours |
| Hover / focus | Button label | Rolling duplicate label, same as nav links | 525ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Hover | Text links and card links | Colour change to accent | 250ms | ease |
| Hover | News card thumbnail | Inner media scales up slightly | 600ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Hover | Diagram icon boxes | Background fills orange; icon swaps outline → filled | 400ms | ease |
| Click | Mega-menu toggle chevron | Rotates to point up; toggle background shifts | 200ms | ease |
| Click | Mega-menu panel | Opens under header; panel entrance timing not recorded — use the 600ms cubic-bezier(0.625, 0.05, 0, 1) family pattern | 600ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Click | Mobile hamburger lines | Morph to X | 250ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Click | Mobile menu rows | Fade/slide in, later rows delayed | 600ms, stagger delay 100ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Click | FAQ item | Answer expands via grid-template-rows; toggle dash rotates | 600ms (tall variant 1200ms) | cubic-bezier(0.77, 0, 0.175, 1) |
| Click | Back-to-top button | Smooth scroll to top | 2500ms | easeOutCubic |
| Continuous | Smooth-scroll layer | Inertial wheel smoothing, lerp 0.15, vertical only; disabled for touch and reduced motion | not recorded | not recorded |
| Hover | Layer panel background | Background colour wash | 400ms | ease |
| Focus | Newsletter input | Border colour shift; cobalt focus ring | 200ms | ease |
| — | Cursor follower, magnetic buttons, page-transition curtain | Do not exist on this page | not recorded | not recorded |

## Responsive

Breakpoints measured in the stylesheet cluster at 991px, 767px, and 479px, with container adjustments near 1280px and 1070px. Honour that ladder:

- Above 991px: full mega-menu, four-column foundations rows, three-column news grid, two-column FAQ, hero stats spread across the bottom rule.
- 768–991px: nav collapses to hamburger; mega-menu content moves into the mobile panel; stack panels keep two columns (identity + content) with the diagram below; news grid becomes two columns with the third card full width; FAQ stacks to one column.
- Below 767px: single column everywhere; hero headline near 44–56px; buttons full width stacked; hero stats become a vertical mono list; foundations rows stack with the diagram placeholder after the copy; footer columns wrap two per row, newsletter full width.
- Below 479px: side padding 16px; mono labels stay at 11px minimum; micro-label rows wrap freely; announcement bar text centres on two lines.

Both a desktop (1440×900) and a mobile (390×844) rendered capture were obtained for this specification, so the stacked layouts above are observed behaviour, not guesses. The mobile page is substantially taller than desktop, which is expected given the stacked diagram panels; do not try to compress it.

## What does not exist

No cookie or consent banner. No chat widget. No pricing section or plan comparison. No testimonial or customer-logo marquee. No product screenshots with real UI — diagrams are placeholders only. No search, no language switcher, no dark/light toggle. No blog article pages, no login form, no sign-up form beyond the newsletter input. No video player controls; the hero media is a silent looping backdrop. No footer social icons row beyond plain text links. No cursor effects, no preloader screen, no page-transition curtain.

## Build

Deliver one HTML file with embedded CSS in a single style block and embedded JavaScript in a single script block at the end of the body. Use CSS custom properties for the seven palette values and the type scale. Implement scroll reveals with IntersectionObserver, the manifesto word-brightening and parallax with a scroll listener using requestAnimationFrame, and the smooth-scroll layer only as a light lerp on wheel events for fine pointers — or omit it entirely if it risks scroll jank; the page must remain fully usable with JavaScript disabled, with all copy visible and the FAQ answers reachable (use native details/summary semantics or server-rendered open state as the no-JS fallback). Split headline lines/words in JavaScript at runtime after fonts settle, and re-split on width change; never hard-code split spans in the markup. Placeholder media: bordered boxes with diagonal hairline patterning via repeating-linear-gradient at low opacity, a mono caption in the corner, and corner ticks. Diagram icons: inline SVG, stroke currentColor, 1.5px stroke, no fills except the hover state. Keep total page weight lean; no external requests of any kind.

## Verify

Before finishing, check: (1) the page renders identically with the network disabled; (2) no real brand names, people, or statistics appear anywhere — only the fictional copy in this specification; (3) every colour on the page traces to the seven measured values, black, or white; (4) every animation duration matches §8A exactly, and nothing marked "not recorded" was given an invented timing; (5) mega-menu, mobile menu, and FAQ open and close by keyboard with visible focus and correct aria-expanded; (6) at 390px wide nothing overflows horizontally and the hero buttons stack full width; (7) with prefers-reduced-motion enabled, all text is immediately visible and nothing loops or parallaxes; (8) the newsletter form validates inline and never navigates; (9) there is no cookie banner, chat widget, or any other element listed under "What does not exist".
