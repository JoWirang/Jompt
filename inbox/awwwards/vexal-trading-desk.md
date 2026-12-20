---
title: Vexal Trading Desk
sourceUrl: https://getnick.ai/
siteType: Finance
author: tole
tags: ai-agent, trading, fintech, pricing, dashboard
---

# Vexal Trading Desk

## Role

You are a front-end developer building the marketing site of Vexal, a fictional AI trading-agent platform for human traders. It is a light, centred, single-column site with two views: a long homepage and a pricing view switched by the "Pricing" navigation link, with the wordmark switching back. The homepage runs: header navigation; a centred hero with a very large dark headline, two buttons, and a large dark app mockup; a chat try-it panel with suggested prompts and a soft glow ring; a workflow panel showing idea, plan, and deployment steps beside monospace tool-call lines; a six-card capability grid; alternating split image-and-text rows about plain-language commands, portfolio questions, model teamwork, desk rules, market data, chart questions, backtesting, and staying in control; a horizontal row of fictional model names; a looping row of fictional venue names; three-column pricing with a monthly/annual toggle; a short enterprise strip; four unanswered frequently asked questions; a final call to action; and a columned footer. Every control whose destination is not specified is inert. No real photography, logo, screenshot, chart image, or icon font is loaded: every image area is a labelled placeholder of flat colour and simple shapes. No video or audio exists, and no cookie banner is built.

## Goal

The page should feel like a calm, confident trading desk brought onto a white page: mostly white and pale grey, near-black navy text, one green accent doing the persuading inside the dark product panels, and generous space around short, plain-spoken copy. Headlines are very large, bold, and tightly set in a geometric sans-serif; body copy is a clean neutral sans-serif; small uppercase labels sit above some sections; monospace appears only inside the workflow and tool-call panels. The dark app mockup below the hero is the single heavy moment, inverting to deep navy so the product feels like a real terminal sitting inside a light brochure. Motion is restrained and purposeful: hero text rises and fades in on load, the dark hero panel reveals slowly behind it, a small status dot pings, the venue row drifts in an endless loop, and buttons, links, and cards answer hover with quick colour changes. Everything else ends settled, readable, and still; there is no parallax.

## Rules

- Use only the fictional brand, product, models, venues, plans, prices, backer, and copy in this prompt. Invent no further features, customers, statistics, dates, or contact details.
- Keep the palette to the six measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, charts, and placeholder fills; every other colour is black or white at partial opacity, or a colour described in words.
- Motion must follow the motion table. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- The pricing toggle changes only its own selected state, with "Annual" shown selected. It does not change any price, because no alternate-period prices are specified; do not invent discounted figures.
- The four frequently asked questions render without answers. Do not invent answers, and do not build an accordion that implies answers exist.
- No sign-up form, login form, demo-booking form, checkout, account area, search, live chat, or email capture is built, whatever the buttons say. "Start for Free", "Talk to Sales", "Book a Demo", "Log in", "Product", "Blog", and "Docs" are inert; only "Pricing" and the wordmark switch views.
- Every image area is a labelled placeholder box. Load no real image, logo file, icon font, avatar photograph, chart image, or media file.
- The only contact text is the footer's "hello@vexal.example". No other address, phone number, or social handle appears.
- The homepage pricing and the pricing-view pricing differ on the entry plan, exactly as specified below. Render both as written; do not reconcile them.

# Replica Specification

## §1 Palette and type

Six measured colours, and no others:

- `#0b1e3d` — dark navy. Headline and body text at full strength, the dark pill buttons, the large app mockup ground, the chat and workflow panel grounds, and dark placeholder panel details.
- `#009036` — desk green. The single accent inside the dark panels: positive figures, the selected toggle segment on the pricing view, small status marks, and the strongest chart bars inside placeholder panels.
- `#05df72` — bright signal green. Secondary accents only: the glow ring around the try-it chat panel, the pinging status dot, progress fills, and lighter chart bars beside the desk green.
- `#0169e0` — link blue. Small interactive accents that need to read as links inside panels, secondary chart lines, and priority markers.
- `#f7931a` — amber. Tiny warning or pending markers inside placeholder panels, and one warm dot among the model-name row markers.
- `#14b8a6` — teal. Supporting chart fills and secondary status marks inside placeholder panels, never for body text.

