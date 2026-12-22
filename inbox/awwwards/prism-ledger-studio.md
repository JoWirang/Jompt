---
title: Prism Ledger Studio
sourceUrl: https://thewebalchemist.co.uk/
siteType: Agency & Studio
author: tole
tags: web design, seo, agency, estimator, dark hero
---

# Prism Ledger Studio

## Role

You are a senior front-end designer and developer building a single-page marketing site for a fictional digital agency. Work like a studio that sells measurable growth, not decoration: every section must read as a confident sales argument, with generous spacing, a dark opening, bright accent colour used sparingly, and clear calls to action that never compete with each other. You are recreating the structure, rhythm, hierarchy and motion behaviour of a reference agency homepage, but with a completely invented brand, invented people, invented copy, invented prices and placeholder media. Nothing in the finished page may identify the reference business.

## Goal

Build a polished, responsive, one-page agency homepage for Prism Ledger Studio, a fictional web design, search and paid-media studio for ambitious small and mid-sized companies. A visitor should understand within one screen what the studio sells, feel that it is senior and commercially minded, browse four services, try a short website-cost estimator, read how an engagement runs, and finish at a low-pressure booking call to action. The page is a front-end replica exercise: no real booking, no real form submission, no analytics, no external accounts, and no real contact details. Every email address and link target that is not a same-page anchor must use a reserved fictional domain ending in .example, for example hello@prismledger.example or https://prismledger.example/contact.

## Rules

- Invent everything: brand name, staff names, client names, testimonials, awards, statistics, prices and addresses are fictional. Do not copy sentences, slogans, logos or imagery from any real site.
- Use only the measured palette in section 1. Do not introduce additional hex colours anywhere, including shadows, gradients, icons, charts or focus rings; derive tints with opacity over the listed colours instead.
- Describe and choose type by character only: a clean geometric-humanist sans for headings and body. Do not name or load a proprietary typeface.
- Media are labelled placeholder boxes, never real photographs. Each placeholder states what would sit there, such as "Placeholder: laptop showing an analytics dashboard", with a visible label and a subtle diagonal pattern or flat tint.
- Never build a cookie banner, consent dialog, privacy-preferences panel, exit-intent popup or preloader spinner. Those patterns do not exist in this replica even if a reference page might show them.
- Motion must match the Motion Table in section 8A exactly where a duration is given. Where the table says "not recorded", either leave the element static or use a plain instant state change; never invent a millisecond value to fill a gap.
- Respect reduced-motion preferences: with prefers-reduced-motion, entrance animations and smooth scrolling are disabled and all content is visible immediately.
- Keep the page fully usable with a keyboard: visible focus states, logical tab order, dropdown menus that open on focus as well as hover, and an estimator that works without a pointer.
- One page only. Navigation items may point to same-page anchors or to .example links; they must not open real third-party services.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference homepage styles and capped at seven distinct values:

- Ink navy, the dominant dark ground for the hero, header and footer: #02030f
- Magenta, the primary action and accent colour: #e6007e
- Hot pink, the brighter end of accent gradients and hover states: #fd079e
- Sky cyan, the secondary accent for links, highlights and small markers: #16d0ff
- Violet, used inside accent gradients between magenta and cyan: #7049ba
- White, card surfaces and text on dark grounds: #ffffff
- Pale grey, light section grounds and quiet separators: #f5f5f5

Use the dark ink as a near-black blue, not pure black. The signature accent treatment is a horizontal gradient running magenta to hot pink, with violet and cyan appearing in thin rules, underline sweeps, estimator progress and small icon chips. Light sections sit on white or pale grey with ink text; dark sections invert to white text with magenta and cyan accents. Body copy on light grounds is ink at reduced opacity rather than a new grey hex.

