---
title: Carton Current Group
sourceUrl: https://www.boa-concept.com/en-gb/
siteType: Business & Services
author: agot
tags: warehouse-automation, intralogistics, conveyor, corporate, mega-menu
---

# Carton Current Group

## Role

You are a senior front-end engineer building a multi-page corporate brand site for a fictional warehouse-automation group. You write semantic HTML, one shared stylesheet, and vanilla JavaScript, with a scroll-animation library, a smooth-scroll library, a character-splitting helper, and a carousel library where this specification names them. Every duration, delay, stagger formula, and easing curve below is a measured or rendered value, not a suggestion: reproduce each one exactly as written, and where a value is marked not recorded, leave that motion unanimated rather than inventing a timing for it.

## Goal

Build the complete site for Carton Current Group, a fictional group founded in 2014 that designs, manufactures, and installs automated intralogistics systems: conveyor lines, carton handling, order preparation, packing cells, and warehouse supervision software for online merchants, retailers, logistics providers, and industrial operators. The home page contains, in order: a dismissible blue announcement banner, a header with a click-opened mega-menu, a hero with one headline, two calls to action, and a wide warehouse media panel, a numbered commitment section, an industries section with four sector links, a solutions section with five solution cards, a client use-case carousel with two cases, a client wordmark marquee, a software section, a news section with three articles, a careers block, a pre-footer contact call to action, a newsletter block, and a footer with three office addresses, a region selector, and social links. Four supporting pages share the header and footer. There is no shop, no cart, no checkout, no price, and no currency figure anywhere on any page; every number on the site is a throughput, capacity, or performance figure.

## Rules

- Fictional content only. Every brand, person, client, place, address, statistic, and line of copy in this specification is invented. Do not substitute real names, and do not copy wording from any existing site.
- Media are labelled placeholder boxes, never fetched image files. The hero panel is a box labelled "Warehouse conveyor line placeholder, cartons on rollers, 2400 by 1100 pixels". Solution, article, case, and software visuals are labelled boxes of the sizes named in their sections. Client wordmarks are plain text in a single grey, never logo images. No photograph of a person appears anywhere; team and testimonial areas use initial-letter avatar discs.
- Email addresses use the reserved example domain and must never sit at the end of a sentence: write to hello@cartoncurrent.example for general enquiries, or to support@cartoncurrent.example for the service desk, and keep words after the address. Social links point to https://social.example/carton-current and https://video.example/carton-current in the footer, each followed by descriptive text. The newsletter placeholder text is you@yourcompany.example inside the field only.
- Exactly one h1 exists on each page, with the exact text given in its section. No hidden, duplicated, or screen-reader-only second h1 exists anywhere.
- The announcement banner, mega-menu, region selector, carousel, accordion, and cookie banner are operable states, not decoration. Each must open, close, and reflect its state as described.
- Forms are front-end only. The newsletter and contact forms validate required fields in the browser and show the confirmation line described below, but they send nothing to any server.
- Keep the build self-contained: five HTML pages, one shared stylesheet, and one shared script. No build step is required to view the result.

# Replica Specification

## §1 Palette and type

Colour tokens, declared once as custom properties on the root element, taken from the measured stylesheet census:

- Paper white: #ffffff, the page ground and the mega-menu ground.
- Ink: #161616 for primary headings, with #1d1d1d as the slightly softer ink for large display text and #242424 for body copy.
- Secondary grey: #404040 for captions, field labels, and footer secondary text.
- Hairline grey: #e8e8e8 for card borders, table rules, and section dividers.
- Signal blue: #549eff, the single saturated colour in the system. It fills the announcement banner, the primary call-to-action buttons, active tab underlines, the loader progress line, and link hover states.
- Pale blue wash: #ecf3ff for tinted section grounds, the software section panel, and hover fills inside the mega-menu.
- Mid blue tint: #d8e6ff for the region-selector popup border, selected region row, and focus rings.
- Pure black: #000000, used only for the full-screen loading overlay and the video modal scrim.

