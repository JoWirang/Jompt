---
title: Vantrel Growth Partners — B2B Marketing for Technology Companies
sourceUrl: https://xql.group
siteType: Agency & Studio
author: tole
tags: b2b agency, dark editorial, pipeline marketing, case studies, pricing table
---

# Vantrel Growth Partners — B2B Marketing for Technology Companies

## Role

You are a senior front-end engineer and motion designer rebuilding a single, very long marketing homepage for a fictional business-to-business growth agency. You work from this specification only. Every name, company, person, figure, and price in your build is invented copy supplied below; nothing is fetched from a live service, and no real brand, product, platform, or publication is named anywhere in the interface.

## Goal

Build one continuous, dark, editorial homepage that sells senior-led marketing to technology companies. The page argues in a strict order: a full-viewport photographic hero with an oversized headline and proof statistics, a scrolling client wordmark wall, a short positioning statement, a priced service index, a diagram of how the team is organised, six full-marketing case studies, a channel-by-channel results index, a review wall, an industries index, and a closing contact chapter with a working-looking form. The tone is blunt, numeric, and senior: pipeline first, traffic after. The page should feel like a printed annual report crossed with an instrument panel — hairline rules, small square markers, ruler ticks at the frame edges, huge numerals, and restrained mint-green accents on near-black.

## Rules

- One page only. Navigation items may open in-page menus and anchor to chapters, but no additional routes are built.
- All copy is fictional and taken from this specification. Do not invent real-sounding platform names; refer to channels generically (paid social, search, professional network, AI assistants, review platform).
- Media is represented by labelled placeholder boxes with a fixed aspect ratio, a hairline border, and a centred caption describing the intended image. No external images, no stock URLs, no embedded video.
- No cookie banner, consent bar, chat widget, newsletter popup, or exit-intent overlay is built.
- Motion is purposeful and measured: use only the durations and easings in the motion table. Anything not listed there stays still or is marked not recorded.
- Honour reduced-motion preferences: reveals, marquees, parallax, and blur entrances collapse to instant, fully visible states.
- Keyboard focus is always visible with a mint outline offset from the element. Interactive targets are at least 44 px tall.
- The layout must remain legible and complete with scripting disabled: content is visible by default and animation only enhances it.

# Replica Specification

## §1 Palette and type

The palette is a near-black instrument panel with warm off-white text and a single pale mint accent family. Use exactly these measured values and no others as literal colours; tints and hairlines are produced by lowering the opacity of the off-white or the grey, never by introducing new hues.

- Ink background: `#000` — the page ground, header ground, and footer ground.
- Raised ink surface: `#0d0e0f` — cards, menu panels, form fields, and the diagram plate sit one step above the ground.
- Primary text: `#f5f5f2` — headlines, body copy, numerals. Secondary and tertiary text are this colour at roughly 74% and 56% opacity.
- Mint accent: `#d9fece` — focus rings, square markers, active states, key figures, and the primary call-to-action fill.
- Soft mint: `#b6e3ce` — secondary accent for diagram rings, link underlines at rest, and small labels.
- Warm paper: `#f3f1eb` — one light chapter (the review wall) inverts onto this ground with ink text, proving the palette can flip without new colours.
- Frame grey: `#9a9a9a` — ruler ticks, frame corner marks, and seam crosses, always at low opacity.

Hairline rules are the primary text colour at about 10% opacity, strengthening to about 18% for rules that separate major rows. Surfaces are the primary text colour at about 4% and 8% opacity layered over the ink ground.

Type is a single neutral grotesque sans-serif family throughout — clean, slightly narrow, with tabular figures for statistics. No serif, no display face, no monospace except tiny technical labels, which may use a system monospace stack. Headlines are set tight: line-height near 0.97–1.05, letter-spacing slightly negative, weight medium rather than bold, sentence case with full stops kept as punctuation beats. Body copy is 16 px with a lead size up to about 22 px for chapter introductions. Labels are 14 px, often uppercase with wide tracking for eyebrows, or sentence case for table headers. The scale is fluid: display headlines clamp from about 64 px to 136 px, the largest proof numerals clamp from about 112 px to 240 px, chapter headings clamp from about 36 px to 56 px, and card titles clamp from about 24 px to 32 px. The content column is capped near 1360 px with fluid gutters clamping from 20 px to 64 px. Chapter vertical padding clamps from about 96 px to 224 px. Corner radii are small and consistent: 16 px for large sheets, 12 px for bars and panels, 8 px for small cards, 6 px for focus outlines.

