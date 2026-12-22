---
title: Velora Experience Ecosystem
sourceUrl: https://www.way.co/
siteType: SaaS & Dashboard
author: tole
tags: experiential-platform, b2b-saas, hospitality, loyalty, video-hero
---

# Velora Experience Ecosystem

## Role

You are a senior front-end engineer and visual designer building a polished marketing homepage for a fictional B2B software platform. Work from this specification alone. Every brand, person, organisation, product, place, statistic, quotation, and price-like figure named here is invented for the build; present them exactly as fictional content and do not substitute real companies, real testimonials, or real imagery.

## Goal

Build a single, self-contained homepage for **Velora**, a fictional experiential-commerce ecosystem that helps large consumer brands design, sell, and measure bookable experiences — tastings, tours, masterclasses, private viewings, wellness sessions, and members-only events — from one operational platform. The page must feel premium, editorial, and calm: full-bleed moving imagery, generous whitespace, restrained colour, wide-tracked uppercase labels, and large confident headlines. A visitor should understand within one screen that Velora is infrastructure for brand experiences, then move through proof (client marks, statistics, testimonials), product structure (one central platform plus three modules), and a single conversion action: requesting a meeting.

## Rules

- Homepage only. Build one page with in-page anchors; do not invent extra routes, dashboards, pricing pages, or checkout flows.
- All copy is fictional and written in English. Use only the invented names and figures in this specification, or clearly equivalent invented filler in the same register.
- Media is represented by labelled placeholder boxes (for example `[Video placeholder: alpine lake at dawn, slow aerial drift]`). Never hotlink stock libraries, never use real brand logos, and never fabricate a photograph.
- Email addresses and links, if shown, use the `.example` suffix only, such as `hello@velora.example`.
- Do not include a cookie banner, consent wall, newsletter pop-up, chat widget, or age gate.
- Do not use gradients as decoration, glassmorphism, neon glows, or drop shadows heavier than a hairline separation. Colour comes from the measured palette in §1 and from the placeholder media blocks.
- Corners are mostly square. Small radii appear only where specified; circular shapes are reserved for avatars, dots, and icon buttons.
- Motion must follow §8A exactly. Anything listed as not recorded stays static or uses an instant state change; never invent a duration.
- Keep the layout usable with a keyboard: visible focus rings, semantic landmarks, descriptive alt text for every placeholder, and buttons that are real buttons.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, the complete set permitted for UI colour):

- Deep onyx `#121212` — primary text on light surfaces, dark section backgrounds, footer ground.
- Royal burgundy `#49090e` — the signature deep red-brown; closing call-to-action ground, selected accents, hover fills.
- Deep teal `#072d2d` — secondary dark ground for alternating panels and media overlays.
- Acid lime `#a0ff75` — sparing highlight: active dots, progress fill, small markers on dark grounds. Never body text on white.
- Pale sage `#e1e4d8` — soft tinted panel background behind cards and statistics.
- Light stone `#f1f1ef` — default page background tint for alternating sections.
- Titanium grey `#6a6a6a` — secondary text, captions, hairlines, inactive controls.

Pure white and pure black may be used as neutrals for text on dark grounds and for the page base. No other hues. Tints are created with opacity of the seven values above, not with new colours.

Typography, described by character only:

- Display face: an extended, geometric-humanist sans-serif with wide letterforms, used in uppercase for headlines and labels. Headlines are large, tight in line-height (roughly 1.0–1.1), with slightly negative tracking at display sizes.
- Text face: a refined roman serif-leaning face with old-style proportions for longer paragraphs and testimonial quotations, giving an editorial counterpoint to the extended sans. Body copy sits around 16–18px with a relaxed 1.5 line-height.
- Labels and eyebrows: the extended sans at 11–13px, uppercase, with wide tracking (about 0.12em). Navigation and button labels use the same treatment at roughly 0.04em tracking.
- Scale anchors measured across the page: 12px and 14px for meta text, 16px body, 20–24px card titles and lead paragraphs, 32–44px section headlines, and a hero headline that scales fluidly well beyond that on wide screens.
- Numerals in statistics are large display-sans figures with a small uppercase caption beneath each one.

