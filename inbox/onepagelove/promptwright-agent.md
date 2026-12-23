---
title: Promptwright — a terminal coding agent that learns your habits
sourceUrl: https://langbase.com/
siteType: Tech & SaaS
author: tole
tags: terminal, ai-agent, developer-tools, pricing, dark-ui
---

# Promptwright — a terminal coding agent that learns your habits

## Role

You are a senior front-end engineer building a single-page marketing site for Promptwright, a fictional terminal-based coding agent. The page must feel like a dense, confident developer product: monospace labels, hairline borders, numbered feature rows, terminal windows, diff panels, pricing tiers, testimonials, an FAQ accordion, a changelog strip, and a large closing call to action. Everything is fictional — the brand, the people, the companies, the model names, the prices, the statistics, and every line of copy. Media is represented by clearly labelled placeholder boxes; no real logos, screenshots, videos, or photographs are required or permitted.

## Goal

Recreate the structure, rhythm, density, and motion character of a long-form developer-tool landing page: a sticky top navigation, an oversized hero headline with an install line, a seven-item feature index beside a sticky terminal panel, a grid of short demo-video cards, a desktop-app showcase with an embedded workspace mock, a manifesto section about generic generated code, a learning-model section with a before/after terminal comparison, a model catalogue with pricing tiers, social proof, a benefits stack, an FAQ, a changelog, and a footer. The result should read as one continuous bordered sheet rather than a set of floating cards.

## Rules

- Fictional content only. Invent the brand voice, names, numbers, prices, and quotes; never copy real product names, real people, real companies, or real model names.
- Use only the seven measured colours listed in §1. Do not introduce additional hex values anywhere, including shadows, gradients, charts, and placeholder boxes. Tints must come from opacity over those colours.
- Typography is described by character only. Do not name or load a proprietary typeface; use a neutral grotesque sans for headlines and body, a clean monospace for labels, code, and terminal text, and an occasional serif italic for a single accent word.
- No cookie banner, consent dialog, chat widget, newsletter popup, or exit-intent overlay of any kind.
- All links are inert placeholders pointing at `#` or at `.example` addresses. The install line is fictional text, not a real package name.
- Placeholder boxes must be labelled with what they stand for, for example `[ Video placeholder — 74-second product tour ]`.
- Motion timings come only from the Motion Table in §8A. Where the table says "not recorded", do not invent a duration; either omit the animation or keep it instantaneous.
- Respect `prefers-reduced-motion`: looping and entrance animations must be disabled or reduced to a plain opacity change.
- The page is one long scroll. No routing, no real authentication, no working checkout; buttons are visual affordances with hover and focus states only.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Paper background: `#fafafa` — the dominant page surface, warm-neutral off-white.
- Ink: `#18181b` — near-black text, terminal panels, and the footer band.
- Violet wash: `#a599e9` — the primary accent; headline highlight words, active states, chart fills, and selection colour.
- Deep indigo: `#2d2b55` — dark section panels, terminal headers, and the pricing highlight card.
- Mint: `#a7eadc` — success ticks, "learned" chips, diff additions, and small status dots.
- Peach: `#f6d1ac` — warm secondary accent for warning-free highlights, avatar placeholders, and one pricing tier.
- Rose: `#f3b5d2` — soft tertiary accent for testimonial markers, diff removals at low opacity, and decorative grain blocks.

Borders are hairlines of ink at roughly 10–15% opacity. Grain and noise textures are ink or violet at very low opacity with an overlay blend, never a new colour. Dark panels invert to ink or deep indigo with paper text and violet or mint accents.

Type character: headlines are a tight-tracked grotesque sans, weight 500–600, line-height near 1.02, sizes stepping from about 56px on desktop down to 34px on small screens. Section eyebrows and index numbers are monospace, 11–13px, uppercase or prefixed with a double slash, letter-spacing slightly tight. Body copy is 15–17px sans at 1.55 line-height, muted ink at 70% opacity. Terminal and code text is 12–13px monospace at 1.6 line-height. Buttons are 14px medium sans. Prices use large tabular figures around 44px. One accent word per major section may switch to a serif italic for contrast.

Layout system: a centred column with a maximum width near 1280px, divided by full-bleed hairline rules. Sections are separated by borders, not whitespace alone. Corners are mostly square or barely rounded (4–12px); pills use a full radius. Dense grids use 1px gaps over a border-coloured background so the grid lines read as hairlines.

## §2 Sticky navigation and announcement