Type: one grotesque sans family throughout, declared as a local display face with Helvetica and Arial fallbacks, weights 400, 500, and 700. The hero headline sets at clamp(44px, 5.2vw, 84px), weight 500, line-height 1.04, letter-spacing -0.01em, ink #161616, with a manual line break after the third word. Section headings set at clamp(32px, 3.4vw, 54px), weight 500, line-height 1.1. Card titles set at 24px, weight 500, line-height 1.2. Body copy sets at 17px, line-height 1.55, colour #242424, maximum measure 64 characters. Eyebrow labels set at 13px, weight 700, uppercase, letter-spacing 0.12em, colour #549eff. Navigation links set at 14px, weight 500, uppercase for the four primary items and sentence case for the three secondary items. Buttons set at 14px, weight 700, uppercase, letter-spacing 0.08em. Footer text sets at 14px, line-height 1.6, colour #404040.

Layout: content maximum 1440px; side margin clamp(20px, 4vw, 64px); section padding clamp(72px, 9vw, 140px); card radius 18px; pill radius 999px; hairlines 1px solid #e8e8e8; breakpoint 768px.

The house easing curve for the whole site is cubic-bezier(0.215, 0.61, 0.355, 1). It accounts for the overwhelming majority of measured transitions. The house duration is 450ms. Secondary durations are 250ms for small controls and popups, 500ms for the loader stroke, 900ms and 1350ms for carousel slides, 1200ms and 1440ms for the hero media reveal, and 10000ms for the wordmark marquee loop. A sharper curve, cubic-bezier(0.19, 1, 0.22, 1), appears only in character reveals and the loader exit. A third curve, cubic-bezier(0.165, 0.84, 0.44, 1), appears only on mega-menu tab icons. One modal close button uses cubic-bezier(0.645, 0.045, 0.355, 1). No spring physics and no bounce easing exist anywhere.

## §2 Announcement banner, cookie banner, and loader

On first load, before the hero settles, a full-screen black #000000 loading overlay covers the viewport. Centred on it sits a thin horizontal progress line, 220px wide and 2px tall, whose fill grows from left to right in signal blue #549eff, beside a small line-drawn mark whose strokes draw themselves. The overlay mark fades through opacity over 250ms with ease timing, its stroke-dashoffset animates over 500ms with cubic-bezier(0.215, 0.61, 0.355, 1), and the finished overlay exits over 1000ms with cubic-bezier(0.19, 1, 0.22, 1) after a 500ms delay. The loader is a page-load state only: it never reappears during in-page interaction, it must always complete and remove itself even if assets stall, and it is excluded from the motion table count. If the visitor reloads, the loader runs again in the same form.

Below the loader, a cookie banner appears at the bottom of the viewport on first visit. Its text reads "We use cookies to improve your browsing experience" with three controls: ACCEPT, DECLINE, and a Cookies settings link. Choosing DECLINE dismisses the banner and it does not return on reload; ACCEPT behaves the same way.

At the very top of the page, above the header, sits a signal-blue announcement banner, full width, white 14px text, reading "Join Carton Current Group at the Flow Logistics Expo, Hall 4, March 10 to 12" followed by a Learn more link and a close button at the right edge labelled Close. The close button background transitions over 450ms with cubic-bezier(0.215, 0.61, 0.355, 1) on hover.

## §3 Header and mega-menu

The header is sticky at the top, white #ffffff ground, 84px tall on desktop, with the wordmark "carton current GROUP" at the left, lowercase first line and uppercase second word, 20px, weight 700, ink. The header background colour, the navigation container, its underline pseudo-element opacity, and the wordmark path fill each transition over 450ms with cubic-bezier(0.215, 0.61, 0.355, 1) when the header changes state on scroll or when the mega-menu opens.