Layout constants: content is inset by a consistent page gutter (about 30px on desktop, tighter on mobile), sections breathe with tall vertical padding, and hairline rules in titanium grey at low opacity separate bands instead of boxes and shadows. Border radius is predominantly zero; small elements use 4px, 6px, or 10px, media cards may use a larger soft radius, and dots/avatars are fully circular.

## Header and navigation

A slim top bar overlays the hero on desktop and becomes a solid bar after scrolling. Left: the wordmark **VELORA** in the extended sans, uppercase, letterspaced, white over the hero and onyx on light grounds. Centre or right: three grouped menu items — **About**, **Central Platform**, **Products**, **Resources** — where Products and Resources open dropdown panels. The Products panel lists three modules with small icons: **Curation Studio**, **Member Bridge**, and **Partner Commons**. The Resources panel lists **Insights**, **Success Stories**, and a seasonal guide entry, **2027 Festive Season Guide**. Far right: a **Sign In** text link, a **Careers** link tucked into the About group, and a pill-shaped outlined button, **Request Meeting**, which fills with burgundy on hover. A language indicator (EN / FR) sits in the footer rather than the header. On mobile the groups collapse behind a menu button that opens a full-height panel with the same groups stacked, large tap targets, and the Request Meeting button pinned at the bottom. Dropdown panels are flat white or light-stone surfaces with hairline borders and square corners; links inside are small uppercase labels with a short description line in titanium grey.

## Hero

A full-viewport section (100vh, minimum height about 440px) with a full-bleed background video placeholder: `[Video placeholder: slow aerial over a mountain lake and shoreline town at first light]`, muted, looping, and covered by a subtle dark overlay so white text stays legible. Content is bottom-anchored inside the page gutter with generous bottom padding. The headline, in very large uppercase extended sans across two or three lines, reads **"Unlock the power of experiences"** — keep the sentence case in the text layer but render it in uppercase through styling, matching the editorial register. Beneath it, a lead paragraph in the text face, constrained to roughly half the viewport width: "From ancillary revenue to redefining loyalty, Velora's experiential ecosystem helps brands turn moments into measurable growth with technology, data, and partnerships." No primary button competes with the headline; the header's Request Meeting action carries conversion. A small scroll cue — a thin vertical line or a chevron in a circle — sits at the lower edge. On mobile the headline wraps to three or four lines, the paragraph takes the full width, and the video placeholder crops to portrait without covering the text.

## Client marks band

Directly under the hero, a light-stone band introduces social proof. An uppercase eyebrow reads **"Built for leading consumer brands"**, followed by a short paragraph: "Velora powers the experiential strategies of industry-defining brands worldwide, from luxury hospitality groups to aviation, fashion, and beyond." Below, a row of fictional client wordmarks rendered as styled text (never real logos): **Aurelia Hotels**, **Northwind Air**, **Casa Loma Resorts**, **Ferro & Field**, **The Halston Group**, and **Marlowe Estates**. Marks are set in onyx at reduced opacity, evenly spaced, and wrap to two or three rows on narrow screens. The band is quiet: no cards, no borders around individual marks, just hairline separation from neighbouring sections.

## Experience showcase with four claims

An autoplaying video band pairs moving imagery with four uppercase claim statements. Layout: a wide media panel (placeholder: `[Video placeholder: chef plating a tasting course in a candlelit dining room]`) beside or above a stacked list of four claims in the extended sans, each separated by a hairline: **"Curate brand-defining experiences backed by data"**, **"Woven through every aspect of the customer journey"**, **"Operationally integrated across brand-wide systems"**, and **"With infinite possibilities for expansion and reach"**. Small experience cards illustrate the catalogue with invented examples — a title and a host property each: Saffron Masterclass — Casa Loma, Old Town, "Glacier Helicopter Morning — Northwind Air", "Private Gallery Viewing — The Halston Group", and "Tailored Fitting Salon — Ferro & Field". Each card is a media placeholder with the title in uppercase label type and the host in titanium grey beneath. Cards use square corners and no shadow.