A sticky top bar, paper background at high opacity with a hairline bottom border, height about 56px. Left: a small square logo placeholder box labelled `[ Logo ]` beside the wordmark "Promptwright" in medium sans. Centre or right: text links — Docs, Features, Pricing, Contact — 14px, muted ink, darkening on hover. Two small monospace plan badges, "SOLO" and "STUDIO", sit before a filled ink "Sign Up" button with paper text and a small radius. On mobile the links collapse behind a single icon button at the right edge; the wordmark and Sign Up remain visible.

Directly under the bar, a slim announcement strip in deep indigo with paper monospace text: "Promptwright 2026 Wrapped is here — check yours" with a right arrow. It is one line, centred on desktop, left-aligned and truncating on mobile.

## §3 Hero

The hero opens with a pricing teaser card row: a bordered card reading "STUDIO — $12/mo with up to $120 credits, ~40 models (best low-cost coding plan)" in monospace, beside a small violet badge. Below it, the oversized headline across three lines: "Meet the coding agent / built for / open models." with "open models" in violet, followed by a muted line "Promptwright." The headline is left-aligned, tight tracking, with the double-slash eyebrow motif absent here — the size carries it.

Under the headline, a paragraph of at most three lines: "Promptwright is the coding agent built for open models. It repairs broken tool calls on every model, keeps read and shell tools token-lean, holds a 98%+ cache hit rate, and continuously learns your coding habits. 900K+ developers. 25K+ paying teams." All figures fictional.

Then a row with a filled ink "Download" button and a bordered install pill containing monospace text `install promptwright` with a copy icon; clicking the pill shows a brief "Copied" state (timing not recorded — keep it simple). A blinking block cursor follows the install text, animated as in §8A.

Below, a wide terminal placeholder panel in ink: window chrome with three dots, a tab labelled "session", and several lines of fictional terminal output — a prompt line, a plan checklist with mint ticks, a diff summary with mint additions and rose removals, and a final "Done — tests passing" line. Label the panel `[ Terminal session placeholder ]` in its corner. A stat strip under the panel reads "Code 8× faster. Reviews 2× quicker. Bugs 4× fewer." in large sans with violet numerals, followed by "Start with $2/mo or $12/mo, get up to $120 in credits."

## §4 Feature index with sticky terminal

Section eyebrow: `//` in muted monospace, then the heading "the coding agent for open models." in large tight sans, with a muted sub-line "Ships. Fixes. Tests. Refactors. Learns you, all the while." Two small links, "Explore all features" and "Docs", sit at the right.

The body is a two-column split. Left column: seven numbered feature rows, each with a monospace index (01–07), a 20px medium title, and one or two lines of muted description, separated by hairlines:

1. Always learning — every accept, reject, and edit is a signal that becomes a project-level skill.
2. A mode for every moment — interactive terminal, headless flag, background sandbox.
3. Best-in-class tools, built in — file operations, search, shell, extended thinking.
4. It remembers, so you don't have to — custom agents and persistent memory across sessions.
5. Hackable out of the box — reusable skills, commands, servers, plugins.
6. Even better together — share sessions and push habits across the team.
7. Your design partner — one command, many modes; audits and reships your interface.

Right column: a sticky panel (sticky within the section on desktop) showing a miniature project tree headed `~/project`, the seven feature names as a selectable list, and a small terminal readout that changes its caption per selected row. Selecting a row highlights it with a violet wash and updates the caption; the transition timing is in §8A. On mobile the panel stacks above the rows and is not sticky.

## §5 Demo video grid

Eyebrow `//` plus heading "Take a closer look." Below, a dense hairline grid of video cards, four across on desktop, two on tablet, one on mobile. Each card: a 16:9 placeholder box labelled `[ Video placeholder ]` with a centred play triangle in a bordered circle, a monospace index, and a one-line fictional title such as "Promptwright in 74 seconds", "Hooks that block unsafe commands", "Cloud sessions with sandboxes", "Planning and implementation models", "Resume where you left off", "Screenshots as prompts", "Writing tests without the tears", "Fork any session". Show twelve cards and a footer line "36 demo videos. More on our channel →". Hovering a card darkens its placeholder slightly and nudges the play circle; use the colour/background transition from §8A.

## §6 Desktop app showcase

Eyebrow `// desktop app`, heading "Code with your agent." and a muted line "Review changes, run commands, and preview your app in one workspace." A "Download for desktop" button and a muted note "Available for all major desktop systems · Read the docs".