A persistent frame motif runs down both edges of the viewport on wide screens: a vertical hairline at each gutter, small square markers at chapter seams, and a short ruler of tick marks centred on the right edge. These are decorative, pointer-transparent, and hidden below the wide breakpoint.

## §2 Header and navigation

The header is fixed, transparent over the hero, and gains the ink ground with a bottom hairline once the page scrolls. Left: the wordmark "Vantrel" in medium weight beside a small mint square. Centre-left: three text items — Services, Industries, Insights — each opening a large dropdown panel on hover or focus, plus two plain links, Case studies and About. Right: a pill call to action, "Book an intro call", filled mint with ink text, and a Menu button that appears on narrow screens.

The Services panel is a two-column sheet on the raised surface: a left column headed "Whole marketing" listing Fractional CMO and Outsourced marketing team, then "Strategy and foundations" listing Go-to-market strategy, Brand and positioning, Website, and Revenue operations; a right column headed "Channels" listing AI search optimisation, Lead generation with paid ads, Account-based marketing, Search optimisation, Demand generation, and Partner marketing, ending with an "All services" link. The Industries panel uses three grouped columns: software and digital services (software development, IT outsourcing, staff augmentation, design agencies, AI development, IT consulting, platform engineering, data engineering, cloud consulting, managed services), platform partners (CRM consultancies, ERP consulting, implementation partners), and software products (business software, cybersecurity, enterprise platforms, cloud providers), plus a deep-tech group (applied AI, industrial software, robotics, semiconductors, sensing, defence and aerospace, medical technology). The Insights panel is a short list: market reports for two coming years, Blog, and Podcast. Panel items are plain text rows; hovering one shifts its colour to mint and slides a small arrow in from the left.

On narrow screens the centre items collapse into a full-screen menu sheet: the same groups stacked as accordions, contact email hello@vantrel.example at the foot, and two generic social links labelled Professional network and Messaging channel. The Menu button label toggles to Close. A skip-to-content link is the first focusable element and appears on focus.

## §3 Hero

The hero fills the first viewport. Behind everything sits a full-bleed photographic placeholder labelled "Hero photograph — engineering team at work, dark grade", with a second foreground placeholder layer labelled "Foreground cut-out — subject silhouette" offset toward the right, and a soft glass panel layer that slightly blurs and darkens the lower-left quadrant. A small four-point star marker in mint floats near the upper right of the composition.

The headline is set in three stacked lines at display size: "Growth partner" / "for B2B technology" / "companies", each line masked and revealed word by word on load. Beneath it, a lead paragraph: "Marketing that gets measured in dollars. Senior marketers run all of it, or just the channel you need." Two actions follow: the mint pill "Book an intro call" and a text link with an underline that grows on hover, "See 22 client results".

A proof strip of four statistics anchors the bottom of the hero, separated by hairlines, each with a huge numeral and a two-line label: "$30M+ marketing-led revenue in client pipelines", "70+ B2B technology companies", "$2M in deals one client closed from AI-assistant recommendations", and "5.0 on the review platform, 14 reviews". Numerals count up once when the hero settles; the suffix symbols are set smaller and raised. As the visitor scrolls the first viewport height, the headline drifts up and fades to 20% opacity while the photograph layers translate down slightly and scale to 1.04, producing a slow parallax separation. On fine-pointer devices the photograph layers also lean a few pixels against pointer movement with a long, soft ease.

## §4 Client wordmark wall

