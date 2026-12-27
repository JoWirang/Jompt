---
title: Helmly — Help That Lives Inside Your Product
sourceUrl: https://frigade.com
siteType: Landing Page
author: tole
tags: saas, ai-assistant, product-ui, light, blue-violet
---

# Helmly — Help That Lives Inside Your Product

## Role

You are a front-end developer building a single-page marketing site for a fictional AI-native digital adoption platform called Helmly. Its assistant lives inside a customer's software product, learns that product by using it, answers questions, shows live walkthroughs, and completes permitted actions for the user. Build one self-contained page with invented copy, invented customer names, and hand-built product-interface mockups instead of screenshots or external media.

## Goal

Recreate a bright, precise, product-led SaaS homepage: a slim announcement bar and navigation, a centred hero over a soft compass-like radial motif, a large interactive-looking workspace mockup with an assistant card, a trust strip, three numbered response modes, a testimonial, a stale-help-centre contrast, proactive suggestions, a three-step learning model, an API panel, a free-trial band, a customisation grid, an FAQ, and a dense footer. The page should feel calm and engineered, with white surfaces, hairline borders, small mono labels, and blue-to-violet accents.

## Rules

- Use only the fictional Helmly name and invented people, companies, metrics, and examples in this specification.
- Do not use real logos, photographs, screenshots, customer names, or third-party brand names; draw every interface panel with HTML and CSS and use text wordmarks for the trust strip.
- Do not add a cookie banner, consent dialog, newsletter popup, chat launcher, pricing table, or signup form.
- Keep links as in-page placeholders or `hello@helmly.example`; never invent a real-looking external destination.
- Motion must come only from the measured timings in §8A; where a behaviour is listed as not recorded, implement it without a claimed duration or leave it static.
- Respect reduced-motion preferences by disabling looping and entrance animation.

# Replica Specification

## §1 Palette and type

Measured homepage-linked CSS colours, limited to seven values: primary blue `#015efb`, violet accent `#7728f0`, deep ink-navy `#1a233c`, page tint `#fafbfc`, panel grey `#f4f5f7`, muted blue-grey `#9aa0b0`, and body slate `#4a5063`. White is described in words only and used for cards and the main canvas. Borders are very light blue-grey hairlines; shadows are soft, wide, and low-opacity navy. Gradients move sparingly from the primary blue toward violet in the announcement bar, assistant highlights, and selected product states.

Typography pairs a humanist sans for display headlines with a clean grotesque sans for interface text and a monospace for eyebrows, step numbers, timestamps, and tiny status labels. Headlines are large, tight, medium-weight, and sentence-case with generous line breaks. Body copy is compact and slate. Buttons are small, fully rounded or softly rounded pills; cards use roughly 8–14px radii, while small controls use 5–9px radii.

## §2 Announcement bar and navigation

Begin with a narrow gradient announcement strip: a small "New" pill, the line "Meet the Assist API", supporting text about adding Helmly to an existing agent in one call, and a "Learn more" link. Below it, a sticky white navigation bar holds a simple geometric Helmly wordmark on the left; Products, Features, Resources, and Pricing in the centre or left-centre; and Log in plus a dark or blue pill-shaped Get Started button on the right. Dropdown affordances may be shown as small chevrons, but the menus do not need to open. Keep the bar airy, with hairline separation from the hero.

## §3 Hero

Centre the hero copy in a wide column. A small segmented control or paired labels introduces "Assistant" and "Assist API". The headline reads "Every question resolved inside your product", broken across two or three lines with the final word visually emphasised. Beneath it, one paragraph explains that the assistant learns the software by using it and provides answers, live walkthroughs, and help taking action without leaving the open product. Place two calls to action side by side: a solid Get Started pill and a quieter Watch video button with a play glyph. Under them, show two small option cards: "Use Helmly Assistant — UI included" and "Build with Assist API — Your agent and UI". Behind the copy, draw a faint compass or radial-line motif in pale blue-grey, never competing with the text.

## §4 Product workspace mockup

Below the hero, present a large browser-like workspace panel with a left sidebar, top search and notification row, and a main people-management screen. Invent a workspace name such as "Northwind Labs". Sidebar items include Inbox, Notifications, Workspace, Projects, Experiments, Archive, People, Security, Identity, and Billing, with People selected. The main panel invites members by email and lists invented people with Admin, Manager, and Editor roles. Overlay an assistant card near the lower right that says, in invented words, that it will tap Workspace and navigate to People, with a highlighted target state on the relevant sidebar item. Add a soft blue selection ring and a small cursor marker to sell the guided-tour idea without using an image.