Primary navigation, left to right: SOLUTIONS, INDUSTRIES, USE CASES, SUPPORT in uppercase, then News, About, Jobs in sentence case, then a pill CONTACT button in signal blue with white text at the right edge. Hovering SOLUTIONS only underlines the word; it does not open anything. Clicking SOLUTIONS opens a full-width white mega-menu panel beneath the header listing six entries: All our solutions, Order Flow, Receive and Dispatch, Packing Cell, Transfer Line, and Control and View. Each entry carries a small tag row and an arrow icon; tag opacity transitions over 450ms with the house curve, the arrow icon transforms over 450ms with cubic-bezier(0.165, 0.84, 0.44, 1), and the active entry underline runs a 1350ms duration. Clicking SOLUTIONS a second time closes the panel. Pressing Escape does not close it; preserve that behaviour exactly, because it was observed. The header tab container itself transforms over 450ms with the house curve when the panel opens and closes.

## §4 Hero

The hero opens with the eyebrow "AUTOMATED WAREHOUSE SYSTEMS" in signal blue, then the single h1, exactly: "Bringing the future of flow to life", broken after the word future so the second line reads "of flow to life". Beneath it, one sub-copy paragraph: "Discover automated warehouse solutions designed to power your teams and accelerate your growth." Two calls to action follow in a row: a filled signal-blue pill labelled GET A QUOTE linking to the contact page, and an outlined pill labelled WATCH THE VIDEO that opens a video modal over a black scrim with a 16 to 9 placeholder panel.

The headline reveals letter by letter on load. Each character is wrapped in its own span by the splitting helper, and each character carries two stacked copies that roll vertically: the character pseudo-elements transition transform with cubic-bezier(0.19, 1, 0.22, 1) and a per-character duration of calc(450ms + 25ms multiplied by the character index), so later letters settle later than early ones. The same character-roll treatment applies to large call-to-action labels, solution and article card titles, small call-to-action labels, and the video button text, each with its own measured formula given in the motion table.

Below the calls to action sits the wide hero media panel, full content width, aspect ratio roughly 21 to 9, corner radius 18px. It is a labelled placeholder box reading "Warehouse conveyor line placeholder, cartons on rollers, 2400 by 1100 pixels", with a centred circular play button carrying the WATCH THE VIDEO label. The panel container reveals over 1200ms with cubic-bezier(0.215, 0.61, 0.355, 1) as it enters, and the media inside it settles over 1440ms with the same curve, a slow scale-and-fade that finishes well after the headline. The play button icon transforms over 250ms with the house curve on hover. In the observed build the hero media itself was a still image rather than playing footage, so this replica ships a still placeholder panel with no autoplay, no loop, and no ambient motion; the only hero movement is the entrance choreography above.

## §5 Commitment and industries

The commitment section opens with the eyebrow "OUR COMMITMENT" and the h2 "The key to your logistics success". Three numbered items follow in a three-column grid, each with a large numeral, an uppercase label, and a short claim: "01, FLEXIBILITY, A solution that evolves with you"; "02, PERFORMANCE, Increased productivity and reliable deadlines"; "03, RELIABILITY, Expert teams available around the clock via our hotline", followed by the supporting lines "95 percent of problems resolved remotely" and "Technical assistance and preventive maintenance ensured". Headings and cards in this section reveal on scroll with a fade and rise; no separate duration was measured for the generic scroll reveal beyond the 450ms house transitions on the section components, so implement the reveal at 450ms with cubic-bezier(0.215, 0.61, 0.355, 1), triggered once when the element enters the viewport, and record it as such.

The industries section opens with the eyebrow "OUR INDUSTRIES" and the h2 "Whatever your industry, we have the right solutions for you". Four large sector links follow in a two-by-two grid: RETAILER with the line "Need to secure preparation", E-MERCHANT with "Need to speed up deliveries", INDUSTRY with "The right intralogistics solution for every sector", and LOGISTICS PROVIDERS with "A solution built around your challenges" and the supporting line "Boost your logistics flow performance". Each sector link navigates to an industry page; only the E-MERCHANT destination is built in this replica, and the other three link to https://industries.example/carton-current with descriptive following text.