## Central Platform scroll section

A pinned-feeling scroll section introduces the product core. Heading: **"Explore the ecosystem"** with a supporting paragraph: "Discover the Velora experiential ecosystem, designed to help consumer brands grow through technology, data, and partnerships." Then **"Central Platform"** as the lead module: "Launch, manage, market, and scale brand-defining experiential programming from a single platform." A vertical or horizontal dot navigation (four dots) tracks progress through the module panels; the active dot is acid lime on dark ground or burgundy on light ground, inactive dots are titanium grey. Panels advance as the visitor scrolls; each panel pairs a short text block with a media placeholder showing an abstract product surface, labelled as such (for example `[Product placeholder: calendar grid of bookable experience slots]`). Keep the mechanism simple and robust: if scroll-driven pinning is unavailable, the panels stack vertically with the dots acting as anchor links.

## Statistics bar

A statistics band on pale sage or light stone presents four figures in a row, each a large display numeral with an uppercase caption: **"96k+ unique experiences"**, **"42 countries"**, **"$8.4k average revenue per experience"**, and **"1.9m+ global participants"**. Figures are onyx; captions are titanium grey labels. Hairline dividers separate the four cells on desktop; on mobile they form a two-by-two grid. Numbers are static text — do not animate counting unless §8A records it (it does not).

## Testimonials slider

A white section headed **"Join the world's leading brands"** contains a one-slide-at-a-time testimonial carousel. Each slide pairs a large quotation in the text face with the speaker's name in uppercase label type, their role, their organisation, a small circular portrait placeholder, and a wide supporting media placeholder beside the quote. Invented slides:

1. "In our search for an on-brand platform to power experiences and open new revenue lines, Velora's collaboration has been a true unlock for us." — **Maren Ellison**, SVP & Global Head of Digital, Aurelia Hotels.
2. "The results were clearly quantifiable. Even when a single snowfall evening cannot be tied to a receipt, there are real gains in differentiation and in the bottom line." — **Priya Nair**, VP of Marketing, Casa Loma Resorts.
3. "Velora's technology and partner network let us build a more personal digital journey, making travel feel effortless for our members." — **Daniel Okafor**, VP of Loyalty and Alliances, Northwind Air.
4. "We want guests to feel discovery and belonging in equal measure. Velora plays a critical role in delivering on that promise." — **Sofia Lindqvist**, Chief Executive Officer, Marlowe Estates.

Controls: previous/next arrow buttons (circular, hairline border), a fraction indicator such as "1 / 4", and a thin progress track whose fill width reflects position in the loop. The slider loops, centres the active slide, and uses 16px spacing between slides. Arrows and fraction sit in a control row beneath the slides. The carousel must remain operable by keyboard and must not auto-advance.

## Full-width video interlude

A full-bleed video band with no headline: placeholder `[Video placeholder: skiers carving a quiet slope at dusk, long shadows]`, muted and looping, with a play/pause overlay button for visitors who prefer stillness. The band acts as a visual breath between proof and product detail. Keep its height cinematic (roughly 16:9 capped by viewport height) and its corners square, edge to edge.

## Ecosystem modules — three image cards

On a light-stone ground, three image cards present the modules under the ecosystem heading. Each card: a media placeholder at top, an uppercase module name, one sentence of description, and a **Learn More** text link with a small arrow.

