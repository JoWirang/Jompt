---
title: Northpane — The Agentic Browser That Finishes the Work
sourceUrl: https://aside.com/
siteType: SaaS & Tech
author: tole
tags: saas, browser, ai-agent, product-demo, minimal
---

# Northpane — The Agentic Browser That Finishes the Work

## Role

You are a front-end developer building a single-page marketing homepage for a fictional agentic web browser called Northpane. The product promise is that software agents live inside the visitor's own browser, already signed in to the sites the visitor uses, and can carry multi-step chores through to completion: fetching documents from a payroll portal, scheduling meetings from a contacts list, turning a pile of receipt files into a spreadsheet, and similar office work. You build the page around a large, working-feeling browser-window mock in the hero, a slow logo ticker, a sequence of staged product vignettes, a benchmark bar chart, a credential-safety section, an agents section, a privacy section, a testimonial grid, a closing call to action, and a five-column footer. Every screenshot, avatar, logo, chart label, and product surface is a labelled placeholder box or fictional interface copy you invent; you never fetch, hotlink, or embed real media, real logos, or real product imagery of any kind.

## Goal

Recreate the feeling of a quiet, confident, near-monochrome software page where the product demonstration does the persuading. The page is white and pale grey from top to bottom, ruled by hairlines on a visible landing grid, set in a calm humanist display sans for headlines and a neutral grotesque sans for everything else, with a monospace voice reserved for small technical labels. Almost no saturated colour appears anywhere; a single bright blue is spent sparingly on one highlighted chart bar and one small status ring, which makes those two moments feel like events. Motion has two registers: a very slow ambient register (a 72000ms logo ticker, looping credential dots) and a precise product register of 75–600ms staged vignette steps, 150ms hover feedback, and 500ms chart bars rising with a 70ms stagger. Success means a visitor understands within one screen that this is a browser that does work, watches the hero mock cycle through believable chores, and reaches the download button without ever meeting a coloured marketing band, a stock photograph, or a shouting headline.

## Rules

- Fictional content only. The brand is "Northpane"; its credential product is "Northpane Vault" and its agent tier is "Northpane Max". Invent every person, company, customer, publication, benchmark, model name, price, statistic, task, message, receipt, and place. Do not use any real brand, real company, real person, real product, real model, or real benchmark name anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[IMAGE PLACEHOLDER — fictional browser window with sidebar task list]`, `[AVATAR PLACEHOLDER — fictional operations lead]`, `[LOGO PLACEHOLDER — fictional logistics company wordmark]`. Placeholder boxes may carry hairline borders, pale fills, and the staged motion described below so the choreography can be judged, but they must remain clearly labelled placeholders.
- Any email, handle, or link shown must be fictional and use a `.example` address, for example `hello@northpane.example`, `https://northpane.example/download`, and `@northpane.example`. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice overlay, chat widget, exit-intent modal, or tracking prompt of any kind, even as a visual imitation. The only pill above the headline is the funding announcement described in §2.
- No proprietary font names. Describe and implement type by character only (see §1) using openly licensed equivalents or system fonts.
- Colour is restricted to the measured palette in §1. Do not invent accent colours; intermediate tones come from opacity over white or near-black. The single blue is reserved for the highlighted benchmark bar and small status details.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- Claims stay fictional and modest: benchmark figures, follower counts, and security descriptions are invented illustration, presented as product copy inside the fiction, never as verified facts about any real system. Credential copy must never ask for, display, or simulate collecting a real password or card number; password fields in vignettes show masked dots only.
- The whole page must remain usable with a keyboard, with touch, and on a 390px-wide phone. Hover-only effects need tap and focus equivalents, dropdowns must open on focus, and every staged vignette must settle into a readable static state under reduced motion.

# Replica Specification

## §1 Palette and type

Measured palette — seven colours; everything else is opacity or a placeholder-internal tone:

| Role | Hex | Usage |
|---|---|---|
| Paper | `#ffffff` | Page background, cards, browser-mock surfaces |
| Ink | `#0a0a0a` | Headlines, body text, primary buttons, footer text |
| Pale ground | `#fafafa` | Sidebar ground inside the mock, quiet section panels |
| Panel grey | `#f5f5f5` | Secondary fills, inactive bars, chip grounds |
| Hairline | `#e5e5e5` | Grid rules, card borders, dividers, chart gridlines |
| Muted grey | `#737373` | Secondary copy, captions, inactive labels, footer small print |
| Signal blue | `#049bff` | Highlighted benchmark bar fill tint and status ring only |

