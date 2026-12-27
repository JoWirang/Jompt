---
title: Reshoot Catalog Studio
sourceUrl: https://fourmula.ai
siteType: SaaS & Product
author: tole
tags: ai-product-photos, dark-landing, marquee, orange-accent, saas
---

# Reshoot Catalog Studio

## Role

You are a senior front-end developer building a single-page marketing site for a fictional AI product-photography platform called Reshoot. Every brand name, headline, label, and contact detail below is invented for this build. Use placeholder media panels, CSS gradients, and simple geometric product silhouettes instead of real photography or video files.

## Goal

Recreate a dark, confident, commerce-focused landing page: a fixed header with a menu control and a pill call to action, a full-viewport hero promising an instantly re-shot catalog, endlessly scrolling rows of output-format tiles, an upload drop zone, three large feature blocks for fashion shoots, product scenes, and short video, a four-step workflow with numbered cards, a six-question FAQ accordion, and a dense footer. The mood is near-black, dotted, technical, and punctuated by one hot orange accent.

## Rules

- One self-contained page; no external images, fonts, or libraries are required. Recreate motion with CSS and small vanilla JavaScript.
- All copy is the fictional copy specified here. Do not add real company names, real domains, testimonials, pricing, or client logos.
- Any link or email shown must use a `.example` address, for example `hello@reshoot.example` or `https://reshoot.example/start`.
- Do not build a cookie banner, consent modal, preferences manager, or marketing popup.
- Keep the page readable with motion disabled: every marquee row must still show its tiles, and every FAQ answer must be reachable by keyboard.

# Replica Specification

## §1 Palette and type

Measured palette, at most seven values: page background near-black `#020108`; raised panel `#111`; dot-grid pattern `#1a1a1a`; primary text white `#fff`; muted text is white at roughly half opacity; hot accent orange `#f94a00`; secondary amber-orange `#fd7b03` used only as a brief flash colour in heading word reveals. Borders are white at low opacity. Buttons are white pills with near-black text, or outlined pills on dark.

Typography is a clean grotesque sans stack in the spirit of a system display sans, regular and medium weights only. Hero heading is very large, tight, sentence case, about 5.5rem on desktop with the second phrase dimmed to half-opacity white. Section headings run larger still, up to about 7.5rem, tight leading, often broken over two lines. Card headings are about 3.25rem, body copy about 1.125rem, and micro-labels are 0.625–0.875rem, sometimes uppercase with letter spacing. Numbers and bracketed tags such as `(PB)` and `01` act as technical annotations.

## §2 Header and menu

Fixed top bar, transparent over the hero, with a small wordmark on the left reading `reshoot.example`, a `Menu` control, and on the right an account link plus a white pill button `Get started`. A thin progress-like percentage readout may sit near the header. Opening the menu expands a dark panel containing large links `Product pages`, `Products`, `Videos`, `Our features`, then smaller links `Privacy Policy`, `Terms of Service`, `Cookie Policy`, and social labels `Instagram`, `LinkedIn`, `YouTube`, plus the same `Get started` pill. The menu panel grows from the header area rather than sliding in from a screen edge; its items fade in staggered. Closing reverses the expansion. On mobile the header collapses to wordmark, menu control, and pill.

## §3 Hero

Full-viewport dark hero with a faint dot grid. Left-aligned huge heading: `Your catalog,` on the first line in full white, `instantly re-shot.` dimmed. Small absolute-positioned copy in a corner reads `© 20**`, and a `scroll down` hint sits low in the hero. To the right or below, a slowly rotating circular carousel of small product tiles orbits as a decorative device; the tiles counter-rotate so they stay upright. Behind or beneath the heading, two horizontal rows of format tiles scroll endlessly in opposite visual rhythm, each tile labelled with one of: `PDPs`, `UGC`, `Lifestyle shots`, `Ads`, `Stories`, `Street style`, repeated to fill the row. Gradient masks fade the rows at top and bottom edges. Below the rows, a dashed upload panel invites `Upload or drop your assets` with a plus-like affordance; dropping is decorative only and must not upload anything.

