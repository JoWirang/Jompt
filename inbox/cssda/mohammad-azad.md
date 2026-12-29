---
title: Nadia Vale — Product Designer Portfolio
sourceUrl: https://mohammadazad.com
siteType: Portfolio
author: tole
tags: portfolio, product-design, dark-theme, dashboard, case-studies
---

# Nadia Vale — Product Designer Portfolio

## Role

You are a senior front-end engineer and interaction designer rebuilding a dense, dark, award-style personal portfolio for a fictional senior product designer. You care about hierarchy under density: dozens of case-study cards, product cards, template cards, experiment cards, and award rows must stay scannable, while the hero feels like a small interactive system rather than a static banner. You build with semantic markup, reusable card components, and measured motion only.

## Goal

Create a single-page portfolio that presents a fictional designer, Nadia Vale, as a specialist in complex business software, data-heavy dashboards, and design systems shipped with production code. The page must let a visitor, within one scroll, understand who she is, browse five collections (work, products, templates, labs, awards), open a fictional case study from any card, switch between dark and light themes, and reach a contact action. Every name, project, product, place, metric, and quotation on the page is invented for this replica.

## Rules

- Fictionalise everything: the person, employers, clients, products, templates, experiments, awards bodies, cities, metrics, and copy are all invented. Do not reuse any real name, brand, domain wording, or project title from the reference.
- Use only the measured palette in §1; do not introduce additional hex colours. Describe any other tone in words (white, black, muted slate) and derive it from opacity over the measured colours.
- Media are labelled placeholder boxes with a short caption of what the image would show; never hotlink or invent a real image URL.
- Contact and outbound links use `.example` addresses only, for example `hello@nadia-vale.example` and `https://nadia-vale.example/case-studies`.
- No cookie or consent banner is built, shown, or described as part of the page.
- Motion values come only from the §8A Motion Table. Where the table says "not recorded", use a plain, instant state change rather than inventing a duration.
- Keep the page usable with keyboard alone: visible focus, logical tab order, tab panels operable with arrow keys, and a reduced-motion path that stills loops.
- The layout must work at a wide desktop width and at a narrow phone width without horizontal scrolling, overlapping text, or cards collapsing into unreadable slivers.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Deep navy page background, dark theme: `#000e23`
- Mint signal accent for active states, glows, and small highlights: `#59ffc0`
- Brighter green used inside card artwork and status chips: `#2fe38c`
- Ink navy for text on light surfaces and for the light theme's headings: `#0d1b2e`
- Pale mint-white light-theme background: `#e9fef6`
- Soft gold reserved for award rows and trophy details: `#d4b872`
- Teal used sparingly in gradients and the hero orb ring: `#2aa89b`

Dark theme is the default: near-black navy ground, white primary text, white at roughly one-third opacity for inactive navigation, and translucent black glass chips with a strong backdrop blur over card artwork. Light theme flips to the pale mint-white ground with ink-navy text, keeping the mint accent but darkening it through opacity and pairing it with ink text so contrast holds. Card artwork may use the brighter green, gold, and teal as flat accents inside placeholder compositions, but the chrome of the page stays navy, white, and mint.

Type is a clean humanist sans for headings and body, with a monospace face for eyebrows, counters, status readouts, and small technical labels. Headings are tight, large, and confident; the hero name is the largest element on the page. Eyebrows are small, uppercase, letter-spaced monospace. Body copy is short: one or two sentences per block, never a wall of text. Numbers (screen counts, ratings, years) are set in monospace so they read as instrumentation.

## Global frame and loading state

The page opens with a brief full-screen loading overlay on the navy ground: a small monospace status line that cycles through phases such as "initialising systems", "loading assets", "rendering portfolio", and "launch ready", a thin progress bar, and a percentage counter. The progress reflects real loading (document readiness and image completion), eases toward its target, reaches one hundred percent, then the overlay fades and is removed from the document. It never loops and never blocks content once loading completes. Under reduced motion the percentage jumps straight to its target.

