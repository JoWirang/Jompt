---
title: Verdara Energy
sourceUrl: https://ecoriz-solar.webflow.io/
siteType: Business & Services
author: tole
tags: renewable-energy, solar, wind, energy-storage, marketing-site
---

# Verdara Energy

## Role

You are a front-end developer building the website of Verdara Energy, a fictional renewable-energy company offering solar, wind, storage, and efficiency services. The site has two views. The homepage is the primary build: a sticky navigation bar with the wordmark in a white pill; a full-screen hero over a wind-turbine scene; a horizontally looping row of partner wordmarks; a three-column feature-card grid; a numbered services list beside an image panel; a split "why choose" section; a four-step process section; a case-study section; a three-column pricing section; a testimonial carousel panel; a frequently-asked-questions section; a final call to action; and a multi-column footer. The second view is an about page sharing the same navigation and footer, consisting of a hero headline with a wide image below it. The About navigation link switches to the about view and the Home link switches back; every other control is inert, because where it leads was never verified. No real photography, logo artwork, or moving media is loaded anywhere: every image area is a labelled placeholder panel describing, in words, the photograph or scene it stands in for.

## Goal

The site should feel light, calm, and quietly technical: white and very pale grey-blue grounds, dark navy-blue text and panels, one dark blue-green panel, a single bright green accent in the "why choose" section, and black-and-white photography. A clean, rounded, geometric sans-serif carries everything — a very large bold hero headline, centred section headings, small uppercase section labels, and plain smaller body text. Motion is gentle and ambient rather than theatrical: the hero and section headings arrive word by word, the partner wordmark row drifts steadily leftward in a continuous loop, service rows respond to hover with a colour and arrow change, the mobile navigation panel slides, and everything else rests settled. Nothing bounces, spins, or scales up on hover.

## Rules

- Build exactly two views, homepage and about, switched only by the About and Home navigation links. Every other link, button, card, and carousel control renders inert: visible and hoverable where specified, but leading nowhere and submitting nothing.
- All copy is the fictional copy given in this specification, reproduced exactly, including capitalisation and punctuation. Do not add prices, people, partner names, statistics, or claims beyond what is written here.
- Every image area is a labelled placeholder panel: a flat panel in the described tone with a small centred label naming the photograph or scene it stands in for. Load no external images, fonts, icons, or media, and include no video element; the hero scene is a still panel.
- The testimonial carousel is a static panel with inert previous/next controls and numbered slide indicators. It never advances or auto-plays.
- Motion uses only the timings given in the motion table. Anything marked not recorded is either built without a claimed duration, using a plainly disclosed stand-in where the table says so, or left in its final visible state.
- No cookie banner, consent strip, popup, chat widget, or newsletter modal exists anywhere in the build.
- The only contact-style text permitted is the fictional phone number in the header and the placeholder email address in the footer, on an example domain.

# Replica Specification

## §1 Palette and type

Only three colour values were measured, so they are the only hex values in this specification: dark navy-blue `#184081` for text, panels, and buttons; blue-grey `#3c679e` as a supporting mid-tone; and a rust `#ac2d02` that appears sparingly as a warm counterpoint. Every other colour is described in words and must be matched by eye to the description, not to an invented value: the page ground is white and very pale grey-blue; one panel is dark blue-green; the accent text and arrow in the "why choose" section are bright green; the hero sky is pale grey-blue; and the photography is black-and-white. Type is described by character only: one clean, rounded, geometric sans-serif family throughout, very large and bold for the hero headline, bold and centred for section headings, small and uppercase with letter-spacing for section labels, and plain regular weight for body copy. Buttons are pill-shaped, white on the hero and dark navy elsewhere, with the header call-to-action as a filled pill beside the phone number.

## Header and navigation

A sticky navigation bar sits over the top of the page. On the left, the wordmark "Verdara" sits inside a white pill. Centred or right-aligned beside it are the links "Home", "About", "Services", "Pricing", "Blog", and "Contact". On the right are the fictional phone number "(555) 010 - 2846" and a filled pill button labelled "Let's Talk". The About link switches to the about view and Home switches back to the homepage; Services, Pricing, Blog, Contact, and the Let's Talk button are inert. On narrow screens the links collapse behind a menu button, and the navigation panel slides in and out when that button is tapped.

## Hero

A full-screen hero fills the first viewport. Behind the text is a still placeholder panel labelled as a wind-turbine scene under a pale grey-blue sky, standing in for continuously playing turbine footage; no video element is built, and a small round play/pause-style control may sit in a corner as a static, inert detail. Centred over the scene is the very large bold white headline "Progress That Breathes." Below it, a single line of smaller white subtext: "Sustainability, engineered for tomorrow — because clean energy should feel effortless, not overwhelming." Beneath that is a white pill button labelled "Discover more", which is inert. On load the headline and subtext arrive word by word, later words still pale while earlier ones are fully white; the build may render them in their final visible state, since no per-word timing was recorded.

