---
title: Northbeam Outreach
sourceUrl: https://www.aconiagtm.com/
siteType: Agency & Studio
author: tole
tags: outbound, b2b, landing page, pricing, faq
---

# Northbeam Outreach

## Role

You are a senior front-end builder recreating a single-page marketing site for a fictional outbound-sales studio. Build it as one self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the FAQ accordion and gentle link hover states. Do not use a framework, a build step, external fonts, external images, or any third-party script. Every visual asset is a labelled placeholder box drawn with CSS, so the finished page works offline and contains no borrowed artwork, photography, logos, or copy.

## Goal

The page sells short, human-led outbound calling sprints to business-to-business software teams. A visitor should understand, within one screen, that the studio finds decision makers, holds real conversations, and returns qualified meetings plus market intelligence without a long contract. Scrolling then answers four objections in order: why in-house outbound stalls, how a sprint runs, what past clients say, and what it costs. The single conversion action everywhere is booking an introductory call; secondary links jump to the process, pricing, and questions sections on the same page.

## Rules

- Fictionalise everything: the brand, people, client sectors, figures, prices, and all body copy in this specification are invented for the replica and must be used as written here, not replaced with any real company's wording.
- Use only the seven measured colours listed in the palette section. Do not introduce additional hex values anywhere, including shadows, borders, gradients, or placeholder fills; derive tints with opacity on those colours instead.
- Set type by character only: a neutral grotesque sans for headings and a clean humanist sans for body text, both from the system font stack. Never name or load a proprietary typeface.
- Media are labelled placeholder boxes with a short caption inside, such as "Placeholder: dashboard screenshot". Never hot-link, embed, or imitate a real photograph, logo, or product screenshot.
- Contact details use a `.example` address only, for example `hello@northbeam.example`. Never use a real domain for email or outbound links.
- Do not build a cookie banner, consent dialog, newsletter modal, chat widget, exit-intent popup, or sticky sales bar. None of those belong on this page.
- Motion is restrained: the only measured animation is a 400 ms opacity fade on link hover. Do not add scroll-jacking, parallax, marquees, counters, carousels that auto-advance, or entrance choreography beyond what the motion table records.
- Keep the layout honest at small widths: one column, full-width cards, and tap targets at least 44 px tall. Nothing may overflow horizontally at 390 px.

# Replica Specification

## §1 Palette and type

Measured colours, seven in total, and no others:

- Warm paper `#faf8f5` — the page background and the fill of raised cards on white.
- Ink `#27251e` — primary text, headings, and the dark call-to-action button fill.
- Pure black `#000` — reserved for the strongest small labels and icon strokes inside placeholder boxes.
- White `#fff` — card surfaces, the pricing panel, and text on the dark button.
- Pale stone `#e9e9e9` — hairline borders, dividers, and the track behind file rows.
- Mid grey `#8a8a8a` — secondary text, captions, file metadata, and footer small print.
- Soft apricot `#fdeee3` — the single warm accent wash behind the hero deliverables card and the recommended pricing badge.

The overall impression is a quiet, editorial off-white page: warm paper everywhere, white cards lifted only by a pale stone hairline rather than heavy shadow, ink text with generous line height, and apricot used sparingly so it reads as a highlight rather than a brand colour. Corners are small and consistent: roughly 3–5 px on cards, file rows, and inputs, 10 px on the largest panels, and fully pill-shaped (800 px radius) on buttons and badges. Borders are 1 px solid pale stone; shadows, where needed, are a soft black at low opacity, never a coloured shadow.

Typography is a two-voice sans system. Headings use a neutral grotesque character — tight letter spacing, medium weight, sentence case, never all-caps except for tiny eyebrow labels. Body copy uses a clean humanist sans at a comfortable reading size. Measured sizes to reproduce: hero headline around 50 px on desktop stepping down through 40 px and 34 px at narrower widths; section headings 32–40 px; card titles 20–22 px; lead paragraphs 17–18 px; body text 16 px; small labels and metadata 12–14 px, with 13 px the workhorse for captions and file rows. Line height sits near 1.15 for headlines and 1.5 for paragraphs. Eyebrow labels above section headings are 12–13 px, letter-spaced, mid grey, and short — one or two words.

