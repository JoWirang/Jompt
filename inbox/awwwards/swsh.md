---
title: Framely Live
sourceUrl: https://www.joinswsh.com/
siteType: Tech & SaaS
author: agot
tags: fan engagement, live events, photo albums, saas, farewell
---

# Framely Live

## Role

You are a senior front-end engineer and motion designer reproducing a marketing site for a fan-engagement platform for live events. You match layout, colour, typography, page structure, interaction states, and measured animation timing, while every brand, person, customer, price, place, and sentence is fictional placeholder content from this specification.

## Goal

Build a multi-page marketing site for a fictional platform that collects event photos and videos into shared albums, uses face matching so attendees automatically receive the photos they appear in, and gives event teams audience data, customer-relationship tools, and social-media tracking. The defining fact of the site is that the product is closing: a farewell banner sits above the header, the lead news item is a farewell letter, and the closing and data-export dates are stated plainly. Never present the product as growing or open-ended. Pages required: home, pricing, three product pages, about, case studies with one detail page, news with a farewell article, privacy policy, and terms of use.

## Rules

- Exactly one `h1` per page, using the headings specified for each page.
- The farewell banner appears on the home page above the navigation and the farewell article is the first news item. Closing date: 18 December 2027. Platform remains available until 11 January 2028 for data export.
- Every photograph, phone mockup, logo, portrait, and video is a labelled placeholder box. Never hotlink a real image and never reproduce a real person's likeness or a real customer logo.
- Customer names, artist names, festivals, publications, team members, and statistics are the fictional ones in this specification. Do not invent extra customers, funding, or awards.
- Prices are written in words, for example "100 US dollars per month", never with a currency symbol or code.
- Email addresses and outbound links use reserved example addresses such as `contact@framelylive.example` inside link text or an `href` value, never as the final token of a sentence. No real telephone number or postal address anywhere; legal pages use a fictional address line.
- There is no shop, cart, checkout, search, or cookie banner. A log-in pill exists in the header but its destination is out of scope; link it to a reserved example address.
- Booking a demo opens a fictional scheduling page in a new tab showing a 30-minute call; no real booking is made.
- Animation values come from the motion table in section 8A. Rows marked "not recorded" must not be given invented durations.
- The home-page footer link columns exist in the document but are hard to reach visually because the closing collage stays in view; on pricing and article pages the footer is fully visible. Keep the footer in normal flow on every page.

## Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet:

- Signal red-orange: `#ee421b` — page-transition wipe, accents, highlights
- Warm peach: `#ffb78a` — soft accent fills
- Deep brown-black: `#2d0800` — dark text on warm fills
- Near-black background: `#040404` and panel black `#101010`
- Off-white: `#fafafa` — primary text on dark sections
- Mid greys: `#a5a5a5`, `#707070`, `#dedede`, `#ededed`, `#efefef`, `#cacfd8`
- Muted sage: `#bcc7a3` with deep sage `#444b32` — secondary section tints

The design is dark-first: black hero and closing sections, off-white text, one red-orange accent, and an orange log-in pill in the header. Light sections use `#fafafa` with `#101010` text. Do not add gradients as decoration; colour fields are flat.

Type: a grotesque sans in the style of "Gerstner Programm" for headings and body, with a mono in the style of "Diatype Mono" for eyebrows, labels, statistics, and footer column headings. Fall back to Helvetica Neue, Arial, sans-serif and a standard monospace stack. Headings are tight, large, and sentence case except navigation and eyebrows, which are uppercase mono at 12px to 13px with 0.08em tracking. Hero headline is fluid display type across two lines, first line grey `#a5a5a5`, second line off-white `#fafafa`. Body copy is 16px to 18px with 1.5 line height. Statistic numerals are mono, 20px to 28px.

Layout: full-bleed sections, content column maximum near 1440px, 24px mobile padding and 48px desktop padding. Cards have 16px to 24px radius. Pills are fully rounded. Section spacing is 96px to 160px on desktop.

