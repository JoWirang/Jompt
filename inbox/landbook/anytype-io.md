---
title: Northvault — A Calm Home for Shared Work
sourceUrl: https://anytype.io/
siteType: Tech & SaaS
author: tole
tags: privacy, local-first, collaboration, workspace, saas
---

# Northvault — A Calm Home for Shared Work

## Role

You are a senior front-end engineer and product designer building a single-page marketing site for Northvault, a fictional local-first workspace where small teams keep notes, projects, and shared knowledge on their own devices first and sync directly with each other. Build the page as one self-contained, production-quality front-end deliverable with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for scroll reveals, a menu overlay, tabs, and simple carousels. No build step, no framework, and no external asset dependencies are required: every visual that would normally be a screenshot, illustration, icon set, or video is rendered as a clearly labelled placeholder box built from CSS shapes, borders, and text labels.

The design character to reproduce is austere and confident: mostly pure black and pure white, hairline grey rules dividing everything into a visible grid, very large light-weight display type with tight tracking, small quiet body copy, and occasional soft pastel gradient washes that glow up from the bottom edge of otherwise white sections. Nothing is decorated for its own sake. Cards are flat rectangles separated by 1px borders rather than floating shadows, corners are barely rounded, and the only saturated colour moments are the pastel gradients and a few small accent words. Motion is slow and gentle: content fades in over a full second as it enters the viewport, hovers respond in a quick 150ms, and carousels glide over 700ms.

## Goal

Produce a homepage that convinces a privacy-conscious team lead, within one scroll, that their shared workspace can be private by architecture rather than by policy, usable with no connection at all, and still pleasant enough for everyday creative work. The page must, in order: state the promise in one huge headline; support it with three short pillars; walk through three numbered guarantees (privacy, access, trust) in alternating editorial layouts with pastel gradient glows; show the creation tools (editor, collections, templates, widgets) as a tabbed showcase; show the same objects in table, board, and gallery views; argue speed with three short columns; and close with a second huge headline, a download call to action, and a dense sitemap footer. A visitor should be able to reach the download action from the header, the closing section, and the footer without hunting.

All copy, names, and claims in this specification are fictional and must be used as written or paraphrased in the same spirit. Do not substitute real product names, real company names, real testimonials, or real pricing. Every link points to a fictional `.example` address. Media placeholders must stay labelled as placeholders; do not hotlink stock imagery and do not invent a logo mark beyond a simple text wordmark.

## Rules

- One page only. Header, hero, pillars, three numbered guarantee sections, a compose showcase, an objects/views section, a speed section, a closing call to action, and a footer. No additional marketing pages, blog index, pricing table, or sign-up form.
- Fictional everything: the brand is Northvault, links use `https://northvault.example/...` paths, and no real brand, domain, logo, person, or price appears anywhere in the build.
- No cookie banner, no consent dialog, no newsletter popup, no chat widget, no exit-intent overlay, and no autoplaying sound. The only overlay is the navigation menu opened deliberately from the header.
- Media is placeholder boxes only: bordered rectangles with a centred label such as `[Product screenshot placeholder]` and, where useful, simple CSS-drawn inner shapes (rows, dots, columns) suggesting the interface. No external images, no icon fonts, no emoji as icons; draw arrows and glyphs with inline SVG strokes or CSS.
- Hairlines do the structural work. Adjacent cells share 1px borders; do not add drop shadows to cards, do not float panels over the page background, and keep corner radius at 6px or less except for fully round small buttons and circles.
- Colour discipline: black, white, and greys carry the page. Pastel gradients appear only as soft washes rising from section bottoms or behind the numbered guarantee artwork. Accent colour is limited to a few small words and tiny status dots.
- Type discipline: two type voices only — a neutral grotesque sans for UI and body, and a lighter, more elegant display sans with slightly condensed, editorial character for the biggest headlines. Never name or load a proprietary font; use system stacks chosen for that character.
- Motion discipline: use exactly the durations and easings in the motion table. Scroll reveals are opacity fades (1000ms) or fade-plus-30px-rise (1000ms); hovers are 150ms; the menu icon morph and overlay fade are 300ms; carousels are 700ms. Anything not in the table stays still. Respect `prefers-reduced-motion` by removing transforms and shortening fades to near-instant.
- The page scrolls inside a full-height inner container while the outer document stays fixed, matching the reference behaviour; the header stays pinned above that scroller. Anchor jumps, if any, must scroll the inner container, not the window.
- Accessibility: visible focus rings, real buttons for menu/tabs/carousel controls, `aria-expanded` on the menu button, `aria-selected` on tabs, alt-equivalent labels on placeholder boxes via `role="img"` and `aria-label`, and text contrast that never drops below readable levels on gradient washes.
- Responsive behaviour follows the breakpoints in the Responsive section; the layout must remain a clean single column with the same section order on a 390px-wide phone, with no horizontal scrolling and no overlapping text.