Spacing follows an eight-point rhythm: section padding of roughly 96 px vertically on desktop and 56 px on mobile, a centred content column near 1120 px wide with 24 px side gutters, 24 px gaps between cards, and 16 px internal padding on small rows. The page is long — several full screens — and each section is separated by whitespace and a hairline, not by alternating dark bands. There is no dark section; even the closing call to action stays on warm paper.

## Header and navigation

A slim top bar sits on the warm paper background, not sticky-frosted and not shadowed beyond a hairline beneath it. On the left, a small square placeholder mark (labelled "Placeholder: logo mark", about 28 px) followed by the wordmark "Northbeam Outreach" in 16 px medium ink. In the centre or right, three text links — "How it works", "Pricing", "FAQ" — each anchoring to its section on this page. On the far right, a dark pill button labelled "Book a call" with white text, linking to the contact anchor at the foot of the page. On mobile the three text links collapse away and only the wordmark and the "Book a call" pill remain visible; do not build a hamburger menu, drawer, or overlay navigation, because the page is short enough that the single call to action is the only essential control. Link hover fades opacity as recorded in the motion table; there is no underline animation, background sweep, or colour change.

## Hero

The hero opens with a small eyebrow line, "Outbound sprints for B2B software", in mid grey, followed by the headline "Hear what your market actually thinks." set large in ink across two lines. Beneath it, a lead paragraph of two sentences: "Qualified meetings and honest buyer feedback, delivered to your calendar and inbox. Twelve sectors covered across three English-speaking markets." A single dark pill button, "Leave it with us →", sits below the paragraph, with a quiet secondary text link beside it reading "See how it works". To the right of the copy — or below it on mobile — sits the apricot-washed deliverables card described next, so the promise and the proof share the first screen. Keep the hero airy: no background photograph, no gradient mesh, no floating badges, and no logo strip of client names. A small reassurance line under the buttons reads "No long-term commitment. First dials inside three working days." in 13 px mid grey.

## Deliverables card

Inside the hero, a white card with 10 px corners and a pale stone border presents what a client receives. Its heading reads "Your meetings, contacts, and intel — all in one place", with a smaller line above it, "Sprint deliverables", as an eyebrow. Below the heading, a stack of five file rows, each a white strip with a 5 px corner, a tiny placeholder file icon on the left, a filename in 14 px ink, and a muted size or type note on the right. The fictional filenames are: "Contact Data.csv", "Call Recordings.zip", "Performance Summary.xlsx", "Market Findings.pdf", and "Sprint Report.pdf". Above the card, offset to one side, a small notification-style chip shows a placeholder avatar circle, the text "+2 meetings booked", and a sub-line "Head of Sales · 4 recipients", suggesting a calendar invite landing in an inbox. The chip is decorative and static; it does not slide in, pulse, or dismiss. The whole card is a labelled placeholder composition — build it from boxes and text, not from a screenshot.

## Why outbound stalls

The next section is headed "Why most outbound never gets going", with a supporting paragraph: "The demand for your product is already there. Most outbound simply is not organised well enough to surface it — too broad, too slow, and too far from the conversations that explain how decisions really get made." Below, three equal white cards in a row (stacking on mobile), each with an eyebrow label, a large figure, and two lines of explanation. Card one: eyebrow "The Cost", figure "£900+", text "in software seats, CRM licences, and onboarding before a single dial is made." Card two: eyebrow "The Lag", figure "3+ months", text "spent onboarding and aligning, only to learn the script does not land." Card three: eyebrow "The Clutter", figure "0 pipeline", text "CRM clutter, weekly one-to-ones, and admin that does nothing for your pipeline." Figures are set at about 34 px in ink; eyebrows are 12 px mid grey; body text is 16 px. No icons are required inside these cards — the figure is the visual anchor.

