---
title: Ternway Docs for Building Software
sourceUrl: https://www.balsa.com
siteType: Tech & SaaS
author: tole
tags: saas, documentation, project-management, product-ui, pricing
---

# Ternway Docs for Building Software

## Role

You are a senior front-end engineer and product designer rebuilding, from this specification alone, the marketing homepage of a fictional software-documentation product called Ternway. Work to the standard of a polished venture-backed SaaS landing page: a quiet off-white page, one humanist grotesque sans doing almost all the work, small dense product-interface mockups built from real DOM (never screenshots), and two saturated accent cards — amber and purple — that carry the colour. Every brand, company, person, project, task, date, price, and sentence below is invented for this build; do not substitute any real company, product, person, or copy.

## Goal

Build one long homepage that sells a single idea — the document you write the plan in is also the document that runs the plan. It opens with a frosted sticky header and a small dark announcement pill, states the proposition in one large headline, and immediately shows a layered product document: a roadmap page with a status chip, a share button, a task count, and floating summary cards. It then walks through six feature stories, each pairing short editorial copy with a faithful miniature of the product UI — highlights, a manifesto with three checkmarked claims, a to-do focus view with live checkboxes, an AI-assisted starter, image annotation on a purple card, a sortable task table, and a timeline — before landing on three pricing tiers, a centred closing call to action, and a minimal footer. The visitor should feel they are looking over the shoulder of a real team mid-project: avatars, dates, tags, and half-finished tasks everywhere, all of it crisp, small, and calm.

## Rules

- Fictional content only. Use the invented names, tasks, dates, and copy in this specification exactly. Links that leave the page point to `https://ternway.example/` placeholders or to in-page anchors such as `#pricing`, `#tasks`, and `#top`. The only real URL anywhere in the build is none at all; every href is an anchor or a `.example` placeholder.
- Product UI is built, not pictured. Every mockup — document page, task table, timeline, annotation card — is real HTML/CSS with real text, so it stays sharp at every width and can be read by assistive technology. The few photographic areas (avatar portraits, one annotated design image) are labelled placeholder boxes: flat panels with a caption such as `[ Avatar — placeholder ]`, a subtle dot pattern, and the correct aspect ratio. Never load external media.
- No cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, or tracking notice of any kind, even as decoration.
- Palette discipline: the seven measured values in §1 are the entire palette. Amber and purple each own exactly one feature card and small tags; the bright blue is for links and checkmarks inside the mockups; everything else is ink, white, and off-white. No gradients except soft scrims under floating cards.
- Motion is measured, not decorative. Use only the durations, springs, and easings in the §8A Motion Table, each labelled with its evidence source. Anything listed as not recorded must not be given an invented timing; leave it static or reuse the nearest measured row and say so in a code comment.
- Respect `prefers-reduced-motion`: show every card, headline, and mockup at full opacity and final scale immediately; the button arrow appears without travelling.
- Keyboard and touch parity: header links, the announcement pill, checkboxes in the to-do mockup, pricing buttons, and footer links are real interactive elements with a visible focus ring; nothing important is hover-only, and the task table and timeline remain fully readable without hovering.
- One page only. Navigation items scroll to sections on this page; mockup rows are inert text, not links to separate routes.
- Screen-reader honesty: decorative mockup chrome (window dots, tag chips, avatar stacks) is `aria-hidden` where it repeats visible text, section headings are real headings in order, and placeholder boxes carry their caption as accessible text.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, used exactly as written:

- Page background and card white: `#fff`
- Ink — headlines, body text, dark announcement pill, primary buttons: `#0f0f0f`
- Off-white — frosted header tint, quiet section wash, table header rows: `#f7f7f7`
- Link and checkmark blue inside product mockups: `#0099ff`
- Amber — the highlights feature card and its small tags: `#ffb700`
- Purple — the annotation feature card and its numbered note pins: `#914db2`
- Deep blue — secondary links, focus rings, timeline accents: `#175ce6`

Muted text is ink at reduced opacity (roughly six-tenths strength for secondary copy, eight-tenths for dense mockup text), never a separate grey hex. Hairline borders are ink at about one-tenth opacity. Floating cards sit on long, soft, multi-layer shadows: several stacked offsets growing from about 2px to about 128px of blur at very low opacity, tinted warm under the amber card and violet under the purple card. Avatar portraits carry a 2px white ring so overlapping faces separate cleanly.