## §2 Header, banner, and page transitions

Farewell banner: a slim bar above the header reading "A farewell to Framely Live." with a "Read more" link to the farewell article.

Header: wordmark "Framely Live" at left. Navigation items "PRODUCTS", "SOLUTIONS", and "RESOURCES", each opening a large dropdown panel; "BOOK DEMO" as a text link; "LOG IN" as an orange pill at right. The products panel contains three cards — Events, Social, and Studio — each with a one-line description, plus an "EXPLORE MORE" group (News, Product updates, Download mobile app) and a "COMPANY" group (FAQs, Careers, Developers). Escape closes an open panel. Hovering the demo and log-in controls produces no clearly visible change; keep their transitions subtle and measured.

First load shows a solid black screen briefly before the hero renders; its duration is not recorded, so keep it under one second and never block content behind it. Internal navigation uses a solid red `#ee421b` wipe across the viewport before the next page appears; timing is not recorded. A first click on an off-screen footer link may only scroll and trigger the wipe, with navigation completing on a second click or after a short wait; do not deliberately reproduce that fault — normal links must navigate on first click, with the wipe as decoration only.

Nav link motion: an underline pseudo-element transitions `transform` over 300ms and `opacity` over 150ms, both `cubic-bezier(0.77, 0, 0.175, 1)`. Link colour transitions over 150ms with the same curve. The skip link transitions `transform` over 150ms with the same curve and must be visible on keyboard focus.

## §3 Home hero

The single `h1` is "Fan engagement for live events", set as "Fan engagement" in grey above "for live events" in off-white. One primary button: "BOOK DEMO". Behind and around the headline is a collage of labelled event-photo placeholders and a phone mockup placeholder showing a shared album. Small visual labels inside the collage read "781 MEMBERS", "14K COMMENTS", "125K VIEWS", "LIVE MUSIC", "Thank you so much for joining us last night! Below are some images from the runway and the front row.", and "9,412 COMMENTS". These labels are decorative collage text, not data claims.

The settled hero is completely static: a pixel comparison over about 2.8s found zero changed pixels. No looping video, no drifting collage at rest. Motion happens on scroll: as the visitor scrolls, the collage recomposes and the two headline lines split apart around a central stage-photo placeholder, then sections fade and slide in. That scroll choreography is script-driven and its timing is not recorded; implement it as scroll-linked transforms tied to scroll position rather than timed animations, and disable it under reduced motion.

Trusted-by strip: eyebrow "TRUSTED BY TEAMS AT" above a logo marquee of six fictional wordmark placeholders: Northline Media, Harbour Live, Universal Stage, Rolling Fields, Electric Meadow, and Night Assembly. The marquee track animates linearly over 30000ms, infinite. Pause it on hover and under reduced motion.

## §4 Home results carousel

Eyebrow "RESULTS". Heading: "The world's largest brands use Framely Live to increase event ROI". Copy: "Framely Live albums collect fan content and data to grow the audience for any live event." Link: "EXPLORE ALL".

A horizontal card carousel with Previous and Next controls. Previous is disabled at the start. Next advances one card; the state does not persist after scrolling away and back. Six fictional cards, each a photo placeholder with a name and two mono statistics:

- Marina Vale — 16k VIEWS, 11k UGC
- Northline Media — 13k PHOTOS, 52% AUTO-TAGGED
- Electric Meadow Desert City — 24k VIEWS, 6.8k UGC
- Five Seconds of June — 136k VIEWS, 15k UGC
- Helena Duffield — 39k VIEWS, 13k UGC
- Breakwater Music Festival — 18k VIEWS, 6.7k UGC

Card motion: card background scale transitions over 300ms `cubic-bezier(0.77, 0, 0.175, 1)` on hover; card image and cover zoom `transform` over 600ms with the same curve; card title colour over 300ms with the same curve. Carousel slide timing itself is not recorded.

## §5 Home industries and product sections