Type by character: a modern humanist sans with open apertures, even stroke weight and slightly condensed bold headings. Headings are bold, tight in line-height, and sentence case with occasional short punchy fragments. Body text is regular weight, comfortable line-height, around 16 to 18 pixels on desktop. Eyebrow labels are small, uppercase, letter-spaced, and coloured magenta or cyan. Buttons are semibold, sentence case, with a small outward-arrow glyph after the label. Navigation is medium weight at a small size. Numbers in the estimator and statistics use tabular figures so widths do not jitter.

Corner treatment is mostly soft: cards and the estimator panel use a modest radius in the 8 to 16 pixel range, buttons are fully pill-shaped or generously rounded, and small chips are pill-shaped. Shadows are soft and low, used to lift cards and the sticky header, never as hard offset blocks.

## §2 Header and navigation

A sticky header sits over the top of the page. On desktop it is a full-width bar with three zones: the fictional wordmark on the left, a centred or right-aligned primary navigation, and a contact cluster on the right. The wordmark is text only, "Prism Ledger" in bold with "Studio" in a lighter weight or accent colour, plus a small prism-shaped geometric mark drawn with CSS or inline SVG using the palette gradient. The header begins transparent or ink-dark over the hero and, once the page scrolls, gains a solid ground and a soft shadow; that change animates over 300 ms with a cubic-bezier(0.78, 0.13, 0.15, 0.86) easing on background colour and shadow.

Primary navigation has five top-level items: Web Design, Search, Paid Media, Specialisms and About, followed by a Contact link. Web Design, Search, Specialisms and About each open a dropdown panel listing five to eight sub-pages; for example Web Design lists Professional Websites, Website Redesign, Shop Websites, Bespoke Builds, Landing Pages, For Partner Agencies, Pricing and Care Plans. Search lists Audits, Local Search, Technical Search, Content Strategy, Link Building and Migrations. Dropdown panels are white or ink panels with a soft shadow, generous row padding, and a small arrow that rotates or shifts on hover. A dropdown opens on hover and on keyboard focus, and its panel fades and slides with opacity, transform and visibility transitioning over 300 ms with ease, while the top-level link colour changes over 200 ms with ease. Only one dropdown is open at a time, and moving the pointer away closes it with the same timing.

The right cluster shows a fictional phone number as plain text, such as 01632 960 410, and a pill-shaped magenta button labelled "Book a meeting" with an outward arrow. On narrower screens the phone number disappears first, then the full navigation collapses behind a hamburger control. The mobile menu opens as a full-height panel under the header; its list height animates over 250 ms with ease, and the hamburger bars morph into a close icon with transform, top and opacity transitions of 200 ms, some delayed by 200 ms, using cubic-bezier(0, 1, 0.8, 1). Sub-menus inside the mobile panel expand in place. A back-to-top circular button appears at the lower right after scrolling, sliding and fading with a 200 ms transform transition.

## §3 Hero

The hero is a full-width dark ink section, at least one viewport tall on desktop, with a subtle radial glow of violet and magenta at low opacity in one corner and a faint grid or dot texture. Content is left-aligned inside a wide container. A small eyebrow line reads "Award-winning web design and growth marketing". The headline is very large, bold, white, and broken across two or three lines with one phrase picked out in the magenta-to-cyan gradient, for example: "Websites, search and ads, without the waffle." Under it, a short supporting line asks a direct question and promises senior help, followed by a large pill-shaped magenta button, "Book a free consultation", with an outward arrow, and a quieter text link, "See what we do", scrolling to the services.

Entrance behaviour is staged and slow by design. The supporting text block fades in from the left over 600 ms with cubic-bezier(0.215, 0.61, 0.355, 1) after a 2000 ms delay, and the call-to-action button fades in from the right over 600 ms with the same easing after a 2500 ms delay. Content must still be present and readable if animation is disabled; the animation is an enhancement, not a gate. To the right of the copy, or below it on smaller screens, place a labelled placeholder box, "Placeholder: studio team reviewing a dashboard on a large screen", inside a rounded frame with a thin gradient border. A row of three small proof chips sits under the buttons, for example "Senior team only", "Fixed-fee proposals" and "Monthly reporting in plain English". No carousel, no video autoplay, and no rotating headline in this section.

