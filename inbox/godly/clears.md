---
title: Forgehaven — Your AI Software Factory
sourceUrl: https://www.clears.ai/
siteType: Tech & SaaS
author: agot
tags: ai software factory, dark saas landing, agent orchestration, logo marquee, task board video
---

# Forgehaven — Your AI Software Factory

## Role

You are a senior front-end engineer and motion designer building a dark, product-led marketing homepage for Forgehaven, a fictional platform that presents itself as an AI software factory: software agents carry engineering work from a written requirement to a reviewed pull request, while human engineers step in for product choices, architecture, trade-offs, and final decisions. You care about exact measured timing, restrained monochrome surfaces with one violet accent, hairline borders, mono-spaced micro-labels, and honest labelling of what was measured and how. The page should feel like a precise engineering console that has been polished into a sales page, not like a playful consumer app.

## Goal

Build one self-contained homepage that recreates the reference structure and behaviour: a sticky top navigation with a product dropdown, a full-height black hero with a short factory headline and a demo call to action, a trusted-by band with an endlessly looping row of fictional customer wordmarks and three short executive endorsements, three numbered capability pillars, three large feature chapters each pairing copy with a muted looping product video placeholder, a closing question-and-answer call to action, and a dense footer. All copy, names, companies, people, and links are invented for Forgehaven. Every logo, portrait, screenshot, and video is a labelled placeholder that keeps the sizing and motion specified below; nothing is copied or hotlinked from the reference.

## Rules

- Invent every word of visible copy. Do not reuse any real brand name, person name, company name, job title paired with a real person, slogan, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page, in metadata, or in code comments.
- Use labelled placeholder panels for every logo, portrait, product screenshot, and video. A video placeholder is a muted, looping, inline-playing panel with a poster label such as "Task board walkthrough placeholder" and a visible play-state treatment; it must never fetch a real media file.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence, for example by following it with a short clause. Write counts and years in plain numerals with no currency symbol and no currency code anywhere on the page.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, and easing curves. Each row is labelled by evidence source: CDP-rendered rows were recorded from a real browser session that loaded the page and scrolled it; CSS-measured rows were read from the served stylesheets; JS-measured rows were read from served scripts. Where sources disagree, the rendered value wins and the disagreement is noted.
- Honest evidence note for the builder: this specification was assembled from the fetched homepage HTML, two served stylesheets, and fifteen served script chunks, plus one rendered capture session at 1920 by 1000 pixels that recorded 8 animation events while loading and scrolling, and a 390 by 844 mobile pass in the same session. No source maps were published in the fetched CSS or JS. Video was verified in the served HTML: six video elements (three unique clips, each rendered twice for responsive variants), muted, looping, inline, with poster frames and metadata preload. Hover states are described from utility classes in the markup and the stylesheet, not from a freehand browsing session.
- Reduced motion is a first-class requirement. The reference already gates its marquee behind a no-preference media query and removes the pattern-band animation under reduced motion; keep both behaviours and extend the same courtesy to every transition you add, as specified per row in section 8A.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no tracking, no analytics, and no network calls at runtime. Fonts may be loaded from a public font service or substituted with the free alternatives named in section 1. There is no canvas, no WebGL, and no audio anywhere in this design.

# Replica Specification

## §1 Palette and type

The page is black-dominant. Measured colours from the served CSS, to be used exactly:

