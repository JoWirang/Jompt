---
title: Brandloom AI
sourceUrl: https://www.linearity.io/
siteType: Tech & SaaS
author: agot
tags: ai design tool, brand kit, saas landing, editor demo, pricing
---

# Brandloom AI

## Role

You are a senior front-end engineer building a marketing homepage for a fictional AI design tool. You reproduce layout, copy rhythm, and motion timing faithfully while inventing every brand, customer, person, and price. You build with semantic HTML, modern CSS, and vanilla JavaScript; the reference is a server-rendered component site with scoped styles and utility classes, but a single self-contained file with well-named classes is the deliverable here. Every logo, screenshot, and illustration is a labelled placeholder box.

## Goal

Recreate a long, bright SaaS homepage for Brandloom, a fictional tool that turns a text prompt into an editable, on-brand design: social posts, ads, slides, app-store screenshots, posters, and billboards that stay layered and editable rather than flattened into a picture. The page arc is: pastel hero with a working-looking prompt box, customer logo strip, an interactive editor demo with four mode tabs, a templates carousel, a three-step how-it-works, a brand-kit section with company tabs and statistics, a six-card differentiator grid with dialogs, a case study carousel, six testimonials, a security strip, a four-plan pricing summary, a seven-question FAQ, a final prompt call to action, and a large footer. Exactly one h1. The hero is essentially static: a frame comparison measured only 0.41 percent of pixels changing over about two seconds, entirely the rotating prompt placeholder text.

## Rules

- Fictionalize everything: the product Brandloom, every customer company, every quoted person, every statistic's owner, and all copy are invented. No real brand, person, product, place, or competitor name appears anywhere.
- Prices are written in words only, never with a currency symbol or code: for example "ten per month" and "eight per month billed annually, tax included".
- Links to the app, support, status, and social profiles point to placeholder addresses on the brandloom.example domain, written mid-sentence, never with a dot-example address at the end of a sentence. No email address, phone number, or postal address exists on the page; do not invent one.
- Media are labelled placeholder boxes, including customer logos, which are grey wordmark placeholders with fictional company names.
- Exactly one h1. Dropdown menus in the header exist as buttons; in the reference session they never opened on click or hover, so build them as accessible disclosure menus but note in a comment that their open state was not verified live.
- Motion values are measured. Rows marked not recorded get a sensible default labelled unmeasured in code comments.
- Ship the reduced-motion fallback exactly as specified; the source implements it thoroughly.

## Replica Specification

## §1 Palette and type

Colours measured from the served markup and styles. Ink #1b1a18, near-black panel #13151a, charcoal #23302b, slate text #374151, mid grey #4b5563, muted grey #9ca3af, border grey #d1d5db, hairline #e5e7eb, page background white #ffffff with warm cream sections near #faf6ef. Accents: signal yellow #ffcc00, orange #ff9614 and #e8a25c and #d9833a, blue #2f7cf6, violet #7a6ad8. The hero background is a pastel gradient washing pale blue, pink, peach, and cream across the top of the page, fading to white before the logo strip. Primary buttons are black pills with white text; the sale poster inside the editor demo is orange-red with white display type; one brand-kit demo uses a red pixel-stretch graphic.

Type: a bold grotesque sans for headings, a clean grotesque for body, and a semi-mono grotesque for labels and statistics; free stand-ins are Archivo or Inter Tight for headings, Inter for body, and a mono such as IBM Plex Mono for eyebrow labels. The h1 is about 64 to 72px on desktop, weight 700, letter-spacing -0.02em, line-height 1.05, and measured 38px at a 390px viewport with no horizontal overflow. Section headings are 40 to 48px. Body is 16 to 18px in slate #374151. Eyebrow labels are 12px uppercase mono with 0.12em tracking. Cards use 16 to 24px corner radius, hairline borders #e5e7eb, and soft shadows. Content max width about 1200px with 24 to 40px gutters; sections pad 96 to 128px vertically on desktop.

## §2 Header

A sticky white header: Brandloom wordmark at the left, then three dropdown buttons labelled Product, Design apps, and Resources, then plain links Enterprise and Pricing, and at the right a Log in link and a black pill "Start for free" button. On scroll the header gains a solid background and shadow, transitioning background-color and box-shadow over 200ms ease, captured rendered when the solid state class applied. Header links and panel items transition colour and background over 150 to 200ms. Primary buttons transition background, box-shadow, and transform over 150ms ease, with a slight lift on hover. The dropdown panels were never observed open; build them as simple disclosure panels fading and translating over 150ms, commented as unverified. On mobile the nav collapses behind a menu button; that state was not captured, so use a standard full-width panel.