Type is one humanist grotesque sans throughout — open apertures, neutral rhythm, tabular figures for dates and counts — in weights 400, 500, 600, and 700, with a plain monospace reserved for code formatting inside the spec mockup and small tag labels. The scale is deliberately small and product-like:

- Hero headline: 48px on desktop, 32px on phone, weight 700, letter-spacing about −1.5px, line-height near 1.1.
- Section headlines: 24px, weight 700, letter-spacing −0.01em, line-height about 1.25.
- Editorial body copy: 14px, line-height 18px to 20px, weight 400, muted ink for paragraphs and full ink for lead-ins.
- Product-mockup text: 14px for row titles, 11px for metadata, tags, and table headers, line-height 13px to 18px.
- Pricing figures: 48px weight 700 for the headline price, 14px for the billing note beneath.
- Buttons and header links: 14px, weight 500 to 600.

Corners are soft and consistent: 8px on buttons and small chips, 12px on cards and mockup windows, 16px on the largest floating panels, fully round on avatars, status dots, and checkbox circles. The content column is centred with generous side padding — about 100px on wide desktop, 16px on phone — and feature sections alternate between a centred narrow text block and a wide mockup stage.

## §2 Frosted header and announcement pill

A sticky header, full width, frosted: off-white at about eight-tenths opacity with a 12px backdrop blur, so page content ghosts beneath it as it scrolls. Left: a compact wordmark — a small geometric mark, roughly 25×24px, beside the name Ternway in 16px weight 700. Right: a single quiet text button, "Log in", 14px weight 500, 32px tall, 8px radius, transparent at rest. There is no hamburger and no nav list; the header is a logo and one door.

Directly beneath, centred, sits the announcement pill: a dark ink capsule, white 14px text reading "Ternway has joined Northbeam", with a small chevron-arrow at its right end built from a 2px shaft and a rotated square head. This pill is the page's signature micro-interaction (see §8A): at rest the arrow is just the chevron; on hover or focus a short horizontal shaft grows out behind the chevron head, widening the arrow. The whole pill is one link to `https://ternway.example/news`.

## §3 Hero — headline and layered document

Centred, airy, top padding about 64px. The headline, one line on desktop, two on phone: "Docs for building software". Beneath it a centred paragraph, maximum width about 560px, muted ink: "Ternway is for organising ideas, tracking projects, and collaborating with your team. Give it a try and see how it can simplify your workflow." No primary button in the hero itself; the product is the call to action.

Below the copy, the hero stage: a large white document window, 12px radius, hairline border, deep soft shadow, tilted not at all — flat, frontal, confident. Its top bar carries a "Share" button and a "Tasks" button with a count badge reading 16. The document body shows a bus emoji beside the title "Ternway Roadmap" at 32px, a status chip "In progress", a date "Jan 04, 2027", and a "Next week" group heading. Floating over the document's lower right, offset beyond its edge, a smaller summary card repeats the roadmap title with its status and date, and a second mini-card lists a milestone, "Modules v2 final", tagged `#feat-better-docs` in monospace. An avatar stack of four placeholder portraits with white rings overlaps the document's top-right corner. On phone the floating cards tuck inside the stage width and the document title drops to 24px; nothing is hidden, only re-stacked.

## §4 Highlights — the amber card

A two-part feature section. First, centred editorial copy: headline "Highlights the important stuff", then a paragraph: "Ternway keeps your team and external stakeholders up-to-date, with minimal extra work. The status, key dates, and relevant links of your project are available at a glance."

Then the stage: a wide amber card, 12px radius, warm-tinted layered shadow, containing a white document sheet. The sheet shows the roadmap summary again at small scale — title, status chip, date, a short paragraph, and a row of link chips. The amber is flat and total; white text never sits directly on it except small 11px tag labels in ink on amber chips. The card bleeds slightly wider than the text column on desktop and goes edge-to-edge with 16px gutters on phone.

## §5 Manifesto — a better doc, three claims

A narrow centred text section, no mockup, the page's one moment of pure argument. A small eyebrow line, "A better doc for making software", then a paragraph at 18px: "We are huge fans of the big general-purpose doc tools. They are great for lots of different use cases, but we aim to make a document that is great for making software — with the ability to write specs and put a plan into action in one place." The phrase "great for making software" is set in full ink while the rest is muted, so the eye lands on it.

