---
title: Parleya — Measure How Voice Conversations Actually Feel
sourceUrl: https://www.hume.ai
siteType: Landing Page
author: tole
tags: voice-ai, saas, evaluation, dashboard, serif-editorial
---

# Parleya — Measure How Voice Conversations Actually Feel

## Role

You are a front-end developer building a single-page marketing site for Parleya, a fictional voice-intelligence platform that measures and improves real-world voice AI performance. The product listens to audio directly and returns structured, probabilistic judgments about tone, expression, timing and conversational quality, instead of relying on transcripts alone. Build one self-contained page with labelled placeholder boxes wherever photography, product screenshots, logos or charts would appear. Every brand name, person, statistic, model name, article and price-like figure in this specification is invented for the build.

## Goal

Recreate the feel of a calm, research-led AI platform homepage: a light warm-paper page, an elegant serif display headline that reveals character by character with a brief scramble effect, a wide live-feeling interactive demo panel beneath the centred hero copy, a proof band of large numbers, a section arguing that there is more to voice than words with portrait cards annotated by tone and expression scores, a before/after comparison of fragmented pipelines versus one model, a two-tab evaluation platform showcase, a benchmark leaderboard, three API product cards with a code panel, a research article row, a big closing call to action, and a dense multi-column footer with a newsletter field. The mood is quiet, precise and scientific rather than loud: hairline borders, small mono labels, generous whitespace, and motion that settles rather than bounces.

## Rules

- Fictional content only: the brand is Parleya; invent every customer, model, article, person and figure. Never use a real company, product or model name anywhere on the page.
- Media are labelled placeholder boxes (for example `[Portrait photo]`, `[Waveform]`, `[Logo]`, `[Chart]`) with a subtle fill and hairline border; no external images, fonts or scripts.
- Links and emails use `.example` addresses only, for example `hello@parleya.example` and `https://parleya.example/docs`.
- Do not build any cookie banner, consent bar, privacy popup or promotional modal, even as decoration.
- Motion timings must follow the §8A Motion Table exactly; anything marked "not recorded" gets a sensible, subtle default and must not be presented as measured.
- Respect `prefers-reduced-motion`: disable scramble, marquee, floating and looping animations and show all content in its final state.
- Keep every interactive element keyboard reachable with a visible focus ring; tabs, toggles and the demo card must work without a mouse.
- One page only: navigation items are in-page anchors or `.example` links; no routing, no real API calls, no form submission to a server.

# Replica Specification

## §1 Palette and type

The page is built on a warm off-white paper background with near-black warm ink, stone-grey hairlines and muted secondary text, plus a small set of measured accent colours used sparingly for scores, charts and status chips. Measured values from the reference stylesheet (use at most these): paper `#faf9f8`, soft panel `#f0efed`, ink `#1e1e1d`, stone border `#d6d3d1`, muted text `#84807f`, teal accent `#46a491`, violet accent `#7c6bc4`. Everything else is described in words: white cards, translucent white overlays on dark panels, a soft lavender used for the scramble characters in the hero headline, a muted red reserved for negative scores and blocked states, and gentle green/amber/rose tints behind the annotated portrait cards. Dark sections, where used, are warm charcoal rather than pure black, with white text at reduced opacity for secondary lines.

Typography is a three-voice system. Display headlines use an elegant, high-contrast serif with light weight and tight leading, giving the page its research-journal character. Body copy and interface text use a clean neutral grotesque sans with regular and medium weights. Labels, scores, code, timestamps and eyebrow tags use a compact monospace, often uppercase with slight letter spacing at small sizes. Headline scale is fluid: the hero statement is very large on desktop (roughly three to four lines at most), section headlines are about half that size, and card titles step down to a comfortable reading size. Body text sits around 16–18px with relaxed line height; mono labels sit around 11–13px.

Layout rhythm: a centred content column with wide side margins on desktop, sections separated by generous vertical padding and hairline rules, cards with modest corner radius (roughly 12–20px), thin borders and very soft shadows. Buttons are pill-shaped; the primary button is dark ink with white text, the secondary is transparent with a hairline border.

