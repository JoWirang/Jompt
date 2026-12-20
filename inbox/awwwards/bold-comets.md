---
title: Bold Comets
sourceUrl: https://bigstars.com/
siteType: Agency & Studio
author: tole
tags: digital-agency, giant-type, service-cards, orange-pink, about-page
---

# Bold Comets

## Role

You are a front-end developer building the site of Bold Comets, a fictional digital product studio. Build two views in one page: a homepage and an About view, switched by the "ABOUT US" navigation item and the "About Us" button, with no separate addresses and nothing navigating away. The homepage runs, in order: a top bar, a giant-type hero with a letter-shaped photo panel and a circular greeting badge, a full-screen dark film-style panel with giant centred text, a services section of six overlapping rounded cards, a large orange standards block, a workspace photo carousel, a dark contact block with an inert form, and a pale pink footer with giant stacked text. The About view runs: the same top bar, a giant headline hero, a "behind our name" section carrying its heading only, ambition, numbers, talent, and impact sections, a join-the-team call to action, and the same footer as the homepage. Every photograph and film frame is a labelled placeholder panel in flat tones; no real photograph, film, logo artwork, or audio is loaded. The view switch works. The carousel controls, the contact form, and every other link and button are inert.

## Goal

The page should feel loud, warm, and confident: a pale cream ground, enormous heavy rounded headlines in bright orange, deep maroon and dark green used as punctuation, and a pale pink footer that lands like a poster. Type does most of the work — headlines are stacked, oversized, and set tight, while body copy stays small, plain, and calm underneath. Photography appears as tall panels cropped into the shape of the studio's initial letter, so the imagery reads as typography too. Sections are full-width and single-column, each one a simple statement: who we are, the one idea, what we do, how we work, where we work, how to reach us. Motion is mostly tied to scrolling — the hero shifts as it leaves, the giant idea text scales up over its dark panel, the service cards fan out from a stack, a large sentence colours in word by word, and the footer text rises into place — with a quick fade on load and small, quick hover transitions on buttons and arrows. Nothing flashes, bounces, or spins.

## Rules

- Use only the fictional studio name, place, headings, numbers, and copy in this prompt. Invent no further clients, prices, testimonials, team members, or contact details beyond the single example email in the contact block.
- Keep the palette to the six measured hex values in §1. Add no further hex anywhere, including shadows, borders, gradients, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the §8A motion table. Scroll-linked effects are driven by scroll position and carry no fixed duration; where a timing is not recorded, keep the element settled or change it instantly, and never invent a duration.
- The "BEHIND our NAME" section on the About view carries its heading only. Its body copy was not captured, so invent none.
- The workspace carousel shows its first slide only, with the counter "1/5" and inert "Previous slide" and "Next slide" controls. Do not invent the other slides or any auto-advance.
- The contact form is inert: fields accept typing, but "Send message" submits nothing and shows no confirmation.
- No banner, consent prompt, popup, chat widget, login, signup, checkout, pricing page, careers listing, or language version exists in this build. The duplicated "CONTACT US" item and the "FR" item in the top bar are inert labels, exactly as specified.
- Placeholder panels carry centred labels at partial opacity describing what would sit there, for example "Photo panel: team at work inside a letter shape". Labels are part of the build, not captions beneath it.

# Replica Specification

## §1 Palette and type

Six measured colours carry the whole site:

- `#fc4d16` — vivid orange, the principal headline colour: the giant hero words, section headlines on cream, and the fill of the standards block.
- `#f87231` — a slightly softer, lighter orange, used for secondary orange surfaces, card accents, and hover warmth next to the principal orange.
- `#6c2134` — deep maroon, the colour of the circular greeting badge, the dark contact block, and the giant footer text on pale pink.
- `#f8c9e9` — pale pink, the footer ground and the softest large surface on the page.
- `#036147` — clear deep green, used for the hero's supporting paragraph and small green accents.
- `#003127` — darkest green, close to black-green, used for the full-screen film-style panel and the deepest text on light grounds.

