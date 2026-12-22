---
title: Mara Vell — Clay Portfolio
sourceUrl: https://joelkahn.dev/
siteType: Portfolio
author: tole
tags: portfolio, claymation, ai design, case studies, chat
---

# Mara Vell — Clay Portfolio

## Role

You are a front-end builder recreating a single-page personal portfolio for a fictional principal AI product designer. Build it as one self-contained page with a fixed introduction column, a sculpted clay-style portrait treatment, a swipeable / scrollable deck of six case-study tiles, small popovers for about / CV / contact, a conversational ask bar, and full case-study overlays that open from the tiles. All people, companies, products, places, numbers and copy in this specification are fictional; use exactly the fictional content given here and do not substitute real brands.

## Goal

The page should feel handmade and warm rather than corporate: cream and tan surfaces, dark brown ink, a coral accent, soft clay shadows, slightly irregular blob shapes, and playful stepped / squash-and-stretch motion. A visitor should understand in seconds who Mara is, see proof numbers, browse six projects, open any project as a long tabbed case study, ask the page a question in a chat-like bar, and book an intro call or send a message without leaving the page.

## Rules

- One page only. Case studies, about, CV, contact and the story viewer are overlays / popovers on that page, not separate routes.
- No cookie or consent banner of any kind.
- Every image, clip and portrait is a labelled placeholder box describing what belongs there (for example `[Placeholder: clay portrait, three-quarter view]`). Do not hotlink or invent asset URLs.
- Contact details use `.example` addresses only, for example `hello@maravell.example`.
- Motion must honour `prefers-reduced-motion`: entrance, boil, hop, pan and squash animations are removed and transitions collapse.
- Provide a visible pause / play control for the looping headline animation, with `aria-pressed` state.
- Keyboard focus is always visible with a 2px dark outline offset by 2–3px. Tiles, popover close buttons, tabs and chat controls are real buttons.
- Do not add a top navigation bar, footer sitemap, blog, pricing table or newsletter form; none of those exist here.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as listed:

- Ink brown `#1f1612` — primary text, dark buttons, dark tile grounds.
- Cream `#fbf3ea` — lightest card and popover surface.
- Warm sand `#f6e7d8` — page-adjacent panels, light text on dark, hover rings.
- Pale tan `#f1e1cf` — secondary panel fills and chips.
- Coral `#ef7d57` — accent dot, highlights, active states.
- Clay tan `#c48d62` — portrait ground, eyebrow text on dark tiles, clay shading base.
- Deep bark `#5a3a22` — secondary brown for rings, borders and muted emphasis.

Hairlines are a translucent dark brown; shadows are warm brown, never neutral grey. The overall ground reads cream-to-sand; dark tiles read ink-brown with sand text and clay-tan eyebrows.

Type is described by character only. Display type is a warm, slightly old-style serif with soft bracketed serifs, used for the big greeting headline, section headings, case-study titles and tile titles. Body / UI type is a friendly geometric-humanist sans with rounded terminals, weights 400 / 500 / 700 / 800, used for everything else including proof numbers (800) and buttons (700). Base UI size is 14–15px; small labels 12–13px; lead paragraph clamps roughly 18–24px; the greeting headline clamps roughly 26–62px at line-height 1.06 with slight negative letter-spacing; proof numbers clamp roughly 26–36px at weight 800. Eyebrows are 12–15px, weight 600, letter-spacing about 0.04em.

Corner radii: cards and tiles 12px, popovers and larger cards 14–16px, pills and chips fully round (999px), small controls 8–10px, avatar / dot shapes 50% or deliberately irregular blob radii such as `52% 48% 55% 45% / 50% 55% 45% 50%`.

## §2 Overall layout — wide screens

On wide screens (the layout switches around 960px) the page is a fixed, app-like composition that does not scroll as a whole. The left column is the introduction: it sits inset from the left edge by a clamp of roughly 28–72px, fills the viewport height, and vertically centres its content with generous gaps (clamp 12–28px). The right side is the work area: a two-column grid of case-study tiles, vertically centred, with 16px gaps, its own internal vertical scrolling, hidden scrollbar, proximity scroll-snap, and a soft fade mask at the top and bottom edges (about 24px at the top, 36px at the bottom) so tiles dissolve rather than clip. A small label above the tiles reads “Case studies · click to open” on wide screens and “Case studies · tap to open” on touch / narrow screens. A slim work navigation (previous / next style controls) sits with the tile column.

Behind / between these sits the clay portrait treatment: a sculpted head-and-shoulders placeholder with a tan clay ground, grain, soft diffuse and specular lighting, and a warm drop shadow, giving a stop-motion claymation feel. A small “pull” affordance — a clay hand placeholder with a pill label “Pull my face” — invites dragging / tugging the portrait; on release the face settles back with a stepped squash. This is decorative play, never a gate: all content is reachable without touching it.