## §2 Announcement bar and header

At the very top sits a slim announcement strip in muted violet-grey with white text, with a small seasonal tag on the left and one short line of text centred or left-aligned, for example a fictional bonus-credit offer with a deadline. It is static text, not a carousel, and it scrolls away with the page.

Below it, a sticky header: the Parleya wordmark on the left (a simple geometric mark plus the name in the sans), then primary navigation items with small chevrons where a dropdown would exist — "Science", "Products", "Solutions", "Benchmarks", "Resources" — and on the right a text link "Talk to us" and a dark pill button "Developer portal". The header background is the paper colour with slight translucency and a hairline bottom border once scrolled. On mobile the navigation collapses behind a menu button labelled for assistive technology; the wordmark and one call to action remain visible. Dropdown panels themselves are out of scope: chevrons are visual only, but hover states on nav items (colour deepening) must exist.

## §3 Hero with live demo card

The hero is a centred composition on desktop. The headline itself carries the announcement — set the main serif headline to a fictional equivalent, for example "Introducing the first listening-native judgment model", centred, split across two or three lines with words kept intact per line, with soft twinkling side glows at the far left and right edges on wide screens. On load, each character first appears as a small lavender monospace glyph in a scramble state, then resolves into the final serif character; a screen-reader-only plain version of the headline must be present and the animated copy hidden from assistive technology. Under the headline, a short paragraph explains that the judgment of millions of human listeners is built into one model, turning questions about audio into fast, structured, probabilistic answers without transcripts or separate models per task. Below that, centred, a dark pill button "Start for free" with a small mono note such as "400K free tokens" beside it.

Beneath the copy, a wide interactive demo panel styled like a product window, rising into place after the headline settles. Its header shows a scenario title such as "Customer calls", playback controls (play, pause, stop icon buttons), and a "Next" control to cycle scenarios. Inside, a list of question rows, each with a type chip ("Pick one", "Yes / No", "Scale") and a question such as "What emotion is the customer exhibiting?", "What language is spoken?", "Does the reply address what the caller asked?", "How many people are speaking?" and "How intrusive is the background noise?". A final dashed "Add question" row notes that questions can be added or changed at any time. Rows animate in as answers resolve; a live-answers region is labelled for assistive technology. The card has a white surface, hairline border, soft shadow and rounded corners, and spans most of the content column on wide screens.

## §4 Proof band

Directly under the hero, a quiet trust strip: a small label such as "Trusted by AI leaders" above a row of fictional logo placeholder boxes in muted grey, evenly spaced, optionally drifting in a slow marquee. Below or beside it, a "Built on proven science" band with four large serif or sans numerals and small labels, for example "5 of 7 leading AI labs", "50+ languages supported", "100M+ speech samples" and "10+ years of emotion research" — keep the structure, invent the exact figures. Numbers count or fade in when scrolled into view; the band is separated by hairlines top and bottom.

## §5 More than words

A section headline in the serif: "There is more to voice than words." A supporting paragraph argues that a task can succeed while the conversation fails, because people judge voice AI on timing, tone, emotional expression, interruption, accent, context and adaptation — and the platform measures all of it. Beside or below the copy, a row of four portrait placeholder cards, each labelled with an invented annotation such as "Tone: Calm. Expression: Joy 6.2. Context: Small talk.", "Tone: Playful. Expression: Amusement 8.4. Context: Reacting.", "Tone: Warm. Expression: Concern 7.0. Context: Follow up." and "Tone: Relaxed. Expression: Calmness 6.8. Context: Listening." Each card is a labelled placeholder box with a soft tinted background, a small play affordance, and the annotation in mono type beneath or overlaid. Selecting a card highlights it; the exact selection behaviour beyond a visible active state is not recorded.

## §6 Pipelines versus one model

