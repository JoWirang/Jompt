---
title: Quorvia Answer Engine
sourceUrl: https://www.axion.com.sa/
siteType: Tech & SaaS
author: tole
tags: generative-bi, ai-agent, dark-landing, oversight-flow, scroll-story
---

# Quorvia Answer Engine

## Role

You are a front-end developer building the homepage of Quorvia, a fictional generative business-intelligence product with a personal analytical agent. Build one long, dark, single-page marketing site only: a thin top bar with a wordmark and a small language pill, a centred pill navigation bar beneath it, a large centred hero over a map-and-dashboard visual panel, a four-tab product section beside a large rounded panel, a four-step operating-loop section, a human-oversight section with a blue-to-purple flowchart panel and four principle cards, and a footer. "Product", "Loop", and "Oversight" are anchors to sections on this same page, not separate pages. "Request a demo" is a mail action, not a page, and in this build it is inert text with the example contact shown in the footer. Every map, dashboard, chart, and flowchart visual is a labelled placeholder panel built from flat tones, bars, dots, route lines, and outline boxes; no real map, screenshot, photograph, logo artwork, video, or audio is loaded. There is no second page, no login, no signup, no pricing, and no form anywhere in the build.

## Goal

The page should feel like a quiet, confident, night-time control room: one continuous black ground from top to footer, white type, pale grey small text, and two controlled colour families doing all the expressive work — a warm orange family for route lines, the language pill, and small signals, and an indigo-to-violet family for the large product and oversight panels. The hero makes one promise in very large bold type and then shows, rather than explains, a wide operational picture beneath it. Long stretches of plain black separate the sections, so each idea arrives alone and unhurried. The product section pairs a vertical list of four features with one large panel whose atmosphere shifts as the reader scrolls. The loop section reduces the agent's behaviour to four plain steps in a row. The oversight section is the emotional centre: a glowing flowchart that shows an agent proposing, a policy deciding, and a person accepting, editing, or rejecting, followed by four calm principle cards. Motion is slow and deliberate — a letter-by-letter hero introduction with a blinking cursor, panels that tilt and shift as they pass, a pinned-feeling feature sequence, and soft breathing glows inside the flowchart — never bouncy, never frantic, and never decorative for its own sake.

## Rules

- Use only the fictional name, headings, and copy in this prompt. Invent no further customers, metrics, prices, testimonials, integrations, districts, or contact details beyond the single example email in the footer.
- Keep the palette to the six measured hex values in §1. Add no further hex anywhere, including shadows, borders, gradients, chart bars, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the §8A motion table, which is built from rendered capture timings first, then measured stylesheet values. Where a timing is not recorded, keep the element settled or change it instantly; never invent a duration, delay, or easing.
- The two small panels beside the city card in the hero bottom strip were unreadable in the source observation. Render them as blank dark panels with no label, number, or invented content.
- The footer layout was present only as page text and was never seen visually. Build it as a plain, best-effort arrangement of exactly the footer copy given here, and add nothing to it.
- Hovering the demo button and navigation links produced no clearly visible change in the source observation, so they rest unchanged. Feature-tab titles and text do shift colour over 250 ms under the pointer and as the active tab advances; build only that recorded shift, and no tab click behaviour, which was never tested.
- No banner, consent prompt, popup, chat widget, login, signup, demo-booking form, pricing page, documentation page, or help page exists in this build.
- Placeholder panels carry centred labels at partial opacity describing what would sit there, for example "Map panel: regional routes with live signals". Labels are part of the build, not captions beneath it.
- Faint scrambled code-like text may run down the black side margins of the oversight section as pure decoration. It must be meaningless character texture, never readable words, data, or claims.

# Replica Specification

## §1 Palette and type

A small measured palette carries the whole page, in two families:

- `#d9702e` — deep burnt orange, the darkest warm tone: route lines on the map panel, the language pill ground, and the warm end of the feature panel's shifting gradient.
- `#e58038` — mid orange, the principal warm accent: brighter route segments, small signal dots, the thin line at the very top during the load introduction, and active markers.
- `#f5a35c` — pale apricot orange, the lightest warm tone: route highlights, soft glows, and small warm labels on dark panels.
- `#6366f1` — saturated indigo, the principal cool accent: the deep end of the feature panel gradient and the base of the oversight flowchart panel.
- `#818cf8` — lighter periwinkle indigo, used for flowchart outlines, connector lines, and secondary highlights on the cool panels.
- `#b9b9ff` — pale lavender, the lightest cool tone: flowchart label text, faint outlines, and soft cool glows.

