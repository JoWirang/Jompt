---
title: Milan Verhoeven — Remote Account Manager
sourceUrl: https://hiartem.com
siteType: Portfolio
author: tole
tags: portfolio, account-manager, saas, one-page, personal-brand
---

# Milan Verhoeven — Remote Account Manager

## Role

You are a senior front-end developer and interaction designer rebuilding a single-page personal portfolio for a fictional remote account manager who sells and grows business-to-business software accounts. Build it as one self-contained page with semantic markup, modern CSS, and a small amount of vanilla JavaScript for scroll reveals and hover states. Do not use a page builder, a heavy framework, or stock photography; every visual is a labelled placeholder box described below.

## Goal

The page must convince a hiring manager or founder, within one long scroll, that this person keeps customers close, understands the product, closes deals without damaging relationships, and communicates clearly. It does this in a fixed order: a confident hero, three proof statistics, four working-style cards, five company rows, five client testimonials, a three-chapter personal story, a life-off-screen photo strip, and a closing call to action. The tone is warm, plain-spoken, and specific — numbers first, adjectives second.

## Rules

- Fictional identity only: the person is Milan Verhoeven, a remote account manager based in Lisbon, Portugal, friendly to Central European and Eastern US hours. Never use any real person's name, employer, client, testimonial, email address, or social handle.
- All contact links are placeholders on a reserved example domain, for example hello@milan-verhoeven.example and https://milan-verhoeven.example/work. Never link to a real profile.
- Every photograph, logo, portrait, and illustration is a labelled placeholder box with a visible caption such as "Placeholder: portrait, smiling, natural light". Do not hotlink images and do not generate fake logos; company marks are simple text wordmarks in the placeholder boxes.
- No cookie banner, consent wall, newsletter popup, chat widget, pricing table, blog, or checkout. This is a portfolio, not a store.
- Motion is evidence-based and restrained: use only the durations and easings in the motion table. Anything not listed there is "not recorded" and must not be invented.
- Keep the page readable with JavaScript disabled: content is visible by default and animation only enhances it.
- Respect prefers-reduced-motion by removing transforms and showing all content immediately.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Warm paper background: #f7f6f2 — the dominant page ground, never pure white for large areas.
- Near-black ink: #070607 — headings, body text, and the dark closing section.
- Card white: #ffffff — raised cards, testimonial panels, and text on dark.
- Hairline grey: #dadada — dividers, card borders, and quiet rules between rows.
- Signal green: #00c479 — availability dot, small accents, link underlines, and the call-to-action hover fill.
- Soft sky: #8db8f0 — one accent family inside photo placeholders and small tags.
- Deep navy: #06144f — a secondary dark accent for one story chapter panel and tag text.

Supporting neutrals are black and white at low opacity only: text at roughly 40–60% black for secondary copy, borders near 10–15% black, and white at 60–80% on dark panels. Do not introduce purple, orange, or gradient brand colours; a single subtle green-to-pale tint inside one placeholder is acceptable, but flat colour is the default.

Typography character, described rather than named: a clean grotesque sans with tight tracking for display headings, the same family at regular weight for body copy, a monospace for eyebrows, statistics labels, dates, and tags, and a casual handwritten script used sparingly for two or three margin notes such as "my favourite corner of the city". Headings are large, sentence-case, and tightly leaded; body copy sits around 16–22px with generous line height; eyebrows are small, uppercase, letter-spaced monospace. Corners are modestly rounded — about 8px on small elements and 12px on cards — never pill-shaped except for tags and the availability dot.

Layout rhythm: a centred column with wide side margins on desktop, sections separated by large vertical gaps and hairline rules, and repeated three-across breakpoint variants collapsing to a single column on mobile. The page is long — roughly ten thousand pixels at desktop width — so pacing and repeated section eyebrows matter.

## §2 Header navigation

A slim top bar, transparent over the paper background, with a small square logo placeholder on the left labelled "Placeholder: monogram logo". Centre or right, three text links — Work, Story, Life — anchor to the matching sections, followed by a dark pill button reading "Say hi!" that anchors to the closing section. Links are small sans text with a quiet hover: colour deepens and an underline or background tint appears. The bar stays visually light; it must not become a heavy sticky banner with shadow. On mobile the three links compress, the logo remains left, and the "Say hi!" button remains reachable; no hamburger menu is required if the links still fit, but they must never overlap the logo.

## §3 Hero

