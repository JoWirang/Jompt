---
title: Pixel Valley App Maker
sourceUrl: https://jalovectadeas.cz/
siteType: Portfolio
author: tole
tags: portfolio, pixel, apps, playful, one-page
---

# Pixel Valley App Maker

## Role

You are a front-end developer building a single-page personal portfolio for a fictional young independent maker who builds consumer apps and marketing websites for local businesses, creators and small teams. The page must feel like a cheerful pixel-art valley rendered on warm paper: stepped, notched corners instead of rounded ones, chunky borders, flat sky-blue hero and closing panels, and copy set mostly in lowercase with a pixel display face for labels and a clean grotesque for headlines and body text. Everything on the page is invented for this build — the person, the apps, the client names, the numbers and the projects are fictional, and no real brand, person or product name may appear anywhere in the finished site.

## Goal

Produce one long scrolling page that sells one person, in this order: a full-viewport sky hero with a pixel valley illustration and a huge greeting, a strip of client wordmarks the maker has built for, two product cards for apps the maker runs personally with hard invented numbers, a grid of twelve favourite website projects, a short about section with a "right now" list and a toolbox of skill chips, and a full-height sky contact panel that repeats the valley at sunset. The visitor should understand within the first screen who this is, what they make, and that the next step is booking a short intro call or copying an email address. The page is a portfolio and a lead generator at once, so every section either proves the work or points at the call.

## Rules

- Fictional content only: the maker is "Milo", nineteen, based in a fictional river city; the two apps, twelve projects, client wordmarks, statistics, prices and testimonials are all invented for this build.
- No rounded corners anywhere. Every card, chip, button and image frame uses stepped pixel corners: a clip-path that cuts each corner in two small square steps, roughly a 4px notch, doubled to 8px on larger frames. Borders are solid ink, 2–3px.
- Lowercase is the default voice for headings, labels and buttons; body copy may use normal sentence case sparingly, but headings never shout in uppercase.
- Media are labelled placeholder boxes: pixel valley illustration (day), pixel valley illustration (sunset), dithered paper texture, app phone mockups, project screenshots and client wordmarks. Each placeholder states what belongs there and keeps the aspect ratio of the real slot.
- Contact details use .example addresses only, for example hello@pixelvalley.example, and external links point to .example destinations.
- No cookie banner, consent bar, newsletter popup, chat widget, testimonial carousel, pricing table or blog index exists on this page; do not add them.
- Motion is stepped, never smooth-eased: transitions and reveals advance in two to four discrete steps, like a sprite animation. Respect prefers-reduced-motion by showing all content immediately with no transforms.
- The page must remain fully readable with JavaScript disabled: reveal-on-scroll elements start visible in the no-script state and are only hidden once scripting confirms it can reveal them.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as listed:

- Paper `#f5f1e4` — page background, card faces on sky, text on ink.
- Ink `#1c2431` — text, borders, dark chips, footer strip.
- Sky `#8cc8f5` — hero and contact panel backgrounds.
- Grass `#6b911e` — status dots, hover fills, small accents.
- Sun `#ffb547` — hover fill for primary buttons, highlights.
- Dusk `#f08a6f` — sunset accent in the closing illustration and small tags.
- Line `#d6cfb8` — hairline dividers and quiet borders on paper.

A softer secondary paper and a muted ink exist for secondary text and inset panels; derive them by tinting Paper and Ink rather than introducing new hues. White appears only inside screenshot placeholders.

Type is described by character, not by name. Display headlines use a sturdy grotesque sans with tight letter-spacing and a line-height near 0.9, sized fluidly: the hero greeting runs clamp(64px, 12vw, 176px), section titles clamp(48px, 7.5vw, 108px), the contact headline clamp(68px, 12.5vw, 184px), and app names clamp(72px, 9vw, 112px). Labels, navigation, chips and buttons use a pixel/bitmap display face at 15–22px, always lowercase, line-height 1. Body copy is the same grotesque at 17–20px with a comfortable 1.5 line-height; small print is 14–15px. Numbers in the app cards are set large in the grotesque with the pixel face reserved for their captions.