Eyebrow: "Industries Framely Live grows". Heading: "All events are growing with Framely Live". Copy: "Whatever the event, Framely Live is the central content hub for your team." Link: "GET STARTED". Nine industry buttons: Popups, Networking, Sports, Greek Life, Festivals, Artists, Fitness, Brands, Corporate. Selecting one highlights it in white and swaps the section background to a matching labelled photo placeholder; selecting Festivals shows a festival concert placeholder. Background swap timing is not recorded.

Product section one: heading "Collect, organize, and share UGC"; link "EXPLORE FRAMELY EVENTS"; three feature links: "AI Filtering and Tagging", "Analytics & Insights", "AI Auto Clipping". No body paragraph.

Product section two: heading "Social media tracking for live events"; copy: "Measure social media ROI on Framely Live. Track photo-sharing and short-video campaigns in one place, review post performance, and export the results your team needs."; link "EXPLORE FRAMELY SOCIAL".

Product section three: heading "Custom solutions and dedicated support for enterprise"; link "LEARN MORE". No body paragraph.

Step rows on product pages transition `height` over 600ms `cubic-bezier(0.77, 0, 0.175, 1)`. List labels fade `opacity` over 300ms with the same curve. A blurb entrance animation runs 300ms with the same curve, fill mode both. Flip-word characters, where used in headings, transition `transform` over 700ms with a 20-stop linear easing recorded in full in the motion table, and a colour cycle over 300ms `cubic-bezier(0.77, 0, 0.175, 1)` on hover and focus-visible.

## §6 Home case studies, news, FAQ, closing

Eyebrow "CASE STUDIES". Heading: "Trusted by world class brands and events". Copy: "The biggest artists, festivals, brands, sports teams, and companies in the world are live on Framely Live." Link: "ALL CASE STUDIES". Three cards: "Electric Meadow Desert City is centralizing community for North America's largest dance festival"; "Five Seconds of June Everyone's a Star! World Tour album live on Framely Live"; "Helena Duffield official fan album live on Framely Live". Each card ends with "READ FULL CASE STUDY". Below: "Read all customer stories" and "READ MORE".

Eyebrow "NEWS". Heading: "Latest news and updates". Six cards: "A farewell to Framely Live" tagged UPDATES; "Northbridge Business Journal lists Framely Live in weekly fundraising news"; "Stage Weekly: Framely Live closes 4 million US dollars seed in Music Industry Moves"; "The Fourth Quarter: Framely Live in this week in sports business"; "SportLedger: Framely Live raises 4 million US dollars seed for fan engagement at live events"; "Music Ally Weekly: live-focused superfans startup Framely Live raises 4 million US dollars". The farewell card is always first.

Eyebrow "FAQ". Heading: "Frequently Asked Questions". A single-open accordion with six questions; opening one closes the previous; all start closed, including after reload at a restored scroll position:

- "What is Framely Live?" — "Framely Live is the fastest way to capture, find, and share event photos. Fans join an album in seconds and automatically receive every photo they appear in."
- "How fast can fans get their photos?" — "In real time. As photos are uploaded, Framely Live matches and delivers them to the right person within seconds, with no manual sorting or waiting."
- "How much does Framely Live cost?" — "Pricing scales with your event. Contact us and we will build a quote around your audience size and the features you need."
- "Who owns the photos and data?" — "You do. Framely Live stores your content securely and never sells it. You stay in control of who can view and download every photo."
- "What does Framely Live integrate with?" — "Framely Live connects with the tools event teams already use, from ticketing and CRM platforms to the social channels where fans share."
- "How do I get started?" — "Create an album, share the join link or QR code, and invite your audience. Contact us and our team will help launch your first event."

Accordion motion: item `margin-top` 300ms, eyebrow `color` 300ms, reveal `grid-template-rows` 300ms and `opacity` 300ms, all `cubic-bezier(0.77, 0, 0.175, 1)`.

Closing: heading "Grow with Framely Live" above a large collage and oversized wordmark placeholder that fills the final viewport. The footer follows in the document.