The hero opens with a monospace eyebrow: "Lisbon, PT · Remote · CET/EST-friendly", preceded by a small green availability dot. Below it, the name "Milan Verhoeven" in very large display type, followed by one positioning sentence in large regular type: "Account manager who keeps customers close and revenue growing — without pretending the product doesn't matter." A portrait placeholder sits beside or below the text, labelled "Placeholder: portrait photograph, relaxed, city background", with a handwritten script annotation near it. Three small anchor chips or text links — "Where I help", "How I got here", "Life off-screen" — let visitors jump down the page. The hero is mostly paper background and type; do not add a hero video, carousel, or search box. Entrance motion is a staggered rise-and-fade described in the motion table.

## §4 Proof statistics

A section eyebrow and heading along the lines of "Where I drive revenue", a short paragraph explaining work at the intersection of sales, product, design, and customer success since 2021, then three statistic blocks in a row. Each block has a large number, a bold label, and one supporting sentence: "40 software teams served — from early-stage to scale-up, across fintech, devtools, and security"; "€1.4M+ in closed deals — scoped, negotiated, and signed without burning the relationship"; "6 years in tech — sales, product, and customer success across agency, product, and remote teams". Numbers use the display sans; labels may use monospace. Hairlines separate the blocks. These figures are fictional and must stay fictional.

## §5 How I move the needle

Four working-style cards in a two-by-two grid on desktop, stacked on mobile. Each card has a short title, two or three sentences, and a small icon placeholder. The four fictional cards are: "Own the full lifecycle" — onboarding to renewal, healthy accounts, early expansion signals, no spam; "Product fluency" — roadmap meetings, bug reports, and demos, troubleshooting instead of relaying; "Close without burning bridges" — consultative selling of software and services, scoping honestly; "Communicate so things move" — clear briefs, sharp kickoffs, feedback that lands. Cards are white on paper with hairline borders and 12px corners. Hover lifts the card slightly and deepens the border; the exact hover timing is in the motion table.

## §6 Companies I have helped grow

A list of five company rows, each row a text wordmark placeholder, a sector label in monospace, and a status. Fictional examples: "Northbeam Security — Cybersecurity / B2B software", "Harbourline — Fintech / B2B software", "Watchpost — Cybersecurity / B2B software", "Graphfield — Data / B2B software, case study coming soon", and "Payharbour — Fintech / B2B software, case study coming soon". Rows are separated by hairlines, with a small lock or arrow placeholder on the right for the two "coming soon" rows. Hovering a row tints its background and shifts the arrow. No real company names or logos may appear.

## §7 What clients actually say

Five testimonial cards, arranged as a masonry-like grid or a horizontal-feeling stack that still works as a simple grid. Each card contains a quoted paragraph of three to five sentences, then a fictional name and role, for example "Sofia Lindqvist — Co-founder, a workflow startup", "Daniel Okafor — former chief executive, an analytics platform", "Petra Novak — chief executive, an infrastructure company", "Jonas Weber — founder, a design tool", and "Amelia Hart — founder, a marketing studio". Quotes praise ownership, clarity, and not needing to chase. Cards are white, softly bordered, with generous padding; one card may use the deep navy panel with white text for contrast. Do not add star ratings, avatar photographs, or company logos — initials in a small circle placeholder are enough.

## §8 Personal story

A three-chapter narrative section headed "How I found my way in", each chapter with a monospace chapter label, a heading, and two short paragraphs. Chapter one, "Origins": a coastal childhood, a first dial-up modem, occupying the family phone line, and curiosity about the universe on the other end of the cable, with a playful "Remember the sound?" margin note in script. Chapter two, "Going places": teenage robots, borrowed game discs, a family move abroad, a first job at sixteen, and returning home sharper. Chapter three, "The turning point": an engineering degree, six months at sea as a cadet, learning that tight communication keeps people alive and rigid hierarchies kill ideas, then moving into account work between product and design. The closing line of the section is: "Back then I waited for the connection. Now I create them." Small photo placeholders punctuate the chapters; keep them labelled and monochrome-friendly.

## §9 Life off-screen

A photo-strip section headed "What my world looks like" with a grid of six to eight labelled placeholders: a pet bird, a harbour at dusk, a desk with notebooks, friends at a long table, a bicycle by the sea, a market street, and a handwritten note. One placeholder carries the script caption "my favourite corner". The grid mixes portrait and landscape boxes with 12px corners and small gaps. Hovering a tile scales the placeholder content very slightly inside its frame; no lightbox is required. This section is deliberately lighter and more personal than the work sections.