## §5 Proof strip

Directly under the mockup, add three compact proof points in a row: "15-min install — Train on staging. Install the SDK in prod.", "Cloud or self-hosted — Your infra, your model keys.", and "SOC 2 Type II — GDPR compliant. EU and US hosting." Follow with a muted "Trusted by" label and a single row of invented text wordmarks in varied weights. Keep this strip quiet and monochrome.

## §6 From answer to action

Introduce the section with the heading "From answer to action." and a paragraph contrasting bots that only explain with an assistant that chooses the right response. Build three numbered columns: 01 Answer, grounded in the product itself; 02 Show, a walkthrough on the live screen; and 03 Do, where tools run permitted product actions. Under or beside the columns, place three small assistant conversation cards: a plan-and-SSO question with a grounded answer and two action chips; a chat-integration question shown as step 1 of 3 with a Next button; and an API-access request offering "Show me how" and "Do it". Each card carries a tiny "Powered by Helmly" footer.

## §7 Testimonial and stale-docs contrast

Add a large centred quotation from an invented engineering manager praising how quickly a working prototype was deployed and how tours were generated without manual configuration. Then build a two-panel contrast headed "The help centre told them to click a button that moved." On the left, show a faded help article with an outdated screenshot placeholder, numbered steps that no longer match the interface, and "Last reviewed 9 months ago". On the right, show the assistant offering to add an invented teammate by an `.example` email address and send the invite, with one clear confirmation button. Label the panels "You read the doc yourself." and "Helmly just does it."

## §8 Proactive help and learning model

A section titled "Help them before they ask." explains introducing a feature, finishing setup, or unblocking a stalled workflow, paired with a data-sources panel showing an empty state and a "Connect source" action. Next, "Helmly learns your product by using it." presents three numbered steps: it takes a seat like any user, works through real workflows, and re-learns as the team ships. Beside the steps, draw a miniature app map with nodes for Workspaces, Permissions, Integrations, Reports, and Team settings, connected by fine lines and small check markers, with a "Learning your product" status label.

## §8A Motion Table

Only timings measured in the live CDP animation capture (desktop and mobile passes) are listed; no duration below is invented. Anything not listed here is not recorded.

| Trigger | Element | Effect | Duration / easing |
|---|---|---|---|
| Load | Hero headline, supporting paragraph, and call-to-action row | Opacity fade with transform settle, staggered | 480ms cubic-bezier(.23,1,.32,1), with measured delays of 60ms, 120ms, and 180ms |
| Hover / press | Navigation buttons | Background-colour shift | 150ms cubic-bezier(.4,0,.2,1) |
| Menu open / close | Navigation chevron | Rotate | 200ms cubic-bezier(.32,.72,0,1) |
| Menu open / close | Navigation menu panel | Clip-path reveal | 180ms cubic-bezier(.32,.72,0,1) |
| Menu open / close | Menu backdrop | Opacity fade | 200ms cubic-bezier(0,0,.2,1) |
| Hover | Announcement-bar arrow | Transform shift | 160ms cubic-bezier(.23,1,.32,1) |
| State change | Assistant mark | Colour and filter shift | 200ms ease-out |
| Guided highlight | Tour path and highlighted label | Path draw / emphasis | 750ms cubic-bezier(.23,1,.32,1); label emphasis measured at 650ms ease-out |
| Panel change | Centred feature panels | Opacity, filter, and translate crossfade | 500ms cubic-bezier(.23,1,.32,1) |
| Hover / state change | Feature tiles and their text | Background-colour and colour shift | 300ms cubic-bezier(.4,0,.2,1) |
| Timed sequence | Progress bar fill | Transform sweep | 7000ms linear |
| Ambient loop | Preview ribbon track | Horizontal ribbon drift | 72000ms linear infinite |
| Ambient loop | Suggestion card | Pop cycle | 7000ms linear infinite |
| Ambient loop | Product-map pointer | Pointer circuit | 6000ms linear infinite |
| Ambient loop | Call-to-action tiles | Gentle float, staggered variants | 6000ms, 6800ms, 7500ms, and 8000ms linear infinite |
| Status indicator | Ping dot | Expanding ping | 1000ms linear infinite |
| Status indicator | Diamond marker | Expanding ping | 2200ms linear infinite |
| Overlay open | Overlay panels | Opacity fade | 750ms and 1000ms cubic-bezier(.25,.1,.25,1) |
| Scroll reveal | Section entrances beyond the hero | Not recorded | not recorded |
| FAQ expand / collapse | Accordion rows | Not recorded | not recorded |

