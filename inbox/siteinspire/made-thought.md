---
title: Arcline Office — Global Creative Studio
sourceUrl: https://madethought.com
siteType: Agency & Studio
author: tole
tags: agency, portfolio, editorial, minimal, brand-design
category: Agency & Studio
style: stark monochrome editorial
---

# Arcline Office — Global Creative Studio

## Role

You are a senior front-end designer and developer building a single-page agency homepage for a fictional global creative office. Recreate the layout, rhythm, typography scale, image treatment, and interaction character described below, using only the invented brand, copy, people, projects, and places in this specification. Every photograph and film is a labelled placeholder box; do not fetch, hotlink, or imitate any real campaign imagery, logotype, or client work.

## Goal

The page should feel like a confident, almost severe editorial index: black type on white, hairline rules, very large headlines, and full-bleed image panels that carry all of the colour. A visitor should grasp three things within seconds — this is a two-city creative office, it works across eight sectors, and its recent projects are the proof. From there the page descends through a philosophy statement, a dense latest-work index, a thinking journal, an expertise and services index, and a footer anchored by two live city clocks. Conversion is quiet rather than loud: "Share a Brief", "Ask a Question", and a newsletter signup, never a sales banner.

## Rules

- Fictional content only. Use the invented brand "Arcline Office", the invented projects, articles, addresses, and people named here. Do not use any real agency, client, product, or publication name anywhere on the page.
- Placeholder media only. Each image or film is a labelled box stating its aspect ratio and subject, for example "[Placeholder image 3:4 — perfume bottle on stone plinth]". No external image URLs.
- Monochrome interface. Interface colour comes only from the measured palette in §1; colour enters the page solely inside placeholder media descriptions.
- No consent banner, cookie notice, popup, modal offer, chat widget, or geolocation prompt of any kind.
- Links are inert placeholders pointing to "#" or to addresses on the ".example" domain, for example hello@arcline.example. Never link to a real site.
- Motion must follow the §8A Motion Table exactly. Where a duration is listed as not recorded, choose a restrained value and label it in code comments as an approximation, never as a measured fact.
- Respect prefers-reduced-motion: disable snap scrolling, parallax, and entrance movement, and show all content in its final state.
- Keep the page fully usable with keyboard alone: visible focus rings, logical tab order, and sector panels reachable without hover.

# Replica Specification

## §1 Palette and type

Measured interface colours are deliberately almost absent. The palette is pure black `#000` for type, rules, and dark panels, and pure white `#fff` for the page ground and reversed type. That is the entire measured interface palette; everything else is black or white at partial opacity — muted body copy sits around sixty percent black, hover veils on imagery run from roughly ten percent black on work cards to thirty percent black on the large sector panels, and faint chip backgrounds on small screens sit near three to six percent black. Do not introduce an accent colour, gradient, or tinted grey scale; if a surface needs separation, use a hairline black rule or a change in image content instead.

Typography pairs two voices. Headlines use a light, elegant serif-adjacent display face with generous size, tight leading, and slight negative tracking — the feeling is a fashion editorial masthead rather than a tech sans. Body copy, labels, navigation, and metadata use a clean geometric humanist sans in regular weight, with uppercase micro-labels for sector names, section eyebrows, and footer headings. A monospace voice appears sparingly for clock readouts and index numbers. Headline scale is dramatic: the hero statement and philosophy line run at display sizes that wrap to two or three lines on desktop, section headings are large but secondary, and project titles sit at a comfortable reading size with two-line clamping. Body text stays small and quiet so the headlines and imagery dominate.

Layout is a strict full-width grid with narrow outer gutters, hairline dividers between nearly every block, and generous vertical whitespace before each major section. Corners are square or barely rounded; there are no drop shadows, no cards floating on tinted grounds, and no decorative shapes. The overall impression is a printed annual report that happens to scroll.

## Header

