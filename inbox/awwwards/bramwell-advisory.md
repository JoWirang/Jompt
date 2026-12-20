---
title: Bramwell Advisory
sourceUrl: https://stratwell-consulting.framer.website/
siteType: Business & Services
author: tole
tags: consulting, business-strategy, case-studies, serif-headlines, navy
---

# Bramwell Advisory

## Role

You are a front-end developer building the website of Bramwell Advisory, a results-driven business consultancy that helps leaders set direction, streamline operations, and grow with measurable outcomes. The site is a single long page: a full-bleed photograph hero under a dark navy overlay with a floating translucent white pill navigation bar, a "Who We Are" introduction with four headline statistics, a services section of white rounded cards in a two-by-two grid beside one tall photograph card, three case-study cards built as large rounded images with pill tags and frosted-glass caption panels, a testimonials section, a goal section that introduces the team, a numbered four-step approach row, a client logo strip, a dark navy call-to-action band, and a dark navy footer. There is no second page: every navigation item, button, and footer link is inert, because where each one leads was never verified. No real photography is loaded: every image area is a labelled placeholder box in a soft flat tone, and every client logo is a labelled placeholder slot.

## Goal

The site should feel like a boardroom rendered as a web page: calm, expensive, and quietly confident. Dark navy carries the hero, the call-to-action band, and the footer; a pale grey-blue ground carries the middle of the page; white cards sit on that ground with generous rounding and soft shadows; and one bright blue does all of the accent work — tags, icons, small labels, and the occasional highlighted word — with lighter blue and cyan tones appearing only in small details. A large elegant serif carries the headlines, with selected phrases set in italic serif so they read as emphasis rather than decoration, while a plain, neutral sans-serif carries body copy, buttons, labels, and statistics. Small letter-spaced uppercase labels in bright blue mark every section before its heading. Motion is restrained and editorial: blocks settle into view as they are reached, headings and statements arrive word by word, and on wide screens the client logo strip drifts in one slow seamless loop. Nothing bounces or spins for decoration. Every element ends settled, fully opaque, and completely readable, and the page must read perfectly well with all motion removed.

## Rules

- Use only the fictional brand, people, clients, statistics, and copy in this prompt. Invent no further quotes, figures, prices, dates, or contact details beyond what is written here.
- Keep the palette to the six measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, overlays, and placeholder fills; every other colour is a named colour word or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- The navigation is a floating translucent white pill centred over the hero. Its items are inert; hovering them produces no visible change that was verified, so no hover effect is built for them.
- The hero renders in its final visible state — photograph placeholder, overlay, headline, subheading, and button all present at once. No slow entrance, blank first screen, or delayed fade is reproduced.
- Headings render complete and readable. Where the motion table records a word-by-word arrival, it plays once as the heading enters view and never replays or leaves words hidden.
- The four statistics rest at their final values; no count-up timing was rendered, so no count-up is built.
- Every navigation item, button, case-study control, and footer link is inert and nothing navigates, opens, submits, or downloads.
- Contact details use only the fictional example address given in the footer; no real telephone number, email address, or street address appears anywhere.
- No banner, consent prompt, popup, chat widget, video, or audio element appears anywhere.

# Replica Specification

## §1 Palette and type

Six measured colours carry the whole page:

- `#080e28` — near-black navy, the darkest tone on the page: the hero overlay, the call-to-action band, and the footer ground.
- `#121b60` — deep navy, the main text colour on light grounds and the secondary dark surface.
- `#1735dd` — bright blue, the single accent: section labels, pill tags, icons, and highlighted details.
- `#35e4fd` — clear cyan, reserved for tiny highlights inside dark areas only.
- `#5e76fd` — mid blue, the softer accent for secondary tags and small graphic details.
- `#96f1fe` — pale cyan, the lightest accent, used sparingly for fine detail on dark grounds.