White is the main ground; pale grey section grounds and hairline borders are black at low opacity, and secondary copy is the dark navy at partial opacity. Small red figures inside placeholder panels are described in words only, with no hex added.

Type has three characters. Headlines use a bold geometric sans-serif, tight line-height, very large in the hero and large at section level, mostly sentence case with full stops kept where the copy has them. Body copy, navigation, buttons, prices, and table text use a clean neutral sans-serif at a comfortable size. Eyebrow labels use that sans-serif small, bold, uppercase, and widely letter-spaced. A monospace character appears only for the JSON-style tool-call lines and tiny numeric details inside placeholder panels. No proprietary font name is specified; choose freely available faces with those characters. Buttons are sentence case, semibold, never uppercase.

## Header and navigation

A top bar on white with a hairline bottom border. On the left, the wordmark "VEXAL" in the bold geometric face, dark navy, letterspaced. In the middle, four links in plain sans-serif: "Product", "Pricing", "Blog", and "Docs". On the right, a quiet "Log in" link and a dark navy pill button labelled "Start for Free" in white semibold text. "Pricing" switches to the pricing view; the wordmark switches back to the homepage. "Product", "Blog", "Docs", "Log in", and "Start for Free" are inert. Hovering a link or button changes its colour quickly, over 150 ms with the standard ease recorded in the motion table; the bar does not slide in, shrink, or gain a shadow on scroll. On a narrow screen the middle links collapse behind a menu toggle that opens a white panel listing the same links, "Log in", and "Start for Free", all inert except "Pricing"; the panel opens over 300 ms and closes on a second tap.

## Hero

A centred column on white with generous space above the headline. The headline, in the very large bold geometric face, dark navy, centred, reads "The AI trading agent for focused traders." Below it, one supporting sentence in navy at partial opacity, centred, at most two lines wide: "Vexal is an agentic trading platform that turns ideas into live trades. One command, several models, zero tabs." Below the sentence, two buttons side by side: a dark navy pill labelled "Start for Free" with white text, and a quiet secondary button labelled "Talk to Sales" on white with a hairline border. Both are inert. The headline and supporting sentence rise and fade in on load over 750 ms each, the sentence delayed slightly after the headline, exactly as recorded in the motion table; afterwards both are settled. Below the buttons, the product moment: a wide, dark navy, rounded rectangle holding a labelled placeholder that reads "Product app: trading desk with chat and position cards". Inside it, suggest the product with flat shapes and short labels only: a sidebar with "My Desk", "Chat", and "New strategy"; a chat line reading "the index is coiling above support and I am getting bored"; and four small cards reading "VEX-PERP", "Balance $12,500.00", "P&L $0.00", "Positions 0", and "Orders 0". One small bright-green status dot beside "My Desk" pings endlessly. The whole dark panel reveals slowly on load, over 2,400 ms after a 1,200 ms delay, then rests still. No real screenshot or live data appears inside it.

## Give it a try

A centred heading, "Give it a try.", above a wide chat panel with a soft bright-green glow ring around its edge. Inside, a labelled placeholder reads "Chat panel: suggested prompts and analysis states". Show five suggested prompts as quiet pill chips: "Analyze the current market", "Give me today's top 3 trade ideas", "Set up an alert if the index crosses 110", "Help me build a strategy for the energy basket", and "What happened while I was away?". Beneath them, three static status lines in small text: "Vexal is analyzing the market", "thinking", and "Analyzing". The chips and status lines are inert; no live typing, streaming answer, or model switching is built. The glow ring turns slowly and endlessly, as recorded in the motion table; nothing else in the section moves.

## Turn ideas into live trades