Beneath, three claims in a row on desktop, stacked on phone, each led by a blue checkmark in a circle: "Simplified text formatting that makes docs easy to write and a joy to read"; "Structured modules like milestones that can power views like timelines and rosters"; "All-in-one workflow from doc to execution without the overhead of out-of-date documentation or switching tools".

## §6 To-dos in focus — checklist mockup

Editorial copy first: headline "Brings your to-dos into focus", paragraph "Write your specs and create milestones and tasks for your project right away — setting deadlines and assigning work in context is a game changer. Ternway's task view gives you a dedicated breakdown of your project's to-dos, front and centre." The words "task view" are a blue underlined link to `#tasks`. A small "Learn more" text link with the growing-arrow treatment follows.

The mockup is a document page titled "Kickoff prep" containing a live checklist: three rows with real round checkboxes — "Create a feature channel in chat", "Project plan first draft (this one)", "Kick off meeting" followed by a rocket emoji — the first checked, its label struck through and muted. Below, a caption paragraph: "Ternway's checkboxes are no ordinary checkboxes. With milestones and tasks, you can easily organise your projects, track progress, assign responsibility, and power views like timeline." A side rail lists the document's building blocks as small labelled rows: "Text formatting (WYSIWYG) and modules", "Highlighting", "Milestones and tasks", "Paragraphs", "Image annotation: it would be so useful to be able to label screenshots", "Bullets and lists", "Code formatting", "Timeline view" — each with a tiny glyph, 11px metadata type, hairline separators. Toggling a checkbox updates its row only; the count badge elsewhere does not change.

## §7 The spec itself — problem and audience

A full-width white document sheet, the spec the previous sections have been promising, set like a real internal doc: a "Problem Statement" heading at 24px and a dense 14px paragraph — "Making software is a team effort that requires collaboration and coordination among team members. However, the current tools available for writing and managing software documentation are often disconnected from the actual development process, leading to inefficiencies, misunderstandings, and delays. This product aims to solve these problems by providing a better way to write, organise, and execute software plans in one place." Then an "Audience" heading and four bulleted rows: product managers who write and communicate specs; engineers who need requirements and dependencies; designers collaborating with engineers and stakeholders; executives staying updated on progress. Inline, the sheet demonstrates the formatting it describes: one highlighted phrase with an amber wash, one monospace code span, one blue link. The sheet is narrower than the stages around it — a reading column, not a billboard.

## §8 AI starter and annotation — the purple card

Two features share this stretch. First, editorial copy with a small sparkle glyph: headline "Ternway helps you get started", paragraph "Sometimes the hardest part of writing specs is the first step. Jot down a little about your project and Ternway will help you hit the ground running with some AI-assisted suggestions…" Beside it, a small prompt card: a one-line input placeholder, "A doc for our spring launch…", and three suggestion chips. The card is static; typing is not simulated.

Second, the annotation feature on the purple card, mirroring §4's amber stage. Copy above: headline "Annotate your designs", paragraph "It's super handy to add annotations directly on your designs, graphs, or screenshots. The notes are easy to read and your images are left doodle-free." On the purple stage, a white sheet holds a labelled placeholder image, `[ Design screenshot — placeholder ]`, with three numbered purple pins — 1, 2, 3 — placed on it, and three note cards beside it: "Annotate directly on your image", "Doodle-free notes on the beautiful design-final-v2.png", and "This is a little post-it note on why image annotation is neat". Each note card carries its number in a purple circle and a small avatar placeholder. The pins and cards are static; selecting one does not move the others.

## §9 Sort, filter, and get work done — task table

Copy first: headline "Sort, filter, and get work done" set over two lines, paragraph "Turn your complex projects into plans for execution. Stay organised by seeing the whole team's progress or simply focusing on tasks assigned to you."