## §10 Closing call to action and footer

A dark near-black closing panel headed "Let's build something" with a supporting line about helping forty software teams from early-stage to scale-up, and a large "Say hi!" button linking to hello@milan-verhoeven.example. Below it, three quiet text links — email, professional network, and photo feed — all pointing at reserved example addresses such as https://milan-verhoeven.example/contact. The footer repeats the monogram placeholder, the location line "Lisbon, PT · Remote", and a small copyright line with a fictional year. No newsletter form, no social icon wall, no sitemap columns.

## §8A Motion Table

Evidence priority used: rendered animation events first, then measured styles, then script literals. Durations below are rendered values in milliseconds; unobserved behaviour is marked "not recorded" and must not be embellished.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load | Hero heading and intro blocks | Rise and fade in, staggered | 400ms | Spring-like overshoot curve; delays stepped 0ms, 100ms, 200ms, 300ms |
| Page load | Three hero media containers | Fade and settle into place | 1000ms | cubic-bezier(0.18, 1.01, 0.27, 0.99), no delay |
| Page load | Header / first block | Short fade-rise | 400ms | cubic-bezier(0.33, 0.85, 0.56, 1) |
| Scroll into view | Section headings, cards, rows, testimonials, story blocks | Rise and fade in once, staggered within each group | 400ms | Same spring-like overshoot curve; small stepped delays |
| Scroll into view | A few larger panels | Slower fade-rise | 300ms | cubic-bezier variants around (0.36, 0.77, 0.56, 1) |
| Hover | Cards, company rows, photo tiles, links | Lift, tint, or slight scale | 200ms | cubic-bezier(0.41, 0.9, 0.56, 1) family |
| Ambient | One decorative hero element | Very slow linear drift | 10000ms | linear, single pass recorded |
| Click | Buttons and links | No separate click animation recorded | not recorded | not recorded |
| Page transition | Route change | Single page; none recorded | not recorded | not recorded |

Implementation notes: the dominant reveal is a 400ms transform-plus-opacity animation with a gentle overshoot — it should feel like a soft spring settling, not a bounce. Stagger siblings by about 100ms. Reveals fire once when roughly a fifth of the element is visible. Hover changes must complete within about 200ms and never move surrounding layout. No parallax, marquee, cursor follower, or scroll-jacking was recorded; do not add them.

## Responsive

Desktop was captured at 1440×900 and mobile at 390×844, and both rendered the full page. On mobile the page becomes a single column roughly twice as tall: hero type scales down but stays large, the three statistics stack, the four cards stack, company rows keep wordmark above sector label, testimonials become one column, story chapters stack with photo placeholders full width, and the photo grid drops to two columns or one. Navigation compresses to logo, short links, and the "Say hi!" button. Touch targets stay at least 44px. Tablet behaviour between these widths was not separately recorded; interpolate sensibly with the same stacking rules and do not claim a specific tablet layout. Text must never overflow its card, and placeholder labels must remain readable at 390px wide.

## What does not exist

There is no pricing, checkout, cart, account login, dashboard, blog index, article page, search, filter, form validation flow, newsletter signup, cookie or consent banner, chat widget, video player, audio player, map, calendar booking embed, or multi-page navigation. There are no real client logos, real testimonials, real photographs, or real contact details. Anything in that list appearing in the build is a defect.

## Build

Build one page with a header, main, and footer; sections in the order specified; anchor ids for work, story, and life; and a small script that adds a visible class via IntersectionObserver for the 400ms reveals and removes animation under prefers-reduced-motion. Use CSS custom properties for the seven palette values, the 8px and 12px radii, and the section spacing. Placeholder boxes get a dashed or hairline border, a pale fill, centred monospace captions, and fixed aspect ratios so layout never shifts. Keep all copy fictional and all links on reserved example addresses.

## Verify

Check that: the hero name, eyebrow, and positioning sentence are present; exactly three statistics, four working-style cards, five company rows, five testimonials, three story chapters, and one closing panel render; every image area is a labelled placeholder; no real names, employers, or contact details appear anywhere; all links use reserved example addresses; reveals run at 400ms with 100ms stagger steps and hover states near 200ms; the layout holds at 1440×900 and 390×844 without overlap or horizontal scrolling; keyboard focus is visible on every link and button; and with JavaScript disabled or reduced motion preferred, all content is simply visible.
