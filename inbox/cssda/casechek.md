---
title: Trayline Health
sourceUrl: https://www.casechek.com
siteType: Tech & SaaS
author: agot
tags: healthcare-saas, supply-chain, hospital-operations, blue-corporate, testimonial-carousel
---

# Trayline Health

## Role

You are a senior front-end engineer building a single-page marketing site for a fictional healthcare software company. You work from this specification alone: every colour, size, duration, and easing value you need is stated here in exact numbers. Where a value is described as measured, reproduce it exactly rather than approximating it with a rounder number. Where this specification says a behaviour was not observed, do not invent a fancier version of it; build the plain, static equivalent.

## Goal

Build the complete homepage for Trayline Health, a fictional platform that coordinates surgical implant supply chains for hospitals: scheduling vendor representatives for operations, tracking instrument trays before, during, and after each procedure, and automating the purchase orders that follow bill-only implant use. The page is a long, corporate, trust-first marketing page in deep navy and bright clinical blue on white. It opens with a fixed header and a bold hero headline, proves itself with four animated counters, rotates six hospital testimonials in a carousel, explains a three-part approach, presents two product cards, walks through a success framework, shows a client logo slider, lists three news cards, and closes with a contact form and a dense footer. All brand names, people, hospitals, figures, and copy in this specification are fictional placeholders written for the build; use them as written and do not substitute real organisations.

## Rules

- One self-contained page. No external images, fonts, or scripts are required beyond a slider library; every photograph, logo, and portrait is a labelled placeholder box with a caption naming what belongs there.
- Never reproduce a real person's photograph. Testimonial portraits and team imagery are grey placeholder boxes labelled with the fictional role, for example "Portrait placeholder — operating room director".
- All motion must respect a reduced-motion preference: when the visitor prefers reduced motion, counters show their final values immediately, carousels stop auto-advancing, and every transition duration collapses to zero milliseconds.
- Interactive elements are real buttons and links with visible focus states. The dropdown menus open on hover for pointer users and on focus or click for keyboard users, and close with the Escape key.
- Keep the header fixed at the top of the viewport at all widths. Content must never hide beneath it; add top padding to the page equal to the header height.
- Numbers that describe money are written out in words in visible copy. Never use a currency symbol anywhere on the page.
- The contact email shown in the footer is hello@trayline-health.example and it appears mid-sentence in running text, never as the final token of a sentence.
- Do not add sections, badges, chat widgets, cookie banners, or popups that this specification does not describe.

# Replica Specification

## §1 Palette and type

The palette is a clinical blue system on white, measured from the reference stylesheet census:

- Primary blue: #0063c7 — primary buttons, links, counter numerals, icon discs.
- Deep blue: #004a94 — button hover state, darker headings accents, footer band.
- Bright accent blue: #2a74ed — secondary highlights, chart-like decorative strokes, active pagination.
- Ink navy: #112337 — headline text on light backgrounds.
- Near-black navy: #061c29 — darkest section background and footer base.
- Slate blue-grey: #537b92 — muted body copy, captions, secondary labels.
- Body grey: #222222 — default paragraph text where navy is too strong.
- Pale ice wash: #f2faff — alternating section background.
- Paler ice wash: #eef9ff — card fills inside white sections.
- White: #ffffff — page background and card surfaces.
- Success green: #467c45 — small positive indicators and check marks only.
- Alert red: #ff2a13 — form validation messages only; never decorative.
- Hairline grey: #cccccc — borders, dividers, placeholder box outlines.

Typography uses three geometric and humanist sans families. Headlines use Montserrat at weight 700 with tight line-height of 1.1 and letter-spacing of minus 0.5 pixels at display sizes. Body copy uses DM Sans at weight 400, size 18 pixels, line-height 1.6. Small labels, captions, and footer text use Lato at weight 400 or 700, sizes 14 to 16 pixels. If those families are unavailable, fall back to a system sans stack in the same order of roles: display sans for headlines, neutral sans for body, compact sans for labels. The hero headline is 55 pixels on desktop, section headlines are 45 to 50 pixels, card titles are 24 pixels, and eyebrow labels are 14 pixels, uppercase, letter-spacing 2 pixels, in primary blue #0063c7. Body text is never smaller than 15 pixels outside the footer.