## §3 Hero

Centred hero on the pastel gradient. Eyebrow: "THE AI DESIGN TOOL THAT IS ACTUALLY ON BRAND". The single h1 reads "On-brand AI designs you can edit." with the final word followed by a blinking text caret, an inline pseudo-element animating opacity with a 1000ms steps(1) infinite keyframe, measured in CSS and captured rendered. Subhead: "Turn any idea into an editable, on-brand design with Brandloom AI." Below, a large rounded prompt box: a text field whose placeholder rotates through example requests, for example "Create a job opening announcement for your startup" then "Create a webinar invitation for your next event", an Add button, a "Model: Automatic" selector pill, and a black "Open Brandloom" button. The prompt box enters with a 500ms cubic-bezier(0.2, 0.9, 0.25, 1) rise-and-fade on load, captured rendered with no delay. Under the box, small text: "Free to start. No credit card required." Then four example prompt chips as buttons: announce a funding round on a professional network, create a product launch post, create a sale promo in square and story formats, design an A3 poster for a community event. The chips container, the note, and the logo strip rise in sequence with a 500ms cubic-bezier(0.2, 0.8, 0.2, 1) animation at delays of 380ms, 440ms, and 500ms respectively, captured rendered. Individual chips stagger in at 320ms each; rendered capture showed delays of 0, 60, 120, and 180ms repeating across chip groups, so use a 60ms stagger step. Chip buttons transition background and transform over 150ms ease, lifting slightly on hover. Hero tool buttons do the same. The word edit in the h1 transitions colour over 200ms ease when its accent state changes. The rotating placeholder is the only continuous hero motion besides the caret; rotate every 3000ms with a fade, interval unmeasured.

## §4 Logo strip

A quiet strip: small grey text "Design and marketing teams at", then a row of eleven fictional customer wordmark placeholders in muted grey, evenly spaced, wrapping on smaller screens. The strip is part of the hero entrance sequence at 500ms delay as described above. Logos do not link anywhere and do not animate on hover.

## §5 Interactive editor demo

A large rounded panel styled like a design editor, with four mode tabs across the top: Generate, Edit, Resize, Translate, with Edit selected by default. Tab labels transition colour over 300ms ease; an ink underline bar slides and resizes under the active tab with width and transform transitions of 450ms cubic-bezier(0.3, 1.2, 0.4, 1), captured rendered repeatedly as the demo auto-cycles. A progress bar under the tabs fills linearly over 5850ms in one capture and 8100ms in another, so the auto-cycle period varies by mode; implement a linear fill matched to each mode's dwell time and label the exact values as captured. The stage enters with a 450ms fade-rise. Inside, a three-column editor: left tool rail listing Add an image, Upload image, AI Image, Text, Shapes, Templates, Brand, Layers, Pages; centre canvas, dark charcoal, holding a sale poster placeholder reading "The Biggest SALE of the Year", "UP TO FIFTY PERCENT OFF" written in words, and a "SHOP NOW" button; right inspector showing text controls for a heading: font name, size forty, colour swatch, bold toggle, alignment, then a subheading block with placeholder lines. A prompt line above the canvas types itself with a blinking caret at 900ms steps(1) infinite. An animated cursor glides across the canvas with transform transitions of 900ms cubic-bezier(0.3, 0.7, 0.2, 1), entering with a 300ms fade, and occasionally presses, shown by a down state. Clicking Generate switches the canvas to a blank cream state reading "Generating..." with a spinner rotating 800ms linear infinite, then artboards resolve in with Web Animations API tweens of 650ms cubic-bezier(0.2, 0.8, 0.2, 1) for the board and 420ms with 160ms delay for side panels and captions, all captured rendered; clicking Edit restores the poster. Loading artboards shimmer with an 1100ms linear infinite sweep. A selected shape shows a frame outline animating in over 200ms, and shapes translate over 900ms cubic-bezier(0.3, 0.7, 0.2, 1) when the demo rearranges them. Layer rows highlight with background-color transitions of 200ms ease. Below the panel, a caption row: "Your prompt, editable on canvas", "No prompt? No problem.", "Start with a template". The Resize mode shows language tabs; in the reference, clicking the second language tab did not change the selection, so implement working tabs but note the observed quirk in a comment. Publish and network states in the demo transition background-color and colour over 250ms ease.

