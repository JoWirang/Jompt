---
title: Tallythread Flow Graph
sourceUrl: https://sumslab.com/
siteType: SaaS & Dashboard
author: tole
tags: finance-graph, data-lineage, scroll-story, dashboard, landing-page
---

# Tallythread Flow Graph

## Role

You are a front-end developer building a single-page marketing site for a fictional financial-data platform. Build it as a polished, scroll-driven product story: a fixed top bar, a sequence of full-height staged scenes that advance as the visitor scrolls, then darker flowing sections for proof, people, integrations, and an access request. Everything on the page is invented for this replica — brand, people, companies, figures, records, and copy.

## Goal

Recreate the feeling of a precise, diagram-led finance product page: warm paper background, near-black ink, one hot orange accent, hairline rules, small uppercase labels, node-and-thread diagrams, and numbers that can each be traced back to a source record. The visitor should leave understanding one idea — every amount has an address — and be offered one action throughout: request access.

## Rules

- Use only the fictional brand, people, companies, figures, and copy given in this specification. Do not add real company names, real product names, or real people.
- Any email or link placeholder must use a `.example` address, for example `hello@tallythread.example`. Never use a real-looking domain for fictional contact details.
- Media are labelled placeholder boxes: a framed box with a short caption such as "Placeholder — isometric ledger blocks, warm paper tones". Do not hotlink or invent image URLs.
- Do not build a cookie or consent banner of any kind.
- Do not build a loading screen or percentage counter; the page opens directly on the hero scene.
- Keep corners mostly square. Circles are reserved for nodes, dots, and one round call-to-action disc. Small 3px rounding appears only on tiny node squares.
- Motion must follow the motion table. Where a duration is listed, use it; do not add decorative animation that is not described.
- Respect `prefers-reduced-motion`: disable pulsing, blinking, and large staged transforms, and show staged content in its final state.
- All interactive rows and figures must be real buttons with visible focus states; diagrams that are purely decorative are hidden from assistive technology, and every diagram has a text equivalent nearby.

# Replica Specification

## §1 Palette and type

Palette (measured values, seven or fewer used across the whole build):

- Warm paper background: #E6E4DF
- Ink (text, dark section background, borders): #272625
- Accent orange (nodes, active states, highlights, the round disc): #FF3D00
- Pale paper (cards and panels on the warm background): #EFEEEA
- Muted ink (secondary text on light): #6A6966
- Pale ink (primary text on dark): #E0DED7
- White is used sparingly for text on the orange disc and small node numerals; refer to it by name, not as an extra swatch.

Hairlines are the ink colour at low opacity on light sections and the pale ink at low opacity on dark sections. The trace highlight is the accent at very low strength behind the active row, with a solid 2px accent bar on its left edge.

Type, described by character rather than by name:

- Headlines: a geometric humanist sans with slightly narrow proportions, regular weight, tight letter-spacing, sentence case, large sizes. Hero headline is the largest text on the page; scene headlines step down from there; the closing headline is again very large.
- Body and interface text: a neutral grotesque sans, medium weight for lead paragraphs, regular for detail. Typical sizes: 14–16px body, 15–16px lead, 20–28px sub-headlines, 40–64px scene headlines, around 88–100px for the hero and closing lines at desktop scale.
- Labels and data: the same grotesque in uppercase with wide tracking at 11–13px for eyebrows, row labels, and captions; tabular numerals for every amount, count, and date so columns of figures align.
- A monospace character is used only for record references and source lines (file names, row numbers, record codes) at 12–14px.

Layout system: scenes are designed on a wide desktop stage (about 1440px wide) and scale as a unit; content sits inside generous side margins with a visible vertical "thread" line running through several scenes, punctuated by small circular nodes. Labels are placed absolutely in the staged scenes and flow normally in the later sections. Buttons are 48px tall, square-cornered, 1px ink border, transparent background, 14px semibold text, with an arrow glyph that steps forward on hover.

## Fixed navigation

A fixed top bar, about 56px tall at desktop scale, solid warm-paper background (no blur), 1px hairline bottom border. Left: the wordmark "Tallythread" in uppercase semibold, with a small orange node dot. Centre-left: three text links — Product, Architecture, Company — each with a hidden 6px orange dot to its left that scales in on hover while the link colour deepens. Right: a "Request access →" link-button whose arrow shifts right on hover. The bar stays visible over both light and dark sections, switching its background and ink to match the section beneath it. On narrow screens the centre links collapse away and only the wordmark, the access link, and a menu button remain.