Layout rhythm: content column maximum width 1200 pixels, side padding 24 pixels on desktop and 16 pixels on small screens. Sections have 96 pixels of vertical padding on desktop and 56 pixels on mobile. Cards use a 12-pixel corner radius and a soft shadow of 0 8px 30px rgba(17, 35, 55, 0.08). Buttons are pill-adjacent rectangles with an 8-pixel radius, 16 pixels of vertical padding, and 32 pixels of horizontal padding, set in Montserrat weight 600 at 16 pixels.

## §2 Fixed header and navigation

The header is fixed, full width, white at rest with a hairline bottom border in #cccccc at forty percent opacity, and 80 pixels tall on desktop. Left: the wordmark "Trayline Health" in Montserrat 700 at 26 pixels, ink navy #112337, with a small tray-grid glyph placeholder box of 34 by 34 pixels in primary blue to its left. Centre-right: the primary navigation with five items — Home, Solutions, Insights, The Team, Events. Solutions and Insights each carry a small downward chevron and a dropdown panel. The Solutions dropdown contains two links, "Procurement Solution" and "Payment Solution". The Insights dropdown contains three links, "Thought Leadership", "Blog", and "News". The Team item's dropdown contains one link, "Careers". Right: a solid primary-blue button labelled "Request a Demo" in white text.

Dropdown panels are white, 260 pixels wide, 12-pixel radius, the standard card shadow, 12 pixels of internal padding, and links stacked at 44-pixel row height in DM Sans 16 pixels, ink navy, with a pale ice #f2faff background on hover. The panel opens by fading opacity from 0 to 1 and translating from 8 pixels above its resting position to 0, over 200 milliseconds with the default ease curve; the submenu container transition is measured at 200 milliseconds for transform and opacity. Individual menu links transition colour over 150 milliseconds with ease, measured in rendered capture on every menu item. The header itself transitions background colour and box-shadow over 300 milliseconds with ease-out when the page scrolls: at rest it is flat white, and after scrolling 40 pixels it gains the card shadow. The demo button transitions all properties over 300 milliseconds; on hover its background moves from #0063c7 to #004a94 and it lifts by 2 pixels. On screens narrower than 1024 pixels the centre navigation collapses behind a burger button at the right; tapping it opens a full-width white panel under the header with the same links stacked, submenus expanded inline, and the demo button full width at the bottom. The mobile panel fades and slides over 300 milliseconds ease-out.

## §3 Hero

The hero sits on a white-to-pale-ice vertical gradient, from #ffffff at the top to #f2faff at the bottom, with 140 pixels of top padding to clear the fixed header and 96 pixels at the bottom. The layout is two columns on desktop: text left at fifty-five percent width, visual right at forty-five percent. An eyebrow label reads "IMPLANT SUPPLY CHAIN PLATFORM" in primary blue. The headline, in Montserrat 700 at 55 pixels, ink navy, reads "Innovate Your Implant Supply Chain" with a small superscript trademark-style mark after the final word. Beneath it, an 18-pixel DM Sans paragraph in slate #537b92 reads: "From procurement to payment, Trayline Health automates the workflows behind every vendor-supported procedure, so the right representative, the right trays, and the right paperwork arrive together, every time." Two buttons follow in a row with a 16-pixel gap: a solid primary button "Learn More" and an outlined button "Get Support" with a 2-pixel #0063c7 border, blue text, and a white background that fills pale ice on hover. Both buttons transition all properties over 300 milliseconds, the measured button transition for this design.

