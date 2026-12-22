---
title: Fieldstack — The Operating System for Industrial Work
sourceUrl: https://ciridae.com/
siteType: Tech & SaaS
author: agot
tags: industrial ai platform, engraved hero, live operations cards, agent approvals, editorial paper layout
---

# Fieldstack — The Operating System for Industrial Work

## Role

You are a senior front-end engineer and motion designer building the homepage of a fictional industrial software company. The reference is an editorial, engraved-paper marketing page wrapped around a dense simulated product: a cream ground with navy ink, a serif display headline, four engraved industry plates, and then a long sequence of live-looking operations cards in which agents draft estimates, invoices, and schedules and a person approves each exception. The page teaches, runs, and improves in three acts, then closes with industries, security, and a booking call. You care about exact measured timing, hairline rules, mono labels, and honest labelling of what was measured and how.

## Goal

Build one self-contained homepage that recreates the reference structure and behaviour: a top bar with two mega menus, a serif hero over engraved placeholder plates, an operating-system section with a cash-flow chart card and a decision queue, an autonomy section with an agent scorecard and activity ledger, a people-and-decisions section, three acts covering teaching, running, and improving the system, a how-we-work section, an industries band, a data-and-rules security section, a closing booking call, and a footer with a repeating marquee line. Every company, person, street, client, model, and figure is invented for the fictional company in the title above. All engravings, photographs, charts, and logos are labelled placeholder panels or inline drawings that keep the sizing and motion specified below; nothing is copied or hotlinked.

## Rules

- Invent every word of visible copy. Do not reuse any real company, person, street, client, product, model, slogan, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder panels with short text labels for every engraving and photograph, for example an engraved tower-crane plate placeholder, keeping the aspect handling specified below. Charts and sparklines are inline SVG you draw from invented data.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence, for example by following it with a short clause. Write money-like figures as plain numerals with a unit word such as credits, with no currency symbol and no currency code anywhere on the page.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, stagger steps, and easing curves. Each row is labelled by evidence source: CDP-rendered rows were recorded from a real browser session that loaded the page, waited for hydration, clicked approval controls, and scrolled; CSS-measured rows were read from served stylesheets; JS-measured rows were read from served scripts. Implement every row faithfully and do not invent extra states around them.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML with three inline style blocks totalling about 421000 characters, two script bundles, and rendered capture sessions. Early capture passes recorded zero animation events because the page hydrates slowly and its scripted scenes stay hidden behind a fail-open timer of 8000ms until the client bundle signals readiness; a long media-blocked pass that waited about 20 seconds for hydration, clicked approval controls, and scrolled recorded 148 animation events. Rows labelled CDP come from that pass. The loader cover described in section 3 was not rendered in capture because the reference skips it for automated browsers; it is described from inline script and CSS, labelled JS and CSS measured.
- Reduced motion is a first-class requirement. The reference ships a real reduced-motion branch, described in section 8A, and your build keeps it and adds the global fallback in the Responsive section.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. Fonts may be loaded from a public font service or substituted with the free alternatives named in section 1. There is one canvas seal drawing in the reference; reproduce it as an inline SVG seal placeholder. There is no video and no audio anywhere in this design.

# Replica Specification

## §1 Palette and type

Two palettes interlock: an engraved editorial palette for the marketing shell and a neutral product palette for the simulated operations cards. Measured values:

- Paper: #F3EFE4, the page ground wherever the top bar or hero is present, with deep paper #EBE4D2 for inset plates.
- Ink navy: #1F3B57 for editorial type, soft ink #4A6380 for secondary editorial text, deep navy #14273B for the industries band ground, and cream #EFE9DA for type on that band.
- Rule lines: navy at 32 percent opacity for editorial hairlines, navy at 16 percent for faint rules.
- Product ink: #101216, with a full opacity ramp at 90, 80, 70, 60, 50, 40, 30, 20, 14, 10, 8, 6, and 4 percent for product text, edges, and fills. Product body text is #4F535C and faint text #646872.
- Product card: #FFFFFF ground, edge line product ink at 10 percent, hairline at 8 percent, radius 6px for cards, 4px for inner panels, 3px for chips.
- Accents: indigo #4855D8, violet #9142C8, and burnt orange #C8561E as the three series colours; live blue #3B55DD; up green #17743A, down red #C0362A, amber #95560A for status.
- Shadows: card shadow 0 1px 2px at 6 percent plus 0 12px 28px -16px at 30 percent; sheet shadow 0 40px 100px -30px; pop shadow 0 18px 40px -16px plus 0 2px 6px. All shadows are blue-black, never grey.