The page opens dark: a warm office photograph placeholder under a dark navy overlay built from the near-black navy at partial opacity, so the white headline stays legible over any part of the image. The middle of the page settles onto a pale grey-blue ground described in words only, with white cards, deep navy text, and bright blue labels. Case-study caption panels are frosted glass — white at partial opacity with a backdrop blur — sitting over their photograph placeholders, with pill tags in bright blue and white. The closing call-to-action band and the footer return to the near-black navy with white text, bright blue and pale cyan reserved for small accents. Placeholder fields use pale grey-blue and soft warm tones with a centred label in deep navy at partial opacity, so the layout reads correctly without any real imagery.

Type pairs a large elegant serif for headlines with a plain neutral sans-serif for everything else. The serif is high-contrast and editorial, set large with tight leading; selected phrases inside headlines — never whole headings — are set in italic serif at the same size, so the emphasis feels spoken rather than shouted. Section headings use the same serif at a smaller scale. Body copy, buttons, navigation items, card text, and footer links are the sans-serif at comfortable sizes with relaxed line height. Section labels are small, uppercase, letter-spaced, and bright blue. Statistic figures are large and confident, set in the serif or a heavy weight of the sans, with their captions in smaller muted sans beneath. Buttons are fully rounded pills; cards, photograph panels, and caption panels have generously rounded corners; tags are small fully rounded pills.

## Floating pill navigation

A floating pill bar sits centred near the top of the viewport, over the hero, with a translucent white ground, a soft shadow, and fully rounded ends. From left to right it carries the wordmark "Bramwell" in deep navy, then the items "Home", "Services", "About Us", "Case Studies", "FAQs", and "Contact Us" in smaller deep navy sans-serif. The bar is narrower than the page column, so the dark hero shows on both sides and above and below it. Every item is inert: clicking does nothing, and hovering produces no verified visible change, so the items rest exactly as drawn with no underline, colour shift, lift, or background change. The bar is present from the first moment the page is shown; it never waits for the hero, never hides, and never changes its ground, size, or contents while scrolling. On a narrow screen the items that no longer fit are simply omitted in order from the middle, keeping the wordmark and "Contact Us" visible inside the same pill shape; no burger button, dropdown, or expanding menu is built, because none was verified.

The pill's proportions matter more than its exact size: it should read as a single calm capsule floating over the photograph, with even padding at both ends, the wordmark given slightly more weight than the items, and the items spaced evenly so no single label crowds its neighbours. The translucency is gentle — the hero photograph tints the pill very slightly without ever making the deep navy text hard to read.

## Hero

The hero fills the first viewport: a full-bleed warm office photograph placeholder, labelled "Photograph: consultants around a boardroom table in warm light", covered by a dark navy overlay that deepens toward the bottom so the text block sits on the darkest part of the image. The floating pill navigation rests over the top of this scene. The headline sits at the bottom left in very large white serif across several lines: "Strategy that carries your next stage of growth." The phrase "your next stage" is set in italic serif; the rest is upright. Beneath the headline, in smaller white sans-serif at partial opacity, the subheading reads: "We help leadership teams find the opening, move faster, and turn ambition into measurable results through evidence-led strategy and careful execution." At the bottom right, aligned with the subheading block, sits a white pill button with deep navy text reading "Book a Consultation ↗". The button is inert, and hovering it produces no verified visible change, so it rests exactly as drawn.

The composition is deliberately asymmetric: text anchored low and left, the single button low and right, and a large quiet area of photograph above them both. Nothing else competes — no badge, no logo strip, no scroll indicator, no secondary link. The hero is shown complete from the start: photograph placeholder, overlay, headline, subheading, and button all present at once, with no blank navy first screen and no delayed appearance. On a narrow screen the headline, subheading, and button stack in that order at the bottom of the same full-bleed scene, the button full-width within the column, and the italic phrase keeps its emphasis.

## Who We Are

The first light section opens with the small bright blue label "WHO WE ARE", followed by a large serif statement in deep navy: "Bramwell Advisory is a results-driven consultancy helping leaders navigate complexity, sharpen strategy, and achieve growth that lasts." The statement is set wide, across most of the column, with generous line height so it reads as a manifesto rather than a paragraph. Beneath it, four statistics sit in a row, each a large figure with a short caption beneath in muted sans-serif:

- "88%" — "Of clients report measurable performance improvements within the first year."
- "$42M" — "In revenue growth generated across client portfolios over the last three years."
- "120+" — "Businesses advised across industries, from early-stage startups to established enterprises."
- "18+" — "Years of combined expertise guiding business strategy and execution."

The figures rest at exactly these values from the moment the section is shown; no count-up timing was rendered, so none is built, and the captions never move. Hairline dividers in deep navy at partial opacity may separate the four statistics, but no card, panel, or background block sits behind them — they rest directly on the pale grey-blue ground. On a narrow screen the four statistics wrap two by two, keeping their order, with each caption staying under its own figure.

## Our Services

The section opens with the label "OUR SERVICES" and the serif heading "Our Expertise". The layout splits: on one side, four white rounded service cards in a two-by-two grid; on the other, one tall photograph placeholder card, labelled "Photograph: two consultants reviewing a plan beside a window", running the full height of the grid. Each service card carries a small bright blue icon mark at the top, a sans-serif title in deep navy, and one or two lines of muted body copy:

- "Business Strategy" — "Set the right direction with market insight and a roadmap your team can actually follow."
- "Operations Optimisation" — "Streamline workflows, cut wasted cost, and lift efficiency across every department."
- "Digital Transformation" — "Modernise the tools and habits behind the work, without stopping the business to do it."
- "Financial Advisory" — "Improve performance, reduce risk, and unlock the capital behind your next move."

Beneath the grid, a closing line in deep navy reads "Start Your Growth Journey", beside a pill button reading "Get in Touch". The button is inert and rests without any hover change. The cards are likewise inert: hovering produces no lift, shadow change, or colour shift, and clicking does nothing. The tall photograph card has the same corner rounding as the service cards and carries no caption, tag, or button. On a narrow screen the photograph card stacks above the service cards, and the four cards stack in a single column in their original order, with the closing line and button beneath them.

Inside each card the rhythm is identical: icon, title, body, with even padding on all sides and the body copy kept short enough that all four cards in a row share a height. The icon marks are simple geometric glyphs in bright blue — a compass point, interlocking gears suggested by circles, a rising arrow, a balance — drawn as plain shapes, never as logos or brand marks.

## Case Studies

The section opens with the label "CASE STUDIES" and the serif heading "Proven Results Across Industries". Three large case-study cards follow, each built as a rounded photograph placeholder with two small pill tags near its top — one bright blue with white text, one white with deep navy text — and a frosted-glass caption panel across its lower portion holding a serif headline and a small pill button reading "View Case Study":

- Tags "BUSINESS STRATEGY" and "SOFTWARE STARTUP"; placeholder labelled "Photograph: a small software team at work"; headline "Helped a software startup grow revenue 58% in twelve months."
- Tags "OPERATIONS OPTIMISATION" and "MANUFACTURING"; placeholder labelled "Photograph: a bright factory floor"; headline "A 24% cost saving and a calmer operation for a manufacturing group."
- Tags "FINANCIAL ADVISORY" and "E-COMMERCE"; placeholder labelled "Photograph: parcels moving through a fulfilment centre"; headline "Rebuilding a retailer's financial strategy for steadier growth."

Beneath the three cards, centred, a pill button reads "View More Case Studies". Every "View Case Study" button and the "View More Case Studies" button are inert; hovering them produces no verified change. The caption panels stay fixed over their placeholders — they never slide, expand, or reveal further text. On a narrow screen the three cards stack in order at full column width, keeping their tags and caption panels in the same positions relative to each card.

The frosted panels are the signature detail of this section: white at partial opacity with a backdrop blur, generously rounded, inset from the card edges, so the photograph placeholder glows softly through them while the deep navy headline stays crisp. The tags sit above the panel, never overlapping it, and the small button sits inside the panel beneath the headline.

## Testimonials