A slim fixed header spans the top: the wordmark "Arcline" at left in the display face, a centre or right cluster of text links — Work, Thinking, About, People, Careers, Contact — and a compact "Share a Brief" action plus a menu button at the far right. The header ground is transparent over the hero imagery, with type reversing to white over dark panels and returning to black over white sections; a hairline bottom rule appears once the visitor scrolls past the hero. On small screens the text links collapse into the menu button, leaving wordmark, brief action, and menu. The menu opens a full-screen white overlay: large display-face links for About, Careers, People, Thinking, and Contact; a row of the eight sector names; the four service groups; three recent project titles under a "Recent" label; social links labelled Instagram and LinkedIn; and a newsletter block. A search field sits in the overlay with a "Clear" control and, when a query returns nothing, the line "Sorry, no results for that search." Closing the menu returns focus to the menu button.

## Hero — sector snap panels

The hero is a sequence of full-viewport panels, one per sector, snapping into place as the visitor scrolls. The eight sectors, in order, are Beauty, Culture, Innovation, Hospitality, Place, Taste, Fashion, and Design. Each panel is a full-bleed placeholder film or photograph with a darkening veil, a huge display headline reading "A Global Creative Office" on the opening panel, and on each sector panel the sector name in very large type with two quiet text actions beneath it: "See Project" and "View Beauty" (substituting the relevant sector). A small index or progress indication shows which of the eight panels is active. Panels crossfade or slide as a carousel within the snap sequence rather than cutting hard, and the active panel's veil deepens while inactive panels sit lighter. Placeholder subjects: a fragrance flacon in hard light for Beauty; a theatre stage curtain for Culture; a laboratory prototype for Innovation; a hotel lobby staircase for Hospitality; a city square at dawn for Place; a chef plating a dish for Taste; a garment rail in a studio for Fashion; a chair prototype on a workbench for Design. Each placeholder is labelled with its sector and a 16:9 or full-bleed ratio note.

## Philosophy statement

Immediately after the sector sequence, the page turns white and quiet. A single large display statement reads: "We build brands that challenge convention and change the conversation." Beneath it, two understated text links with small arrow glyphs: "Our Philosophy" and "Get in Touch". No imagery, no supporting paragraph, no statistics — the restraint is the point. The statement is left-aligned within the grid and occupies most of the viewport height, so scrolling out of the image panels into this white space feels like a deliberate exhale.

## Latest work index

A section headed "Latest Work" with a companion "Thinking" tab or link presents a dense editorial grid of project entries. Each entry pairs a placeholder image — alternating 3:4 portrait and 3:2 landscape crops — with a project title in the sans at reading size, clamped to two lines, and a muted sector label beneath. Invented entries include: "Halden Opera House" (Culture), "Northbeam Intelligence" (Innovation), "Velour Parfums" (Beauty), "Kessler Furniture" (Design), "Marne Vineyards" (Taste), "Second Look: Riverbed" (Place), "Aurelia Light Blue" (Beauty), and "Tight Briefs, Honest Answers" (Thinking). A second, longer index follows with further invented names — "The Halston Hotel", "Brenner Tailoring", "Wrenfield House", "Meridian Design District", "Fable Dating", "Stride Athletics", "Sunmere Knitwear", "Lumière Cosmetics", "Sora Skincare", "Vantage Motors", "Plainform Devices", "Regent Hotels", "G. F. Paper", "Museum of Modern Craft", "Meridian Card", and "Maxine Studio" — each with its sector label, ending in a full-width "View All Work" text link with a hairline rule above it. Hovering an entry lays a faint black veil over its image; the title does not move, underline, or change colour. The grid runs three to four columns on desktop, two on tablet, and one or two on phones, with titles remaining two-line clamped at every size.

## Thinking journal

A "Thinking" section lists editorial articles in the same grid language as the work index, mixing placeholder imagery with headline-only entries. Invented articles: "The Future of Wellness", "Second Look: Riverbed", "Embracing Machine Intelligence", "To Have and To Hold", "Studio Award Winners", "Inside a Botanical Brand: Apothecary Nine", "Fable's Colourful Rebrand Wins a Design Award", and "Tight Briefs, Honest Answers". Each entry carries a category label such as Essay, News, or Awards, and the section closes with a "View All Thinking" link. One featured article may span two columns with a larger crop; the rest stay uniform so the page reads as an index rather than a magazine cover.