The showcase is a large bordered workspace mock, built entirely from labelled placeholder regions: a left sidebar with a search field ("Search ⌘K"), "New thread", "Pull requests", and a thread list; a centre column with a conversation — a user prompt bubble, a "Worked · 11 steps" line, shell and read-file rows, an edited-files summary with mint `+8` and rose `−2`, and a root-cause paragraph ending "Result: zero colour flash, zero layout shift."; a right column with tabs (Changes / Browser / Terminal / Files), a diff view with line numbers and one mint added line and one rose removed line, and a commit box. A bottom terminal strip shows a passing test run. Three small platform cards rotate in a dock beneath the mock, cycling position, scale, and rotation on the long loop recorded in §8A; each card is labelled with a fictional platform name. On mobile the mock collapses to the centre column only, with the sidebar and right column hidden, and the dock cards stack statically if motion is reduced.

## §7 Manifesto — stop patching generic code

Eyebrow `//` plus the heading "stop patching generic output." repeated once as a muted echo line. Then a two-part statement: "Generic. Not yours." in ink, followed by muted text explaining that models generate code in nobody's patterns, and that the alternative is coding the way you think, with your own habits accelerating flow.

Next, a bordered panel headed "harness, not the model" with the claim "Open models work best inside Promptwright." Three stat blocks: "Free — 800K tool-call repairs per 1T tokens", "98%+ cache hit rates", and "Token-lean read and shell tools, benchmarked across ten harnesses". A small bar-chart placeholder in violet and mint illustrates the comparison, labelled `[ Benchmark chart placeholder ]`.

Then the learning model introduction: "Hello, habits." followed by a sentence about a model that pairs a language model with your coding habits. A three-stage diagram — `[ Input ]`, `[ Thinking ]`, `[ Output ]` — connected by hairlines, with three captions: "Continuous learning — every accept, reject, and edit is a signal", "Auto-generating skills — patterns become reusable skills, no rules to write", and "Push to team — one command, the whole team pulls instantly". A terminal card shows a session ending with mint "LEARNED" chips: "fast scripts over slow scripts", "tabs over spaces", and a summary "✓ 12 habit learnings".

## §8 Before and after — habit-1

Eyebrow `// habit-1`, heading "habit-1: the first coding agent that learns your habits", with the install pill and a Docs link repeated.

Two terminal panels side by side (stacked on mobile). Left, headed "Without habits — other agents, the same play": a fictional transcript building a small date CLI, interrupted three times by corrections about language, bundler, and test runner, ending in frustration lines "Stuck. Generic output." and "leave it, I'll do it myself!" Right, headed "Promptwright, after it learns you": the same prompt, a "checking your habits…" line, a checklist of learned preferences with empty square markers, a TODO line, and a clean finish — "Done! Built a date CLI with your stack. Run `date-cli` to try it." — plus a follow-up exchange where adding a health route is answered with "Learned how you build APIs". Additions are mint, interruptions rose, prompts paper on ink. A blinking cursor ends the right panel.

## §9 Models and pricing

Eyebrow `//`, heading "Subscribe. / Be a Studio member." with the second line muted. A model catalogue strip lists fictional model names in monospace rows with small square logo placeholders: "Aurora Flash 2.1 (latest)", "Basalt-5", "Cobalt Hy2", "Drift K2", "Ember M3", "Fable 3.7 Flash", "Gale 3.7 Max", and a final row "40+ models". No real model or vendor names anywhere.

Pricing is a hairline grid of five tiers. The highlighted tier, Studio at $12/mo, sits on deep indigo with paper text, a "Best value plan" badge, "up to $120 credits", "~40 models", and a filled violet "Subscribe to Studio" button. The other tiers on paper: Go $2/mo, Provider $18/mo, Pro $24/mo, Max 10× $120/mo, Max 20× $240/mo — present four of these plus Studio so the grid stays five across on desktop, stacking on mobile. Each tier lists three short fictional bullet lines (credits, models, seats) and a bordered button. A muted line under the grid: "Built to scale. See full pricing →". Prices are invented and must not match any real plan.

## §10 Social proof

Eyebrow `// Community`, heading "Developers love it. / Founders, too." with follow links "Follow on social" and "Follow on professional network" as inert placeholders.

Three testimonial blocks in a hairline grid. Each has a small category label ("Learns your habits", "Open models, premium output", "Very impressive growth"), a quote of two or three sentences in 17px sans, and an attribution with a circular avatar placeholder, a fictional name, and a fictional role such as "Mara Lindqvist — Founder, Northwind Tools", "Devon Achebe — Partner, Fieldstone Capital", "Priya Nair — Staff Engineer, Loopwire". Below, two short social-post placeholder cards with avatar boxes, fictional handles, one-line posts, and "Read full post" links, plus a "See all the love →" link. No real people, handles, or companies.

## §11 Benefits stack