Footer columns: PRODUCTS — Pricing, Product updates, Framely Events, Framely Social, Framely Studio; SOLUTIONS — Fan engagement, Collect UGC, Fan data & CRM, Social Tracking, Developers; RESOURCES — News, Case studies, Resource hub, Download; COMPANY — About, Careers, FAQ, Brand Guidelines, Framely Live microblog, Framely Live professional network, Framely Live photo profile, Framely Live short-video profile, Get Framely Live on Mobile Store A, Download Framely Live on Mobile Store B. Then "Privacy Policy", "Terms & Conditions", and "© 2027 Somewhere Nearby Inc." Social and app links point to reserved example addresses. The FAQ footer link returns to the home-page FAQ anchor; it is not a separate page.

## §7 Pricing page

Title pattern: "Pricing". Single `h1`: "Share memories for every occasion". Eyebrow: "Pricing for every event". Two audience tabs: "Consumer" and "Business". A billing toggle "MONTHLY" / "YEARLY".

Plans, monthly billing: Consumer Free — 0 US dollars per month, 0 US dollars per year. Starter — 100 US dollars per month, 960 US dollars per year. Growth — 250 US dollars per month, 2400 US dollars per year. Enterprise — Contact Us. Yearly toggle strikes through the monthly figure and shows Starter at 80 US dollars per month and Growth at 200 US dollars per month, each labelled "SAVING 20%". Add-ons: CRM — 25 US dollars per month on Starter; Clipping — 50 US dollars per month on Starter.

Estimator block: "Estimate your plan" with two sliders defaulting to 500 attendees and 12 events per year, and the line "We recommend Starter" with "100 US dollars per month". Slider interaction timing is not recorded; update the recommendation text instantly on input.

Comparison table limits: Albums 1 / 3 / 5 / Custom; Participants 50 / 500 / 2000 / 10000+; Media Unlimited on every plan. Closing heading: "Everything you need to host events people remember". Help line: "Need help? Get in touch with the team." The footer is fully visible on this page.

## §8 Product, about, case-study, and news pages

Events page: `h1` "Collect, organize, and share UGC". Subcopy: "The world's biggest festivals, biggest artists, popular sports teams, and companies are all live on Framely Live." Statistic: "1.1M+ photos". Step tabs: "1 Capture & Create", "2 Grow Brand", "3 Collect Analytics". Feature headings: "Real-time AI filtering", "AI Auto Clipping", "Fan Albums". The home case-study and news sections repeat, followed by FAQ and "Grow with Framely Live".

Social page: `h1` "Social media tracking for live events". Steps: "1 Define the campaign", "2 See what traveled", "3 Build the readout". Feature headings: "Unified brand tracking", "Post performance", "Exportable reports". Then news, FAQ, and closing.

Studio page: `h1` "A Framely Live team, fully dedicated to your campaign". Subcopy: "Studio extends Framely Live around the way your team works, bringing hands-on support for the unique priorities and challenges of each campaign." Sections: "A focused report every week", "We run the day-to-day", "Creative support for your campaign".

About page: `h1` "Built for the moments after the moment". Subcopy: "Framely Live brings fan photos and videos into shared albums that can be revisited and searched, organized, and studied by teams." Trusted-by strip repeats the six fictional wordmarks. Story line: "After raising a 4 million US dollars seed round in June 2027, we have raised nearly 7 million US dollars to date." Team grid with portrait placeholders: Wren Chong (Chief Operating Officer), Alexandra Debray (Chief Executive Officer), Nathan Ahnfeld (Chief Technology Officer), Aidan Swann (Account Executive), Anna Cucia (Content Lead), Kyrylo Orlovsky (Design Engineer). Team card motion: name colour 300ms, card background scale 300ms, image zoom 600ms, all `cubic-bezier(0.77, 0, 0.175, 1)`.

Case studies index: `h1` "Customer stories". Eight stories: Electric Meadow Desert City; Five Seconds of June; Helena Duffield; Breakwater Music Festival; Marina Vale; Northline Media; Orchard Trio; Fan Album.