Everything else is a colour word, never a further hex value. The page ground is pale cream. Body text on cream is near-black or darkest green; secondary copy is a medium grey. Text on the orange standards block is cream or white, with the large sentence beginning in a muted grey-orange and colouring in to a dark tone as it is read. Text on the maroon contact block and the dark green film panel is white, with supporting lines in a pale tint of the surface. Service cards sit on white or cream with coloured edges drawn from the measured palette. Placeholder photo panels use flat warm tones described in words — warm sand, soft terracotta, muted sage — with their labels centred at partial opacity. Shadows are soft and black at low opacity; there are no photographic gradients.

Type works in two voices. The display voice is a very heavy, rounded, bold sans-serif, set enormous and tight for the hero, the film panel, the footer, and the About headlines, often stacked in short lines and sometimes mixing a huge uppercase word with a smaller lowercase one on the same line. The working voice is a plain, small, regular sans-serif for paragraphs, navigation, form labels, and footer links. Card titles use a slightly narrower bold sans-serif at medium size. Navigation labels are small, uppercase, and widely spaced. Buttons are fully rounded pills. Cards and blocks carry large, soft corner radii. The overall geometry is friendly and poster-like: huge soft letterforms, rounded blocks, and generous cream space between statements.

## Top bar

A slim bar sits at the top of the cream ground on both views. On the left is the wordmark "Bold Comets" in heavy rounded type, small enough to sit quietly above the giant hero. On the right, five navigation labels sit in a row in small uppercase type: "ABOUT US", "CAREERS", "CONTACT US", "FR", and "CONTACT US" again — the duplication is deliberate and both instances are shown. "ABOUT US" switches to the About view; on the About view the wordmark returns to the homepage. "CAREERS", both "CONTACT US" items, and "FR" are inert and navigate nowhere; no menu opens from any of them on wide screens. Under the pointer, the navigation pill buttons transition their shadow and outline over 250 ms with the easing "ease", a small warming of the pill rather than any movement; the label itself does not move, scale, or change colour in any recorded way. On narrow screens the labels fold behind a burger button, as described under Responsive.

## Hero

The hero fills the first screen on pale cream. On the left, the headline is stacked in the display voice at enormous size: "WE ARE" on one line, then "BOLD COMETS" on the next, in vivid orange, tight enough that the lines nearly touch. Beneath the headline, a supporting paragraph in deep green at small size reads: "We are Bold Comets, a crew of 48+ product builders based in Port Sable. Our job is to turn each client's idea into a digital product that genuinely earns its place." Beneath the paragraph sits a small text link, "Scroll to explore", inert, inviting the visitor downward.

On the right of the hero, a tall photograph panel is cropped into the shape of a large letter "B", the studio's initial, filled with a flat warm tone and a centred label at partial opacity reading "Photo panel: the team at work, cropped into a letter shape". Overlapping the edge of the letter panel, partway down, sits a small circular badge in deep maroon with white text reading "HELLO!", slightly rotated in feel but resting still. The badge is decoration, not a button.

On load, the whole page fades in from invisible to fully opaque over 350 ms with the easing "ease"; the headline and badge simply arrive with that fade, fast, with no separate recorded path. As the visitor scrolls away, the hero headline and the letter panel shift and scale slightly, tied directly to scroll position — slow, continuous, and reversing when the visitor scrolls back up. No fixed duration applies to that scroll-linked drift. Under reduced motion, the page renders immediately at full opacity and the hero rests still while scrolling.

## The one idea panel

Below the hero, a full-screen dark panel in darkest green fills the viewport, standing in for a film frame. Centred on it, in giant white display type, are the words "OUR ONE IDEA". Beneath the giant text, a single supporting line in white reads: "We pour our energy into every digital experience we ship." Beneath that, a small inert link reads "Discover our services". A centred label at partial opacity near the bottom of the panel reads "Film panel: aerial view over the harbour at dusk", marking where moving imagery would sit; no film actually plays, and the panel is a still, flat, dark surface.