Everything else is a colour word, never a further hex value. The page ground is black throughout, including the long empty stretches between sections. Headlines and primary text are white; supporting and small text is pale grey; the faintest margin texture is dark grey barely lifting off the black. Panels are very dark charcoal or near-black with white outlines at low opacity, except the two large gradient panels, which move between the measured indigo family and, for the feature panel as scrolling progresses, toward the measured orange family. Chart bars inside placeholder panels use white at partial opacity with occasional measured-orange or measured-indigo bars. There are no photographic gradients; softness comes from flat tones, large corner radii, and slow colour shifts inside the two gradient panels.

Type works in three voices, all plain sans-serif in character. The display voice is a wide, expanded grotesque sans-serif, bold, with tight leading, used very large for the hero headline, large for section headings, and oversized for the footer wordmark. The working voice is a regular text sans-serif at small-to-medium size for subcopy, tab descriptions, step text, and card text. The label voice is a small uppercase sans-serif with wide letter spacing for navigation, flowchart labels, step names, and placeholder annotations; a matching Arabic-script sans-serif voice carries the single language-pill label. Small labels are uppercase and letter-spaced throughout. Buttons, tabs, and the navigation bar are fully rounded pills. Cards and panels carry large, soft corner radii. The overall geometry is rounded and calm rather than sharp, and the layout is centred with wide black margins on either side.

## Top bar and pill navigation

A thin dark top bar sits at the very top of the black page. On the left is the wordmark "QUORVIA" in bold white expanded sans-serif, letter-spaced, at small-to-medium size. Near it, or at the opposite end of the bar, sits a small fully rounded pill in the measured deep orange carrying a short Arabic-script language label in white; the pill is inert and switches nothing. A quiet "Light theme" label in pale grey small text is also present in the bar area; it is inert text only and no light theme exists in this build.

Directly beneath the top bar, centred on the page, floats a second bar: a long, fully rounded pill in dark charcoal with a faint white outline. Inside it, in order, are three anchor links — "Product", "Loop", and "Oversight" — in small white text, followed by a solid white pill button reading "Request a demo" in black text. The three links scroll to their sections on this same page; the demo button is inert and navigates nowhere. Hovering the links and the button produced no clearly visible change in the source observation, so they rest unchanged under the pointer apart from the cursor. The language pill is the exception: on load it pops in after a short delay, and under the pointer it scales slightly with a soft spring settle while its ground colour eases, as timed in §8A. The bars do not shrink, stick, or change shape in any recorded way on scroll; they simply leave with the top of the page. On load, the whole header area is part of the black introduction described in the hero section and fades in with it.

## Hero

The hero is centred on the black ground with generous space above and below. The headline is set very large, bold, white, and tight, wrapping over two or three centred lines: "Ask a question. Get the answer, not another dashboard." Immediately after the final full stop sits a thin vertical cursor bar, blinking, as if the sentence has just been typed. Beneath the headline, one centred paragraph in pale grey reads: "Quorvia is generative business intelligence with a personal analytical agent. It reads live operational data, builds the analysis for you, and explains what the numbers mean — and what to do next." No button accompanies the hero text; the invitation to act lives only in the navigation pill and the footer.

Beneath the text sits the hero's weight: a very wide, dark, large-radius panel holding an operational picture built entirely from placeholder structure. A wide world-map silhouette in dark grey spans the panel, crossed by thin route lines in the measured orange family with small signal dots where routes meet. Around and over the map sit smaller dark inner panels with faint white outlines, holding flat bar charts in white at partial opacity with occasional orange bars, short label lines in pale grey, and tiny uppercase annotations. A centred label at partial opacity reads "Map panel: regional routes with live signals". No real geography labels, numbers, avatars, or readable data appear inside; the inner structure is flat bars, dots, and lines only.

Along the bottom edge of the hero visual runs a strip of three small dark cards. The first card reads "Meridia" in small white text, naming the fictional home city. The other two cards are blank dark panels: their content was unreadable in the source observation, so they carry no label, number, icon, or invented detail of any kind. As the reader begins to scroll, the hero panels appear to tilt and shift slightly in three dimensions, like a physical board tipping away, before the page gives way to a long stretch of plain black empty space. That empty stretch is part of the design: scrolling continues through darkness for a noticeable distance before the next section arrives, and nothing — no divider, label, or decoration — interrupts it.