## §3 Introduction column

From top to bottom:

1. Greeting headline in display serif: “Hello, I am Mara,” followed on the same visual line by a rotating word slot — a button showing one changing word at a time for what Mara does (for example “builds”, “designs”, “ships”, “tests”), with a small clay image / blob sometimes replacing the word. Clicking the slot advances to the next word immediately. Beside it, a round pause / play button (two bars / triangle glyph) pauses all looping animation.
2. Lead paragraph: a bold first line “I build the agents, design systems and evals that let AI ship real product.” then a regular line “Prompts are the easy part. I build the rest.” On short viewports the second line may hide to save space.
3. Action row: a dark ink button “Book a 30-min intro call” (shortens to “Book a call” when space is tight, minimum height 44px, radius 12px, sand text), plus quieter text buttons “About me” and “CV”, and a “more” overflow button revealing social / contact links (professional profile, code profile, email) as icon buttons. A playful secondary prompt reads “Who am I outside work?”
4. Proof strip: a 2×2 grid, each cell topped by a hairline rule, even cells also left-ruled, with an 800-weight number and a short caption:
   - “640+” — “paying seats for an AI startup I designed, from stealth”
   - “Top 40” — “innovative startups in Port Sable, 2025”
   - “11+ yrs” — “product design, research, founding”
   - “4” — “design systems, the latest for AI”
   On narrow / short screens the proof strip may be hidden entirely rather than squeezed.

Entrance: introduction children rise and fade in one by one (see §8A), then the work label, tiles and work navigation follow.

## §4 Case-study tiles (six)

Six tiles, each a real button: a 4:3 picture area (radius 12px, dark bark gradient ground or clay-tan ground depending on project, placeholder artwork / clip inside), then eyebrow (period + role), title in display serif, one-line outcome, and a small tag chip. Hover lifts the picture with a 3px sand ring and a deep warm shadow; press scales the tile to 0.96. One tile's picture slowly pans a tall screenshot up and down on an 18-second loop; others show short muted looping placeholder clips that play once when near the viewport. The six fictional projects:

1. Eyebrow “Current role · 2026–now — AI-native product designer & builder”. Title “The design system AI tools build with”. Outcome “On-brand prototypes from a design assistant”. Tag “Design systems”.
2. Eyebrow “Current role · 2026–now — AI-native product designer & builder”. Title “AI agents that audit the live app for product managers”. Outcome “128 issues found in two weeks”. Tag “AI product testing”.
3. Eyebrow “Loopwise · 2023–2026 — Principal AI product designer”. Title “An AI sales assistant with 640+ paying seats”. Outcome “Named one of Port Sable's 40 most innovative startups, 2025”. Tag “Zero to one”.
4. Eyebrow “Staymetrics · 2021–2023 — Principal product designer”. Title “Find hotel reports fast, send several at once”. Outcome “Research to tested design, 2022”. Tag “Product design”.
5. Eyebrow “Personal project — Designer and builder”. Title “Five desktop tools I built for working with AI”. Outcome “Dictation, a launcher, screenshots, an AI session board and decision docs”. Tag “Tools I built”.
6. Eyebrow “Personal project — Designer and director”. Title “How I built this site, directing AI”. Outcome “A clay me, a sculpted opening and an honest chat”. Tag “This site”.

## §5 Case-study overlay

Clicking a tile opens a full overlay (large card on wide screens, full-screen sheet on phones) with: a back / close control, “Copy link” and “Close” actions, the project title as a serif headline, a tab bar (Overview / Problem & goal / How it works / Design decisions / Results — the tools project instead tabs by tool), and long-form tab panels. Each overview opens with “The project in numbers” (four stat blocks), an “About …” narrative, a role / timeline / product / audience / team / tools fact table, and a testimonial quote with a round avatar placeholder. Inner sections mix serif sub-headings, short paragraphs, numbered step cards, before / after placeholder screenshots with captions, radar / breakdown chart placeholders, and a closing call-to-action band: “Building an AI product people have to trust before they act on it? Let's talk. 30 minutes on video. No prep needed.” plus the dark “Book a 30-min intro call” button.