## How it works

This section carries the anchor used by the header link and is headed "72 hours to first dial", with the paragraph "Real conversations with real decision makers. You get meetings, market feedback, and clean data back fast enough to act on." and a text link "Get started →". Beneath, four numbered steps run as a two-by-two grid on desktop and a single column on mobile. Each step shows a large muted numeral ("01" to "04"), a title at 20 px, and two lines of body text. Step one, "List, script, and first dial within 72 hours": "Share your URL. We build the persona, the pitch, and the prospect list from what is already converting." Step two, "Ideal-customer and value-proposition alignment": "Tactical alignment with your sign-off on the target profile and the script. We do not move until you are fully synced." Step three, "Real conversations with decision makers": "Human-led calls, with only qualified interactions ever reaching your CRM." Step four, "Meetings, market intel, and clean data delivered back": "Zero-friction handover in the format that suits your team and your system." Numerals are mid grey at about 26 px; a hairline separates each step from the next on mobile.

## Testimonials

Headed "What clients say", with the sub-line "Real results from real sprints." Four quote cards appear in a two-by-two grid on desktop and one column on mobile. Each card is white with a pale stone border, the quote in 17–18 px ink, and an attribution block beneath: sector and region on one line in 14 px, role beneath in 13 px mid grey. The fictional quotes are: "Professional, tenacious, and resilient. The team refined our go-to-market approach and then executed it beautifully." — Managed services · United Kingdom, Fractional Chief Revenue Officer. "Excellent cold-calling. A high volume of work, executives engaged properly, and two six-figure opportunities sourced within a few weeks." — Legal technology · Europe, Fractional Sales Director. "A genuinely valuable contribution. Fresh perspectives and outreach angles we would never have explored ourselves." — HR software · Canada, Head of Sales. "They worked with our existing setup, helped craft a new script, and got meetings booked." — Construction software · United States, Head of Sales. Do not add star ratings, headshots, company logos, or a carousel; the cards are static and fully visible. A placeholder avatar circle may sit beside each attribution, labelled as a placeholder, but initials in a pale stone circle are equally acceptable.

## Pricing

The pricing section is headed "Ready when you are", with the line "The tools, the process, and the people are already in place." Two main cards sit side by side on desktop and stack on mobile. The first, "Calling Sprint", is described as "Validate demand before committing to outbound", priced at "£850" with the qualifier "two weeks". Its feature list, each item preceded by a small tick drawn in ink, reads: "Ideal-customer definition", "Prospect list creation", "Calling script development", "100 dials per day", "Qualified meetings booked", and "Market feedback and call notes". Its button is an outlined pill, "Start your sprint →". The second card, "Monthly Retainer", carries an apricot badge reading "Recommended", the description "Build a predictable pipeline", and the price "From £850 / month" with the qualifier "ongoing". Its features: "Weekly list refresh", "Meeting booking", "Weekly reporting", "Monthly strategy reviews", "Dedicated caller", and "Scalable volume". Its button is the dark filled pill, "Build your pipeline →", making it the visually preferred option. Prices are set near 40 px; feature text is 16 px with 12 px vertical rhythm; ticks must not introduce a new colour.

Below the two cards, a sub-section titled "Monthly retainer options" with the line "Choose the capacity that fits your goals" presents three narrower tier cards. "Foundation" at "£2,200 / month" for early-stage teams: "100 dials per day", "Weekly reporting", "Monthly strategy session". "Growth" at "£3,600 / month" for growing teams: "250 dials per day", "Weekly reporting", "Monthly strategy session", "A/B script testing". "Scale" at "Price on application" for enterprise teams: "500 dials per day", "Multi-caller coverage", "A/B script testing". Under the tiers, a single centred line asks "Need additional volume, international coverage, or a custom engagement?" followed by a text link "Speak with the founder →". No toggle between monthly and annual billing, no currency switcher, and no comparison table beyond these cards.