- **Curation Studio** — "Craft one-of-a-kind experiences in minutes using proprietary data and AI." Placeholder: `[Image placeholder: curator arranging printed itinerary cards on a linen table]`.
- **Member Bridge** — "Integrate loyalty with brand experiences that drive member growth and satisfaction." Placeholder: `[Image placeholder: member tapping a brass key card at a lounge desk]`.
- **Partner Commons** — "Extend experiential supply and distribution through brand-to-brand partnerships." Placeholder: `[Image placeholder: two concierges exchanging a leather-bound guest book]`.

Cards sit in three columns on desktop, stack on mobile, use white surfaces with hairline borders, and lift only through the measured hover transitions in §8A — no shadow bloom.

## Closing call to action

A deep burgundy (`#49090e`) section closes the page. Heading in white uppercase display type: **"Connect with Velora"**. Supporting line: "Discover how Velora drives brand loyalty and revenue through experiences." A single prominent button, **Request Meeting**, in white with onyx text, inverts on hover (onyx ground, white text, with the small arrow icon following the same inversion). The section is left-aligned inside the page gutter with tall padding; an optional media placeholder may occupy the right half on wide screens but must never crowd the text. This is the final conversion moment — no form fields on the homepage itself.

## Footer

An onyx footer with white and titanium-grey text. Columns: the Velora wordmark and a one-line descriptor; **Ecosystem** links (Central Platform, Curation Studio, Member Bridge, Partner Commons); **Company** links (About, Careers, Press, Integration Partners); **Resources** links (Insights, Success Stories, Seasonal Guide); and contact detail `hello@velora.example`. A bottom row carries "© Copyright Velora 2027. All Rights Reserved.", plus **Privacy Policy**, **Terms of Service**, **Cookie Preferences**, and **Do Not Sell My Information** as plain text links, and the EN / FR language indicator. Footer links are small uppercase labels; hover states follow §8A. No social icon row is required; if included, use simple labelled text links rather than brand glyphs.

## §8A Motion Table

Measured rows only. "CSS" rows come from measured stylesheet transitions; "JS-literal" rows come from measured script configuration values. Anything not listed here was not recorded and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Hover / state change | Links, buttons, cards (opacity) | Opacity fade | 200ms | ease-in-out (and plain 200ms variants) | CSS |
| Hover / state change | Interactive elements (all properties) | General transition | 300ms | ease | CSS |
| Hover / state change | Cards and media (all properties / opacity) | Soft settle | 300ms | cubic-bezier(.25, .46, .45, .94) | CSS |
| Hover | Buttons and links (background-color, colour) | Colour swap | 100ms | linear (unspecified in shorthand) | CSS |
| Hover | Outlined headline text | Text-stroke change | 150ms | ease | CSS |
| Expand / collapse | Accordion-like panels (height) | Height animation | 800ms | ease-in-out | CSS |
| Expand / collapse | Compact panels (height) | Height animation | 200ms | ease-in-out | CSS |
| Scroll / sticky shift | Sticky header (top) | Position slide | 500ms | ease-in-out | CSS |
| Layout shift | Padded containers (padding) | Padding animation | 300ms | cubic-bezier(.455, .03, .515, .955) | CSS |
| Hover | Progress and underline bars (width) | Width fill | 300ms | ease | CSS |
| Hover | Media thumbnails (transform) | Transform shift | 300ms | ease | CSS |
| Fade in | Overlays and captions (opacity) | Slow fade | 500ms | linear (unspecified in shorthand) | CSS |
| Click next/previous or swipe | Testimonial slider track | Slide change, looping, centred active slide, 16px gap | 1000ms | library default (not recorded) | JS-literal |
| Slide change | Testimonial progress fill and fraction | Width update to match position | not recorded | not recorded | JS-literal |
| Page load / in view | Hero and interlude videos | Muted looping playback (media, not UI animation) | not recorded | not recorded | markup |