On load, the page introduces itself slowly. It first renders as an entirely black screen with only a thin orange line at the very top. The hero then fades and slides in, and the headline appears letter by letter, each character arriving in sequence until the full sentence stands with its blinking cursor after the final word. The whole introduction takes a few seconds, and reloading the page replays the same black opening before the content returns, even when the browser restores a scrolled position. Under reduced motion, the hero renders immediately in its final state with the cursor resting static or absent, and no black opening is shown.

## What Quorvia does

The product section opens with the heading "What Quorvia does" in large bold white type, with one supporting line beneath it in pale grey: "Dashboards show what happened. Quorvia explains why — and what to do next." Below the heading, the section splits into two columns. On the left stands a vertical list of four feature tabs, each a heading in white with one supporting line in pale grey beneath it, stacked with generous spacing. The four tabs, in order, are:

- "Natural-language queries" — "Ask in plain language and get findings back, with no query builders and no report requests."
- "A personal agent that remembers" — "It learns the metrics, districts, and priorities that matter to you and keeps them in context."
- "Every number traceable" — "Every answer links back to the source rows and the logic behind it, so you can verify it yourself."
- "Runs on your premises" — "Your data never leaves your organisation's perimeter, and nothing is shared outside it."

One tab at a time is highlighted as the active feature, shown at full white strength while the others rest dimmer in pale grey. On the right stands the section's large rounded panel: a chat-style answer card floating over a dark map ground with faint route lines, built from placeholder structure — a question line, answer lines in pale grey, small chart bars, and a centred label at partial opacity reading "Answer panel: findings over a regional map". The panel's background is a deep gradient in the measured indigo family.

The section behaves as a scroll-driven sequence rather than a click-driven one. As the reader scrolls through it, the panel holds its place in a pinned-feeling arrangement while the highlighted tab advances from the first feature to the last, and the panel's background gradient shifts in atmosphere from dark indigo toward a warm orange-brown built from the measured orange family. The highlighted tab changes between views without any clicking. Hovering a tab shifts its title and text colour over 250 ms with a plain ease, the same shift that marks the active tab as scrolling advances it. Whether clicking a tab also selects it was never tested — in the source observation the large panel was reported as overlaying the tabs — so the build implements the scroll advance and the colour shift only, and tabs carry no click behaviour. After the fourth feature, the panel releases and the page returns to black empty space before the next section.

## The loop

The loop section opens with the heading "LOOP. One cycle behind every agent" in large bold white type. Beneath it, a supporting paragraph in pale grey reads: "LOOP — Listen, Reason, Execute, Review — is the operating cycle every Quorvia agent runs. It turns raw signals into decisions, then learns from the outcome." A second, shorter line follows in white: "LOOP. Not a pipeline. A cycle — every action feeds the next decision."

Below the text, four step cards stand in a single row, evenly spaced, each a dark card with a faint outline holding a step name in small uppercase letter-spaced white type with one supporting line in pale grey beneath it, and a large faint initial letter as decoration. The four steps, in order, are:

- "Listen" — "Ingest signals from field sensors, phones, and enterprise systems."
- "Reason" — "Reason over context and constraints, then propose an action with its rationale."
- "Execute" — "Carry the action out through connected systems, or hand it off for approval."
- "Review" — "Compare the outcome with the intent, log the gap, and refine the next cycle."

No icons, numbers, or connecting arrows accompany the cards. Nothing in the row is clickable. The cards fade and rise into view in a staggered sequence as they enter the viewport, and their inner tile layer brightens in opacity under the pointer, both as timed in §8A. The section is quiet and brief compared with its neighbours, acting as a held breath between the product panel and the oversight flowchart.

## Oversight

The oversight section opens with the heading "Agents propose. People decide." in large bold white type, with one supporting line beneath it in pale grey: "Quorvia is built on human-in-the-loop oversight. Agents prepare, reason, and recommend — a person approves the action." Faint scrambled code-like text runs down the black margins at both sides of this section, dark grey on black, purely as texture; it forms no readable words and carries no information.

The centrepiece is a very wide, large-radius panel filled with a blue-to-purple gradient built from the measured indigo family, outlined in white at low opacity. Inside it, a flowchart of outline boxes and connector lines in the lighter indigo and pale lavender tones lays out the approval path. The labels appear in this order: a box reading "AGENT" with the line "Proposes an action with its rationale"; a box reading "POLICY" with the line "Autonomous or sign-off?"; then the path divides. One branch is headed "WITHIN POLICY" and leads to "AUTONOMOUS" with the line "Runs within policy limits". The other branch is headed "NEEDS SIGN-OFF" and leads to "PERSON — NARRATIVE VIEW" with the line "Reads the reasoning, then decides", followed by three small pills reading "ACCEPT", "EDIT", and "REJECT". Both branches converge on a final box reading "RECORD" with the line "Logged and fed back into the loop". Small signal dots travel or pulse along the connector paths, and soft glows breathe inside the panel, so the diagram feels alive without ever moving its boxes. The three pills are part of the diagram only; they are not working controls and clicking them does nothing.