## Closing call to action

A centred closing block repeats the core promise at heading size: "Run your first sprint. Real conversations, real pipeline." Beneath it, one dark pill button, "Leave it with us →", and a muted line giving the fictional contact address `hello@northbeam.example` for anyone who prefers email. The block sits on warm paper with generous vertical padding and a hairline above it; it is not a dark banner, not a form, and contains no input fields, calendar embed, or scheduling widget. Booking is represented by the button and the email address only.

## Frequently asked questions

The final content section is headed "Frequently asked questions" with the sub-line "Everything you are wondering." and an introductory sentence: "We know a low headline price for hundreds of dials sounds like a catch. It is not." Five questions follow as an accordion list separated by hairlines, each row showing the question in 17 px ink and a plus/minus indicator at the right edge. The fictional questions are: "You are calling my prospects — will you burn my brand?", "What happens to the data? Do I own it?", "Hundreds of dials or dozens of conversations — which is it?", "What if my niche is too technical for an agency?", and "Can you really start within 72 hours?". Answers were not captured in the measured evidence, so write short, sensible fictional answers of two or three sentences each, in the same plain tone, and keep them consistent with the pricing and process claims above. Only one answer should be open at a time; the first may start open. The accordion expansion itself has no measured timing, so use an instant toggle or a height change with duration recorded as not recorded in the motion table — do not invent a millisecond value for it.

## Footer

The footer is a quiet block on warm paper with a hairline above it. On the left, the placeholder logo mark and wordmark again, with the contact address `hello@northbeam.example` beneath in 14 px. In the middle, a "Legal" column with two text links, "Terms of service" and "Privacy policy", pointing at in-page anchors or `.example` addresses. On the right, a "Support" label with the same email address. The bottom line, in 12–13 px mid grey, reads "© 2026 Northbeam Outreach Ltd. All rights reserved." No social icons, newsletter field, address block, or badge row belongs in the footer.

## §8A Motion Table

Motion evidence comes from rendered capture at desktop (1440 × 900) and mobile (390 × 844) widths, reconciled against the page's own inline styles. The inline styles contain no transition declarations, no animation declarations, and no keyframes; the only measured motion is driven at runtime on link elements. Zero-duration no-op events and cancellation bookkeeping were excluded from the genuine counts. No consent, loader, preloader, spinner, skeleton, or progress artifacts were observed, and no click targets were recorded in either viewport, so nothing below is a click animation.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover on / hover off | Header, hero, pricing, and footer text links and pill buttons (anchor elements) | Opacity fades down toward roughly one-half while hovered, then returns to full opacity | 400 ms | Spring-like overshoot curve (sampled easing that passes slightly beyond its end value before settling) | Rendered capture: 36 genuine started events on desktop, 43 on mobile, every one 400 ms with 0 ms delay on anchor elements |
| Scroll into view | Section headings, cards, steps, testimonials, pricing | No entrance animation recorded | not recorded | not recorded | Full-page scroll in both viewports produced no additional genuine events beyond link hover |
| Page load | Hero copy and deliverables card | No load-in animation recorded | not recorded | not recorded | No genuine events fired before interaction in either viewport |
| Click / tap | FAQ accordion rows | Answer expands or collapses | not recorded | not recorded | No click targets were recorded; timing is unobserved and must not be invented |
| Click / tap | "Book a call" and other pill buttons | Navigation to an in-page anchor | not recorded | not recorded | Anchor behaviour only; no animated transition measured |
| Ambient / looping | Any element | None observed | not recorded | not recorded | No infinite or repeating animation in either viewport |