The section opens with the label "TESTIMONIALS" and the serif heading "What Our Clients Say". Three white rounded testimonial cards sit in a row on the pale grey-blue ground. Each card carries a short quote in deep navy sans-serif, then the speaker's name in medium weight and their role and company in smaller muted text:

- "They gave us a plan we could actually run — and stayed until the numbers moved." — Priya Nair, Chief Operating Officer, Halden Retail Group
- "The first consultants who argued with our assumptions instead of decorating them." — Marcus Ellery, Founder, Northbeam Software
- "Calm, exact, and honest about what would not work. Our board noticed the difference." — Sofia Lindqvist, Chief Financial Officer, Arvika Manufacturing

The cards are inert and static: no carousel, no arrows, no dots, no auto-rotation, and no hover effect. No star ratings, portrait photographs, or company logos appear on the cards; the names and roles carry the attribution on their own. On a narrow screen the three cards stack in order at full column width.

## Our Goal and the team

The section opens with the label "OUR GOAL" and the serif heading "Transforming Strategy into Results", with the phrase "into Results" set in italic serif. A short paragraph in muted sans-serif follows: "A strategy only earns its place when it changes what happens on Monday morning. We work beside your team until the plan is habit, not paper." Beneath it, the line "Meet Our Team" introduces a row of four team cards. Each card is a portrait placeholder — labelled with the person's role, such as "Portrait: managing partner" — above the person's name in deep navy and their role in smaller muted text:

- Eleanor Bramwell — Managing Partner
- Daniel Okafor — Strategy Director
- Ruth Callaghan — Operations Director
- Tomas Lindgren — Finance Director

The cards are inert: no biography expands, no profile opens, and hovering produces no change. No social icons, email addresses, or telephone numbers appear on the cards. On a narrow screen the four cards wrap two by two, keeping their order, and the heading and paragraph keep their full width above them.

## Our Approach

The section opens with the label "OUR APPROACH", followed by a wide serif statement in deep navy: "At Bramwell Advisory, we believe strategy should do more than sit on paper — it should drive measurable change." Beneath the statement, four numbered steps sit in a row, each with a large bright blue number, a sans-serif title, and one line of muted body copy:

- "01 Understand" — "We learn the business as it really runs, not as the org chart describes it."
- "02 Strategise" — "We choose the few moves that matter and sequence them honestly."
- "03 Implement" — "We work inside your teams until the change holds on its own."
- "04 Measure" — "We track the numbers that prove it, and adjust where they say to."

The steps settle into place as the row enters view, following the block reveal in the motion table, and then stay still. No step highlights on hover, expands on click, or connects to the next with an animated line. Hairline dividers in deep navy at partial opacity may separate the steps. On a narrow screen the four steps stack in order, each keeping its number, title, and line together.

## Trusted By

The section opens with the label "WE WORK WITH" and the serif heading "Trusted By". Beneath it, a single strip holds seven client logo slots in a row, each a labelled placeholder in muted deep navy text at partial opacity, reading simply "Client logo" with a small distinguishing wordmark-style label such as "Halden", "Northbeam", "Arvika", "Castellan", "Meridian Foods", "Ostara", and "Vantage Health". The slots are evenly spaced and rest directly on the pale grey-blue ground with no card or panel behind them. On wide screens the strip drifts sideways in one slow seamless loop, pausing when off screen; on narrow screens the slots rest still in their wrapped rows. There is no fade rotation and no hover effect. The labels are plain text in the sans-serif at a modest size, deliberately quieter than every heading on the page. On a narrow screen the seven slots wrap into two centred rows, keeping their order.

## Call to action

A dark navy band, built from the near-black navy, closes the main column. Centred inside it, a large white serif heading reads "Ready to Transform Your Business?" with the word "Transform" in italic serif. Beneath it, a centred paragraph in white at partial opacity reads: "Schedule a free consultation and discover how Bramwell Advisory can streamline your operations, sharpen your strategy, and drive measurable growth." Beneath the paragraph, a white pill button with deep navy text reads "Get Started Today". The button is inert and rests without any hover change. The band has generous padding above and below, no photograph, no pattern, and no decorative graphic beyond, at most, a single small bright blue or pale cyan accent detail. On a narrow screen the heading, paragraph, and button stack centred at full column width, in that order.