## §6 Solutions

The solutions section opens with the eyebrow "OUR SOLUTIONS" and the h2 "Entrust your teams with the analysis, and let our robots handle carton management". Five cards follow in a grid, three on the first row and two on the second, each card carrying a labelled media placeholder box of 800 by 600 pixels, a title with the character-roll hover treatment, one claim line, and a circular arrow icon button at the bottom: "ORDER FLOW, The agile solution that guarantees zero error"; "RECEIVE AND DISPATCH, Optimize every second of your supply chain, from sorting to loading"; "PACKING CELL, The solution that packs, weighs, and seals for you"; "TRANSFER LINE, A solution that keeps your logistics moving while maximizing efficiency"; "CONTROL AND VIEW, Real-time warehouse supervision software". A centred pill link labelled ALL OUR SOLUTIONS closes the section.

Card media images scale on hover through transform over 450ms with cubic-bezier(0.215, 0.61, 0.355, 1). The card bottom icon container transitions background colour over 450ms with the house curve, and its icon stroke transitions over 450ms. Card titles use the character formula duration calc(450ms multiplied by one plus the character index divided by the character total) for both stacked copies, so the roll slows as it crosses the title.

## §7 Use cases, wordmark marquee, and software

The use-case section opens with the h2 "The logistical successes of our clients". A carousel holds two cases with tab labels above it and previous and next arrow buttons at the ends. The first case, selected by default, is the fictional operator Brightdock Logistics: fields read Client "Brightdock Logistics", Sector "LOGISTICS PROVIDERS AND INDUSTRIAL", Needs "How to increase sorting capacity to meet the e-commerce boom?" The second case is the fictional retailer Pell and Marrow: Client "Pell and Marrow", Sector "RETAILERS AND DISTRIBUTORS", Needs "How to upgrade your logistics with zero downtime?" Clicking a tab switches the case. On the first slide the previous arrow is disabled and the next arrow is enabled; on the last slide the next arrow is disabled and the previous arrow is enabled. The carousel never wraps. Each slide carries a labelled placeholder box reading "Client warehouse placeholder, 1600 by 1000 pixels", and slide images transform over 450ms with the house curve on hover. Slide movement itself runs at two measured durations, 900ms and 1350ms, with cubic-bezier(0.215, 0.61, 0.355, 1): implement the incoming slide at 900ms and the outgoing slide at 1350ms. Tab labels transition opacity over 450ms with the house curve between active and inactive states.

Beneath the carousel, a client wordmark strip runs under the implied heading "They trust us", with no visible heading and no links. Eleven fictional wordmarks in grey #404040 scroll in a continuous marquee: Brightdock, Pell and Marrow, Vantage Retail, Corvid Foods, Alder Home, Beamline, Claire Beauty, Draycott, Parcel Union, Kestrel Group, and Maison Claire. The marquee track animates translateX from 0 to negative 50 percent over 10000ms, linear, infinite, with the wordmark list duplicated once so the loop is seamless.

The software section sits on the pale blue wash #ecf3ff. Its h2 reads "With Current Control, suit your needs, your system" with the supporting line "Manage your intralogistics with precision, flexibility, and efficiency". Three bullets follow: "Accelerated deployment through automation", "Real-time control of your line", and "Live performance indicators". Body copy reads "Take control of your supply chain in real time, wherever you are. Our intuitive software optimizes your flows and flags exceptions before they become delays." A LEARN MORE link closes the text column. Beside it sits a labelled placeholder box reading "Warehouse supervision dashboard placeholder, 1600 by 1100 pixels". The section text items transition opacity over 450ms with the house curve as they reveal, their leading markers transform over 450ms, the dashboard mockup transitions opacity over 450ms, and the right-column items transition opacity over 450ms, all with cubic-bezier(0.215, 0.61, 0.355, 1).

