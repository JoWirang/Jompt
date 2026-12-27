---
title: Hartwell & Vale — Architecture Studio
sourceUrl: https://www.aukettswanke.com/
siteType: Real Estate & Architecture
author: tole
tags: architecture, studio, gradient, portfolio, editorial
---

# Hartwell & Vale — Architecture Studio

## Role

You are a front-end developer building a single-page homepage for a fictional architecture, masterplanning, and interior-design studio called Hartwell & Vale. The page opens with a fixed, full-width gradient hero occupying the top 70vh: enormous white uppercase phrases cycle over slowly drifting, saturated colour fields. Content then scrolls up over that fixed hero, beginning with a full-width project carousel, followed by a short welcome statement, a dated recent-news list, one featured achievement module, a recent-projects grid with sector tags, and a quiet footer that repeats the studio navigation. Every photograph, render, logo, portrait, and icon is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind.

## Goal

Recreate the feeling of a long-established, confident design practice that leads with colour and scale rather than explanation. The first screen should feel almost like a poster: one short uppercase statement at up to 120px, white on a vivid blended gradient, with only a small wordmark and a menu button competing for attention. As the visitor scrolls, the mood turns editorial and restrained — white and near-white surfaces, black text, mid-grey metadata, hairline dividers, large project imagery, and small sector tags. The page must communicate breadth without clutter: a rotating set of values in the hero, a carousel of headline projects with place labels and one-line summaries, a two-sentence welcome, fourteen or so dated news items, a single featured claim with a "View project" link, and about ten recent projects. Success means the gradient hero feels alive and slow, the project imagery carries the rest of the page, and every hover response is a brief 200–300ms colour or opacity change rather than a theatrical effect.

## Rules

- Fictional content only. The studio is "Hartwell & Vale"; every project, client, award, certification, place, person, and news item is invented. Do not use any real studio, real building, real client, real city quarter, real publication, or real product name anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[IMAGE PLACEHOLDER — wide exterior render, pale brick office block at dusk]`, `[IMAGE PLACEHOLDER — hotel lobby interior, stone and warm timber]`, `[LOGO PLACEHOLDER — Hartwell & Vale wordmark]`. Placeholder boxes may carry a subtle neutral gradient so layout can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown must be fictional and use a `.example` address, for example `studio@hartwellvale.example` and `https://hartwellvale.example/projects`. Never show a real-looking phone number; write `+00 0000 0000` if a number is needed at all. Any address is fictional, for example "8 Foundry Yard, North Quay", with no real postcode.
- No cookie banner, consent dialog, privacy notice, chat widget, or tracking prompt of any kind, even as a visual imitation. Nothing overlays the page on load except the header and the fixed gradient hero described below.
- No proprietary font names. Describe and implement type by character only (see §1) using an openly licensed humanist grotesque sans, or a system equivalent, in light, regular, medium, and semibold weights.
- Colour is restricted to the measured palette in §1. The hero gradients are the one place saturated colour lives; the body of the page stays black, white, and greys, with intermediate tones from opacity. Do not invent accent colours for buttons, badges, or tags.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- Keep the page as full-width bands over a fixed 70vh hero. Do not add pricing, testimonial carousels, client-logo walls, statistics counters, FAQ accordions, or a newsletter form; none exist here (see "What does not exist").
- The menu is a full navigation panel, not a dropdown. It must be keyboard accessible, trap focus while open, and close on Escape.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed:

- `#fff` — page background, hero headline text, and text on dark or saturated fields.
- `#000` — primary text, wordmark, hairline rules, and footer text.
- `#b1b1b1` — mid-grey metadata: dates, place labels, sector tags, and secondary links.
- `#ededed` — light grey hairlines and dividers between news rows and footer groups.
- `#fafafa` — near-white band background behind quiet sections so they separate from pure white without a border.
- `#73859f` — muted blue-grey used at the foot of pale gradient washes and for subdued secondary emphasis.
- `#f56c06` — saturated orange, one anchor colour inside the hero gradient fields only; never a button, badge, or resting UI fill.

The hero gradients blend several saturated fields — orange, blue, green, yellow, and lilac washes — at large background size (180% by 180%) so colours bleed into one another. Build those fields from the palette anchors plus opacity and blending; do not add further named hex values. Below the hero, colour discipline is strict: black text, white or near-white ground, grey metadata.

