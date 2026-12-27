---
title: Postlane — Email Platform for Product Teams
sourceUrl: https://autosend.com
siteType: SaaS & Dashboard
author: tole
tags: email, saas, developer-tools, landing-page, api
---

# Postlane — Email Platform for Product Teams

## Role

You are a front-end builder recreating a single long-form marketing page for a fictional email platform. Work only from this specification. Every name, person, company, number, and line of copy below is invented for the replica; keep it exactly as written and do not substitute real brands, real people, or real product names anywhere.

## Goal

Build one responsive landing page that presents an email service for developers, marketers, and software agents in a single platform. The page moves from a compact header and a large centred hero, through live-feeling delivery statistics and a rotating row of customer marks, then three numbered product chapters (transactional messages, marketing campaigns, and workflow sequences), a multi-project panel, an agent-integration grid, three testimonials, a closing question panel, and a dense multi-column footer. The overall impression is a calm, paper-like stone surface with indigo accents, monospace micro-labels, hairline borders, rounded cards, and small product-interface mockups built from labelled placeholder boxes rather than photographs.

## Rules

- One page only. Navigation items, buttons, and footer links are inert placeholders pointing to `.example` destinations or in-page anchors; contact addresses use the `.example` domain, for example `hello@postlane.example`.
- Do not add a cookie banner, consent bar, newsletter popup, chat widget, pricing table, sign-up form, or any section not described here.
- Media is represented by clearly labelled placeholder boxes (for example "Placeholder: customer logo", "Placeholder: campaign list mockup"). Do not hotlink images and do not draw fake photographs.
- Code samples are fictional and use `https://api.postlane.example/v1/messages` with a placeholder token written as `Bearer YOUR_TOKEN`.
- Keep the layout light: warm off-white background, white cards, dark stone text, indigo as the single saturated accent, and a small green reserved for the operational status dot.
- Motion must follow the measured values in §8A only. Where a behaviour is marked "not recorded", do not invent a duration for it; either omit that motion or make the state change instant.

# Replica Specification

## §1 Palette and type

Measured colours (use only these seven values; describe any other tint in words such as "pale indigo wash" or "mid stone grey" without adding new hex values):

- Page background, warm paper white: `#FAFAF9`
- Card and panel fill, soft stone: `#F5F5F4`
- Primary text, near-black warm stone: `#292524`
- Secondary text, warm mid grey: `#79716B`
- Primary accent, vivid indigo: `#625FFF`
- Deep accent for pressed states and small text on light fills: `#4F39F6`
- Status green for the operational dot and its halo: `#00B95C`

Pure white is used for raised cards and the header surface; describe it in words rather than adding an eighth value. Borders are hairlines in a pale stone tone, slightly darker than the card fill. Indigo appears as soft washes behind icon chips, as the filled primary button, as a gradient that deepens toward the bottom of the hero and closing panels, and as the progress fill inside the chapter tabs. A few small third-party-style marks in the integration grid may use muted categorical colours (clay, sky, amber, rose) described in words only.

Type is set in three voices, described by character rather than by name. Headings and body use a clean, neutral grotesque sans with tight tracking at display sizes and comfortable line-height at body sizes. Labels, navigation, tab names, statistics captions, and footer headings use a monospace face, often uppercase with slight letter-spacing, giving the page a developer-tool register. One display word in the hero may use a wide, geometric, slightly retro sans to break the rhythm, and testimonial quotes may use a soft serif for contrast. The hero headline is very large (roughly three to four times body size on desktop, stepping down on mobile), section headlines are around 32–40px, body copy is 14–16px, and micro-labels are 11–12px. Corners are generously rounded: small controls around 8px, cards around 12–16px, pills fully round.

## §2 Header

A slim sticky header sits on a white surface with a hairline bottom border. On the left, a compact wordmark: a small indigo rounded square containing a white envelope glyph placeholder, followed by the name "Postlane" in semibold sans. Centre navigation, in monospace, reads: Solutions (with a small chevron, behaving as a dropdown button), Agents, Pricing, Docs, Blog. On the right, a quiet "Log in" text link and a filled indigo pill button labelled "Sign up". On mobile the centre links and right actions collapse behind a hamburger button at the far right; the wordmark stays left and a compact "Sign up" pill may remain visible. Hovering a nav item darkens its text; the logo fades slightly on hover.