Then the widest mockup on the page: a task table window titled with a bus emoji and "Ternway Roadmap", subtitled "16 tasks". A toolbar row reads "Group: Milestones", "Sort: Created", "People: Everyone", and a "Filter" button. Rows are grouped under a "Done" heading, then ungrouped; each row has a round checkbox (checked rows struck through), a task title, a milestone tag, an assignee avatar placeholder, and a date. Use these rows, in order: "Kick off meeting" / Kickoff prep / Aug 28; "Highlighting" / Text formatting and modules / Aug 28; "Image annotation: it would be so useful to be able to label screenshots" / Text formatting and modules / Aug 28; "Refresh task view with newly created tasks" / FE – Task view / Aug 28; "Filtering consolidation: directory, milestone, task" / Design to-do / Aug 31; "Empty screen for task view" / Design to-do / Aug 31; "Filter: completed tasks" / Design to-do / Aug 31; "Create a feature channel in chat" / Kickoff prep / Sep 3; "Project plan first draft (this one)" / Kickoff prep / Sep 3; "Milestones and tasks" / Text formatting and modules / Sep 3; "Paragraph" / Text formatting and modules / Sep 6; "Bullets and lists" / Text formatting and modules / Sep 6; "Code formatting" / Text formatting and modules / Sep 7; "Show number of outstanding tasks in the task button" / FE – Task view / Sep 17; "Investigate group coming back for ungrouped tasks" / FE – Task view / Sep 19; "Show all tasks in project ungrouped, sorted by date" / FE – Task view / Sep 19; "How to hide completed tasks" / Design to-do / Sep 19; "Toolbar logic" / Design to-do / Sep 21; "Clicking on user icon again toggles back to Everyone" / Design to-do / Aug 17. Row titles are 14px, tags and dates 11px muted, hairlines between rows, checked rows muted throughout. On phone the milestone tag column drops and dates stay; the table never scrolls sideways.

## §10 Timeline view

Copy first: headline "Ternway powers a timeline view", paragraph "Ternway visualises your projects for you — from a bird's-eye view, you can see how they might affect each other and the progress of your team overall."

The mockup is a Gantt-style window: a month header row — February, March, April — with week ticks 06, 13, 20, 27 repeating, and horizontal bars grouped by milestone, each bar a rounded pill with an emoji and label: "Text Formatting" with "Kickoff", "Refactor", "Basic formatting", "Anchor text"; "Modules" with "Text modules", "Lists and bullets", "Milestone module", "Pizza party"; "Team roster modules" with "Kickoff", "BE breakdown", "1% launch". Bars use ink, amber, purple, and blue fills at low saturation against white, labels 11px to 14px, and a toolbar reading "Show: filtered" and "Sort: status". The bars are inert; there is no dragging, zooming, or date scrubbing. On phone the month header compresses to two months and bar labels truncate with an ellipsis rather than wrapping.

## §11 Pricing — three tiers

A centred section, anchor `#pricing`. Three white cards in a row on desktop, stacked on phone, 12px radius, hairline borders, the middle card lifted with the deeper layered shadow. Each card: tier name at 14px weight 600, price at 48px weight 700, billing note at 14px muted, a feature list with blue checkmarks, and a full-width button, 8px radius.

- Starter — FREE. "Up to 5 projects", "Status updates", "Timeline", "Directory", "Calendar integration". Button: "Try for free", quiet outline style.
- Professional — $9 per editor / month, billed annually; $12 billed monthly. "Everything in free…", "Unlimited projects", "Unlimited viewers", "Soon: Private projects", "Soon: Initiatives". Button: "Sign up", solid ink.
- Enterprise — $39 per editor / month, billed annually; $49 billed monthly. "Everything in pro…", "Private initiatives", "Reporting", "SAML SSO", "SCIM provisioning". Button: "Get started", solid ink.

Buttons link to `https://ternway.example/signup`. Prices are invented for this build and must not be replaced with any real product's pricing.

## §12 Closing call to action and footer

A centred closing block with generous vertical padding: headline "Get started quickly" at 32px, paragraph "Start your next project in Ternway and invite your teammates to help.", and one solid ink button, "Sign up", with the growing-arrow treatment, linking to `https://ternway.example/signup`.

The footer is a single quiet row on white, hairline top border: left, the small wordmark; right, three text links — "Security", "Privacy Policy", "Terms of Service" — pointing to `https://ternway.example/security`, `https://ternway.example/privacy`, and `https://ternway.example/terms`; and a muted line "© 2027 Ternway, Inc." On phone the row wraps into two lines, links first, copyright beneath. Nothing else lives in the footer: no newsletter field, no social icons, no sitemap columns.