Case-study detail: `h1` "Electric Meadow Desert City Official Fan Album". Heading: "Centralizing community for the largest dance festival in North America." Statistics: "24k VIEWS", "6.8k UGC". Button: "VIEW ALBUM". Intro: "Fans instantly found photos of themselves after Electric Meadow Desert City using Framely Live face matching, and the team collected audience data from every shared album."

News index: `h1` "Latest news and updates". Count line: "18 ARTICLES". First item is the farewell article; the remaining seventeen are external press links about the seed round, each pointing to a reserved example address.

Farewell article: `h1` "A farewell to Framely Live". Date line "NOVEMBER 25, 2027", tag "UPDATES". Letter opening: "After three amazing years, Framely Live is closing its doors. Over the past three years, hundreds of thousands of you shared countless memories with us." Closing answers, as an accordion that can be fully opened: "Framely Live is closing December 18th, 2027. The platform will continue to be available until January 11th, 2028 to ensure you have time to export your data."; "Log in to Framely Live. At the top of the homepage there is an option to download all content. You can also download content by album: open an album, open the more menu, and choose Download all content."; "Send us an email and a member of the team will get back to you as soon as we can." with the fictional contact address as plain text beside that sentence. Include a labelled video placeholder captioned "How to Download All Content from Framely Live"; it does not autoplay. The footer is fully visible on this page.

Legal pages: Privacy Policy `h1` "Privacy Policy", "Last Updated: June 04, 2027", operator line naming the fictional company, fictional contact and policy email addresses, and a fictional postal address line. Sections 1 to 10: Information We Collect; How We Use Your Information; How We Share Your Information; Your Rights and Choices; Data Security; Data Retention; Children's Privacy; International Data Transfers; Changes to This Privacy Policy; Contact Us. Terms of Use `h1` "Terms of Use", "Last Updated: January 21, 2027", sections 1 to 16, including the line "The Services are currently free, but we reserve the right to charge for certain or all Services in the future." No real telephone number, street address, or representative firm appears anywhere.

Demo booking: "BOOK DEMO" opens a new tab with a fictional scheduling page: heading "Framely Live Call", host "Aidan Swann", "30 min", "Web conferencing details provided upon confirmation.", and a December 2027 calendar where only the 10th, 11th, and 12th show times and every other December date reads "No times available". Selecting nothing and booking nothing must remain possible; the page is a visual replica only.

## §8A Motion Table

Source labels: CSS measured means read from the stylesheet; JS literal means a timing value found in script bundles but not mapped to a named element; live means observed visually; not recorded means no trustworthy timing exists. The dominant easing is `cubic-bezier(0.77, 0, 0.175, 1)`, used by 43 measured declarations. Measured durations cluster at 100ms, 150ms, 300ms, 600ms, 700ms, 1200ms, and 30000ms, with 30ms delays on six declarations.