Beneath the panel, one centred line in pale grey reads: "Every intervention is logged and returns to LOOP as input for Review." Below that, a sub-heading "Oversight principles" in medium bold white type introduces four principle cards in a single row. Each card is dark charcoal with a faint white outline and large corner radius, holding a heading in white and one supporting line in pale grey. The four cards, in order, are:

- "Narrative View" — "Every proposed action arrives with its full chain of reasoning in plain language."
- "Approval by policy" — "Set which decisions run autonomously and which ones wait for sign-off."
- "Override with a record" — "Accept, edit, or reject; every intervention is logged and fed back into the loop."
- "Full interpretability" — "No black-box steps between the data and the decision."

The section closes with one centred line in white: "Autonomy where it is safe. Accountability everywhere else." Nothing in the cards is clickable. Like the loop cards, they fade and rise into view staggered on scroll, and their inner tile and sky layers brighten in opacity under the pointer, as timed in §8A.

## Footer

The footer rests on the same black ground, and its layout was present only as page text in the source observation, never seen visually, so it is built as a plain arrangement of exactly the following copy and nothing more. A large bold white heading reads "Ask Quorvia", with a second line beneath it: "Your first question." Below the heading sit the footer actions in a row: a white pill button reading "Request a demo", a quiet text action reading "Copy email", and two further quiet text actions reading "Webmail" and "Desktop mail". The example contact "hello@quorvia.example" appears in small pale grey text. All four actions are inert and navigate nowhere; no address beyond the example contact is shown or used. Beneath the actions stands an oversized wordmark reading "Quorvia" in the bold expanded display voice, white, spanning much of the footer's width. At the very bottom, a quiet line in small pale grey text reads "Meridia 19:06" on one side and "© 2026 Quorvia" on the other. The digits are static text in this build, but the colon between them blinks softly on a one-second cycle, as timed in §8A. No link columns, social icons, newsletter field, or legal small print accompany the footer.

## §8A Motion Table