# Replica Specification

## §1 Palette and type

Measured palette — use only these seven hex values, plus black/white at reduced opacity for overlays and hairlines where a tint is needed:

- Ink black `#000000` — primary text on white, full-bleed dark sections, primary button fill.
- Paper white `#ffffff` — page background, text on black, button label on black.
- Soft black `#1c1b1b` — hover state for dark surfaces and dark buttons (a barely lifted black, not a grey panel).
- Mid grey `#5b5b5b` — hairline borders on dark sections, secondary icon strokes, muted labels on black.
- A slightly deeper grey than the mid grey, described only, for hairline borders inside dark grid cells where a stronger rule is needed.
- Warm cream `#ffedbe` — the upper stop of the warm hero/closing gradient wash.
- Blossom pink `#ffbcc3` — the lower, stronger stop of that same warm gradient, glowing at the very bottom edge.
- Glacier blue `#b9eeff` is the seventh and final value — the core of one cool radial glow behind a guarantee illustration. The remaining pastel glows (a mint green and a pale violet) are described only: mix them by eye as very light, desaturated washes between white and a pastel tint; do not introduce further exact hex values.

Gradients, as measured: the warm wash is a linear gradient at about 147 degrees, transparent for roughly the first two-thirds of its run, reaching cream at about 78% and pink at about 90%, so colour only pools along the bottom edge of the section. The cool glows are radial, centred, with a pastel core holding to about 30% of the radius, a near-white tint by about 62–65%, and full transparency at the edge; they sit behind artwork like a soft halo and are clipped by the section. A sticky gradient layer pinned to the bottom of its section, pointer-events disabled, produces the effect of colour that stays pooled while content scrolls over it.

Typography. Two voices, both sans-serif, neither named nor loaded from a font service:

- Display voice: a light, elegant, slightly narrow grotesque with tight letter-spacing and compact line-height, used only for the largest headlines and the numbered guarantee titles. Sizes run from about 44px on phones to 88px on desktop for section titles, and up to about 120px with 100px line-height for the closing headline; tracking tightens as size grows (roughly −0.8px at 44px, −2.4px at 88px, −3.2px at 120px). Weight stays regular; the elegance comes from size, spacing, and thin strokes, never from boldness.
- Text voice: a neutral, highly legible grotesque for everything else. Hero supporting lines and pillar titles sit at 22px/28px, medium weight for titles and light for body; standard body copy is 18px/26px light with −0.28px tracking; small UI text and nav links are 14px/20px; captions and footer microcopy are 12px. Section sub-headings step through 28px/32px and 36px/40px medium, and one mid-size heading style runs 48px/48px medium with −2.4px tracking.
- Mixed-voice headlines: the hero and closing headlines deliberately alternate the two voices line by line — one line in the light text voice at large size, the next in the display voice — creating a quiet rhythm. Reproduce that alternation rather than setting a whole headline in one voice.
- Alignment is mostly centred for section titles and hero copy on smaller screens, shifting to left-aligned editorial blocks inside grid cells on desktop. Uppercase is rare: small caps-style labels with wide tracking appear only as tiny eyebrows, if at all.