The page is overwhelmingly white. Sections are separated by 1px hairlines on a centred landing grid about 1300px wide, with vertical gridlines running the height of the page at the container edges; there are no coloured bands. Near-black appears as text and as solid pill buttons. The signal blue is deliberately rare: a translucent wash behind the winning benchmark bar, its border, and one small pulsing ring in a vignette. Do not spread it into links, headings, or backgrounds. Secondary text is ink at reduced opacity or the muted grey; do not introduce warm creams, purples, or brand greens.

Type character, three voices:

- A calm humanist display sans with open apertures and even stroke, weights 400–550, for the hero headline, section headings, large vignette titles, chart figures, and testimonial quotes. It is never uppercase and never heavily bold; emphasis comes from size and from muted-grey second lines.
- A neutral grotesque sans-serif, weights 400–600, for navigation, body copy, buttons, mock interface text, and footer columns.
- A monospace for small technical labels only: encryption tags, status lines, and tabular figures in the mock.
- Hero headline: display size about 56–64px on desktop (measured display tiers are 28px, 40px, 56px, and 64px), line-height near 1.05, letter-spacing slightly negative, centred, two lines with a deliberate break. On mobile it steps down toward the 40px tier.
- Section headings: 40px display on desktop, stepping to 28–30px on mobile, often two lines where the second line is muted grey. Vignette titles: 28–30px display. Card titles: 18–20px.
- Body copy: 16px sans, line-height about 1.5. Small copy 14px. Mock interface text runs smaller: 13–15px for rows, 12px for captions, 10–11px for the tiniest labels. Eyebrow and technical labels: 12px, letter-spacing about 0.08em, uppercase where used.
- Buttons are full pills: minimum height about 40px, horizontal padding 16–20px, 14–15px sans, ink fill with paper text for primary, transparent with hairline border for secondary. Navigation items are also pills with 16px horizontal and 8px vertical padding. Corner radius elsewhere: 27px on large framed panels and the browser mock, 12px on cards and the mock's inner window, 8px on small rows and chips, full radius on pills, avatars, and status dots.
- Page container: max-width about 1300px plus gutters, side padding 24px on desktop and 16px on mobile. Section vertical padding is generous: typically 96px on desktop, 64px on mobile, with 48–56px inside dense vignette blocks.

## §2 Header and navigation

A fixed header, about 80px tall including its breathing room, spans the full width with a hairline bottom border and a very soft shadow (a 2px vertical offset, 5px blur, black at about 3.5% opacity) once the page is scrolled; at rest it is transparent over the white hero. Its inner row is centred on the landing grid: wordmark placeholder at the left, a centred navigation list, and a primary pill button at the right reading "Download". The wordmark is a small labelled placeholder, about 24px tall. Navigation items — "Features", "Use cases", "Resources" as dropdown buttons, then "Pricing" as a plain link — are pill-shaped, 14–15px sans, with a transparent ground that fills with ink at 5% opacity on hover, focus, or while expanded; that background change runs 150ms with `cubic-bezier(0.4, 0, 0.2, 1)`. The header itself transitions opacity and translate over 150ms when it hides or returns on scroll direction change.

Each dropdown opens a panel below its button: white, hairline border, 12–16px radius, soft shadow, offset about 8px below the header row, containing rows with a small icon placeholder, a 14px title, and a 13px muted descriptor. The panel width animates over 200ms when switching between menus of different widths, and the panel content fades/slides in with the 150ms enter treatment in §8A. Menus open on hover for fine pointers and on click or focus for everyone else; Escape closes and returns focus to the button. On mobile the centred list disappears, leaving wordmark left and a 36px square menu button right; the menu opens as a full-width white panel under the header with large 30px medium-weight links stacked with 8px gaps, sliding with a 160ms transform in `cubic-bezier(0.23, 1, 0.32, 1)`, followed by smaller secondary links and a full-width download pill. No announcement bar sits above the header; the funding pill lives in the hero.

