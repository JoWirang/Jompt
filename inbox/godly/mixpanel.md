---
title: Vireo — Product Intelligence for Fast Teams
sourceUrl: https://mixpanel.com
siteType: SaaS
author: tole
tags: saas, analytics, product, ai, landing-page
---

# Vireo — Product Intelligence for Fast Teams

## Role

You are a front-end builder recreating a single long-form SaaS marketing homepage for a fictional product-intelligence platform. Build one self-contained page that matches the structure, rhythm, density, and motion character described below. All brand names, people, companies, figures, and copy in this specification are invented; use them as written or replace them with equally fictional equivalents. Never substitute real company names, real customer logos, or real testimonial attribution.

## Goal

The page must persuade product, data, marketing, and engineering teams that one workspace can carry them from raw behaviour data to a confident shipping decision. It does this by stacking: a confident hero, an auto-advancing tabbed product showcase, a sequence of feature sections each pairing prose with a miniature animated product vignette, a "why teams choose us" grid, social proof, a quantified business case, help routes, and a large closing call to action above a deep footer. The visitor should always have a primary "Start free" action and a secondary "Book a demo" action within reach.

## Rules

- Homepage only. Do not build pricing, documentation, login, or any sub-page; links that would leave the homepage point to fictional placeholder destinations such as `https://vireo.example/pricing` or `mailto:hello@vireo.example`.
- Media is labelled placeholder boxes only: dashed or softly filled rectangles carrying a short caption such as "Placeholder: customer logo" or "Placeholder: product screenshot". No external images, no stock photography, no embedded video files.
- No cookie, consent, or privacy banner of any kind is part of this design. Do not add one.
- Use only the seven measured colours listed in §1. Do not introduce additional hex values.
- Do not name or load any proprietary typeface. Describe and implement type by character only, using a generic humanist sans stack and a generic monospace stack for code-like labels.
- Motion timings come from the §8A table. Where a row says "not recorded", either omit that motion or keep it instantaneous; never invent a millisecond value.
- Keep the page readable with motion disabled: every vignette must still make sense as a static composition.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Violet primary `#7856ff` — primary buttons, active tab accents, chart highlights, gradient start.
- Magenta accent `#c956ff` — gradient end for AI-related highlights and spark motifs.
- Warm orange accent `#ff834e` — small warm counterpoints in charts and badges.
- Ink `#1f2023` — headline and body text on light ground; dark section ground.
- White `#ffffff` — page ground, card ground, text on violet and ink.
- Off-white `#fafafa` — alternating section ground and vignette backdrops.
- Hairline grey `#eaeaea` — borders, dividers, chart gridlines, inactive tab tracks.

Gradients run violet to magenta for AI surfaces, and violet fading to transparent for hero glow. Shadows are soft, low, and neutral; cards lift by border and shadow rather than by colour change. Corner radii are generous on cards and pill-shaped on buttons and tabs.

Type character: a clean humanist sans with tight headline tracking. The hero headline is very large, bold, two lines, left-aligned or centred above the fold with a short supporting sentence beneath. Section headlines are large and bold with a smaller muted paragraph under them. Eyebrow labels above headlines are small, uppercase or title-case, violet, and letter-spaced. Body copy is regular weight, comfortable line height, muted ink. Small data labels inside vignettes use a monospace character at tiny sizes. Buttons are medium weight, sentence case.

Layout character: a wide centred container with generous side gutters, sections separated by large vertical padding, and alternating white and off-white grounds. Feature sections alternate text-left/vignette-right with vignette-left/text-right. The overall page is long — roughly a dozen viewport heights on desktop.

## Header navigation

A slim sticky header on white with a hairline bottom border. Left: a fictional wordmark "Vireo" beside a small violet geometric mark in a labelled placeholder box. Centre-left: four text links — Platform, Solutions, Resources, Pricing — each with a small chevron suggesting a dropdown; dropdown contents are not part of this build. Right: a language selector reading "English", a quiet "Log in" link, a quiet "Contact sales" link, and a solid violet pill button "Start free". Nav links darken and gain a soft background on hover. The header stays fixed while scrolling and does not change height.

## Hero

