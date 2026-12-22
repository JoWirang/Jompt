---
title: Willowgate — Booking for Experience Hosts
sourceUrl: https://understory.io/
siteType: SaaS
author: tole
tags: saas, booking, landing-page, experiences, marketing
---

# Willowgate — Booking for Experience Hosts

## Role

You are a senior front-end builder recreating a warm, editorial software-as-a-service landing page for a fictional booking platform aimed at people who run workshops, classes, tours, tastings, camps and small festivals. Build one self-contained page with semantic HTML, one embedded stylesheet and a small amount of vanilla JavaScript. Use labelled placeholder boxes for every photograph, video, logo, avatar, map, chart and product screenshot. Do not hotlink media, do not load a font from a network, and do not copy any real company name, person, testimonial, logo, price or sentence from the reference.

## Goal

The finished page should feel like a calm green field guide crossed with a modern operations dashboard: deep moss green, warm beige paper, a sharp citrus-yellow accent, very large condensed display headlines, soft rounded cards, pill buttons, generous vertical rhythm and friendly proof points. A visitor should understand in one screen that the product takes bookings, automates guest messages, handles payments and helps fill empty places, then be walked through the pain of admin, measured impact, three product pillars, experience categories, a three-step start, a free-trial offer, a marketing service, a quick preview tool, testimonials, integrations, a final call to action, frequently asked questions and a large footer.

## Rules

- Fictionalise everything: the brand is Willowgate, all people, businesses, numbers, quotes and contact details are invented for this build.
- Contact links use a `.example` address only, for example `hello@willowgate.example` and `https://willowgate.example/demo`.
- Every image, video, logo and avatar is a labelled placeholder box with a short caption inside, such as `[Photo placeholder: guests glazing pottery]`. Never use a real photograph or a real logo.
- No consent banner, no cookie notice, no chat bubble, no loading spinner, no skeleton screen and no pop-up of any kind.
- Keep the palette to the measured colours listed in §1. Do not introduce extra hex values; use opacity of those colours for tints and hairlines.
- Motion must follow the measured table in §8A. Where a timing is marked not recorded, do not invent a millisecond value.
- The page must work with JavaScript disabled for reading; JavaScript only enhances menus, accordions, carousels and counters.
- Respect reduced-motion preferences: stop marquees, floating cards and auto-advancing carousels.
- All interactive elements need visible focus states and real button or link semantics.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Deep moss green `#022c12` — primary text, dark panels, footer ground, primary buttons on light grounds.
- Citrus yellow `#f1f97e` — the signature accent: primary call-to-action fills on dark green, highlighted words, badges, hover fills.
- Warm beige `#eae8dd` — large section panels, cards, accordion rows, carousel tiles.
- Pale paper `#f8f6ed` — page background and light card surfaces.
- Sage grey-green `#7c907d` — secondary text on dark panels, muted links, inactive states.
- Pale sky `#cfe8ff` — one soft blue family used for a category card and small illustration panels.
- Lichen `#d5dfca` — pale green fills for chips, icon discs and quiet panels.

White is used as plain white for text on moss and for card faces; black appears only inside placeholder labels. Tints are opacity steps of moss or beige, never new hues. The overall impression is botanical and paper-like rather than tech-blue: green first, beige second, citrus used sparingly so it always reads as the action colour.

Type character, described rather than named: display headlines use a tall, condensed grotesque sans with tight letter-spacing, uppercase kickers and sentence-case headlines that can run to three lines; an editorial serif italic is reserved for one or two emphasised words inside headlines and for pull quotes; body copy is a neutral humanist sans. Measured sizes from the stylesheet: body text around 1.125rem with 1rem and 0.875rem for secondary copy; small labels 14px; card titles about 1.25rem to 1.75rem; section headlines about 3rem rising toward 4.375rem on wide screens; the hero headline is the largest element on the page, in the 3.5rem to 7rem range depending on viewport, with line-height near 1. Buttons are about 1.125rem, medium weight. Kickers are uppercase, letter-spaced, about 0.875rem. Corner radius is consistently soft: 0.75rem on buttons and small controls, 1rem to 1.25rem on cards and accordion rows, 1.5rem to 2rem on large panels and carousel tiles, and full pills (62.5rem radius) on tags and the play button. Borders are hairlines of moss at low opacity; shadows are almost absent, separation comes from colour blocking.