## Partner wordmark row

Directly below the hero, a horizontal row of ten fictional partner wordmarks in varied typographic styles drifts steadily leftward in a continuous loop: "HeliosWorks", "NORTHFIELD", "Aurora Dynamics", "Green Circuit", "Solstice", "BREEZEWAY", "NORDLUMEN", "Sunfield", "AERION", and "terraloop". The row is text only, in muted navy and grey tones on the pale ground, with no logo artwork. It loops seamlessly; no loop duration was recorded, so the build uses a disclosed stand-in of thirty seconds per full loop.

## Features

A small uppercase label reads "Features", above the centred heading "Smart Energy. Built Around You." Below are three feature cards in a row, each with a small icon placeholder, a bold title, and a "Learn more" link with an arrow. The card titles are "Advanced Solar Analytics", "Smart Energy Systems", and "Adaptive Energy Grid". No card body copy is specified and none is invented; the Learn more links are inert. One card may carry a filled blue treatment while the others sit on white, keeping the row light with a single saturated block.

## Services

A small uppercase label reads "Services", above the centred heading "A Cleaner Future, One Service at a Time." The body of the section is a wide numbered list beside a tall static image placeholder panel labelled as renewable-energy photography. The six rows, each with its number, title, and a diagonal arrow, are: "01 Solar Energy Solutions", "02 Wind Energy Solutions", "03 Energy Storage Solutions", "04 Energy Efficiency Consulting", "05 Smart Grid & Automation", and "06 Sustainable Energy Systems". Hovering a row turns it dark navy with white bold text and swings its arrow from diagonal to right-pointing, quickly; this was confirmed on the storage row and is applied uniformly. No hover duration was recorded, so the build uses a disclosed stand-in transition of three hundred milliseconds. The image panel beside the list is static; any change or scaling while scrolling was not verified in measurable terms and is not built.

## Why choose Verdara

A small uppercase label reads "Why Choose Verdara?", above the heading "Clean Energy, Done Right." The section is a split row: an image placeholder panel, labelled as black-and-white energy photography with a small round play-style control as a static detail, beside a stacked list of four numbered items — "01 Proven Expertise", "02 End-to-End Solutions", "03 Tailored Systems", and "04 Smart Technology Integration". A bright green accent appears in this section as accent text and an arrow, the only saturated green on the page. The items are headings only; no supporting paragraphs are specified.

## How it works

A small uppercase label reads "How It Works", above the centred heading "From Idea to Energy Independence." Below are four process steps in a row of cards, each with a small image placeholder area, its number, and its title: "01 Consultation & Assessment", "02 Custom System Design", "03 Installation & Integration", and "04 Monitoring & Optimization". The cards sit on the pale ground with generous spacing and no body copy beyond the titles.

## Case study

A small uppercase label reads "Case Study", above the centred heading "See the Difference, Measure the Impact." Below the heading is a wide project panel: a large image placeholder labelled as an installation photograph, with a caption area beneath it. No project name, location, figures, or body copy are specified, and none is invented; the panel and its caption space carry the section.

## Pricing plans

A small uppercase label reads "Pricing Plans", above the centred heading "Simple, Honest Pricing for a Brighter Future." Below are three pricing cards in a row, each with a header area, a short list of included items marked with small ticks, and a button. The middle card may be visually emphasised with a filled treatment. No plan names, prices, or feature wording were recorded, so the cards use neutral fictional labels — "Starter", "Growth", and "Enterprise" — with generic included-item lines such as "System design", "Installation", "Monitoring", and "Support", and no monetary amounts anywhere. The buttons are inert.

## Testimonials

A small uppercase label reads "Testimonials", above the centred heading "What Our Clients Say". Below is a single wide testimonial panel with "Previous slide" and "Next slide" controls and numbered slide indicators. The panel is static: it shows one slide position, the controls are inert, and no quote, client name, or company is specified or invented. Any slide-change motion was not verified and is not built.

## FAQ

A small uppercase label reads "FAQ", above the centred heading "Questions, Answered." Below is a stack of closed question rows with divider lines and small expand markers. No questions or answers were recorded, so the rows carry short fictional questions in the same plain tone — for example "How long does installation take?", "What maintenance does the system need?", and "Can the system grow with our needs?" — and they do not expand; no answers are invented.

## Final call to action