As the visitor scrolls through this section, the giant "OUR ONE IDEA" text scales up over the dark panel, growing with scroll progress and settling at its largest as the section centres, then holding as the section leaves. The scaling is scroll-driven with no fixed duration, and it reverses on the way back up. The supporting line and link rest beneath the giant text and do not move independently in any recorded way. Under reduced motion, the giant text rests at its final size.

## Services

The services section returns to pale cream. A heading in the display voice reads "Services", with a subheading beneath it: "We build products that leave a mark". A small inert link nearby reads "Explore Our Services". Below, six service cards are presented as a fanned stack of overlapping rounded cards, each card slightly rotated against its neighbours, edges overlapping like cards spread in a hand. Each card carries a title in the narrower bold voice and one supporting sentence in small regular type:

- "Digital Product Development" — "We take digital products from first sketch to launch — designed, built, and looked after under one roof."
- "Product Design" — "We shape interfaces that bring people and technology together — clear, handsome, and made to be used daily."
- "Team Extension" — "We add seasoned builders to your product team across engineering, design, quality, and delivery."
- "Product Strategy" — "We help you settle on the right product, the right scope, and the right route to getting it live."
- "Data & AI" — "We turn your data into sharper decisions — through reporting, integrations, and intelligent features."
- "Managed IT" — "We keep your systems steady, secure, and supported — so your attention stays on growing the business."

Card surfaces are white or cream with coloured accents drawn from the measured palette — orange, maroon, green, and pink taking turns — and each card's text is dark. As the visitor scrolls into the section, the cards fan out from a tighter stack into their spread, each card settling in turn as scroll progresses; the fan-out is scroll-driven with no fixed duration and reverses when scrolling back up. Once spread, the cards rest; hovering a card produces no recorded change, and clicking a card does nothing. Under reduced motion, the cards rest in their final spread from the start.

## Standards

The standards section is one large rounded block in vivid orange, inset from the cream edges of the page. Inside it, a heading in cream display type reads: "Our bar is high, and so is our ambition." A paragraph in cream at small size follows: "We know our clients by name, we learn their industries, and we stay close through every stage of a product's life. From the first meeting onward, we work as a partner — never as a supplier." On one side of the block, a photograph panel cropped into the letter "B" shape again, in a flat warm tone with the centred label "Photo panel: two builders reviewing work together".

The centrepiece of the block is one large sentence in the display voice at large size: "We set the standard high and hold ourselves to it. Strong products come from clear thinking, honest talk, and work we are proud to put our name on. No shortcuts. No half-measures. Only work that holds up over time." As the visitor scrolls, this sentence reveals word by word: words begin in a muted, greyed tone and colour in to their final dark tone one after another, tracking scroll progress through the section, and grey back out when scrolling up. The reveal is scroll-driven with no fixed duration. Beneath the sentence, two pill buttons sit side by side: "About Us", which switches to the About view, and "Careers", which is inert. Under reduced motion, the large sentence rests entirely in its final dark tone.

## Workspace carousel

The workspace section returns to pale cream. A small uppercase label reads "OUR WORKSPACE", a heading in the display voice reads "Work with us", and a supporting line beneath reads: "Get a feel for what it is like to build digital products alongside the Bold Comets crew." Below the text, a wide horizontal photograph panel shows the first slide: a flat warm-toned placeholder with the centred label "Photo panel: the studio floor in morning light". A counter reading "1/5" sits with the controls, and two round arrow controls labelled "Previous slide" and "Next slide" sit at the panel's sides or beneath it.

The carousel is static: only the first slide exists in this build, the counter always reads "1/5", and both arrow controls are inert — clicking them changes nothing, and nothing auto-advances. Under the pointer, an arrow control transitions its transform and shadow over 250 ms with the easing "ease", a slight shift and lift of the round button, settling back when the pointer leaves. That small hover transition is the section's only motion.