Eyebrow `//` plus heading "take charge of your code." with a muted echo. Four large statement rows, each a two-line headline with the second line muted: "Code 8× faster. Built for your architecture, not the internet's." / "Reviews, in half. Cleaner code, first try." / "Speed, 8× of it. Tuned to the way you work." / "Bugs, slashed 4×. Fewer bugs, more ship." Rows are separated by hairlines, type around 36px desktop. A closing line "Start building, with your habits." and a filled "Get started ›" button with the caption "Install. Sign in. Code."

## §12 FAQ

Eyebrow `// faq`, heading "Questions, answered." and a muted intro "Everything that usually comes up before a team installs. Still curious? Read the docs, or join the community." Seven accordion items with hairline separators and a plus/minus marker: how it differs from editor assistants; why open models work well inside it; what "learns my habits" means; which models are available and whether you can bring your own; where skills and memory live; how teams share habits; what it costs. Answers are two to four sentences of fictional copy, consistent with the invented figures above. Only one item open at a time; the open/close motion uses the opacity and visibility transitions in §8A, and the chevron or marker rotates — exact rotation timing not recorded, so keep it tied to the same transition.

## §13 Changelog and closing call to action

Eyebrow `// ship`, heading "Changelog", a version line "v1.84.0 — 412 releases shipped", and four rows tagged FEAT or FIX in monospace chips (mint for FEAT, peach for FIX) with one-line fictional entries about keyboard shortcuts, credit selection at login, cancelled-turn handling, and queued prompts. A "Read full changelog →" link.

Closing band on ink: eyebrow `//`, heading "Take charge of your code." in paper, a muted line "The coding agent for open models, with your habits. Install, sign in, and start coding.", the install pill inverted, a "Read the docs" link, and a small line "$2/mo Go plan · Cancel any time". A large muted "+900K" figure and the sentence "Ready to code with your habits? Join 900K+ developers who stopped fixing generic code and started shipping." sit above the band.

## §14 Footer

Paper background, hairline top border. Four link columns with monospace headings — Product (About, Mods, Desktop, Models), Resources (Docs, Changelog, Pricing, Blog), Company (Brand, Security, Careers, Contact), Learn (Skills, Features, Extensions, Community) — all inert links. A row of social placeholder boxes. Bottom line: "© 2026 Promptwright, 14 Example Row, Testville. All rights reserved." and a language selector reading "English". Contact address, if shown, is `hello@promptwright.example`.

## §8A Motion Table

Evidence priority applied: rendered capture first, then measured stylesheet values, then script literals. Rows marked "not recorded" were not observed and must not be given invented timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero column | Fade in while rising a few pixels | 300ms | linear overall, ease per keyframe | rendered, both viewports |
| Page load / scroll into view | Section blocks | Fade in, rising 10px | 500ms | ease-out | rendered on mobile; stylesheet keyframes agree |
| Continuous | Install-line cursor | Blink on/off at the midpoint | 1000ms, infinite | linear | rendered, both viewports |
| Continuous | Desktop dock cards (3) | Cycle position, scale to 0.7, rotate ±12deg, opacity to 0.65, staggered by negative delays of 0 / −3000 / −6000ms | 9000ms, infinite | cubic-bezier(0.65, 0, 0.35, 1) per stylesheet; rendered easing reported linear | rendered on mobile; stylesheet |
| Hover | Nav links, buttons, cards | Colour and background-colour shift | 150ms mobile / 300ms desktop | cubic-bezier(0.4, 0, 0.2, 1) | rendered, both viewports |
| Hover / scroll reveal | Cards and rows | Opacity fade | 150ms and 300ms variants | cubic-bezier(0.4, 0, 0.2, 1) | rendered on mobile |
| Hover | Small interactive elements | Transform nudge | 200ms | ease | rendered on desktop |
| Accordion open/close | FAQ panels | Opacity plus visibility toggle | 200–300ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered on mobile |
| Menu open | Mobile navigation | Enter fade/slide | 150–300ms | linear overall, ease per keyframe | rendered on mobile |
| Menu close | Mobile navigation | Exit fade | 150ms | linear overall | rendered on mobile |
| Continuous | Status dot | Pulse opacity | 2000ms, infinite | linear overall | rendered on mobile |
| Scroll into view | Staggered list items | Fade in from −8px horizontal offset | not recorded | ease-out (stylesheet) | stylesheet keyframes only |
| Scroll into view | Grid panels | Clip-path reveal left to right | not recorded | not recorded | stylesheet keyframes only |
| Load | Announcement / takeover panel | Slow scale to 1.045 with a delayed fade | 8000ms scale; 400ms fade after 300ms delay | cubic-bezier(0.2, 0.6, 0.3, 1); ease-out | stylesheet only |
| Hover | Chevron affordances | Slide 2px with opacity swing | 1500ms, infinite | ease-in-out | stylesheet only |
| In view | Scan line over panels | Translate from −100% to 200% vertically | 2000ms, infinite | linear | stylesheet only |
| In view | Data-stream bar | Translate −100% to 100% horizontally | 1500ms, infinite | ease-in-out | stylesheet only |
| Stamp-in | Badges | Scale 1.3 rotate −3deg, settle through 0.95, end at 1 | 400ms | ease-out | stylesheet only |
| Ping | Notification dot | Scale 1 to 2 while fading out | 300ms, forwards | ease-out | stylesheet only |
| Typewriter | Terminal headline | Width 0 to 100% | not recorded | not recorded | stylesheet keyframes only |
| Copy install line | Install pill | "Copied" state swap | not recorded | not recorded | not observed |
| Video card click | Demo grid | Playback | not recorded | not recorded | placeholder only; do not implement real playback |

