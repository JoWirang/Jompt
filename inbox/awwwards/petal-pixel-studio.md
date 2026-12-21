---
title: Petal & Pixel Studio
sourceUrl: https://www.designgal.studio/
siteType: Portfolio
author: tole
tags: one-page-portfolio, pink-hero, pill-navigation, logo-marquee, faq-accordion
---

# Petal & Pixel Studio

## Role

You are a front-end developer building a one-page portfolio site for Petal & Pixel Studio, the fictional practice of an independent web and product designer named Maya Larkin, based in the invented coastal city of Baylight. The page is a single long scrolling column: a centred pill navigation, an oversized studio title, a soft pink hero panel with an office photograph placeholder, a trusted-by logo marquee, a service summary, six selected-work project cards, a pain-point section, two service offers, an about section with a portrait placeholder, a differentiators block, a women's-health design checkup offer with a circular badge, testimonials, a FAQ accordion, and a contact section. Build nothing beyond this specification: no separate case-study pages, no blog, no shop, no newsletter block, and no footer columns.

## Goal

One self-contained page that feels warm, friendly, and confident: a cream ground, deep navy text, a big rounded pink hero panel, white rounded cards, coral and magenta-pink accents, and pale yellow highlights. Type is a rounded friendly sans-serif throughout, with the studio name set at oversized display size. Motion is exact where it was measured in rendered observation: the hero panel and its photograph fade and rise on load at staggered delays, the trusted-by logos drift sideways in an endless linear marquee, and hover states on links, cards, and the copy button ease with a soft spring-like curve. Where a duration was not recorded, the element rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional studio name, designer name, project titles, client names, testimonial authors, place, and copy written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. White cards are described in words and mixed from the cream at full lightness.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the FAQ expansion, the circular badge, scroll reveals below the hero, or anchor scrolling.
- Respect reduced-motion preferences: when reduced motion is requested, show the hero panel and photograph settled at once, stop the logo marquee in a readable resting row, and make hover changes instant.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@petal-pixel-studio.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: sunlit studio office with a desk, plants, and a pink wall".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Deep navy #11193b: the dominant text colour, headings, pill navigation text, and card titles.
- Black #000: the darkest text accents and small marks.
- Warm cream #faf9ea: the page ground.
- Pale butter #faebc5: soft highlight panels behind secondary blocks.
- Bright yellow #ffdf2b: small highlight strokes, underlines, and badge accents.
- Soft pink #feadd2: the hero panel field.
- Magenta-pink #f889e7: accent pills, tags, and call-to-action emphasis.

Cards read as plain white in words only; mix the cream toward full lightness for card fills rather than introducing another hex value. Coral tones seen in imagery and small decorations are described in words and mixed from the pink and magenta-pink at partial opacity.

Typography by character only, never by name. Everything is set in one rounded, friendly sans-serif family used for headings and body alike; there is no serif and no monospace anywhere. The studio title is oversized display type, bold and tight, spanning most of the content width. Section headings are bold at a large step, subheadings step down through medium sizes, and body text sits at a comfortable reading size with generous line height. Small labels — navigation items, category tags, the trusted-by caption — are small, bold, and often uppercase inside fully rounded pills. Corners are generously rounded: large cards at the widest radius step, smaller panels a step tighter, and every pill control fully round.

## Pill navigation

A centred pill-shaped navigation bar sits at the top of the page over the cream ground, holding five text links in a row: "Work", "Services", "Meet Maya", "FAQ", and a filled "Get in Touch" pill at the right end. The bar is white in words with navy text; the final pill is filled with the magenta-pink accent. Each link jumps to its anchored section on the same page. Hovering a navigation link shifts its colour with the measured 400 ms spring-like hover timing; no movement or fade was recorded on hover, so the link stays in place and only its colour eases.

## Hero

Below the navigation, the studio name "Petal & Pixel Studio" is set as one oversized display line in navy on the cream ground. Under it sits a wide, generously rounded soft pink panel. Inside the panel, the left side carries a bold positioning statement about helping mission-driven startups turn complicated products into clear, friendly websites, a short supporting paragraph about strategy, design, and build under one roof, and two pill calls to action: a filled navy pill reading "See the work" and an outlined pill reading "Book a call". The right side of the panel holds a rounded photograph placeholder labelled "Placeholder: sunlit studio office with a desk, plants, and a pink wall". On load the whole pink panel fades in from near-transparent while rising 20 px into place over 400 ms after a 100 ms delay, and the photograph panel does the same over 400 ms after a 200 ms delay, both on the same smooth ease. Nothing else in the hero moves.

## Trusted-by marquee