| # | Movement | Trigger | Element and property | From → to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|---|
| 1 | Logo marquee | Page load, continuous | Marquee track, transform | start → one full loop width | 30000ms, infinite | linear | CSS measured |
| 2 | Flip-word colour cycle | Hover / focus-visible | Flip characters, colour | off-white → accent cycle | 300ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 3 | Flip-word character transform | Hover / word change | Flip characters, transform | offset → resting | 700ms | linear(0, .0758, .2475, .4502, .6426, .8024, .9213, 1.0004, 1.0456, 1.0652, 1.0673, 1.0592, 1.0464, 1.0326, 1.0202, 1.0102, 1.0031, .9986, 1, 1) | CSS measured |
| 4 | Blurb entrance | Section reveal | Blurb copy, opacity and offset | hidden → shown | 300ms, fill both | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 5 | Nav link underline | Hover / focus | Link pseudo-element, transform and opacity | scaled 0 → scaled 1 | 300ms / 150ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 6 | Link colour | Hover / focus | Link, color | off-white → accent | 150ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 7 | Mobile menu glyph swap | Menu toggle | Toggle and close glyphs, opacity and transform | menu → close | 150ms each | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 8 | Call-to-action bar fill | Hover | Bar pseudo-element, scale | 0 → 1 | 300ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 9 | FAQ item spacing | Accordion toggle | Item, margin-top | closed spacing → open spacing | 300ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured; all six opened live |
| 10 | FAQ eyebrow colour | Accordion toggle | Eyebrow, color | grey → accent | 300ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 11 | FAQ reveal | Accordion toggle | Reveal region, grid-template-rows and opacity | 0fr/0 → 1fr/1 | 300ms each | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 12 | Progress track width | Progress change | Track, width | current → target | 150ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 13 | Card background scale | Hover | Card pseudo-element, scale | 0.98 → 1 | 300ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 14 | Button icon state | Hover / active | Button custom property and pseudo-element scale | idle → active | 600ms / 300ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 15 | Card image zoom | Hover | Card image inner, cover, media image, team image, transform | scale 1 → scale 1.05 | 600ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 16 | Card title colour | Hover | Title, color | off-white → accent | 300ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 17 | Icon button state | Hover / active | Icon button custom property | idle → active | 600ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 18 | Backdrop fade | Overlay open | Backdrop, opacity | 0 → 1 | 1200ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 19 | Animated poster fade | Poster becomes live | Poster, opacity | 0 → 1 | 600ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 20 | Step row height | Step tab change | Step, height | collapsed → expanded | 600ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 21 | List label fade | List state change | Label, opacity | 0.4 → 1 | 300ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 22 | Sheet fade | Sheet open | Sheet and children, opacity | 0 → 1 | 300ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 23 | Thumbnail move | Thumbnail state change | Thumbnail, transform | offset → resting | 300ms | cubic-bezier(0.32, 0.72, 0, 1) | CSS measured; only non-dominant curve |
| 24 | Bubble show | Hover / focus | Bubble, opacity and visibility | hidden → visible | 150ms each | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 25 | Skip link reveal | Keyboard focus | Skip link, transform | off-screen → on-screen | 150ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 26 | Focus border | Focus | Field wrapper, border-color | grey → accent | 100ms | not recorded | CSS measured |
| 27 | Script-driven entrances | Scroll / state change | Unmapped elements | varies | 300ms, 450ms, 600ms, 800ms, 1000ms values found; stagger value 120 found with unit not recorded | cubic-bezier(0.4, 0, 0.1, 1) and cubic-bezier(0.25, 0.1, 0.35, 1) found | JS literal, unmapped |
| 28 | Spring interactions | Pointer / state change | Unmapped elements | varies | stiffness 100 with damping 10; stiffness 500, 550; damping 0, 2, 25 found | spring | JS literal, unmapped |
| 29 | Hero collage recomposition | Scroll | Collage and headline lines, transform | composed → split around stage photo | not recorded | not recorded | Live, scroll-linked |
| 30 | Section fade and slide | Scroll into view | Sections, opacity and transform | hidden offset → shown | not recorded | not recorded | Live |
| 31 | First-load black screen | Page load | Full-viewport black layer | black → hero | not recorded | not recorded | Live |
| 32 | Red page-transition wipe | Internal navigation | Full-viewport red layer `#ee421b` | off-screen → covering → off-screen | not recorded | not recorded | Live |
| 33 | Carousel advance | Next click | Card track | card set → next card | not recorded | not recorded | Live; Previous disabled at start |
| 34 | Industry background swap | Industry button click | Section background placeholder | previous → selected industry | not recorded | not recorded | Live |
| 35 | Pricing toggle figures | Monthly/yearly toggle | Price text and saving label | monthly figures → yearly figures with strikethrough | not recorded | not recorded | Live |
| 36 | Dropdown panels | Nav item click | Panel | hidden → visible; Escape closes | not recorded | not recorded | Live |