## §4 Award strip and introduction

Directly under the hero, a light section presents a single award-style proof block. On the left, a placeholder badge box labelled "Placeholder: award rosette" beside a heading such as "Named among the region's top studios for 2026" and a short paragraph explaining, in fictional terms, that an independent listing scored the studio on reviews, portfolio quality and client outcomes. A text link with an outward arrow reads "Check out the listing" and points to a .example address. On the right, three compact statistics stack or sit in a row, for example "14 years trading", "320+ launches" and "4.9 average review score", each with a small caption. All figures are invented for this replica.

The introduction follows on white: an eyebrow "What we do", a large heading "From pixel-perfect pages to profit-obsessed marketing.", and two or three paragraphs arguing that vanity metrics do not pay invoices, that every engagement starts with market and competitor research, and that the outcome is measurable advantage rather than a prettier brochure. Inline links inside the paragraphs, such as "search strategy" and "web design", are cyan or magenta with an underline that sweeps in on hover. The section closes with a pill button, "Let's have a chat", linking to the booking section anchor. Layout is two columns on desktop, heading left and copy right, collapsing to one column on mobile. Scroll-triggered reveal timing for this section is not recorded, so keep reveals instant or omit them.

## §5 Services grid

A pale grey or white section headed by an eyebrow, "Experienced professionals", and the heading "We're experts in all that we do". Below it, four service cards in a row on desktop, two by two on tablet widths, and one column on phones. Each card is white with a soft shadow, a rounded corner, an icon chip in a palette tint, a title, two lines of copy, and a "View service" link with an outward arrow. The four fictional services are:

- Website Design: "Agency-standard design at a fair, fixed price. We design and build, so you do not have to."
- Search Engine Optimisation: "Specialists with decades of combined experience getting clients found first."
- Conversion Rate Optimisation: "The discipline most studios skip. Turn more of the traffic you already have into enquiries."
- Paid Search Campaigns: "Tightly targeted campaigns built around return, with landing pages that match the advert."

Each card also carries a labelled placeholder image area at the top, for example "Placeholder: responsive website mockup on a laptop". On hover, a card lifts slightly and its link arrow nudges outward; the exact hover lift timing is not recorded, so use an instant state change or the link colour transition of 200 ms with ease that is recorded for navigation links, and do not invent a separate card duration. Cards are equal height within a row, and the whole card is not a link; only the "View service" text is interactive, to keep keyboard order honest.

## §6 Website estimator

A dark ink section contains the interactive centrepiece: a free website estimate tool. Heading: "Get your free website estimate". A short line explains that answering four quick questions gives a ballpark range, with no email required. The estimator is a white or slightly lifted dark panel with rounded corners, a progress bar at the top, a step counter such as "Step 1 of 4", a question, and a set of large selectable option buttons. Questions cover site type (brochure, shop, booking system, bespoke platform), page count, whether copywriting and photography are needed, and timescale. Selecting an option marks it with a magenta border and tint, then advances to the next step after a short pause; the measured pause before advancing is 170 ms. Each new step enters with a 280 ms ease-out animation, fading and rising slightly. The progress bar width transitions over 350 ms with ease as steps advance.

The final step shows an invented price range, for example "Estimated range: 4,800 to 7,200 pounds", a note that the figure is a guide only, and two buttons: "Book a call to refine this" and "Start again". Restarting returns to step one and resets the progress bar. If scripting is unavailable, show a fallback line: "The estimator needs JavaScript. Email hello@prismledger.example and we will price it by hand." The estimator must be fully keyboard operable, announce step changes politely to assistive technology, and never collect or transmit data.

## §7 How it works and differentiators