## Contact

The contact section is a large rounded block in deep maroon. Inside it, a heading in white display type reads "Say hello", a subheading beneath reads "Let's talk", and a short line asks: "How can we help you?" A form follows with five fields in order, each with a small pale label: "Your name", "Email", "Company", "Budget", and "Project details", the last one a taller multi-line field. The fields are pale, rounded, and accept typing. Beneath the form sits a pill button reading "Send message", and a small note in pale type reads: "We usually reply within one business day." Beside the form, small text gives the example contact "hello@boldcomets.example".

The form is inert: "Send message" submits nothing, validates nothing, and shows no confirmation, error, or thank-you state. No other contact details, address, or phone number appear anywhere. The section arrives with the page's ordinary scroll and rests still; no entrance animation specific to the contact block was recorded.

## Footer

The footer is a pale pink surface carrying giant stacked display text in deep maroon, three lines filling the width: "BOLD COMETS", then "A PLACE FOR YOU", then "TO GO BOLD". In the top-right of the footer sits a small photograph panel in a flat warm tone with the centred label "Photo panel: a builder laughing at her desk". Beneath the giant lines, a bottom row carries the copyright "©2026" on one side and three small inert links on the other: "Privacy Policy", "Photo Feed", and "Work Network".

As the footer scrolls into view, the giant stacked text rises into place, a slow scroll-linked rise of roughly a second's travel at ordinary scrolling speed, settling as the footer centres and reversing on the way back up; no fixed duration was recorded for it. The small footer links transition under the pointer: the top footer link shifts its transform over 250 ms with the easing "ease", and the centre footer links transition their outline over 300 ms with the easing "ease". Nothing in the footer navigates anywhere. The About view ends with this same footer, unchanged.

## About view

Switching to the About view replaces the homepage sections below the top bar; the top bar and footer stay the same, and the page fade on load applies once, when the site first opens. The About hero opens with a small uppercase label, "ABOUT US", above a giant display headline in vivid orange: "TECH WITH A WINNER'S MINDSET". Beneath it, a supporting paragraph in small regular type reads: "We are Bold Comets, a digital product studio based in Port Sable. We design, build, and maintain software that helps businesses grow. No noise. No shortcuts. Just focused crews, clear thinking, and a winner's mindset in everything we ship."

Next, a section headed "BEHIND our NAME" in mixed giant uppercase and smaller lowercase display type. This section carries its heading only — no paragraph, image, or link accompanies it, because its body copy was not captured.

Next, "BOLD IN AMBITION", a giant heading with one supporting line beneath: "We build products that matter, and crews that last."

Next, "BOLD IN NUMBERS", a giant heading above four figures in a row, each figure large in the display voice with a small label beneath: "41" labelled "professionals", "58" labelled "product releases", "86" labelled "long-term projects", and "9" labelled "countries". The figures rest at their final values; no count-up animation exists.

Next, "BOLD IN talent", again mixing giant uppercase with smaller lowercase, with one supporting line: "We come from different backgrounds, but we hold the same standard: think clearly, work hard, and stay humble."

Next, "BOLD IN impact", with three stacked lines in large type: "We make products that last", "We make crews that matter", and "We make clients who stay".

Finally, a closing call to action headed "Join the Bold Comets crew" with one pill button beneath it reading "SEE OPEN ROLES". The button is inert; no roles listing exists behind it. The shared pale pink footer follows. Scrolling the About view uses the same scroll-linked character as the homepage where sections rise into place, but no About-specific entrance timings were recorded, so headings and lines simply rest in place as they arrive, apart from the footer's rise.

## §8A Motion Table