## §8A Motion Table

Evidence hierarchy: CDP rendered capture first, then measured CSS, then JavaScript literals from the page's own bundles, then live impression. Every row is labelled with its source. The homepage ships no CSS transitions or keyframes at all — all motion is JavaScript-driven springs — so there are no measured-CSS rows. Rendered capture (desktop 1440×900 and mobile 390×844, full scroll plus hover pass) recorded 20 started animations per viewport, all of them the button-arrow interaction below; no scroll-triggered animation fired during capture, so appear presets are sourced from JS literals and labelled as such.

| Trigger | Element | Effect | Duration / spring | Source |
| --- | --- | --- | --- | --- |
| Hover / focus enter | Announcement pill and arrow buttons — arrow shaft (2px bar behind chevron head) | Opacity 0 → 1, scaleX 0.375 → 1 with slight overshoot to about 1.008, translateX −2.5px → 0; shaft width grows 3px → 8px | 370 ms sampled spring, fill both, 1 iteration | CDP rendered (both viewports) |
| Hover / focus leave | Same arrow shaft | Reverse of the above, opacity back to 0 | 370 ms sampled spring | CDP rendered (both viewports) |
| Hover / focus | Button body (pill and text buttons) | A spring runs on the button itself; sampled opacity stayed 1 and transform stayed none, so the animated property (likely background) is not recorded | 370 ms and 560 ms variants observed | CDP rendered; property not recorded |
| Scroll into view | Feature cards and mockup stages (appear preset A) | Opacity 0 → 1, scale 1.2 → 1 | Spring stiffness 500, damping 60, mass 1 | JS literal |
| Scroll into view | Secondary cards (appear preset B) | Opacity 0 → 1, scale 1.1 → 1 | Spring stiffness 300, damping 40, mass 1 | JS literal |
| Scroll into view | Playful accents (appear preset C) | Opacity 0 → 1, scale 1.1 → 1, visibly bouncy | Spring stiffness 50, damping 5, mass 0.7 | JS literal |
| Scroll into view | Small badges (appear preset D) | Opacity 0 → 1, scale 0.5 → 1, delayed | Spring stiffness 400, damping 30, mass 1, delay 250 ms | JS literal |
| Scroll into view | Wide panels (appear preset E) | Opacity 0 → 1, scale 1.1 → 1 | Spring stiffness 300, damping 50, mass 1 | JS literal |
| Scroll into view | Slow panels (appear preset F) | Opacity 0 → 1, scale 1.1 → 1, gentle | Spring stiffness 111, damping 30, mass 1 | JS literal |
| Scroll into view, phone only | Task table and timeline windows | Opacity 0 → 1, scale 2 → 1 | Spring duration 300 ms, ease cubic-bezier(0.44, 0, 0.56, 1), stiffness 150, damping 8, mass 0.3 | JS literal |
| Hover / press | Arrow button variant | Variant swap driven by spring | Stiffness 400, damping 30, mass 0.2 | JS literal |
| Default component transition | Buttons and interactive components generally | Variant and gesture changes | Spring stiffness 500, damping 60, mass 1, delay 0 | JS literal |
| Page load | Hero headline, copy, document stage | No load animation observed in capture; treat as static on load | not recorded | CDP rendered (absence) |
| Scroll | Header shadow / background change on scroll | not recorded | not recorded | — |
| Hover | Pricing cards, task rows, timeline bars | not recorded | not recorded | — |
| Click | Checkboxes in to-do and task-table mockups | State toggle only; check draw-in timing not recorded | not recorded | — |

Implementation notes: springs must be sampled or integrated, not approximated with a single cubic-bezier, because the arrow shaft's overshoot past scaleX 1 is part of the feel. Appear presets trigger once when the element enters the viewport and do not replay on scroll-up. The phone scale-2 preset applies only below the phone breakpoint; desktop stages use presets A–F.

## Responsive

Three measured breakpoints govern the page: desktop at 1200px and wider, tablet from 768px to 1199px, phone at 767px and narrower. Rendered capture confirmed both ends of that range: desktop page height about 5817px at 1440×900, mobile about 6478px at 390×844, with no capture failures, timeouts, or horizontal overflow in either pass.