## §3 Hero — announcement, headline, and the browser mock

The hero is centred white space. First a small pill link with hairline border, 14px display text at 70% ink, reading "Announcing our seed round" with a small arrow; it is a fictional announcement, with no amount required, and its border and text darken on hover over 150ms. Below it the headline in two centred lines: "The agentic browser that finishes" then "the work other agents can't." — keep this shape with invented wording of the same length, for example "The working browser that finishes" / "the chores other tools leave behind." One primary pill button, "Download", sits under the headline; on mobile a secondary "Send download link" button with an email field may appear instead. Nothing else competes: no eyebrow, no sub-paragraph, no dual call to action, no scroll indicator.

Below the button, filling most of the container width, sits the hero browser mock: a large framed panel with 27px radius, hairline border, and a soft layered shadow, containing a believable browser chrome. A tab strip at the top holds two tabs, the active one white at 85% opacity with native-looking curved corners, 32px tall, fading in over 200ms with `cubic-bezier(0, 0, 0.2, 1)` when it becomes active. An address row shows a muted placeholder prompt such as "Search or type an address". Inside, the mock splits into a pale sidebar (about a quarter of the width) and a main pane. The sidebar lists fictional agent tasks under headings like "Tasks" and "Routines": rows with small status dots, titles such as "Write an investor update", "Find the recipe video", "Source a launch-video studio", a "New task" row, and a "View all" link. The main pane shows a task composer — a rounded box reading "Give Northpane a task or ask anything" with a model-picker chip ("Model: Northpane High" or similar invented label), an "Ask first" permission chip, and a send button — above a feed of completed task cards: a working card with an elapsed timer ("Working for 3m 46s") and step lines ("Finding a design reference", "Saving a screenshot", "Checking the about page"), a research answer card about a fictional city park, and a daily-briefing card with invented follower counts. A scroll-fade mask softens the top and bottom edges of the feed.

The mock is alive: staged vignettes cycle through the feed and sidebar, with steps appearing, cards settling, and rows highlighting in the 75–600ms scripted register of §8A — quick 75ms and 130–160ms micro-steps, 238–380ms card movements, and 450–600ms scene settles, all on the `cubic-bezier(0.22, 1, 0.36, 1)` ease-out-quint family, with occasional spring settles (visual duration 250–450ms, bounce 0–0.15). The exact choreography is yours to invent within those timings; it must loop calmly, pause off-screen, and freeze into a readable static composition under reduced motion. On mobile the mock narrows, the sidebar collapses to a slim rail or hides behind the main pane, and the composer stays reachable; the page must never scroll horizontally because of the mock.

## §4 Logo ticker

Directly under the hero, a hairline-topped strip carries the centred muted line "Trusted by teams and individuals at" in 14px sans, above a single row of fictional company wordmark placeholders. The row is a seamless marquee: duplicated sets on a max-content track translating from 0 to -50% linearly, infinite, over 72000ms — very slow, barely drifting. Logos are monochrome ink at reduced opacity, about 24–32px tall, evenly spaced with generous gaps, and the strip edges fade with a mask. Invent eight to twelve fictional companies (a logistics firm, a bakery chain, a fintech, a studio) as `[LOGO PLACEHOLDER — fictional … wordmark]`; never imitate a real logo. Under reduced motion the track is static and the first set wraps or clips gracefully with all names still readable. Duplicated sets are hidden from assistive technology.

## §5 Unlimited tools — three working vignettes

A section heading in two lines, second line muted: "Unlimited tools and context." / "Nothing to set up." A supporting paragraph explains the fiction in plain terms: because it is a browser, the agent already has the visitor's history and signed-in sessions, and outside the browser it can operate the visitor's other apps. Below, three large vignette cards stack or grid, each pairing copy with a staged miniature interface inside a 27px-radius hairline frame on pale ground:

- "Signing in" — a fictional payroll portal login card (email field with a `.example` address, masked password dots, a "Continue" button) beside a status line "Signing in…" and the caption that the agent signs in and works across email, dashboards, and internal tools. The vignette steps through field fill, button press, and a success state in the 150–380ms register.
- "Communications" — a fictional messaging inbox: thread list with invented names and dates, an open conversation scheduling a meeting during a fictional conference week, and a drafted reply. Caption: the agent handles comments, replies, and follow-ups.
- "Docs & spreadsheets" — a stack of fictional receipt files ("receipt-2026-06-10.pdf" style names are fine if invented) transforming into a spreadsheet grid with columns Date, Merchant, Total, Payment and six to ten invented rows with fictional merchants and totals. Caption: the agent works with files directly on the visitor's computer.