Headline: "From complex pipelines to one model." Copy explains that the audio-native model integrates speech, sound and context to answer audio questions, replacing complex stacks with structured answers in one API call, followed by a text link "Explore the Decisions API". The visual is a two-panel comparison. Left panel, headed "Today — multiple models, fragmented outputs, complex orchestration": an audio input chip with a duration, then a stack of small boxes labelled with fictional stage names and abbreviations (speech-to-text, speaker ID, expression, language ID, AI detection), each emitting a `.json` tag, converging into a "custom orchestration" box listing "Align timestamps", "Combine outputs", "Apply business rules", ending in a muted-red "Moderation decision: Blocked" chip. Right panel, headed "With Parleya — one model, all answers structured and in context": the same audio chip feeding one model box, then a list of question-and-answer rows with confidence percentages, for example "Is this harassment? Yes 93%", "What is the speaker's tone? Hostile 87%", "Is this playful banter? Unlikely 71%", "Is the voice AI generated? No 96%", "Is there background music? Yes 89%". Connector lines between boxes draw in on scroll. The left panel reads visually busier and greyer; the right panel is cleaner, whiter and calmer.

## §7 Evaluation platform tabs

Headline: "One evaluation platform for models and agents." A two-tab switcher — "Develop model" and "Deploy agent" — swaps the panel content with a short crossfade/slide. The first tab explains selecting the right model, defining use-case-specific quality, validating realistic interactions with automated and human evaluation, and turning findings into focused improvements; its visual is a workflow diagram: start node, "Define quality" with criteria chips (tone, timing, turn-taking), automated stress-test scenarios with a pass score, trained human raters with an average score, and a checkpoint comparison showing small positive and negative deltas. The second tab explains choosing the right model for an agent, simulating real customer calls, validating with trained raters and shipping focused fixes; its visual is a call transcript card: an urgent caller asking about a late order, an intent-detected chip, the agent replying after a noticeable gap, an "urgency not acknowledged" flag, automated and human percentage scores, and a "focused improvement: acknowledge first" note. Each tab ends with its own explore link. Tab switching must be fully keyboard operable with proper tab semantics.

## §8 Benchmark leaderboard

Headline: "See how leading voice models perform in the real world." Copy describes a fictional benchmark that assesses voice systems in real conditions, merging objective metrics with human insight. The visual is a leaderboard card listing five fictional models with invented names and vendor labels, each with a score around 2.8–3.9 and a horizontal bar that grows to its score width on scroll. Beneath, category chips such as "Emotion alignment", "Voice naturalness", "Acting / role-fit" and "Reliability" act as selectable filters with a visible active state; whether filtering re-sorts the list is not recorded, so a simple active-state toggle is acceptable. Scores use mono type; the top row is subtly highlighted.

## §9 Infrastructure and API cards

Headline: "Voice-native infrastructure for better evaluation and training." Three product cards in a row on desktop, stacked on mobile. Card one, "Prepare audio for training": transform unstructured audio into searchable, expression-rich inputs, with a code panel showing fictional TypeScript with tabs for three languages, a copy button, line numbers, and a small response chip showing a study id and participant count. Card two, "Measure what transcripts miss": measure vocal expression, timing and conversational dynamics, illustrated with a short annotated dialogue where expression labels (frustration, sigh, doubt, calm) sit above quoted lines. Card three, "Evaluating human judgment": conduct evaluations with trained raters, illustrated with a reassuring quoted line and rater score chips such as "Natural 4.6" and "Empathy 4.8". Each card has a "Learn more" link. Under the cards, a closing line invites visitors to access the research systems to develop voice models, enrich audio, measure expression and incorporate judgment, with two links: "Explore evaluation" and "Learn how real-world voice performance is measured".

## §10 Research row and closing call to action