Layout constants: content container caps at 1440px with steps at 768px, 1024px, and 1240px; inner content padding is 20px on phones and 64px from 768px up; outer page gutters are 10px on phones and 16px on desktop. The header is 60px tall on phones and 80px on desktop. Primary buttons are 36px tall with 16px horizontal padding and 6px radius.

## §2 Header and menu overlay

A fixed header, 60px tall on mobile and 80px on desktop, transparent over the hero and blending into whatever section passes beneath it, with the wordmark at the left and controls at the right. The wordmark is plain text — "Northvault" set in the text voice at about 18px medium — with no symbol. On desktop the right side carries a single black pill-rectangle button labelled "Download" (36px tall, 6px radius, white 14px medium label) and, beside it, a square menu button containing two horizontal 16px lines stacked 8px apart. On mobile the download button may shrink to the same row; the menu button always remains visible at the far right.

Clicking the menu button morphs its two lines into a cross: the top line moves down 4px and rotates 45 degrees, the bottom line moves up 4px and rotates −45 degrees, a 32px bordered circle fades in around them, all over 300ms. Simultaneously a full-screen overlay fades in over 300ms with an ease-in curve: a 50%-black scrim behind a panel listing, in large type, "Download", "Subscribe to updates", "Northvault for Teams", "Use Cases", "Pricing", "Questions", "Community", "Journal", "Guides", and "Stories", each row separated by a hairline and ending with a small diagonal arrow glyph that appears on hover. The overlay panel scrolls internally if the list exceeds the viewport. Closing reverses both animations. The header itself never gains a shadow or a solid background bar; separation from content is achieved by whitespace alone. Menu links point to fictional paths such as `https://northvault.example/pricing`.

## §3 Hero

The hero occupies the first viewport inside the inner scroller, on white, with the warm cream-to-pink gradient pooled along its bottom edge. Centred (left-aligned only at the widest breakpoint) sits the headline in three stacked lines alternating voices: "A calm home" in the light text voice at large size, "for shared" in the display voice, "work" returning to the display voice at the largest size, so the block reads as one sentence with shifting texture. Above or below the headline, a wide placeholder box labelled `[Workspace overview placeholder]` suggests the product surface: a bordered rectangle roughly 16:9 containing faint CSS rows, a left sidebar strip, and three small dots, drawn in hairlines and light greys with one pastel block. The hero content fades in on load: the whole page wrapper fades over 300ms ease-in, and the headline plus its supporting blocks fade over 1000ms as they become visible.

Directly beneath the headline, three pillar columns sit in a hairline-divided row (stacked on mobile). Each pillar has a 22px medium title and an 18px light paragraph of two or three lines: "Private & Secure — Your material stays yours. Everything in the vault is owned and controlled by you, for as long as you keep it."; "Offline & Online — Ideas do not need a signal. On a train, in the hills, or off the grid entirely, the vault keeps working."; "Work & Play — Less organising, more making. Notes, projects, and conversation live in one calm surface." A small text link with a play-triangle glyph, "Watch the introduction", sits centred below the pillars; it is a link, not an embedded player, and no video autoplays anywhere on the page.

## §4 Numbered guarantees

Three editorial sections, each pairing a huge display-voice title broken across lines with a numbered marker and a small cluster of proof points, on white with a different pastel radial glow behind the artwork placeholder. Each section's text blocks fade in over 1000ms on entering the viewport; the artwork placeholder is a bordered box containing simple line-drawn shapes (a padlock outline, a key, interlocking circles) labelled as illustration placeholders.

Section one: title "Enjoy true privacy" across three lines, marker "1", lead line "Nobody can see inside your vault except you", and two proof points with small icons: "Local, on-device encryption" and "Only you hold the keys". A mint-green radial glow halos the artwork. Section two: title "Never lose access", marker "2", lead line "Nobody can lock you out of your own material", proof points "Offline account creation: hold your keys, own your data" and "No server, no gatekeeper: direct sync on local networks". A glacier-blue glow halos this artwork. Section three: title "Trust, not believe", marker "3", lead line "Nobody stands between your devices", proof points "Store locally, back up wherever you please" and "Open protocols: build on top freely, no permission needed". A pale-violet glow halos this artwork. On desktop the title sits left and the proof cluster right, divided by hairlines; on mobile everything stacks with the number first. Proof-point rows are separated by hairlines and carry a small diagonal arrow that fades in on hover over 150ms.