## §9 API panel and trial band

An "Already have an agent?" section offers product understanding, answers, and live guidance to an existing agent with the customer's own model and interface. Show two stacked chat cards: the customer's agent answering a CRM-connection question in words only, then the same agent with live guidance, a highlighted interface target, and a "Show me how" chip. Follow with a full-width trial band: "Try Helmly in your own product. Free." Explain that sending a URL and a test login is enough to begin, add a prominent "Try it in your product" button, and note "No call required."

## §10 Make it yours grid

Head this section "Make Helmly Assistant yours." with copy about configuring appearance, tools, and answers without code. Use an asymmetric grid of five feature cards: connect team knowledge; stays current automatically, illustrated by a mono training log with detected and moved interface items; fit your interface, with theme and position controls; learn from conversations, with an invented spike metric and sample question; and bring in your support team, with a routing visual. Each card has a small text link such as Explore integrations, How it stays accurate, Explore SDK controls, or Explore insights.

## §11 FAQ

Title the section "A few things you might be wondering." with the subtitle "Getting Assistant ready for your product and your customers." Provide seven accordion rows covering how it learns a product, what happens when the product changes, white-labelling, working with a support team, already having an agent, hosting and compliance, and how to get started. Answers are two or three sentences each, in the same plain product voice. Rows are separated by hairlines with a plus or chevron at the right; only one answer needs to be open in the static build.

## §12 Final call to action and footer

Close with a centred band headed "Put product expertise within reach." and one sentence about giving customers an assistant that helps them move forward inside the product. Buttons read Get Started and Grab a demo, with a secondary line for teams that already have an agent. The footer is dense and multi-column: the Helmly wordmark, an invented street address, compliance badges described in words, and link columns for Products, Use Cases, Features, Resources, Company, Customers, and Compare. End with a bottom row containing copyright for the fictional company, system status, privacy, terms, and privacy preferences as inert text links.

## Responsive

At desktop width, keep content in a centred column of roughly 1200px with the hero mockup wider than the text column. Measured CSS breakpoints cluster around 640px, 700px, 767px, 900px, 1000px, and 1240px. Below about 1000px, stack the three response-mode columns and the customisation grid into fewer columns. Below about 767px, collapse navigation to wordmark, Log in, and Get Started; reduce the headline size; stack hero buttons and option cards; simplify the workspace mockup by hiding secondary sidebar groups while keeping the assistant card visible; stack proof points, conversation cards, contrast panels, and footer columns; and keep tap targets comfortable. The exact mobile arrangement of the app-map visual is not recorded, so simplify it to the three numbered steps with a small status label.

## What does not exist

There is no cookie or consent banner, no newsletter popup, no floating chat widget, no pricing table on this page, no real customer logo, no photograph, no video player, no search overlay, no dark-mode toggle, and no working login, demo form, or API console. Do not add a blog grid, careers section, or integration-logo wall; the homepage ends at the FAQ, final call to action, and footer described above.

## Build

Build a single self-contained HTML page with embedded CSS and only the small amount of JavaScript needed for the FAQ accordion and any reduced-motion-safe reveal behaviour. Draw the compass motif, workspace mockup, app map, conversation cards, and training log with CSS shapes, borders, and inline SVG. Use system fallbacks if the named font families are unavailable. Keep every name, metric, quotation, and address fictional, and keep all destinations as in-page anchors or `.example` addresses.

## Verify

Check that the page contains exactly the seven measured hex values and no others, that the fictional brand is used consistently, that no real brand or customer name appears, that the hero, mockup, three response modes, contrast panels, learning steps, API panel, trial band, customisation grid, seven FAQs, final call to action, and footer all render in order, that motion matches §8A with reduced-motion respected, and that the layout holds at desktop and at a narrow mobile width without horizontal scrolling.