Rendered capture evidence governs this table. On desktop, 287 animations started; on mobile, 289 started, across the same families at both sizes. The dominant transition is a 250 ms plain-ease shift of colour, opacity, or background colour on tabs, tiles, and small controls. Scroll reveals pair a 900 ms opacity fade with a 900 ms spring-overshoot transform, staggered by 80 ms steps. Ambient loops run continuously and linearly: a 1050 ms caret blink, 1300 ms signal dots, a 6000 ms oversight flowchart cycle, and slow 7000 ms, 9000 ms, and 16000 ms breathing and drifting sky layers. The letter-by-letter headline timing, the hero tilt, and the pinned feature advance are scroll- or script-driven and were not isolated as fixed durations, so they are tied to scroll position or kept as a disclosed sequence with no invented timing.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Load opening | Load | Black screen, thin top line, sand layer | Page opens black with a thin orange line; the line and sand layer transform away as the hero arrives | 500 ms | 0 ms | cubic-bezier(0.215, 0.61, 0.355, 1) | not recorded |
| Headline letters | Load | Hero headline characters | Characters appear one by one until the sentence stands complete; per-letter timing not isolated | not recorded | not recorded | not recorded | not recorded |
| Caret blink | Load, continuous | Cursor after the headline and copy carets | Vertical bar blinks on and off in a steady loop | 1050 ms per cycle | 0 ms | linear | caret-blink |
| Signal dots | Load, continuous | Small dots on routes and panels | Dots pulse in sequence, staggered across three phases | 1300 ms per cycle | 0 ms, 180 ms, and 360 ms | linear | dot-pulse |
| Pulse ring | Load, continuous | Signal marker ring | A soft ring expands and fades in a loop | 1800 ms per cycle | 0 ms | linear | pulse-ring |
| Sky breathe and drift | Load, continuous | Dune and sky layers in the large panels | Warm sky layers breathe in brightness and drift slowly sideways, looping | 7000 ms breathe; 16000 ms drift | 0 ms | linear | sky-breathe; sky-drift |
| Language pill pop | Load | Orange language pill | Pill pops into place shortly after load | 400 ms | 300 ms | linear | pill-pop |
| Top bar settle | Load | Top bar ground and blur layer | Bar background and backdrop blur fade in together | 450 ms | 150 ms | cubic-bezier(0.22, 1, 0.36, 1) | not recorded |
| Wordmark settle | Load | Top-bar wordmark | Wordmark translates into its resting place | 600 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | not recorded |
| Hero tilt | Scroll | Hero visual panels | Panels tilt and shift slightly in three dimensions as they pass; tied to scroll position, no fixed duration | not recorded | not recorded | not recorded | not recorded |
| Feature advance | Scroll | Feature tabs and large panel | Highlighted tab advances through the four features while the panel gradient shifts from indigo toward orange-brown; tied to scroll position | not recorded | not recorded | not recorded | not recorded |
| Tab colour shift | Hover or scroll advance | Feature-tab titles and text | Title and text colour ease between dim and full white | 250 ms | 0 ms | ease | not recorded |
| Tab glide, narrow size | Scroll advance | Feature tabs at narrow width | Tabs translate and scale with a soft spring settle as the active feature changes | 600 ms | 0 ms | cubic-bezier(0.34, 1.3, 0.64, 1) | not recorded |
| Loop statement fade | Scroll into viewport | Loop heading statement and intro lines | Statement and intro cross-fade in two speeds | 300 ms in; 150 ms out | 0 ms | cubic-bezier(0.25, 1, 0.5, 1) in; cubic-bezier(0.32, 0, 0.67, 0) out | not recorded |
| Card scroll reveal | Scroll into viewport | Loop step cards, principle cards, oversight intro | Fade in while rising with a slight spring overshoot, siblings staggered | 900 ms opacity; 900 ms transform | 0 ms, 80 ms, 160 ms, and 240 ms steps | cubic-bezier(0.22, 1, 0.36, 1) opacity; cubic-bezier(0.34, 1.56, 0.64, 1) transform | not recorded |
| Tile brighten | Hover | Inner tile and sky layers of loop and principle cards | Layer opacity eases up under the pointer and settles back on leave | 250 ms | 0 ms | ease | not recorded |
| Language pill hover | Hover | Orange language pill | Pill scales slightly with a spring settle while its ground colour eases | 400 ms scale; 250 ms background colour | 0 ms | cubic-bezier(0.34, 1.56, 0.64, 1) scale; ease colour | not recorded |
| Glide marker | Hover or advance | Small glide marker in the pill navigation | Marker scales with a soft spring settle | 450 ms | 0 ms | cubic-bezier(0.34, 1.3, 0.64, 1) | not recorded |
| Oversight flowchart cycle | Scroll into view, continuous | Flowchart boxes, sweeps, signal paths, and chips | Boxes light in sequence, sweeps pass across them, signal pulses travel the connector paths, and the accept chip presses, all on one shared loop | 6000 ms per cycle | 0 ms | linear | flowchart-cycle |
| Footer glow and haze | Load, continuous | Footer sky glow and haze layers | Glow and haze breathe slowly behind the footer wordmark | 7000 ms glow; 9000 ms haze | 0 ms | linear | footer-glow; footer-haze |
| Footer colon blink | Load, continuous | Colon in the city-and-clock line | Colon blinks softly once per cycle | 1000 ms per cycle | 0 ms | linear | colon-blink |
| Navigation and demo hover | Hover | Pill navigation links and "Request a demo" | No visible change recorded; they rest unchanged | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the hero and all sections render immediately in their final state with no black opening, the caret and footer colon rest static, the sky, signal, flowchart, glow, and haze loops hold still, card reveals arrive settled, and the feature advance follows scroll position without added movement.

## Responsive

Responsive behaviour was captured at two sizes only, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. The page is a single long black column at both sizes, taller in proportion at the narrow size, and the same animation families run at both: the load opening, caret blink, signal dots, sky breathe and drift, 900 ms card reveals, 6000 ms flowchart cycle, and footer breathing loops all started at the narrow size with the same durations and easings. One recorded difference is the feature tabs: at the wide size their titles and text shift colour over 250 ms, while at the narrow size the tabs themselves translate and scale over 600 ms with cubic-bezier(0.34, 1.3, 0.64, 1) as the active feature advances. The narrow layout itself was not visually verified beyond this animation evidence, so the stacking that follows is a build adaptation, not a claimed replica: at narrow width the top bar keeps the wordmark and language pill, the pill navigation wraps or scrolls horizontally beneath it keeping "Product", "Loop", "Oversight", and "Request a demo" in order, the hero headline wraps over more lines at a smaller size while staying centred, the map panel and its three-card bottom strip stay full-width with the two blank cards still blank, the four feature tabs stack above the large panel in reading order, the four loop cards and four principle cards stack one per row, the flowchart panel keeps its full label sequence in a vertically stacked arrangement, the margin texture drops away, and the footer actions wrap above the oversized wordmark. Nothing exists at one size that is absent at the other.