## §6 Templates gallery

Heading "Templates that start you off right." with one supporting sentence about starting in seconds with a design that is already beautiful and on-brand. A horizontal carousel of five template cards: a sale announcement, a product feature launch, a vertical story format, a product launch, and an A3 poster, each a labelled placeholder with a title under it. Previous and Next round buttons sit at the side; Previous is disabled at the first position. Track items transition transform over 350ms cubic-bezier(0.2, 0.8, 0.2, 1). Example grid items elsewhere on the page enter at 320ms with delays of 0, 60, 120, and 180ms, captured rendered; reuse that stagger for the cards' first reveal.

## §7 How it works

Eyebrow "HOW IT WORKS", heading "From idea to design, fast." Three numbered steps in columns: 01 Describe your idea, tell the tool what you need, a post, a slide, an ad, or anything else; 02 Generate on-brand, the tool creates a design that fits your brand, logos, colours, fonts, and tone included; 03 Edit and publish, refine every detail on canvas, resize for every channel, and ship it in minutes. Numbers are set in the semi-mono face with an accent colour. No special motion beyond a gentle reveal; use the 500ms rise pattern and mark it as a reconstruction.

## §8 Brand kit section

Heading "Brand-first AI for people who care about their brand." and subheading "Designs that look and sound like your brand." Three company tabs for fictional firms: an observability platform, an architecture software company, and an app monetisation company, first selected by default. The brand-kit card shows a fictional domain, an Import button, and rows for Logo, Colours as swatches, Fonts with a specimen, and Tone of voice with three adjectives. The card cells enter with a 450ms fade-rise at delays of 0, 80, 160, and 240ms, and the generated design panel beside it enters at 500ms with a 200ms delay, both captured rendered. A background layer behind the section fades opacity over 900ms ease when tabs change; that selector was absent from the served shell, so treat it as CSS-measured only. Four statistics in a row: one source of brand truth, one hundred percent on-brand by default, forty plus markets and languages, ten times faster campaign production. Then a guidelines block: "One place for your brand guidelines." with three short points, give the AI the full brand context, update once and apply everywhere, generate on-brand from the start. Finally a funding announcement demo with a two-state toggle, Seed stage and Series B: switching widens a red pixel-stretch graphic from a narrow strip on the left edge to covering the left half, and the label changes to Series B Financing; this toggle was operated live and worked. Heading beside it: "Effects dialed in, not just the logos." Showcase chips in this area transition background, border-color, and colour over 150ms ease. A wordmark graphic in the section rises letter by letter: transform 900ms cubic-bezier(0.2, 0.9, 0.2, 1) with opacity 600ms ease, delays stepping 45ms from 45ms to 630ms, captured rendered; reproduce it on the section's decorative wordmark. A circular progress ring animates linearly over varying durations captured at 2600ms, 4200ms, 5000ms, and 15000ms depending on state; implement it as a stroke-dashoffset sweep matched to the demo state and label the values captured.

## §9 Differentiator cards and dialog

Heading "What makes Brandloom different." Six cards in a grid: Image to layers, Your brand built in, Edit anything, The right size every time, Made to be edited not flattened, and One canvas every channel, each with two sentences and a Read more button. Read more opens a modal dialog with the card title, a longer paragraph, and a Close button; opening and closing were operated live. The dialog enters over 380ms cubic-bezier(0.2, 0.8, 0.2, 1) and its backdrop fades over 300ms ease, CSS measured with the dialog present in markup. A prompt-bar popover elsewhere on the page enters at 140ms ease-out, CSS measured but its selector absent from the shell and never opened live, so include it only as the model selector's popover and label it unobserved. Card underline links animate an underline over 400ms. Toolkit navigation buttons and a "more" control transition background-color and opacity over 150ms ease, the more control's transform over 250ms ease.

## §10 Case study, testimonials, security

