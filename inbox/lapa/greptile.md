---
title: Verdian — Automate Code Validation
sourceUrl: https://www.greptile.com
siteType: Tech & SaaS
author: tole
tags: code-review, ai-validation, developer-tools, benchmark, diagrams
---

# Verdian — Automate Code Validation

## Role

You are a senior front-end engineer and motion designer rebuilding a
single-page developer-tools marketing site as a faithful, self-contained
replica. The product is an independent validation layer for pull requests:
it reviews, tests, and security-checks every change, whichever coding agent
or human wrote it. Every company, product, person, repository, and figure
in this specification is fictionalised placeholder copy; keep the
structure, proportions, diagram language, and motion behaviour, and use the
fictional copy exactly as written below.

## Goal

Produce one long responsive landing page that feels like a technical
broadsheet crossed with an engineering notebook: pale grey paper with a
faint noise texture, dashed hairline rules, monospace micro-labels in
brackets, hand-drawn-feeling annotations, and dense animated diagrams made
of boxes, arrows, check cards, and plotted curves. The visitor should
understand, in order: (1) validation is automated end to end, (2) setup
takes three steps, (3) automated checking beats one manual reviewer,
(4) recall performance is benchmarked, (5) the method uses a living
knowledge base and routed models, (6) real severe bugs get caught,
(7) it can be self-hosted, and (8) pricing questions are answered in an
accordion before a final call to action.

## Rules

- Build a single page; no routing, no backend, no real sign-up. Buttons and
  links are placeholders.
- Use only the fictional copy in this specification. Never invent real
  company names, real people, real repositories, or real product names.
- Email and link placeholders use the `.example` suffix only, for example
  `hello@verdian.example` and `https://verdian.example/pricing`.
- All logos, avatars, screenshots, and recordings are labelled placeholder
  boxes or simple inline SVG diagrams. Do not hotlink external media.
- Do not include any cookie banner, consent dialog, popup, or tracking
  notice.
- Motion must respect `prefers-reduced-motion`: stop the looping diagrams,
  show reveals in their final state, and remove hover translations.
- Interactive elements need visible focus states and full keyboard
  operation, including the navigation dropdowns, mobile menu, and FAQ
  accordion.
- Keep the bright green as the working accent — announcement bar, hover
  fills, active checks — over an otherwise grey, slate, and white page,
  with pastel tints reserved for diagram cards.

# Replica Specification

## §1 Palette and type

Measured palette (use these values, no others):

- Paper grey `#E9E9E9` — page background, with a subtle noise texture.
- Slate ink `#3D3B4F` — headlines, body text, dashed rules, diagram strokes.
- Signal green `#28E99F` — announcement bar, primary buttons, hover fills,
  passed checks, the winning benchmark curve.
- Seafoam wash `#C5FFD6` — tinted cards, success panels, diagram fills.
- Pale lime `#ECFFA3` — secondary diagram tint, highlights, badges.
- White `#FFFFFF` — cards, code panels, chart surface.
- Orchid pink `#FFACFE` — rare diagram accent for one model or team lane.

Typography: four voices. An expanded grotesque display face carries the
huge headlines with tight leading. A clean humanist sans carries body copy
and buttons. A monospace face, uppercase with wide tracking, carries nav
items, bracketed section labels such as "[ The method ]", step numbers,
and chart annotations. A handwritten script face appears only for small
margin annotations and arrows, as if an engineer marked up the page.
Headlines are large but not viewport-filling; body text is compact.
Buttons are squared-off rectangles with a hard offset shadow that compresses
on press. Cards have thin slate borders, small radii, and dashed inner
dividers. Layout is a centred content shell with dashed vertical rails,
full-bleed tinted bands between chapters, and bracketed mono labels opening
almost every section.

## §2 Announcement bar and fixed navigation

