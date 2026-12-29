---
title: Meridian Deep-Tech Capital
sourceUrl: https://www.nif.fund
siteType: Landing Page
author: tole
tags: deep-tech, venture-capital, dark-editorial, logo-ticker, tabbed-media
---

# Meridian Deep-Tech Capital

## Role

You are a front-end developer building a single-page marketing site for a fictional deep-tech venture investor. Build it as a polished, responsive page with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for scroll reveals, a tabbed focus section, a highlights slider, counters, and a mobile menu. Do not use a heavy framework unless the host project already provides one.

## Goal

Recreate the structure, visual rhythm, and motion character of a dark, editorial venture-capital homepage: a full-viewport video hero, a mission statement with large animated statistics, an electric-blue scrolling logo band, a three-part focus area with tabbed media, a light portfolio-highlights slider, a white news grid, a bright newsletter band, and a dark footer. All names, copy, companies, figures, and links below are fictional placeholders and must be used as written.

## Rules

- Use only the fictional brand, people, companies, figures, and copy in this specification. Do not substitute real organisations or real portfolio names.
- Every link is a placeholder anchor or a `.example` address, for example `hello@meridian-capital.example`. Never link to a real external site.
- Every photograph, video, and logo is a labelled placeholder box, for example `[Placeholder: aerial harbour at dawn, 16:9]`. Do not fetch stock imagery and do not hotlink media.
- Do not add a cookie banner, consent dialog, pop-up, chat widget, or newsletter modal. The only form is the inline newsletter form in its own section.
- Keep the palette restrained: deep navy, pale blue-grey, one electric cyan accent, neutral grey, black, and white. No gradients except a dark overlay over the hero media so white text stays legible.
- Corners are mostly square. Small controls may use a modest radius; pills are reserved for the newsletter button and slider controls.
- Respect `prefers-reduced-motion`: disable the logo ticker, counters, and reveal transforms, and show all content in its final state.
- Content must remain fully readable with JavaScript disabled. Reveals may enhance, never gate, the copy.

# Replica Specification

## §1 Palette and type

Measured palette, used exactly and sparingly:

- Deep navy `#051230` — hero, mission, focus, and footer backgrounds; primary text on light sections.
- Pale blue-grey `#eaf3fd` — the portfolio-highlights section background.
- Electric cyan `#22c7ff` — logo band and newsletter band backgrounds, large statistics, active states, and small accents on dark.
- Neutral grey `#cacaca` — hairlines, muted metadata, and disabled states.
- Pure black and pure white are used for text and the news section background, described in words rather than as extra swatches.

Type character: one humanist grotesque sans throughout, with a slightly warm, open feel rather than a technical or geometric one. Headings are medium-to-bold, tightly tracked (about -0.01em), with line-height near 1.05–1.2. The hero headline is very large, roughly `max(5.4rem, 6.25vw)` at desktop scale in the reference scale, stepping down through display sizes near 5vw, 3.13vw, and 2.5vw for section titles. Body copy is a comfortable reading size with line-height near 1.5. Small eyebrow labels are uppercase, letter-spaced (about 0.1em), and noticeably smaller than body text. Statistics are bold, display-sized, and cyan on navy. Do not name or load a proprietary typeface; pick a freely available humanist sans with similar proportions.

Layout character: a wide container with generous side gutters, a twelve-column feel on desktop, large vertical section padding, and left-aligned editorial blocks. Eyebrow labels sit in a narrow left column while headlines occupy the wider right columns on desktop; on mobile everything stacks in reading order.

## Header

A fixed header spans the top of the viewport, transparent over the hero with white text. Left: a compact wordmark reading "Meridian Capital" in uppercase, with a small square cyan mark before it. Right on desktop: five text links — About, Portfolio, News & Insights, Team, Jobs — followed by a Contact link set apart by spacing. Links are small, medium weight, and change colour on hover over 250ms. When the page scrolls, the header bar compacts: its vertical padding shrinks and a solid deep-navy background fades in, both over 200ms ease-out. On mobile the links collapse behind a square menu-toggle button at the top right; opening it shows a full-height navy overlay panel with the same links stacked large, and the toggle icon rotates into a close mark. The overlay must be dismissible with the toggle and the Escape key, and focus must move into it when opened.