## Hero scene

A full-viewport staged scene. Behind the text sits a large placeholder panel labelled "Placeholder — isometric blocks and connecting threads, paper and ink with orange nodes", representing a three-dimensional cluster of ledger blocks joined by threads, with small input/output labels at its edges: "IN / 12+ sources" on one side and "OUT / traced entities" on the other. A thin vertical accent bar draws downward beside the headline, uncovering the lines behind it. The headline reads "Make tangled money easy to read", set in stacked lines that rise from behind masks one after another. Under it, a lead paragraph: "See where every amount comes from and where it goes — across your whole business." A small pulsing orange dot with expanding rings sits near the headline once the intro settles. The scene's own mini-navigation (wordmark, links, access) drops in from above during the intro, and the bottom labels rise from below. Scrolling begins to move the block cluster and its labels rather than immediately leaving the scene.

## Manifesto scene

A quiet, mostly empty scene: a small uppercase eyebrow "Manifesto", then one large statement centred in the stage: "Tallythread is building the infrastructure layer for how mid-sized companies understand their financial data." Words of the statement light up from muted to full ink in sequence as the visitor scrolls, like a reading highlight, with a small orange node travelling the thread beside the text. Nothing else competes; whitespace is the design.

## Cash-flow map scene

Eyebrow: "Your full cash flow, mapped". Lead paragraph: "Tallythread maps your full cash flow across every account and transaction — and ties each amount back to the people, contracts and records behind it." Around a central placeholder diagram ("Placeholder — fan of threads from one central node to six category nodes"), six category labels are placed at the ends of drawn threads: Capital & Treasury, Customer Revenue, Direct Suppliers, Payroll & Talent, Growth & Overhead, Tax, Equipment & Retained. As the scene scrolls, threads draw themselves outward and each label fades in; hovering a label keeps it at full strength while the other five step back to muted. A vertical accent bar, slower here than in the hero, draws down beside the lead text.

## Trace scene — every number has an address

Headline: "Every number has an address." Supporting chips read "Connects to", "In two weeks", and a "Run it on your data" button with a "Request access →" link. The centrepiece is an inspector panel showing one amount traced through five levels, as a list of full-width rows, each 76px tall with a hairline bottom border, a small index, a name, and a right-aligned amount:

1. Customer Revenue — Entity — 4,180,000
2. Harborline Retail — Counterparty — 486,300
3. Wire, account ending 2210 — Payment — 45,900
4. INV-1184 — Document — 45,900
5. bank_march.csv — Source · row 640 — 45,900.00

Above the rows, a breadcrumb of the path: "Customer Revenue · Harborline Retail · PMT-1184 · INV-1184 · bank_march.csv:640" with the caption "window lineage, 5 levels". An orange highlight block slides behind the active row as scrolling advances the trace level by level; the active row's text deepens while inactive rows stay muted. At the end of the scene a large orange disc, 140px across, scales in with the words "Run it on your data" — hovering swaps its two stacked text lines with a vertical roll. Side caption: "inspector detail".

## Spreadsheets scene

Headline: "Tallythread starts where spreadsheets stop". Lead: "Financial data is scattered across spreadsheets, bank statements and ledgers. Tallythread turns it into one living model." A summary line reads "12+ systems → 1 graph". Below, five steps sit along a horizontal baseline that draws itself from the left; circular step nodes fade in on the line and each step rises in turn. Steps not yet reached stay faint; the current step's title and text deepen to full ink. The five steps, each a 24px title over 16px text:

- Unify — Connect fragmented financial data.
- Map — Reveal how money moves through the business.
- Model — Turn static records into a living system.
- Explore — Discover connected insights with assistance.
- Trace — Follow every amount back to its source.

## Ask-the-graph scene

Headline: "Ask the graph". Lead: "Questions in plain language. Every answer cites its record." A mock question window shows a typed question, "Why did revenue dip in the third quarter?", with a blinking caret, and an answer card naming a fictional company, "Northbeam Foods", a quarter, and "13 nodes · 13 edges", with a legend: an orange dot for "node on the path", a line swatch for "walked edge", and a muted swatch for "idle". A small aim marker breathes gently over a node in the placeholder graph panel ("Placeholder — node graph with one highlighted path") to suggest clicking. A running status line with a blinking indicator appears while the answer "walks" the graph. Closing line: "Ask your own numbers", with a "Request access →" button.