A thin signal-green announcement bar sits above the navigation: "Introducing
Verdian v6" with an underlined "Read the announcement" link and a small
arrow that nudges right on hover. The fixed navigation below it has a
dashed bottom rule, the wordmark "Verdian" at left, and monospace uppercase
items: Why Verdian, Pricing, Features, Enterprise, Blog, Resources. Three
items open full-width dropdown panels on hover or click: "Why Verdian"
(Overview, Examples, Runtime Validation with a Beta badge, Agent,
Independence, Security Review, Learning and Custom Context, CLI,
Partners), "Features" (Knowledge Base, Docs, Examples, Contact sales), and
"Resources" (Customers, Benchmarks, Security). Each dropdown row has a
title and a one-line description. At right: a plain "Contact sales" link
and a solid "Sign up" button. Nav items fill with signal green on hover.
On mobile the items collapse behind a menu button at top right opening a
panel with the same destinations. As the visitor scrolls, the announcement
bar slides away and the navigation compacts to the top.

## §3 Hero — "Automate code validation"

The hero opens with the display headline "Automate code validation" and the
lead: "Verdian reviews, tests, and secures every pull request so you can
confidently automate code validation." Two buttons follow: "Contact sales"
(outlined) and "Start now" (solid green). Beneath, a wide animated diagram
placeholder shows a pull request flowing through three check lanes — Code
review, QA, Security — with small cards, ticks, and connecting arrows
cycling in a loop (see §8A). A social-proof line reads "22,000+ teams use
Verdian", followed by a large testimonial: "What makes Verdian great is how
often it finds real issues. And not lint-style nitpicks either, but the kind
of bugs that would have bitten real users." attributed to "A. FRAMEWORK
AUTHOR — Creator of a popular web framework", beside a labelled avatar
placeholder. The hero is spacious, mostly paper grey, with the diagram as
the only dense element.

## §4 How it works — three steps

Bracketed label "[ How Verdian validates PRs ]", heading "Get started in 5
minutes", and a "Start now" button. Three numbered steps, each with a mono
"STEP 01/02/03" label:

1. **Connect your code provider** — "Choose the repositories Verdian should
   review. Works with the major hosted providers; a legacy version-control
   system is supported for self-hosted teams." Provider logos are labelled
   placeholder chips.
2. **Verdian reviews, tests, and secures each PR** — "Verdian scans and
   runs each pull request, then posts its findings directly on the PR."
   Three stacked check cards illustrate this step: a Code review card
   flagged "P1 — Reconnect warning stays visible" with "QA reproduced" and
   "Security passed" rows; a QA card describing running the PR in a sandbox
   and posting a recording placeholder; and a Security card, "Scanning /
   Resolved — P1 Old token retained", describing guard checks against a
   repository threat model.
3. **Low-risk PRs get approved** — "Optionally, Verdian approves pull
   requests that are clean and within your risk limit. Everything else goes
   through your usual review."

## §5 Bottleneck diagram and benchmark

Heading: "AI automated coding. Now validation is the bottleneck." A
two-panel diagram contrasts "ONE REVIEWER — Manual validation", where four
coding-agent lanes (labelled Agent A, Agent B, Agent C, Agent D) queue into
a single reviewer and exit as "Merged without review: SLOP", against
"PARALLEL CHECKS — Automated validation", where the same lanes fan out
into parallel check boxes. Arrows animate along the lanes in a long loop.

Then bracketed label "[ Validation Bench ]", heading "Every point of recall
matters", and the line "1% better performance means 1 more bug, incident,
or outage that doesn't reach your users." with a "View benchmarks" link.
The chart plots "Recall vs. price" for "Validation Bench v0.1": recall
0–90% on the vertical axis, price per review on a log scale ($0.10 to $10)
on the horizontal axis, eight plotted points labelled Model A, Model B,
Model C, Agent D, Reviewer E, Reviewer F, Assistant G, and "Verdian v6"
highest and furthest left in signal green. The curve and points reveal
with a clip-path sweep when scrolled into view.

## §6 The method — four cards

Bracketed label "[ The method ]", heading "Why Verdian works", line
"Verdian checks every pull request against your codebase and team
standards, whichever agent wrote it." and a "Learn more" link. Four cards
in a grid, each with a mono kicker, a diagram placeholder, a heading, and a
paragraph:

1. **Knowledge base** — "A knowledge base that grows with your code": "A
   living map of your code, app and team standards, so every review checks
   a change against how your system actually works, not just the diff."
   Diagram: Company, Application, and Codebase source chips feeding one box.