## §4 What you can do intro

A short section headed `What you can do` as a small label, then the large two-line statement `On-brand visuals.` / `Made by AI.` Words of this heading reveal one by one on scroll: each word flashes orange, then amber, then settles to white. Keep generous vertical padding and a hairline divider above.

## §5 Feature block one — fashion

Label `AI Fashion Photoshoot`. Heading `Studio-quality,` / `without the studio.` Body: `Upload one product and get all the angles, looks and moods you need for product pages and campaigns — without booking a studio.` Pair the text with a large media panel showing a grid of model-preset placeholders: headshot circles and full-length silhouette cards in monochrome, with small UI chips for pose and angle selection. Alternate text and media sides between blocks.

## §6 Feature block two — product scenes

Label `AI Product Shots`. Heading `Your product, new scenes on demand.` Body: `Drop a product photo and we build clean packshots and styled lifestyle scenes around it.` The media panel shows one hero product silhouette, such as a perfume bottle shape, composited over three scene cards: dark rock, sand, and reflective surface, each with a small status chip like `Processing…` or `Exporting…`. Chips are static text, not live progress.

## §7 Feature block three — video

Label `AI Video Production`. Heading `Campaign-ready` / `video in minutes.` Body: `Create on-brand clips for short-form feeds and ads without a shoot.` The media panel is a row of tall 9:16 placeholder frames with play triangles and format tags. A poster fade is acceptable; do not autoplay sound and do not require real video. Under the three blocks, a `How It Works` strip repeats three short phrases as a ticker: `Create Images`, `Makes videos`, `Stays on-brand`, and a `Trusted By` label appears without inventing client logos — use neutral placeholder wordmarks or leave the strip as labelled empty slots.

## §8 Four steps

Heading `From idea to assets` / `in four steps.` with supporting line `Sign up for free and supercharge your creative workflow.` Four numbered cards in a grid or stacked column, each with a bracketed code, a big index, a heading, one sentence, a small feature line, and a `Get started` link:

1. `(PB)` `01` — `Add products and brand.` — `Store your products, shots and brand look in one place.` — `14+ model presets`, `Multiple pose options`.
2. `(GO)` `02` — `AI generates options.` — `Use AI to create new concepts, scenes and ideas.` — `Concept & scene variations`, `Multiple visual directions`.
3. `(CB)` `03` — `Choose the best.` — `Pick the versions you like from the generations.` — `Side-by-side comparison`, `Easy selection & review`.
4. `(AX)` `04` — `Ready-made assets export.` — `Export ready-made files to your store, ads and social.` — `Optimized for PDP & ads`, `One-click export`.

Beside the cards, two vertical columns of small media tiles drift upward endlessly, and a horizontal marquee row runs along the bottom of the section. Cards have hairline borders, dark raised backgrounds, and hover states that shift border and background colour.

## §8A Motion Table

Only measured timings are listed. Anything not observed is `not recorded`; do not invent millisecond values.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load, continuous | Hero format-tile rows (two rows) | Horizontal endless scroll loop | 24000ms | linear, infinite |
| Page load, continuous | Steps section vertical tile columns | Vertical endless drift loop | 24000ms | linear, infinite |
| Page load, continuous | Steps section bottom row | Horizontal marquee loop | 24000ms | linear, infinite |
| Page load, continuous | Hero circular carousel ring | Full 360° rotation, tiles counter-rotate −360° | 32000ms | none (linear), repeat forever |
| Scroll into view (top 90%) | Flash heading words | Opacity 0→1 in orange, then amber, then white; stagger 100ms per word | 200ms + 50ms + 100ms keyframes | power2.out on first keyframe, once only |
| Menu open | Menu panel | Expands in position and size from header | 400ms | power2.out |
| Menu open | Menu items | Fade in, stagger 50ms, overlapping panel by 200ms | 300ms | not recorded |
| Hover / state change | Header links, pill buttons, drop-zone tile | Colour, background, border-colour, outline transitions | 200ms | ease |
| Hover / state change | Video poster, some opacity fades | Opacity transition | 250ms | ease |
| Scroll | Header and menu bar | Transform transition on scroll state | 200ms | ease |
| FAQ toggle | Answer panel | Expand/collapse | not recorded | not recorded |
| Preloader | Percentage counter and image stack | Loading sequence | not recorded | exclude any spinner artefact; a simple fade is acceptable |