Off-white or white ground with a faint violet-to-magenta radial glow behind the headline. Eyebrow: a small pill badge, "New: Vireo Agents". Headline, two lines: "Build as if your customers were standing beside you". Supporting sentence: "Know what user behaviour is really telling you, and complete your stack with AI-powered product intelligence." A smaller bold lead-in line sits above the sentence: "Ship faster, with direction." Two buttons follow: solid violet "Start free" and outlined "Book a demo". Beneath, a small review strip: five star glyphs, "4.6 / 5.0 from 1,400+ reviews", repeated once as a marquee-like pair. Below that, a row of six labelled placeholder boxes for customer logos in muted grey. Hero elements rise and fade in on load in a short stagger.

## Tabbed product showcase

Directly under the hero, a wide card containing a row of five tabs: "Vireo AI", "Analytics", "Session Replay", "Experiments", and "Metric Trees". The active tab is violet with white text; inactive tabs are white with ink text and a hairline border. A thin progress bar under the active tab fills over the tab's dwell time, then the showcase auto-advances to the next tab and loops. Clicking a tab jumps to it immediately and restarts the progress fill. Each tab swaps the card body: a headline, a short paragraph, an "Explore" text link, and a miniature animated vignette (chat prompt, line chart, replay heatmap, variant bars, or a metric tree). Only one tab body is visible at a time; the swap is a fade-and-rise.

## AI assistant section

Headline: "From data to decision at AI speed". Copy explains that agents watch the product continuously, surface insights before anyone asks, and tell the team what to do next. The vignette is a chat-like card: a prompt field reading "Ask a follow-up…" with a blinking caret, an answer card with a spark motif, and a small "Data governance" sub-card stating that a context engine and a verified mode keep insights accurate. A violet-to-magenta gradient accents the spark and the answer card border. An "Explore Vireo AI" link closes the section.

## Analytics section

Headline: "Align on what is next with real-time, self-serve insights". Copy covers finding drop-off points and tuning journeys for engagement, retention, and growth. The vignette is a line chart card: an AI summary sentence ("Signups dipped 14% last week — a brief pullback against otherwise steady growth"), a "Weekly change −14%" chip, axis labels, and a violet line that draws itself across a hairline grid. A small pulsing dot marks the latest data point. An "Explore Analytics" link closes the section. A companion mini-card notes agent measurement: whether automated agents are working and how they affect behaviour.

## Session replay section

Headline: "Uncover what the numbers cannot say". Copy explains AI scanning many replays and heatmaps, then zooming in to find the reason behind a change. The vignette shows a browser-chrome placeholder frame for a fictional signup page, a heat bloom over a plan toggle, a progress scrubber that fills, three keyframe thumbnails that light up in sequence, and an insight card: "Visitors rage-click the plan toggle, then leave before finishing signup", with chips "31.2% signup drop-off" and "18 rage clicks". A sub-card describes saving replay playlists by event or property and reviewing them with AI summaries. An "Explore Session Replay" link closes the section.

## Experiments section

Headline: "Validate and ship with confidence". Copy contrasts shipping fast with shipping right, in one place. The vignette is a variant comparison: three horizontal bars labelled Control, Variant 1, Variant 2 with invented conversion figures (for example 5.8%, 7.1%, 6.0%) and lift chips (+21%, +3%); the winning bar is violet, the others grey. An AI summary card states the lift and a confidence figure. A sub-card describes an experiments agent that sets up statistically valid tests and interprets results. An "Explore Experiments" link closes the section.

## Metric trees section

Headline: "Model your growth". Copy connects product data to company strategy in one interactive view. The vignette is a tree diagram: a root card "Annual recurring revenue" with invented figures and month/year deltas, branching to "Activated accounts" and "Website signups" cards, each with week/month/year delta chips in green-up and orange-down styling drawn from the palette accents. Two small avatar placeholder circles with invented initials sit near the tree, and an AI card says a signups metric was added to the company KPI tree. Cards pop in with a slight overshoot, then drift very slowly. A sub-card describes generating a tree from a blank canvas. An "Explore Metric Trees" link closes the section.

## Personal analyst section

Headline: "Your personal analyst, accessible anywhere". Copy: the right context and signals, embedded into however the team builds. Two side-by-side cards follow. Card one, "Prompt the full power of Vireo": get insights and act without leaving your flow; tag the agent in chat and connect it to an AI assistant or editor of your choice; "Explore Connectors" link. Card two, "Work with product intelligence in code": create deterministic loops and data apps callable in a single line of code, shown with a small monospace placeholder snippet box; "Explore Headless" link. Both cards carry the spark motif and gradient accent.