## §5 Compose showcase

A black section, white text, introduced by the display-voice title "Compose beautifully" centred at up to 88px, followed by a centred sub-heading: "Powerful, no-code creation: build anything you can picture, visually." Below, a tab row of four options — "Block-based editor", "Collections", "Templates", "Widgets" — each a hairline-divided cell; the active tab is full white, inactive tabs are muted grey, and switching tabs cross-fades the panel beneath. The panel is a large placeholder box labelled per tab, for example `[Editor placeholder]`, `[Collections placeholder]`, `[Template gallery placeholder]`, `[Widgets placeholder]`, each containing faint CSS-drawn interface rows. The templates panel additionally shows a grid of ten small template thumbnails as labelled mini placeholders; the widgets panel shows a row of small widget tiles. Tab switching itself is a simple opacity cross-fade; its exact duration was not separately recorded, so keep it within the page's established 300ms fade language and do not invent a distinct timing. The whole section's blocks fade in over 1000ms on scroll entry, and the black ground is flat — no gradient inside this section.

## §6 Objects and views

Still on black or transitioning back to white with hairline grids, this section argues that one object can appear many ways. Heading: "Single objects, endless possibilities" with the supporting line "See connections through graph and collection views." A wide placeholder labelled `[Graph view placeholder]` shows CSS-drawn nodes and connecting hairlines. Beneath it, a three-way view switcher — "Table", "Board", "Gallery" — toggles three placeholder panels: a table of hairline rows with small status dots, a board of three columns each holding stacked cards, and a gallery grid of labelled tiles. Where a carousel is used instead of a static switcher (for example a horizontally sliding strip of object cards), slides move over 700ms with an ease-out wrapper curve, inactive slides sit at half opacity scaled to 0.4 on desktop, and the active slide returns to full opacity at scale 1 over the same 700ms. A circular variant exists for one showcase strip: a large ring with radiating lines scales from 0.29 to 1 over 700ms ease when its slide becomes active, its centre holding a soft radial white glow at low opacity. Keep at most one such carousel visible per viewport height; do not stack competing autoplaying strips, and do not autoplay — advancement is by user control or scroll position only, since no autoplay was observed in the rendered observation.

## §7 Think fast

A white section titled "Think Fast" in the display voice, followed by three hairline-divided columns, each with a 22px medium title and an 18px light paragraph: "Offline-first — Your vault lives on your device. No server in the way means no waiting."; "Fast sync — Changes travel device to device on local networks in moments."; "Native on mobile — A natural touch and scroll feel on both major phone platforms." Small placeholder tiles above each column suggest phone frames. Columns fade in over 1000ms on entry, staggered only by their natural entry order, not by artificial delays. This section is deliberately quiet: no gradient, no carousel, no buttons — a breath before the closing.

## §8 Closing call to action

A white section with the warm cream-to-pink gradient pooled at its bottom, mirroring the hero. The closing headline is set in lowercase display type across three lines at up to 120px: "create / your own piece / of the web", centred, fading in over 1000ms. Beneath it, a black "Download" button identical to the header's, and a quiet text link "Subscribe to updates". Nothing else competes: no pricing, no form fields, no testimonial. The gradient here is the same 147-degree warm wash as the hero, so the page opens and closes in the same light.

## §8A Motion Table