## Architecture scene

Eyebrow: "Product architecture". Four steps are pinned in turn beside a placeholder assembly diagram ("Placeholder — exploded stack of node, edge, time and source layers") as the visitor scrolls; only the current step is at full opacity, the others dim. The four steps:

- Node — Every customer, supplier and account becomes a single node, connecting records that would otherwise stay scattered across systems.
- Edge — Money does not sit in rows — it moves. Every payment becomes a directed edge with an amount and a date.
- Time — The graph keeps every version. Rewind to any close, any day, and see the business as it was.
- Source — Every edge is pinned to the record it came from: an invoice line, a bank row, a spreadsheet cell.

Small cube markers in the diagram light up as each step becomes current.

## Proof section (dark)

The page turns dark: ink background, pale text. Headline: "Every number here has a source." Lead: "Click a figure or a cell — it opens like a number in Tallythread: down to the record and the line it came from." Three large proof figures follow, each with a picture placeholder on the right, a node on the thread between figure and picture, and a citation line that opens an expandable trace when clicked:

- "4 days to close the month." Citation: "Close calendar · Q3 →". Expanded trace rows: Metric — Close, September — 4 days; Record — CLS-0417 · 38 of 38 tasks done Oct 4; Source — close_calendar.xlsx · row 38. A small bar visual compares "Month-end close" before and after: "After · 4 working days", "−8 days".
- "97% of flows attributed to a customer, supplier or account — without a person." Citation: "Attribution log · 12,480 flows →". Trace: Metric — Auto-attributed — 12,106 / 12,480; Record — PMT-1184 → Harborline Retail · rule R-09; Source — bank_march.csv · line 640. Visual caption: "Every 1 in 100 flows — 12,106 attributed, 3 go to the review queue".
- "30 hours a month back from reconciliation." Citation: "Timesheets · finance team →". Trace: Metric — Reconciliation — 34 h → 4 h / month; Record — TS-Q3 · tag "recon" · 3 people; Source — timesheets_q3.csv · rows 18–96. Visual caption: "Reconciliation, hours / month — 4 h by hand".

Expanding a figure animates its trace container open and staggers its rows in from the left; the node on the thread pings with expanding rings when its figure becomes current. Below, a testimonial carousel, one quote at a time with a "01 / 04" counter and previous/next arrow buttons:

- "We used to argue about whose spreadsheet was right. Now we open the graph and follow the amount — and the team gets its evenings back." — Mara Ellison, CFO · Kestrel Works
- "Close used to be a two-week fire drill. Now it is a checklist, and every line on it points back to a source." — Daniel Osei, Controller · Ridgeway Freight Lines
- "I stopped rebuilding the model every quarter. When the board asks why margin moved, I click through and show them." — Ingrid Halvorsen, VP Finance · Meridian Care Group
- "For the first time a portfolio company answered a margin question in the meeting — not a week later." — Peter Lindqvist, Board member · Ashgrove Partners

Each quote sits beside a portrait placeholder box labelled with the person's role, for example "Placeholder — portrait, finance lead, neutral background".

## Team and trust section (dark)

Headline: "So does the team." Lead: "We ran month-end close and built payment ledgers before we built Tallythread — the tool we needed then." Four people, each a portrait placeholder with name, role, and a small three-row record card (Years / Before / Source), styled like the trace rows:

- Elena Brooks — Co-founder · CEO — Years 13 in finance; Before: CFO, public software company; Source: 41 closes signed off.
- Tomas Reid — Co-founder · CTO — Years 11 in engineering; Before: Payments ledger infrastructure; Source: 1.8B transactions a year reconciled.
- Priya Anand — Head of finance data — Years 9 in audit; Before: Large-firm audit to finance lead; Source: 260+ audits traced.
- Marcus Hale — Head of security — Years 14 in security; Before: Security lead, fintech; Source: 4 audits, 0 exceptions.

Below, a security strip of four items: "Security — independently audited, every year"; "Your region — EU or US hosting, your choice"; "No model training — your data never trains models"; "Pen-tested — by a third party, every quarter". Then a "Backed by" line with three fictional names in large type: Northline, Halden Capital, Ostrow & Field.

## Integrations section (dark)

