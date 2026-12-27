---
title: Quorvane — Where Autonomous Agents Settle
sourceUrl: https://www.sui.io/
siteType: Tech & SaaS
author: agot
tags: autonomous-agents, dark-infrastructure, video-hero, mono-labels, blue-accent
---

# Quorvane — Where Autonomous Agents Settle

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Quorvane, a fictional infrastructure platform on which autonomous software agents transact under rules that travel with every asset. You work like an editor of a technical annual report: near-black fields, paper-white fields, one saturated blue, hairline rules, mono-spaced micro-labels, and very large grotesque headlines with tight tracking. Motion is restrained and mechanical — short colour and transform transitions, a scrolling partner marquee, progress lines that advance as sections pass, and hover states that invert dark cards. You do not invent decorative effects, gradients, glows, or rounded consumer-app chrome that this specification does not name.

## Goal

Build one self-contained page that presents Quorvane in this order: a fixed transparent header over a full-viewport video hero, a partner-logo marquee, an argument section stating that rules must travel with value, a five-item capability index, a layered stack diagram section, a two-column audience split for businesses and for autonomous systems, an industry transformation grid of three large cards, a get-started section with four entry cards, a stay-in-the-loop editorial block with three featured stories and one large statistic, and a dense multi-column footer with a newsletter field. The page must read as infrastructure, not as a consumer product: precise, dark, blue-accented, and confident at very large type sizes.

## Rules

- Use only fictional names, fictional partner companies, fictional products, fictional statistics phrased in words, and labelled placeholder media. Never use a real company name, a real protocol name, a real programming-language name presented as a brand, a real email address, or a real telephone number.
- Every image and video is a placeholder element with a visible label such as "Placeholder — hero motion visual" so the page is complete without external assets. If real media is wired in later, keep the same boxes, crops, and timings.
- Do not add a cookie banner, a chat widget, a pricing table, a testimonial carousel, star ratings, or app-store badges. None of those exist in this design.
- Do not add currency symbols or amounts written with digits anywhere, including the statistic block. Write the one large statistic in words, for example "three hundred and eighty million in total value locked", or present it as a labelled placeholder figure in words.
- Motion values in section 8A are measured values, not suggestions. Implement them exactly, including delays. Rows labelled CDP-rendered were observed running in a rendered capture at 1920 by 1000; rows labelled CSS-measured or JS-literal were read from the shipped stylesheet or scripts and were not all triggered during capture, so implement the declaration faithfully without claiming it was seen running.
- Respect `prefers-reduced-motion: reduce`: the reference stylesheet carries only a minimal reduced-motion block, so under that setting remove transforms, stop the marquee, pause the hero visual, and set every transition duration to 1ms. This is an accessibility addition, labelled as such.
- Keep the page usable with JavaScript disabled: headlines must end visible, cards must be readable without hover, and the footer index must be plain links.
- Contact and newsletter addresses use the reserved example domain in running text, for example write to hello@quorvane.example for access, and never end a sentence with that address.

# Replica Specification

## §1 Palette and type

### Palette

Measured colours, in order of frequency in the stylesheet:

- Paper white `#ffffff` — light section background, text on dark sections, and the hero field behind the video.
- Pure black `#000000` — the stay-in-the-loop section background, the captured body background, and video letterboxing.
- Primary blue `#298dff` — the single saturated accent: primary buttons, the alert icon block, blue links, and selected states. Reserve it for action and emphasis; never use it as a section background except for small blocks.
- Near-black panel `#131518` — dark cards, industry grid items, social blocks, and footer-adjacent panels on black.
- Panel edge grey `#343940` — borders, dashed dividers, arrow chips, and hover backgrounds on dark cards.
- Raised panel `#222529` — secondary dark cards and slider items.
- Mid grey text `#6c7584` — body text on light sections and the captured body colour; also the resting background of footer social blocks.
- Secondary grey `#4b515b` and `#67707e` — supporting text and icon fills.
- Muted label grey `#89919f` — dropdown descriptions and small annotations on dark.
- Pale grey `#a1a7b2`, `#c2c6cd`, and `#e0e2e6` — marquee item borders, light card backgrounds, and hairlines on white.
- Wash grey `#f4f5f7` and `#f7f7f8` — alternating light section washes.
- Signal orange `#ff6c3d` — a rare secondary accent, used at most twice on the whole page, for example one small status marker. Do not spread it across buttons.
- Bright blue `#4da2ff` and `#5ca9ff` — hover and focus variants of the primary blue only.
- Deep navy `#030f1c` — text on blue blocks and the darkest gradient stop inside placeholder media.