Each vignette animates on scroll into view and loops gently: rows appear with 130–160ms fades, panels shift over 238–357ms, and scene settles run 450–600ms, ease-out-quint. Copy sits outside or above each frame in 18–20px titles with 14–16px muted support text. On mobile the cards stack full-width and the miniature interfaces scale down without tiny tap targets, since they are demonstrations, not controls; mark them aria-hidden with a text summary for assistive technology.

## §6 Benchmark chart and pull quote

A split section: left, a heading "The leading browser and computer-use agent." with a paragraph claiming, inside the fiction, top rank on two invented benchmarks named as dotted-underline buttons (for example "Odyssey Bench" and "Desktop Driver Bench" — invent your own), plus a "Learn more" link; right, the chart. The chart is a horizontal bar list of four fictional model configurations with percentage figures in tabular display type: the house configuration first at about 89%, then three invented rivals descending through the 80s, 70s, and 60s, over a faint axis marked 60, 70, 80, 90. Bars are panel-grey except the house bar, which carries the signal-blue translucent fill and border. On scroll into view each bar scales from the left and its figure translates and fades in over 500ms with `cubic-bezier(0.22, 1, 0.36, 1)`, staggered by 70ms per row (delays 0, 70, 140, 210ms). The dotted benchmark buttons transition colour and underline colour over 150ms on hover. Below the split, a large pull quote in 28–40px display type from a fictional founder, with name and role in 14px muted text and an avatar placeholder. Figures must be labelled as illustrative inside the fiction; do not present them as audited results.

## §7 Credentials and the vault

Heading, second line muted: "Keeps your credentials safe," / "and autofills for you." Support copy: most agents stall at login screens; this one autofills passwords and cards securely and keeps going. Three columns follow, each with a small icon placeholder, an 18px title, and 14–15px muted copy: "Secrets stay invisible to the agent" (credentials are filled into pages, never exposed to the model), "Works with your password manager" (connect an existing manager and it fills the form), and "A record of every access" (every credential use is logged). Below, a wide vault panel: a 27px-radius framed card with the title "Northpane Vault," a muted second line "The first password manager built for agents.", copy about encryption in a secure enclave, a "Learn more" link, and a staged import illustration — dotted paths and arrows flowing into a vault glyph. The dots loop over 2400ms linear and the arrows over 780ms linear in the rendered capture; a smaller credential-dots treatment pulses opacity to 0.65 and scale to 0.88 over 1250ms ease-in-out, infinite. A miniature account-switcher vignette may sit inside the panel: a question ("What's our revenue growth?"), two account rows with `.example` addresses labelled Personal and Company, and a selected state. Passwords are always masked dots; no real credential entry is ever simulated as collected.

## §8 Agents everywhere

Heading, second line muted: "Give your agents" / "a powerful browser." Support copy: connect the browser to agents the visitor already uses so they finish faster and spend fewer tokens. Three sub-blocks follow in an alternating or three-column rhythm: "Connect your agents." (use an existing subscription, or hand work over from a command line or protocol bridge — describe generically, naming no real protocol product), "Northpane remembers what you worked on." (memory of prior work so nothing needs re-explaining), and "Run Northpane from the apps you already use." with a chat vignette: two fictional message bubbles with timestamps, a visitor asking the agent to check a payment dispute while away from their laptop, and the agent replying that it is finding the open dispute. Then a wide statement block: "A team of capable agents inside your browser." with copy about no setup, no connections, round-the-clock cloud running, and moving to the visitor's device when needed, plus a small-print footnote that the agent team is in an early-access programme starting with the top tier. Vignette bubbles and rows enter with the 160–380ms register; the footnote is 12–13px muted text. Keep every named app fictional ("your chat app", "your terminal") rather than naming real services.

## §9 Security and privacy