Headline: "Plugs into the stack you already run." Lead: "Connect in a day with read-only keys. Your ledger stays the source of truth — Tallythread never writes to it." Four numbered groups, each a label column and a list of fictional connector names with a category tag:

- 01 Ledger & ERP — Ledgerly (ERP), Northbooks (ERP), Quickledger (Ledger), Xeno Books (Ledger)
- 02 Payments — Paybridge (Billing), Billfold (Payables), Rampway (Spend), Brexton (Spend)
- 03 Banks — Feedline (Feeds), SFTP statements (Files), Harbor Bank (API), Summit Bank (API)
- 04 Files & warehouse — Snowfield (Warehouse), Spreadsheet (File), CSV (File), Your system (Any export)

Connector rows brighten on hover with a small node lighting at the left. Under the groups, a three-step timeline: "Day 1 — Connect: read-only keys. No IT project, no migration."; "Week 1 — Map: entities and accounts matched with your controller."; "Week 2 — Live graph: every amount traced to its source row."

## Access section and footer (dark)

Eyebrow: "Early access". Very large headline: "Trace every amount." A single email field with an inline "Request access →" button; beneath, small print: "Read-only access · live graph in two weeks" and "By requesting access you agree to our Privacy Policy." Submitting a valid address swaps the form for a confirmation: "Thanks — you are a node now. We will be in touch within one business day." An invalid address shakes the field briefly and marks its border. While submitting, the button shows a small pulsing orange dot. Footer: wordmark, links Product / Architecture / Company / Privacy policy, and a contact line using `hello@tallythread.example`. A final node on the thread closes the page.

## §8A Motion Table

Durations below come from rendered capture first, then measured stylesheet values. Loader and consent artefacts are excluded from the genuine counts and are not to be built. Unobserved motion is marked "not recorded" rather than estimated.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero staged elements | Fade and rise into place | 700ms | cubic-bezier(.2,.7,.2,1) |
| Page load | Hero headline lines | Rise from behind masks, staggered by line | 600ms each, delays 150ms / 400ms / 650ms / 900ms / 1150ms | cubic-bezier(.2,.7,.2,1) |
| Page load | Hero accent bar | Draws downward (scaleY from top) | 900ms | cubic-bezier(.6,0,.2,1) |
| Page load | Hero diagram placeholder | Fades in | 600ms | default ease |
| Idle, after intro | Hero pulse dot | Expanding rings, infinite | 1800ms | cubic-bezier(.2,.6,.3,1) |
| Scroll | Manifesto words | Muted to full ink in sequence | 200–300ms per word | default ease |
| Scroll | Cash-flow category labels | Fade in; hover dims the other labels | 250ms | default ease |
| Scroll | Cash-flow accent bar | Draws downward, slower variant | 1400ms | cubic-bezier(.6,0,.2,1) |
| Scroll | Trace highlight block | Slides and resizes behind active row | 420ms | cubic-bezier(.6,0,.2,1) |
| Scroll | Trace row text | Muted to full ink | 300ms | default ease |
| Scroll | Round disc call to action | Scales in from zero | 450ms | cubic-bezier(.6,0,.2,1) |
| Hover | Round disc text lines | Vertical roll swap | 450ms | cubic-bezier(.6,0,.2,1) |
| Scroll | Spreadsheets baseline | Draws from left (scaleX) | 1000ms | cubic-bezier(.6,0,.2,1) |
| Scroll | Spreadsheet steps | Fade and rise 24px, staggered | opacity 600ms, transform 800ms | cubic-bezier(.2,.7,.2,1) |
| Scroll | Step titles and text | Colour deepens when current | 300ms | default ease |
| Idle | Question caret | Blink, infinite | 1000ms | steps(1) |
| Running answer | Status indicator | Blink, infinite | 600ms | steps(1) |
| Idle | Aim marker over graph node | Gentle breathing scale, infinite alternate | 1400ms | ease-in-out |
| Scroll | Architecture steps | Opacity crossfade between pinned steps | 400ms | default ease |
| Scroll | Proof thread node | Scales in with overshoot, then pings | 400ms; ping 1400ms infinite | cubic-bezier(.3,1.6,.5,1); cubic-bezier(.2,.6,.3,1) |
| Click | Proof figure trace | Container height opens; rows fade/slide in staggered | 450ms; rows 300ms with 120ms / 240ms delays | cubic-bezier(.2,.8,.2,1) |
| Hover | Proof citation line | Colour change | 150ms | default ease |
| Hover | Navigation links | Colour change; orange dot scales in | 200ms; dot 250ms | cubic-bezier(.3,1.6,.5,1) for the dot |
| Hover | Buttons and access link | Background/colour/border change; arrow steps forward | 200ms; arrow 250ms | default ease |
| Hover | Integration rows | Background and border brighten | 200–250ms | default ease |
| Submit | Access button busy dot | Pulsing dot, infinite alternate | 600ms | ease-in-out |
| Submit error | Email field | Short shake | 350ms | default ease |
| Submit success | Confirmation node | Small square scales in, then settles | 1050ms with 850ms delay | cubic-bezier(.3,1.6,.5,1) then cubic-bezier(.7,0,.2,1) |
| Scroll | Diagram pulse rings and node markers | Repeated short opacity pulses while scenes are active | 500ms per pulse | default ease |
| Scroll | Smooth scrolling itself | Eased scroll glide | not recorded | not recorded |
| Hover | Hero diagram block tag | Tag follows the hovered block | not recorded | not recorded |