A section headed "Learn how real-world voice performance is measured" with an "All posts" link, then three article cards: a category tag ("Product" or "Research"), a date, and an invented headline each, for example tool calling straight from speech, a model release-notes post, and a dataset announcement. Cards lift slightly on hover. Below, a large closing band with the serif headline "Make emotionally intelligent voice AI measurable" and two buttons, "Talk to us" and "See how leading voice models perform". This band may invert to warm charcoal with white text; keep it quiet, with no gradient theatrics beyond a very soft glow.

## §11 Footer

The footer opens with the wordmark and a newsletter block: one line inviting benchmark research and leaderboard updates, an email input with an accessible label, and a "Subscribe" button; submission is a no-op that shows a polite inline confirmation. Then four link columns headed "Products", "Solutions", "Benchmark" and "Resources", each with five to seven invented links (API names, industries such as healthcare, insurance, financial services, customer support, travel and telecom, methodology, docs, blog, research, publications, about, careers, trust centre). A bottom row carries social icon placeholders, legal links (privacy policy, terms of service, cookie settings as a plain link only — no banner), a "Do not sell or share my personal information" link, and a copyright line with the fictional company name and year.

## §8A Motion Table

Timings come from rendered observation first, then measured stylesheet values; impression alone never sets a number. Durations below are the measured stylesheet values converted to milliseconds; anything not observed is marked "not recorded" and must not be treated as measured.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Hero headline characters | Scramble glyph settles into final serif character, staggered per character | 1100–1700ms per character, delays staggered 200–1900ms | cubic-bezier(0.22, 1, 0.36, 1); lavender mono glyph during scramble; final state must be plain readable text |
| Page load | Hero copy block | Rises 14px while fading in, delayed | 900–1000ms, delay 1300–1450ms | cubic-bezier(0.2, 0.7, 0.2, 1), fill both |
| Page load / scroll into view | Cards and panels | Fade in rising 18px from 95% scale | 600ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Scroll into view | Generic reveal blocks | Fade in rising 8px | 400ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Scroll into view | Article / post cards | Rise and fade in | 550ms | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Scroll into view | Leaderboard bars | Grow horizontally from zero width | 900ms | cubic-bezier(0.2, 0.8, 0.2, 1), transform-origin left |
| Scroll into view | Connector lines / chart strokes | Stroke draws along its path | 1000ms | ease-in-out, fill both |
| Scroll into view | Sliding panels | Slide in from offset while fading | 900ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Tab switch | Evaluation panel | Outgoing card fades/slides out, incoming card settles in | 420ms out, 600ms in | Out: cubic-bezier(0.55, 0, 0.75, 0.2); in: cubic-bezier(0.22, 1, 0.36, 1) |
| Answer resolves | Demo question rows / tiles | Pop in from 85% scale with slight overshoot | 450ms | cubic-bezier(0.2, 0.9, 0.25, 1.2) |
| Score chip appears | Chips and badges | Pop with a 1.025 overshoot at 40% | 450ms | cubic-bezier(0.2, 0.9, 0.25, 1.25) |
| Page load | Hero side glows | Soft twinkle at the left and right edges, wide screens only | 2000ms, delay 3000ms | Subtle opacity shimmer; hidden below roughly 1100px |
| Loading state | Small ring spinner in demo rows | Rotates while an answer resolves | 1000–1100ms per turn | Linear rotation, violet segment on a grey ring |
| Idle loop | Logo marquee | Translates −50% and loops | 60000ms | linear, infinite |
| Idle loop | Waveform bars | Scale Y between 0.3 and full, alternating | 1100ms | ease-in-out, infinite alternate |
| Idle loop | Breathing indicator | Scales to 1.035 and back | 1600ms | ease-in-out, infinite |
| Idle loop | Floating badge | Drifts up about 3px with a 4° tilt | 7000ms | ease-in-out, infinite |
| Idle loop | Glow on highlighted element | Soft violet shadow pulses | 2400ms | ease-in-out, infinite |
| Idle loop | Text caret in code panel | Blinks | 1000ms | step-end, infinite |
| Idle loop | Swaying decorative element | Gentle rotation sway, alternating | 1800ms | ease-in-out, infinite alternate |
| Idle loop | Vertical ticker | Scrolls upward and loops | 26000ms | linear, infinite |
| Hover | Buttons, links, cards | Colour, border, shadow and slight transform transitions | 150ms default; 300ms and 900ms variants measured | cubic-bezier(0.2, 0.7, 0.2, 1) and cubic-bezier(0.22, 1, 0.36, 1) variants |
| Delayed reveal | Announcement / toast-like element | Hidden, then fades in after a long delay; companion element collapses | 220ms after 4000ms delay; collapse 0ms after 4000ms | Do not replicate any consent or popup behaviour; this row documents timing only |
| Scroll | Parallax, pinned sequences, scroll-jacking | — | not recorded | No pinned or scroll-jacked sequence is required |
| Reload | Whole page | Hero scramble and rise replay from the start | not recorded | No persisted intro state |