A centred heading, "Turn ideas into live trades.", above a workflow panel split in two. On one side, three steps in a row joined by arrows: "Idea", "Plan", "Deploy". On the other, monospace tool-call lines on a dark ground: "tool call", "plan_trades", "execute_trade", and "trade_id 1-200000001". The steps enter once when the panel arrives, over 350 ms as recorded in the motion table, then rest. The panel is a labelled placeholder reading "Workflow panel: steps and tool calls"; it runs nothing and accepts no input.

## Purpose-built, not bolted on

A centred heading, "Purpose-built, not bolted on.", above a three-column grid of six white cards with hairline borders and soft corners. Each card holds a small placeholder icon box, a bold title, and no further copy. The six titles are: "The desk", "Strategies", "Reports", "Backtesting", "Risk management", and "Paper trading". The cards are not links and open nothing. They are present in their final visible state; no scroll-reveal timing was recorded for them, so they do not fade, rise, or stagger. Hovering a card changes its border colour over 150 ms; the card does not lift, scale, or tilt.

## Say it, and the desk does the rest

A split row: text on one side, a labelled placeholder panel on the other reading "Command panel: plain-language instruction becoming a plan". The heading reads "Say it. Vexal does the rest." and the copy reads "Tell Vexal what you want in plain English. It plans, sizes, and executes." Inside the placeholder, suggest a typed command as grey bars above a short checklist of flat shapes in desk green and link blue. Nothing types, streams, or executes.

## Ask questions, get answers

A split row in the opposite direction. The heading reads "Ask questions, get answers." and the copy reads "Ask anything about your portfolio, the market, or the economy." The placeholder panel reads "Answer panel: portfolio summary cards" and holds flat summary cards with grey bars and small green and teal figures suggested by shapes only. No question box is built and no answer is generated.

## Make the best models work together

A centred heading, "Make the best models work together.", with the copy "Vexal plans the task, picks the best model, and runs it in parallel." Beneath, a single horizontal row of seven fictional model names in semibold navy, evenly spaced: "Orbit-4", "Lumen", "Quanta", "Echo-2", "Vertex", "Solace", and "Nimbus". The names are plain text, not links or logos, and the row does not scroll, loop, or highlight on hover beyond the standard 150 ms colour change.

## Your desk, your rules

A split row. The heading reads "Your desk, your rules." and the copy reads "Vexal is a desk for human traders. Every trade has a reason you can see." Two short items sit beneath as a simple list: "See why the trade was made" and "One desk. Every market." The placeholder panel reads "Reason panel: trade rationale beside the order" and holds a flat order card beside grey rationale bars with one desk-green marker.

## All the data, one place

A split row in the opposite direction. The heading reads "All the data. One place." and the copy reads "Live prices, funding, open interest, liquidations, and more." The placeholder panel reads "Data panel: prices, funding, and open interest" and holds rows of grey bars with small green, teal, and amber markers. No figures update and no feed is connected.

## Ask a question

A split row. The heading reads "Ask a question" and the copy again reads "Ask anything about your portfolio, the market, or the economy." Beside it, two plain black-and-white chart placeholder panels, each labelled "Chart placeholder: black-and-white price chart", holding only flat black bars and a single stepped line shape on white. No axis values, legend, or readable data appears.

## Trade across venues

A centred heading, "Trade across venues.", above a horizontal row of ten fictional venue names in semibold navy: "NorthPeak", "BlueHarbor", "KiteX", "Coral Markets", "SummitX", "OrbitTrade", "FernExchange", "Alto Markets", "VectorX", and "LumenTrade". The row loops sideways in a continuous, endless drift over 28,000 ms, linear, as recorded in the motion table, wrapping seamlessly. The names are plain text, not logos or links, and hovering does not pause the loop.

## Test it, prove it, then trade it

A split row. The heading reads "Test it. Prove it. Then trade it." and the copy reads "Test ideas against years of history, then paper trade them before committing capital." The placeholder panel reads "Backtest panel: history curve and paper results" and holds a flat stepped curve in desk green over pale grey bars. No test runs and no result is computed.

## You stay in control