Typography pairs a condensed grotesque for editorial display, a serif italic for emphasis words, and a mono for labels, with a neutral sans and mono inside product cards. Free alternatives: Archivo Narrow or Oswald for the condensed display, Instrument Serif or Newsreader italic for emphasis, Roboto Mono or Geist Mono for labels, Inter for product sans. Measured behaviour:

- Hero H1: serif-accented display at about 48px on a 390px phone, scaling up fluidly on desktop, tight line height near 1.05, with one word set in serif italic. Section H2 headings follow the same pairing at roughly half the hero size.
- Kickers: mono, uppercase, small, letter-spaced, flanked by hairline rules and pipe ornaments in the pattern of a vertical bar, a middle dot, the label, a middle dot, a vertical bar.
- Product card titles: 15px, weight 500, line height 1.4. Product body: 13px to 14px. Product labels: mono 11px uppercase. Numerals in cards use tabular figures.
- Gutter: a fluid clamp starting at 16px and growing with viewport width, centring content in a wide column with editorial margins.

Corners are square in the editorial shell and 6px inside product cards. Editorial separation is hairlines; product separation is card edges and soft shadows. Do not mix the two languages.

## §2 Top bar and menus

A cream top bar carries the invented wordmark left, primary navigation centre, and a booking button right, with a menu button on small screens. Navigation has four entries in the pattern of the system, modules, industries, and how we work, plus an about link. The modules entry opens a mega menu listing ten invented workflow modules in the pattern of billing, commissions, support, estimating, monthly close, payables, quoting, scheduling, and takeoffs, closing with an all-modules link. The industries entry opens a menu with five invented sectors. Menu links transition background and colour over 200ms, and menu panels use the sheet-in rise of section 8A. The booking button is navy ground with cream type, transitioning background and colour over 150ms. On small screens the navigation collapses behind the menu button into a full-width sheet.

## §3 Loader cover and hero

On a first visit in a session, before first paint, a navy loader cover shows the invented mark at rest in cream, which then bounces; it lifts after 4000ms if the loader never starts, is skipped under reduced motion, and is recorded in session storage so it plays once per session. This behaviour is JS and CSS measured, not rendered in capture. Implement it exactly with those timings and the session-storage contract.

The hero sits on paper. A mono kicker, then the H1 in the pattern of the operating system for industrial work, with the middle word in serif italic, then a one-line subheading in the pattern of for the businesses that run the physical world, invented for your company, then a single call-to-action link with pipe ornaments in the pattern of see your operating system. Below, four engraved placeholder plates in a row, each a labelled panel in the pattern of tower cranes over a building site, a line worker in a bucket truck, a forklift in a warehouse aisle, and transmission towers, drawn as navy line work on paper with a narrow crop variant for small screens. The plates are static; their motion is the card choreography that follows, not parallax.

## §4 The operating system section