## §8 News, careers, contact call to action, and newsletter

The news section opens with the h2 "Discover our latest news" and a SEE ALL OUR ARTICLES link at the right. Three article cards follow, each with a labelled placeholder box of 800 by 520 pixels, a category label, a date, and a title with the character-roll hover treatment. All three carry the same date, 22.10.2026, preserved exactly. The articles are: label GROUP, title "Autonomous mobile robots and warehouse automation, our next step in autonomous logistics"; label E-COMMERCE, title "E-commerce, five signs your warehouse is holding back your business"; label GROUP, title "Why Carton Current is the right partner for your next line". Article card media scales on hover through transform over 450ms with the house curve, the bottom icon container transitions background colour over 450ms, and titles use the same character formula as solution cards: duration calc(450ms multiplied by one plus the character index divided by the character total).

The careers block carries the h3 "Shape the future of logistics with us", the copy "Passionate about innovation? Join Carton Current and transform the future of intelligent logistics. Discover our open roles and the teams behind the lines." and two links, SEE OUR ANNOUNCEMENTS and TO APPLY, both pointing to https://careers.example/carton-current with descriptive following text.

The pre-footer call to action reads "Specific questions about your intralogistics? Our specialised advisers have the answers." with a CONTACT US pill linking to the contact page. It reuses the big call-to-action component with its 450ms house-curve colour, icon background, icon transform, and stroke transitions.

The newsletter block is headed "Newsletter" with the line "Sign up for our newsletter to stay up to date with all our latest news." One email field labelled "Email" with a required marker, placeholder you@yourcompany.example inside the field, and a SEND button. Submitting a valid address replaces the form area with the line "Your registration is completed". The field border colour transitions over 250ms with the house curve on focus, and the form container transitions opacity over 250ms with the house curve when the confirmation replaces it. Nothing is sent to a server.

## §9 Footer and region selector

The footer sits on white with a hairline top border. The left column carries the wordmark "carton current GROUP", three office addresses, and social links. The addresses are invented: Head Office, 14 Foundry Yard, Millbrook Quarter; Western Office, 8 Canal Works, Port Sable; Northern Office, 221 Assembly Row, Kestrel Bay. Social links read "Professional network" pointing to https://social.example/carton-current for company updates, and "Video channel" pointing to https://video.example/carton-current for product films. Social icons transition filter over 450ms with the house curve on hover. Footer avatar discs in the contact strip transform and fade over 450ms with the house curve.

Link columns follow: Sector, Case study, Solutions, and News as column headings with invented entries beneath each, then About Us, Support, Unsolicited Application, Careers Partner, and Contact as standalone links. Footer page items transition opacity over 450ms with the house curve on hover. The bottom bar reads "© 2025 Carton Current. All rights reserved." with a Legal Notice link; the year is 2025 exactly as specified here and must not be updated to the current year.

At the right of the bottom bar sits the region selector button labelled "North Region". Clicking it opens a popup listing four regions: West Region, North Region with a check mark as the current selection, South Region, and East Region. The popup list transitions over 250ms with the house curve, and each list item transitions background colour over 250ms with the house curve on hover, with the current row filled #d8e6ff.

## §10 Supporting pages

The Transfer Line page carries the single h1 "Transfer Line, a solution that keeps your logistics moving while maximizing your efficiency", an intro headed "Transfer and conveying solutions", and the h2 pair "A solution that keeps your logistics moving while maximizing your efficiency" and "Optimised transfer, guaranteed efficiency". Capacity figures appear as large numerals: 3600 parcels per hour, 119 tonnes per hour, 100 percent traceability. Benefit figures follow: plus 30 percent speed, plus 99 percent accuracy, 2.5 times productivity, minus 50 percent costs. A "How it works" block lists three steps: "Your packages arrive", "We design the ideal route", and "And it is running". Three expandable items follow: "Customised conveyor solutions", "A modular conveyor for all types of sites", and "Turnkey implementation and support"; they open on click at the 450ms house transition. A reliability block closes the page: "95 percent of problems solved remotely", "Around-the-clock hotline", and "150 plus years of cumulative experience".

