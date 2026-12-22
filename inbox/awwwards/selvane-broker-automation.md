---
title: Selvane Broker Automation
sourceUrl: https://cemiar.webflow.io/
siteType: Landing Page
author: tole
tags: automation, insurance, saas, scroll-animation, dashboard
---

# Selvane Broker Automation

## Role

You are a front-end developer building a single-page marketing site for a fictional brokerage-automation platform. Build it as one self-contained page with semantic sections, labelled placeholder boxes wherever photography, logos, or product screenshots would sit, and no external assets.

## Goal

Recreate the structure, pacing, and motion character of a long, dark, violet-accented automation landing page: a bold hero with a rotating product name, partner strip, module overview, a scroll-driven line sequence, technology cards, department solutions, a circular results dial, a case-study panel, a contact call to action, awards, and a dense footer. All copy is fictional; write in the same confident, operational tone without copying any real brand, client, or award names.

## Rules

- Fictional brand only: "Selvane" everywhere; contact links use hello@selvane.example and https://selvane.example/ style addresses.
- Media are labelled placeholder boxes (for example "Placeholder: partner logo", "Placeholder: dashboard screenshot", "Placeholder: sequence frame"), never hotlinked images.
- No cookie or consent banner of any kind.
- Motion timings come only from the motion table below; anything marked not recorded stays unanimated or uses a plain state change with no invented duration.
- Respect prefers-reduced-motion: the rotating hero word swaps instantly and scroll-scrubbed sequences rest at their final state.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum: near-black indigo #1a1927 for dark section grounds, deep indigo #1e1b47 for headings on light ground, violet #584fff and brighter violet #6158ff for accents, buttons, and gradient stops, muted lavender-grey #a2a1ae for secondary text, off-white #fafafa for light grounds and text on dark, and neutral near-black #141414 for dark panels. A hero gradient runs from very dark indigo through violet, with a soft radial violet glow in one corner. Type is a clean humanist sans throughout, regular weight headings with tight 1.2 line-height, generous sizes, sentence-case headlines, and small uppercase eyebrow labels. Cards use large radii, most often 16px to 20px, with hairline borders and soft shadows.

## §2 Header and navigation

A slim top bar carries a wordmark placeholder on the left, primary links (Home, About, Modules, Technology, FAQ, Contact), a language toggle pair (En / Fr), and a filled violet "Book a Demo" button on the right. On narrow screens the links collapse behind a menu button. Link and button colour and background changes transition over 300ms with ease.

## §3 Hero

Full-viewport dark indigo hero with the violet gradient and corner glow. A small pill badge announces an independent security certification. The headline reads along the lines of "Engineering the Future of Brokerage Automation", followed by a paragraph promising management-system automation, API technology, AI assistance, and engineering expertise for agencies. Two calls to action sit below: a filled "Speak with Our Team" and an outlined "View Products". Beneath them, a rotating product-name line cycles through eight module names (commercial invoicing, AI assistant, volume reassignment, direct-bill reconciliation, banking reconciliation, renewal manager, phone integration, policy verifier): the outgoing word slides up and fades while the incoming word rises from below, 700ms with cubic-bezier(0.65, 0, 0.35, 1), holding 2000ms between swaps. A labelled placeholder box for a product visual anchors the lower hero.

## §4 Partner strip and module overview

A light section headed "Our Trusted Partners" with a short supporting paragraph and a row of labelled logo placeholder boxes. Next, "A Module for Every Brokerage Workflow" introduces three pillars in columns: Comprehensive purpose-built automation, Connected data flow, and Customized configuration, each with a heading, two or three lines of copy about eliminating copy-paste work, and a small icon placeholder. Cards lift slightly on hover with shadow, transform, and background transitioning at 200ms, 250ms, and 300ms respectively, all ease.

## §5 Scroll sequence

A tall pinned-feeling section where a canvas-like placeholder sequence plays as the visitor scrolls: three labelled placeholder frames fade in one after another while two hand-drawn-style SVG paths draw themselves between them via stroke-dashoffset, scrubbed to scroll position with linear easing. The scrub duration is not recorded because it is bound to scroll, not time. On mobile the same sequence uses alternate path artwork and full-height frames.

## §6 Technology

"Built on Best-in-Class Technology" on a dark ground, three large cards: API technology, Intelligent Document Processing, and Artificial Intelligence, each with an icon placeholder, a paragraph, and a "See What's Possible" link. Card borders carry a rotating conic-gradient highlight: a border-spin animation of 2500ms, linear, infinite. Hover states shift border and background colour over 300ms ease.

## §7 Department solutions and results dial

"Solutions for Every Department" presents three panels (Commercial Lines, Personal Lines, Custom Software) with copy about automating processing, validation, and reconciliation; on screens up to 990px wide these become an auto-advancing carousel with a 1500ms autoplay delay, looping. The results section is a large circle: an SVG ring draws itself scrubbed to scroll (duration not recorded), eight stat tabs sit around the ring (satisfaction, churn, accuracy, speed multiple, growth without headcount, security, recognition, trusted by leaders), and the centre heading and description crossfade when a tab is hovered or reached by scrolling — fade out 150ms, swap text, fade in 250ms, both with a gentle power1.out ease. On mobile only the centre label swaps, with the same 150ms out and 250ms in.