Behind the hero sits a full-bleed particle canvas. Small points drift and react to the pointer; a tiny monospace readout in a corner shows a live particle count and the current interaction mode label, with a small toggle to switch the pointer behaviour between attracting and repelling particles, plus a reset control. The canvas is decorative: it must not intercept clicks meant for links, must pause when off-screen, and must still itself under reduced motion.

## Header and navigation

A slim header sits over the navy ground. On the left, a compact identity cluster: a small circular portrait placeholder labelled "Portrait placeholder — designer at a desk", the designer's name, and a one-line role. In the middle or right on desktop, pill navigation for the five collections: Work, Products, Templates, Labs, Awards. The active pill is filled with the mint accent and carries dark text; inactive pills are muted white text on transparent ground. On the right, icon actions: a theme toggle labelled "Switch to light mode" (its label flips with state), a résumé action that opens a fictional PDF placeholder, and a primary "Get in touch" button.

Below the large breakpoint the header condenses: identity and theme toggle remain, the pill row leaves the header, and a fixed bottom navigation bar appears with the five collections as icon-plus-label items. The active bottom item is highlighted and updates as the visitor scrolls through stacked sections. Tapping a bottom item smooth-scrolls to its section with enough scroll margin that the fixed bars never cover the section heading.

## Hero

The hero is a two-part composition. Left: an eyebrow reading "Design for decisions", the designer's name as the single top-level heading, a role line with a typing effect that cycles through fictional specialisms ("Senior product designer", "Dashboard architect", "Design-system builder", "Front-end prototyper") with a blinking caret, and one short paragraph: she turns tangled operational problems into calm, legible software, combining research, systems thinking, and production code. Two actions follow: a solid mint "About me" button and an outlined "Get in touch" button. A row of small social placeholders (design community, professional network, prototyping community) sits beneath, each a labelled icon box linking to a `.example` address.

Right: an interactive "system graph" widget. A central glowing orb with a dashed rotating ring represents the designer; around it, small glass cards represent capability nodes (research, systems, dashboards, mobile, motion, code). On desktop, fine connector lines join the orb to the nodes; hovering or activating a node slides it slightly, fills it with a warm translucent gradient, and reveals a second-level panel of related skills. On phone widths the nodes become a horizontally swipeable snap row and the connectors disappear. The widget is supplementary: every skill it names also appears as plain text elsewhere.

Under the hero, a marquee strip scrolls a repeating line of fictional client sectors and capabilities ("Logistics control rooms · Hospital operations · Port scheduling · Energy trading desks · Civic services · Fleet telematics") in muted white, masked with soft fades at both edges, looping seamlessly. A short "Featured" rail follows with four highlighted fictional projects as compact linked chips or mini-cards, then a one-line notice in small muted text explaining that independent tools and experiments shown here are community projects.

## Explore tabs

A tab bar labelled "Explore" switches the main collection on desktop: Work, Products, Templates, Labs, Awards. The tab bar is a centred pill group with a soft glow that tracks the active tab; panels cross-fade rather than jumping. Each panel opens with a large friendly heading in the pattern "Hey, look at my work." with a muted sub-line ("Company and client projects", "Apps and tools I build and run", "Starting points for other teams", "Experiments and playable sketches", "Recognised for the craft."). On phone widths the tabs dissolve: all five panels stack in order as ordinary sections, fully visible, with the bottom navigation providing wayfinding instead. No content is hidden behind a tab on a narrow screen.

## Work collection

The work panel is a dense responsive grid of case-study cards, roughly twenty fictional projects. Each card is a rounded rectangle with a thin light border, containing: an eyebrow naming the engagement type ("Company project · Enterprise web app", "Product design · Support tooling", "UX case study · Mobile app", "Concept app · Light and dark"), a bold project title, and a layered placeholder composition suggesting stacked product screens — a back frame, a mid frame, and a front frame, each a labelled placeholder box with a tiny fake interface sketch (a top bar, a few rows, a status chip). A small glass chip row overlays the artwork with a fictional workflow in three steps (for example "Report → Investigate → Decide"), and a bottom bar carries the case-study label, a screen count in monospace ("24 screens"), and two or three tag chips ("Dashboards", "Arabic RTL", "3D map").

