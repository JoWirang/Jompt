---
title: Dropframe — Curated Image Drops with Commercial Rights Included
sourceUrl: https://ferio.so
siteType: Tech & SaaS
author: agot
tags: image library, intro overlay, reveal stagger, category grid, drop release
---

# Dropframe — Curated Image Drops with Commercial Rights Included

## Role

You are a senior front-end engineer and motion designer building a single-page marketing homepage for an image-library product. You work from measured values only: every colour, size, duration, delay, stagger and easing in this specification is an exact number, and anything marked "not recorded" is implemented with the stated fallback rather than an invented flourish. Where a value carries a source label — rendered capture, measured CSS, or script literal — that label tells you how firmly the number is known; rendered values win over stylesheet values, and stylesheet values win over script literals.

## Goal

Build the homepage of Dropframe, a fictional curated image library for modern creatives. Every image in the library is generated in house, released in limited numbered drops, and sold with full commercial rights included. The page opens with a brief full-screen intro overlay, then a sticky header, a hero built from a collage of labelled image tiles with category captions, a three-part value proposition, a latest-drop announcement, a five-slide use-case carousel, a category index with image counts, a centred closing statement, and a dense footer with a newsletter form and a credits panel. All brand names, agencies, dates and copy in your build are the fictional ones written below.

## Rules

- Fictional content only. Use the product name Dropframe and the invented credit names Studio Offcut and Pressroom exactly as written. Do not substitute real companies, real people or real places.
- No currency symbols anywhere. Any amount of money is written out in words, for example "plans from nineteen pounds a month". Download allowances and image counts are plain numbers, as written below.
- Media are labelled placeholder tiles, never photographs of people. Each tile carries its category caption in uppercase mono-style lettering; tile backgrounds rotate through flat greys and soft tints so the collage reads as layout, not imagery.
- Contact details are fictional. The only email address is hello@dropframe.example and it must appear mid-sentence, never at the end of a sentence. No telephone numbers and no postal addresses.
- Specific numbers only: pixel sizes, hex colours, millisecond durations and named easings from this specification. Do not use vague motion words in code comments or class names.
- Self-contained build: one page, no external design files, no references to source material. The display font may be substituted with the named fallback stack.
- Respect prefers-reduced-motion: reduce by applying the fallback column of the motion table; under that setting the intro overlay is removed entirely and reveals are disabled.
- Keyboard access: every interactive element is reachable by tab, the carousel arrows and menu trigger are real buttons, and focus rings use a 2px solid #141312 outline offset by 2px.
- Capture status, stated plainly: rendered-motion capture of the reference page succeeded on the first attempt, recording ninety-six animation events — the intro overlay, the page entrance, and the full reveal stagger with delays of 0ms, 55ms, 110ms and 165ms exactly as the stylesheet and script predict. Timings below are labelled by source; nothing unobserved has been invented.

# Replica Specification

## §1 Palette and type

Measured palette (CSS custom properties on the root element):

- Paper: #ffffff (page background, header background).
- Ink: #141312 (body text, headings, strong rules, logo).
- Ink muted: #565656 (secondary text). Ink faint: #737373 (captions, counts, footer meta). Mid grey #6f6f6f appears in form placeholders; light grey #adadad in disabled states.
- Chalk: #f2f1f1 (tile backing, panel fills). Soft wash #f3f3f3.
- Rule: #e6e5e5 (hairlines). Rule strong: #141312 (section top rules at half-pixel weight on desktop).
- The intro overlay background is a 135-degree linear gradient from #ffffff through paper at fifty-eight percent to #e7e6e2.
- No accent colour exists in the chrome; all colour on the page comes from the image tiles themselves, which in your build are flat placeholder tints. Buttons are ink on paper or paper on ink.

Type:

- Display: a neo-grotesque display face, falling back to Arial, Helvetica Neue, Helvetica, sans-serif. One family does everything; there is no serif and no true mono, although labels are letterspaced to feel technical.
- Hero headline: clamp(36px, 1.4286vw + 15.4086px, 52px), line-height equal to font size, weight 500. Below 1440px viewport width it tightens to clamp(24px, 2.5vw, 36px) inside a column 10.6em wide.
- Display headings: clamp(60px, 2.5vw + 23.98px, 88px), line-height clamp(66px, 2.75vw + 26.38px, 96.8px).
- Body: clamp(16px, 0.3571vw + 10.8371px, 20px), line-height clamp(18px, 0.4018vw + 12.1943px, 22.5px), letter-spacing -0.32px at label size.
- Card text: clamp(11.4px, 0.1875vw + 8.68px, 13.5px). Detail text: clamp(12px, 0.1786vw + 9.4086px, 14px). Nav text: clamp(12px, 0.1786vw + 9.4086px, 14px), letter-spacing 0.24px. Meta text: clamp(10px, 0.1786vw + 7.4086px, 12px), letter-spacing 1px, uppercase for category captions.
- Spacing: page gutter clamp(12px, 2.5vw - 24.02px, 40px), collapsing to 10px on small screens; section spacing clamp(140px, 9.7222vw, 250px); inner section spacing clamp(64px, 4.375vw + 0.98px, 113px); page-end spacing clamp(96px, 6.4286vw + 3.4086px, 168px).
- Radius: 8px maximum, used sparingly; most tiles and panels are square-cornered. Rules are 1px, or 0.5px for strong section rules on desktop.

## §2 Intro overlay

- On first load a fixed overlay covers the viewport, z-index 200, display grid with centred content, background the 135-degree gradient from §1. The page behind it is scroll-locked while it plays.
- Centred in the overlay is the wordmark, 136px wide, height auto, starting at opacity 0.
- Timeline, one continuous 1600ms sequence, fill both: the mark fades in from opacity 0 at zero and five percent of the timeline to opacity 1 at thirty-two percent, easing ease-out; the overlay itself holds opacity 1 until fifty-eight percent, then fades to opacity 0 and visibility hidden by ninety-seven percent, easing cubic-bezier(0.22, 1, 0.36, 1). In milliseconds: mark fully visible at about 512ms, overlay begins leaving at about 928ms, gone by about 1552ms, removed at 1600ms.
- The overlay never replays within the session, has no skip button, and does not block interaction after it fades because visibility hidden removes it from hit testing.
- Under prefers-reduced-motion: reduce the overlay is display none and the page is simply present (§8A row 1 fallback).

## §3 Header

- Sticky header, top 0, z-index 30, paper background, full width, with a hairline bottom rule in #e6e5e5.
- Left: the Dropframe wordmark. Centre-left: nav links Explore, About us, Pricing at nav text size. Right: a "Sign up / login" text link, then two controls — "Sign up" filled ink with paper text, "Log in" outlined — and a menu trigger labelled "menu" that opens the full navigation panel on smaller screens.
- Header controls use the default 150ms transition on colour and background with cubic-bezier(0.4, 0, 0.2, 1) (§8A row 6). Hovering a filled control inverts it to paper background with ink text; hovering an outlined control fills it ink.
- The header does not shrink, blur or gain shadow on scroll. It stays paper white with its hairline at every scroll position.

## §4 Hero collage

- Desktop hero: minimum height calc(100dvh minus header height), overflow hidden, horizontal padding equal to the page gutter, top padding clamp(75px, 5.1786vw + 0.4086px, 133px).
- The headline "A curated image library for modern creatives." sits in a column clamp(381px, 15.9821vw + 150.8371px, 560px) wide at hero type size, followed by a lowercase text link "explore" with an arrow.
- Around and below the headline, a collage of image tiles in varied aspect ratios fills the remaining hero space. Each tile is a labelled placeholder with an uppercase meta caption naming its category. Captions repeat across the collage in this order of first appearance: Animal texture, Animals, Nature, Objects, Spaces, Food, Textures, Sports, Transport — twenty-three captioned tiles in total across the desktop and mobile variants.
- Tiles have square corners, chalk backing, and no border; captions sit under or over the tile edge in 10px to 12px letterspaced uppercase ink-faint text.
- A separate mobile hero replaces the collage below 768px: relative, overflow hidden, 30px top padding and 18px bottom padding, headline first, then a reduced tile set. The desktop hero is hidden on mobile and the mobile hero is hidden on desktop; they are distinct blocks, not one reflowing grid.
- The whole page, hero included, performs the page entrance of §8A row 2 on load — except the home variant, where the entrance animation is explicitly disabled so the intro overlay is the only opening motion. Replicate that: no double entrance.