## §3 Hero

The hero is centred on the warm paper background, with a soft indigo gradient pooling at the bottom edge of the section. At the top, a small pill announcement: a dark "New" badge, the text "Inbound Message API: Postlane can now receive messages too." and a right-pointing arrow. Below it, the display headline is stacked across several short lines in dark stone, reading "Email for teams who ship with agents", with one word set in the wide geometric display voice and a blinking caret bar after the final word, as if typed. A two-line subheading in mid grey follows: "Transactional, marketing and workflow messages in one platform. Priced by volume, not by contacts." Two buttons sit beneath: a white outlined button "Book a demo" and a filled indigo button "Sign up".

Under the buttons, three equal cards in a row (stacking on mobile) introduce the agent-facing surface. Each card is white with a hairline border, a small indigo icon chip, a title, one sentence, and a monospace "Docs" link with an arrow. The cards read: "Email API — A fast, dependable message API your software agents can call directly."; "MCP — Build templates, draft campaigns, manage contacts, and watch delivery stats."; "skill.md — Give your agent the full API reference and our recommended practices in one file." The third card title is set in monospace.

## §4 Statistics strip and customer marks

A statistics band follows, divided by hairlines into four columns on desktop and two on mobile. Each cell shows a large tabular number above a monospace caption: "2,847,510 — Messages delivered in the past 7 days"; "97.8% — Deliverability rate"; "1.6s — Average time to inbox"; "2.1% — Average bounce rate". Numbers are dark stone; captions are mid grey.

Below, a centred line reads "Trusted by small teams and large companies alike", above a rotating carousel of customer wordmarks. Five marks are visible at a time as labelled placeholder boxes ("Placeholder: customer logo") in muted stone; the set cross-fades and slides vertically in a staggered cycle (see §8A). Keep the marks monochrome and quiet so the band reads as texture, not advertising.

## §5 Chapter one — transactional messages

Each product chapter opens with a monospace eyebrow such as "#01 — Transactional Email", a 32–40px headline, and a one-line summary. Chapter one headline: "One-time codes, updates, and alerts your users can rely on." The body is a two-column layout: on the left, a vertical tab list; on the right, a product mockup panel that changes with the selected tab. Tabs are "Email API / SMTP", "SDK", "Inbound", and "Webhooks", each with a short description under the active tab: respectively "Deliver transactional messages from your code with a clean REST API or SMTP relay."; "Drop-in libraries for popular runtimes, so you are delivering within minutes."; "Receive a message and get structured data back: bodies, attachments, headers, and authentication checks, already parsed."; "Real-time event notifications for every delivery, open, bounce, or failure." The active tab carries a thin progress bar that fills over the chapter's timed advance cycle (see §8A); on mobile the tabs become a horizontal row with a horizontal progress fill.

The right panel for the first tab is a dark code window with language tabs across the top — cURL, Node, Rust, Go, PHP, C#, Java, Python — and a fictional request sample using the `.example` endpoint and placeholder token, showing fields for from, to, subject, template id, and an unsubscribe group id. Syntax colours are muted (soft indigo keys, warm amber strings, grey comments) described in words. Other tabs swap the panel for labelled placeholder mockups: an install snippet card, an inbound JSON card, and an event-stream card. A text link under the chapter reads "All about transactional email" with an arrow.

## §6 Chapter two — marketing campaigns

Eyebrow "#02 — Marketing Email"; headline "Campaigns that reach, engage, and convert." The same tab-and-panel pattern returns with tabs "Campaigns", "Domain Warmup", "Dynamic Segmentation", and "Email Builder", described respectively as "Create, personalise, and deliver polished marketing messages to the right audience, from newsletters to launches."; "Warm up a new domain gradually to build trust with mailbox providers."; "Segment audiences dynamically by behaviour, contact properties, and engagement signals."; "Build messages without bothering your developers: write in markdown, preview instantly, ship in minutes."