Immediately below the hero, a chapter eyebrow reads "Clients" with the line "Twenty of our 70+ clients." Two horizontal marquee rows of client wordmarks scroll in opposite directions at a very slow, constant speed, edge-faded with a mask. Wordmarks are fictional company names set as plain text in varied weights and cases — for example Northbeam Systems, Kestrel Soft, Bluepeak, Ternion, Halloway, Fjordline Labs, Ostara, Pinecrest Digital, Veldt, Marrow & Co, Signalbay, Arcadia Works, Lowtide, Fernway, Cobalt Nine, Rookery, Halden, Mistral Works, Juniper Soft, and Tarnhelm. Each row's track is duplicated so the loop is seamless; hovering a row pauses it and raises the hovered name to full opacity while siblings dim. Under reduced motion the rows stop and wrap as a static flex list with duplicates hidden.

## §5 Positioning statement

A short chapter headed by the eyebrow "About Vantrel". One large statement paragraph, set at chapter-heading size with key phrases in mint: "We've spent years marketing to chief technology officers and founders, promoting complex engineering services for 70+ companies — software development, platform engineering, cybersecurity, data engineering and product design, and business software products." Words brighten one after another as the paragraph scrolls through the viewport, from tertiary opacity to full. A small square marker and a hairline close the chapter. No image, no button: the statement is the whole chapter.

## §6 Priced service index

Chapter heading: "Here's what we do, and where prices start." Below it a table-like index with two column headers, Service and Price, and eleven rows. Each row is a grid: service name at card-title size in the left columns, a two-sentence description in the middle, and the starting price right-aligned in tabular figures. Rows are separated by hairlines; hovering a row dims its siblings to about 38% opacity while the hovered row stays full, and a small thumbnail placeholder labelled with the service name scales in at the row's right edge on wide screens. A counter at the chapter foot reads "01 / 11" and updates to the row nearest the viewport centre as the visitor scrolls.

The eleven fictional rows: Go-to-market strategy — "Entering a new market or repositioning? Research, positioning and a plan your team can run from the first week." — €6,500. Fractional CMO — "A senior marketer joins your leadership team and owns the number: positioning, channel priorities, budget, hiring and a weekly operating cadence." — From €3,200/mo. Outsourced marketing team — "We assemble your whole marketing department: a senior marketer leading writers, media buyers, designers, developers, link builders and search specialists." — From €4,200/mo. Brand and positioning — "Why buyers pick you over the obvious alternative, found in won and lost deal interviews, then the brand and messaging every team uses." — From €4,500. Website — "Pages that tell technical buyers what you do and get them to book a call, designed and built by us or specified for your developers." — From €5,500. AI search optimisation — "Buyers ask AI assistants who to hire. We get you into those answers." — From €2,100/mo. Lead generation with paid ads — "Campaigns aimed at the accounts and roles you sell to, with offers and landing pages that book qualified sales calls." — From €1,100/mo. Account-based marketing — "We pick the target accounts with you, then run professional-network, email and ad plays to the people who decide." — From €2,200/mo. Search optimisation — "Commercial pages and content that rank for what your buyers search, reported against pipeline." — From €1,600/mo. Demand generation and thought leadership — "Founder-led content, professional-network presence, webinars and podcasts, so buyers know your name before they search." — From €1,600/mo. Revenue operations — "Pipeline fields and stages, lead scoring, the handoff to sales and attribution, so marketing and sales report the same numbers." — From €2,100/mo.

## §7 Team diagram chapter

Heading: "One team, led by senior marketers." The centrepiece is a diagram plate on the raised surface with corner tick marks. At its centre sits a labelled node, "Vantrel Intelligence — our internal knowledge system". Around it, a ring of senior marketers; around that, an outer ring of specialists: content writers, media buyers, designers, developers, link builders, search specialists. Thin connector lines link the rings, and small dots travel inward along them to suggest campaign data flowing to the centre. A caption under the plate explains the diagram in one sentence for visitors who cannot see it.

Beside or below the plate, body copy: "We usually run a company's full marketing with our Fractional CMO. Each of our marketers has at least five years in leadership roles at B2B technology companies. They manage the specialists who do the hands-on work. Data from every campaign — what works and what doesn't — gathers in Vantrel Intelligence, our internal knowledge system." A single statistic closes the chapter: "15+ people in our agency", set at proof-numeral size.