## §5 Value proposition and latest drop

- Two-column section, equal columns on desktop with 40px gap, minimum height 100dvh, top margin 120px, items aligned to the start. Left column: heading "Generated in house. Curated with intent." at display size, then the line "Download and use anywhere. Commercial rights included."
- Right column: three stacked features, each with an 18px heading and body text. "Downloads built in" — the Personal plan includes fifty downloads a month and the Pro plan up to five hundred downloads a month. "Limited collections, released in drops" — new drops land regularly and Pro and Enterprise members see each drop first. "Rights included" — full commercial usage rights, ready for real client work.
- Under the features, the latest-drop block: mono-style label "Latest:" then "Drop 013, released Thursday 12 March" at display-adjacent size, and a filled ink control "unlock access" in lowercase. The drop number and date are fictional; keep the format of a three-digit number and a weekday date.
- Every block in this section carries the reveal behaviour of §8A row 3.

## §6 Use cases carousel

- Section minimum height 100dvh on desktop, top rule in rule-strong at 0.5px. Heading row: "Use cases" at display size on the left; a counter "01 / 05" in meta text and two arrow buttons, previous and next, on the right.
- Five slides, one visible at a time on desktop. Each slide: a large image placeholder tile, an 18px title and body text. In order: "Branding and identity" — build mood, direction and visual language for brands that need clarity from the start. "Pitch decks and presentations" — elevate ideas with visuals that make concepts easier to communicate and sell. "UI and product design" — set tone and atmosphere for digital products, interfaces and creative systems. "Social content" — create consistent, high-quality visuals for campaigns, posts and digital storytelling. "Concept development" — gather references and moodboards that turn early ideas into a clear creative direction.
- The counter updates with the slide, formatted with leading zeros. Arrows are plain text glyphs in bordered square buttons; there are no dots, no autoplay and no drag gesture recorded — implement buttons and keyboard arrows only, and mark slide transition timing as not recorded with a 300ms ease-out crossfade fallback (§8A row 7).
- On mobile the carousel becomes a stacked list of the same five blocks in the same order.

## §7 Categories index

- Heading "Categories" at display size, then a grid of category rows or cards, each showing the category name at 18px and its image count in ink-faint meta text. Eleven categories, in order: Food, one hundred and ninety-three images; Spaces, four hundred and eighty-four; Animals, one hundred and eighty-five; Objects, seven hundred and thirty-five; Nature, four hundred and thirty-four; Editorial, seven hundred and seventeen; Textures, two hundred and eight; Gradients, one hundred and thirty-four; Animal texture, one hundred and sixty-eight; Transport, two hundred and four; Sports, six hundred and twenty-four. Write the counts as numerals in the build; they are spelled out here only to keep this specification unambiguous.
- Each category carries a small placeholder tile; on hover the tile scales very slightly under the 300ms or 500ms duration utilities measured in the stylesheet (§8A row 6). Rows are separated by hairlines in #e6e5e5 and the whole block carries the reveal behaviour.
- Category tiles beyond the sixth are hidden on mobile by a structural rule, keeping the phone list short.

## §8A Motion Table

Source labels: [rendered] means recorded by rendered-motion capture; [CSS] means measured in the stylesheet; [script] means a literal read from the script bundles. Capture status: rendered capture succeeded on the first attempt with ninety-six animation events, confirming rows 1, 2 and 3 exactly, including the four-step delay cycle. One reconciliation note: the capture reported the easing of the three keyframe animations as linear, while the stylesheet specifies cubic-bezier(0.22, 1, 0.36, 1) and ease-out for them; durations agree in both sources, so this specification follows the stylesheet easing and the captured duration. The reveal system is disabled entirely at viewport widths of 767px and below, and under reduced motion, by an explicit script check — on phones the content is simply present.