The panel mockup is a campaign list card. At its top, a header row reads "Campaigns" with a small caption "Marketing messages you can deliver to your contacts." and a "New Campaign" button. Rows list a status chip ("Delivering" in indigo wash, "Delivered" in stone), a date and time, a campaign name, and a subject line, for example: "Delivering — 24 Mar, 10:24 AM — Spring Product Release — Subject: What we shipped this month, plus a surprise"; "Delivered — 20 Mar, 10:40 AM — Weekly Newsletter — Subject: Notes on building calmer software"; "Delivered — 20 Mar, 10:40 AM — Feedback Survey — Subject: Tell us what to build next". A "Past Campaigns (3)" divider separates the active row from completed ones. The chapter closes with the link "All about marketing email".

## §7 Chapter three — workflow sequences, projects, and integrations

Eyebrow "#03 — Email Workflows"; headline "Sequences that carry users from sign-up to retention." Tabs are "Workflow Builder", "Smart Triggers", and "Analytics & Insights", described as "Create welcome sequences, onboarding flows, and re-engagement campaigns that run on their own."; "Start a sequence from user actions, contact property changes, or custom product events."; "Watch opens, clicks, and conversions as they happen, and spot what is working." The panel is a labelled placeholder flow diagram: three rounded nodes connected by hairline paths, with a small analytics card showing invented open and click percentages. Closing link: "All about email workflows".

Next, a split panel introduces multi-project support. Left side: eyebrow "Multi-project support", headline "Multiple projects, one bill.", and copy explaining that each product, client, or environment gets isolated contacts, domains, and API keys. Right side: a stacked project-switcher mockup with two project rows ("Northwind — northwind.example" and "Frostline — frostline.example", each with a small avatar placeholder) and a dashed "New Project" row.

Then an integrations section: eyebrow "Agent Integrations", headline "Works with your favourite agent." A grid of eight tiles, each a white rounded card with a labelled logo placeholder and a fictional assistant name: "Atlas", "Beacon", "Compass", "Drift", "Ember", "Fable", "Grove", and "Others". Tiles lift slightly and deepen their border on hover.

## §8 Testimonials and closing panel

Three testimonial cards in a row (stacking on mobile), each with a serif quote, a name, and a role at a fictional company: "Postlane changed how our small team handles product email. Support is quick, and adding a large user list cost us almost nothing extra." — Maya Chen, Northwind; "Moving over was painless. The migration took an afternoon, the team answered everything, and the product holds its own against far bigger tools. I would recommend it to any startup." — Daniel Okafor, Ledgerly; "We chose Postlane because it treats agents as first-class users. It fits how our models already think, and transactional messages just work." — Sofia Marino, Chief Executive, Vividgrid.

The closing panel is a wide rounded card with the indigo gradient pooling at its base. Headline: "Still wondering?" followed by "See what your favourite assistant has to say about us, then decide for yourself." Four outlined buttons read "Ask Atlas", "Ask Beacon", "Ask Compass", and "Ask Drift", each with a small logo placeholder. A final quiet link reads "Talk to a human".

## §8A Motion Table

Only measured motion is listed. Durations and easings below were observed in rendered behaviour or measured in the page's own styles and scripts; anything else is marked "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing / notes |
| --- | --- | --- | --- | --- |
| Idle cycle | Customer logo carousel items | Enter: blur from 4px to sharp, opacity 0 to 1, rise 40px; exit mirrors it upward | 500ms | Linear; items staggered with delays stepping by 140ms (0ms, 140ms, 280ms, 420ms), fill both ways |
| Timed advance | Active chapter tab progress bar | Vertical fill from -100% to 0 on desktop; horizontal fill on mobile | 6000ms | Linear |
| Idle | Status dot halo in footer | Ping: scale to 2 while fading to transparent | 1000ms | Keyframe easing cubic-bezier(0, 0, 0.2, 1); repeats; disabled under reduced-motion preference |
| Idle | Caret bar after hero headline | Blink between visible and hidden, alternating | 600ms | Linear, alternate direction |
| Hover / focus | Links, buttons, nav items | Text colour and background colour transitions | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Small controls and chips | Colour transitions, quicker tier | 100ms | Measured utility tier; easing not recorded |
| Press / tab change | Interactive panels and tab content | Scripted enter/exit movement | 200ms | cubic-bezier(0.23, 1, 0.32, 1) |
| State change | Small toggles and labels | Scripted fade/shift | 150ms | ease-in-out |
| Panel change | Chapter mockup panels | Spring-like settle with no bounce | 300–400ms | Sampled spring curve; treat as a soft ease-out settle |
| Menu / popover open | Dropdown surfaces | Fade with a 2px directional slide (up, down, left, or right variants) | 400ms | cubic-bezier(0.16, 1, 0.3, 1), measured in styles |
| Idle | Marquee track (where used) | Horizontal translation across one full set plus gap | 20000ms | Linear, infinite, measured in styles |
| Scroll | Section entrances on scroll | Not recorded | not recorded | Do not invent; sections may simply be present |
| Page load | Hero entrance choreography | Not recorded | not recorded | Do not invent a staged intro |