Scroll behaviour: heavy scroll-driven animation on the home page — collage recomposition, headline split, section entrances — with a static settled hero and a closing collage that holds the final viewport. Reload restores scroll position with FAQ items closed again.

Likely implementation: CSS transitions for component states plus a script animation library for scroll-linked and spring motion; the script literals include spring stiffness and damping pairs and bezier arrays consistent with a motion library. A free alternative is the Web Animations API for timed entrances plus scroll-linked transforms computed from scroll position, keeping every measured duration and curve. Do not replace the 20-stop linear easing with a generic ease; reproduce it exactly.

Reduced motion: under `prefers-reduced-motion: reduce`, remove transitions on links, progress track, buttons, icon buttons, and list labels; disable the blurb entrance animation; force all remaining transition and animation durations to 0.01ms with a single iteration and automatic scroll behaviour. The marquee stops, the hero collage stays composed, and the red wipe is skipped.

## Responsive

Desktop reference viewport is 1920×959. No mobile viewport was measured, so apply these rules from the layout system: at 390px wide the header keeps wordmark, demo link, log-in pill, and a menu toggle whose glyph swap uses the 150ms transitions in the motion table; dropdown panels become full-width sheets. Hero headline wraps to three lines maximum, collage placeholders stack behind it without covering the button, and the marquee keeps its 30000ms loop. Carousel shows one card with the next card peeking 24px. Industry buttons wrap into a scrollable row. Pricing plans stack, the comparison table scrolls horizontally inside its own region only, and sliders stay full width. FAQ, news, and case-study grids become single column. Tap targets are at least 44px tall and body text at least 16px. No page may scroll horizontally.

## What does not exist

No shop, cart, checkout, payment form, search, blog comments, cookie banner, chat widget, public sign-up form, working log-in, real booking, real album, face-matching demo, downloadable app binary, or live social feed. The farewell video placeholder never autoplays. The product is closing: no section may promise new features, hiring growth, or future roadmap. Footer destinations for product updates, resource hub, download, brand guidelines, careers, and developers are placeholder pages or reserved example links, not full content.

## Build

Build static pages sharing one header, banner, footer, and transition layer. Implement the accordion as single-open with button semantics and `aria-expanded`. Implement dropdowns with Escape to close and focus return. Implement the carousel with disabled Previous at the start and no persistence across scroll. Implement the pricing toggle and estimator as instant text updates. Implement scroll choreography with scroll-linked transforms throttled by animation frame, disabled under reduced motion. All media are labelled placeholder boxes with fixed aspect ratios: hero collage tiles 4:5 and 16:9, phone mockup 9:19, cards 4:3, portraits 4:5, article video 16:9. Legal pages are plain text columns with a maximum width near 760px.

## Verify

- Home page: farewell banner visible, one `h1`, settled hero static, marquee loops in 30000ms.
- Scroll the home page: collage recomposes, headline lines split around the stage placeholder, sections enter, closing collage holds the final viewport.
- Open each nav dropdown; Escape closes it; focus returns to the nav item.
- Carousel: Previous disabled at start, Next advances from Marina Vale to Northline Media, state resets after scrolling away and back.
- Industry buttons: Festivals highlights white and swaps the background placeholder.
- FAQ: each of the six questions opens, opening one closes the previous, reload at the FAQ leaves all closed.
- Pricing: toggle changes 100 to 80 and 250 to 200 US dollars per month with "SAVING 20%"; estimator defaults read 500 attendees, 12 events per year, Starter recommended.
- News: farewell article first, dated November 25, 2027, closing and export dates stated, video placeholder does not autoplay.
- Every page has exactly one `h1`; footer columns complete; FAQ footer link lands on the home FAQ anchor.
- Hover cards, links, and buttons: transitions match the 150ms, 300ms, and 600ms values and the dominant curve in the motion table.
- Emulate reduced motion: marquee stopped, transitions effectively instant, no wipe, collage composed.
- Search the built files for currency symbols, real brand names, real personal names, real addresses, and real image addresses: zero hits.