2. **Model routing** — "The right model for each step of a review": "Each
   step of a review goes to the model that does it best: frontier models
   for hard calls, small models for speed." Diagram: Assess risk, Verify
   findings, Select context, Trace logic, Generate tests, Submit review,
   each tagged Frontier, Medium, or Small.
3. **Data** — "Verdian leverages data to improve performance": "Verdian
   reviews 2% of hosted pull requests every day. We use this data to
   evaluate new models and techniques against what's live, and ship only
   what's better."
4. **Independence** — "One standard for what ships, whichever agent wrote
   it": a review-history list (Fix keyboard navigation, Retry failed jobs,
   Add workspace roles, with fictional authors and times) and the line that
   a separate reviewer checks whether the result meets the requirement.

## §7 Examples, enterprise, stories, blog, FAQ, footer

Examples: heading "The best AI code reviewer for codebases of all sizes",
subline about millions of PRs a week, then "Three bugs that should not hit
prod": three cards, each with a fictional repository name, star count, a
short code-diff placeholder, a P1 finding, and a developer reply —
"Unbalanced release wipes context" ("Nice catch! Fixed."), "Remote version
enables shell injection" ("Oops. Yeah that's very true."), and "Cleanup can
wipe your home directory" ("Valid, fixed."). A "See more examples" link
closes the section.

Enterprise: bracketed label "[ Available with Verdian Enterprise ]",
heading "Self-host Verdian on your infrastructure", copy about deploying
with containers or orchestration and choosing your own model endpoints, an
"Explore self-hosting" link, and three columns: Private cloud, On-premises,
Air-gapped.

Customer stories: bracketed label "[ CUSTOMER STORIES ]", heading "What
engineering teams get from Verdian", four stat cards — "75%+ reduction in
average time to merge", "~5,700 issues surfaced per month", "~25,000 pull
requests reviewed", "100,000+ bugs caught" — each with one sentence and a
"Read case study" link.

Blog: bracketed label "[ VERDIAN BLOG ]", heading "Learn how software is
evolving", two post cards tagged "[ PRODUCT ]": "Introducing Verdian v6"
and "Introducing Verdian Plus and Apex", each with a summary and "Read the
post" link.

FAQ: bracketed label "[ FAQ ]", heading "Questions", and a seven-item
accordion — how it differs from coding agents; why not build your own
reviewer; why switch from an existing AI reviewer; what code validation
is; where it is used; whether it can be self-hosted; and how pricing works
(credits, tiers, and per-review costs in fictional round numbers). One item
open at a time. A "Can't find your answer here? Get in touch." line follows.

Final call to action: "Verdian is building the code validation layer so you
can get back to shipping" with "View pricing" and "Start now" buttons.
Footer: four link columns — Product, Company, Resources, Support — plus
Socials, all links pointing to `https://verdian.example/...`, and the line
"© 2026 Verdian Labs, Inc."

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals. Anything not observed is marked "not recorded" —
never invent a duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero headline | Fade up from 8px below | 700ms | ease-out | Rendered capture + stylesheet keyframes |
| Page load | Hero lead and buttons | Fade up, delayed | 600ms, 200ms delay | ease-out | Rendered capture + stylesheet keyframes |
| Scroll | Announcement bar | Slides up and fades as nav compacts | 700ms | cubic-bezier(0, 0, 0.2, 1) | Rendered capture |
| Scroll | Fixed navigation | Top/left/right and border widths settle | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Hover / click | Nav dropdown panels | Opacity, transform, and visibility toggle | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Hover | Nav items, links, buttons | Colour and background fill to green | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, hundreds of transitions |
| Hover | Small arrow glyphs | Translate a few px right | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Scroll into view | Diagram points and markers | Opacity fade with overshoot scale settle | 200ms opacity, 350ms scale | ease-out; cubic-bezier(0.34, 1.56, 0.64, 1) | Rendered capture |
| Scroll into view | Section blocks | Opacity fade | 400ms | ease-out | Rendered capture |
| Scroll into view | Hero diagram | Opacity fade in | 500ms | cubic-bezier(0, 0, 0.2, 1) | Rendered capture |
| State change | Panel content (script-driven) | Fade/slide | 500ms | ease-out | Rendered capture + script literals |
| Scroll into view | Benchmark curve | Clip-path sweep reveal | 900ms (one 1100ms pass on mobile) | linear | Rendered capture |
| Idle loop | Check-card diagram (bars, steps, spinners) | Sequenced grow/step/pop cycle | 8000ms, infinite | linear | Rendered capture |
| Idle loop | Card spinner glyph | Rotation | 900ms, infinite | linear | Rendered capture |
| Idle loop | Validation-flow diagram lanes | Arrows and colour pulses travel the lanes, phase-offset per lane | 20800ms, infinite | linear | Rendered capture |
| Idle loop | Outer flow loop | Slow full-cycle pulse | 62400ms, infinite | linear | Rendered capture |
| Idle loop | Logo or ticker marquee | Seamless horizontal loop of duplicated items | 30000ms | linear | Stylesheet keyframes only |
| Click | FAQ accordion open/close | Height and opacity | not recorded | not recorded | Not observed |
| Click | Mobile menu open/close | Panel reveal | not recorded | not recorded | Not observed |
| Hover | Buttons | Hard shadow compresses on press | 50ms transform/shadow, 150ms colour | ease-out | Stylesheet transitions only |