A split row in the opposite direction. The heading reads "You stay in control." and the copy reads "Vexal is non-custodial. It connects to your venue accounts via API." Four short items sit beneath as a simple list: "Non-custodial", "Your venue, your account", "You approve every trade", and "Risk limits, on by default". The placeholder panel reads "Control panel: approvals and risk limits" and holds flat toggle shapes and a hairline limit bar. The toggles are inert shapes, not switches.

## Pricing

A centred heading, "Pricing", above a pill toggle with two segments, "Monthly" and "Annual", with "Annual" shown selected in dark navy and white text. The toggle changes only its own selected state over 150 ms; prices never change. Below, three white plan cards in a row with hairline borders: "Starter" at "$19", "Pro" at "$69", and "Power" at "$219", each price large and bold with no period label, feature list, or button specified, so none is invented. The middle card may carry a slightly deeper border, nothing more.

## Enterprise

A short centred strip: the heading "Enterprise" and one line beneath, "Backed by Harborline Capital". No logo, form, or further copy appears.

## Frequently asked questions

A centred heading, "Frequently Asked Questions", above four questions stacked with hairline rules between them: "Can I try Vexal before paying?", "What is agentic trading?", "Which venues are supported?", and "Do you offer refunds?". No answers are shown, and the questions do not expand; do not invent answers.

## Final call to action

A centred closing block on white: the heading "Ready to trade with Vexal?" and two buttons side by side, a dark navy pill labelled "Start for Free" and a quiet secondary button labelled "Book a Demo". Both are inert. Nothing else appears in the block.

## Footer

A columned footer on white with a hairline top border. On the left, the wordmark "Vexal", the line "Backed by Harborline Capital", the contact text "hello@vexal.example", and the copyright line "© 2026 Vexal Labs Inc." To the right, four column headings only, with no link names beneath them: "Product", "Company", "Resources", and "Legal". Do not invent footer links. The same footer closes the pricing view.

## Pricing view

The second view keeps the same header, footer, and light styling. Its heading reads "Pricing for AI trading agents: Start Free" and its supporting line reads "Start free. Upgrade when you are ready." The same "Monthly" / "Annual" toggle appears with "Annual" shown selected, changing only its own state. Four plan cards appear: "Starter" at "$0" with the note "Free for 14 days", "Pro" at "$69", "Power" at "$219", and "Enterprise" at "Custom". No feature lists are specified, so none is invented; the cards carry names, prices, and the one note only. Note the entry-plan difference from the homepage pricing exactly as written here and there; do not reconcile the two. The same four unanswered questions follow, then the same closing block: "Ready to trade with Vexal?" with inert "Start for Free" and "Book a Demo" buttons. The wordmark returns to the homepage view; every other control stays inert.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Iterations |
|---|---|---|---|---|---|---|---|
| Hero headline rise | Load | Hero headline | Rises a short distance while fading in | 750 ms | 90 ms | cubic-bezier(0.22, 1, 0.36, 1) | 1 |
| Hero sentence rise | Load | Hero supporting sentence | Rises a short distance while fading in | 750 ms | 180 ms | cubic-bezier(0.22, 1, 0.36, 1) | 1 |
| Hero panel reveal | Load | Large dark app mockup below the hero | Fades and settles into place behind the hero text | 2400 ms | 1200 ms | cubic-bezier(0.22, 1, 0.36, 1) | 1 |
| Status dot ping | Ambient | Small green dot beside "My Desk" in the app mockup | Expanding ring fades out, endlessly | 1000 ms | 0 ms | cubic-bezier(0, 0, 0.2, 1) | infinite |
| Prompt glow turn | Ambient | Glow ring around the try-it chat panel | Ring turns slowly, endlessly | 7000 ms | not recorded | linear | infinite |
| Workflow steps enter | Scroll into view | "Idea", "Plan", "Deploy" steps | Steps fade and settle in once | 350 ms | not recorded | not recorded | 1 |
| Venue row loop | Ambient | Fictional venue-names row | Names drift sideways in a seamless loop | 28000 ms | not recorded | linear | infinite |
| Link and button colour | Hover | Navigation links, buttons, toggle segments | Colour and background-colour change | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | 1 |
| Card border colour | Hover | Capability and plan cards | Border colour deepens | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | 1 |
| Menu panel open | Tap | Narrow-screen navigation panel | Panel expands open | 300 ms | 0 ms | ease-out | 1 |
| Chevron rotate | Hover or open | Small chevrons beside expandable labels | Chevron rotates | 200 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | 1 |
| Mid-page section reveal | Scroll | Split rows and card grids | not recorded | not recorded | not recorded | not recorded | not recorded |
| Chat typing states | Ambient | Try-it chat panel status lines | not recorded | not recorded | not recorded | not recorded | not recorded |