A light section with eyebrow "How it works" and heading "Digital strategies that work as hard as you do." Copy explains a no-obligation first consultation, a roadmap tied to revenue or pipeline goals, and senior people doing the work rather than handing it to juniors. Three numbered steps sit in a row: "01 Listen", "02 Plan", "03 Build and grow", each with two sentences. A placeholder box beside or below the steps is labelled "Placeholder: analytics dashboard with rising enquiry chart".

The next section, on pale grey, is headed "We're not like other agencies" with the strapline "No waffle. Just brains, beauty and battle-tested results." Four differentiator blocks follow in a two-by-two grid: Results-Driven Approach, End-to-End Service, Transparent Communication and Scalable Solutions for Growth. Each block has a small gradient rule or number, a bold title and a short paragraph about commercial decisions, single-point accountability, plain-English reporting and infrastructure that scales. A centred pill button under the grid reads "Book a call". Reveal timing for these blocks is not recorded; keep them static on scroll.

## §8 Booking call and footer

The closing section returns to dark ink. Eyebrow: "Book a call". Heading: "No pitch. No pressure." Two paragraphs explain that the call is a straightforward conversation between two businesses, that the studio will say honestly whether it can help, and that it would rather turn down the wrong work than oversell. A large magenta pill button, "Let's have a chat", links to https://prismledger.example/book, and a secondary line offers email at hello@prismledger.example. A final wide banner above the footer reads "Let's create something amazing." with one sentence inviting the visitor to use the studio's experience to grow, over a magenta-to-violet gradient wash.

The footer is dark ink with four columns: the wordmark and a one-line description; Services links; Studio links such as About, Our Work, Meet the Team, Insights and Guides; and Contact details with a fictional address, "Unit 4, Canal Works, Mill Lane, Exampleton EX1 2AB", the fictional phone number, and social links labelled Facebook, LinkedIn, Instagram and WhatsApp pointing to .example addresses. A bottom row carries "2026 Copyright Prism Ledger Studio. All rights reserved.", plus Privacy and Login links to .example addresses. No cookie or consent links or controls appear in the footer.

## §8A Motion Table

Motion was reconciled from rendered capture first, then measured styles, then script literals. Consent-banner and preloader-spinner artefacts were excluded from the genuine counts and must not be replicated. Unobserved behaviour is marked "not recorded" and no duration has been invented.

| Trigger | Element | Effect | Duration | Delay | Easing |
| --- | --- | --- | --- | --- | --- |
| Page load | Hero supporting text | Fade in from the left | 600 ms | 2000 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Page load | Hero call-to-action button | Fade in from the right | 600 ms | 2500 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Scroll | Sticky header | Background colour and shadow change | 300 ms | 0 ms | cubic-bezier(0.78, 0.13, 0.15, 0.86) |
| Hover or focus | Navigation dropdown panel | Opacity, transform and visibility | 300 ms | 0 ms | ease |
| Hover or focus | Top-level navigation link | Colour change | 200 ms | 0 ms | ease |
| Tap | Mobile menu list | Height expand or collapse | 250 ms | 0 ms | ease |
| Tap | Hamburger icon bars | Transform, top and opacity morph | 200 ms | 0 ms and 200 ms on alternate bars | cubic-bezier(0, 1, 0.8, 1) |
| Scroll | Back-to-top button | Transform slide into view | 200 ms | 0 ms | ease |
| Estimator step change | Estimator panel content | Fade and rise entrance | 280 ms | 0 ms | ease-out |
| Estimator progress | Progress bar | Width change | 350 ms | 0 ms | ease |
| Estimator option select | Advance to next step | Pause before advancing | 170 ms | not recorded | not recorded |
| Hover | Service card lift | Lift and shadow | not recorded | not recorded | not recorded |
| Scroll into view | Section reveal animations | Fade or rise | not recorded | not recorded | not recorded |
| Page scroll | Smooth scrolling | Eased wheel scrolling, script-measured duration value 1.5 with lerp 0.2 | not recorded as a CSS duration | not recorded | custom exponential ease-out in script |