Under the hero, a small centred uppercase label reads "Trusted by", followed by a single row of client wordmarks that drifts steadily sideways in an endless linear loop: fictional marks such as "Northloop", "Fernway", "Coppercup", "Alder Health", "Brightbox", and "Mellowmade", set as plain navy text marks with small simple shapes, duplicated so the loop is seamless. The row travels left at a constant speed with no easing, one full cycle taking 32340 ms at desktop width and 19671 ms at phone width. The marquee never pauses on hover in the recorded behaviour, and under reduced motion it rests as a static centred row.

## Service summary

An introductory section headed "Design that gets results" summarises the practice in two white rounded cards side by side. The first card is labelled "Web Design & Build" with a one-line descriptor about marketing sites that load fast and read clearly. The second is labelled "Product Design" with a one-line descriptor about interfaces for early-stage product teams. Each card carries a small magenta-pink pill tag and a short paragraph; the cards rest settled with no entrance motion recorded.

## Selected work

A work section presents six project cards in a two-column grid. Each card is white and generously rounded, holding a large screenshot placeholder panel at the top, a bold project title, a row of small category pills, and one sentence of outcome copy. The six fictional projects are: "Fernway Pantry", a grocery subscription site tagged Web Design and E-commerce; "Alder Health", a clinic booking product tagged Product Design and Health; "Northloop Bank", a fintech dashboard tagged Product Design and Fintech; "Coppercup Roasters", a coffee brand site tagged Branding and Web Design; "Brightbox Toys", a children's subscription shop tagged E-commerce and Illustration; and "Mellowmade Ceramics", a maker portfolio tagged Web Design and Photography. Screenshot placeholders are flat fields mixed from the measured colours, each labelled in words, for example "Placeholder: grocery subscription homepage on a phone and laptop". Clicking a card does not navigate to a separate case-study page. Hovering a card lightens it with the measured 500 ms spring-like hover timing on desktop; no lift, scale, or fade was recorded, so the card stays exactly in place while its colour eases.

## Pain points

A pale butter panel introduces the problems the studio solves, opening with a bold turning-point line about the moment a good product starts losing people at the front door. Four short problem statements follow in a two-by-two grid, each with a small yellow highlight mark: visitors cannot tell what the product does within seconds; the site looks a stage behind the product itself; sign-ups stall on a confusing first step; and the team keeps patching pages instead of fixing the story. The panel and statements rest settled; no scroll reveal timing was recorded for this section.

## Service offers

Two large white offer cards sit side by side under a services heading. The first, "Website Sprint", lists benefits in short checked lines: a clear story and page structure, design and build in one pass, and launch-ready pages the team can edit. The second, "Product Design Partner", lists: weekly design reviews with the product team, flows and interface screens for new features, and a tidy component library that grows with the product. Each card ends with a filled pill call to action. Hover colour on the cards follows the same measured 500 ms desktop hover timing; the pills follow the 400 ms link hover timing.

## About

An about section headed "Hi, I'm Maya" pairs a rounded portrait placeholder on one side — labelled "Placeholder: smiling designer portrait against a pink studio wall" — with a short biography on the other: twelve-plus years designing websites and products, a base in Baylight, and a fondness for mission-driven teams in health, food, and climate. Two or three short paragraphs carry the biography, with a row of small fact pills underneath naming years of experience, location, and focus areas. The section rests settled with no recorded entrance.

## Differentiators

A differentiators block states what makes the practice different in three short columns: one person from first sketch to launch, so nothing is lost in handover; design decisions tied to sign-ups and sales rather than decoration; and plain-language updates every week, with no jargon walls. Each column has a small magenta-pink numeral or mark and a bold mini-heading. No motion was recorded here.

## Women's-health checkup offer

A soft pink rounded panel offers a design checkup for women's-health startups: a focused audit of the homepage and sign-up flow, delivered as a short recorded walkthrough with a prioritised fix list, valued at $750 with two places offered per month. A circular badge overlaps the panel's corner, carrying ring text around a small star mark and the words "Two spots monthly". The badge renders static: a slow rotation was impression only and no rotation timing was recorded, so build it still. A filled navy pill invites the visitor to claim a spot.

## Testimonials

A testimonials section headed "Happy Clients" shows four white rounded quote cards in a two-column grid. Each card carries a short paraphrased quote, the author's name, and their fictional company: June Park of Fernway Pantry praising a clearer story and a busier checkout; Tomas Reed of Alder Health on calmer booking flows; Priya Nair of Northloop Bank on design reviews that kept shipping; and Sam Whitaker of Brightbox Toys on a shop parents finally understand. Small yellow stars sit above each quote. The cards rest settled.

## FAQ

A FAQ section headed "FAQs" stacks eight question rows, each a white rounded bar with a bold question and a plus mark at the right. The fictional questions cover timelines, what a sprint includes, working with an existing brand, copywriting help, development handover, pricing shape, availability, and how the checkup works. Rows expand on click in the reference behaviour, but no expansion timing was recorded, so build the rows as plain expanding rows that change state without invented timing, or render them static and readable; never invent a duration for the opening. Only one answer needs to be open at a time.