## What does not exist

- No banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; every visual is a labelled placeholder panel with flat bars, dots, route lines, and outline boxes.
- No login, signup, demo-booking form, checkout, pricing page, documentation page, or help page; "Product", "Loop", and "Oversight" are anchors on this page, and "Request a demo" is an inert mail action.
- No content in the two blank hero bottom-strip cards, and no footer copy beyond the heading, actions, example contact, wordmark, city-and-clock line, and copyright line given here.
- No working accept, edit, or reject controls; those pills are diagram labels inside the flowchart panel only.
- No light theme, despite the quiet "Light theme" label in the top bar; the page is black at every size.
- No prices, metrics, testimonials, star ratings, customer logos, or named integrations.
- No recorded hover effect on the navigation links or demo button, and no tab click behaviour; the only hover motion is the recorded colour, opacity, and scale shifts in §8A.
- No further hex colours beyond the six measured values, and no proprietary typeface names.

## Build

Build one long homepage in a single page on a continuous black ground. Use the six measured hex values exactly as given and colour words for everything else. Set headlines in a bold, wide, expanded grotesque sans-serif with tight leading, body copy and controls in a regular text sans-serif, and navigation, flowchart, step, and placeholder labels in small uppercase letter-spaced sans-serif, with a matching Arabic-script sans-serif for the language pill. Render the hero map, the answer panel, and the flowchart as labelled placeholder panels with flat bars, dots, route lines, and outline boxes, keeping the two blank hero cards blank and the footer to exactly its given copy. Implement only the recorded motion: the black load opening with its 500 ms line-and-sand transform, the letter-by-letter headline with its 1050 ms blinking caret, 1300 ms staggered signal dots, 7000 ms and 16000 ms sky breathe and drift, the language pill's 400 ms pop after 300 ms and its hover scale, the top bar's 450 ms settle after 150 ms, scroll-tied hero tilt and feature advance with the panel gradient shifting from indigo toward orange-brown, 250 ms tab colour shifts (600 ms tab translate-and-scale at narrow width), the loop statement's 300 ms and 150 ms cross-fade, staggered 900 ms card reveals, 250 ms tile brightening, the shared 6000 ms oversight flowchart cycle, and the footer's 7000 ms glow, 9000 ms haze, and 1000 ms colon blink. Honour reduced motion by rendering everything settled with all loops held still.

## Verify

Check that the top bar carries the "QUORVIA" wordmark, the orange language pill, and the quiet "Light theme" label, with the centred pill navigation beneath it holding "Product", "Loop", "Oversight", and "Request a demo" in order; that the page opens black with a thin orange line before the hero arrives and the headline "Ask a question. Get the answer, not another dashboard." appears letter by letter with a caret blinking every 1050 ms; that the wide map placeholder panel and the three-card strip follow, the first card reading "Meridia" and the other two blank; that a long stretch of plain black separates the hero from "What Quorvia does", whose four tabs advance their highlight on scroll while the large panel's gradient shifts from indigo toward orange-brown and tab titles shift colour over 250 ms; that the loop section shows its heading, both supporting lines, and four step cards; that the oversight section shows the blue-to-purple flowchart panel with its full label sequence from "AGENT" to "RECORD" cycling every 6000 ms, the logged-intervention line, four principle cards, and the closing line; and that the footer shows "Ask Quorvia", "Your first question.", the four inert actions, the example contact, the oversized wordmark, and the "Meridia 19:06" line with its colon blinking every 1000 ms beside the copyright line. Scroll the full page and confirm loop and principle cards fade and rise over 900 ms in 80 ms stagger steps, tiles brighten over 250 ms under the pointer, signal dots pulse at 1300 ms with 180 ms and 360 ms phase delays, and the navigation links and demo button never change on hover. At a narrow width, confirm everything stacks in reading order, the tabs translate and scale over 600 ms as the feature advances, and the same loops run. Confirm no banner, form, price, testimonial, extra hex colour, or invented copy appears anywhere.