No gradients are used for section backgrounds. Theme inversion is binary: a section is either near-black ink on paper white or paper white on near-black, with blue reserved for action. Translucency appears only as white at reduced opacity over dark media and black at reduced opacity over light media.

### Type

Two families carry everything. A grotesque sans in regular and medium weights carries headlines and body copy; a mono-spaced companion in regular and medium carries micro-labels, navigation descriptions, footer links, index numbers, and eyebrow labels. In the reference these are licensed faces; substitute a free grotesque such as Inter or Archivo for the sans and a free mono such as IBM Plex Mono or Space Mono for the mono, keeping the same sizes and tracking.

- Hero headline: grotesque, weight 400 to 500, letter-spacing about minus 0.04em, line-height 1.0 to 1.1. In the rendered capture at 1920 by 1000 the visible hero headline computed to 120px; a second, larger instance of the same headline in the markup computed to about 235px and belongs to a scaled or duplicated hero layer, so build one visible headline at 120px on wide screens and scale it fluidly below that.
- Section headlines: grotesque, 40px to 64px on desktop, letter-spacing minus 0.04em, line-height 1.1.
- Card titles: grotesque, 18px to 24px, letter-spacing about minus 0.01em, line-height 1.3.
- Body copy: grotesque, 16px to 18px, line-height 1.4 to 1.5, colour `#6c7584` on light and `#a1a7b2` on dark.
- Mono micro-labels: 12px to 14px, weight 500, letter-spacing about minus 0.00375em to 0, often followed by a slash, for example "Stack/" or "Solutions/".
- Footer links: mono, 13px, weight 500, letter-spacing minus 0.065em, with a small arrow glyph that shares the link colour transition.
- Eyebrow and index numbers: mono, 12px, uppercase where the label is a category, never letterspaced wide; this design keeps tracking tight even on labels.

Base font size on the body is 14px with 20px line-height in the underlying framework layer, and component sizes are expressed in em relative to that base; when you rebuild, use px equivalents from the values above so the proportions hold at 1920px wide.

## §2 Fixed header and mega-menu

The header is fixed to the top of the viewport, full width, transparent over the hero, with the highest stacking order on the page. Left: the Quorvane wordmark as plain text with a small square mark, linking home. Centre and right: five top-level items — Stack, Solutions, Network, Build, and Get started — each opening a mega-menu panel on hover or focus on desktop. A primary blue button at the far right carries the label "Get started" in white.

Each mega-menu panel is a dark near-black `#131518` sheet with grouped columns. Every group begins with a mono category label ending in a slash, for example "Finance/", "Data/", "Identity/", "Industries/", "Core Capabilities/", "Build with AI/", "Core Tooling/", "Launch/", and "Get involved/". Under each label, link blocks stack vertically: a 16px white link title, a 12px description in `#89919f` beneath it, and a small external-link arrow at the top right of the block where the destination leaves the page. Invent fictional product names for the stack items, for example a programmable liquidity layer, a native collateral bridge, an encryption service with access control, a verifiable off-chain compute service, a trusted data layer, and an on-chain naming service; give each a one-line fictional description. The Get started panel is wider and holds four large entry cards — Start building, Start coding, Start earning, Start connecting — each with a title and a two-line description, plus a newsletter row with an email field and a blue submit button.

Header link colour transitions run 300ms; dropdown link descriptions transition colour in 100ms with `cubic-bezier(0.215, 0.61, 0.355, 1)`; dropdown link blocks transition colour in 300ms with `cubic-bezier(0.25, 0.46, 0.45, 0.94)` and background colour in 300ms with `cubic-bezier(0.215, 0.61, 0.355, 1)`. The blue toggle block transitions background colour in 200ms with `cubic-bezier(0.645, 0.045, 0.355, 1)`. These are CSS-measured values; the mega-menu open and close movement itself is script-driven and was not triggered in capture, so open panels with a simple opacity and 8px rise over 300ms and label that choice as an approximation in a code comment, not as a measured value.