## Hero

A full-viewport dark section. Behind everything sits a placeholder video box labelled `[Placeholder video: slow aerial pass over a coastal test range at first light]`, muted, looping, and covered by a navy overlay at roughly two-thirds opacity. Content is anchored toward the lower-left of the container. A short eyebrow reads "Meridian Deep-Tech Capital". Below it, the headline in very large white type, broken over two lines: "Twenty-four partners. One shared mission." No buttons in the hero; the statement carries the section. On load, the headline and eyebrow fade and rise into place as part of the reveal system described in §8A. A separate, taller-cropped placeholder is used on mobile so the subject is not lost; both are labelled boxes, not real media.

## Mission and statistics

A deep-navy section with white text and large vertical padding. Layout: eyebrow "Our Mission" in the narrow left column; in the wide right column a display headline, "We help hard technology reach the field, faster", followed by a paragraph: "Meridian is a venture investor backing dual-use deep technology across our partner countries. We put capital and customers behind companies whose work strengthens collective defence, public security, and the resilience of everyday infrastructure." Then a text link, "Learn more about Meridian", with a small arrow, cyan on hover.

Below, separated by a hairline, three statistics in a row on desktop and stacked on mobile. Each has a huge bold cyan number and a small uppercase white label beneath:

- "42+" — Investments made
- "130+" — Adoption pilots supported
- "€2.4B" — Co-investment attracted

Numbers count up from zero when they first enter the viewport; the exact counter duration was not recorded, so use a calm, clearly readable count and do not claim a measured value. With reduced motion, show the final figures immediately.

## Logo band

A full-width electric-cyan band with black content and modest vertical padding. A small uppercase label reads "Our portfolio companies". Beneath it, a single row of fictional company wordmarks scrolls continuously from right to left as an infinite linear ticker: Northbeam Photonics, Harborline Robotics, Vela Launch Systems, Cinder Materials, Quietfield Sensing, Atlas Foundry, Brineworks Energy, Foxglove Compute, and repeat the set so the loop is seamless. Wordmarks are plain text in the site sans, varied only by weight and letter-spacing — no drawn logos. The track pauses on hover and is static under reduced motion. The measured loop is very slow, a full cycle of 69,300ms, so the movement should feel like a slow drift, never a marquee rush. Edge fade masks are optional; if used, keep them subtle and cyan-to-transparent.

## Focus: three tabbed themes

A deep-navy section, white text, headed by eyebrow "Our Focus" and headline "Deep tech for defence, security, resilience", with an introductory paragraph: "We back scalable technologies built for real operational needs. Every investment is judged through three lenses: can it deter, can it protect, and can it keep society running when something breaks?" A text link reads "Explore the portfolio".

Below, a tabbed media block. On desktop, a left column holds three stacked tab rows separated by hairlines; the right, wider area shows the active theme's media placeholder. Each tab row contains a large theme name and a short paragraph. Selecting a tab swaps the media with a fade, marks the row active in cyan, and updates `aria-selected`. The three fictional themes:

1. **Defence** — "The capacity to deter aggression and defend partner territory. The capability gaps are known; the technologies that close them are still being invented." Media: `[Placeholder image: uncrewed surface vessel leaving a harbour wall]`.
2. **Security** — "Protection against hybrid threats: cyber intrusion, space interference, organised crime, and attacks on borders and critical networks." Media: `[Placeholder image: operations room wall of muted blue screens]`.
3. **Resilience** — "Keeping energy, communications, transport, food, water, and finance running through shocks of every kind." Media: `[Placeholder image: wind turbines above a flooded plain at dusk]`.

Each tab also carries a small "Learn more" link naming its theme. On mobile the tabs become an accordion-like stack: theme name, paragraph, then its media, in order, with the same hairline separators. Keyboard users must be able to move between tabs with arrow keys.

## Portfolio highlights slider

A pale blue-grey section with navy text. Eyebrow "Portfolio", headline "From investment to real-world capability". Below, a horizontal slider of five large cards. Each card is mostly media — a 5:3 placeholder image box — with the company name in bold, a small uppercase theme tag, one line of proof, and a "View full portfolio" text link. Fictional cards:

1. **Skyline Watch** — Defence — "Long-endurance surveillance aircraft, 60,000+ operational flight hours logged." `[Placeholder image: fixed-wing drone above cloud]`
2. **Harborline Robotics** — Defence — "Autonomous harbour vessels built for patrol work at scale." `[Placeholder image: grey autonomous boat in a marina]`
3. **Vela Launch Systems** — Security — "Small launch vehicles placing observation satellites into low orbit." `[Placeholder image: rocket lifting off through low cloud]`
4. **Cinder Materials** — Resilience — "High-temperature composites made close to the customers who need them." `[Placeholder image: glowing composite panel in a press]`
5. **Quietfield Sensing** — Resilience — "Quantum sensors that navigate accurately where satellite signals fail." `[Placeholder image: engineer testing a sensor rig on a pier]`

Desktop shows one large card with the next peeking at the edge; mobile shows one card at a time with a sliver of the next. Provide previous/next round buttons and drag or swipe support. Slide changes fade and settle over about 500ms. Do not autoplay. A single "View full portfolio" link sits under the slider as well.

## News and insights grid

A white section with navy text. Eyebrow "News & Insights", headline "What is happening across the Meridian universe". Three article cards in a row on desktop, stacked on mobile. Each card: a 16:10 placeholder image, a small uppercase category and date line in grey, a bold headline, a two-line excerpt, and a "Read article" link. Fictional articles:

1. Category "Meridian", 12 March 2026 — "The Meridian reading list: books, films, and podcasts from our team" — "Big ideas, good stories, and a little escapism, chosen by the people behind the portfolio." `[Placeholder image: stack of paperback books on a navy table]`
2. Category "Portfolio", 4 March 2026 — "Meridian backs Quietfield Sensing and its jam-resistant navigation" — "Field-tested quantum sensing designed to degrade gracefully, not go dark, when signals are contested." `[Placeholder image: sensor unit mounted on a ship rail]`
3. Category "Insight", 18 February 2026 — "What pension savers told us about dual-use investing" — "Long-term savings and long-term security are being asked to do two jobs at once. Here is what we heard." `[Placeholder image: harbour cranes at blue hour]`

Card images scale very slightly on hover while the headline shifts toward cyan, both within the 250–300ms colour and transform transitions in §8A. A "View all articles" link closes the section.

## Newsletter band

An electric-cyan band with black text and compact vertical padding. Eyebrow "Newsletter", headline "Stay ahead on deep tech for defence, security and resilience". A single inline form: one email field labelled "Email address" with a required marker, a consent checkbox with the text "Yes, I agree to receive occasional news from Meridian Capital. I understand my details are handled as described in the privacy notice." and a pill-shaped black "Subscribe now" button with white text. On desktop the field and button sit on one line; on mobile they stack full-width. Submitting with an empty or malformed address shows an inline error in plain language; a valid submission replaces the form with a short thank-you line. Nothing is actually sent anywhere; use a `.example` action or prevent submission in script.

## Footer