An eyebrow label "Security & Privacy" in 12px uppercase muted type, then the heading "Private enough to use real data." with support copy that data stays on the visitor's device and in their hands. Three columns: "Everything stays local by default" (tasks, memory, and data on-device, optional encrypted sync), "Post-quantum end-to-end encryption" with monospace technical tags such as `SECURE ENCLAVE` and an invented cipher label, and "Bring your own subscription" (use an existing model subscription or API key; data goes only to the chosen provider). A small status ring in signal blue may pulse beside one column; keep it subtle and stop it under reduced motion. No badges, seals, or certification logos — the restraint is the point.

## §10 Testimonials

A grid of six quote cards, three columns on desktop, two on tablet, one on mobile, hairline borders, 12–16px radius, white ground. Each card holds a 16–18px quote in display or sans type, then an avatar placeholder, a fictional name, and a fictional role ("Chief executive", "Co-founder", "Developer experience lead", "Head of developer relations", "Chief technology officer", "Member of technical staff" — invent names and companies). Quotes praise handing over real work, signed-in sessions, and daily-driver reliability, in the visitor's own invented words. Cards have no star ratings, no logos, and no hover lift beyond a 150ms border or background shift; any stronger hover is an estimate and must be marked as such.

## §11 Closing call to action and footer

A centred closing block: the heading "Hand off your work now." at display size, one primary "Download" pill beneath it, and generous white space — nothing else. The footer follows under a hairline: a top row with the wordmark placeholder and a short tagline, then five link columns — Features (Browser & Computer Use, Vault, Agents, Command Line & Bridge, Security & Privacy), Use cases (Operations, Hiring Teams, Sales, Developers, Researchers), Resources (Download, Blog, Changelog, Docs, Community, Status), Company (About, Careers, Pricing), and Legal (Terms of Service, Privacy Policy, Subprocessors, Trust Center, Status) — all labels fictionalised where needed and all links pointing to `.example` addresses. Column headings are 14px medium ink; links are 14px muted, darkening on hover over 150ms. The bottom row carries "© 2026 Northpane Computer Inc." style fictional copyright in 12px muted text. On mobile the columns wrap to two per row, then one, with the wordmark row first. There is no newsletter field and no social-icon row unless you add them as clearly fictional placeholders; the measured page ends quietly.

## §8A Motion Table

Evidence priority: rendered animation events first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the value was not observed; do not invent a measured claim for it. Loading indicators inside the product mock (a 1000ms spinner and a 2000ms pulse), scroll-fade mask bookkeeping, and zero-duration transitions observed during capture are artifacts of the demonstration surface and are excluded from the genuine motion counts and from this specification; no consent UI is replicated.