On narrow screens the header collapses to wordmark, a single Get started button, and a menu button that opens a full-height dark sheet listing the same groups as an accordion. The mobile menu in the reference reuses the same link-block pattern with 300ms colour and background transitions.

## §3 Video hero

The hero fills the first viewport: a full-bleed motion visual at 1920 by 1000 in the capture, with the headline set over or directly beneath it on a white field and 8em of bottom padding before the next section. The reference ships four video elements: a desktop hero visual with two source formats, a mobile hero visual with two source formats, and two smaller square visuals lower on the page at about 377 by 373. In capture every video was paused with no data loaded, so treat all of them as labelled placeholder boxes with a poster area; do not claim autoplay behaviour beyond this: the hero visual is intended to loop silently behind or beside the headline, and under reduced motion it must show a still poster.

Headline copy, fictionalised but keeping the shape: "Where agents transact" as the single huge line, with the supporting line "Quorvane is the infrastructure for trusted autonomous execution" beneath it in 20px to 24px grotesque. Two actions sit under the supporting line: a blue primary button "Go to docs" and a dark or outlined secondary button "Get a wallet". A small announcement pill above the headline reads "Quorvane is going post-quantum" with a right arrow; keep it mono, 13px, on a pale grey chip.

Layout: headline left-aligned with generous left padding of about 20px on desktop widening to 48px on very wide screens, vertical rhythm in 8px multiples, and the video occupying the full width with no rounded corners. The hero section background is white `#ffffff`; the dark page body behind it is black, so overscroll shows black.

## §4 Partner marquee

Directly under the hero, a white section holds a centred heading at about 27px, letter-spacing minus 0.04em: "The most innovative companies build on Quorvane". Beneath it, a horizontal marquee of partner wordmarks scrolls continuously. Each item is a bordered cell with a 1px border in `#c2c6cd`, horizontal margins of 2.5em, generous side padding that varies per logo width, and the fictional partner name set as text or a labelled placeholder box reading "Placeholder — partner wordmark". Invent at least twelve fictional partner names across finance, gaming, and infrastructure; never use a real company name.

Marquee items transition filter in 200ms ease-in-out, resting slightly muted and reaching full contrast on hover. The marquee movement itself is script-driven: the shipped scripts register a full animation toolkit including scroll triggers, text splitting, custom easing, inertia, observer, drag, and shape morphing, plus a smooth-scroll library, and an inline script animates a track element. No marquee duration literal was recovered from the scripts, so run the track as a seamless linear loop translating minus 50 percent over 40000ms, pause on hover, and label that duration as an approximation in a code comment. Under reduced motion, stop the track and let the row scroll horizontally by hand.

## §5 Argument and capability index

A white section opens with the headline "The economy, rebuilt for autonomous participants" at 48px to 64px, followed by a paragraph at 18px in `#6c7584`: money and work are being handed to agents; when every action cannot be watched, the rules have to watch; on Quorvane the rules travel with the money and hold at machine speed, for people and agents alike; do not trust the agent, trust the rules. A bracketed arrow link "[ → ]" in mono follows the paragraph.

Beneath, a capability index lists five rows, each a hairline-ruled row with a mono index number, a title at 20px to 24px, and a short line of supporting copy: policy-enforced assets; all-or-nothing settlement; controlled visibility; always-on security; performance without compromise. A lead-in label reads "Quorvane is" in mono above the first row. Rows are dark text on white; on hover a row background washes to `#f4f5f7` over 200ms. A thin progress line runs beside or beneath the active row: the progress element transitions all properties in 300ms with the default ease, and in the rendered capture its transform transition fired repeatedly while scrolling, which is the clearest scroll-linked motion on the page. Implement it as a 2px blue line whose scaleX or translate advances with section scroll progress, 300ms ease, transform-origin at the left.

## §6 Stack layers