Invented examples to include: a harbour logistics control centre, a hospital bed-management board, a rail disruption command view, a warehouse visitor-permit system, a municipal case inbox, a hiring verification portal, a shared company workspace, a project and help-desk suite, an asset register, a support ticket platform, an AI document reader, a weather forecasting board, a market-price app for growers, a staff attendance app, a courier rider app, a neighbourhood food-ordering concept, a home-cooking marketplace, a digital business-card tool, and a furniture storefront. Each card links to a fictional case-study address on the `.example` domain. A final wide card invites the visitor to "Explore more portfolio" work.

Cards respond to hover with a fine animated border sheen that follows the pointer, a slight tilt of the layered screens, and a soft shadow lift; the artwork's front frame drifts a few pixels. These effects are pointer-only enhancements and are disabled for touch and reduced motion.

## Products collection

The products panel uses the same card system with a product flavour: eyebrow naming ownership ("Own product · Desktop app", "Team product · Mobile app", "Open source · Interface toolkit"), title, placeholder artwork of phones or desktop windows, a metric chip row (downloads, rating, module count), and tags. Invented products: a prayer-times companion app, a creative workspace with chat and slide modules, an offline password vault that syncs peer-to-peer, a bilingual community website, an open-source interface toolkit with a live shape-clipping demo, and a personal finance tracker with budgeting reports. Metrics are clearly fictional round numbers, set in monospace, and never presented as real store data.

## Templates collection

The templates panel shows starting-point kits: an admin dashboard template, a travel booking template, a beauty storefront template, a corporate portfolio template, and two interface kits marked free. Cards keep the shared anatomy; eyebrows name the format ("HTML template · Admin dashboards", "Interface kit · Free"), and the bottom bar names the kit type instead of a screen count where that reads better. Placeholder artwork shows a browser chrome frame around a labelled composition.

## Labs collection

The labs panel holds two large experiment cards: an interactive three-dimensional landmark journey rendered as a labelled placeholder with a note that the live piece is a real-time scene, and a small browser game placeholder showing a school of fish and a pursuing shark as flat shapes. These cards are taller than the grid cards, with more air, a showcase eyebrow, and a single clear action. If the real-time scene cannot run, the placeholder and caption remain and nothing breaks.

## Awards collection

The awards panel is a list of about eighteen award rows rather than a grid. Each row is a wide rounded bar with a gold-tinted border and a slow shine sweep, containing: a small trophy placeholder, the awarding body's fictional name in muted text, the award title in bold ("Site of the Day", "Best Interface Design", "Best Experience Design", "Best Innovation", "Special Kudos", "Maker of the Month"), the winning fictional project name, and two actions — "View" for a certificate placeholder and "See the award" linking to a `.example` address. Rows stack vertically on phone widths with actions wrapping beneath the title. The gold is an accent only; row backgrounds stay translucent navy in dark theme and pale in light theme.

## Assistant widget

A floating circular button in a lower corner, labelled as asking the designer's digital twin, pulses gently to invite a tap. Opening it reveals a compact chat panel: a header with a small avatar placeholder and the assistant's fictional name, a short greeting, a few suggested-question chips ("What does Nadia specialise in?", "Show me dashboard work", "Is she available for consulting?"), a message list, and an input with a send button. Replies are canned fictional answers drawn from the page content; the panel states plainly that it is a scripted guide, not a live model. The panel closes with a clear button, returns focus to the launcher, and on phone widths becomes a near-full-screen sheet. It never opens by itself and never covers the bottom navigation's active item without a close affordance.

## Footer

The footer is quiet: a "Tools and platforms" strip of labelled placeholder logos in a single row, the five collection links repeated, the designer's name and role, a fictional copyright line with the current year, and the contact email on the `.example` domain. No newsletter form, no social feed embeds, no tracking notices.

## §8A Motion Table