Case study: heading naming a fictional architecture software firm scaling social and sales creative, a paragraph about a rebrand needing matching assets fast, a pull quote from its fictional brand designer, and a carousel labelled one of three with Previous and Next buttons. Testimonials: heading "What people are saying." and six quote cards with fictional names and roles at the fictional customer firms, praising on-brand output, speed, and not needing manual tweaks. Security: heading "Built for the teams who protect the brand.", one supporting sentence, and a row of compliance badges as labelled placeholders: two audit standards, a privacy regulation, a second privacy standard, a privacy shield programme, and a note that all teams use single sign-on. Chat-style message bubbles in an adjacent product vignette enter with transform 600ms cubic-bezier(0.2, 0.9, 0.25, 1) and opacity 550ms ease, a file chip enters at 700ms with a 250ms delay, and typing dots pulse at 1100ms with delays of 0, 150, and 300ms, all captured rendered; include the vignette in the case study column. An asset search field in the same vignette has a 900ms steps(1) blinking caret.

## §11 Pricing summary

Heading "The right plan for where you are." with a sentence about starting free and upgrading for more credits, seats, and brand control. Four cards. Free, zero per month, for trying the tool: twenty AI credits, twenty plus fonts, one brand, community support. Pro, ten per month, for people creating regularly, marked Most Popular: three hundred credits, all fonts, two brands. Studio, thirty per month, for small creative teams: seven hundred and fifty credits, five seats, ten brands. Business, eighty per month, for teams that ship brand work at scale: two thousand five hundred credits, ten seats, unlimited brands. All amounts in words, no symbols. A "See pricing" link follows. Note in a comment that the reference pricing page also has a monthly and yearly toggle where yearly per-month figures are eight, twenty-five, and sixty-seven billed annually with tax included, and that the popular label's plan association was ambiguous between views; this homepage summary shows the monthly figures with Pro marked popular. Pick controls in the pricing area transition colour and transform over 300ms ease.

## §12 FAQ and final call to action

Heading "Questions, answered." Seven accordion questions: how the tool works, whether it is free to use, whether design experience is needed, what can be designed, how brand kits work, whether designs can be resized, and whether cancellation is possible anytime. Expanding the first was operated live and revealed a short answer; write equivalent fictional answers for all seven. The chevron rotates with a transform transition of 200ms ease. Final call to action on the pastel gradient again: heading "Design your next big idea.", the same prompt box with rotating placeholder, Add and model selector, black open button, the free-to-start note, and a See pricing link. The prompt bar pill transitions background-color over 150ms ease.

## §13 Footer

Tagline "AI designs you can actually edit. Always on brand." with a Start for free button. Seven link columns: Product, AI tools, Solutions, Compare, Company, Support, and Resources, each with five to eight fictional links pointing at brandloom.example placeholder addresses written mid-sentence in any surrounding copy. A collapsed disclosure row for two companion design apps, fictional names, expanding like the FAQ with a 200ms chevron. Bottom row: copyright line for the fictional company and year 2026, Privacy Policy, Terms of Service, Cookie Policy, Imprint, a language list of English and two other languages, and social icon links for chat, photo, professional, microblog, and video platforms as placeholders. Footer links transition background and colour over 150ms ease. Support and help links point at the placeholder support address; there is no email, phone, or street address.

## §8A Motion Table

Source labels: CDP rendered means captured from the running page during load and scroll; CSS measured means read from served styles; live means observed by a human; not recorded means no timing was captured. Trust order: CDP rendered, then CSS measured, then JS literal, then live impression. Where rendered capture reported a linear easing for a keyframed animation whose stylesheet shorthand names a specific curve, the stylesheet curve is listed and the duration and delay come from capture.