## §2 Header and navigation

A slim top area sits on pale paper. On the left, a wordmark placeholder: a small rounded square with a leaf-like mark drawn in CSS plus the word Willowgate in the condensed display face. Centre navigation has three dropdown groups and two plain links. The groups are: Booking system (Ticketing, Booking management, Take bookings, Event scheduling, Gift cards, Guest communication, Reporting, Integrations, Payments, Resource management — each with a one-line description), Marketing (Search ads, Social ads, Websites, Reviews, Marketplaces), and Made for (Cooking and drinking, Camps, Creative workshops, Festivals, Tastings, Tours, Active experiences, Boat trips). Plain links: Pricing and Resources. On the right: a quiet Log in link, a moss pill button Book a demo, and on scroll a citrus pill Try for free may join it. A thin announcement strip above or below the header carries a small NEW badge and the line "Social ads — fill empty places with profitable campaigns" with a Learn more link; keep it one line, beige ground, small text.

Dropdown panels are moss green with white text, 1rem radius, opening under their toggle; links inside are two-column rows with a title and a muted sage description, at about 60% opacity until hovered, when they go full opacity. The panel fades and slides a few pixels. On mobile the header collapses to wordmark, Log in, Book a demo and a burger button whose two lines morph into a close cross; the opened menu is a full-height moss panel with large 1.25rem links, expandable groups, and the two call-to-action buttons pinned at the bottom.

## §3 Hero

The hero is a two-column composition on pale paper with a large rounded media panel. Left column: an uppercase kicker "For workshops, classes, tours and events", then the headline "Finally, a calmer way to run and grow your experience business" with the word calmer set in editorial serif italic. Under it, one supporting sentence: "You are good at creating experiences. Your booking system should not be the thing holding you back." Then two buttons side by side: a moss pill "Try Willowgate for free" and a quiet outlined pill "Talk to our team". Below the buttons, three short reassurance points in a row, each with a small check disc: "Start taking bookings today", "Cancel anytime", "Switch in under a day". A trust line follows: "Trusted by 1,200+ experience businesses across the continent", with a row of six grey logo placeholder boxes in a slow marquee or a static row.

Right column: a tall rounded panel (1.5rem to 2rem radius) containing a labelled video placeholder `[Video placeholder: host welcoming guests at a long table]` with a circular frosted play button, 3.75rem across, centred. Around the panel float three small product cards at slight rotations: a booking confirmation card ("New booking — Sourdough basics, Sat 10:00, 2 guests"), a payout card ("Payout sent — 412 credits") and a review card with five stars and one short line. These cards drift gently. Behind everything, a very pale lichen shape or oversized leaf silhouette keeps the background from feeling empty. On mobile the columns stack: kicker, headline, copy, buttons full width, reassurance points wrap two per row, then the media panel with floating cards tucked to its corners.

## §4 Logo marquee and the admin problem

Directly under the hero, a beige rounded panel holds a single-row marquee of eight to ten logo placeholder boxes, each about 9.3rem wide and 4.5rem tall, scrolling continuously and pausing on hover or reduced motion. The marquee is duplicated content translating left by its full width plus the gap, linear and infinite.

Next, the problem section. A centred or left-aligned headline: "Admin work is stealing time from what you do best". Body copy in three short paragraphs tells a small story: a skill worth teaching, a place worth exploring, an experience worth creating — then the daily reality of confirming bookings, chasing no-shows and hunting for guests — ending with the short line "There is a better way." Set this copy large, about 1.5rem, with the final line in moss bold or citrus-highlighted. Beside or below the copy, a wide photo placeholder strip shows three overlapping labelled boxes (a workshop bench, a harbour at dawn, a tasting table) with slight rotations, like prints pinned to a board.

## §5 Impact numbers

A dark moss panel with 1.5rem radius and generous padding. Kicker in citrus: "The Willowgate effect". Three stat blocks in a row, each with a huge condensed numeral in citrus or white, a short label under it, and a thin divider between blocks: "24% more bookings on average within the first year", "31% higher revenue on average within the first year", "92% of hosts still with Willowgate after a year". The numerals count up when the panel scrolls into view; bar-like blocks behind or under each numeral grow in height in sequence. On mobile the three stats stack with dividers turned horizontal. Keep the panel quiet otherwise — no charts, no extra decoration — so the numbers carry it.

## §6 Three product pillars