Spacing rhythm: sections breathe with 80px vertical padding on small screens and 112–128px on medium and up. Content sits in a centred column with 3–4% side padding on mobile and a fixed gutter from the medium breakpoint. Grids use 24–40px gaps. The overall impression is a printed poster that happens to scroll.

## §2 Loading veil

On first load a full-screen paper veil covers the page with a small centred pixel label reading "loading world" beside a blinking square cursor. The veil is a grid of paper cells; when the page is ready the label fades in stepped fashion and the cells switch off in a scattered, random order, revealing the hero underneath like a screen dissolving in blocks. The veil never blocks for more than a moment, never returns on scroll, and is skipped entirely under prefers-reduced-motion. It is decorative: it contains no buttons, no progress bar and no percentage counter.

## §3 Header and navigation

A slim header sits over the hero, then remains available as the page scrolls. Left: a small pixel wordmark, "milo builds", in a paper chip with stepped corners and an ink border. Right, on desktop: four pixel-face links — brands, apps, work, about — each anchoring to its section, followed by a filled ink button labelled "book a call" with paper text. Hovering a link shifts it a couple of pixels and underlines it with a 2px rule offset 3–4px; hovering the button swaps its fill to Sun and lifts it slightly, with a hard offset shadow rather than a blur. On mobile the links collapse behind a pixel menu button that opens a full-width paper panel listing the same four destinations plus the call button, each row large enough to tap; choosing a destination closes the panel and smooth-scrolls to the section. The header never grows a search field, language switcher or account control.

## §4 Hero — sky valley greeting

The hero fills the viewport height (100svh) on a flat Sky background. A labelled placeholder for a wide pixel-art valley illustration — layered hills, a river, tiny houses and trees, dithered sky — anchors the bottom of the panel and parallaxes gently upward as the visitor begins to scroll, while the copy drifts a few pixels the other way. Over it, left-aligned: a small pixel chip with a Grass status dot reading "hi! i'm milo", then the greeting in two huge grotesque lines, "hey, i'm milo." followed by a second line at the same scale, "19, rivercity." Beneath, one sentence at clamp(18px, 1.9vw, 24px): "i build apps that make money and websites that sell." Two buttons follow: a filled ink "see my work" that scrolls to the project grid, and a paper "book a call" with an ink border. Both lift on hover with a hard shadow and a stepped transition; the arrow glyph inside each nudges diagonally. Hero elements arrive in a short staggered sequence — chip, greeting lines, sentence, buttons — rising about 24px and fading in, in stepped increments, once the loading veil clears. Nothing else competes in the hero: no portrait photo, no logo cloud, no scroll indicator beyond the illustration itself.

## §5 Brands strip

First paper section, generous vertical padding. A section title in the grotesque, "brands i've built for", at clamp(48px, 7.5vw, 108px). Under it two stacked pixel chips act as a caption: a dark ink chip with a Grass dot reading "sites, microsites and mailing, together with" followed by an inline paper link chip naming a fictional partner studio, and below it a paper chip reading "plus local brands, creators and teams". Then a wall of twelve fictional client wordmarks — labelled placeholder boxes in a single ink colour, each in a bordered paper cell with stepped corners. The grid runs two columns on phones, three on small tablets and six across on large screens, so the wall reads as two neat rows on desktop. Wordmarks are quiet: no colour logos, no hover colour, only a slight background shift to the softer paper tint on hover. The point is breadth, not case studies; none of the cells link anywhere.

## §6 Apps I run

Paper background continues. Title: "apps i run". Two large product cards stack vertically, each a bordered paper panel with stepped corners, split into copy on the left (roughly three-fifths) and media on the right. Card one is a fictional AI study app, "notely": pixel label "my own app", the app name at clamp(72px, 9vw, 112px), a one-line description — "upload your notes, notely turns them into quizzes and a study plan" — then two hard invented statistics set large with pixel captions, for example "$18k+ recurring revenue in 10 weeks" and "140 paying users", and a link chip to notely.example. Its media side holds three overlapping phone-mockup placeholders — quiz screen, timer screen, home screen — fanned slightly, each in an ink-bordered frame. Card two is a fictional exam-prep platform, "passkit": pixel label "co-founder", description "exam prep for final-year students. i build the product and grow it", statistics "4,800 users, all organic" and "2.1M views on socials", link chip to passkit.example, and a single wide screenshot placeholder. Cards reveal on scroll with the standard stepped rise; the phone mockups settle with a tiny rotation. No pricing, feature checklist or store badges appear — the numbers do the selling.