## §8 Case studies — whole marketing

Heading: "Pipeline first. Traffic after." with the subline "Six companies whose whole marketing we ran." Six case cards follow in a two-column editorial grid with staggered vertical offsets. Each card has a photographic placeholder labelled "Case image — client team or product", the client name at card-title size, a meta line (sector, engagement length, headcount), three result figures stacked with hairlines, and a two-sentence story. Card images settle from a slight overscale as they enter the viewport.

The six fictional cases: Northbeam Systems, software development company, 3 years, 77 employees — $10M inbound pipeline a year; $1M revenue a year; cost per qualified lead halved — "Our founder led their marketing as head of marketing, with a seven-person team. They came back for a second engagement." Under NDA, software development company, 3.5 years, 150 employees — $5.5M pipeline a year; 140 sales-qualified leads a year; $600K search revenue — "We ran the full marketing function. AI-assistant recommendations brought ten qualified leads a month on top of search." Kestrel Soft, software development company, 3 years, 50 employees — $1.8M inbound pipeline built from zero; 100% year-on-year qualified-lead growth; 207% traffic increase — "We rebuilt inbound from scratch and shipped 141 articles." Bluepeak, software development company, 3 years, 80 employees — 3 enterprise deals won; 28 sales-qualified leads; +1,413% organic traffic — "We built the marketing function: website, search, paid and AI search." Ternion, product design agency, 9 months, 49 employees — 2× as many clients year on year; 133% more qualified leads a month; 2.4× organic traffic — "We restructured the marketing team and shifted to lead-driving search." Halloway, B2B technology company, 1 year, 60 employees — 6 sales-qualified leads in year one; 75 leads in year one; first qualified pipeline — "We took over after an unsuccessful in-house run: strategy, paid funnels, AI search and professional-network plays."

Between the cards sits one oversized pull-quote at display size: "This was, without question, the best experience we've had working with a marketing team." — attributed to a fictional chief executive of a fictional client, name and role on one line, company on the next.

## §9 Results by channel

Heading: "Sixteen more results, by channel." Four channel groups, each with a group header row (channel name, result count, and a "See the service" link) and a list of compact result rows. Each row: client name, sector and engagement meta, one headline figure at large size, and a one-sentence explanation. Rows highlight on hover with a surface wash and a mint square marker.

AI search optimisation, 5 results: a platform consultancy closing $2M in deals attributed to AI-assistant recommendations; a small game studio closing one deal in a single month; a consultancy recommended for three of three commercial keywords; a design agency with 15× AI-assistant traffic growth after six months of zero results elsewhere; a platform-engineering firm reaching recommendations within one month. Lead generation with paid ads, 6 results: 104 sales appointments at a low cost per lead; a 28.88× return on ad spend; a fixed cost per qualified call from a custom AI-assistant funnel; two deals closed on modest spend; a customer acquisition cost with three signed clients; a low cost per booked intro call after repositioning. Account-based marketing, 2 results: four clients won in three months; three opportunities in two months from target accounts only. Search optimisation, 3 results: +500% qualified leads from organic search; 50+ organic leads from zero with 88 articles; 80% of service pages in the top five results. A closing link reads "All 22 case studies".

## §10 Review wall

This chapter inverts onto the warm paper ground with ink text. Heading: "What 14 clients wrote on the review platform." A score block shows "5.0" at the largest numeral size with the label "Average across 14 reviews" and a "Read them on the review platform" link. Around it, a masonry-like wall of short review quotes, each with a fictional reviewer name, role, and company: praise for operating like an internal senior marketer, for deep specialisation in software companies, for practical rather than theoretical AI search, for monthly organic growth, for exemplary project management, for a clear strategy and unique value proposition, for traffic growth and domain-rating improvement, for consistent quality, for combining strategic vision with hands-on execution, for combined lead-generation channels, for focus on results, and for structure, execution, and initiative. One review is attributed to "Name withheld, content manager". Quotes are set at lead size with generous leading; the wall is static, no carousel.

## §11 Industries index