The About page carries the single h1 "Carton Current Group, pioneers of intralogistics innovation", an intro stating the group was founded in 2014 and is listed on a growth market, and a statistics row: 260 equipped sites, 15 countries, 1M parcels managed every day, 140 experts, 13 years of intralogistics innovation. The h2 "More than just a manufacturer, a true partner" introduces four values: INNOVATION, RIGOUR, RELIABILITY, AGILITY. A sustainability block carries the h2 "A sustainable and responsible commitment", the h2 "Our approach for a more sustainable industry", and the h2 "A certified and recognized excellence" with invented labels Quality System 9001, Environment System 14001, Safety System 45001, plus a silver sustainability rating. An OUR TEAM block, a Key figures block, a six-milestone history timeline across 2014, 2017, 2020, 2022, 2024, and 2026, and a structure list of four invented subsidiaries, Carton Current West, North, South, and East, close the page.

The Contact page carries the single h1 "Let us discuss your logistics challenges". Form fields are Name, Company, Email, Phone, and Message, each required, a country selector defaulting to North Region, checkboxes "I am a robot" and "I agree to the privacy policy", and a SEND MY MESSAGE button. Field border colour and form opacity transition over 250ms with the house curve. Nothing is sent to a server; a valid submission confirms inline. Beside the form: write to hello@cartoncurrent.example for a reply within one working day, a fictional telephone number 555 010 2245 shown plainly, and five invented office addresses, the footer three plus 3 Dockside Parade, Aldermouth, and 77 Compass Walk, Vantage City.

The E-Merchant industry page carries the single h1 "Turning an online merchant logistics challenges into opportunities", an intro headed "Our solutions for online merchants", and a three-question accordion. The first, "How to better manage activity peaks and demand variations", expands to "Stock fluctuations, returns management, transport cut-offs and seasonality, your daily challenges demand optimal logistics organization and flexibility." plus Control and View and Receive and Dispatch cards. The others are "How to automate order preparation?" and "How can automation contribute to customer satisfaction?" A testimonial from invented operations director Ruth Ellison of invented retailer Pell and Marrow reads: "I have a great partner in Carton Current. I know that whenever something goes wrong, they will solve it." Its indicator reads "1 / 1" with both arrows disabled; preserve that exactly.

## §8A Motion Table

Source labels: CDP means rendered animation events captured in a local headless browser on 18 Dec 2026 (36 events, 1180 sampled frames, mobile emulation 390 by 844, headline 39.52px, no horizontal overflow); CSS means values measured in the served stylesheets; JS means literals found in the served script bundle, which contains a scroll-animation library, its scroll trigger plugin, a smooth-scroll library, and a character-splitting helper, with unmapped duration literals of 500ms, 0ms, 1000ms, and 1200ms and stagger literals of 0; Live means operated or seen in a desktop browser session. Trust order: CDP, then CSS, then JS, then Live. Reduced-motion handling was absent from the measured stylesheets, so every row records it as not stated; the build adds the honest equivalent described after the table.