Rendered evidence summary: both desktop and mobile captures produced thousands of genuine animation events, dominated by 500ms opacity pulses on diagram rings, with 200ms, 250ms, 300ms, 400ms, 450ms, 600ms, 800ms, and 1000ms transitions also observed. Preloader shutter animations were observed but are excluded above and must not be replicated.

## Responsive

The design was verified rendering at a desktop viewport of 1440×900 and a mobile viewport of 390×844; intermediate widths were not separately verified, so treat the behaviour between those sizes as a scaling stage rather than a reflowed layout. Desktop scenes are composed on a wide stage that scales as a unit within limits and crops rather than shrinking below a minimum size. On mobile, the same scenes stack: navigation reduces to wordmark, access link, and menu button; headline sizes step down; the trace rows, proof figures, team cards, and integration groups become single-column; the round disc and thread nodes remain, smaller. Keep tap targets at least 44px, keep amounts right-aligned with tabular numerals at every width, and never let the staged absolute labels overlap the headline on narrow screens — move them below the diagram instead.

## What does not exist

- No cookie or consent banner, and no consent settings control.
- No loading screen, percentage counter, or shutter intro.
- No pricing page, plan comparison, or checkout.
- No blog, news list, or article pages.
- No login form or product dashboard; the only form is the access-request email field.
- No chat widget, support bubble, or newsletter pop-up.
- No social-media feed embeds and no video.
- No footer sitemap beyond the four links and contact line described.

## Build

Build one self-contained page with semantic landmarks: header navigation, main with the staged scenes in order (hero, manifesto, cash-flow map, trace, spreadsheets, ask, architecture), then the dark flowing sections (proof, team and trust, integrations, access), then the footer. Use CSS custom properties for the palette, hairlines, and stage scale. Drive staged scenes from scroll position with an intersection/scroll-progress mechanism: each scene has a scroll length several times the viewport height, a sticky inner stage, and progress mapped to thread drawing, label fades, row highlighting, and step activation. Use smooth eased scrolling that still honours keyboard and reduced-motion preferences. Diagrams are inline SVG threads, nodes, and rings plus labelled placeholder boxes for imagery. The testimonial carousel, proof expanders, and access form are the only click-driven components besides navigation. Keep every figure tabular, every record reference in monospace character, and every placeholder clearly labelled.

## Verify

- Header, title, and fictional brand are consistent; no real brand, company, product, or person names appear anywhere.
- Only the seven palette colours (six hex values plus named white) are used; no extra hex values creep in.
- Hero headline lines rise with the staggered delays; the accent bar draws down; the pulse dot rings loop at 1800ms.
- Scrolling advances each staged scene: manifesto words light up, cash-flow threads draw, the trace highlight slides row to row at 420ms, spreadsheet steps rise in order, architecture steps crossfade.
- Proof figures expand and collapse with staggered trace rows; the carousel counter updates 01–04 and wraps.
- Access form validates email, shakes on error at 350ms, shows the busy dot, then the confirmation message.
- At 390×844 the navigation collapses, sections stack in one column, and nothing overlaps; at 1440×900 the stage composition matches the specification.
- With reduced motion enabled, pulses and blinks stop and all staged content is visible in its final state.
- Keyboard focus is visible on every link, row button, carousel control, and the email field; decorative diagrams are hidden from assistive technology.