Heading: "You don't have to explain tech to us." with the subline "We learn your product, buyers and sales process in detail, then make the case to the engineers and executives who sign." Six numbered industry rows follow, each with a two-digit index, a category line, a short name, a two-sentence description, and up to three tag chips. Rows expand slightly on hover, revealing the chips if hidden.

01 — Design, software development, managed services — Digital services: "Most of our clients work here: software houses, design studios, platform partners. Search, AI search, paid ads and account-based plays aimed at the technology chiefs and founders who hire them." Chips: Design agencies, Software development, Managed services. 02 — Healthcare software, medical technology, biotech — Healthtech: "Account-based work opened three opportunities in two months for one client. We reach clinicians, lab directors and procurement." 03 — Fintech software and services — Fintech: "Compliant, credible demand generation for regulated financial products and the software companies that build them." 04 — Logistics and supply-chain technology — Logistics: "We reach the operations, supply-chain and IT leaders who choose new platforms and the partners who build them." 05 — Industrial and manufacturing software — Manufacturing: "Return-led positioning, search, AI search and account-based plays aimed at plant leaders, IT and operations teams and the executives who approve capital." 06 — Applied AI, robotics, semiconductors — Deeptech: "Proof content, account-based plays, search and AI search for the engineers and technical executives who check every claim."

## §12 Contact chapter and footer

Heading: "Let's talk?" A founder block pairs a portrait placeholder labelled "Portrait — founder, studio light" with a name, role, and biography: "Your first call is with our founder. He has spent ten years in B2B marketing, reaching technology chiefs, information chiefs, chief executives and founders for companies in software development, platform engineering, cybersecurity, data engineering, product design and business software." A mint pill reads "Book a 30-minute intro call" with the note "Pick a time in the founder's calendar." Beside it, "Prefer email?" with the address hello@vantrel.example, then a short form introduced by "Or write — a few lines are enough. We'll reply by email." Fields: Name, Work email, Company, Message, plus a hidden honeypot field labelled Website that is never shown. A checkbox: "I agree to receive occasional marketing updates. I can unsubscribe at any time." A privacy line explains data processing and links to a Privacy policy page label. The submit button reads "Send message"; on submit it validates inline, shows a brief error shake-free message under any empty required field, and replaces the form with a thank-you note. Nothing is transmitted.

The footer repeats the wordmark, the email address, three generic social links (Professional network, Messaging channel, Video channel), and legal links: Legal notice, Privacy policy, Cookie policy, Terms of use, Cookie settings. A location line reads "Valencia, Spain", followed by a copyright line with the current year, a fictional company registration line, and a fictional street address. A final credit line reads "Made by Vantrel with an AI pair programmer." The footer is separated from the contact chapter by a hairline and a seam cross marker at each frame edge.

## §8A Motion Table