## Footer

The footer continues the near-black navy ground of the call-to-action band, separated from it by a hairline in white at partial opacity. At the top left, the wordmark "Bramwell Advisory" in white serif sits above a short paragraph in white at partial opacity: "Bramwell Advisory helps businesses streamline operations, improve performance, and achieve measurable growth." To the right, three columns of small white links sit side by side:

- "Menu" — "Home", "Services", "About Us", "Case Studies", "FAQs", "Contact Us"
- "Socials" — "Instagram", "Facebook", "LinkedIn", "X"
- "Contact" — "hello@bramwell-advisory.example", "14 Bramwell Row, Suite 210", "Open weekdays, nine to five"

Beneath the columns, a bottom row in smaller white text at partial opacity reads "© 2026 Bramwell Advisory" on the left and "Privacy Policy | Terms" on the right. Every footer link is inert; hovering produces no verified change, and nothing navigates, opens, or downloads. No newsletter field, badge, award mark, or giant wordmark appears in the footer. On a narrow screen the wordmark and paragraph stack above the three columns, which wrap beneath them keeping their order, and the bottom row stacks with the copyright line first.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|---|
| Word-by-word text reveal | Scroll into view | Heading and statement words, each in its own span | Words arrive one after another in a stagger, each settling into place once, then resting fully readable; 65 word spans rendered at both the wide and narrow sizes | 600 ms per word | 75 ms steps, from 0 ms up to 2100 ms for the longest sequence | Spring-like ease-out, rendered as a sampled curve |
| Block and card reveal | Scroll into view | Section blocks and cards | Each block settles into place once with a very slight overshoot, then rests still; twelve such blocks rendered at the wide size and sixteen at the narrow size | 400 ms | 0 ms | Spring-like ease-out with slight overshoot, rendered as a sampled curve |
| Load container animation | Load | A container in the opening view | A spring-settling container animation and a stepped linear animation rendered at load; the exact element was not verified, so the hero is built complete from the first moment with no blank screen and no delayed appearance | 1350 ms and 1480 ms | 0 ms | Spring-like ease-out for the 1350 ms animation; linear for the 1480 ms stepped animation |
| Logo strip drift | Scroll into view, wide screens | The seven-slot client logo strip, as a list | The strip drifts sideways in a seamless loop; it was found paused at the end of capture, so it pauses when off screen and under reduced motion. No looping strip rendered at the narrow size, where the slots rest still | 41474 ms per loop, infinite, wide screens only | 0 ms | linear |
| Narrow-screen block arrival | Scroll into view, narrow screens | One section block | A paired arrival rendered once at the narrow size only, a longer spring settle with a shorter ease-out alongside it | 1050 ms and 350 ms | 0 ms | Spring-like ease-out and ease-out |
| Statistic count-up | Scroll into view | The four statistic figures | The figures rest at their final values; no count-up timing was rendered, so none is built | not recorded | not recorded | not recorded |
| Navigation and button hover | Hover | Pill navigation items and pill buttons | No hover change was verified; items and buttons rest exactly as drawn | not recorded | not recorded | not recorded |

Rendered timings above were captured at a wide 1440 by 900 viewport and a narrow 390 by 844 viewport, with 83 animations started at the wide size and 88 at the narrow size; where the two differ, both are given. A further ten-second load animation was started and immediately cancelled and is not built. Everything not listed rests settled or changes instantly. Under reduced motion, rest every word, block, and statistic in its final state and hold the logo strip still.

## Responsive