A wide dark navy panel closes the homepage body with the centred heading "Ready to power your world with clean energy?" and two pill buttons beneath it: "Let's talk" and "Get a Free Quote". Both buttons are inert. The panel is plain, with no imagery, keeping the focus on the heading and the two actions.

## Footer

The footer opens with the heading "Build a cleaner future with Verdara." and the large wordmark "Verdara". Below are four columns headed "Quick Links", "Services", "Contact", and "Subscribe to newsletter". The link columns carry short fictional entries in the same tone as the navigation; the contact column shows the placeholder email "hello@verdara.example"; the newsletter column is a label with an inert email field that accepts typing visually but never submits. The bottom line reads "© 2026 Verdara. All rights reserved." No platform credit is shown.

## About view

The about view keeps the same sticky navigation and footer. Its body is a hero only: the large bold headline "Powering Tomorrow, Today." centred on the pale ground, with a wide image placeholder panel below it labelled as renewable-energy photography. Nothing below the hero image is built, because the lower content of the about page was not verified. The Home link returns to the homepage view.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Mobile navigation panel slide | Tap on menu button | Navigation panel | Slides in/out as a transform transition | 400ms | 0ms | ease | not recorded |
| Hero word-by-word arrival | Load | Hero headline and subtext | Words fade/slide in one by one, later words still pale | not recorded | not recorded | not recorded | not recorded |
| Section heading word-by-word arrival | Scroll into view | Section headings | Words fade in one by one, pale grey to dark navy | not recorded | not recorded | not recorded | not recorded |
| Partner wordmark loop | Ambient | Wordmark row | Drifts steadily left in a continuous loop; build uses a disclosed 30s stand-in per loop | not recorded | not recorded | not recorded | not recorded |
| Service row hover | Hover | Numbered service rows | Row turns dark navy, text white and bold, arrow swings diagonal to right; build uses a disclosed 300ms stand-in | not recorded | not recorded | not recorded | not recorded |
| Hero turbine footage | Ambient | Hero scene | Turbines turn continuously; build renders a still labelled panel, no video | not recorded | not recorded | not recorded | not recorded |
| Testimonial slide change | Click | Testimonial panel | Not verified; build renders a static panel with inert controls | not recorded | not recorded | not recorded | not recorded |

The mobile navigation slide is the only motion with a measured duration and easing. Every other timing above is honestly not recorded: those motions are described by their visible effect only, built with the disclosed stand-ins where stated, or left in their final visible state. No other element moves.

## Responsive

The layout was observed at a wide desktop width and at a narrow phone width. On desktop the navigation links sit in a row, feature and pricing cards form three columns, the services list sits beside its image panel, and the process steps form a row of four. On a phone the navigation collapses behind a menu button whose panel slides (see the motion table), cards and steps stack into a single column, the services list runs full width, and headings stay centred with the hero headline still very large relative to the screen. Exact breakpoint widths were not recorded, so the build uses ordinary fluid stacking at narrow widths and claims no specific breakpoint values.

## What does not exist

- No cookie banner, consent strip, popup, chat widget, or newsletter modal.
- No video element anywhere; the hero scene and section imagery are still labelled placeholder panels.
- No real photography, logo artwork, icons, or external fonts; partner wordmarks are styled text only.
- No prices or monetary amounts, no statistics, no client names, and no testimonial quotes.
- No working destinations: apart from Home and About switching views, every control is inert, the newsletter field never submits, the FAQ rows never expand, and the testimonial panel never advances.
- No about-page content below the hero image.
- No motion beyond the motion table: nothing bounces, spins, parallaxes, or scales on hover.

## Build

Build a single self-contained page with plain HTML, CSS, and a small amount of JavaScript for the Home/About view switch and the mobile navigation panel. Use only the three measured hex values given in §1 plus colours matched by eye to the written descriptions. Use a generic rounded geometric sans-serif stack; load no external assets of any kind. Keep the section order exactly as specified: header, hero, wordmark row, features, services, why choose, how it works, case study, pricing, testimonials, FAQ, final call to action, footer, with the about view as hero only between the same header and footer. Every image area is a labelled placeholder panel. Apply the measured 400ms ease transform transition to the mobile navigation panel, the disclosed stand-ins for the wordmark loop and service-row hover, and leave headings and the hero in their final visible state if the word-by-word arrival is not implemented.

## Verify

Check that both views render and that only Home and About switch between them; that every other control is visibly present but inert; that the wordmark row loops seamlessly leftward; that hovering each service row produces the navy fill, white bold text, and arrow swing; that the mobile menu panel slides with the measured timing; that no external asset, video element, cookie banner, price, or real brand name appears anywhere; that the only email address is on an example domain; and that the layout stacks cleanly at a narrow phone width with centred headings and no horizontal scrolling.