Motion below was measured in a rendered CDP capture at desktop and mobile widths. Animation-level easing reported as linear by the capture is replaced here with the measured per-keyframe easing where that is where the easing lives. Rows marked "not recorded" must be built as instant state changes; do not invent durations for them.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Loading overlay dismissal | Opacity and transform fade out, with a visibility flip, then removal | 600 ms | cubic-bezier(0.25, 1, 0.5, 1); visibility steps(1) | Measured CDP capture, desktop and mobile |
| Marquee strip | Continuous horizontal loop, translating by half its width | 26000 ms | linear, infinite | Measured CDP capture, desktop and mobile |
| Hero orb ring | Full rotation loop | 6000 ms | linear, infinite | Measured CDP capture, desktop and mobile |
| Hero orb counter-ring | Reverse rotation loop | 3000 ms | linear, infinite | Measured CDP capture, desktop and mobile |
| Hero orb core pulse | Pulsing core, alternating direction | 1500 ms | ease-in-out per keyframe, infinite alternate | Measured CDP capture, desktop and mobile |
| Capability node scan highlight | Scan sweep loop across the node | 1700 ms | ease-in-out per keyframe, infinite | Measured CDP capture, desktop |
| Capability node resize | Width, height, and margin settle together | 350 ms | cubic-bezier(0.16, 1, 0.3, 1) | Measured CDP capture, desktop |
| Capability node fade | Opacity settle | 250 ms | ease | Measured CDP capture, desktop |
| Work card entrance wipe | Clip wipe revealing the card artwork | 900 ms | cubic-bezier(0.16, 1, 0.3, 1) per keyframe | Measured CDP capture, desktop and mobile |
| Work card scan line | Scan sweep across artwork on reveal | 900 ms | ease-out per keyframe | Measured CDP capture, desktop and mobile |
| Work card artwork drift | Gentle float loop; the second glass layer runs offset | 6000 ms, delays 0 ms and -3000 ms | ease-in-out per keyframe, infinite | Measured CDP capture, desktop |
| Work card frame settle | Layered frame transform settle on reveal | 900 ms | cubic-bezier(0.16, 1, 0.3, 1) | Measured CDP capture, mobile |
| Card artwork fade-in | Image opacity settle | 700 ms | ease | Measured CDP capture, desktop and mobile |
| Card border sheen | Border highlight travelling loop | 6000 ms | linear, infinite | Measured CDP capture, desktop and mobile |
| Card accent colour change | Colour and background-colour transition | 400 ms | ease | Measured CDP capture, desktop |
| Scroll-reveal cards | Zoom-in entrance when entering the viewport | 1000 ms | ease per keyframe | Measured CDP capture, desktop and mobile |
| Tab and panel transform settle | Transform settle on panel change | 600 ms | cubic-bezier(0.16, 1, 0.3, 1) | Measured CDP capture, desktop |
| Status bar fill | Small progress fill width transition | 180 ms | linear | Measured CDP capture, desktop and mobile |
| Ring indicator fill | Custom-property fill transition | 600 ms | ease | Measured CDP capture, desktop |
| Award row shine | Highlight sweep loop | 6000 ms | ease-in-out per keyframe, infinite | Measured CDP capture, mobile |
| Award gold shimmer | Gold gradient travel loop on the award title | 5000 ms | linear, infinite | Measured CDP capture, mobile |
| Call-to-action glow | Slow glowing highlight loop | 15000 ms | linear, infinite | Measured CDP capture, desktop and mobile |
| Sound-wave bars | Equaliser bar loop, staggered across ten bars | 1000 ms, delays 0–900 ms in 100 ms steps | linear, infinite | Measured CDP capture, mobile |
| Tooltip fade | Opacity fade | 150 ms | linear | Measured CDP capture, desktop and mobile |
| Bottom navigation active state | Colour and background-colour transition | 150 ms | ease-in-out | Measured CDP capture, mobile |
| Assistant launcher pop | Soft scale breathing loop | 1800 ms | ease-in-out per keyframe, infinite | Measured CDP capture, desktop and mobile |
| Assistant launcher ping | Expanding ring | 2000 ms | ease per keyframe, infinite | Measured CDP capture, desktop and mobile |
| Assistant launcher hex settle | Transform settle with a slight overshoot | 350 ms | cubic-bezier(0.2, 1.4, 0.3, 1) | Measured CDP capture, mobile |
| Assistant panel entrance | Panel transform settle | 300 ms | cubic-bezier(0.2, 0.9, 0.2, 1) | Measured CDP capture, desktop and mobile |
| Assistant panel fade | Panel and backdrop opacity settle | 250–300 ms | ease | Measured CDP capture, desktop and mobile |
| Assistant message entrance | Rise and fade in | 350 ms | ease per keyframe | Measured CDP capture, desktop and mobile |
| Assistant reply entrance | Rise and fade in | 380 ms | cubic-bezier(0.2, 0.9, 0.2, 1) per keyframe | Measured CDP capture, desktop and mobile |
| Assistant typing dots | Three-dot bounce loop, staggered | 1100 ms, delays 0 ms, 150 ms, and 300 ms | ease-in-out per keyframe, infinite | Measured CDP capture, mobile |
| Typing effect, per character typed and erased | Character appears, rests, then is removed | not recorded | not recorded | Not measured in capture |
| Particle canvas drift and pointer response | Points move and react to pointer | not recorded | not recorded | Not measured in capture |
| Theme toggle switch | Colour scheme flips | not recorded | not recorded | Not measured in capture |
| Bottom navigation smooth scroll | Scrolls to section | not recorded | not recorded | Not measured in capture |
| Assistant launcher wiggle | Occasional small rotation | not recorded | not recorded | Not measured in capture |