## Responsive

Breakpoints follow a standard scale with meaningful changes around 640px, 768px, 1024px and 1280px, plus small adjustments near 440px and 576px. At desktop width (1440px) the hero is two columns, API cards sit three across, the footer shows four link columns, and the leaderboard and comparison panels use their full width. At tablet widths the hero stays centred with the demo panel below the copy, comparison panels stack vertically, and API cards go two-then-one. At mobile width (390px) everything is a single column: the header collapses to wordmark, one call to action and a menu button; the serif headline wraps to more lines at a smaller size while keeping words intact; proof numerals form a two-by-two grid; portrait cards scroll horizontally or stack; the leaderboard bars remain full width with scores right-aligned; the code panel scrolls horizontally rather than wrapping; footer columns collapse to two, then one, with the newsletter block first. Touch targets stay at least 44px, hover-only affordances gain visible equivalents, and no content is hidden behind hover on touch devices.

## What does not exist

- No cookie banner, consent bar, privacy popup or promotional modal of any kind.
- No real photography, logos, charts or audio files; every visual is a labelled placeholder box or drawn with CSS/SVG.
- No real brand, model, customer or article names, and no real statistics presented as fact.
- No working API, account system, checkout, pricing table or sign-up flow; buttons are anchors to `.example` destinations.
- No video hero, no canvas particle background, no scroll-jacking or pinned storytelling sequence.
- No dropdown mega-menus, search overlay, chat widget or language switcher.
- No dark-mode toggle; the page is light paper with at most one inverted closing band.
- No blog index, docs pages or secondary routes; this is a single landing page.

## Build

Build a single self-contained HTML page with inline CSS and a small amount of vanilla JavaScript for the headline scramble, demo-card scenario cycling, tab switching, leaderboard chip toggles, scroll-triggered reveals (IntersectionObserver), the newsletter no-op confirmation and the mobile menu. Use semantic landmarks (header, nav, main, sections with labelled headings, footer), a screen-reader-only plain headline, aria-live labelling on the demo answers region, and proper tab semantics on the evaluation switcher. Draw waveforms, bars and connector lines with inline SVG or CSS transforms. Keep the palette to the measured values in §1 plus the described tints, keep hex usage minimal, and make sure the page works with JavaScript disabled by showing final states by default and enhancing from there.

## Verify

- Headline scramble resolves to readable serif text, replays on reload, and is disabled under reduced-motion and no-JS.
- Demo card cycles scenarios with Next, play/pause/stop controls are labelled, and question rows pop in with the §8A timing.
- Tabs switch panels with keyboard arrows, show a visible focus ring, and crossfade at the specified durations.
- Leaderboard bars grow to their score widths on scroll; category chips toggle an active state.
- Proof numerals, cards and connector lines reveal once on scroll and stay visible when scrolling back up.
- At 390px there is no horizontal scrolling except inside the code panel; header, hero, cards and footer stack as specified.
- No real brand or model names, no `.com` addresses, no cookie banner, and every media area is a labelled placeholder.
- All links point to `.example` destinations or in-page anchors; the newsletter form confirms inline without navigating.