General motion character: interaction feedback is fast and standard —
150ms colour fills with cubic-bezier(0.4, 0, 0.2, 1) — while entrances are
slower ease-out fades (400–700ms) and the diagrams run on long, patient
linear loops (8s, 20.8s, 62.4s) that make the page feel like machinery
idling. One overshoot ease, cubic-bezier(0.34, 1.56, 0.64, 1), is reserved
for diagram points popping in.

## Responsive

Breakpoints at roughly 640px, 768px, 1024px, and 1280px, with extra
scaling on very wide screens. Desktop (1440×900 reference): fixed nav with
dropdowns, three-step and four-card grids, two-panel bottleneck diagram,
full-width benchmark chart; the page is long, roughly eleven viewport
heights. Mobile (390×844 reference): nav collapses behind the menu button,
grids stack to one column, the bottleneck panels stack, chart labels shrink
but stay legible, stat cards stack, and the page grows to roughly fifteen
viewport heights. The looping diagrams keep the same durations on mobile.
Touch targets stay at least 44px. No horizontal scrolling at any width;
diagram lanes and the chart must clip inside their containers.

## What does not exist

- No cookie banner, consent dialog, popup, or newsletter modal.
- No pricing table, cart, checkout, or login form on this page.
- No blog index, search, or documentation reader — links are placeholders.
- No real logos, screenshots, recordings, or external embeds — labelled
  placeholder boxes and inline SVG diagrams only.
- No chat widget, no analytics, no third-party scripts.
- No additional pages: every destination is a `.example` placeholder link.

## Build

Build as a single self-contained page (semantic HTML sections per chapter,
one stylesheet, one script). Draw the hero, bottleneck, method, and
benchmark diagrams as inline SVG so their lanes, points, and curves can
animate with CSS keyframes on the measured loop durations, phase-offset
with negative delays. Use IntersectionObserver for scroll reveals
(opacity 400ms, points popping with the overshoot scale), a scroll listener
for the announcement-bar slide and nav compaction, hover-plus-click
dropdowns with aria-expanded and Escape to close, and a one-open FAQ
accordion with arrow-key navigation. Placeholder media are bordered boxes
with centred captions in the seafoam and lime tints. Gate all looping and
staggered motion behind `prefers-reduced-motion`.

## Verify

- Page renders at 1440×900 and 390×844 with no horizontal overflow and no
  console errors.
- Hero headline fades up in about 700ms, lead follows at 600ms after a
  200ms delay; both appear instantly under reduced motion.
- Announcement bar slides away over about 700ms on scroll; nav compacts in
  about 300ms; dropdowns toggle in about 200ms and close on Escape.
- Hover fills on nav items and links run about 150ms; arrow glyphs nudge.
- Benchmark curve sweeps in about 900ms when scrolled into view, with the
  green point highest and furthest left.
- Check-card diagram loops in 8s, validation lanes in 20.8s, outer pulse
  in 62.4s; all stop under reduced motion.
- FAQ accordion opens one item at a time, keyboard operable; mobile menu
  opens and closes cleanly.
- Palette limited to the seven measured hex values in §1; every link and
  email uses `.example`; no real brand, person, or repository names.
- No cookie banner or popup anywhere.