| # | Element and trigger | Property, from to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | H1 caret, always | opacity blink after final word | 1000ms infinite | steps(1) | CDP rendered and CSS measured |
| 2 | Hero prompt box, page load | opacity and translateY rise | 500ms, no delay | cubic-bezier(0.2, 0.9, 0.25, 1) | CDP rendered and CSS measured |
| 3 | Hero chips, note, logo strip, page load | opacity and translateY rise | 500ms, delays 380ms, 440ms, 500ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CDP rendered and CSS measured |
| 4 | Individual prompt chips, page load | opacity and translateY | 320ms, delays 0, 60, 120, 180ms | ease-out | CDP rendered and CSS measured |
| 5 | Chip and hero tool buttons, hover | background, transform lift | 150ms | ease | CSS measured |
| 6 | H1 accent word, state change | colour | 200ms | ease | CSS measured |
| 7 | Header solid state, scroll | background-color, box-shadow | 200ms | ease | CDP rendered |
| 8 | Primary buttons, hover | background, box-shadow, transform | 150ms | ease | CSS measured |
| 9 | Editor demo stage, enter | opacity and translateY | 450ms | ease | CDP rendered and CSS measured |
| 10 | Demo tab labels, switch | colour | 300ms | ease | CDP rendered and CSS measured |
| 11 | Demo tab ink bar, switch | width and transform slide | 450ms | cubic-bezier(0.3, 1.2, 0.4, 1) | CDP rendered |
| 12 | Demo progress bar, auto-cycle | width fill | 5850ms and 8100ms captured by mode | linear | CDP rendered |
| 13 | Demo prompt caret, typing | opacity blink | 900ms infinite | steps(1) | CDP rendered and CSS measured |
| 14 | Demo cursor glide | transform across canvas | 900ms | cubic-bezier(0.3, 0.7, 0.2, 1) | CDP rendered |
| 15 | Demo cursor enter | opacity | 300ms | ease | CDP rendered and CSS measured |
| 16 | Generating spinner | rotation | 800ms infinite | linear | CDP rendered |
| 17 | Artboard resolve, generate | opacity and scale via Web Animations | 650ms, no delay | cubic-bezier(0.2, 0.8, 0.2, 1) | CDP rendered |
| 18 | Demo side panels and captions, generate | opacity and translate via Web Animations | 420ms, delay 160ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CDP rendered |
| 19 | Loading artboard shimmer | background sweep | 1100ms infinite | linear | CDP rendered |
| 20 | Selected shape frame | outline opacity and scale | 200ms | ease | CDP rendered and CSS measured |
| 21 | Shape rearrange in demo | translate | 900ms | cubic-bezier(0.3, 0.7, 0.2, 1) | CDP rendered |
| 22 | Layer rows, selection | background-color | 200ms | ease | CDP rendered |
| 23 | Publish network state | background-color, colour | 250ms | ease | CDP rendered |
| 24 | Templates track items, carousel | transform | 350ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| 25 | Example grid items, reveal | opacity and translateY | 320ms, delays 0, 60, 120, 180ms | ease-out | CDP rendered and CSS measured |
| 26 | Brand-kit design panel, enter | opacity and translateY | 500ms, delay 200ms | ease | CDP rendered and CSS measured |
| 27 | Brand-kit cells, enter | opacity and translateY | 450ms, delays 0, 80, 160, 240ms | ease | CDP rendered and CSS measured |
| 28 | Brand section background, tab change | opacity | 900ms | ease | CSS measured, selector absent from shell |
| 29 | Decorative wordmark letters, reveal | transform rise, opacity | 900ms transform, 600ms opacity, delays 45ms to 630ms in 45ms steps | cubic-bezier(0.2, 0.9, 0.2, 1) and ease | CDP rendered |
| 30 | Progress ring, demo state | stroke sweep | 2600, 4200, 5000, 15000ms by state | linear | CDP rendered |
| 31 | Showcase chips, hover | background, border-color, colour | 150ms | ease | CSS measured |
| 32 | Dialog open, Read more | opacity and translateY | 380ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured, dialog operated live |
| 33 | Dialog backdrop | opacity | 300ms | ease | CSS measured |
| 34 | Model popover, open | opacity and translateY | 140ms | ease-out | CSS measured, never opened live |
| 35 | Card underline links, hover | underline sweep | 400ms | not stated | CSS measured |
| 36 | Chat message bubbles, vignette | transform, opacity | 600ms transform, 550ms opacity | cubic-bezier(0.2, 0.9, 0.25, 1) and ease | CDP rendered |
| 37 | Chat file chip, vignette | opacity and translateY | 700ms, delay 250ms | cubic-bezier(0.2, 0.9, 0.25, 1) | CDP rendered and CSS measured |
| 38 | Typing dots, vignette | opacity pulse | 1100ms infinite, delays 0, 150, 300ms | ease-in-out | CDP rendered |
| 39 | Asset search caret | opacity blink | 900ms infinite | steps(1) | CDP rendered and CSS measured |
| 40 | Pricing pick controls | colour, transform | 300ms | ease | CSS measured |
| 41 | FAQ and footer disclosure chevrons | transform rotate | 200ms | ease | CSS measured, FAQ operated live |
| 42 | Footer links, hover | background, colour | 150ms | ease | CSS measured |
| 43 | Prompt bar pill, hover | background-color | 150ms | ease | CSS measured |
| 44 | Toolkit nav and more controls | background-color, opacity, transform | 150ms, more transform 250ms | ease | CSS measured |
| 45 | Phone mockup, like burst, busy spinner variants | transform and rotation | 700, 450, 700ms | cubic-bezier(0.2, 1.2, 0.3, 1), cubic-bezier(0.2, 1.8, 0.4, 1), linear | CSS measured, selectors absent, not isolated live |
| 46 | Rotating hero placeholder | text swap with fade | interval not recorded, use 3000ms | ease | Live |
| 47 | Header dropdown panels | opacity and translate | not recorded, use 150ms | ease | Live gap, menus never opened |
| 48 | Seed to Series B toggle | red graphic width | not recorded, use 600ms | cubic-bezier(0.2, 0.9, 0.25, 1) | Live |