A kicker and an H2 in the pattern of start with one module, end with an operating system, with a two-line invented explanation. Below, a product scene: a wide cash-flow card with an invented headline figure in plain numerals plus a unit word, three stat blocks, a twelve-month area chart drawn as inline SVG with month labels, and beside it a decision queue card headed needs you with a waiting count and a try-it button. The queue holds a long list of invented exception rows, each with a street-style invented title, an agent role label, a one-line reason, an ask-an-agent input, and an approve button. Rows are 400px-max product cards with 16px by 20px padding. Approving a row collapses it: height animates to zero with the easing in section 8A, the next row slides up, and a fresh row enters from above with a fade and drop. Under the scene, six stage stats in the pattern of sell, estimate, schedule, deliver, bill, and collect, each a label, a large invented figure, a unit, and a month-over-month delta in green or red. Then a ledger card: a today count, an agents-on-target line, six agent rows with percentage bars, a pipelines line, a data-freshness list, and a timestamped activity feed of invented agent actions. Cards enter as they scroll into view with the 800ms rise of section 8A, and queue words fade in with a 38ms per-word stagger.

## §5 Autonomy section

A kicker and an H2 in the pattern of every agent earns its autonomy, with an invented explanation about daily measurement. The scene centres on one agent scorecard: a percentage accepted as drafted, a points-since-start delta, a line chart with three threshold lines and four annotated events in the pattern of a taught rule and a new model, each with a points gain, and month labels. Beside it, three small stat cards for actions in thirty days with shadow, approve, and auto segments, cost per run, and a gold-standard test set with three category counts. Below, a policy card with three autonomy stages in the pattern of shadow, approve, and auto, each with a since date, a rules list of four invented numbered rules, and an experiment card with a keep-it button. Scorecard numerals tick and glint as values update, using the ticker and glint rows of section 8A.

## §6 Decisions section

An H2 in the pattern of put your people on the decisions that matter, one invented sentence, and an explore link. A second, shorter decision queue repeats the row pattern with eight invented exceptions and the same approve behaviour, proving the queue is a reusable component. Keep the row markup identical to section 4.

## §7 Three acts: teach, run, improve

An H2 in the pattern of teach it, run it, improve it, then three acts, each with a kicker, an H3, and a scene. The teach act shows a conversation card: an invented chief estimator is asked about a job, answers with a craft reason, a draft rule card appears, an impact line counts affected past estimates, and add-the-rule and not-yet buttons resolve it with a toast. Three short feature rows follow about connecting existing systems, reading work as it arrives, and writing down what people know. The run act shows a task card: an invented request, a five-step trace with per-step durations in seconds and source labels, a sources list, an estimate table with four invented line items and a total in plain numerals, an over-limit note, and an approve-and-send button that hands on three follow-up actions. Below, a model picker list of invented model names grouped by invented vendors, and three feature rows about the agent harness, code computing every figure, and using any model. The improve act shows a results chart with day-one and year-one markers and three stacked contribution layers, plus three feature rows about learning from the team, better models, and new features. Word-by-word fade with the 38ms stagger carries the conversation and trace text.

## §8 How we work, industries, security, close, footer

How we work: a kicker, an H2 in the pattern of built around the way you already work, an invented paragraph, and two columns in the pattern of among your team and cut to your shape, each with an engraved placeholder plate and invented copy; do not name real employers. Industries: a deep-navy band with cream type, a kicker, an H2 in the pattern of built for the companies that build, fix, move, and supply, and four industry links, over a masked engraved plate at 55 percent opacity with a vertical fade mask. Security: an H2 in the pattern of your data, your rules, your books, two badge placeholders, and three feature rows about an isolated environment, audit access, and controlled tools; name no real identity provider. Close: an H2 in the pattern of start with one module, prove it on your books, a booking button, and the see-your-system link. Footer: paper ground, the wordmark, an invented descriptor line, an invented street address, a social link, four link columns mirroring the menus plus company links, a legal row with an invented year, and a bottom marquee repeating an invented motto line separated by middle dots, translating continuously. The footer marquee duration was not isolated in capture; implement it as a 30000ms linear infinite translation and label it an approximation in code.

## §8A Motion Table

Evidence labels: CDP means the long rendered capture pass with 148 events, CSS means served stylesheet, JS means served script. The product easing token is cubic-bezier(0.2, 0.8, 0.2, 1). Durations are milliseconds.