One easing family governs almost everything: a strong ease-out, cubic-bezier(0.16, 1, 0.3, 1), for entrances and hovers; a symmetric ease-in-out, cubic-bezier(0.87, 0, 0.13, 1), reserved for large surface movements such as the mobile menu and page-jump veil. Three duration tokens recur: 240 ms for micro-interactions, 400 ms for medium transitions, and 800 ms for entrances. Scroll-driven effects are linear and tied to scroll position, not time. Loader and consent-banner animation is excluded from this table and is not rebuilt.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load | Header row | Fades in while rising 12 px into place | 700 ms | ease-out, 250 ms delay |
| Page load | Hero headline words | Each word unblurs from a 24 px blur, fades in, and rises 0.06 em, staggered per line | 1300 ms | ease-out, delays 250 / 350 / 450 ms |
| Page load | Hero photograph scene | Settles from 50% opacity, 16 px blur, and 1.04 scale to sharp and full size | 1300 ms | ease-out, no delay |
| Page load | Hero foreground layer | Lifts 28 px with a 16 px blur clearing to sharp | 1300 ms | ease-out, no delay |
| Page load | Hero lead, actions, proof strip | Rise 16 px and fade in, staggered | 700 ms | ease-out, delays 550 / 650 / 750 ms |
| Page load | Frame edge lines | Scale vertically from 0 to full height, transform origin at top | 800 ms | ease-out, delays 350 / 450 ms |
| Scroll, first viewport | Hero headline | Drifts up 22 svh and fades to 20% opacity, scrubbed by scroll position over 0–100 svh | scroll-driven | linear |
| Scroll, first viewport | Hero photograph layers | Translate down 8 svh and scale to 1.04, scrubbed over 0–100 svh | scroll-driven | linear |
| Pointer move (fine pointer, wide) | Hero photograph layers | Lean against the pointer by up to about 20 px horizontally and 14 px vertically | 1200 ms | ease-out |
| Scroll into view | Chapter blocks, cards, rows (reveal) | Rise 16 px and fade in; grouped children stagger | 800 ms | ease-out, delays 0 / 80 / 160 ms |
| Scroll into view | Case-study images | Settle from 1.08 scale to 1, scrubbed as the image crosses the viewport | scroll-driven | linear, view timeline |
| Scroll into view | Founder portrait | Settles from 1.22 scale to 1.18, scrubbed on entry | scroll-driven | linear, view timeline |
| Continuous | Client wordmark rows | Tracks translate −50% and loop seamlessly; the two rows run opposite directions | 190000 ms and 210000 ms per loop | linear, infinite |
| Hover / focus | Links, nav items, buttons | Colour, background, border, and opacity shift; buttons scale slightly | 240 ms | ease-out |
| Hover | Underlined text links | Underline grows via background-size from 0 to full width | 400 ms | ease-out |
| Hover | Service index rows | Sibling rows dim to about 38% opacity; hovered row thumbnail scales in | 240 ms dim; 800 ms thumbnail scale | ease-out |
| Hover | Wordmark row | Row pauses; hovered name to full opacity, siblings dim | 240 ms | ease-out |
| Click | Mobile menu open / close | Sheet fades and translates; close is slightly faster than open | 400 ms open, 300 ms close | ease-in-out |
| Click | Dropdown panels | Panel fades in with a small rise; items stagger | 240 ms | ease-out |
| Anchor jump | Page veil | Full-screen ink veil fades in before the jump and out after landing | 240 ms in, 400 ms out | ease-in-out in, ease-out out |
| Form error | Error message | Fades in dropping 4 px into place under the field | 240 ms | ease-out |
| Scroll | Positioning statement words | Words brighten sequentially from tertiary to full opacity | not recorded | not recorded |
| Scroll | Service index counter | Counter updates to the row nearest viewport centre | not recorded | not recorded |
| Continuous | Diagram data dots | Dots travel inward along connector lines toward the centre node | not recorded | not recorded |
| Load | Proof numerals | Count up to their final values once | not recorded | not recorded |

Reduced motion: every entrance above resolves instantly to its final state, marquees become static wrapped lists, scroll-scrubbed parallax and image settles are disabled, and hover transitions shorten to none. Content is never left hidden waiting for an animation that will not run.

## Responsive

Three main breakpoints structure the page: wide at 1100 px and above, medium from 900 px, and narrow below 700 px, with a further small-phone adjustment below 600 px. These widths were read from the stylesheet; intermediate widths between breakpoints were not separately verified, so treat behaviour between them as fluid interpolation of the clamp-based type and gutters rather than distinct layouts.

At wide widths the frame rails, ruler ticks, and seam crosses are visible, the service index uses its full multi-column grid with hover thumbnails, case cards sit in two staggered columns, and the diagram plate and its copy sit side by side. The hero headline uses the largest display clamp and the proof strip is a single row of four.

At medium widths the header keeps its centre navigation but tightens, the proof strip wraps to two by two, case cards remain two columns with reduced stagger, and the review wall drops a column. Scroll-scrubbed hero parallax and pointer lean only apply at 900 px and above with no reduced-motion preference; below that the hero is static after its entrance.