Rendered capture evidence governs this table. On desktop, 140 animations started; on mobile, 100 started. The captured motion is dominated by small hover transitions: navigation pills transitioning shadow and outline over 250 ms, workspace arrows transitioning transform and shadow over 250 ms, and footer links transitioning transform over 250 ms and outline over 300 ms, all with the easing "ease". The page itself fades in over 350 ms on load. Opening the narrow-screen menu slides the menu panel down over 400 ms. The large scroll-linked effects — hero drift, the scaling giant text, the card fan-out, the word-by-word colouring, and the footer rise — are driven by scroll position, produced no fixed-duration animation events in the capture, and therefore carry no recorded duration; they are built as scroll-linked movement, never as timed animation. No hover change on the service cards, no carousel slide change, and no form submission state was recorded.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Page fade-in | Load | Whole page | Fades from invisible to fully opaque; headline and badge arrive with it | 350 ms | 0 ms | ease | not recorded |
| Hero scroll drift | Scroll | Hero headline and letter photo panel | Shift and scale slightly, tied to scroll position, reversing on scroll up | not recorded | not recorded | not recorded | not recorded |
| Giant text scale-up | Scroll | "OUR ONE IDEA" over the dark panel | Scales up as the section scrolls through, settling at its largest | not recorded | not recorded | not recorded | not recorded |
| Service card fan-out | Scroll | Six service cards | Fan out from a tighter stack into a spread, each card settling in turn | not recorded | not recorded | not recorded | not recorded |
| Standards word reveal | Scroll | Large standards sentence | Words colour in from muted grey to final dark tone, one after another | not recorded | not recorded | not recorded | not recorded |
| Footer rise | Scroll into viewport | Giant footer lines | Rise into place as the footer arrives, roughly a second of travel at ordinary scroll speed | not recorded | not recorded | not recorded | not recorded |
| Navigation pill hover | Hover | Top-bar navigation pills | Shadow and outline transition; label does not move | 250 ms | 0 ms | ease | not recorded |
| Workspace arrow hover | Hover | "Previous slide" and "Next slide" arrows | Transform and shadow transition, a slight shift and lift, settling back on leave | 250 ms | 0 ms | ease | not recorded |
| Footer link hover | Hover | Footer links | Top link shifts transform; centre links transition outline | 250 ms and 300 ms | 0 ms | ease | not recorded |
| Narrow-screen menu | Tap | Burger button and menu panel | Panel slides down from above the bar into place; tapping again closes it | 400 ms | 0 ms | ease | not recorded |
| Service card hover | Hover | Service cards | No visible change recorded; cards rest as they are | not recorded | not recorded | not recorded | not recorded |
| Carousel controls | Click | Workspace arrows and counter | Nothing changes; first slide and "1/5" remain | not recorded | not recorded | not recorded | not recorded |
| Contact form submit | Click | "Send message" button | Nothing is submitted and no state changes | not recorded | not recorded | not recorded | not recorded |
| About numbers | Scroll into viewport | Four figures | Rest at final values; no count-up recorded | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the page renders immediately at full opacity, the hero rests still, the giant text rests at final size, the service cards rest in their spread, the standards sentence rests in its final tone, and the footer rests in place. Hover transitions and the menu slide may remain, as they are small and user-triggered.

## Responsive

Responsive behaviour was verified only at the two captured sizes, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. At the narrow size the page remains a single full-width column of the same sections in the same order, and noticeably taller. The top bar collapses to the wordmark on the left and a burger button on the right; tapping the burger slides the menu panel down over 400 ms with the easing "ease", revealing the same five labels — "ABOUT US", "CAREERS", "CONTACT US", "FR", "CONTACT US" — stacked, and tapping again closes it. The hero headline wraps over more lines at a smaller but still enormous size, the letter photo panel stacks beneath the headline and paragraph, and the maroon "HELLO!" badge still overlaps the panel's edge. The dark idea panel stays full-screen with its giant text wrapping to fit. The six service cards stack in reading order, keeping their slight rotations and overlaps where space allows, and still fan out with scroll. The orange standards block, workspace panel, maroon contact block, and pink footer all run full-width, with the form fields stacking in one column and the giant footer lines wrapping to the narrower width. The About view stacks the same way, its four figures wrapping two by two. The same 350 ms page fade, 250 ms and 300 ms hover transitions, and scroll-linked effects apply at the narrow size. Nothing exists at one size that is absent at the other, apart from the burger button replacing the folded navigation labels.