| # | Movement | Trigger | From to | Duration / delay | Easing | Source | Reduced-motion fallback |
|---|---|---|---|---|---|---|---|
| 1 | Product cards rise into scene | Scroll into view, scene entrance shown | opacity 0, translateY(12px) to opacity 1, translateY(0) | 800ms, no delay | cubic-bezier(0.2, 0.8, 0.2, 1) | CDP, 18 transform and 18 opacity events across card variants; CSS agrees | Visible immediately |
| 2 | Queue and conversation words fade | Scene entrance | opacity and colour settle per word | opacity 500ms, colour 900ms, delay 38ms times word index | ease | CDP, 36 opacity and 36 colour events with delays 0 to 608ms; CSS delay formula agrees | All words visible |
| 3 | Loader glyph ticks | Scene running, loader state | segment lighting cycle | 1200ms, infinite | linear | CDP, 12 events; CSS agrees | Static glyph |
| 4 | Working glyph lit segments | Agent working state | segment lighting cycle | 2400ms, infinite | linear | CDP, 2 events; CSS agrees | Static |
| 5 | Shimmer sweep | Loading rows | background sweep | 2200ms, infinite | linear | CDP, 4 events; CSS agrees | Static fill |
| 6 | Live dot pulse | Live ledger present | scale and opacity pulse | 2400ms, infinite | linear | CDP, 1 event; CSS ease-out variant noted, rendered value linear | Static dot |
| 7 | Flagged table row light | Row flagged in estimate table | background light sweep | 1600ms | linear | CDP, 3 events; CSS agrees | Static tint |
| 8 | Toast appears | Rule added or action approved | rise and fade, hold, exit | 1800ms total, fill both | product easing in CSS, rendered linear | CDP, 1 event; CSS toast keyframes | Appear and dismiss instantly |
| 9 | Sheet and message rise | Dialog or composer opens | translateY and opacity settle | sheet 320ms, message 300ms | product easing in CSS, rendered linear | CDP, 1 event each; CSS agrees on duration | Instant |
| 10 | Composer row focus | Focus in ask input | border colour and background colour | 150ms | ease | CDP, 5 events; CSS agrees | Instant |
| 11 | Trace line draw | Run-act trace plays | stroke draw with casing | 200ms casing, 250ms node | cubic-bezier(0.3, 0.6, 0.3, 1), linear node | CDP, 3 WebAnimation events | Drawn complete |
| 12 | Step indicator fade | Trace step advances | opacity | 180ms | ease | CDP, 3 events | Instant |
| 13 | Approve row collapse | Approve clicked | height to 0, then row removed | duration from script constant, easing cubic-bezier(0.5, 0, 0.75, 0.4), fill forwards | cubic-bezier(0.5, 0, 0.75, 0.4) | JS measured; click was exercised in capture but the collapse event itself was not isolated | Remove instantly |
| 14 | New queue row enters, siblings shift | Queue updates after approval | enter opacity 0, translateY(-10px) to settled, delay 60ms; shift translateY delta to 0, composite add | enter 320ms, shift 360ms | cubic-bezier(0.2, 0.8, 0.2, 1) | JS measured | Instant swap |
| 15 | Ticker value change | Scorecard or ledger update | old value out, new value in | 240ms each | ease-out in, forwards out | CSS ticker keyframes | Instant swap |
| 16 | Glint on updated value | Value lands | highlight sweep | 1100ms | ease | CSS glint keyframes | No sweep |
| 17 | Done check pop | Approval completes | scale pop with check draw | 220ms | product easing | CSS pop and check keyframes | Static check |
| 18 | Cue ring, pulse, halo, tint, sweep, land | Approval cue becomes ready | ring expand, pulse, halo, tint, sweep, land | 700ms, 900ms, 900ms, 900ms, 650ms, 600ms, delays 100ms, 350ms, or 450ms by cue kind | product easing, ease-in-out pulse, ease-out halo and tint | CSS cue keyframes and delay tokens | Static highlight |
| 19 | Spinner and typing blink | Agent working, typing indicator | rotation; caret blink | 800ms linear infinite; 900ms step-end infinite | linear; step-end | CSS moment keyframes | Static label |
| 20 | Nav, button, and link states | Hover, focus | background and colour | 150ms to 200ms | ease | CSS, the dominant transition family | Instant |
| 21 | Loader cover | First session visit | navy cover with bouncing mark, lift | cover lifts by 4000ms if loader stalls | not stated | JS and CSS measured, skipped for automated browsers | No cover |
| 22 | Fail-open reveal | Client bundle slow | scripted scenes hidden until ready signal, revealed at 8000ms | 8000ms timer | not applicable | JS measured, observed in capture | Content visible immediately |