## §8 Case panel, call to action, awards, footer

A case-study panel lists four module links (Reconciliation, Policy Verifier, Commercial Invoicing, Volume Reassignment); selecting one redraws decorative SVG lines over 1200ms after a 150ms delay and crossfades the panel tag, title, description, headline stat, and topic chips. A sliding panel transition elsewhere on the page moves over 1200ms with cubic-bezier(0.76, 0, 0.24, 1) while opacity fades over 550ms starting after a 650ms delay. The closing call to action, "Let's Talk About Your Operations", pairs copy with a simple contact form (name, email, message, submit) and inline success and error messages. An awards row shows three labelled award placeholder cards and a certifications strip. The footer is dense: four link columns (Company, Platform, Modules, Resources), legal links, and a copyright line. Smooth scrolling is eased over 1100ms with a quartic ease-out curve on desktop wheel input only; touch scrolling stays native. A fixed header element fades out while scrolling down and returns scrolling up, opacity and transform over 400ms ease.

## §8A Motion Table

Re-capture R19 (23 Dec 2026) recorded CDP animation events on both viewports — desktop raw 161 / started 155 / genuine 152, mobile raw 186 / started 178 / genuine 175 (genuine excludes one zero-duration no-op per viewport and the splash/preloader exit pair, 1200ms cubic-bezier(0.76, 0, 0.24, 1) transform with 550ms ease opacity, which is not replicated). Capture-confirmed timings: hero rotating word 700ms cubic-bezier(0.65, 0, 0.35, 1), border-spin 2500ms linear, nav/button colour and border transitions 300ms ease, fixed header fade/shift 400ms ease, mobile carousel slide 300ms ease, and mobile nav panel transform 400ms ease. Rows not observed in capture still come from measured styles or script literals; unobserved motion is marked not recorded.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Load, loop | Hero rotating product name | Slide up/out and rise in, hold between swaps | 700ms, hold 2000ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Hover | Nav links and buttons | Colour and background change | 300ms | ease |
| Hover | Pillar cards | Shadow, lift, background | 200ms / 250ms / 300ms | ease |
| Loop | Technology card borders | Rotating conic highlight (border-spin) | 2500ms infinite | linear |
| Scroll | Sequence frames and SVG paths | Fade in, stroke draw, scrubbed | not recorded (scroll-bound) | linear |
| Scroll / hover | Results dial centre text | Fade out, swap, fade in | 150ms out, 250ms in | power1.out |
| Scroll | Results ring | Stroke draw, scrubbed | not recorded (scroll-bound) | linear |
| Click / hover | Case panel module links | Decorative lines redraw, panel crossfade | 1200ms, delay 150ms | not recorded |
| State change | Sliding panel | Translate with delayed fade | 1200ms; opacity 550ms after 650ms | cubic-bezier(0.76, 0, 0.24, 1); ease |
| Scroll direction | Fixed header element | Fade and shift out/in | 400ms | ease |
| Autoplay (≤990px) | Department carousel | Slide advance, looping | delay 1500ms; slide 300ms | ease |
| Wheel | Page smooth scroll | Eased scroll | 1100ms | quartic ease-out |
| Menu open/close | Mobile navigation | Panel reveal (transform) | 400ms | ease |

## Responsive

Breakpoints measured at 479px, 767px, 991px, and 1280px, with extra-wide adjustments from 1440px and 1920px. Below 992px multi-column grids stack, the department panels switch to the auto-advancing carousel at 990px and under, the results dial collapses to a centre label, and hero entrance transforms change from horizontal to a 30% vertical rise with fade. Below 480px type scales down, cards go full width, and the footer columns stack. Verify at 1440x900 and 390x844.

## What does not exist

No pricing table, no blog index, no login form, no video player, no chat widget, and no consent banner. There is no dark/light theme toggle; dark and light sections alternate by design. Do not invent extra pages: every link is a placeholder anchor or an .example address.

## Build

Build one static page with inline styles and scripts, no build step and no external requests. Use CSS custom properties for the seven palette values, SVG for the ring, sequence paths, and case-panel lines, and a small script for the hero rotator, dial tabs, carousel, case panel, header fade, and eased wheel scrolling. Placeholder boxes get dashed borders, centred labels, and aspect ratios matching the media they replace.

## Verify

Check that the hero word rotates on the 700ms/2000ms rhythm, the dial centre crossfades at 150ms/250ms, card borders spin at 2500ms linear, the carousel only autoplays at or below 990px, reduced-motion disables rotation animation, no real brand names or non-.example addresses appear anywhere, and the layout holds at 1440x900 and 390x844 with no horizontal scroll.