## Expertise and services index

Two stacked index blocks close the main content. The first, headed "Expertise", lists the eight sectors as a flowing comma-separated line in large type: Beauty, Taste, Innovation, Hospitality, Fashion, Place, Design, Culture — each name a text link. The second, headed "Services", lists four groups the same way: Strategy, Brand Creation, Communications, Production. Beneath, a finer two-column list details the offer: Brand Architecture; Positioning and Narrative; Verbal Identity and Copywriting; Visual Identity; Graphic Charter and Toolkits; Packaging and Product; Editorial and Print; Digital Experience; Experiential and Activations; Campaign and Content. Each line is separated by a hairline rule, set in the sans, and hover states are limited to a subtle opacity shift. A "Share a Brief" call to action sits at the end of this block as a large text link with an arrow.

## Footer

The footer opens with the line "A Global Creative Office" repeated at display size, then two city blocks side by side. The first reads "14 Lantern Lane, LDN — London" with a live digital clock in monospace beneath it; the second reads "88 Mercer Row, NYC — New York" with its own live clock. Both clocks tick every second and reflect their city's local time. Below, a row of actions: "Ask a Question", "Share a Brief", and "The New Standard" newsletter signup with an email field and submit arrow. A social row links Instagram and LinkedIn. A legal row carries Privacy and Data, Cookies, Responsible Disclosure, and Policies, with a sub-list of Client Privacy, Supplier Privacy, and Recruitment Privacy. A line notes the office is "Proudly part of the Arcline Group". The footer ground is white with black type and hairline rules throughout; nothing in the footer is boxed, tinted, or shadowed.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is marked not recorded; no duration has been invented.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Scroll | Sector hero panels | Panels snap into place one viewport at a time; active panel veil deepens toward thirty percent black | Veil opacity transition measured at 500ms in the stylesheet; snap settle duration not recorded |
| Panel change | Sector carousel imagery | Crossfade or slide between sector images inside the snap sequence | Not recorded |
| Hover | Work and thinking card imagery | Faint black veil fades in over the image, roughly ten percent black | 500ms, measured stylesheet transition |
| Hover | Sector panel imagery | Dark veil fades in or deepens over the full-bleed image | 500ms, measured stylesheet transition |
| Hover / focus | Small-screen filter chips | Background deepens from about three percent to six percent black; underline state shifts | 150ms for background and text decoration, 500ms for opacity, measured stylesheet values |
| Hover | Text links and index rows | Subtle opacity or colour shift, no movement | 150ms to 300ms range measured across link transitions in the stylesheet |
| Click | Menu / search button | Overlay panel fades and translates in; its header, panel body, and footer rise together | 1000ms opacity and translate, rendered capture |
| Load / state change | Header wordmark | Wordmark fades and translates as its hidden state toggles | 300ms opacity and translate, rendered capture |
| Hover / state change | Work and thinking card imagery | Filter shift over the image in addition to the veil | 700ms filter transition, rendered capture; shorter filter passes at 150ms also recorded |
| State change | Sector progress line artwork | Stroke colour and dash pattern redraw | 150ms to 600ms colour and stroke transitions, rendered capture |
| Pointer move | Custom cursor element (desktop) | Small cursor follower fades in and tracks the pointer; absent on touch | 500ms-class opacity transition, rendered capture |
| Click | Search clear control | Query clears and the no-results line resets | Not recorded |
| Load | Hero headline and sector labels | Entrance fade or rise on first paint | Not recorded |
| Scroll into view | Philosophy statement, work grid, thinking grid | Gentle fade or rise as blocks enter the viewport | Not recorded |
| Continuous | Footer city clocks | Second digits update once per second | 1000ms interval by definition of a clock; rendering transition not recorded |
| Continuous | Loading indicator, if shown | Rotating spinner while panels load | 1000ms linear rotation measured in the stylesheet; treat as a loader artifact, not page choreography |
| Continuous | Ticker element in stylesheet | Horizontal marquee loop | 24s linear infinite measured in the stylesheet; not observed as a visible homepage element, so do not add a marquee unless a section above calls for one |