The right visual is a layered composition of placeholder panels suggesting a scheduling dashboard: a large rounded rectangle, 520 by 420 pixels, white with the card shadow, containing a header strip in deep blue #004a94, three rows of pale ice #eef9ff bars of decreasing width, a green #467c45 check disc, and a small caption inside reading "Dashboard placeholder — case schedule board". A smaller floating card overlaps its lower-left corner by 40 pixels, showing a tray-status checklist placeholder with three ticked rows. A thin bright-blue #2a74ed arc decoration sits behind the main panel, offset up and to the right. There is no hero video and no autoplaying media anywhere in this design; the hero is entirely static apart from button hovers. On mobile the columns stack, the headline drops to 35 pixels (the measured mobile headline size at a 390-pixel viewport), and the visual panel becomes full width below the buttons.

## §4 Results counters band

Directly under the hero, a white band headed "Result + Experience" in Montserrat 700 at 45 pixels, centred, ink navy. Below the heading, four counters in a row, each a large numeral in Montserrat 700 at 50 pixels in primary blue, with a label beneath in Lato 16 pixels slate. The four fictional figures are: plus two million, labelled "Surgical Cases Managed", shown as a plus sign, the numeral 2, and the suffix letter M; ninety-seven percent, labelled "Average Representative Compliance"; eighty percent, labelled "Reduction of Manual Labour" with an asterisk; and greater than ninety-nine percent, labelled "Record Accuracy". The counters animate when the band first scrolls into view: the two-million counter counts from zero over 500 milliseconds, and the three percentage counters count from zero over 2000 milliseconds each, all with an ease-out feel and whole-number steps, ending exactly on their final values. These durations are measured values from the reference markup and must be reproduced exactly. Under the row, a centred footnote in 14-pixel Lato slate reads: "Example: one hundred million in bill-only transaction value once required seventeen thousand hours of manual work each year; after adoption it required three thousand hours, a reduction of eighty-two percent." The amount is written in words with no currency symbol. On mobile the four counters become a two-by-two grid.

## §5 Testimonial carousel

Next, a pale ice #f2faff section containing a single wide testimonial carousel. Each slide is a white card, 12-pixel radius, card shadow, 48 pixels of padding, with a large decorative quotation mark in bright blue #2a74ed at the top-left, the quote in DM Sans 20 pixels ink navy at line-height 1.6, and an attribution line in Lato 16 pixels: a fictional name and role, for example "Marta K, Surgical Implant Coordinator, Northgate Health". Six fictional testimonials rotate, covering these themes in order: replacing repeated phone calls to vendors with a few clicks; saving a coordinator two hours a day; the vendor feeling like an extension of the hospital team; reassigning one and a half full-time roles after the savings; a fast installation across fifteen workstations that did not disturb existing settings; and tray labelling being a better process rather than a sticker. Write each quote in two to four sentences of plain, credible workplace language; do not copy any real testimonial.

The carousel is a swipeable slider with looped slides, previous and next arrow buttons at the sides, and pagination bullets beneath. Slide changes transition the track transform over 1000 milliseconds with ease, the measured rendered duration for the slider wrapper. Pagination bullets are 10-pixel discs in #cccccc; the active bullet is primary blue and stretches to a 28-pixel pill, transitioning width and margin over 300 milliseconds with ease, measured on the rendered bullets. Arrows are 48-pixel white discs with a blue chevron, card shadow, transitioning all properties over 300 milliseconds ease on hover, when they fill primary blue and the chevron turns white. Autoplay advances every 5000 milliseconds and pauses on hover, focus, or touch. On mobile the arrows hide and only bullets and swipe remain.

## §6 Approach — three pillars