Trust order applied: rendered observation first, then measured stylesheet values, then script literals. Durations below are the only timings the build may use. Anything described in prose without a row here is static or uses a row's timing; unobserved behaviour is marked not recorded and must not be given an invented duration.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Page wrapper, first load | Opacity fade-in of the whole page | 300ms | ease-in | Rendered observation, both viewports |
| Headline, pillars, section titles, proof clusters, columns — entering viewport | Opacity 0 to 1 fade-in | 1000ms | ease | Rendered observation, both viewports |
| Reveal variant, entering viewport | Opacity fade plus rise from 30px below | 1000ms | ease | Measured stylesheet |
| Nav and footer text links, hover | Opacity dip toward 0.8 and back | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered observation |
| Download button, hover | Background colour shift from black to soft black | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered observation |
| Menu button lines, click | Lines translate 4px and rotate ±45deg into a cross | 300ms | ease (default) | Rendered observation |
| Menu button circle, click | Bordered 32px circle opacity 0 to 1 | 300ms | ease (default) | Rendered observation |
| Menu overlay scrim, open/close | Full-screen 50%-black layer opacity fade | 300ms | ease-in | Rendered observation |
| Carousel slide change | Slide track translation | 700ms | ease-out | Script literal and measured stylesheet |
| Carousel inactive slide, desktop | Opacity to 0.5 and scale to 0.4; active returns to 1 / scale 1 | 700ms | default (no easing named) | Measured stylesheet |
| Circular showcase ring, slide activation | Ring and radiating lines scale 0.29 to 1 | 700ms | ease | Measured stylesheet |
| Vertical slide-in panel variant | Opacity plus vertical transform | 500ms | ease-out | Measured stylesheet |
| Small text swap | Opacity cross-fade | 100ms | default | Measured stylesheet |
| Arrow glyphs in list rows, hover | Opacity 0 to 1 | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet class behaviour |
| Hero artwork ambient animation | — | not recorded | not recorded | Not observed; keep static |
| Graph nodes / connections animation | — | not recorded | not recorded | Not observed; keep static |
| Carousel autoplay | — | not recorded | not recorded | Not observed in observation; do not autoplay |
| Marquee / scrolling strip | — | not recorded | not recorded | Keyframes exist in styles but no rendered instance confirmed; omit |
| Parallax on gradients or artwork | — | not recorded | not recorded | Not observed; gradients are sticky-pooled, not parallaxed |
| Tab panel cross-fade timing | Opacity swap | not recorded | not recorded | Reuse the 300ms page fade language; no distinct value claimed |

Notes for the builder: the 1000ms viewport fade is the page's signature — resist shortening it. Hover responses at 150ms should feel instant by contrast. The menu morph, circle, and overlay all run together at 300ms so the header feels like one mechanism. Carousels at 700ms ease-out should glide and settle, never bounce; there is no spring, overshoot, or elastic easing anywhere on the page.

## §9 Footer

A black footer with white text and hairline divisions. Top row: the wordmark left, and the same link list as the menu — Download, Subscribe to updates, Northvault for Teams, Use Cases, Questions, Community, Journal, Guides, Stories — set in 14px with hover opacity dips at 150ms. Below, a three-column row labelled "What", "Why", "Who" linking to fictional overview pages. Bottom row, small grey type: "Made by the Northvault association" on the left; "Privacy Policy" and "Terms and conditions" on the right. All links use `https://northvault.example/...` paths. The footer has no newsletter field, no social icon row beyond text links, and no back-to-top button.

## Responsive

Breakpoints measured in the stylesheet: 480px, 768px, 1024px, 1240px, and 1440px, with hover-only styles gated behind a hover-capable media query. Behaviour by range:

- Below 480px (phones, including 390px): single column everywhere. Header 60px; hero headline about 40–44px; pillars, guarantee proof points, and speed columns stack with hairlines between them; outer gutters 10px, inner padding 20px; carousel shows one slide at a time and may run vertically for the circular showcase; tab row wraps to two-by-two or scrolls horizontally without shrinking labels below 14px.
- 480px to 767px: headline steps up toward 80px; two-column grids appear for template thumbnails and gallery tiles; pillars may sit two-plus-one but never squeeze body copy below readable measure.
- 768px and up (tablet/small desktop): header 80px; inner padding 64px; outer gutters 16px; pillars and speed columns become three hairline-divided columns; guarantee sections split title-left/proof-right; container caps at 768px then 1024px.
- 1024px and up: full editorial layout; section titles at 88px; carousel shows three slides with wide spacing and inactive slides scaled down; container caps at 1240px.
- 1240px and 1440px and up: container caps step to 1240px then 1440px; hero headline may left-align at the widest step; closing headline reaches 120px. No element grows beyond the 1440px cap; extra viewport width becomes white margin.
- Touch devices: hover-only arrow reveals and opacity dips are disabled; all controls remain tappable at a minimum 36px height, menu rows taller. The inner scroller must support momentum touch scrolling.