Headline: "The booking system for people who hate wasting time in systems", with three tab-like pill links under it: Less admin, More bookings, Better booking experience. Clicking a pill scrolls to or highlights the matching pillar block. Each pillar is a large rounded panel, alternating beige and pale paper, with a two-column layout: copy on one side, a product placeholder panel on the other.

Pillar one, operations: heading "Run operations without the overwhelm", paragraph about every booking landing in one place whether it arrives through a website, by phone or through social channels, with automatic confirmations and reminders. A checklist of five items with check discs: all bookings in one place; automated guest communication; schedule recurring events; coordinate with your team; manage from anywhere on mobile. A text link "See how it works" with an arrow. The visual side is a dashboard placeholder: a calendar grid box, a list of booking rows with status chips, and a small phone frame placeholder overlapping the corner.

Pillar two, marketing: heading "You run the experiences. We do the marketing", paragraph about a website built for bookings, ads on social and search, review collection and marketplace listings handled for the host. Checklist: website, ads, reviews and marketplaces in one place; no marketing experience needed; live updates on performance. Visual: an ads placeholder panel with three campaign rows, a rising bar chart placeholder and a review-stars card.

Pillar three, guest experience: heading "Experiences that get booked again and again", paragraph about booking pages that match the host's brand and a smooth flow from first click to confirmation, with several payment options. Checklist: customised booking pages; multiple payment methods; get paid right away; automated translations; separate pages for companies and individuals. Visual: a booking-page placeholder with a date picker grid, ticket quantity steppers and a citrus pay button. Payment method names are generic labelled chips: Card, Wallet pay, Bank pay, Instalments.

## §7 Experience categories

Headline: "What type of experiences do you sell?" Under it, a horizontally scrollable carousel of category cards, each about 16rem wide and 20.8rem tall, 2rem radius, with a full-bleed labelled photo placeholder, the category name in large condensed type at the bottom, and a small arrow disc. Categories: Food and drink classes, Creative workshops, Tastings, Active experiences, Boat trips, Festivals, Tours, Camps. Card grounds rotate through beige, lichen, pale sky and citrus tints behind the placeholder art. Prev and next buttons are 3rem rounded squares (0.75rem radius) in beige with moss arrows, placed at the top right of the section; the carousel also supports drag and swipe. Cards lift slightly and their arrow disc fills citrus on hover. On mobile one card shows at a time with the next peeking in from the right edge.

## §8 How it works, trial offer and marketing service

How it works: kicker "How it works", headline "Get ready for more bookings in three steps". Three numbered cards in a row on beige: Step 1 "Set up your experience" — add experiences, set prices, make the booking page yours with your colours and images. Step 2 "Start taking bookings" — the page goes live, guests book and pay online, confirmations send automatically. Step 3 "Grow with confidence" — track performance, run automated ads, add team members, scale without switching systems again. Each card has a large outlined numeral, a small illustration placeholder and two or three lines of copy. Cards enter with a staggered rise as they scroll into view.

Trial offer: a citrus or moss panel, headline "Try Willowgate for free", copy explaining full access and the first fifty bookings free before deciding. Buttons: Try for free (moss on citrus, or citrus on moss) and Talk to our team (quiet). Reassurance row: cancel anytime, no card required. Under it, a four-column feature strip with small headings and one-line descriptions: Complete booking system; Unlimited users with no per-seat fees; Marketing tools included; Support seven days a week.

Marketing service: headline "You focus on your guests. We will bring more of them." with a sub-line about launching social ads, attracting guests and turning clicks into bookings. Copy explains the done-for-you service: website built, search and social ads run, reviews collected, marketplace listings managed, all connected to the booking calendar. Visual: a wide placeholder collage of ad cards, a phone frame and a map pin panel, with floating stat chips. A single Learn more button closes the section. A small email capture row may sit here: an email input and a Count me in button, with a success message state ("You are in — thanks for joining the list") and an error state, both purely front-end.

## §9 Quick preview, testimonials and integrations

Quick preview: headline "Get a better booking page in 30 seconds", copy "See how yours could look." A small form-like panel with one text input for a business name, a category select and a citrus button "See yours"; submitting swaps the panel to a mock booking-page placeholder personalised with the typed name, plus a quiet link "Preview a generic example". No data leaves the page.