## Why teams choose us

Headline: "Why the best product builders choose Vireo", with a "Book a demo" button aligned to the headline row. A four-card grid: "Speed and power" (fast queries over a purpose-built database, trends in seconds), "Contextual AI" (AI applied thoughtfully, grounded in your data, guided by human judgement), "Flexible by design" (connect warehouse, customer-data platform, and DevOps tools), and "Built to evolve with you" (security, support, and infrastructure that scale from startup to enterprise). Cards are white on off-white with hairline borders and small icon placeholder boxes.

## Testimonial and business case

A large quote card: "Any product manager, designer, or engineer can log in and figure out what is happening with the product — no SQL required." Attribution is invented, for example "Marta Ellison, Director of Analytics, Northwind Retail", beside a portrait placeholder box and a "Watch video" button that does not play anything. Below, three award badge placeholder boxes with invented labels such as "Best Usability — Spring 2027". Then a business-case band: headline "The business case is clear", a sentence about an invented commissioned study, a "Download report" button, and three large statistics with invented figures: "24K customers worldwide", "310% return on investment", "7 months to payback". Numbers count or fade in on scroll; if counting is implemented, its duration is not recorded, so keep it tied to the fade rows in §8A rather than inventing a separate timing.

## Help routes

Three cards in a row: "Partner with experts" (strategic guidance from an enterprise team; "Explore support"), "Learn on your own terms" (docs, tutorials, and free courses; "Explore docs"), and "Tap into fellow pros" (join 9,000+ peers in a practitioner community; "Explore community"). Each card has an icon placeholder, a sentence, and a text link with an arrow.

## Closing call to action

A full-width ink or deep-violet band. Headline, two lines: "Vireo is for teams that move. Make your move." Two buttons centred beneath: solid white or violet "Start free" and outlined "Book a demo". The band is otherwise empty — no form, no email field.

## Footer