A dark section on black presents "The stack autonomous systems run on" as the headline in white. Below it, a layered diagram lists six strata as stacked dark panels in `#131518` with `#343940` hairlines, each row holding a mono layer label, a title, and a one-line description: persistent data; protected compute, verified on-chain; verifiable agent identity; policy-enforced execution; controlled access to encrypted data; programmable liquidity. The Quorvane name sits as the spine label of the diagram. Two square placeholder visuals at about 377 by 373 accompany the diagram, labelled "Placeholder — stack visual". Panels transition all properties in 300ms; on hover a panel border lightens toward `#4b515b` and its title turns white. Where a panel is a link, an arrow chip in `#343940` at 26px square holds a white arrow and transitions background colour in 200ms with `cubic-bezier(0.645, 0.045, 0.355, 1)`.

## §7 Audience split and industry grid

Two side-by-side columns on white: "For businesses" with four statements — settle multi-step transactions without manual reconciliation; attach policy to assets so rules hold wherever value moves; move capital directly from settlement into liquidity and yield; coordinate treasury, collateral, and compliance on shared infrastructure. "For autonomous systems" with four statements — operate autonomously, constrained by rules; act only within the policy attached to each asset; settle complete workflows, never partial ones; see only the data they are authorised to access. Each statement is a row with a small square marker and 18px text. A link beneath reads "Discover the Quorvane stack".

The industry section follows on black with a three-line display headline: "Industry / transformation / powered by Quorvane", set very large with each phrase on its own line. Beneath, a grid of three large dark cards in `#131518`, gaps of 16px, each card padded 16px, holding a grey icon block at 48px square, a title, a lead sentence, three checkmarked statements, and an explore link. Card one: agents and automation — agents transact under policy, not supervision; coordinate financial workflows autonomously; settle in full, never in part; access only authorised information. Card two: capital markets — control from issuance through settlement; run treasury and collateral on shared infrastructure; settle assets and payments together; set visibility by participant and role. Card three: decentralised finance — financial strategies that execute atomically; access programmable liquidity; compose strategies across protocols; connect assets and liquidity across platforms.

These industry cards carry the second confirmed rendered motion: transition all properties in 200ms with the default ease, and in capture their transform transition fired during scrolling and hovering. On hover the card background lifts from `#131518` to `#343940` and text turns white; on narrow screens the hover background stays `#131518` and only the text colour changes. Implement exactly that.

## §8 Get started, editorial loop, and footer

A white get-started section repeats the four entry cards — Start building, Start coding, Start earning, Start connecting — as a four-column grid of pale cards in `#e0e2e6`, each with a title, two lines of copy, and an arrow. These cards transition colour in 200ms with `cubic-bezier(0.645, 0.045, 0.355, 1)` and background colour in 200ms ease-in-out. Copy, fictionalised: build, launch, and scale your product with the right resources and support; get started with the platform language for programmable assets; get a wallet, claim test tokens, and explore top applications; join a global community of builders and collaborators.

The stay-in-the-loop section is black with 11.5em of vertical padding, a huge headline "Stay in the loop", and the line "Events, blogs, press, videos, podcasts, and livestreams — all in one place". A blue alert icon block at 90px square anchors the section. Three featured story cards follow with placeholder media, mono category labels, and titles in the shape of an explainer video about the full stack, unlocking the platform with the right wallet, and reimagining a reserve asset role in decentralised finance; keep every title fictional. One statistic block states total value locked in words with no digits and no currency symbol. A community link row closes the section.

The footer is dark, padded 36px top and bottom, with six link columns headed by mono labels ending in a slash: Stack/, Solutions/, Network/, Build/, Learn/, About/. Each column lists eight to ten mono links at 13px with small arrow glyphs; link text transitions colour in 300ms and the arrow shares the transition. A newsletter block holds an email field, a blue submit button transitioning background colour in 200ms, and success and error messages in 14px. Social blocks are 32px squares in `#6c7584` transitioning background colour and colour in 200ms with `cubic-bezier(0.645, 0.045, 0.355, 1)`. The legal line reads "Copyright 2026 Quorvane Foundation. All rights reserved" in 13px grey. Write to hello@quorvane.example for foundation enquiries, placed mid-sentence.