| # | Element / trigger | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|
| 1 | Logo ticker track | TranslateX 0→-50%, infinite | 72000 | 0 | linear | Rendered desktop + mobile |
| 2 | Benchmark bars, scroll into view | ScaleX from left; figure translate + opacity | 500 | 0 / 70 / 140 / 210 per row | cubic-bezier(0.22, 1, 0.36, 1) | Rendered desktop + mobile |
| 3 | Header, scroll direction change | Opacity + translate | 150 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | Rendered desktop + mobile |
| 4 | Nav item / button, hover & focus | Background colour to ink at 5% | 150 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | Rendered desktop |
| 5 | Dropdown panel, switch menus | Width | 200 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | Rendered desktop |
| 6 | Dropdown / tooltip panel, open & close | Enter fade-slide; exit reverse | 150 | 0 | cubic-bezier(0, 0, 0.2, 1) | Rendered desktop |
| 7 | Browser-mock active tab, switch | Fade in (enter) | 200 | 0 | cubic-bezier(0, 0, 0.2, 1) | Rendered desktop + mobile |
| 8 | Mock tab chrome details | Background, corner shape, radius, shadow | 200 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | Rendered desktop |
| 9 | Primary button, press/hover state | Opacity + scale | 200 | 0 | not recorded | Rendered desktop |
| 10 | Dotted benchmark link, hover | Colour + underline colour | 150 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | Rendered desktop |
| 11 | Mobile menu panel, open | Transform slide | 160 | 0 | cubic-bezier(0.23, 1, 0.32, 1) | Rendered mobile |
| 12 | Credential import dots, loop | Dotted path flow, infinite | 2400 | 0 | linear | Rendered mobile |
| 13 | Credential import arrows, loop | Arrow flow, infinite | 780 | 0 | linear | Rendered mobile |
| 14 | Credential dots, idle | Opacity to 0.65, scale to 0.88, infinite | 1250 | 0 | ease-in-out | Stylesheet measured |
| 15 | Vignette micro-steps (rows, chips, fields) | Fade / shift / highlight | 75–160 | 0–150 scripted | cubic-bezier(0.22, 1, 0.36, 1) family | Rendered + script literal |
| 16 | Vignette card movements | Translate / resize / settle | 238–380 | scripted | cubic-bezier(0.22, 1, 0.36, 1) family | Rendered desktop + mobile |
| 17 | Vignette scene settles | Panel crossfade and rest | 450–600 | scripted | cubic-bezier(0.22, 1, 0.36, 1) family | Rendered desktop + mobile |
| 18 | Long vignette holds | Slow reveal / typing-style progression | 900–994 | 150 per step where scripted | ease-in-out | Rendered + script literal |
| 19 | Spring settles in vignettes | Spring with visual duration | 250 / 350 / 450 visual | up to 120 stagger | spring, bounce 0–0.15 | Script literal |
| 20 | Streaming text reveal | Word fade with blur 3px→0 | not recorded | capped stagger | ease | Stylesheet measured |
| 21 | Thinking shimmer in mock | Gradient sweep across label | 2000 | 0 | linear | Stylesheet measured |
| 22 | Caret blink in composer | Opacity blink, infinite | 1250 | 0 | ease-out | Stylesheet measured |
| 23 | Footer link hover | Colour | not recorded | 0 | not recorded | Not separately observed |
| 24 | Testimonial card hover | — | not recorded | 0 | not recorded | Not observed |
| 25 | Page-load hero entrance | — | not recorded | 0 | not recorded | Mock-internal motion only |

Notes: the page's signature is contrast between the 72000ms ambient ticker and the brisk 75–600ms product theatre inside the mock. Do not average them. The 70ms benchmark stagger and the ease-out-quint curve `cubic-bezier(0.22, 1, 0.36, 1)` are the two details most worth copying exactly; the strong ease `cubic-bezier(0.23, 1, 0.32, 1)` belongs to the mobile menu, and the drawer curve `cubic-bezier(0.32, 0.72, 0, 1)` exists in the measured stylesheet for sheet-like surfaces if you add one.

## Responsive

Measured breakpoints follow a rem scale — 40rem (640px), 48rem (768px), 64rem (1024px), 80rem (1280px), 96rem (1536px) — plus hover-capability, coarse-pointer, and reduced-motion queries, and a few container-based adjustments inside the browser mock. The governing breaks for this page are 1024px and 640px.

- **Above 1024px**: container about 1300px with vertical gridlines; header shows centred nav and download pill; hero headline at the 56–64px tier; browser mock full container width with sidebar and main pane side by side; vignettes and credential columns three across where specified; benchmark split side by side; testimonials three columns; footer five columns.
- **768–1024px**: centred nav may compress or yield to the menu button; section headings step toward 32–40px; three-column blocks become two or stack with the vignette frame full-width; testimonials two columns; footer columns wrap.
- **640px and below**: header is wordmark plus 36px menu button; hero headline near the 40px tier with the announcement pill wrapping; download becomes full-width or pairs with a send-link field; the mock sidebar collapses and its feed cards stack; logo ticker keeps its 72000ms drift at smaller logo height; all multi-column sections stack to one column; benchmark bars keep the 500ms / 70ms-stagger treatment at full width; testimonials one column; footer two columns then one. Side padding 16px; section padding about 64px.
- **Pointer capability**: dropdown hover, nav fills, and dotted-link hovers apply under hover-capable fine pointers; on coarse pointers every menu opens by tap, vignettes are non-interactive demonstrations, and all calls to action remain at least 40px tall.
- **Reduced motion**: ticker static, credential dots and arrows still, caret steady, vignettes frozen in readable end states, benchmark bars shown at final width without stagger, header and menu appear without slide. Content must never depend on animation to become visible.
- Honest limits: behaviour in landscape phones, foldables, and very tall desktop windows was not separately verified; the mock's internal container queries mean its sidebar collapse point should be checked visually at intermediate widths rather than assumed from the page breakpoints.