## §9 FAQ

Label `FAQs`, heading `Not AI-gen answers.` / `Real ones here.` Six accordion items, each with a `+` indicator that rotates or swaps when open, only one answer open at a time:

- `What can Reshoot create for my brand?` — `Product images, fashion shots, lifestyle scenes and short videos for product pages, social, ads and email.`
- `What do I need to start?` — `Just a store link or a product photo. We use it to generate on-brand visuals automatically.`
- `Will the visuals match our brand look?` — `Yes. We learn from your existing images and keep colours, lighting and style consistent.`
- `Do I own the assets you generate?` — `Yes. All approved outputs are yours to use across any channel.`
- `How fast do I get results?` — `Usually in seconds or a few minutes, depending on how many assets you request.`
- `Does this replace my creative team?` — `No. It speeds up production so your team can focus on ideas, not manual reshoots and cropping.`

## §10 Footer

Dense dark footer. Left: wordmark `reshoot.example` and the `© 20**` motif. Link columns: `Product pages`, `Videos`, `Privacy Policy`, `Terms of Service`, `Cookie Policy`, `Products`, `Our features`, and socials `Instagram`, `Facebook`, `YouTube`. Bottom legal line in small muted text: `© 20**, Reshoot Studio Ltd. All rights reserved.` plus a fictional registration line. Footer links fade opacity on hover using the 200ms ease transition. No newsletter form, no cookie controls.

## Responsive

Breakpoints at roughly 991px, 767px, and 479px. Hero heading steps down from about 5.5rem to 4.5rem to 2.5rem; section headings from 7.5rem to 5.5rem to 2.25rem; body copy from 1.125rem to 1rem to 0.875rem. At tablet width, feature blocks stack with media below text and the steps grid becomes two columns. At mobile width (390px), everything is one column, the header keeps wordmark, menu, and pill, marquee rows keep scrolling with smaller tiles, the rotating carousel shrinks or moves below the heading, step cards stack full width, and FAQ rows keep a minimum 44px tap target. Nothing may overflow horizontally; marquee tracks are clipped by their containers.

## What does not exist

No pricing table, no checkout, no real upload or generation, no account dashboard, no testimonials with named people, no client logo wall with real brands, no blog or news section, no search, no language switcher, no cookie or consent banner, and no chat widget. The `Trusted By` label exists without verifiable logos, so do not invent endorsements.

## Build

Build one HTML file with embedded CSS and JavaScript. Structure: header, menu panel, hero with tile rows and carousel, upload panel, intro statement, three feature blocks, ticker strip, four steps with drifting columns and bottom marquee, FAQ, footer. Duplicate marquee and column content in markup for seamless loops and mark duplicates `aria-hidden`. Implement the flash-word reveal with an intersection observer splitting heading text into word spans. Implement the menu and FAQ with buttons, `aria-expanded`, and keyboard support. Respect `prefers-reduced-motion` by pausing loops and showing final states.

## Verify

Check at 1440×900 and 390×844: hero heading wraps as specified with the second phrase dimmed; both tile rows loop seamlessly with no jump or horizontal scrollbar; carousel ring and counter-rotating tiles stay in sync; menu expands and closes with staggered items; flash headings reveal once on scroll; step cards show codes, indices, and links; FAQ opens one answer at a time via mouse and keyboard; footer columns collapse cleanly on mobile; no cookie banner appears; no real brand name, domain, or non-`.example` contact appears anywhere; motion timings match the §8A table and nothing unmeasured was given an invented duration.