| Movement | Trigger | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| Wordmark marquee loop | Always running | translateX 0 to -50 percent | 10000ms, infinite | linear | CDP and CSS |
| Header background, nav, underline, wordmark fill | Scroll or menu open | Colour and opacity states | 450ms | cubic-bezier(0.215, 0.61, 0.355, 1) | CDP and CSS and Live |
| Big call to action colour, icon background, icon, stroke | Hover | Rest to hover colours | 450ms each | cubic-bezier(0.215, 0.61, 0.355, 1) | CDP and CSS |
| Small link underline sweep | Hover | scaleX 0 to 1 | 450ms | cubic-bezier(0.215, 0.61, 0.355, 1) | CDP and CSS |
| Icon container background and stroke | Hover | Rest to hover | 450ms | cubic-bezier(0.215, 0.61, 0.355, 1) | CDP and CSS |
| Footer avatar discs | Hover or reveal | Transform and opacity | 450ms | cubic-bezier(0.215, 0.61, 0.355, 1) | CDP and CSS |
| Loader mark opacity | Page load | Opacity states | 250ms | ease | CDP and CSS, loader, not counted |
| Loader stroke draw | Page load | stroke-dashoffset draw | 500ms | cubic-bezier(0.215, 0.61, 0.355, 1) | CDP and CSS, loader, not counted |
| Loader exit | Load complete | Overlay away | 1000ms, delay 500ms | cubic-bezier(0.19, 1, 0.22, 1) | CSS and Live, loader, not counted |
| Headline character roll | Page load | Stacked copies roll up | calc(450ms + 25ms per character index) | cubic-bezier(0.19, 1, 0.22, 1) | CSS and Live |
| Large label character roll | Hover | Stacked copies roll up | calc(900ms times (0.75 + index/total times 0.5)); hover calc(112.5ms times same factor) | House curve | CSS |
| Card title character roll | Hover | Stacked copies roll up | calc(450ms times (1 + index/total)) | House curve | CSS |
| Small label character roll | Hover | Stacked copies roll up | calc(900ms times (0.75 + index/total times 0.5)); hover calc(112.5ms times same factor) | House curve | CSS |
| Video button text character roll | Hover | Stacked copies roll up | calc(250ms times (1 + index/total)) | House curve | CSS |
| Hero media panel reveal | Enter viewport | Fade and settle | 1200ms container, 1440ms media | cubic-bezier(0.215, 0.61, 0.355, 1) | CSS |
| Play button icon | Hover | Transform | 250ms | House curve | CSS |
| Mega-menu panel and tabs | Click SOLUTIONS | Closed to open, click again closes | 450ms; active underline 1350ms; tab icon 450ms | House curve; icon cubic-bezier(0.165, 0.84, 0.44, 1) | CSS and Live |
| Banner close button | Hover | Background change | 450ms | House curve | CSS |
| Solution and article card media | Hover | Image scale up | 450ms | House curve | CSS |
| Card bottom icon button | Hover | Background and stroke | 450ms | House curve | CSS |
| Arrow buttons | Hover | Background, icon, stroke | 450ms | House curve | CSS |
| Use-case carousel slides | Tab or arrow click | Slide change, no wrap | 900ms in, 1350ms out; tab opacity 450ms; image 450ms | House curve | CSS and Live |
| Software section reveals | Scroll into view | Opacity and marker transform | 450ms each | House curve | CSS and Live |
| Region selector popup | Click region button | Closed to open | 250ms list, 250ms item background | House curve | CSS and Live |
| Form field focus and form fade | Focus, submit | Border colour, opacity | 250ms | House curve | CSS |
| Footer links, socials, avatars | Hover | Opacity, filter, transform | 450ms | House curve | CSS |
| Video modal and close | Click watch, click close | Closed to open | 450ms; close cubic-bezier(0.645, 0.045, 0.355, 1) | House curve | CSS |
| Disabled-style controls | State change | Opacity | 450ms | House curve | CSS |
| Scroll reveals, headings and cards | Scroll into view | Fade and rise, once | 450ms house value | House curve | Live, duration from CSS system |
| Blur page transition | Route change | Blur enter and leave | 500ms | cubic-bezier(0.19, 1, 0.22, 1) | CSS only, not recorded live, do not build |
| Mega-menu tab image | Menu open | Transform | 450ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS only, not recorded live |
| Hero mute toggle | Video playing | Opacity | 450ms | House curve | CSS only, not recorded, do not build |
| Industry slider items | Slider move | Display change | 450ms | House curve | CSS only, not recorded, links navigate instead |
| Carousel preloader spin | Slide loading | Rotation loop | 1000ms infinite | linear | CSS only, loader, not counted |
| JS duration and stagger literals | Scripted animation | Unmapped | 500ms, 1000ms, 1200ms, stagger 0 | Not recorded | JS, unmapped, do not assign |