Testimonials: a carousel on a moss or beige panel. Each slide has a large editorial-serif quote, then a person row: avatar placeholder disc, invented name, invented role such as "Owner, North Pier Surf School". Six invented quotes about saved admin time, fuller classes, calmer mornings checking ticket sales, an easy switch from an old system, and a best-ever season. Prev and next buttons are 3rem rounded squares in translucent white or moss at low opacity; pagination is a row of small 1rem rounded bars that widen for the active slide. Slides cross-fade or slide with the measured carousel timing; auto-advance is slow and pauses on hover, focus and reduced motion.

Integrations: headline "Works with what you already use", copy about connecting accounting, marketplaces for visibility and a personal calendar. A marquee of integration logo placeholder boxes scrolls continuously in one or two rows, opposite directions if two. A View all integrations link sits under the marquee.

## §10 Final call to action, FAQ and footer

Final call to action: a large moss panel, headline "Ready to get your time back?", copy inviting the visitor to join the other hosts running smoother operations, then buttons Try for free and Talk to our team, and a reassurance row: support when you need it, works with any website, switch in one day.

FAQ: kicker "FAQs", headline "Here to help". An accordion of eight questions in beige rows with 1.25rem radius and 0.5rem padding: what the product does; what it costs (start free, flexible plans, no hidden fees); which website systems it works with (any site, a booking link or calendar embed, no code needed); whether it brings more bookings; how it differs from other booking systems; which payment options guests can use; how quickly a host can start (create an experience, pick dates, connect payments, share the link — under a day); using it on a phone; and what happens if it is not the right fit (cancel anytime). Each row has a plus icon in a disc that rotates to a cross when open; only one answer open at a time; answers are two short paragraphs maximum with an occasional inline link.

Newsletter row: "Get tips for your experiences" with an email input and a Count me in button, success and error states as in §8.

Footer: moss green, very large. Top area: wordmark and a one-line description, then four link columns — Booking system (Booking management, Take bookings, Guest communication, Resource management, Event scheduling, Integrations, Reporting, Gift cards, Ticketing, Payments), Marketing (Overview, Search ads, Social ads, Websites, Reviews, Marketplaces), Company (About, Careers, Contact, Developer platform, Help centre, Case studies, Support), Resources (Watch a demo, Book a demo, Webinars, Knowledge base, Blog). A language selector row lists English, Danish, Swedish, Norwegian, Italian and Spanish as plain text links. Bottom row: copyright line with the fictional brand and year, Privacy policy, Security, and the contact address `hello@willowgate.example`. An oversized wordmark in outlined or low-opacity condensed type may span the very bottom of the footer. No consent or preferences link of any kind.

## §8A Motion Table

Measured motion only. Rendered behaviour was trusted over stylesheet values, stylesheet values over script literals, and script literals over impression. Consent-banner animation, a video-player spinner, a feed loader, skeleton states and zero-duration transitions were observed and are excluded from every count and row below; they are not to be built.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero and section images | Opacity fade-in as each image settles | 600 ms | ease |
| Page load, looping | Logo and integration marquee tracks | Translate left by full track width plus gap, infinite | 17000 ms | linear |
| Page load, looping, mainly mobile | Hero reassurance ticker track | Translate left by full track width plus gap, infinite | 10000 ms | linear |
| Auto-advance | Testimonial and category carousel track | Slide transform to next position | 6000 ms | ease-out |
| Hover | Navigation dropdown toggle and panel | Background colour, opacity and visibility change | 300 ms | ease |
| Hover | Dropdown links | Opacity from muted to full | 300 ms | ease |
| Hover | Category and quote carousel cards | Transform lift and background shift | 300 ms | ease |
| Hover | Primary icon button | Icon wrapper width, height and translate; label colour | 400 ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Hover | Primary icon button arrow | Transform slide | 400 ms | linear |
| Click | FAQ accordion answer | Max-height and opacity open or close | 300 ms | ease |
| Click | FAQ accordion icon | Transform rotate to cross | 300 ms | ease |
| Click | Mobile menu button lines | Path morph between burger and cross | 400 ms | power2.inOut (script literal) |
| Scroll into view | Floating hero and collage cards | Rise from above with rotation settling to rest, staggered by position | 1200 ms | power3.out (script literal) |
| After entrance, looping | Floating cards | Gentle vertical drift and small rotation, yoyo, randomised per card | 3000–5000 ms | sine.inOut (script literal) |
| Scroll into view | Impact numerals | Count up from zero to the stat value | not recorded | power2.out (script literal) |
| Scroll into view | Impact bars | Height grow, staggered, children fade in | 300 ms fade, 100 ms stagger (script literal); bar duration not recorded | power2.out (script literal) |
| Scroll, scrubbed | Collage items | Vertical parallax drift tied to scroll position | not recorded | none (script literal) |
| Hover or focus | Carousel prev and next buttons | Background colour change | 400 ms | ease |
| State change | Pagination bars | Width and opacity change for the active bar | 300 ms | ease |
| Toggle | Monthly and yearly price headings, if a pricing toggle is added | Opacity and size swap | 400 ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Hover | Play button on video placeholder | Opacity, transform and background change | 300 ms | ease |
| Any | Section headline word-by-word reveal | Split-text rise per character or word | not recorded | not recorded |