Rendered confirmation (both viewports): the sticky header slides on its top property at 500ms ease-in-out during scroll; navigation dropdown panels fade opacity at 200ms ease-in-out when opened; testimonial slides settle with a 300ms ease transform and the progress track fills width at 300ms ease; slider arrow buttons transition size, spacing, and background at 300ms ease. These rendered values take precedence over the stylesheet rows above where they overlap.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Scroll | Sticky header | Top position slide | 500ms | ease-in-out | CDP rendered |
| Click dropdown toggle | Navigation dropdown panel | Opacity fade | 200ms | ease-in-out | CDP rendered |
| Slide change | Testimonial slides | Transform settle | 300ms | ease | CDP rendered |
| Slide change | Testimonial progress track | Width fill | 300ms | ease | CDP rendered |
| Hover / state change | Slider arrow buttons | Size, spacing, background | 300ms | ease | CDP rendered |

Explicitly not recorded: scroll-reveal entrances for headlines and cards, parallax rates, counter animation for statistics, marquee movement for client marks, dropdown open/close timing beyond the generic transitions above, and any easing for the testimonial slide change. Implement those as instant or static.

## Responsive

Measured breakpoints cluster at 1440px, 1280px, 1025px, 1024px, 992px, 991px, 768px, 767px, 479px, and 390px. Practical behaviour: above 1280px the gutter widens and the hero headline reaches full display size; at and below 1024px three-column cards tighten and the showcase claims stack under their media; at and below 991px navigation collapses to the menu button and two-column splits become single column; at and below 767px statistics form a two-by-two grid, testimonial media moves above the quotation, and section padding reduces; at and below 479px labels keep their tracking but drop a size step, buttons become full-width in the closing section, and the footer columns stack. The hero remains full-height with a 440px floor at every size. Touch targets stay at least 44px. Both desktop (1440×900) and mobile (390×844) renderings were observed; page height was roughly ten to eleven thousand pixels in each. Honest limit: layout behaviour between breakpoints and on very tall or ultrawide viewports was not separately verified; keep fluid type and max-widths conservative so nothing overflows.

## What does not exist

- No pricing table, plan comparison, or checkout.
- No public search, filtering, or booking flow for experiences; the catalogue appears only as illustrative cards.
- No blog index or article body on the homepage; Insights and Success Stories are navigation entries only.
- No login form; Sign In is a link, not an embedded panel.
- No newsletter signup field, chat widget, or cookie banner.
- No map, no live availability calendar, and no member dashboard preview beyond labelled product placeholders.
- No social feed embeds and no third-party review badges.

## Build

Build a single static page (semantic HTML, one stylesheet, and a small script for the menu, dropdowns, dot navigation, and testimonial slider). Use CSS custom properties for the seven palette values and the two type characters, with system fallbacks that preserve the extended-sans and roman-text contrast. Structure the document with header, main, section, and footer landmarks; give every placeholder a role of img with an aria-label describing the intended media. Videos are represented by placeholder blocks with a play/pause affordance where specified; do not embed external media files. The testimonial slider implements loop, centred active slide, 16px gap, fraction indicator, and progress fill with a 1000ms slide transition. Keep JavaScript dependency-free and progressive: without script, all sections, quotations, and links remain readable in order. Respect `prefers-reduced-motion` by disabling transitions and pausing placeholder video motion.

## Verify

- Header block matches the required format, with the fictional title and the single permitted source reference.
- No real brand, person, organisation, product, or place names appear anywhere in the build; every name matches the fictional set in this specification.
- Only the seven measured hex values (plus white/black neutrals and their opacities) appear in the stylesheet.
- Type is described and implemented by character — extended uppercase sans for display and labels, roman text face for paragraphs and quotations — with no proprietary font names in the code.
- Every motion duration in the build appears in §8A with its source label; nothing marked not recorded has been given an invented timing.
- The testimonial slider loops, centres the active slide, shows fraction and progress, and is keyboard operable.
- At 1440×900 and 390×844 the hero fills the viewport, text never overlaps media placeholders, and no horizontal scrolling occurs.
- All links are in-page anchors or `.example` addresses; no external requests are made.
- No cookie banner, pop-up, or chat widget is present.