General transition character from the stylesheet: colour and opacity transitions cluster at 150ms ease; transform transitions at 250–600ms with an overshoot curve cubic-bezier(0.34, 1.56, 0.64, 1) for playful elements and cubic-bezier(0.22, 1, 0.36, 1) for panel entrances. Use those curves only where a row above supports them.

## Responsive

Breakpoints measured in the stylesheet cluster at 360px, 560px, 767/768px, 1023/1024px, 1100px, and 1279/1280px, with rem-based steps at 40rem, 48rem, 64rem, 80rem, and 96rem. Behaviour: above 1024px the feature index is two columns with a sticky panel, the video grid is four across, pricing is five across, and the workspace mock shows all three columns. Between 768px and 1023px the video grid drops to two across, pricing wraps, and the workspace mock hides its right column. At or below 767px everything stacks to one column, nav links collapse behind an icon button, the sticky feature panel becomes static, headline sizes step down, and tap targets grow to at least 44px. At or below 560px the announcement strip truncates and pricing cards go full width. Hover effects are gated behind a hover-capable media query so touch devices do not get stuck states. Both a 1440×900 desktop viewport and a 390×844 mobile viewport were captured, so both layouts above are evidence-based; intermediate widths follow the breakpoint rules rather than direct observation. The mobile page is much taller than the desktop page because every grid stacks.

## What does not exist

- No cookie or consent banner, and no consent settings control.
- No real authentication, checkout, payment form, or account dashboard.
- No real video playback, audio, or embedded third-party players — placeholders only.
- No real logos, brand marks, model-vendor icons, photographs, or screenshots.
- No blog, documentation pages, or secondary routes; this is a single page with inert links.
- No chat widget, support bubble, newsletter form, or popup of any kind.
- No light/dark theme toggle; the paper-and-ink scheme is fixed.
- No search functionality; the workspace search field is a visual placeholder.
- No carousel controls, pagination, or infinite scroll; grids are finite and fully rendered.

## Build

Build as a single static page with semantic landmarks: header, main with one section per numbered part above, and footer. Use CSS custom properties for the seven palette colours and reference them everywhere; no other hex values may appear. Implement the hairline grid system with 1px gaps over a border-coloured background. Terminal panels are preformatted text blocks with spans for mint additions, rose removals, and muted prompts. The FAQ uses native disclosure semantics or buttons with aria-expanded. The feature index selection and mobile menu are the only interactive state; both must work with keyboard focus and visible focus rings in violet. Entrance animations trigger once when a section enters the viewport, using the durations in §8A, and are disabled under reduced-motion. Placeholder boxes carry visible labels and a subtle diagonal hatch in ink at low opacity. Keep total imagery at zero: icons are inline SVG strokes or text glyphs such as `//`, `→`, `✓`, and `⌘K`.

## Verify

- Count distinct hex colours in the final stylesheet: exactly the seven from §1, no more.
- Check that no real brand, person, company, model, or platform name appears anywhere in visible copy.
- Confirm the install pill, buttons, and links are inert and point only to `#` or `.example` addresses.
- Tab through the page: nav, feature rows, FAQ, and footer links all reachable with a visible focus state.
- Resize through 1440, 1024, 768, 560, and 390 widths: grids collapse as specified, nothing overlaps, no horizontal scroll.
- Enable reduced motion: blinking cursor, dock rotation, and entrance animations stop or become plain fades.
- Verify motion durations against §8A one by one; anything marked "not recorded" has no invented timing.
- Confirm there is no cookie banner, chat widget, popup, or theme toggle in the rendered page.