Write the six overlays at summary depth rather than full length, but keep the tab structure and these beats: Loopwise (sales-call coaching scored against each team's own score card; team → skill → behaviour → one call drill-down; results 640+ seats); Staymetrics (hotel reporting search and multi-send dialog); Five tools (dictation, launcher, screenshot tool, session board, decision docs — one key each, light, ready to share); Design system (tokens and components AI tools generate on-brand prototypes from); Audit agents (agents crawl the live app and file issues for product managers); This site (clay portrait, sculpted opening, honest chat, directing AI). Only one overlay is open at a time; closing returns focus to the tile that opened it.

## §6 Ask bar and chat

A persistent ask bar invites questions (“Ask” button, text input). Submitting opens a chat panel headed “Chatting with Mara” with a “Close chat” control. Messages appear as soft bubbles: visitor messages right-aligned, Mara's answers left-aligned on cream, entering with a small rise, scale and de-blur. A typing indicator of three dots bounces while an answer is prepared. Suggested-question pills rise in with a springy squash, staggered per pill, and can also flow in from the right. Answers are canned, honest, first-person text about Mara's work, availability and process — clearly a scripted helper, not a live model. The chat header strip slides down into place when the chat opens.

## §7 Popovers: about, CV, contact, story

- About popover: “About me in …” with Personal / Professional toggle pills and a close ×; personal side is warm and brief (clay, harbour walks in Port Sable, a cat named Biscuit), professional side summarises the eleven years. A “Watch my story in a minute” button opens the story viewer.
- Story viewer: full-screen on phones, large card on wide screens; one moment at a time with a progress bar that fills linearly per moment, a serif title, placeholder artwork, and tap / click to advance. A clay dot indicator squashes through irregular blob radii as it pulses.
- CV popover: “One-page CV · PDF” with Download and Share buttons.
- Contact modal: “Get in touch”, tabs “Send it from here” / “Email me directly”, fields for visitor email, topic chips (“A design role”, “A project or contract”, “Advice on AI and design systems”, “Something else”), a message textarea and a Send button. The direct tab shows `hello@maravell.example` with a Copy button and two mail-app buttons, noting they open with the chosen subject and message. Popovers fade / scale in quickly and fade out faster; only one is open at a time.

## §8A Motion Table

Reconcile order used: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed or measured is “not recorded” — do not invent timings. Consent, spinner and preloader artefacts are excluded from genuine counts and are not replicated.

| # | Trigger | Element | Effect | Duration / easing |
|---|---|---|---|---|
| 1 | Page load | Introduction children, staggered | Fade in while rising 14px | 560ms, cubic-bezier(.2,.8,.2,1), delays 120 / 200 / 280 / 360 / 440 / 520ms |
| 2 | Page load | Work label, then tiles, then work nav | Same rise-and-fade | 560ms, same easing; label delay 920ms, tiles 1000 / 1090 / 1180 / 1270 / 1360ms, nav 1450ms |
| 3 | Page load | Ask form | Rise-and-fade | 520ms, cubic-bezier(.2,.8,.2,1), 80ms delay |
| 4 | Idle loop | Rotating headline word (clay form) | “Boil”: tiny translate / rotate jitter, stop-motion feel | 500ms steps(1,end) infinite |
| 5 | Idle, after delay | “Pull my face” hand label | Pops in with overshoot scale / rotate, stepped | 360ms steps(3,end), delay 3.2s (1.2s variant also measured); exit fade 167ms steps(2,end) |
| 6 | Idle loop | Tall screenshot in one tile | Slow vertical pan of object position, hold at both ends | 18s cubic-bezier(.45,0,.55,1) infinite |
| 7 | Hover | Tile picture | Sand ring + deep warm shadow; opacity / outline colour shift | 150ms ease-out (opacity), 200ms ease-out (shadow, outline) |
| 8 | Press | Tile | Scale to 0.96 | 150ms ease-out |
| 9 | Hover / press | Buttons and links | Background / colour shift; small translate on some controls | 140–200ms ease-out (150ms most common) |
| 10 | Open / close | Popovers and modal | Fade with slight scale and shadow; visibility toggles after fade | 200–260ms ease-out; close visibility delay matches duration |
| 11 | Chat open | Chat header strip | Slides down 14px while fading in | 380ms cubic-bezier(.2,.8,.2,1) |
| 12 | Message arrive | Chat bubble | Rises 8px, scales .97→1, de-blurs 4px→0 | 320ms cubic-bezier(.2,.8,.2,1); plain fade variant 200–240ms ease-out |
| 13 | Message leave | Chat bubble | Rises −10px, scales to .98, blurs, fades | 200ms ease-in, forwards |
| 14 | Waiting | Typing dots | Each dot hops −4px and brightens in turn | 1.2s ease-in-out infinite |
| 15 | Suggestions show | Question pills | Rise 44px with squash-and-stretch overshoot and slight rotation, staggered | 720ms ease-in-out, delay 90ms × index; flow-in variant 640ms cubic-bezier(.2,.8,.2,1), delay 110ms × index, from 56px right |
| 16 | Story viewer | Clay dot | Squashes through blob radii with expanding coral ring | 1.5s steps(1,end) infinite |
| 17 | Story viewer | Progress bar | Fills width linearly per moment | Duration per moment: not recorded |
| 18 | Small mascot | Chat / story mascot | Squish in, then stepped hop loop | Squish 520ms cubic-bezier(.2,.9,.3,1.2); hop 1.2s steps(1,end) infinite |
| 19 | Expand / collapse | Accordion-style rows in overlays | Grid-row height animation | 560ms cubic-bezier(.22,1,.36,1) |
| 20 | Overlay / panel moves | Sheets and cards | Transform slide with fade | 300–380ms, cubic-bezier(.2,.8,.2,1) family; one spring variant 300ms cubic-bezier(.3,.7,.35,1.2) |
| 21 | Loading states inside case studies | Spinner / pulse placeholders | Rotate / opacity pulse | Spin 1s linear infinite; pulse 1.6s ease-in-out infinite — content placeholders only, never a page preloader |
| 22 | Portrait tug | Clay face on drag / release | Stepped pose changes; exact drag physics | not recorded |
| 23 | Word slot change | Headline word swap | Rendered as short web animations on the slot and its letters / clay pieces, staggered | 167ms per swap piece; 250ms letter pieces staggered by about 83ms |
| 24 | Scroll | Tile column | Native scroll with proximity snap and edge fade masks; no scroll-jacking | not recorded |

Rendered capture confirmed the table above at both 1440×900 and 390×844: the 560ms entrance stagger with its measured delays, the 500ms stepped boil, the 360ms stepped tug-in (3.2s delay on desktop, 1.2s on the phone cover), the 18s screenshot pan on desktop, 720ms suggestion pills on desktop and 640ms flow-in pills on mobile, 200ms width / background transitions, 90ms opacity transitions, the 560ms grid-row expansion, and a 1.5s stepped orbit draw-on around the portrait outline. One spinner (1s) and one pulse (1.6s) from hidden case-study loading placeholders were excluded from the genuine motion count and must not become a page preloader. No consent control was present or clicked.

## Responsive

- Wide (≥960px): fixed introduction column left, two-column tile grid right with internal scrolling, proof strip visible, “click to open” label.
- Narrow (<960px, with further steps at 760 / 600 / 560 / 420 / 389 / 359px): single column; introduction on top, tiles below as a vertical deck / list, “tap to open” label, headline clamps down (about 25px at the smallest step), action buttons compress and the booking label shortens, proof strip may hide, overlays and story viewer become full-screen sheets, chat fills the screen with its header strip on top.
- Short viewports (height steps around 880 / 760 / 700 / 680 / 499px): gaps tighten, lead second line and proof strip hide first, headline steps down.
- Tablet behaviour between the phone and wide layouts is breakpoint-inferred from the measured 760px and 960px steps, not separately observed; treat 760–959px as the narrow single-column layout with roomier padding.
- Reduced motion and print styles exist: print renders a plain white document; reduced motion removes looping and entrance animation.

## What does not exist

No top navigation bar, no footer, no blog or article list, no pricing, no newsletter signup, no cookie banner, no dark mode (the page declares light only), no separate project pages or routes, no search, no language switcher, and no live AI chat backend — answers are scripted. Social links are only the small icon row in the introduction overflow.

## Build

Build one static page with inline or bundled CSS and vanilla JavaScript. Structure: fixed intro column, work region with label / nav / tile column, clay portrait layer with tug affordance, ask bar, chat panel, six case-study overlays generated from a small data object, about / CV / contact popovers, story viewer. Use CSS custom properties for the seven palette colours, container-relative units for tile typography where helpful, and the measured radii and clamps above. Placeholder boxes carry descriptive labels and the correct aspect ratios (tiles 4:3, portrait roughly 4:5, screenshots 16:10). Keep all copy fictional as specified; the only email is `hello@maravell.example`.

## Verify

- At 1440×900: intro column left, two-column tiles right, entrance stagger plays once, proof strip shows 2×2, hover ring on tiles, pause button stops the boil / pan loops.
- At 390×844: single column, “tap to open”, tiles stack, overlays and chat are full-screen, booking button label is short, nothing overlaps the ask bar.
- Open each of the six tiles: correct tab set, numbers block, fact table, closing call-to-action; close returns focus to the tile.
- Ask a suggested question: pills stagger in, typing dots bounce, answer bubble rises and de-blurs.
- About / CV / contact popovers open one at a time, close on × and on backdrop click; contact topic chips select singly.
- Keyboard only: every control reachable, focus outline visible, Escape closes the topmost overlay.
- Reduced motion: no boil, pan, hop or entrance movement; content fully visible immediately.
- No cookie banner, no real brand names, no non-`.example` email anywhere.