- Desktop (≥1200px): content column centred with about 100px side padding; hero headline 48px on one line; feature copy centred above wide stages; manifesto claims in three columns; pricing in three columns with the middle card lifted; task table shows title, milestone tag, avatar, and date.
- Tablet (768–1199px): side padding shrinks, stages narrow proportionally, pricing stays three-across until it would cramp, then stacks; floating hero cards pull closer to the document edge.
- Phone (≤767px): 16px gutters; hero headline 32px; announcement pill text truncates gracefully before the arrow; manifesto claims and pricing stack in one column; task table drops the milestone-tag column; timeline shows two months with truncating bar labels; footer wraps to two lines. The task-table and timeline windows use the phone-only scale-2 appear preset from §8A.
- Touch: hover-only affordances (the growing arrow) also trigger on focus and are never the only way to reach a link; checkboxes keep a minimum 24px tap target even though the drawn circle is smaller.
- Honest limits: tablet behaviour between 768px and 1199px is inferred from the breakpoint structure and CSS, not from a rendered tablet capture; the exact column at which pricing stacks inside that range is not recorded. Text sizes between breakpoints are as specified in §1 and do not fluidly scale.

## What does not exist

- No cookie banner, consent bar, privacy pop-up, or tracking notice.
- No newsletter form, email capture, chat widget, or support bubble.
- No navigation menu, hamburger, mega-menu, or breadcrumb; the header is a logo and "Log in".
- No customer logo wall, testimonial carousel, star ratings, or press quotes.
- No video, autoplay media, animated background, parallax layers, or scroll-jacking.
- No dark mode, theme toggle, or language switcher.
- No search box, command palette, or keyboard-shortcut overlay.
- No blog, changelog, or resource cards on this page; the footer has three legal links and a copyright line only.
- No real screenshots or photography; mockups are built DOM and photographic areas are labelled placeholders.
- No interactive product demo: the task table does not sort, the timeline does not drag, the AI card does not generate, and annotation pins do not move. Only checkboxes toggle and buttons link.

## Build

Build one static page with semantic landmarks: `header`, `main` with one `section` per numbered part above, and `footer`. Use CSS custom properties for the seven palette values and reference them everywhere; no other hex values anywhere in the stylesheet. Build every mockup from real elements — lists for checklists and task rows, a table or grid with proper row semantics for the task table, absolutely positioned pills for timeline bars — so text remains selectable and readable without JavaScript. Implement motion with a small spring integrator or the Web Animations API sampling the springs in §8A; do not pull in a heavy animation framework for two interactions. The growing arrow is pure structure: a chevron head (rotated square, two 2px strokes) plus a 2px shaft whose opacity, scaleX, and translateX follow the measured spring. Appear presets use an IntersectionObserver that fires once per element. Placeholder boxes are flat panels with a dot pattern and a centred caption. All links are anchors or `.example` placeholders. The page must render completely and correctly with JavaScript disabled, with motion as progressive enhancement only.

## Verify

- Header: frosted blur visible over scrolling content, logo left, "Log in" right, no menu at any width.
- Announcement pill: arrow shaft grows on hover and on keyboard focus, overshoots slightly, and retracts on leave, at both desktop and phone widths.
- Palette audit: exactly the seven hex values from §1 appear in the built CSS; amber appears only on the highlights card and its tags, purple only on the annotation card and its pins.
- Type audit: hero 48px desktop / 32px phone, section headlines 24px, mockup metadata 11px, monospace only in code spans and tag labels.
- Mockups: hero document, checklist, spec sheet, annotation sheet, task table with all nineteen rows, and timeline with all three milestone groups render as crisp DOM text at 1440px, 768px, and 390px with no horizontal scrollbar.
- Pricing: three tiers, invented prices as specified, middle card lifted on desktop, stacked on phone.
- Motion: arrow spring matches the 370 ms sampled profile; appear presets match their stiffness/damping/mass rows; phone task and timeline windows use the scale-2 preset; reduced-motion shows everything at rest immediately.
- Absence audit: no cookie banner, no modal, no chat widget, no external media requests, no real brand names, and no URL other than anchors and `.example` placeholders anywhere in the page.
- Keyboard walk: tab order runs header, announcement pill, hero links, checklist checkboxes, pricing buttons, closing button, footer links, with a visible focus ring at every stop.