Notes: the 600 ms image fade and the 6000 ms carousel transform were the most frequent rendered events at both viewports. The 300 ms ease family covers almost all hover and accordion behaviour. No entrance animation for the hero headline itself was measured, so build it static or fade it with the image timing; do not invent a separate headline timing.

## Responsive

Breakpoints measured in the stylesheet: 1280px, 991px, 767px, 479px and 375px, with a min-width step at 768px and large-screen steps at 1440px and 1920px. Above 1280px the content column is capped and centred with wide side padding; section headlines reach their largest size. At 991px and below, two-column pillar and hero layouts stack, the centre navigation gives way to the burger menu, and the impact stats stay in a row but shrink. At 767px and below, the three step cards and four feature columns stack or go two-up, category cards show one at a time with a peek of the next, and footer columns go two-up. At 479px and below, buttons go full width, reassurance points wrap, headline sizes drop to their smallest step, panel padding tightens, and floating cards shrink and tuck into the media panel corners. At 375px nothing may overflow horizontally; the marquee and carousels clip inside their panels. Touch targets stay at least 3rem tall. The hero reassurance ticker that loops on mobile is static text on desktop.

## What does not exist

- No pricing table or plan comparison on this page; pricing is a nav link and an FAQ answer only.
- No login form, dashboard, checkout or booking flow; every call to action is a link or a front-end demo state.
- No real photographs, logos, avatars, maps or video files; placeholders only.
- No consent banner, cookie notice, chat widget, pop-up, spinner or skeleton screen.
- No blog index, article list or news section beyond footer and resource links.
- No search box, filter bar or directory of experiences.
- No dark-mode toggle; the moss panels are the dark moments.
- No social feed embed; testimonials are a self-contained carousel.

## Build

Build a single page in this order: announcement strip, header with dropdowns and mobile menu, hero with floating cards, logo marquee, admin problem, impact panel, three pillars with pill anchors, category carousel, three steps, trial offer with feature strip, marketing service with email capture, quick preview panel, testimonial carousel, integrations marquee, final call to action, FAQ accordion, newsletter row, footer. Use CSS custom properties for the seven palette colours and the radius scale. Use CSS transitions for hover, accordion and dropdown behaviour at the measured timings; use a small script for the mobile menu morph, accordion single-open logic, carousel buttons and drag, marquee duplication, counters on scroll into view, floating-card drift and the preview and email form states. Intersection observation triggers counters and card entrances once. Everything must degrade to readable static content without the script.

## Verify

- Open at 1440 by 900 and 390 by 844: hero headline, buttons and media panel visible without overlap; no horizontal scrollbar at either size or at 375px wide.
- Tab through the page: header dropdowns open on focus, accordion rows are buttons, carousel controls are reachable, focus rings visible on moss and beige.
- Hover every button and card: timings feel like the table — 300 ms for links and cards, 400 ms for the icon button — with no layout jump.
- Open and close each FAQ row; only one stays open; the icon rotates.
- Advance both carousels with buttons, drag and keyboard; pagination bars track the active slide.
- Scroll to the impact panel: numerals count up once and stop on the final values.
- Submit the email and preview forms empty and filled: error and success states appear, nothing navigates away.
- Enable reduced motion: marquees, floating drift and auto-advance stop; content remains fully readable.
- Search the built file for any real brand name, real person, real price or non-`.example` contact address; there must be none.
- Confirm no consent banner, chat bubble, spinner or skeleton appears at any point.