A white section headed "Our Approach" at 45 pixels, with an introductory paragraph centred at a maximum width of 760 pixels: "Specialising in the complex, nuanced implant supply chain, we deliver simple solutions with high-touch service for your biggest operational challenges." Below, three columns with a 32-pixel gap, each containing a 64-pixel pale ice disc with a line-icon placeholder, a 24-pixel Montserrat title, a paragraph, and a text link with a rightward arrow. The pillars are: "Your Partner in Continuous Process Improvement", about subject-matter experts working as an extension of the hospital team across supply chain, perioperative, and sterile processing departments, linking to "Learn more about our team of experts"; "Built for Your Enterprise", about building the product with hospital partners and plug-and-play integrations that scale across a whole health system, linking to "Learn more about our collaborative partnerships"; and "Complex Workflows Made Easy", about applying lean principles and total quality management inside hospital and vendor ecosystems so everything is ready for surgery, linking to "Learn more about our solutions". The text links carry an underline grow effect: a background underline that expands from zero to full width over 250 milliseconds with cubic-bezier(0.785, 0.135, 0.15, 0.86), a measured easing from the reference stylesheet. Cards lift 4 pixels on hover with the shadow deepening, over 300 milliseconds. On tablet the three columns become one column of horizontal rows; on mobile they stack centred.

## §7 Two product cards

A deep navy #061c29 section with an eyebrow "VENDOR CASE MANAGEMENT" in bright blue, a white 45-pixel headline "A Better Way to Manage Vendors and Their Inventory", and two large cards side by side. Each card is white, 12-pixel radius, 40 pixels of padding, with a small blue icon disc, a 24-pixel title, a paragraph, a three-item check list in green #467c45 ticks, and a solid primary button. The first card, "Surgical Case Coordination and Tray Tracking", explains confirming the right representative for the right case, managing vendor support requests inside the hospital record system, and tracking tray status in real time before, during, and after the procedure; its button reads "Explore Procurement". The second card, "Bill-Only Automation", explains a cloud-based automated bill-only flow integrated with the episode of care, automatic bill reconciliation, and purchase order generation through a five-way match; its button reads "Explore Payment". Card hover raises the card 6 pixels and deepens the shadow over 300 milliseconds ease. Beneath the cards, a centred line in pale text reads: "Your surgical safety net — an extension of your team, ensuring everything is ready for surgery." followed by "Transparency leads to accountability: get the data you need to drive meaningful change." On mobile the cards stack.

## §8 Success framework and logo slider

A white section headed "Ensuring Your Success" with a short paragraph about learning how customers achieved clinical and financial outcomes, then a row of four numbered steps connected by a hairline: 01 Assess, 02 Integrate, 03 Adopt, 04 Optimise, each with two lines of supporting text. The step numerals are Montserrat 700 at 34 pixels in bright blue #2a74ed; the connecting line fills with primary blue from left to right over 1000 milliseconds ease when the section scrolls into view. Below the steps, a client logo slider: a single row of eight fictional hospital wordmarks as grey placeholder boxes, each 180 by 64 pixels, labelled "Logo placeholder" plus a fictional system name such as Northgate Health, Riverbend Medical, or St Alden's. The slider loops continuously, sliding one logo at a time with the same 1000-millisecond ease track transition and 300-millisecond bullet transitions as the testimonial carousel, and pauses on hover. Logos render in slate grey at sixty percent opacity and reach full opacity on hover over 300 milliseconds.

## §9 News cards

A pale ice section headed "Let Our Results Do the Talking", then a subheading row "Latest News" with a "View Results" text link at the right using the 250-millisecond underline grow effect. Three article cards in a row, each white with a 12-pixel radius: a 16:9 image placeholder box labelled "Article image placeholder", a category eyebrow in primary blue, a 20-pixel Montserrat title, a two-line excerpt in slate, and a "Read More" link. The three fictional articles are: a ranking story about reducing the cost of care through bill-only spend analysis; a leaders' survey story naming the platform the top emerging solution for cost-of-care reduction; and a conference announcement story about the same ranking being unveiled at a fictional health innovation summit. Card images sit inside an overflow-hidden frame; on hover the placeholder scales from 1 to 1.05 over 300 milliseconds ease while an overlay fades in with opacity over 200 milliseconds ease-in-out and a rising caption translating up over 250 milliseconds with cubic-bezier(0.19, 1, 0.22, 1), the measured overlay pairing from the reference stylesheet. Dates on the cards are written as month and year only, in the recent past, with no day numbers that imply a real publication.