## What does not exist

- No cookie or consent banner, no privacy overlay, no chat widget, no exit-intent modal, no app-store badge row.
- No coloured section bands, no gradient hero, no dark-mode toggle; the page is white and pale grey throughout.
- No hero sub-paragraph, eyebrow, dual call to action, scroll indicator, or social-proof numbers under the headline.
- No real photography, real logos, real avatars, or real screenshots — labelled placeholders and fictional interface copy only.
- No pricing table, plan comparison, or checkout on the homepage; pricing is a nav link only.
- No star ratings, review scores, or logo wall with captions; testimonials are plain quote cards.
- No newsletter signup, waitlist form, or email capture except the optional mobile send-download-link field.
- No autoplay sound or video with audio; every moving surface is silent interface theatre.
- No real credential collection: password and card fields exist only as masked demonstration props.

## Build

Single-page app or server-rendered page with small interactive islands. Structure: fixed header with three dropdown menus and a mobile menu, hero with announcement pill, headline, download pill, and the staged browser mock, logo ticker, three working vignettes, benchmark split with pull quote, credentials columns and vault panel, agents blocks with chat vignette and statement, security columns, testimonial grid, closing call to action, and five-column footer. Coordinate state through a small store: `menuOpen`, `openDropdown`, `headerVisible`, `mockScene`, `benchmarkInView`, `reducedMotion`.

Implementation notes: drive vignettes from a timed scene script using the §8A durations (75–160ms micro-steps, 238–380ms movements, 450–600ms settles, ease-out-quint), pausing when off-screen or when the tab is hidden, and rendering a static end state under reduced motion. Benchmark bars animate once on first view with the 500ms duration and 70ms stagger, using transform scale from the left and tabular figures. The ticker duplicates its set, translates to -50% over 72000ms linear, and marks duplicates aria-hidden. Fonts: one openly licensed humanist display sans, one neutral grotesque sans, one monospace for technical labels, sizes and radii exactly as §1. Palette restricted to the seven measured hex values plus opacity, with the blue spent only where §1 allows. Keyboard: skip link first, then header nav with focus-opened dropdowns and Escape to close, announcement pill, download buttons, dotted benchmark buttons, and footer links; vignette mocks are aria-hidden with adjacent text summaries. Performance: animate transform and opacity only, cap simultaneous vignette timers, and never let the mock block first paint of the headline. All copy fictional; all links and emails `.example`; all media labelled placeholders.

## Verify

1. Load: white hero, announcement pill, two-line centred headline, one download pill, and the browser mock below with tab strip, sidebar task list, composer, and task feed; vignette steps begin cycling in the 75–600ms register without layout shift.
2. Header: scroll down and up — the header hides and returns over 150ms with hairline and soft shadow; nav pills fill at 150ms on hover; each dropdown opens, switching menus animates width over 200ms, Escape closes and restores focus.
3. Ticker: fictional logos drift almost imperceptibly, looping seamlessly at -50% over 72000ms, edges masked, reduced motion static.
4. Vignettes: signing-in, communications, and receipts-to-spreadsheet scenes each step through believable states and settle readably; masked password dots only; pausing off-screen works.
5. Benchmark: bars grow from the left over 500ms with 70ms stagger, house bar in signal-blue tint, figures tabular, dotted benchmark buttons darken at 150ms on hover.
6. Vault: credential dots flow at 2400ms, arrows at 780ms, idle dots pulse at 1250ms; three credential columns and the account-switcher vignette read clearly.
7. Agents and security: chat bubbles, statement block with early-access footnote, three privacy columns with monospace tags, no real service names anywhere.
8. Testimonials and close: six fictional quote cards, then "Hand off your work now." with one download pill, then the five-column footer with `.example` links and fictional copyright.
9. Responsive and content audit: at 390px the header is wordmark plus menu button, the menu slides at 160ms, the mock stacks without horizontal scroll, and every section is one column; at 1440px the container is about 1300px with gridlines and the headline at its largest tier; palette contains only the seven measured hex values plus opacity; no real brand, company, person, product, model, or benchmark names anywhere; every email and link is `.example`; every image, avatar, and logo is a labelled placeholder; no consent, chat, or newsletter-modal UI exists.