Type is a single humanist grotesque sans throughout, with light, regular, medium, semibold, and bold weights of the same family; there is no serif anywhere. The hero headline is uppercase, line-height 1, fluid-sized with viewport width, capped at 120px on very wide screens and stepping down to about 40px on narrow screens, with a maximum width around 70vw on desktop. Section headings sit around 30px. Project titles in the carousel are large, roughly 40–70px depending on viewport, while grid project titles are smaller, around 22–30px. Body text is 16px; descriptive text runs 18–22px; dates, tags, and footer links are 12–14px. Corners are essentially square: small 3px radii appear on compact tags and controls, and circular elements use a 50% radius, but imagery and panels stay square-cornered with no shadows. Horizontal padding is viewport-relative, about 2vw in the hero title block, and vertical rhythm is generous, with large gaps (well over 100px on desktop) between major bands.

## §2 Header and menu panel

A slim header sits above the hero: the studio wordmark on the left as a text or placeholder logo, and a compact menu button. There is no visible row of navigation links in the resting header; navigation lives entirely inside the menu panel. Activating the menu button opens a full navigation panel that slides or transforms into place over 500ms with a strong ease-out curve, `cubic-bezier(0.2, 1, 0.22, 1)`, while a dimming site overlay fades in over 300ms with an ease curve. The panel's inner content follows with its own transform over 800ms after a 200ms delay on the same ease-out curve, so the panel arrives first and its contents settle after it. Inside the panel, stack the primary links in large type — Who We Are, What We Offer, Our Culture, Our People, Projects, News, Clients, Awards, Careers, Network, Contact — followed by a panel footer with a studio location label, three social text links, a short line identifying the studio as part of a fictional parent group, and small legal and credit links. Link colour and opacity respond to hover over 200ms. The panel must cover the hero cleanly, keep the menu button reachable as a close control, and return focus to that button when closed.

## §3 Fixed gradient hero

The hero is a fixed layer, 70vh tall, full width, pinned to the top of the viewport behind the scrolling content; the main content begins after a 70vh offset and scrolls up over it. Inside, a title block with about 2vw side padding and fluid top padding holds a rotating set of short uppercase phrases, one visible at a time, for example "Since 1912", "Collective Design Culture", "People + Planet", "Agile + Sustainable", "Research + Innovation", and "Crafting Ideas". Each phrase is set in white at the fluid display size from §1, uppercase, line-height 1, and its individual letter spans begin at opacity 0 so phrases can assemble rather than simply swap. Behind the text, six stacked gradient layers fill the hero; only one is active at a time, cross-fading by opacity over 500ms with an ease curve when the phrase changes, so headline and colour field change together. Each gradient layer also drifts continuously: its background position animates from 0% 100% through 100% 50% and back over 16000ms, linear, looping indefinitely, at 180% background size, giving a slow, breathing colour movement that never distracts from the text. One phrase in the rotation may act as a link into the culture section. There is no sub-headline, no call-to-action button, no scroll indicator, and no photograph in the hero.

## §4 Full-width project carousel

The first content band over the hero is a full-width project carousel with a fade transition between slides. Each slide is a large project image placeholder filling the band width, with an overlay caption giving a place label in small grey text, for example "North Quay, UK" style fictional equivalents such as "Harbour District" or "Mill Quarter", and a one-line project summary as the slide title, for example "Foundry House: a new boutique hotel behind a retained brick facade", "The Exchange: an adaptable workplace and award-winning low-energy office", or "Atlas Yard: a laboratory-enabled building with generous shared amenity". Show around thirteen slides in the rotation, mixing hotels, offices, workplaces, education, life-sciences, and residential refurbishments, each summary one sentence that names the building type and one distinguishing quality. A small slide counter in the form "1 / 13" sits with the carousel. Slide images lazy-load and fade in as they arrive (see §8A). Keep captions legible over imagery with a dark gradient scrim at the caption edge rather than a solid box. Do not add thumbnail strips, progress bars, or autoplay controls beyond the counter; the exact auto-advance interval is not recorded.

## §5 Welcome statement

Below the carousel, a quiet text band introduces the studio. It opens with a greeting line in the form "Welcome to Hartwell & Vale . . ." followed by a two-sentence statement at large descriptive size, for example: "We are a studio for architecture, masterplanning, and interior design, dedicated to smart, sustainable design that has a lasting, positive impact on people and communities." A single text link, "Who we are", follows. The band is mostly whitespace: no image, no statistics, no client names, and no button styling — the link is plain text whose colour or opacity shifts on hover over 200ms. This restraint is deliberate; the carousel above and the news list below carry the detail, while the welcome band simply states identity and values.