Library guidance: the reference uses a component framework with scoped styles and utility classes, plus hand-written CSS keyframes and a few Web Animations API tweens; no scroll library was detected. Free alternatives: vanilla JavaScript with IntersectionObserver for reveals, the Web Animations API for the 650ms and 420ms demo tweens, and CSS keyframes for carets, shimmer, and spinners reproduce everything without dependencies. Scroll behaviour is plain document scroll with a sticky header; reveals trigger on intersection. Reduced-motion fallback, implemented in the source and required here: under prefers-reduced-motion reduce, all animation and transition durations collapse to 0.01ms with a single iteration, the popover and dialog animations are removed entirely, hero rise and chip animations are removed so content is simply visible, smooth scrolling becomes auto, and the demo auto-cycle pauses on the Edit tab.

## Responsive

At 390 by 844, mobile emulation measured the h1 at 38px, no horizontal overflow, page height about 14026px. Below 768px: header nav collapses behind a menu button while Log in and Start for free stay visible or move into the panel; hero prompt box stacks its controls, chips wrap two per row; logo strip wraps; the editor demo hides the right inspector, keeps the tool rail as a horizontal icon row, and the canvas scales to width; templates carousel shows one card with a peek of the next; how-it-works and statistics stack or go two by two; brand-kit card stacks above the generated panel; differentiator and testimonial grids go single column; pricing cards stack with the popular card first after Free; footer columns wrap two per row. Keep the caret, chip stagger, and entrance delays identical at mobile widths.

## What does not exist

No email address, phone number, or postal address. No site search. No cookie banner, only a cookie policy link. No blog content on the homepage, no video, no dark mode. The app itself, sign-up flow, checkout, and the pricing, enterprise, and brand-management sub-pages are not built here; their links are placeholders. One short footer link in the reference led to a not-found page whose heading read "This page isn't on the canvas."; do not reproduce the broken link, but the not-found copy may be reused if a fallback page is needed.

## Build

Build one self-contained HTML file with header, main sections in the order given, and footer. Implement the hero entrance timeline with the exact delays, the rotating placeholder, the editor demo as a small state machine across its four tabs with the auto-cycle progress bar, cursor glide, generating state, and Web Animations tweens, the templates carousel with disabled-state handling, brand-kit tabs, the seed toggle, dialogs with focus trap and Escape to close, the FAQ accordion, and intersection reveals using the measured staggers. All media and logos are labelled placeholder boxes. Amounts are words only. Comment every unmeasured or unobserved timing.

## Verify

Confirm one h1 with the blinking caret, hero entrances at 500ms with delays 380, 440, and 500ms, chips at 320ms with 60ms stagger steps, and the header shadow transition at 200ms on scroll. Operate the demo: Generate shows the generating state and spinner, Edit restores the poster, tab ink slides at 450ms. Toggle Seed and Series B and confirm the red graphic widens. Open and close a Read more dialog. Expand the first FAQ. Check pricing amounts are words with no symbols. At 390px width confirm the h1 near 38px and no horizontal overflow. Search the file for real company or person names, currency symbols, and sentence-final dot-example addresses; all must be absent. Enable reduced motion and confirm animations collapse and content remains visible.