Notes: the smooth-scroll row records script literals only; implement it cautiously, disable it for reduced-motion and touch, and never let it trap keyboard scrolling. Button text slide and gradient-rotate keyframes exist in the measured styles, but their rendered trigger timing was not recorded, so treat button hover as a colour and arrow change over 200 ms with ease rather than inventing a keyframe duration. Infinite rotation belongs to a preloader and is excluded.

## Responsive

Desktop at 1440 by 900 and mobile at 390 by 844 were both captured, and the layout descriptions above reflect those two widths. Measured breakpoints in the styles include 1281, 1025, 1024, 900, 899, 768, 767, 601 and 600 pixels, so build with fluid containers and let the navigation collapse around 900 pixels, the services grid drop from four columns to two around 1024 pixels and to one around 600 pixels, and two-column sections stack around 768 pixels. Tablet behaviour between the captured widths is breakpoint-inferred from those measured values, not directly observed, so verify the two-by-two services grid and stacked introduction at a mid width yourself. On mobile the hero headline scales down but stays bold and left-aligned, buttons become full-width or near full-width, the estimator options stack vertically with large tap targets, and the footer columns stack with the wordmark first. Header height steps down across breakpoints; keep the sticky bar compact on phones so it never covers the hero headline. Images are placeholders, so reserve aspect-ratio boxes to prevent layout shift at every width.

## What does not exist

- No cookie banner, consent dialog, preferences panel or consent footer links.
- No preloader, spinner, skeleton screen or exit-intent popup.
- No real brand names, logos, client logos, award-body names, staff photographs or testimonials from real people.
- No real prices, booking calendar, payment flow, login account, shop or checkout, even though navigation labels may mention pricing and care plans.
- No analytics, tracking pixels, chat widget, newsletter form or social feed embeds.
- No carousel, autoplaying video, background music or rotating headline.
- No additional pages: every destination is a same-page anchor or a .example link.
- No colours beyond the seven measured hex values, and no named proprietary fonts.

## Build

Build one self-contained page with semantic landmarks: header, nav, main, section elements with labelled headings, and footer. Use CSS custom properties for the seven palette values and reuse them everywhere, including gradients, focus rings and placeholder tints. Implement dropdowns with hover and focus-within, the mobile menu with a button that toggles aria-expanded, and the estimator as a small state machine with four steps, a progress bar, a result state and a restart. Entrance animations use the exact durations, delays and easings in the Motion Table, with content visible by default and animation applied as an enhancement so nothing is hidden if scripting or animation fails. Add a reduced-motion media query that removes entrance animation, smooth scrolling and non-essential transitions. Placeholder media are boxes with role img and an aria-label, a visible caption label, a tinted ground and a simple geometric motif; do not hotlink any image. Keep all copy fictional and in English, keep links on .example domains, and keep the estimator's invented price ranges clearly labelled as estimates.

## Verify

- Header block is present, the title is fictional, and the only real web address on the page is the source reference in the header metadata; every visible link is an anchor or a .example address.
- Exactly seven distinct hex colours appear in the stylesheet, matching section 1, with no extra hex in shadows, gradients or icons.
- Hero entrance timing matches 600 ms with 2000 ms and 2500 ms delays; dropdowns run 300 ms; navigation colour runs 200 ms; the estimator entrance runs 280 ms, its progress bar 350 ms, and its advance pause 170 ms.
- No cookie banner, consent control, preloader or popup exists anywhere in the page.
- At 1440 by 900 the header, hero, four-card services row and estimator all fit without overlap; at 390 by 844 the menu collapses, cards stack, and no horizontal scrolling occurs.
- Keyboard-only pass: every link, dropdown, menu toggle and estimator option is reachable with a visible focus state, and the estimator can be completed and restarted.
- Reduced-motion pass: content is fully visible with no entrance movement and no smooth scrolling.
- Search the finished file for real brand names, real domains other than the header reference, and placeholder text left unfinished; there must be none.