## Contact

A contact section headed "Get in touch" closes the page with two wide rounded bars. The first bar is labelled "Email" and shows the address hello@petal-pixel-studio.example beside a small "Copy" button; hovering the button eases its colour over the measured 450 ms spring-like timing, and clicking it copies the address. The second bar reads "Send a Message" and acts as a mail link. Underneath sit two quiet text links, "Professional network" pointing to an .example address and "Back to Top" returning to the navigation. There is no form element and no input field anywhere in the section.

## §8A Motion Table

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero pink panel fades and rises 20 px | Page load | Pink hero panel | 400 ms | 100 ms | cubic-bezier(0.44, 0, 0.56, 1) | Rendered observation, both viewports; opacity sampled from near-transparent to full |
| 2 | Office photograph panel fades and rises 20 px | Page load | Photograph placeholder panel | 400 ms | 200 ms | cubic-bezier(0.44, 0, 0.56, 1) | Rendered observation, both viewports; on phone the fade runs without the rise |
| 3 | Trusted-by logo marquee drifts left, endless | Continuous | Logo row list | 32340 ms desktop / 19671 ms phone per cycle | 0 ms | linear | Rendered observation; infinite iterations, constant sideways travel sampled |
| 4 | Link hover colour shift | Hover | Navigation links, pills, project and contact links | 400 ms | 0 ms | spring-like sampled curve with slight overshoot | Rendered observation; no opacity or transform change sampled |
| 5 | Card hover colour shift | Hover | Project and offer cards | 500 ms | 0 ms | spring-like sampled curve, gentler overshoot | Rendered observation on desktop; not recorded on phone |
| 6 | Copy button hover colour shift | Hover | Copy button in contact bar | 450 ms | 0 ms | spring-like sampled curve with slight overshoot | Rendered observation, both viewports |
| 7 | Sections and cards reveal on scroll | Scroll into view | Sections below the hero | not recorded | not recorded | not recorded | No entrance events recorded below the hero during a full scroll pass |
| 8 | FAQ rows expand | Click | FAQ question rows | not recorded | not recorded | not recorded | No click timing recorded; rows change state plainly |
| 9 | Circular badge rotation | Continuous | Badge on checkup panel | not recorded | not recorded | not recorded | No rotation recorded; the only endless motion is the marquee, so the badge is static |
| 10 | Navigation jumps to anchored sections | Click navigation link | Page scroll position | not recorded | not recorded | not recorded | Plain anchor jumps; no smooth-scroll timing recorded |

## Responsive

Behaviour is claimed only for the two observed viewports: desktop at 1440×900 and phone at 390×844. At desktop width the page is a wide single column with two-column card grids, the hero copy and photograph side by side inside the pink panel, and the full five-link pill navigation. At phone width the same column narrows, the studio title and headings step down, the hero panel stacks its copy above the photograph, card grids collapse toward one column, and the marquee cycle shortens to 19671 ms. The hero photograph fade runs without its 20 px rise at phone width. Intermediate widths were not observed, so do not claim specific tablet behaviour; let the grids wrap naturally between the two observed sizes.

## What does not exist

There is no separate case-study page, no blog, no shop or checkout, no newsletter signup, no chat widget, no award badge, no search, no language switcher, no dark mode, and no footer column block. There is no contact form and no input field of any kind. The circular badge does not rotate. Sections below the hero do not animate in on scroll. No consent or cookie banner exists anywhere on the page.

## Build

Build one static page in this order: pill navigation, oversized studio title, pink hero panel with photograph placeholder, trusted-by marquee, service summary, six project cards, pain-point panel, two service offers, about with portrait placeholder, differentiators, women's-health checkup panel with static circular badge, four testimonial cards, eight FAQ rows, and the contact bars. Use only the seven measured hex values, a rounded friendly sans-serif by character, placeholder panels with word labels instead of imagery, and .example addresses for every external-looking link. Implement exactly the recorded motion: hero panel 400 ms after 100 ms, photograph 400 ms after 200 ms, endless linear marquee at 32340 ms desktop and 19671 ms phone, and hover colour shifts at 400 ms for links, 500 ms for cards on desktop, and 450 ms for the copy button, each on a soft spring-like curve with a slight overshoot. Everything else rests settled.

## Verify

Check that the page is one scrolling column with working in-page anchors from the pill navigation; that only the seven measured hex values appear anywhere in the code; that the hero panel and photograph fade and rise once on load at the staggered measured timings and then rest; that the logo marquee loops seamlessly at constant speed and stops under reduced motion; that hover changes colour only, with no lift or scale, at the three measured hover timings; that the FAQ rows open without any invented duration; that the circular badge is static; that no form, input, banner, or popup exists; and that at 390 px wide the layout stacks to one column with the shorter marquee cycle while at 1440 px wide the two-column grids and side-by-side hero hold.