A deep multi-column footer on white or off-white with hairline top border. Columns of small links under headings: Platform (Product Analytics, Web Analytics, Mobile Analytics, Experiments, Metric Trees, Session Replay, Security and Privacy, Pricing), AI (Vireo AI, Vireo Agent, Headless, Agent Intelligence, Connectors, Data Governance, Warehouse Connectors, Integrations), Teams (Product, Data, Marketing, Engineering), Industries (Finance, Media, B2B SaaS, E-commerce, Healthcare), Business size (Enterprise, Small and Midsize, Startup Program), Resources (Docs and Guides, University, Contact Support, What's New, Troubleshooting, FAQs, Blog, Events, Community, Customer Stories), Company (About, Partners, Partner Directory, Careers, Contact Sales), Templates (Company KPIs, Feature Launch, Lifecycle, Cohort Analysis, Marketing KPIs), and Compare (four invented competitor names). A bottom row carries the wordmark placeholder, "© 2027 Vireo. All rights reserved", and small links: Privacy, Legal, Security, Your Privacy Rights. All footer links point to `https://vireo.example/...` placeholders.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Durations below are the measured values; "not recorded" means no timing was observed and none may be invented.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load / scroll into view | Headlines, cards, vignette blocks | Rise about 12px while fading in | 400ms (also 350ms, 450ms, 500ms variants) | ease-out | Rendered capture + measured stylesheet |
| Page load / scroll into view | Supporting copy, sub-cards | Fade in | 500ms (also 400ms, 600ms, 700ms, 800ms variants) | ease-out | Rendered capture + measured stylesheet |
| Showcase dwell | Active tab progress bar | Fills left to right, then auto-advances tab | 10000ms | linear | Rendered capture |
| Tab click | Tab body card | Swap with fade-and-rise; progress restarts | 400ms | ease-out | Rendered capture (click targets were the showcase tabs) |
| Idle loop | Spark motif in AI cards | Flip/shimmer cycle | 2600ms | ease-in-out | Rendered capture + measured stylesheet |
| Idle loop | Spark highlight sweep | Shimmer pass | 2200ms | linear | Rendered capture + measured stylesheet |
| Idle | Prompt field caret | Blink | 1000ms | linear | Rendered capture |
| Scroll into view | Analytics chart line | Line draws across grid | 1100ms | ease-out | Rendered capture |
| Scroll into view | Replay heatmap | Heat bloom spreads over toggle | 1200ms | ease-out | Rendered capture |
| Scroll into view | Replay scrubber, keyframes, playhead | Fill, light up in sequence, hide/show | 7000ms | linear | Rendered capture + measured stylesheet |
| Scroll into view | Metric-tree and insight cards | Pop in with slight overshoot | 500ms (also 300ms, 350ms, 400ms variants) | cubic-bezier(0.34, 1.4, 0.5, 1) | Rendered capture + measured stylesheet |
| Idle loop | Metric-tree floating cards | Very slow drift | 15000ms / 16000ms / 18000ms | ease-in-out | Rendered capture |
| Scroll into view | Analytics latest-point dot | Pulse ring; dot scales in | 2200ms pulse; 400ms dot-in | ease-out | Rendered capture + measured stylesheet |
| Scroll into view | Wipe reveal on vignette surfaces | Left-to-right wipe | 1100ms | ease-out | Rendered capture |
| Hover | Nav links, buttons, tabs | Background and text colour change | 150ms | ease | Rendered capture |
| Hover / state change | Cards and tab track | Transform shift | 550ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture + measured stylesheet |
| Scroll into view | Business-case statistics | Count-up, if any | not recorded | not recorded | Not observed as a timed count |
| Hover | Footer and text links | Underline or colour shift timing | not recorded | not recorded | Not separately measured |
| Resize | Layout reflow between breakpoints | Transition, if any | not recorded | not recorded | Not observed |

Reduced-motion preference must disable the idle loops, drift, shimmer, and auto-advance; tabs remain manually clickable.

## Responsive

Desktop at 1440×900 was verified by rendered capture: the full page is about 11,349px tall, the header shows all links and both actions, feature sections sit side by side, the tab row shows all five tabs, and the footer shows its full column set. Mobile at 390×844 was not verified: the mobile capture timed out before rendering, so no mobile layout, stacking order, or tap behaviour is claimed from observation. Implement mobile from the following intent only, and treat it as unverified: header collapses to wordmark, "Start free", and a menu button; hero headline scales down and buttons stack full-width; the tab row scrolls horizontally or wraps; feature sections stack text above vignette; four-card and three-card grids become one column; footer columns collapse to two, then one. Intermediate tablet widths were likewise not verified. Nothing in this section should be read as a measured breakpoint.

## What does not exist

- No pricing table, plan comparison, or checkout on this page.
- No login form, signup form, or email capture field; calls to action are buttons only.
- No cookie or consent banner, and no popup, modal, or exit-intent overlay.
- No real customer logos, portraits, screenshots, or video; placeholders only.
- No blog feed, search box, chat widget, or live-data dashboard.
- No dark-mode toggle; the ink closing band is a fixed section, not a theme.
- No dropdown menu contents are specified; chevrons are decorative affordances.

## Build

Build a single static page with semantic sections in the order given: header, hero, tabbed showcase, AI, analytics, session replay, experiments, metric trees, personal analyst, why-choose grid, testimonial, business case, help routes, closing band, footer. Implement the showcase as a small state machine: active index, 10000ms progress fill, auto-advance with loop, click to jump and restart, pause on hover or focus, and no auto-advance under reduced motion. Implement scroll reveals with an intersection observer adding a class that runs the §8A rise/fade rows once per element. Vignettes are pure markup and style: chart lines as inline vector paths, bars and trees as nested boxes, heat bloom as a radial gradient disc, scrubber as a filling track. Keep every colour within the seven measured values, every link on a `.example` destination, and every media area a labelled placeholder box.

## Verify

- Page renders top to bottom with no console errors and no external requests beyond the page itself.
- Only the seven §1 hex values appear anywhere in the styles.
- No real brand, person, company, or competitor name appears; all links use `.example` destinations.
- No cookie or consent banner exists in the markup.
- Showcase: progress fills over 10000ms, auto-advances through all five tabs and loops, click jumps and restarts, keyboard focus can reach and activate each tab.
- Scroll reveals fire once, match the §8A durations, and are disabled under reduced motion along with loops and auto-advance.
- At 1440×900 the layout matches the desktop description; at 390×844 the stacked intent holds without horizontal scrolling, recognising that mobile was not verified against the original.
- With scripts disabled, all copy and vignettes remain readable and the first tab body is visible.