## §8A Motion Table

Trust order: CDP-rendered values first, then CSS-measured declarations, then JS literals. The capture ran at 1920 by 1000 with scrolling and hovering; it recorded six genuine animation events in the cleanest pass and ten in an earlier pass, all of them CSS transitions on the progress line and the industry cards. No consent, loader, spinner, or skeleton artefact is counted. The hero videos were paused with no data in capture, so video playback timing is unmeasured and the placeholder treatment in section 3 governs.

| # | Trigger | Element / property | From → to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Scroll through argument section | Progress line, transform | scaleX 0 → 1, origin left | 300ms, delay 0 | ease | Advances with section scroll progress; fired repeatedly while scrolling | CSS transition; free alternative is the same CSS with a scroll listener | Line shown full, no transition | CDP-rendered |
| 2 | Scroll into view and hover | Industry grid card, all properties (transform observed) | background `#131518` → `#343940`, text to white | 200ms, delay 0 | ease | Fired during scroll and hover in capture | CSS transition | Colour change instant at 1ms | CDP-rendered |
| 3 | Hover | Header dropdown description, colour | `#89919f` → white | 100ms, delay 0 | cubic-bezier(0.215, 0.61, 0.355, 1) | None | CSS transition | 1ms | CSS-measured, untriggered |
| 4 | Hover | Dropdown link block, colour and background | transparent → `#222529`, text to white | 300ms colour, 300ms background, delay 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) colour; cubic-bezier(0.215, 0.61, 0.355, 1) background | None | CSS transition | 1ms | CSS-measured, untriggered |
| 5 | Hover | Blue toggle and primary button, background colour | `#298dff` → `#4da2ff` | 200ms, delay 0 | cubic-bezier(0.645, 0.045, 0.355, 1) | None | CSS transition | 1ms | CSS-measured, untriggered |
| 6 | Hover | Footer link text and arrow, colour | grey → white | 300ms, delay 0 | ease (default) | None | CSS transition | 1ms | CSS-measured, untriggered |
| 7 | Hover | Footer social block, background and colour | `#6c7584` → `#343940`, glyph to white | 200ms both, delay 0 | cubic-bezier(0.645, 0.045, 0.355, 1) | None | CSS transition | 1ms | CSS-measured, untriggered |
| 8 | Hover | Marquee item, filter | muted → full contrast | 200ms, delay 0 | ease-in-out | Track loops continuously; pause on hover | Script track animation; free alternative is CSS keyframes translating minus 50 percent | Track stopped, manual horizontal scroll | CSS-measured for filter; loop duration approximated |
| 9 | Hover | Get-started pale card, colour and background | `#e0e2e6` → white, text to black | 200ms both, delay 0 | cubic-bezier(0.645, 0.045, 0.355, 1) colour; ease-in-out background | None | CSS transition | 1ms | CSS-measured, untriggered |
| 10 | Hover | Arrow chip, background colour | `#343940` → `#298dff` | 200ms, delay 0 | cubic-bezier(0.645, 0.045, 0.355, 1) | None | CSS transition | 1ms | CSS-measured, untriggered |
| 11 | Hover | Blue text link, colour | `#298dff` → `#5ca9ff` | 300ms, delay 0 | cubic-bezier(0.645, 0.045, 0.355, 1) | None | CSS transition | 1ms | CSS-measured, untriggered |
| 12 | Hover | Stack panel and social link blocks, all properties | border `#343940` → `#4b515b` | 300ms, delay 0 | ease (default) | None | CSS transition | 1ms | CSS-measured, untriggered |
| 13 | Page scroll | Whole page, smooth scrolling | native jump → eased glide | library default, unmeasured | library default | Smooth-scroll library registered in scripts; no literal recovered | Smooth-scroll library; free alternative is native scrolling with `scroll-behavior: smooth` | Native scrolling | JS-literal presence only |
| 14 | Section entry | Headlines and cards, script-driven reveal | opacity 0 and rise → visible | unmeasured; use 600ms with 80ms stagger as a labelled approximation | cubic-bezier(0.16, 1, 0.3, 1) appears in the stylesheet for reveal-style transitions | Scroll-triggered in the reference toolkit | Animation toolkit with scroll triggers and text splitting; free alternative is IntersectionObserver plus CSS transitions | Elements visible immediately | JS-literal presence; timing approximated |