Script literals measured in the page bundle cluster around 0.15s to 0.75s for interactive tweens, with common values at 0.2s, 0.25s, 0.3s, 0.4s, and 0.5s, which corroborates the stylesheet range above; individual element assignments for those literals were not isolated, so they are not attributed to specific rows. General stylesheet transition durations measured across the page are 100ms, 150ms, 200ms, 300ms, 400ms, 500ms, 600ms, 700ms, and 1000ms, with 150ms, 200ms, 300ms, and 500ms the most frequent. Easing is predominantly ease-out style curves; exact cubic-bezier values per element were not recorded.

Rendered capture at desktop and mobile sizes confirmed the transitions above, including the 1000ms overlay panel movement, 700ms image filter passes, 300ms wordmark movement, and 150ms to 600ms line-artwork redraws. A two-second pulsing placeholder animation was also present while media loaded; it is a loading artifact and should not be reproduced as page choreography beyond a simple media placeholder state.

## Responsive

Breakpoints measured in the stylesheet cluster at 640px, 768px, 1024px, 1280px, 1440px, and 1920px, with 768px carrying most of the layout change. At desktop widths (1440px reference) the work and thinking grids run three to four columns, the sector panels fill the viewport, the philosophy statement wraps to two or three display lines, and the footer city blocks sit side by side. Below 768px the grids collapse to one or two columns, filter and sector chips become centred pill-like rows with faint black backgrounds, the header reduces to wordmark, brief action, and menu, the menu overlay stacks its link groups vertically, and the footer city blocks stack with clocks beneath each address. Hover veils are gated behind hover-capable pointers, so touch devices show imagery without veils and rely on tap targets instead. Display headlines scale down fluidly rather than stepping, keeping the editorial contrast intact on a 390px phone. Both the 1440 by 900 desktop and 390 by 844 mobile layouts were observed in rendered capture, so the responsive behaviour described here is verified at those two sizes; intermediate widths follow the measured breakpoints listed above.

## What does not exist

There is no pricing, no product catalogue, no shopping cart, no client logo wall, no testimonial carousel, no statistics band, no team headshot grid on the homepage, no blog pagination, no comment system, no chat widget, no consent or cookie banner, no popup offer, and no accent colour anywhere in the interface. There are no rounded cards, drop shadows, gradients, or decorative illustrations. Do not add any of these; their absence is part of the design.

## Build

Build a single static page with semantic landmarks: header, main with one section per block above, and footer. Use CSS custom properties for the two measured colours and the opacity veils, a fluid type scale with clamp() for display headlines, CSS scroll-snap for the sector hero sequence, and a small script for the menu overlay, search clear behaviour, active sector indication, and the two footer clocks. Placeholder media are figure elements with labelled boxes preserving the stated aspect ratios. Keep all copy exactly as invented in this specification. No external fonts, images, libraries, or network requests are required; system serif and sans stacks approximating the described voices are acceptable.

## Verify

Check that: the eight sector panels snap and each shows its sector name with "See Project" and "View [Sector]" actions; the philosophy statement and its two links appear on white with no imagery; the work and thinking grids show invented titles with sector or category labels and two-line clamping; hover veils fade at the measured durations and never appear on touch; the expertise and services indexes list all eight sectors, four service groups, and ten detail lines; both footer clocks tick and differ by their cities' offset; the menu overlay opens, traps focus sensibly, and closes back to its button; no consent banner, popup, real brand name, real link, or accent colour appears anywhere; and the page remains fully readable at 390px wide and with reduced motion enabled.