## §6 Recent news list

Next, a "Recent news" section headed by a roughly 30px heading with a "View all" text link aligned opposite it. Beneath, a list of about fourteen news items, each row showing a short numeric date in grey small text, for example "19.02.26", beside or above a headline at descriptive size. Invent every headline in the same register as a studio news feed: a conference appearance, a senior appointment, internal promotions, a planning consent, a thought piece on the future of the built environment, an award for a hotel project, a planning approval for a laboratory building, a workplace award, a project-of-the-year shortlist, a ranking announcement, a congratulations note for a team member, and a website launch. Rows are separated by light hairlines in `#ededed`, with generous vertical padding, and each whole row is a link whose headline colour transitions over 200–300ms on hover. Dates run newest first and may span several years; do not add thumbnails, excerpts, category chips, or pagination to this list.

## §7 Featured module

After the news, a single featured module presents one headline achievement at large scale: a statement heading such as "Our Exchange building achieved the first whole-life carbon certification of its kind", paired with a large project image placeholder and a "View project" text link. The module is a single story, not a grid: image and statement share the band, the statement is set well above body size, and the link's opacity responds on hover over 200ms with the measured ease-in curve `cubic-bezier(0.12, 0, 0.39, 0)`. Keep the claim fictional and unverifiable-sounding claims out of any real-world frame — it is placeholder marketing copy for an invented building. No award badges, logos, or supporting statistics accompany it.

## §8 Recent projects grid

A "Recent projects" section follows, again with a roughly 30px heading and a "View all" link. Below, a grid of about ten project cards, each a large image placeholder with the project name beneath it and a row of small sector tags separated by bullet points, for example "Retail • Workplace", "Workplace", "Hotels", "Offices", "Offices • Workplace", "Life Sciences / Healthcare • Offices", "Hotels • Residential", and "Education • Offices". Invent project names in a plausible studio register — a showroom, a headquarters fit-out, a boutique hotel, a refurbished office, a science-park building, a raised-roof workplace, a listed hotel, a mixed-use block, and a university innovation hub. Card images lazy-load with a fade and slight transform settle as they enter (see §8A), and the tag row fades in over 300ms ease-in-out. Hovering a card shifts image or title colour/opacity over 200–300ms; there is no zoom-to-fill, no overlay panel, and no filter bar above the grid. Gaps between cards are wide and even, and titles stay left-aligned under their images.

## §9 Footer

The footer repeats the studio navigation in small text: the same eleven links as the menu panel — Who We Are, What We Offer, Our Culture, Our People, Projects, News, Clients, Awards, Careers, Network, Contact — arranged as a plain list or loose columns on white or near-white ground, preceded by the wordmark placeholder. A sub-footer row carries a location label, three social text links (for example Instagram, X, and a professional-network label as plain text), a short line identifying the studio as part of a fictional parent group, a disclaimer link, a design-credit line, and a copyright line in the form "© 2026 Hartwell & Vale". All footer text is 12–14px, black or mid-grey, with hairline separation in `#ededed` where groups divide. Social and legal links point only to fictional `.example` addresses, for example `https://hartwellvale.example/social/instagram`. There is no newsletter field, no address block with a map, no awards row, and no back-to-top button.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| Continuous loop | Active hero gradient layer | Background position drifts 0% 100% → 100% 50% → 0% 100% at 180% background size | 16000ms | linear | CDP rendered |
| Phrase change | Hero gradient layers | Incoming gradient layer fades opacity 0 → 1 as the previous fades out | 500ms | ease | CDP rendered |
| Phrase change | Hero headline letter spans | Letters assemble from opacity 0 into the new phrase | not recorded | not recorded | Markup initial state |
| Click | Menu button / navigation panel | Panel transforms into place | 500ms | cubic-bezier(0.2, 1, 0.22, 1) | CDP rendered |
| Click (200ms delay) | Navigation panel inner content | Inner content transform settles after the panel | 800ms | cubic-bezier(0.2, 1, 0.22, 1) | CDP rendered |
| Click | Site overlay behind menu | Dimming overlay fades in | 300ms | ease | CDP rendered |
| Scroll / load | Lazy project and carousel images | Image fades opacity 0 → 1 on arrival | 300ms | cubic-bezier(0.445, 0.05, 0.55, 0.95) | CDP rendered |
| Scroll / load | Lazy project images | Transform settles into resting position | 500ms | ease | CDP rendered |
| Scroll into view | Project card sector tags | Tag row fades opacity 0 → 1 | 300ms | ease-in-out | CDP rendered |
| Hover | Featured module "View project" link | Opacity shift | 200ms | cubic-bezier(0.12, 0, 0.39, 0) | CDP rendered |
| Hover | Navigation, news, and footer links | Colour shift | 200ms | cubic-bezier(0.12, 0, 0.39, 0) | CDP rendered |
| Hover | Text links and small controls | Opacity shift | 200ms | linear | CDP rendered |
| Hover | Project titles and image captions | Colour shift | 300ms | ease | CDP rendered |
| Load / reveal | Rising content blocks | Fade in while rising from 80px below resting position | 700ms after 200ms delay | ease | CSS animation |
| Carousel advance | Carousel slides | Cross-fade between project slides | not recorded | not recorded | Markup structure |