Responsive behaviour was not verified across a full range of viewport sizes during the original observation, and exact breakpoint values are not recorded. The layout described above is therefore specified to hold together at narrow widths by stacking and wrapping in the order given in each section: the pill navigation keeps its wordmark and final item, the hero text and button stack over the same full-bleed scene, the statistics and team cards wrap two by two, the service cards, case-study cards, testimonial cards, and approach steps stack in a single column, the logo strip wraps into two centred rows, and the footer columns wrap beneath the wordmark block. No burger menu, bottom bar, or other narrow-screen control is built, because none was verified. Tablet widths, landscape behaviour, and intermediate breakpoints were not verified and no claim is made about them; the page should simply use the wide layout until the columns no longer fit, then the stacked layout. Motion follows the table at each width: the word-by-word reveal and block reveals render at both sizes, the logo strip loops only on wide screens, and one paired block arrival renders only at the narrow size. Under reduced-motion preferences every element rests in its final state from the start.

## What does not exist

- No second page exists. There is no separate services, about, case-study, frequently-asked-questions, or contact page; every navigation item, button, and footer link is inert.
- No account, login, signup flow, booking form, contact form, or newsletter field exists anywhere on the page.
- No banner, consent prompt, popup, chat widget, video, or audio element exists anywhere.
- No real photography, portrait, client logo, or brand mark is loaded; every image area is a labelled placeholder box and every logo is a labelled placeholder slot.
- No carousel, slider, accordion, tab set, modal, tooltip, dropdown, or expandable detail exists in any section; the testimonials and case studies rest fully visible.
- No looping motion exists beyond the wide-screen logo strip drift in the motion table: no pulsing dot, no rotating badge, and no other ambient animation of any kind.
- No hover lift, colour change, underline, or shadow change exists on navigation items, buttons, cards, steps, or footer links beyond anything the motion table records.
- No loader, splash screen, preloader, or blank first screen exists; the hero is complete from the first moment.
- No pricing table, package comparison, or fee figure exists; the only numbers on the page are the four statistics and the case-study results stated above.
- No real contact detail exists; the single email address uses an example domain and the street address is fictional.

## Build

Build a single static page with the sections in the order given: floating pill navigation, full-bleed hero with overlay, headline, subheading, and button, Who We Are with four statistics, Our Services with four white cards beside a tall photograph card, three case-study cards with pill tags and frosted caption panels, three testimonial cards, Our Goal with four team cards, the four numbered approach steps, the seven-slot Trusted By strip, the dark navy call-to-action band, and the dark navy footer. Use the six measured hex values and no others; use named colour words or black and white at partial opacity for anything else, including the pale grey-blue ground, hairlines, shadows, and placeholder fills. Set the elegant serif for headlines with italic serif reserved for the emphasised phrases named above, and the plain sans-serif for everything else, with small letter-spaced uppercase bright blue section labels. Implement only the motion in the table; everything else rests settled or changes instantly. Keep every control inert, every image a labelled placeholder, and the single example-domain email address exactly as written. Honour reduced-motion preferences by resting every reveal and arrival in its final state and holding the logo strip still.

## Verify

- The floating translucent white pill shows the wordmark and "Home", "Services", "About Us", "Case Studies", "FAQs", "Contact Us" in order over the hero, and nothing in it navigates or changes on hover.
- The hero shows the full-bleed photograph placeholder under the dark navy overlay, the headline with "your next stage" in italic serif at the bottom left, the subheading beneath it, and the white "Book a Consultation ↗" pill at the bottom right, complete from the first moment.
- Who We Are shows its label, statement, and the four statistics resting at 88%, $42M, 120+, and 18+ with their exact captions.
- Our Services shows four white cards in a two-by-two grid beside the tall photograph card, the closing line, and the inert "Get in Touch" button.
- The three case-study cards show their pill tags, frosted caption panels, headlines, and inert "View Case Study" buttons, with "View More Case Studies" centred beneath.
- Testimonials, Our Goal with the four team cards, the four numbered approach steps, and the seven Trusted By logo slots appear in order with their exact copy, no carousel or expansion, and the logo strip looping only on wide screens.
- The dark navy call-to-action band and footer close the page, with the example-domain email address, the fictional street address, and every link inert.
- Only the six measured hex values appear anywhere in the build, and every image area is a labelled placeholder.
- No second page, login, form, banner, consent prompt, popup, modal, video, audio, pricing, or real media or contact detail appears anywhere.