Respect `prefers-reduced-motion`: the ping halo and carousel cycling stop, and transitions become instant.

## §9 Footer

The footer sits on white with a hairline top border. The left column carries the wordmark, a one-line description ("Email for teams who ship with agents."), and a status line: the green dot with its ping halo beside "All systems operational". The remaining columns are headed in monospace — Solutions, Docs, Resources, Compare, Legal — with small stone links beneath: Solutions lists Transactional Email, Marketing Email, Email Workflows, Agents, Inbound Message API, Email Builder; Docs lists Getting Started, API Reference, Agents, Wiki, Deliverability, Changelog; Resources lists FAQ, Blog, Glossary, Affiliate Programme; Compare lists three fictional alternatives named "Gridmail", "Loopmail", and "Relaypost"; Legal lists Fair Use, Privacy, Terms, Sub-Processors, Data Processing Addendum. A bottom row carries "© 2026 Postlane Labs, Inc." on the left and "Find us on" with three social icon placeholders on the right. On mobile the columns wrap into two columns and the status line stays visible.

## Responsive

Both desktop (1440×900) and mobile (390×844) layouts were verified. Desktop uses a centred content column of roughly 1152px maximum width, three-column card rows, two-column chapter layouts with vertical tabs, a four-column statistics band, and a five-column footer. On mobile everything stacks to a single column with comfortable side padding: the header collapses to wordmark plus hamburger, the hero headline steps down while keeping its stacked lines and caret, agent cards and testimonials stack, statistics become two columns, chapter tabs become a horizontal scrollable row with the horizontal progress fill, the code window scrolls horizontally rather than wrapping, integration tiles form two columns, and footer columns wrap to two. No horizontal page scrolling at either width. Intermediate tablet widths were not separately verified; interpolate by collapsing three-column rows to one column below the point where cards would squeeze, and keep the chapter tab pattern horizontal there.

## What does not exist

There is no pricing table or price figure anywhere on the page, no sign-up or contact form, no cookie or consent banner, no newsletter popup, no chat widget, no video, no photograph of a person, no dark-mode toggle, no search box, and no blog article list. Testimonials have no headshots — names and companies only. The code sample is static text; it does not run. Buttons do not open real flows. Do not add any of these.

## Build

Build a single static page with semantic landmarks: header, main with one section per chapter, and footer. Use the palette and type voices from §1, hairline borders, and the rounded-corner scale described there. Represent every logo, avatar, diagram, and interface screenshot as a labelled placeholder box with a dashed or hairline border and centred muted label text. Implement the tab groups as real buttons that swap the adjacent panel and restart the 6000ms progress fill; timed advance tabs on the same cycle and pause the cycle while a tab is hovered or focused. Implement the logo carousel as a timed cross-fade using the 500ms linear enter/exit with 140ms stagger steps. Keep all copy exactly as specified, all links inert `.example` or anchor destinations, and all motion within §8A. Ensure keyboard focus is visible with an indigo outline, tabs are reachable and labelled, and the page remains fully readable with motion disabled.

## Verify

Check the finished page at desktop and mobile widths: header collapses correctly; hero headline, caret, announcement pill, and both buttons are present; the three agent cards, four statistics, and rotating logo marks render; each of the three chapters shows its eyebrow, headline, tabs, panel, and closing link, and tab switching swaps panels and restarts the progress fill; the project panel, eight integration tiles, three testimonials, closing panel with four ask buttons, and the full footer with status dot are present. Confirm no real brand, person, or product name appears anywhere, no price or form or banner exists, every link is inert, placeholder boxes are labelled, colours use only the seven measured values from §1 (other tints described in words), and every animation duration matches §8A with nothing invented for the "not recorded" rows.