## §10 Contact section and footer

The final content section is white, two columns: left, a 45-pixel headline "Contact Us", a paragraph inviting the visitor to explain how the team can help, and contact rows with small blue icon discs — a fictional phone number written with a 555 exchange so it cannot belong to a real subscriber, and a sentence reading "Prefer email? Write to hello@trayline-health.example and a representative will reply within one business day." so the address sits mid-sentence. Right, a form card on pale ice #f2faff with labelled fields: first name, last name, work email, organisation, role as a select with options for supply chain, perioperative services, sterile processing, finance, and other, and a message textarea. Inputs are white, 52 pixels tall, 8-pixel radius, hairline border, 16-pixel DM Sans text; on focus the border turns primary blue and a soft blue ring appears, transitioning border colour and shadow over 200 milliseconds ease. The submit button is full width, solid primary blue, labelled "Request a Demo", transitioning all properties over 300 milliseconds and darkening to #004a94 on hover. Submitting with empty required fields shows inline validation messages in alert red #ff2a13 under each field and moves focus to the first error; a valid submission replaces the form with a thank-you panel and a green check disc. No data leaves the page.

The footer is deep navy #061c29 with four columns: the wordmark and a two-line summary; Solutions links; Company links including The Team, Careers, and Events; and a compliance column noting a fictional security certification and a "Security and Privacy Policy" link. A bottom bar separated by a hairline carries a copyright line with the fictional company name and the current year, plus Privacy and Terms links. Footer links are pale slate, transitioning colour over 300 milliseconds ease-out to white on hover, the measured footer link behaviour. On mobile the columns stack two per row, then one.

## §8A Motion Table

| Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|
| Page scroll past 40px | Fixed header background and shadow | flat white → white with card shadow | 300 / 0 / 0 | ease-out | CDP rendered |
| Hover or focus on nav item | Dropdown panel opacity and translateY | 0, -8px → 1, 0 | 200 / 0 / 0 | ease | CSS measured |
| Hover on menu link | Menu link colour | ink navy → primary blue | 150 / 0 / 0 | ease | CDP rendered |
| Hover on any button | Button background and lift | #0063c7, 0 → #004a94, -2px | 300 / 0 / 0 | ease | CSS measured |
| Counters band enters viewport | Two-million counter value | 0 → 2 (suffix M) | 500 / 0 / 0 | ease-out | JS literal in markup |
| Counters band enters viewport | Three percentage counters value | 0 → 97, 80, 99 | 2000 / 0 / 0 | ease-out | JS literal in markup |
| Carousel autoplay or arrow click | Testimonial track transform | slide n → slide n+1 | 1000 / 5000 autoplay interval / 0 | ease | CDP rendered |
| Carousel slide change | Pagination bullet width and margin | 10px disc → 28px pill | 300 / 0 / 0 | ease | CDP rendered |
| Hover on text link | Underline background-size | 0% → 100% width | 250 / 0 / 0 | cubic-bezier(0.785, 0.135, 0.15, 0.86) | CSS measured |
| Hover on news card | Image placeholder scale | 1 → 1.05 | 300 / 0 / 0 | ease | CSS measured |
| Hover on news card | Overlay opacity | 0 → 1 | 200 / 0 / 0 | ease-in-out | CSS measured |
| Hover on news card | Overlay caption translateY | 12px → 0 | 250 / 0 / 0 | cubic-bezier(0.19, 1, 0.22, 1) | CSS measured |
| Success steps enter viewport | Connector line fill width | 0% → 100% | 1000 / 0 / 0 | ease | CSS measured |
| Logo slider autoplay | Logo track transform | logo n → logo n+1 | 1000 / 3000 interval / 0 | ease | CDP rendered |
| Focus on form input | Border colour and focus ring | hairline → primary blue with ring | 200 / 0 / 0 | ease | CSS measured |
| Mobile menu toggle | Mobile nav panel opacity and translateY | 0, -12px → 1, 0 | 300 / 0 / 0 | ease-out | CSS measured |
| Hover on footer link | Link colour | pale slate → white | 300 / 0 / 0 | ease-out | CDP rendered |
| Loading spinner (form submit) | Spinner rotation | 0deg → 360deg, infinite | 1000 / 0 / 0 | linear | CSS measured |