At narrow widths the centre navigation is replaced by the Menu button and full-screen sheet, dropdown panels become accordions inside that sheet, the service index stacks name, description, and price per row with the counter hidden, case cards and channel rows become a single column, the diagram stacks above its copy with rings scaled to fit, the founder block stacks portrait above biography, and the form fields go full width. The hero headline wraps to more lines at the small end of its clamp and the proof strip becomes a two-column grid. Marquee rows keep scrolling but with smaller wordmarks. Touch targets remain at least 44 px and no horizontal scrolling occurs at 390 px wide.

## What does not exist

- No additional pages: service, industry, case-study, blog, podcast, and legal destinations are labels and menu items only; nothing navigates away from the homepage.
- No cookie or consent banner, preferences dialog, or tracking notice of any kind.
- No chat widget, live-help bubble, newsletter popup, exit-intent modal, or sticky bottom bar.
- No real photography, video, logos, or icon fonts; every visual is a labelled placeholder box, text wordmark, hairline, square marker, or simple geometric diagram.
- No search, filtering, sorting, pagination, or load-more control; the full index is present on first render.
- No pricing calculator, currency switcher, or checkout; prices are static text.
- No account, login, dashboard, or personalisation.
- No form backend: submission validates locally and shows a thank-you state; nothing is sent or stored.
- No carousel or slider anywhere, including the review wall and case studies.
- No sound, autoplay media, or background music.

## Build

Build a single self-contained page with semantic landmarks: header, main with one section per chapter in the order specified, and footer. Use CSS custom properties for the seven palette values, the three duration tokens (240 ms, 400 ms, 800 ms), and the two easings, so motion stays consistent. Fluid type and spacing use clamp throughout; the content column caps near 1360 px.

Implement reveals with an intersection observer that adds an in-view class once per element; elements start visible in markup and are only pre-hidden when scripting is active and the viewport is at least 900 px wide, so no-script and narrow visits never see blank chapters. Stagger groups use per-child delay classes of 0, 80, and 160 ms. Hero entrances run on load with the delays in the motion table. Scroll-scrubbed effects use scroll-driven animation timelines where supported, with a scripting fallback that maps scroll progress to transform and opacity, and a static final state where neither is available. Marquees duplicate their track content once, mark duplicates hidden from assistive technology, pause on hover and focus-within, and stop entirely under reduced motion. The service counter observes which row crosses the viewport centre. Dropdown panels open on hover and on focus-within, close on escape, and return focus to their trigger. The mobile menu traps focus while open and restores it on close. The form validates required fields and email shape on submit, announces errors politely, and swaps to a thank-you message without any network request. Placeholder boxes keep their aspect ratios at every width so layout never shifts as chapters reveal.

## Verify

- Header: wordmark, three dropdown triggers, two links, mint call to action; dropdowns open by hover, keyboard focus, and escape-close correctly; mobile menu opens, traps focus, and closes.
- Hero: headline reveals word by word, photograph layers settle and unblur, proof numerals reach their final values, and scrolling one viewport fades and drifts the headline while layers parallax.
- Wordmark wall: both rows loop seamlessly in opposite directions, pause on hover, and become a static wrapped list under reduced motion.
- Positioning statement brightens word by word on scroll and is fully legible with scripting disabled.
- Service index: eleven rows with prices, sibling dimming on hover, counter tracking the centred row on wide screens, stacked rows on narrow screens.
- Diagram: centre node, two rings, labelled specialists, caption present, dots travelling inward, static under reduced motion.
- Case studies: six cards with meta, three figures each, image settle on entry, pull-quote present.
- Channel results: four groups with counts 5, 6, 2, and 3, closing link present.
- Review wall: paper ground, 5.0 score block, twelve quotes with attributions, no carousel controls.
- Industries: six numbered rows with chips; contact chapter: founder block, working local validation, thank-you state, no network request; footer legal labels and credit line present.
- Motion audit: every animated element matches a row of the motion table; no duration or easing outside the table appears; reduced-motion visit shows a complete static page.
- Responsive audit at 1440 px, 900 px, 700 px, and 390 px: no horizontal scroll, no overlapping text, targets at least 44 px, frame rails only on wide screens.
- Content audit: every name, company, figure, and price is fictional; the only email addresses use the .example suffix; no real platform or publication is named; no consent banner exists.