| # | Element and trigger | Property, from → to | Duration | Delay / stagger | Easing | Source | Reduced-motion fallback |
|---|---|---|---|---|---|---|---|
| 1 | Intro overlay and wordmark, first load | mark opacity 0 → 1 by 32% of timeline; overlay opacity 1 → 0 with visibility hidden between 58% and 97% | 1600ms both | 0ms | mark ease-out; overlay cubic-bezier(0.22, 1, 0.36, 1) | [rendered] + [CSS] | overlay display none |
| 2 | Page container entrance, route load (disabled on home variant) | opacity 0.72 → 1, translateY(5px) → 0 | 420ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | [rendered] + [CSS] | no entrance |
| 3 | Reveal blocks, intersection at threshold 0.12 with root margin 0px 0px -7% 0px, once each | opacity 0 → 1; transform translateY(18px) scale(0.985) → translateY(0) scale(1) | opacity 720ms; transform 820ms | index modulo 4 × 55ms, giving 0ms, 55ms, 110ms, 165ms cycle | cubic-bezier(0.22, 1, 0.36, 1) both | [rendered] + [CSS] + [script] | reveals disabled, content visible; also disabled ≤767px |
| 4 | Toast notification, on appearance | opacity 0 → 1, translateY(8px) → 0 | 200ms | 0ms | ease-out | [CSS] | toast appears instantly |
| 5 | Membership transition overlay and progress bar, plan change | overlay opacity 0 → 1, 180ms ease-out; bar translateX(-110%) → translateX(310%), 1150ms ease-in-out, infinite | 180ms / 1150ms | 0ms | as listed | [CSS] | static overlay, no bar motion |
| 6 | Interactive defaults: buttons, links, tiles | colour, background, opacity, transform per utility; base 150ms, tile hover 300ms, large tile hover 500ms | 150ms / 300ms / 500ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1); ease-out utility cubic-bezier(0, 0, 0.2, 1) | [CSS] | instant state change |
| 7 | Use-case carousel slide change | crossfade between slides | not recorded — fallback 300ms | 0ms | fallback ease-out | not recorded | instant swap |
| 8 | Menu panel and credits panel open / close | not recorded — fallback opacity and translateY(8px) | fallback 240ms | 0ms | fallback cubic-bezier(0.22, 1, 0.36, 1) | not recorded | instant toggle |

Not recorded, and therefore not to be invented: carousel slide transition timing and direction; menu and credits panel animation; any hover motion on hero tiles beyond the duration utilities; parallax or scroll-linked movement of the collage (none exists in the stylesheet and none was captured); cursor effects. Thirty-nine reveal blocks exist on the page; the delay cycle is assigned by document order index modulo four, not by visual grouping, which is why captured delays repeat 0, 55, 110, 165 down the page.

## §9 Closing statement

- Centred section, minimum height 439px on mobile, vertical padding clamp(160px, 11.0714vw + 0.5514px, 284px) on desktop, horizontal padding equal to the gutter, text centred, column flex with centred items.
- Heading "Curated. Limited. Yours." at display size, one line of body text "Downloads included and full commercial rights on every plan.", and the filled ink control "unlock access" in lowercase, same as §5.
- Nothing else: no logos, no testimonials, no countdown.

## §10 Footer and credits

- Footer with top and bottom rules in rule-strong on desktop, overflow clipped horizontally, paper background.
- Column groups with meta-text headings. Information: About Us, Contact. Platform: Pricing, Explore, Drops, Free resources, FAQs, Terms of Service, Privacy Policy, License, Cookie settings. Connect: a single line inviting questions, with the address written mid-sentence — for example "Write to hello@dropframe.example for licensing questions" — keeping the address away from the end of the sentence.
- Newsletter block: heading "Newsletter", copy "Subscribe for updates and to hear about new drops and launches.", an email field with placeholder "Email address", a Subscribe button, and small print stating that subscribing agrees to email updates and the privacy policy, with unsubscribing possible at any time.
- Bottom row: "© 2026 Dropframe" on the left; on the right, "Credits: Studio Offcut × Pressroom" as a button that opens the credits panel.
- Credits panel: a full overlay sheet with a Close button, a definition list — Category: Platform; Year: 2026; Design and curation: Studio Offcut; Build, operation and performance: Pressroom; Rights: Cleared — and the closing line "Made together." Panel animation is not recorded; use the §8A row 8 fallback.
- The footer content is duplicated in the markup for desktop and mobile variants; in your build, one responsive footer is enough as long as every link above appears once per variant.