The hero rises, hero panel reveal, status-dot ping, and the 150 ms, 200 ms, and 300 ms transitions were rendered and measured directly. The glow turn, workflow-step entrance, and venue loop carry measured stylesheet timings that were not separately confirmed in rendered capture; build them exactly as tabled and nothing more. Where the table says "not recorded", the element rests in its final visible state with no invented timing. With reduced-motion preferences, every entrance and loop is disabled and all content is simply shown settled.

## Responsive

Both a wide desktop layout and a narrow phone layout were rendered and measured. On wide screens the hero is centred with the dark app mockup spanning most of the content width, split rows sit side by side, the capability grid is three columns, and pricing is three cards across on the homepage and four across on the pricing view. On narrow screens everything stacks into one centred column: headline and sentence wrap within the viewport, buttons stack full-width, the app mockup and every split panel take the full width with text above panel, the capability grid becomes one column, pricing cards stack, the model-name row wraps, the venue row keeps looping, and the navigation collapses behind the menu toggle described above. Exact breakpoint widths were not recorded, so choose sensible widths that produce exactly these two arrangements and invent no further layouts. Nothing overlaps, clips, or scrolls sideways at either size, apart from the intentionally looping venue row inside its own clipped band.

## What does not exist

- No cookie banner, consent dialog, or privacy prompt of any kind.
- No sign-up, login, demo-booking, checkout, account, search, live-chat, or email-capture form, whatever the buttons say.
- No live trading, connected venue account, real balance, real order, or updating price anywhere; every figure is static placeholder text.
- No live typing, streaming answer, model switching, backtest run, or generated response in any panel.
- No answers under the four frequently asked questions, and no accordion implying answers exist.
- No feature lists under any plan, no period labels on prices, and no discounted alternate-period figures behind the toggle.
- No footer link names under the four column headings, and no social handles.
- No real photography, logo, screenshot, chart image, icon font, avatar, video, or audio; every image area is a labelled placeholder.
- No parallax, scroll-jacking, pinned sequence, cursor follower, or looping decoration beyond the status-dot ping, the glow ring, and the venue row.
- No page beyond the homepage and the pricing view; "Product", "Blog", and "Docs" lead nowhere.

## Build

Deliver one self-contained page with the homepage and pricing view switched in place by "Pricing" and the wordmark, plain HTML, CSS, and a small script for view switching, the toggle selected state, the narrow-screen menu, and the tabled motion. Use only the six hex values above, black or white at partial opacity, and colours described in words. Use freely available faces matching the three type characters; name no proprietary font. Build every panel as a labelled placeholder of flat shapes, keep every unspecified control inert, and honour reduced-motion preferences by showing everything settled.

## Verify

Check that the homepage and pricing view switch both ways and nothing else navigates; that the hero rises, the dark panel reveals, the status dot pings, the glow ring turns, the workflow steps enter once, and the venue row loops at exactly the tabled timings; that hover colour changes take 150 ms and the menu panel opens in 300 ms; that the toggle changes only its selected state and no price ever changes; that the homepage entry price and the pricing-view entry price differ exactly as specified; that the four questions have no answers and the footer columns have no links; that only the six hex values appear; that the sole contact text is "hello@vexal.example"; and that the layout stacks cleanly at a narrow phone width with no sideways scrolling outside the venue band.