Stylesheet census behind this table: about two hundred transition declarations, durations concentrated at 200ms and 300ms with smaller groups at 100ms, 150ms, 375ms, 400ms, and 450ms; the dominant easing is `cubic-bezier(0.645, 0.045, 0.355, 1)`, followed by `cubic-bezier(0.455, 0.03, 0.515, 0.955)`, `cubic-bezier(0.215, 0.61, 0.355, 1)`, and `cubic-bezier(0, 0.4, 0.25, 1)`. Only two keyframe animations ship in the stylesheet — a spinner rotation at 800ms linear infinite and a dots pulse — and both belong to framework or form states, not to page choreography, so do not build page motion from them. Multi-part transitions such as colour plus background at the same duration are single declarations with two properties, not a duration plus a delay.

## Responsive

Breakpoints in the stylesheet cluster at 991px, 767px, and 479px, with additional rules at 1280px and 1920px for very wide screens and a hover-none rule above 769px. At 390 by 844 the captured page showed no horizontal overflow, although the mobile pass did not finish loading its headline, so mobile type sizes here come from the media queries rather than a completed mobile render; treat them as CSS-measured.

- At or below 991px: the header collapses to the menu-button pattern, the industry grid and get-started grid drop to two columns, the audience split stacks, and section headlines step down to about 40px.
- At or below 767px: grids drop to one column, hero headline steps to about 56px, the mobile hero visual replaces the desktop visual, marquee items keep their borders with tighter margins, and the footer columns wrap to two per row.
- At or below 479px: hero headline about 44px, card padding tightens from 16px to 12px, the stay-in-the-loop vertical padding halves, and footer columns stack singly.
- Touch devices: hover inversions must not hide content; industry cards keep their dark background and only text colour changes, matching the narrow-screen rule already noted.

## What does not exist

No pricing, no plans, no checkout, no cart, no account dashboard, no login form beyond a wallet action label, no testimonial quotes with named people, no star ratings, no cookie banner in this specification, no chat widget, no search field, no language switcher in the visible header, no light-or-dark theme toggle, and no rounded pill cards. The statistic is words only. Partner names, product names, story titles, and the foundation name are fictional. If a component is not named in sections 2 to 8, do not add it.

## Build

Build a single self-contained page with semantic landmarks: header, main with one section per numbered block, and footer. Use CSS custom properties for the palette in section 1, fluid type with clamp between the mobile and desktop sizes given, and CSS transitions for every row of the motion table. Use IntersectionObserver for the progress line and any reveal approximation; a free animation library may be used for the marquee track and reveals, but the page must remain complete if that library fails to load. Placeholder media are labelled boxes with the exact aspect ratios named: hero 1920 by 1000, square stack visuals 377 by 373, story cards 16 by 10. All interactive elements are real links or buttons with visible focus states in primary blue. The mega-menu opens on hover and on keyboard focus, closes on escape, and never traps focus. The newsletter form validates an email shape locally and shows the success or error line without sending anything.

## Verify

Check the finished page against this list before calling it done. Header fixed and transparent over the hero, five menu items, blue Get started button. Hero headline at 120px on a 1920px-wide viewport, placeholder visual filling the first viewport, two actions beneath. Marquee heading centred, bordered partner cells, loop pausing on hover. Argument section with five capability rows and a blue progress line advancing on scroll over 300ms. Stack section with six dark strata and two square placeholders. Audience split with four statements per column. Industry grid with three dark cards inverting on hover over 200ms. Get-started grid with four pale cards. Stay-in-the-loop black section with three story cards and a statistic written in words with no digits and no currency symbol. Footer with six slash-labelled columns, newsletter field, social squares, and legal line. At 390px wide there is no horizontal overflow, grids stack, and the mobile hero placeholder shows. With reduced motion enabled, the marquee stops, transforms are removed, and every transition completes in 1ms. Search the page text to confirm no real company or product name appears, no currency symbol appears, and the only email address uses the example domain mid-sentence.