## §7 Work grid — fifty-plus websites

Title: "50+ websites. a few favorites." with a supporting sentence: "landing pages, e-shops and portfolios for local businesses, creators and teams." and a quiet note that the stack is modern front-end tooling with animation and 3D "when it makes sense". Below, a grid of twelve project cards, one column on phones, two on medium screens, three on large. Each card is a paper panel with stepped corners and an ink border containing, top to bottom: a 16:10 screenshot placeholder, a row with the project name in the grotesque at 22–26px and a small pixel year tag (2025 or 2026), and a pixel-face caption naming the kind of site and the maker's role, for example "beauty event, rsvp · full-stack, with partner studio". The twelve invented projects cover an event RSVP page, a creator conference registration, a city fun-run, a fibre-network builder, a sports camp, a language tutor, an architecture studio, a creator agency, a food e-shop, a tattoo artist, a summer camp with bookings and a window-cleaning landing page. Each whole card is a link to a .example destination opening in a new tab, marked with a small diagonal arrow that nudges on hover while the card lifts a few pixels and its hard shadow grows. Screenshot placeholders stay flat and labelled; no video, no carousel, no filtering controls.

## §8 About

Title: "a bit about me". Two columns on desktop, stacked on mobile. Left, three short paragraphs in first person, lowercase-leaning: starting out building sites for local businesses and never stopping; now running the study app, co-founding the exam platform and making content and websites with the partner studio; liking shipping fast, real numbers and things that feel made with care. Right, a bordered paper panel titled in pixel type "right now" listing three current activities with Grass square bullets — shipping a home-screen widget for the study app, preparing the exam platform for spring exams, building websites at the partner studio — each with a small blinking cursor square after the last line, blinking in a single hard step. Below both columns, a caption "what i use" and a wrap of pixel chips naming fictionalised tool categories: a mobile framework, a web framework, a hosted database, subscriptions, analytics, an animation library, smooth scrolling, 3D, 3D modelling, interface design and an AI coding assistant. Chips are ink-bordered paper with stepped corners; hovering fills one Grass with paper text. No portrait, no timeline, no education history.

## §9 Contact — sunset valley

The closing panel mirrors the hero: minimum 90svh, Sky background deepening toward a Dusk-tinted sunset version of the valley illustration placeholder anchored at the bottom. Copy sits high: pixel chip "building something?", then the headline at clamp(68px, 12.5vw, 184px) across two lines, "say hi." and a smaller supporting sentence, "book a quick intro call or drop me an email. i answer everything." Actions: a filled ink "book a call" button and a paper "copy email" button; clicking copy writes hello@pixelvalley.example to the clipboard and the label flips to "copied!" briefly before reverting, with the address also printed in pixel type beside the buttons so it can be read without clicking. Underneath, a row of quiet pixel links — social profile, code profile, the study app — each with the diagonal arrow. A footer strip in ink closes the page: paper pixel text "made in rivercity · 2026" on the left and a "back to top" link on the right that smooth-scrolls to the hero. No contact form, map or office address exists.

## §8A Motion Table