## What does not exist

- No banner, consent prompt, popup, or chat widget anywhere.
- No real film or audio; the full-screen idea section is a still dark placeholder panel, and every photograph is a labelled flat placeholder.
- No careers listing, contact page, language version, pricing, checkout, login, or signup; "CAREERS", both "CONTACT US" items, "FR", and "SEE OPEN ROLES" are inert.
- No body copy in the "BEHIND our NAME" section; it carries its heading only.
- No carousel slides beyond the first, no auto-advance, and no working slide controls; the counter always reads "1/5".
- No form submission, validation, confirmation, or thank-you state.
- No animated count-up on the About figures, and no hover effect on the service cards.
- No clients, testimonials, prices, team member names, address, or phone number; the only contact detail is the example email.
- No further hex colours beyond the six measured values, and no proprietary typeface names.

## Build

Build one page with two switchable views, homepage first, the About view replacing the sections below the shared top bar when "ABOUT US" or "About Us" is chosen, and the wordmark returning home. Use the six measured hex values exactly as given and colour words for everything else. Set headlines in a very heavy, rounded, bold sans-serif at enormous stacked sizes, body copy and controls in a plain small regular sans-serif, and card titles in a slightly narrower bold sans-serif. Render every photograph and the film frame as labelled flat placeholder panels, including the two letter-shaped panels and the footer panel. Keep the duplicated "CONTACT US" label and the inert "FR" label in the top bar. Implement only the recorded motion: the 350 ms page fade-in, the scroll-linked hero drift, giant-text scale-up, card fan-out, word-by-word colouring, and footer rise driven by scroll position with no fixed durations, the 250 ms navigation, arrow, and footer-link hover transitions and the 300 ms footer outline transition, all with the easing "ease", and the 400 ms narrow-screen menu slide. Keep the carousel static on its first slide, the form inert, the About figures at their final values, and "BEHIND our NAME" heading-only. Honour reduced motion by rendering everything settled.

## Verify

Check that the top bar carries the wordmark and the five labels "ABOUT US", "CAREERS", "CONTACT US", "FR", and "CONTACT US" again; that the hero stacks "WE ARE" over "BOLD COMETS" in vivid orange beside the letter-shaped photo panel and maroon "HELLO!" badge, with the green supporting paragraph and "Scroll to explore" beneath; that the dark full-screen panel centres "OUR ONE IDEA" with its supporting line and "Discover our services"; that the six service cards fan out from a stack into their spread with the specified titles and sentences; that the orange standards block carries its heading, paragraph, letter panel, word-by-word sentence, and the "About Us" and "Careers" pills; that the workspace shows its first slide, "1/5", and inert arrows; that the maroon contact block carries "Say hello", "Let's talk", the five fields, "Send message", the reply note, and the example email; and that the pale pink footer stacks its three giant maroon lines above the copyright and three inert links. Switch to the About view and confirm the winner's-mindset hero, the heading-only "BEHIND our NAME", ambition, the four figures at rest, talent, impact, and the join-the-crew call to action above the same footer. Scroll the full page and confirm the hero drifts, the giant text scales, the cards fan, the sentence colours in, and the footer rises, all tied to scroll; hover the navigation pills, arrows, and footer links and confirm the 250 ms and 300 ms transitions; confirm the page fades in over 350 ms on load. At a narrow width, confirm the burger button slides the menu down over 400 ms and everything stacks in reading order. Confirm no banner, working form, extra slide, price, testimonial, extra hex colour, or invented copy appears anywhere.