## Responsive

- Breakpoints measured in the stylesheet: 640px, 768px, 1024px, 1280px, 1536px, 1920px and 2200px in rem terms, plus explicit 767px and 1439px rules. The decisive breakpoint is 768px.
- Below 768px: the mobile hero replaces the desktop collage; the value proposition stacks to one column with the 120px top margin removed; the carousel becomes a stacked list; category tiles beyond the sixth are hidden; the closing section is 439px minimum height with no vertical padding; footer rules drop to hairlines and columns stack; gutter becomes 10px.
- The reveal system never arms below 768px, so no content waits hidden on a phone. Rendered capture at 390px wide measured no horizontal overflow and a total page height of 4275px; the headline element measured there belongs to the hidden desktop variant, so judge mobile type by the mobile hero block, not by that number.
- Between 768px and 1439px the hero headline uses its tighter clamp and 10.6em column; above 1920px and 2200px the gutter and type clamps reach their ceilings and the layout simply gains margin.

## What does not exist

- No search field in the header, no filters on the homepage, no image detail view.
- No pricing table on this page; plans are named only inside the downloads feature.
- No testimonials, logos, statistics band, blog cards or social proof.
- No autoplay carousel, no marquee, no parallax, no cursor follower, no scroll progress bar.
- No dark mode toggle; the page is paper white throughout.
- No cookie banner in the initial viewport; the cookie settings link lives in the footer only.
- No video anywhere on the page; every visual is a still tile.

## Build

- One self-contained page: intro overlay, sticky header, main with sections §4 to §9, footer and credits panel. Use CSS custom properties for the §1 palette, type clamps and spacing clamps so the fluid scale matches at every width.
- Implement motion with plain CSS keyframes and transitions plus one small script: the intro timeline is pure CSS; the reveal system is an IntersectionObserver with threshold 0.12 and root margin 0px 0px -7% 0px, assigning each reveal block a delay of index modulo four times 55ms, arming only above 767px and only when reduced motion is not preferred, and unobserving each block after it fires. No animation library is needed; if one is preferred, any free library that can reproduce the exact durations and cubic-bezier(0.22, 1, 0.36, 1) curve is acceptable, but native CSS plus the observer is the faithful route.
- All tiles are labelled placeholder panels with category captions; counts, plan allowances and the drop number are the fictional values in §5 and §7.
- Honour the capture status note in the Rules: rows 1 to 3 are rendered fact, rows 4 to 6 are measured stylesheet values, rows 7 and 8 use their stated fallbacks, and the not-recorded list in §8A stays unimplemented rather than embellished.

## Verify

- On first load the wordmark fades in over the gradient overlay, the overlay holds, then leaves, all inside 1600ms, and the page is scrollable afterwards; reloading in the same session does not replay it.
- Scrolling the desktop page fires reveal blocks once each, opacity finishing at 720ms and transform at 820ms, with delays cycling 0ms, 55ms, 110ms, 165ms down the document.
- At 390px wide there is no horizontal scrollbar, the mobile hero shows instead of the collage, reveals never hide content, and category tiles stop after the sixth.
- The use-case counter reads 01 / 05 initially and updates with the arrow buttons; keyboard arrows work when the carousel has focus.
- With reduced motion enabled there is no intro overlay, no page entrance and no reveal travel; content is present immediately.
- Search the finished page source: the fictional email appears only mid-sentence, there are no currency symbols, no telephone numbers, no photographs of people, and no brand name other than Dropframe, Studio Offcut and Pressroom.