Motion notes: the dominant measured rhythm of this design is 300 milliseconds ease or ease-out for interface feedback, with 150 to 250 milliseconds for small link and overlay details and 1000 milliseconds for slider travel. No spring physics, scroll-jacking, parallax, or entrance choreography beyond the counters and connector line was observed; do not add any. A fade-in keyframe exists in the reference styles for generic blocks, but no specific element was observed using it on this page, so it is not assigned to any section here.

## Responsive

Breakpoints follow the measured media queries: 1200, 1024, 991, 767, and 576 pixels. Above 1200 pixels the content column is capped at 1200 pixels and centred. At 1024 pixels and below, the header navigation collapses to the burger pattern, the hero columns stack with text first, and section headlines drop from 45 to 38 pixels. At 991 pixels and below, the three approach pillars and three news cards become a single column, and the two product cards stack. At 767 pixels and below, section padding drops to 56 pixels vertical, the hero headline is 35 pixels (measured at a 390-pixel viewport, where the page shows no horizontal overflow), counters form a two-by-two grid, carousel arrows hide, and the contact columns stack with the form second. At 576 pixels and below, buttons in the hero become full width and stacked, footer columns go one per row, and form fields go single column. Touch targets are at least 44 pixels tall at every width.

## What does not exist

There is no hero video, background video, or autoplaying media of any kind. There is no dark mode toggle, language switcher, search box, pricing table, or live chat widget. There are no scroll-triggered reveal animations on headlines or cards beyond the counters and the success connector line; sections are simply present as the visitor scrolls. There is no sticky call-to-action bar, exit popup, or cookie banner in this specification. Testimonial slides do not include star ratings, company logos, or photographs of real people. The form has no file upload, no captcha widget, and no multi-step flow.

## Build

Build one page with semantic landmarks: header, nav, main with one section per numbered part above, and footer. Use a slider library with loop, autoplay, pagination, and navigation support, or implement the two carousels with a transform-based track that reproduces the stated durations exactly; a free, dependency-light slider is preferred over a heavy framework. Counters use an intersection observer with a threshold of 0.4 so they start when the band is substantially visible, animate with requestAnimationFrame over the stated durations, and run once only. Dropdowns are CSS-driven for hover with a small script for focus, click, and Escape handling. All placeholder boxes are divs with a dashed hairline border, pale ice fill, centred slate caption text, and the exact aspect ratios stated. Keep every colour as a named variable matching the palette hex values. The page must work with scripts disabled except for the carousels and counters, which then show their first slide and final values statically.

## Verify

Check the following before calling the build done. Header stays fixed and gains its shadow after scrolling, dropdowns open by hover, focus, and click, and close on Escape. Counters run once, over 500 and 2000 milliseconds respectively, and land exactly on their final fictional values. Both carousels loop, pause on hover, and travel in 1000 milliseconds with 300-millisecond bullet morphs. Every hover transition matches the motion table durations and easings. At 390 pixels wide there is no horizontal scrolling, the hero headline is 35 pixels, and counters sit two by two. With reduced motion enabled, counters are instant, carousels do not autoplay, and transitions are zero. No currency symbol appears anywhere, the only email address is the fictional example address sitting mid-sentence, and every photograph or logo is a labelled placeholder.