Reduced motion: not stated in the measured stylesheets. The build adds an honest equivalent: under a reduced-motion preference, the marquee, character rolls, loader, and scroll reveals are disabled, content appears in its final state immediately, and hover transitions shorten to opacity only. Free library alternatives: the scroll-animation library may be replaced with an IntersectionObserver plus CSS transitions at the same 450ms house values; the smooth-scroll library may be omitted entirely, since no scroll-linked value depends on it; the character splitter may be replaced with a twenty-line script that wraps each character in a span and sets its index custom property; the carousel may be replaced with a scroll-snap track plus the same tab and disabled-arrow logic.

## Responsive

One breakpoint governs the layout: at or below 768px every multi-column grid collapses to a single column, the header navigation stacks into a panel beneath the wordmark, the hero calls to action stack full width, the five solution cards and three article cards become one column, the use-case carousel keeps its tabs above the slide with arrows below, and the footer columns stack with the region selector last. The hero headline measures 39.52px at a 390px viewport width with no horizontal overflow, confirmed by mobile emulation. Hover-only treatments, including card media scale and character rolls, do not apply on touch; tap targets keep the same 450ms state transitions. The announcement banner wraps to two lines and its close button stays at the right edge. The mega-menu becomes a full-width stacked list. Nothing is hidden on mobile that exists on desktop, and no separate mobile content exists.

## What does not exist

There is no shop, cart, checkout, price, or currency figure. There is no search, no account, no login, and no member area. There is no autoplay hero video and no ambient hero motion; the hero panel is still. There is no mute toggle, no industry slider, and no blur page transition in the build, because none was recorded in use. There are no article pages, no jobs listing page, no legal page, and no translated editions; those links are placeholders. The carousel does not wrap, does not autoplay, and has no dot indicators. The testimonial carousel has one slide and two disabled arrows. Escape does not close the mega-menu. Forms send nothing to a server. No photograph of a person, no real client logo, and no map embed appears anywhere.

## Build

Build five static pages sharing one stylesheet and one script: home, transfer-line solution, about, contact, and online-merchant industry. Declare the palette and the house easing as custom properties once. Implement the loader so it always completes and removes itself. Implement the cookie banner with a stored dismissal, the announcement banner with a working close, the mega-menu as a click toggle that ignores Escape, the character splitter that wraps headline, label, and card-title characters with index and total custom properties driving the calc duration formulas, the use-case carousel with tabs and end-disabled arrows, the duplicated-list marquee at 10000ms linear infinite, the region popup, the accordion, the video modal with a placeholder panel, and both forms with required-field validation and inline confirmation. Use labelled placeholder boxes for every visual. Keep every timing in the motion table exactly as written, and leave every not-recorded movement unbuilt.

## Verify

Check that each page has exactly one h1 with the specified text. Check that the loader completes on first load and reload and never blocks content. Check that DECLINE dismisses the cookie banner across reload, that SOLUTIONS opens and closes the mega-menu by click and ignores Escape, that the carousel switches by tab and arrow with correct disabled ends, that the marquee loops seamlessly at 10000ms, that the region popup opens with the current region checked, that the accordion expands its first answer with two solution cards, that the testimonial arrows are disabled at one of one, and that both forms confirm inline without sending anything. Check at 390px width that the headline is near 39.52px with no horizontal overflow. Check that no price, currency symbol, real name, real address, or fetched image appears anywhere, and that every email address sits mid-sentence with words after it.