## What does not exist

- No cookie or consent banner, privacy popup, or tracking notice of any kind.
- No newsletter modal, exit-intent overlay, chat bubble, or support widget.
- No pricing table, plan comparison, currency, or checkout flow on this page.
- No testimonial carousel, logo wall, press quotes, ratings, or user counts.
- No embedded video player, autoplaying media, background video, or sound.
- No sign-up or login form, email field, or password field.
- No real brand names, real domains, real people, real screenshots, or real icon sets; every visual is a labelled placeholder and every link is fictional.
- No drop-shadow cards, floating panels, glassmorphism, or heavy rounding; structure is hairlines on flat black or white.
- No parallax, marquee, spring physics, bounce easing, cursor follower, or scroll-jacking beyond the inner-container scroll itself.
- No dark-mode toggle; black and white sections are fixed in sequence.
- No footer social icon row, app-store badges, or back-to-top button.

## Build

Build one self-contained page: semantic landmarks (`header`, `main`, `section`, `footer`), one `h1` in the hero, `h2` for section titles, and lists for pillars, proof points, tabs, and footer links. Implement the inner scroller as a full-height container with vertical overflow and momentum scrolling, body overflow hidden, header fixed above it. Use CSS custom properties for the seven palette values, the two type voices (system stacks: a neutral grotesque stack for text, a lighter elegant grotesque stack for display), gutters, and container caps. Draw placeholder artwork with nested bordered divs and inline SVG hairlines; label each with `role="img"` and an `aria-label` matching its visible label.

JavaScript is limited to four jobs: an IntersectionObserver that adds a visible class to reveal elements (1000ms fade, or fade-plus-rise variant) once, then unobserves them; the menu button toggling the overlay with `aria-expanded` and the 300ms morph/fade; tab and view switchers toggling panels with `aria-selected`; and carousel controls translating the track over 700ms ease-out with inactive-slide scaling on desktop. No libraries are required; if a carousel helper is used it must be configured to the 700ms ease-out behaviour and must not autoplay. Keep all fictional links on `https://northvault.example/...` paths. The page must render correctly with JavaScript disabled except that reveal elements should default to visible in that case, and the menu list should remain reachable as plain footer links.

## Verify

- Load at 1440×900 and 390×844: hero headline alternates type voices, warm gradient pools at the hero's bottom edge, header shows wordmark, Download button, and menu button with no shadow bar.
- Scroll the inner container: each section title, pillar row, proof cluster, and column fades in over about one second, once, without re-triggering on scroll back; the outer document itself never scrolls.
- Hover nav/footer links and the Download button: response feels near-instant (150ms), link opacity dips, button lifts from black to soft black; on touch widths none of this sticks.
- Open and close the menu: lines morph to a cross inside a fading circle while the scrim fades, both about 300ms; overlay list scrolls internally; Escape closes it; focus returns to the menu button.
- Switch compose tabs and table/board/gallery views: panels swap cleanly, active states are unambiguous, placeholder labels match the selected tab.
- Advance any carousel: 700ms ease-out glide, inactive slides dimmed and scaled on desktop, no autoplay, no bounce or overshoot.
- Check colour discipline: only the seven specified hex values appear in the stylesheet; gradients are the warm 147-degree wash and soft radial pastel halos, nothing saturated elsewhere.
- Resize through 390px, 768px, 1024px, and 1440px: no horizontal scroll, no overlapping text, hairline grids reflow to single column on phones, container caps respected on wide screens.
- Confirm absences: no cookie banner, popup, chat widget, form, pricing, testimonial, video, real brand, or real link anywhere; every link resolves to a fictional `.example` path and every visual is a labelled placeholder.
- Enable reduced-motion: reveals become near-instant without rise, carousel jumps without glide, menu still opens and closes legibly.