All motion is stepped. Rendered capture at desktop size confirmed the CSS transition family below in large numbers; the scroll-reveal and hero-intro rows are measured from the page's own script literals, as those scripted tweens did not surface as CSS transitions in capture. Anything not listed here is not recorded — do not invent further timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover / focus | Buttons, chips, nav links, arrows | Translate lift/nudge, colour and background swap | 150ms | steps(2) | Rendered capture, repeated |
| Hover | Work cards and their frames | Translate lift | 200ms | steps(2) | Rendered capture, repeated |
| Hover | Project screenshot placeholders (16:10) | Scale/translate settle from top origin | 300ms | steps(3) | Rendered capture, repeated |
| Hover / state | Small icon squares in cards | Translate slide-in | 100–200ms | steps(2) | Rendered capture |
| State change | Hero speech-bubble / clickable valley layer | Opacity fade | 200ms | steps(2) | Rendered capture, desktop and mobile |
| Tap (mobile) | Full-screen menu panel | Clip-path wipe open/closed | 300ms | steps(6) | Rendered capture, mobile |
| Page load, after veil | Hero chip, greeting, sentence, buttons | Opacity 0→1, rise to place, staggered 60ms apart | 300ms each | steps(4) | Script literal |
| Scroll into view (top 94%) | Section titles, cards, chips marked for reveal | Opacity 0→1, rise 24px, once only, optional per-element delay in 600ms units | 320ms | steps(4) | Script literal |
| Scroll through hero | Valley illustration layer | Parallax drift, scrubbed to scroll position | scrubbed, no fixed ms | none (linear scrub) | Script literal |
| Idle loop | Cursor square in about panel | Opacity blink, yoyo repeat | 600ms per leg | steps(1) | Script literal |
| Page load | Loading veil label, then veil cells | Label fade, cells switch off in random order | 150ms label; cells near-instant staggered | steps(2) | Script literal; loader, excluded from motion evidence |
| Anchor click | In-page navigation | Smooth scroll to section | not recorded | not recorded | Observed behaviour only |
| Copy email click | Button label | Label flips to "copied!" and reverts | not recorded | not recorded | Observed behaviour only |

Under prefers-reduced-motion every row above collapses: content is visible immediately, the veil is skipped, parallax and blinking stop, and anchor jumps are instant.

## Responsive

Breakpoints follow the measured set: 40rem, 48rem, 64rem, 80rem and 96rem, with hover-capable and coarse-pointer variants. Below 48rem the header collapses to wordmark plus menu button, hero type scales down through its clamp so the greeting still fits two lines, buttons stack full-width-ish, the brand wall is two columns, app cards stack copy above media with the phone fan centred, the work grid is one column, about columns stack with the "right now" panel under the paragraphs, and the contact headline wraps without clipping. From 48rem the work grid gains a second column and section padding grows; from 64rem the brand wall reaches six columns, app cards split into copy/media columns, about splits into two columns and the work grid reaches three columns. Fluid clamp type carries the design between breakpoints; nothing is fixed-width. Touch targets stay at least 44px, hover lifts simply never trigger on coarse pointers, and the parallax and reveal transforms are disabled under prefers-reduced-motion at every size. Rendered capture covered both 1440×900 and 390×844; the mobile pass confirmed the menu clip-path wipe and hero fade, while most hover transitions are desktop-only by nature and mobile scroll-reveal timing beyond the script literals above is not recorded.

## What does not exist

No cookie or consent banner, no newsletter signup, no contact form, no pricing or services table, no testimonial section, no blog, no case-study detail pages, no search, no language switcher, no dark-mode toggle, no chat widget, no portrait photograph, no client logos in colour, no app-store badges, no footer sitemap, and no page beyond this single scrolling document plus the external booking destination.

## Build

Build one static page with semantic landmarks: header, main with six labelled sections (hero, brands, apps, work, about, contact), footer. Use CSS custom properties for the seven palette colours, stepped-corner clip-path utilities in two sizes, and fluid clamp type exactly as specified. Implement the loading veil as a cell grid that dissolves once, scroll reveals with an intersection observer adding a class, hero parallax with a scroll listener or scroll-driven animation, the mobile menu as a disclosure panel, and copy-email with the clipboard API plus a printed fallback address. Keep all media as labelled placeholder boxes with fixed aspect ratios. Smooth in-page anchor scrolling is on, disabled under reduced motion. No framework is required; if one is used, the output must still be a single page with the same structure and no extra routes.

## Verify

Check at 1440×900 and 390×844: hero fills the viewport with the valley placeholder anchored low and no horizontal scroll; greeting fits its lines at both widths; brand wall is six across on desktop and two on mobile; both app cards show name, description, two statistics and link chip; twelve work cards render with screenshot placeholder, name, year and caption; about panel and toolbox chips wrap cleanly; contact panel shows headline, both buttons, printed .example address and footer strip. Confirm every corner is stepped, never rounded; only the seven palette colours appear; headings are lowercase; copy-email flips to "copied!" and back; the mobile menu opens, closes on selection and anchors land correctly; with reduced motion emulated, all content is visible immediately with no veil and no transforms; with JavaScript disabled, all copy and placeholders are present and readable.