## Responsive

Measured breakpoints cluster around 768px, 823–824px, 1024px, 1240px, and 1440px, with fluid type and spacing scaling continuously between them rather than jumping at a single width, and caps applying on very wide screens above 2000px. The hero headline scales fluidly with viewport width up to its 120px cap, its maximum width relaxes on narrow screens, and it steps to about 40px at phone widths while keeping uppercase, white, line-height 1 over the gradient. The fixed hero remains 70vh and content still scrolls over it at phone width. The project grid reduces its column count as width falls, cards stack with titles and sector tags beneath each image, and the news list keeps its date-plus-headline rows with hairlines intact. The menu panel and its large links remain the only navigation at every width; there is no separate desktop link row to collapse. Carousel captions stay overlaid on the slide image with the counter visible. Both a 1440px desktop pass and a 390px phone pass were captured successfully, and the gradient drift, gradient cross-fade, lazy-image fades, and menu-panel transform were observed at both widths.

## What does not exist

- No cookie banner, consent dialog, or privacy prompt of any kind.
- No hero photograph, hero video, or call-to-action button over the gradient.
- No visible desktop navigation link row; navigation lives in the menu panel.
- No pricing, packages, or fee information.
- No testimonial, review, rating, or client-logo wall.
- No statistics counters or animated numbers.
- No FAQ accordion, blog excerpts, or newsletter signup field.
- No project filter bar, search field, or map on the homepage.
- No chat widget, sticky call-to-action bar, or exit-intent popup.
- No serif typeface, italic display type, drop shadows on content, or rounded cards.

## Build

Build a single static page with semantic landmarks: a header with wordmark and menu button, a fixed 70vh gradient hero layer behind the content, a main element offset by 70vh containing the project carousel, welcome statement, recent-news list, featured module, and recent-projects grid, then a footer with repeated navigation and a sub-footer. Use one humanist grotesque sans stack by character only, CSS custom properties for the seven palette values, fluid clamp-style sizing for display type and section spacing, and the measured breakpoint cluster around 768px, 824px, 1024px, 1240px, and 1440px. Implement the hero as six stacked gradient layers at 180% background size with the recorded 16000ms linear background-position drift and 500ms ease opacity cross-fade, synchronised with the rotating uppercase phrases whose letter spans start at opacity 0; where the Motion Table says "not recorded", pick a calm value and comment it as an estimate. Lazy images fade over the recorded 300ms curve with a 500ms transform settle, sector tags fade over 300ms ease-in-out, and link hovers use the recorded 200–300ms colour and opacity transitions. The menu panel uses the recorded 500ms panel transform, 800ms delayed inner settle, and 300ms overlay fade, with focus trapping and Escape-to-close. Keep all links fictional `.example` addresses and all media labelled placeholders.

## Verify

Check at 1440px and 390px widths: the gradient hero is fixed at 70vh with content scrolling over it; the white uppercase phrase reaches roughly 120px on wide screens and about 40px on phone; gradient layers drift continuously over 16000ms linear and cross-fade over 500ms ease as phrases change; the menu panel transforms in over 500ms with its inner content settling over 800ms after a 200ms delay and the overlay fading over 300ms; the carousel shows place labels, one-line project summaries, and a slide counter; the welcome statement, dated news rows with hairlines, single featured module with its "View project" link, and recent-projects grid with bullet-separated sector tags all appear in order; lazy images fade over 300ms and tags over 300ms ease-in-out; link hovers respond within 200–300ms; the footer repeats the eleven navigation links with social, legal, and copyright lines; no cookie banner, real brand or building name, real address, or non-`.example` link appears anywhere; and every motion duration in code either matches the §8A table or is commented as an estimate where the table says "not recorded".