A deep-navy footer with white text. Top row: the Meridian Capital wordmark on the left and a "Back to top" link on the right. Below, four link columns with small uppercase headings: Explore (About, Portfolio, News & Insights, Team, Jobs), Connect (Contact, Press contact, Offices, Newsletter, LinkedIn), Legal (Privacy notice, Sustainability disclosures, Responsible investment policy), and a contact block with `hello@meridian-capital.example` and a fictional address, "14 Harbour Exchange, North Quay". A bottom hairline separates a small grey line: "© 2026 Meridian Deep-Tech Capital. Fictional demonstration site." Footer links brighten toward cyan on hover over 250ms. On mobile the columns stack two-by-two, then one-by-one on very narrow screens.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be invented.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Logo ticker, continuous | Horizontal translate loop, infinite | 69,300ms per cycle | linear | Rendered, both viewports |
| Section content entering viewport (headlines, eyebrows, tab list, buttons) | Opacity fade with upward transform settle | 800ms | ease | Rendered, both viewports |
| Header and logo colour changes on scroll | Colour transition | 250ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered, desktop |
| Header compaction on scroll | Padding-top, padding-bottom, and background-colour change | 200ms | ease-out | Rendered, both viewports; also in stylesheet |
| Highlights slider, slide change (mobile) | Opacity fade between slides | 500ms | ease | Rendered, mobile |
| Mobile menu toggle icon | Translate and rotate into close state | 250ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered, mobile |
| Mobile menu overlay | Opacity and visibility change | 200ms | ease | Rendered, mobile; stylesheet pairs opacity/visibility at 200ms |
| Generic interactive colour states (links, tabs) | Colour transition | 250ms default | cubic-bezier(0.4, 0, 0.2, 1) | Stylesheet default transition |
| Reveal variant in stylesheet | Translate and scale settle | 700ms | custom reveal easing, exact curve not recorded | Stylesheet only |
| Accordion-style row expansion in stylesheet | Grid-template-rows expansion with opacity | 500ms, opacity 300–400ms | cubic-bezier(0.65, 0, 0.35, 1) | Stylesheet only |
| Icon fill and stroke hovers | Fill/stroke colour change | 300ms | not recorded | Stylesheet only |
| Statistic counters counting up | Number increments on entering viewport | not recorded | not recorded | Behaviour inferred from markup hooks; timing not observed |
| Hero headline entrance | Fade and rise on load | not recorded | not recorded | Entrance hooks present; exact timing not isolated |
| Smooth scrolling | Eased page scroll | not recorded | not recorded | Library presence only; parameters not recorded |
| Tab media swap | Crossfade of placeholder media | not recorded | not recorded | Interaction specified; timing not isolated in capture |

Keep motion calm and institutional: fades and short settles, no bounce, no parallax theatrics, no cursor followers. The ticker is the only perpetual motion.

## Responsive

Two viewports were verified in rendering: 1440×900 desktop and 390×844 mobile. The stylesheet breakpoints cluster near 600px, 900px, and 1200px, with larger display type continuing to scale by viewport width beyond that. At desktop width, eyebrow labels sit in a narrow left column, statistics form a row, focus tabs sit left of their media, news cards form three columns, and the header shows inline links. At mobile width, the header collapses to a toggle with a full-height overlay, every multi-column block stacks, statistics and news cards go single-column, focus themes read as a stacked sequence with media under each theme, and the slider shows one card with a peek of the next. Intermediate widths between the two verified sizes were not separately rendered; follow the breakpoint logic above and check tablet widths manually rather than assuming pixel parity. Touch targets for tabs, slider buttons, and the menu toggle must be at least 44px.

## What does not exist

- No cookie or consent banner, and no pop-up of any kind.
- No search, no account or login, no checkout, no pricing table.
- No autoplay carousel; the highlights slider moves only on user input.
- No chat widget, no cursor effects, no page-transition loader.
- No real logos, photography, video, company names, or external links — placeholders and `.example` addresses only.
- No separate pages are required; About, Portfolio, Team, Jobs, and article links are inert placeholders in this build.

## Build

Build one page with semantic landmarks: header, main with one section per block above, and footer. Use CSS custom properties for the five palette values and the type scale. Implement reveals with an intersection observer adding an in-view class that transitions opacity and transform over 800ms ease; elements start slightly lowered and transparent only when scripting is available, so no-JS rendering is complete. The ticker duplicates its wordmark list once and translates the track by half its width over 69,300ms linear infinite, pausing on hover. Tabs use proper tablist semantics with arrow-key support. The slider can be a scroll-snap row with buttons scrolling by one card, which gives swipe support for free; fade the incoming card over 500ms. Counters animate once when visible and respect reduced motion. The header adds a compact class after a small scroll threshold. The newsletter form validates inline and never transmits data.

## Verify

- At 1440×900 and 390×844, confirm: fixed header over hero, hero headline fully legible over its placeholder, statistics row versus stack, cyan ticker drifting slowly and pausing on hover, three focus themes switching media, slider advancing by button and swipe without autoplay, three news cards, cyan newsletter band with working inline validation, and the footer columns.
- Tab through the whole page: header links, menu toggle, focus tabs with arrow keys, slider buttons, form fields, and footer links all reachable with a visible focus outline.
- Enable reduced motion: ticker still, counters final, no reveal transforms, content complete.
- Disable JavaScript: all copy, statistics, themes, cards, and the form remain present and readable.
- Search the finished files for real brand names and real domains; only fictional names and `.example` addresses may appear.