The reference reduced-motion branch sets product transition durations to 0.01ms, hides moment rail controls and sweeps, and stills blog-style animations; keep that branch and add the global rule below.

## Responsive

Measured breakpoints cluster at 980px, 1000px, 767px, 760px, 720px, 640px, 560px, 380px, and 360px. At 980px and below the top bar collapses to wordmark, booking button, and menu button, product scenes stack into one column with cards at full width up to their 400px cap centred, and the four engraved plates become two by two. At 640px and below the hero H1 is about 48px, stage stats run two across, the decision queue rows keep the ask input and approve button on one line with shortened agent labels, the estimate table keeps four columns with smaller numerals, and footer columns stack two across. At 360px and below paddings tighten and mono labels shrink rather than wrap. The rendered mobile pass measured 390px inner width, 390px scroll width with no horizontal overflow, H1 48.36px, and a page height near 15900px; match the no-overflow result. The industries band mask and footer marquee run at every width.

Global reduced-motion rule for your build: under prefers-reduced-motion reduce, skip the loader cover, show all scenes in their settled state with no word stagger, stop infinite glyph, shimmer, pulse, spinner, and marquee animations, set transition durations to 0.01ms, and make approval collapse and queue entry instant. Keep every control operable.

## What does not exist

No video, no audio, no parallax scrolling, no scroll-jacking, no custom cursor, no dark-mode toggle, no pricing table, no testimonial carousel, no logo wall of real clients, no chat widget, no cookie banner in the homepage markup, and no working product behind the simulated cards: approving a row only animates the queue. There is no blog, module, industry, or booking page in this specification; those are invented link destinations only. The canvas seal is a drawing, not a game or chart interaction.

## Build

Build one self-contained HTML document with inline styles and scripts. Use semantic landmarks: header, nav with aria-expanded on menu buttons, main, section per act with aria-labelledby, footer. Product scenes are figures with figcaption labels for assistive technology, and the decision queues are lists with real buttons and inputs. Implement scene entrance with IntersectionObserver adding the shown state once, word spans with an index custom property driving the 38ms stagger, and the queue approve flow with the Web Animations API using the exact durations and easings in rows 13 and 14. Charts are inline SVG paths from invented data with the three series colours. Use the exact palette hex values, the product easing token, and square editorial corners with 6px product card radius. A free stack is plain HTML, CSS, and vanilla JavaScript; no library is required, and a framework build must still ship the same single page with no runtime network calls and content visible even if scripts fail, honouring the fail-open contract.

## Verify

Check the built page against this list before calling it done. Header fields match the specification header exactly, with five tags on one line. The loader cover plays once per session, lifts by 4000ms, and never appears under reduced motion. The hero shows the serif-accented H1, four labelled engraved plates, and no horizontal overflow at 390px with H1 near 48px. Both mega menus open and close on Escape. Product cards rise over 800ms with the product easing, words stagger at 38ms, and the queue approve flow collapses, shifts, and refills with rows 13 and 14 timings. The scorecard, ledger, teach, run, and improve scenes match sections 5 to 7 with invented figures and no currency symbol or code. The industries band, security section, closing call, and footer marquee are present. Every section 8A row is implemented with its duration, easing, source label honesty, and reduced-motion fallback. Search the page source for the reference company, person, street, client, and model names and confirm zero hits outside this specification header. Confirm no non-example email or link and no external asset request in the network panel.