All looping animations pause or still under a reduced-motion preference, and entrance animations resolve to their final state immediately in that mode.

## Responsive

Two reference widths were considered: a wide desktop viewport and a narrow phone viewport. The large breakpoint sits near the conventional desktop threshold: at and above it, the header pill navigation and tabbed collections apply, capability connectors show, and cards form multi-column grids. Below it, the header condenses, a fixed bottom navigation appears, tab panels stack as sections, the capability nodes become a swipeable snap row, and cards take the full column width. Intermediate widths between phone and desktop were not separately verified; the grid should reflow by column count rather than by fixed card widths so those widths degrade gracefully. Very narrow screens need the hero heading and award actions to wrap without clipping. Touch targets in the bottom bar and assistant launcher must stay comfortably tappable, and hover-only card effects must not be required to reach any link.

## What does not exist

- No cookie or consent banner, and no consent settings control.
- No real person's name, photograph, employer, client, product, or award; everything is fictional.
- No live chat model, no account system, no login, and no form that transmits data anywhere.
- No e-commerce checkout, pricing table, or booking flow; products are showcased, not sold, on this page.
- No blog index, article pages, or comment system.
- No autoplaying video or audio; the labs pieces are placeholders until a visitor chooses to open them.
- No third-party embeds, social feeds, or analytics beacons in the replica.

## Build

Build a single page with semantic landmarks: header, main, one section per collection, footer. Implement the card as one reusable component driven by a data list per collection (eyebrow, title, placeholder caption, workflow steps, metric or screen count, tags, link). Implement tabs with proper tab semantics on desktop and plain stacked sections below the breakpoint, sharing the same content. Theme switching toggles a data attribute on the root element, persists the choice for the session, and updates the toggle's label. The particle canvas, marquee, orb, and assistant are progressive enhancements layered over complete static content; with scripts disabled, all copy, cards, and links remain readable. Placeholder artwork is drawn with labelled boxes and simple shapes, never external images.

## Verify

- Count the distinct hex colours in the finished styles: seven or fewer, all from §1.
- Search the page text for any real name, brand, or domain wording from the reference: zero matches outside the source reference in the brief.
- Check every link and email uses the `.example` domain.
- At desktop width: tabs switch panels, the active pill and glow track correctly, card hover sheen and tilt work, and the assistant opens, answers a suggested question, and closes returning focus.
- At phone width: bottom navigation appears, sections stack, the active bottom item follows scrolling, capability nodes swipe, and nothing scrolls horizontally.
- Toggle the theme both ways and reload: the choice persists for the session and text contrast holds in both themes.
- Enable reduced motion: loops still, entrances resolve instantly, the loader completes, and all content is reachable.
- Navigate by keyboard alone through header, tabs, cards, awards, and the assistant with a visible focus indicator throughout.
- Confirm every motion duration in the build appears in the §8A table, and every "not recorded" row is an instant change.