- Page background: #000000. Raised panels and dropdown surface: #191919. Card hover surface: #1a1a1a. Button hover surface: #222222.
- Hairline borders: #222222, used for the side hatch rails, section rules, and card outlines. Secondary border grey: #262626.
- Primary text: #ffffff. Soft white for large secondary copy: #fafafa and #fcfcfc. Muted text steps: #e1e1e1, #c4c4c4, #b5b5b5, #8a8a8a, #828282, #7f7f7f, #737373. Dark text on light chips: #0a0a0a and #171717.
- Brand accent: #bf8dff, a soft violet used for the accent word in the hero, focus rings, hover borders, and selection background at reduced opacity. A warm secondary accent #ffb86b appears sparingly in small status details; use it at most twice on the page.
- Light-theme tokens exist in the stylesheet (#ffffff background, #0e141c foreground, #f2f5f9 muted surface, #d1f3f2 accent tint, #e40014 destructive, #e5e5e5 border) but the homepage renders dark; do not build a light mode or a theme toggle, because none is exposed on the homepage.
- Maximum content width token: 1920px. Horizontal page padding steps from 24px on small screens to 80px, then 160px, 224px, and 256px at the widest steps, with fixed 48px hatched side rails appearing from 640px upward.

Typography: the primary family is Figtree with "Avenir Next" and system sans fallbacks; the mono family is Space Mono with "JetBrains Mono" and ui-monospace fallbacks. Free alternatives if Figtree or Space Mono cannot be loaded: Inter or Public Sans for the sans, and IBM Plex Mono or JetBrains Mono for the mono. The hero headline is large, tight-tracked, and sentence-case with the accent word in violet. Eyebrow labels are mono, uppercase, small (12px to 14px), letter-spaced, and muted. Body copy sits at 16px to 18px with a relaxed line height. Buttons are 14px, medium weight, with -0.42px letter spacing where the measured utility specifies it. Navigation links are 14px to 15px. Footer column headings are mono uppercase micro-labels; footer links are 14px muted text brightening on hover.

Layout rhythm: sections are separated by full-width hairline rules in #222222. Cards use small radii (4px on buttons and chips, up to 12px on large media panels), 1px borders, and generous internal padding (24px on cards, more on feature chapters). The hatched side rails use a repeating 139deg linear gradient: transparent 0 to 5px, #222222 5px to 6px, on a black base. A decorative pattern band, described in section 4, uses a masked scrolling tile track.

## §2 Header and navigation

The header is fixed at the top on small screens and sticky from the large breakpoint upward. Its height is 80px on small screens with 20px top padding, and 97px from 640px upward with 30px top padding. Behind it sits a black backdrop layer inset by the 48px side rails from 640px upward, so content scrolls under a solid black bar rather than a blurred glass bar; there is no backdrop blur in the measured design. Inside, a row of height 36px holds the Forgehaven wordmark placeholder on the left and, from 1024px upward, a right-aligned link group with 20px gaps: Product (with a chevron), Security, Docs, Pricing, Blog, a quiet Login link, and a solid Book a Demo button. Below 1024px the link group is hidden and a menu button labelled for assistive technology as opening the navigation is shown instead.

The Product item opens a dropdown panel positioned below the header item with 36.5px of top offset padding, 368px wide, background #191919, 24px padding, and a vertical stack of four product links with 16px gaps: Triage and Intake, Context Layer, Agentic Workflows, and Work From Anywhere. Each dropdown row pairs a small icon placeholder with a title and one muted line of description. The chevron rotates 180 degrees when the menu is open, using the 200ms transform transition in section 8A. The closed dropdown is invisible and fully transparent; opening it fades and reveals it with the default 150ms transition. The dropdown must close on Escape, on outside click, and when focus leaves it, and the trigger must expose expanded state to assistive technology.

Navigation links brighten from muted white to full white on hover; some links instead drop to 75 percent opacity on hover, matching the two measured hover treatments in the markup. The demo button inverts its surface to #222222 on hover, and the secondary outlined button gains a violet border on hover and when expanded. Focus-visible states use a violet ring with a black offset, never a bare browser outline.

## §3 Hero

The hero occupies at least the full viewport height inside a black, overflow-clipped column. The hatched side rails run the full height of the page frame, left and right, each 48px wide from 640px upward, bordered on their inner edge with #222222, and hidden below 640px. Centred in the hero, with generous top spacing below the header, sits the headline "Your AI Software Factory" with one word or phrase in the violet accent #bf8dff. Under it, a paragraph of at most three lines explains the platform in invented words: it unites organisational context, agent workflow orchestration, agent management and governance, and continuous validation in one place. Under the paragraph, a single prominent Book a Demo button. There is no secondary hero button, no email capture field, no hero screenshot, and no animated gradient blob; the restraint is the design. On mobile the rendered headline size measured 48px with no horizontal overflow at 390px wide; keep the headline fluid between that floor and its desktop size so it never clips against the rails.

Below the hero copy, a trusted-by band: a small mono label, then the logo marquee described in section 8A. The marquee track contains two identical groups of fictional customer wordmark placeholders, each group a flex row of height 100 percent, items centred, 36px gaps and 36px right padding on small screens, 50px gaps and padding from 640px upward. Logos render as muted wordmark placeholders at reduced opacity, brightening slightly on hover. Under the marquee, a heading stating the product is used daily by leading engineering teams, followed by three endorsement cards. Each card holds a short invented quote, a portrait placeholder, an invented person name, and an invented senior engineering title at an invented company. Cards lift by 2px on hover, gain a violet-tinted border, and shift their surface to #1a1a1a, using the default 150ms transition.

## §4 Pattern band and capability pillars

Between major sections sits a decorative pattern band: height clamp(96px, 12.14vw, 233px), overflow hidden, masked with a horizontal linear gradient that is transparent at both edges and solid from 12 percent to 88 percent. Inside, a track of width max-content, height 100 percent, flex row, will-change transform, animates a repeating tile strip from translateX(0) to translateX(-50%) over 150000ms linear infinite. Tiles are non-selectable, flex-none, full height, with a negative right margin proportional to the band height so the pattern interlocks. The band is aria-hidden decoration; under reduced motion its animation is removed entirely.

The capability section presents three pillars in a row on desktop, stacked on mobile. Each pillar has a mono eyebrow or index, a title, and two to three lines of copy: first, agentic workflows that coordinate fleets of agents across existing systems in an observable, reliable way; second, a context layer that acts as shared memory so agents never start cold; third, working from anywhere through a terminal interface that can command agents, processes, tickets, and pull requests from one prompt. Pillars are separated by hairlines rather than boxed cards, and each may carry a small mono tag row. No icons are required; if used, they are simple line placeholders in muted grey with violet hover.

## §5 Feature chapters

Three large feature chapters follow, each with a mono eyebrow, a large title, a paragraph, and a wide media panel containing a muted looping video placeholder with a poster label. The chapters, in order, with invented copy:

1. Eyebrow "Background flows", title in the spirit of flows that run themselves: continuous background analysis root-causes and scopes incoming tickets, assesses risk and feasibility, and either handles them autonomously or escalates them to the team. Media label: requirement enrichment walkthrough placeholder.
2. Eyebrow "Task board", title in the spirit of parallel and always visible: every ticket is wired to a live agent session, moving from requirement to merged pull request in one place, steerable when it drifts, with the whole backlog parallelised. Media label: agent orchestration board placeholder.
3. Eyebrow "Open over MCP", title in the spirit of running it all from a terminal: through an open protocol, a coding agent draws on platform context, shapes requirements, and fires off background tasks, any of which can be pulled back to the terminal with full control. Media label: terminal control walkthrough placeholder.

Each media panel keeps a 16 by 9 aspect, object-cover behaviour, rounded corners, a 1px #222222 border, and no visible video controls. The three chapters are rendered twice in the reference markup for responsive variants; in your build, render each chapter once and handle responsiveness with CSS, because duplicated content harms assistive technology. Alternate the media side or keep a consistent stacked rhythm, but keep eyebrow, title, and paragraph grouped as one text block with a maximum line length near 65 characters. A small mono caption under each panel may name the workflow stage shown.

## §6 Closing call to action

A closing section asks, in invented words, whether the visitor still has questions, and offers to let their own AI assistant answer questions about Forgehaven, followed by a final headline urging them to try the platform now and a Book a Demo button. Keep this section centred, spacious, and black, with the pattern band or a hairline rule above it. There is no pricing table, no plan comparison, and no signup form on this homepage; the single conversion action everywhere is booking a demo, with Login as the only secondary path.

## §7 Footer

The footer repeats the wordmark and the factory tagline, a compliance line stating a fictional security certification in plain words, and three link columns headed Product, Company, and Legal. Product links repeat the four product areas. Company links are Security, Docs, Pricing, and Blog. Legal links are Terms of Use and Privacy Policy. A bottom row carries the copyright line with the current year, the fictional company name, and the certification line again. Footer links are muted and brighten on hover with the default 150ms transition. Social icons, if present, are small muted placeholders with accessible labels; do not invent follower counts.

## §8A Motion Table

Trust order: CDP-rendered values beat CSS-measured values, which beat JS-measured values. Durations are milliseconds. The capture session recorded 8 animation events: 5 opacity transitions, 2 logo-loop animations, and 1 pattern-band animation. Everything else below is CSS-measured from the served stylesheets and utility classes, because the reference ships almost no keyframed motion beyond the two loops.

| # | Element and trigger | Property, from to | Duration / delay / stagger | Easing | Source | Reduced-motion fallback |
|---|---|---|---|---|---|---|
| 1 | Logo marquee track, on load, infinite | transform translateX(0) to translateX(-100%) per group | 40000ms desktop, 25000ms below 640px, delay 0, infinite | linear | CDP-rendered (2 events at 40000ms) and CSS-measured (25000ms small-screen variant) | Animation only applies under no-preference; under reduced motion the track is static and fully readable |
| 2 | Pattern band track, on load, infinite | transform translateX(0) to translateX(-50%) | 150000ms, delay 0, infinite | linear | CDP-rendered (1 event) and CSS-measured | Animation removed entirely under reduced motion |
| 3 | Logo and media fade-in, on load and on swap | opacity 0 to 1 | 500ms, delay 0 | cubic-bezier(0.4, 0, 0.2, 1) | CDP-rendered (5 events) | Opacity set to 1 immediately, no transition |
| 4 | Product dropdown chevron, on open and close | transform rotate(0deg) to rotate(180deg) | 200ms, delay 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS-measured utility class | Rotation applies instantly |
| 5 | Product dropdown panel, on open and close | opacity 0 to 1, visibility hidden to visible | 150ms, delay 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS-measured default transition token | Panel appears and disappears instantly |
| 6 | Navigation and footer links, on hover and focus | colour muted to #ffffff, or opacity 1 to 0.75 | 150ms, delay 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS-measured default transition token | Colour change applies instantly |
| 7 | Buttons, on hover, focus, and expanded state | background to #222222, border to #bf8dff, ring opacity | 150ms, delay 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS-measured default transition token | State colours apply instantly |
| 8 | Endorsement cards, on hover | transform translateY(0) to translateY(-2px), border to violet at 70 percent, background to #1a1a1a | 150ms, delay 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS-measured utility classes | No lift; border and background still change instantly |
| 9 | Accordion panels, if any are added in sub-pages | height 0 to content height and reverse | 200ms, delay 0 | ease-out | CSS-measured keyframes accordion-down and accordion-up | Height changes instantly |
| 10 | Overlay enter and exit, dialogs and menus | opacity and scale per enter and exit keyframes | 150ms, delay 0 | ease | CSS-measured keyframes enter and exit | Overlay appears and disappears instantly |

Notes for the builder: the default transition token pair is duration 150ms with cubic-bezier(0.4, 0, 0.2, 1); every utility transition without an explicit duration uses it. The marquee is the only motion a visitor notices at rest, and it is deliberately slow. There is no scroll-triggered reveal system, no parallax, no cursor follower, and no page-transition animation in the measured design; sections simply exist as the visitor scrolls. Do not add fade-up-on-scroll effects, because their absence is part of the reference character. JS-measured motion literals were effectively absent: the served chunks contained no duration, stagger, or cubic-bezier literals of their own, which corroborates a CSS-only motion system.

Library guidance: no animation library is needed. Implement rows 1 and 2 as CSS keyframes, rows 3 to 8 as CSS transitions, and rows 9 and 10 only if you add the corresponding components. If a framework is used, its built-in transition utilities are sufficient; a free alternative for any helper is the native Web Animations API. Scroll behaviour: native scrolling only, no smooth-scroll hijacking, no scroll snapping.

## Responsive

Breakpoints measured in the stylesheet: 640px, 768px, 1024px, 1280px, 1536px, and 1920px, plus hover-capable media queries for hover-only treatments. Below 640px the side rails disappear, header height is 80px, page padding is 24px, the marquee runs at 25000ms with 36px gaps, and pillars and endorsement cards stack in one column. From 640px the rails appear at 48px, padding grows to 80px, and the marquee slows to 40000ms with 50px gaps. Below 1024px the navigation collapses to the menu button; the mobile menu must list the same links plus Login and Book a Demo, full-width, with 48px minimum touch targets. Feature chapters stack text above media below 1024px. At 390 by 844 the rendered page showed a 48px hero headline and no horizontal overflow; your build must pass the same check. Touch targets are at least 44px, focus order follows visual order, and the dropdown becomes a full-width sheet under the header on small screens rather than a 368px floating panel.

Global reduced-motion rule: under prefers-reduced-motion reduce, remove the pattern-band animation, do not start the marquee, set all transition durations to 0ms, and ensure every element rests in its final visible state. Video placeholders must not autoplay under reduced motion; show the poster label with a manual play affordance instead.

## What does not exist

- No pricing table, plan cards, or price figures anywhere on the homepage.
- No signup form, email capture, or password field; Login and Book a Demo are links only.
- No light mode, theme toggle, or colour-scheme switcher, despite light tokens existing in the stylesheet.
- No scroll-triggered reveals, parallax layers, sticky feature media, or scroll progress indicator.
- No canvas, WebGL scene, particle field, or animated gradient background.
- No testimonial carousel; the three endorsements are static cards.
- No FAQ accordion on the homepage, no chat widget, no cookie banner in the measured markup, and no back-to-top button.
- No audio, no narration, and no video controls on the feature media panels.
- No blog cards, news list, or changelog section on the homepage; Blog is a navigation link only.

## Build

Build a single self-contained page with semantic landmarks: header, nav, main, section elements with labelled headings, and footer. Use CSS custom properties for the palette tokens in section 1, the 1920px maximum content width, and the default transition pair. Implement the dropdown and mobile menu with a small amount of vanilla JavaScript or framework state, including Escape handling, outside-click closing, focus return to the trigger, and aria-expanded and aria-controls attributes. The marquee needs two identical groups, the second aria-hidden, inside an overflow-hidden mask; pause it on hover and on focus-within. Video placeholders are figure elements with a poster label, an aspect-ratio box, and a play-state badge; if real placeholder media is generated locally, it must be muted, looping, inline, and metadata-preloaded, matching the measured attributes. All invented links use the reserved example domain pattern from the Rules and are never the final token of a sentence. Keep total page weight lean: no external requests beyond fonts, no tracking scripts, and no media files fetched from the reference.

Accessibility requirements: one h1 only, heading order without skips, alt text or aria-hidden on every placeholder, visible focus rings in violet with black offset, colour contrast of muted text at least 4.5 to 1 against black for body copy, and full keyboard operation of the dropdown and mobile menu. The pattern band and hatched rails are decorative and hidden from assistive technology.

## Verify

- Load the page at 1920 by 1000 and confirm the marquee completes one group loop in 40000ms, the pattern band in 150000ms, and logo fades take 500ms with cubic-bezier(0.4, 0, 0.2, 1).
- Resize to 390 by 844 and confirm the hero headline is 48px, there is no horizontal overflow, the side rails are hidden, the marquee loop is 25000ms, and the menu button opens a full-width navigation sheet.
- Open and close the Product dropdown by mouse, keyboard, Escape, and outside click; confirm the chevron rotates 180 degrees in 200ms and the panel fades in 150ms.
- Hover every link, button, and endorsement card and confirm the 150ms default transition, the 2px card lift, and the violet border treatments.
- Enable reduced motion in the operating system or browser and confirm the marquee and pattern band are static, transitions are instant, and video placeholders do not autoplay.
- Search the built page source for the reference brand, reference person names, and the reference address; all must return zero matches outside this specification header.
- Check that no currency symbol or currency code appears anywhere, that every link uses the reserved example domain pattern without ending a sentence, and that all media are labelled placeholders.
- Run a keyboard-only pass from header to footer and confirm visible focus at every stop and a logical tab order.