Implementation note: reproduce the hover fade with a 400 ms opacity transition on anchor elements, easing with a gentle overshoot so the fade settles rather than stopping abruptly, and honour reduced-motion preferences by removing the transition entirely under that media query. Do not add hover lifts, shadows, scales, or colour changes, because none were measured.

## Responsive

Measured breakpoints cluster around three bands: up to about 810 px (mobile), roughly 810–1440 px (tablet and small desktop), and 1440 px and above (large desktop). The content column stays centred with side gutters in every band; it does not stretch edge to edge on wide screens. At desktop width the hero is two columns (copy left, deliverables card right), the three problem cards and three pricing tiers sit in rows, and steps and testimonials form two-by-two grids. In the middle band, grids hold two columns where space allows and the hero card moves below the headline if the columns would squeeze. At mobile width everything becomes one column in reading order: header with wordmark and call button only, hero copy, deliverables card, problem cards stacked, steps stacked with hairlines, testimonials stacked, pricing cards stacked with the recommended card second, tiers stacked, closing call to action, FAQ, then footer columns stacked. Headline sizes step down from about 50 px through 40 px to 34 px; body text stays at 16 px so nothing needs pinch-zooming. Both a desktop and a mobile capture completed successfully for this specification, so both layouts above are evidence-based rather than guessed; the middle band is inferred from the measured breakpoints and should be checked visually at about 1024 px during verification.

## What does not exist

There is no cookie or consent banner, no modal or popup of any kind, no chat widget, no newsletter form, no contact form, no calendar or scheduling embed, no client logo strip, no star ratings, no video, no image gallery, no blog or resource section, no team page or staff photographs, no case-study pages, no search, no account or login area, no shopping cart or checkout, no billing toggle, no currency switcher, no dark mode, no hamburger menu or navigation drawer, no sticky sales bar, no back-to-top button, no auto-advancing carousel, no animated counters, no marquee, and no parallax. The page is a single scrolling document with anchor links; if a feature is not described in the sections above, do not build it.

## Build

Build one HTML file with embedded CSS in the head and a small script at the end of the body. Structure it semantically: a header, a main element containing one section per block above in order, and a footer. Give the process, pricing, and FAQ sections the anchor identifiers the header links point to, and give the closing call to action the contact anchor. Use CSS custom properties for the seven palette colours and reference them everywhere; a search of the finished file should find no hex value outside those seven definitions. Lay out with flexbox and grid only, with media queries at the measured bands (around 810 px and 1440 px). Placeholder media are divs with a pale stone border, an apricot or white fill, and a centred caption label. The script does exactly two things: toggles FAQ answers with one open at a time while updating the plus/minus indicator and the appropriate expanded state attribute, and leaves link hover to CSS. Add visible focus styles using the ink colour so keyboard navigation is clear, ensure every button and link is reachable by keyboard in reading order, and respect reduced-motion preferences. No external requests of any kind: no fonts, images, scripts, or stylesheets from a network.

## Verify

Check the finished page at 1440 px, about 1024 px, and 390 px widths. Confirm the header shows wordmark, three links, and the call button on desktop, and only wordmark plus call button on mobile, with no horizontal scrolling at any width. Confirm the hero headline, lead paragraph, both buttons, reassurance line, notification chip, and all five file rows are present and legible. Count the problem cards (three), process steps (four), testimonial cards (four), main pricing cards (two, second badged as recommended), and tier cards (three), and read every price and feature list against this specification. Hover each link and button and confirm a smooth opacity fade of about 400 ms with no movement, scaling, or colour change, then enable reduced-motion in the browser and confirm the fade disappears. Open and close every FAQ row, confirm only one answer is open at a time, and confirm the indicator flips. Search the source for hex values and confirm only the seven palette colours appear; search for external URLs and confirm there are none besides in-page anchors and the `.example` email address; search for any real brand name, person, or price from outside this specification and confirm none leaked in. Finally, tab through the whole page with the keyboard and confirm focus is always visible and the order matches the visual order.
