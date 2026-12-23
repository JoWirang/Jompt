---
title: Bramble Agent — One Open Coding Agent for Every Workflow
sourceUrl: https://kilo.ai/
siteType: Tech & SaaS
author: tole
tags: ai-coding-agent, developer-tools, open-source, saas, landing-page
---
# Bramble Agent — One Open Coding Agent for Every Workflow

## Role
You are a senior front-end builder recreating a single-page marketing site for a fictional open-source AI coding agent. Build a polished, static, responsive landing page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the mobile menu, the install-method tabs, the agent-mode switcher, the scrolling surface strip, and the FAQ accordion. Do not use a framework, a build step, external fonts, external images, analytics, or a backend. Every product name, company, person, statistic, model name, price claim, and link in this specification is fictional.

## Goal
Present Bramble Agent as one open coding agent that follows a developer across a desktop app, code editors, a terminal, the cloud, team chat, and a phone. Within the first screen a visitor should grasp three promises: hundreds of models at cost with no markup, the option to bring their own keys or run local models, and fully inspectable open-source behaviour. The page must feel like a serious developer tool rather than a playful consumer app: near-black ground, quiet grey panels, hairline borders, monospace-flavoured display type, dense small text, code-window mock-ups built from labelled placeholder boxes and plain divs, and restrained motion that mostly fades, lifts, and cross-fades colour. Nothing on the page may reference a real product, editor, chat platform, model provider, company, or person.

## Rules
- Build one page only. Navigation items point to in-page anchors or fictional `.example` addresses; they must never open a real service.
- Use labelled placeholder boxes for every logo, icon, portrait, screenshot, and illustration. A placeholder is a visible box with a short label such as “Placeholder: desktop app window”; never hot-link media and never leave an empty image frame.
- Do not add a cookie banner, consent dialog, chat widget, newsletter pop-up, countdown, fake notification, or social-proof toast.
- Keep the fictional brand name Bramble Agent throughout. Editor, chat, and platform names must stay generic and fictional, such as “Editor One”, “Team Chat”, and “the terminal”.
- Links use `https://bramble.example/` paths and email uses `hello@bramble.example`. Install commands shown in code blocks are fictional text only and must point at the fictional domain.
- Motion must match the measured timings in §8A. Where a timing is marked “not recorded”, do not invent a duration; either omit that motion or make the state change immediate.
- Respect `prefers-reduced-motion`: stop the scrolling strip, the pulsing status dots, and any entrance rise or blur, and make menu, tab, switcher, and accordion changes immediate.
- Keep focus visible, keep the mobile menu and accordion keyboard-operable with correct expanded states, and give the install tabs and agent-mode switcher a proper tab pattern with arrow-key support.
- Copy stays direct and technical. Avoid hype words about revolutionising or disrupting anything.

# Replica Specification

## §1 Palette and type
Use only these measured colours, plus ordinary black and white described in words where a neutral is unavoidable:
- Page ground: `#0a0a0a` — the near-black background of the whole page, header, and footer.
- Panel fill: `#121212` — raised cards, the download bento cells, code windows, and FAQ rows.
- Raised panel: `#181818` — nested surfaces inside cards, hover fills, and the inner mock windows.
- Hairline and chip fill: `#262626` — borders, dividers, tab tracks, and quiet chips on the dark ground.
- Muted text: `#a1a1a1` — secondary copy, captions, footer links, and inactive tab labels.
- Light text: `#d4d4d4` — body copy inside code mock-ups and softened headings where full white is too harsh.
- Muted steel blue: `#617a91` — sparse accent only: small labels, syntax-tinted words in mock code, and the occasional quiet highlight. Do not turn the page blue.

Primary buttons are plain white with black text, described in words. Status dots and diff markers may use ordinary green, amber, and red described in words, kept tiny. Shadows are soft and dark, described in words; separation comes mostly from panel fill and hairline borders rather than heavy shadow. A very subtle radial glow behind the hero, fading from slightly lighter grey at the centre to the page ground, is allowed; no colourful gradients.

Typography is by character, not by named family. The hero headline and several display headings use a monospace-flavoured face at medium weight, tight letter spacing, and a line-height near 1.05, sized fluidly from about twenty-eight pixels on a phone to about sixty pixels on desktop. Section headings use a clean neutral sans in extra-bold weight, roughly thirty-six to forty-eight pixels on desktop and about thirty on mobile, with balanced wrapping. Eyebrows are small, semibold, and sentence case. Body copy is mainly fourteen to eighteen pixels: fourteen for dense card and footer text, sixteen to eighteen for lead paragraphs, with muted colour for secondary lines. Code and terminal text is monospace at twelve to fourteen pixels. Buttons are fourteen to sixteen pixels, medium weight. Stat numerals are large, extra-bold, and white.

Layout rhythm: a centred container up to about 1240 pixels wide with twenty-four-pixel side padding. Sections breathe with roughly eighty to one-hundred-and-twenty pixels of vertical padding on desktop and forty-eight to sixty-four on mobile. Cards use twelve-to-sixteen-pixel corner radii; small chips and code windows use four-to-eight-pixel radii; pills and status dots are fully rounded. Grids use twelve-to-twenty-four-pixel gaps. Hairline borders are one pixel and quiet.

## §2 Announcement bar and header
A slim announcement bar sits above the header on a slightly raised dark strip: one centred line of small text, “Bramble Desktop is now generally available — run agents on your code and data, right from your desktop.” followed by an underlined link “Install Bramble Desktop”. It is static; it does not rotate messages, count down, or dismiss itself. On mobile the line wraps to two lines and stays readable at fourteen pixels.

Below it, the header is a dark bar with three zones. Left: a small square placeholder logo box labelled “Placeholder: Bramble leaf mark” beside the word Bramble in white semibold, then a quiet code-host placeholder link. Centre: text links “Product”, “Models”, “Enterprise”, “Resources”, and “Pricing”, each fourteen pixels in muted text brightening to white on hover over 100 ms. Far right: “Sign in” as a quiet link, “Contact sales” as a quiet link, and a white pill button “Get Started” with black text. The white button transitions transform and filter over 200 ms with an ease-out curve, brightens slightly on hover, and scales to about ninety-eight percent while pressed; the press itself has no separate recorded timing beyond that same 200 ms transition. On narrow screens the centre links and quiet actions collapse behind a hamburger control at the right; the panel that opens lists Product, Models, Enterprise, Resources, Pricing, Sign in, and Contact sales as large tap targets, then a full-width white “Get Started” button. The menu panel’s own slide timing is not recorded, so open and close it immediately or with the general 100 ms colour timing only; do not invent a slide duration.

## §3 Hero
The hero is centred on desktop and left-aligned on mobile, over the subtle radial glow. The headline, in the monospace-flavoured display face, reads “One open agent for every developer workflow”. Beneath it a lead paragraph, muted with white emphasised fragments, reads: “500+ models, zero markup: frontier, open weight, or your own keys. One fully open-source agent everywhere you work: a free AI agent for your editor and a free AI coding agent for the terminal.” The two phrases “free AI agent for your editor” and “free AI coding agent for the terminal” are underlined inline links to fictional paths. A single white pill button “Get Bramble” sits under the lead on the left of the download grid described next; there is no secondary hero button and no reassurance microcopy row.

Hero copy enters with a soft rise over 550 ms with a cubic-bezier(0.23, 1, 0.32, 1) curve: it starts transparent, blurred by about six pixels, and shifted down about twelve pixels, then settles into place. Under reduced motion, render it statically. Do not add a typewriter effect, rotating headline words, or a cursor follower.

## §4 Download bento
Directly under the hero copy sits a bento grid, wide on desktop: one large cell spanning roughly three-fifths of the width and a column of smaller cells beside and below it, twelve-pixel gaps, each cell a `#121212` panel with a hairline border and a fourteen-pixel radius.

The large cell is the desktop app: heading “Bramble Desktop”, copy “The Bramble agent, now a desktop app for code and data. Run agents side by side in one window.”, a white button “Get Bramble Desktop”, a quiet line “For the three desktop platforms”, and a text link “Explore Bramble Desktop”. Inside it, a mock app window built from divs: a title bar with three small window dots in red, amber, and green described in words, a sidebar listing two fictional tasks (“Fix flaky checkout test” twice, one selected), a chat pane with the exchange “Why is checkout.spec flaky?” and “It races the price render. Swapping the sleep for priceReady.”, tool rows reading “Read 4 files”, “Edited checkout.spec.ts +12 −3”, and “Running the test suite”, and a composer row “Send a message…” with a small chip “Code” and a chip “Bramble Auto”. The mock is abstract HTML, never a real screenshot, and its text is small, muted, and monospace where it imitates code.

The smaller cells, in order: “Editor One” with copy “Also other editors from the same open marketplace” and a button “Install extension” plus a quiet link “Open marketplace”; “Editor Suite” with copy “The whole family of language-specific editors” and a button “Get plugin” plus a quiet link “No editor yet? Get one here”; “CLI” with copy “Bramble in any shell, script or CI job”, a code block showing a fictional install command for the fictional domain, and a row of six install-method tabs with short invented labels: “fetch”, “pack”, “bundle”, “crate”, “pour”, and “seed”; “Cloud” with copy “Start agents from any browser” and a button “Try Cloud free”; “Team Chat” with copy “Mention @Bramble in any channel” and a button “Add to chat”; “Mobile” with copy “Follow and review agents from your phone” and a button “Get the app”. Each small cell carries a small placeholder icon box at its top-left. Selecting an install tab swaps the code block text immediately; the swap fade timing is not recorded. Cell hover states brighten the border and background over 100 ms; no lift or shadow growth is recorded, so do not add one.

## §5 Trust strip and stats
Below the bento, a centred muted line reads “Trusted by developers at the world's most innovative companies”, followed by a row of six fictional company logo placeholders, each a labelled box such as “Placeholder: fictional company logo”, evenly spaced and dimmed. Under the logos, three stat blocks sit in a row: “#1 — Open Source Product of the Month”, “5M+ — Bramble Coders”, and “10T+ — tokens processed every month”, with large white numerals and small muted labels. A small pulsing status dot may sit beside the first stat; its pulse timing is governed by §8A. The logos do not scroll, fade in sequence, or react to hover beyond a 100 ms opacity change. On mobile the logos wrap to three per row and the stats stack or sit two-plus-one without horizontal scrolling.

## §6 Built differently
Eyebrow “Why Bramble?”, heading “Built differently, on purpose”, lead “AI coding tools should work for you, not against you.” Three large cards follow in a row on desktop, stacked on mobile, each a `#121212` panel with a small eyebrow, a heading, two lines of copy, a three-item tick list, and a text link with an arrow:
1. Eyebrow “Agent command center”, heading “One portal for every agent”, copy “Control every agent from one place across editors, CLI, and cloud.”, ticks “Local and cloud agents”, “Parallel isolated worktrees”, “Editor and CLI sessions”, link “Start using Bramble →”.
2. Eyebrow “Aligned pricing”, heading “Models at cost. No markup. No lock-in.”, copy “Choose the right model without markup, lock-in, or provider limits.”, ticks “Zero AI inference markup”, “Bring your own keys”, “Local models supported”, link “How the Gateway works →”.
3. Eyebrow “Open source”, heading “No black boxes. Inspect everything.”, copy “Audit the prompt, context window, and decisions in permissively licensed source.”, ticks “Fork, modify, self-host”, “Prompt and context visibility”, “No silent model switching”, link “View the source →”.

Ticks are small placeholder marks in a quiet green described in words. Cards reveal on scroll with the 300 ms opacity/transform Web Animation in §8A. Below the cards, a centred line reads “Your agents should move with your work. Start anywhere, hand off seamlessly, and keep everything in flight.” with four small surface chips above it labelled “Editor”, “CLI”, “Cloud”, and “Team Chat”.

## §7 Use Bramble everywhere — scrolling surface strip
Heading “Use Bramble Everywhere”, lead “Bramble works where you work. Build alone or with your team.” Beneath, a full-width strip of surface names separated by small placeholder icons scrolls horizontally in a seamless loop: “Bramble Desktop”, “Editor One”, “Editor Suite”, “CLI”, “Cloud Agents”, “Team Chat”, “Code Reviewer”, “Gateway”, repeated enough to fill the width twice. The strip’s travel timing is governed by §8A; it pauses on hover and on keyboard focus within, and stops entirely under reduced motion, showing a static centred row. Duplicated names are hidden from assistive technology. Under the strip, a centred white button reads “Start with Bramble Auto Free — no credit card required”. The strip must not be a carousel with arrows, dots, or drag handles; none exists.

## §8 Built for agentic engineering
Eyebrow “Built for agentic engineering”, heading “Multiple agents, one platform”, lead “Bramble ships with specialised agents so you can switch contexts without switching tools.” Four feature rows follow, each with a bold lead-in phrase and one sentence: “Every coding surface.” — “Use the same open-source agent in your editor, terminal, and cloud agents.”; “Code Agent.” — “Write, refactor, and ship production-ready code with an agent that understands your entire codebase.”; “Plan Agent.” — “Plan complex features and get structured guidance before writing a single line of code.”; “Cloud agents and code review.” — “Move from local coding to remote agents and review workflows without changing tools.”; and a fifth, “Debug Agent.” — “Identify and fix bugs fast with an agent that reads errors, traces issues, and suggests fixes.”

Beside or beneath the rows sits an agent-mode switcher: five pill tabs labelled “Ask”, “Plan”, “Code”, “Debug”, and “Custom”, with “Code” selected by default, and a small panel under them whose one-line description changes per mode, plus a chip reading “Auto Model”. The selected pill is white with black text; unselected pills are `#262626` with muted text. Pill colour changes over 100 ms. The panel text swap is immediate; its fade timing is not recorded. Do not animate a sliding thumb unless §8A records one.

## §9 Auto Model routing
Heading “Stop choosing models. Start shipping.” Copy: “Pick Efficient, Frontier, or Free. Auto Model handles the routing behind the scenes, using the right model strategy for your budget and the work at hand.” A text link “Learn about Auto Model” follows. Three cards in a row: “Efficient” — “Session-aware routing for smarter spend, powered by live session classification.”; “Frontier” — “Routes to the latest and most capable paid models when the work needs it.”; “Free” — “Best free models available, including free and experimental options.” Each card has a small placeholder icon, a title, and two lines of muted copy on a `#121212` panel. No pricing figures, model names, or provider logos appear here; the cards describe strategy only. Card hover brightens the border over 100 ms with no recorded lift.

## §10 Recent posts
Heading “Recent posts”, lead “Read the latest news and updates from the Bramble team.” Six post cards in a three-by-two grid on desktop, two columns on tablet, one on mobile. Each card: a placeholder cover box labelled “Placeholder: post cover artwork”, a title in white semibold, a two-line muted excerpt, and a byline with a fictional author name and a fictional date. Titles and excerpts are invented and must not mention real companies, models, or events; write plausible engineering-blog titles such as “What a pretty demo never tells you about shipping”, “Open weights and scarce compute: notes from our gateway”, “Agents are more than the model: a field report”, “Moving from another desktop agent: where everything lives”, “A small model is free for a limited time”, and “How I manage the desktop app from inside the desktop app”. Below the grid, four quiet text links sit in a row: “Explore model rankings”, “Compare pricing”, “Browse the knowledge base”, and “All posts”, each brightening over 100 ms on hover. Cards do not tilt, zoom their covers, or reveal hidden buttons; no such motion is recorded.

## §11 FAQ accordion
Heading “Frequently asked questions”, lead “Direct answers to common questions about Bramble.” Sixteen questions in a single column, each a full-width `#121212` row with the question in white semibold, a chevron placeholder at the right, and a hairline divider. Only one answer opens at a time. Opening and closing use the accordion height animation governed by §8A; the chevron rotates with the general 200 ms ease-out used by interactive rows. Answers are two or three plain sentences each, fictional throughout.

Questions, in order: “What is Bramble?”, “Is Bramble free?”, “How do I install Bramble?”, “Which editors and platforms does Bramble support?”, “Which AI models does Bramble support?”, “How does pricing work and can I bring my own API key?”, “How does Bramble handle code privacy and data?”, “What agents does Bramble have?”, “How do Cloud Agents work?”, “Does Bramble understand my entire codebase?”, “What programming languages does Bramble support?”, “Why switch from another editor agent to Bramble?”, “How does Bramble compare to other coding assistants?”, “Does Bramble support tool protocols?”, “Can I use Bramble on a team or in an enterprise?”, and “Is Bramble really open source?”. Answer gist: a free tier exists, models are billed at cost, keys and local models are supported, code is not retained for training, agents include Ask, Plan, Code, Debug, and Custom, cloud agents run in isolated worktrees, and the source is inspectable and forkable. Never name a real competitor, editor, protocol, or provider in any answer.

## §12 Closing call to action
A centred closing section: heading “Ready to get started?” in extra-bold white, then two buttons side by side — a white pill “Start Coding Free” with a small rocket placeholder icon, and a quiet outlined pill “Talk to sales”. The white button uses the same 200 ms transform-and-filter ease-out transition and pressed scale as the header button. No email field, countdown, or trial-terms microcopy appears here.

## §13 Footer
Footer on the page ground with a hairline top border. Top row: the placeholder logo and word Bramble at the left, then a “Community” column of placeholder social boxes with generic labels. Below, link columns with small white headings and muted fourteen-pixel links brightening over 100 ms: “Coding Agents” (Editor, Desktop, CLI, Cloud, Mobile, Code Reviewer, Security Agent, Team Chat, All Features), “Models” (Leaderboard, Token Race, State of AI Coding, Inference, Benchmark, Providers, Local Models, Free Coding Models, Model Freedom, Compare Models), “Enterprise” (For Enterprise, For Teams, Sovereignty, Security Overview, Customer Stories, Contact Sales), “Inference & Routing” (Gateway, Pass, Auto Model, Inference Options, Marketplace), “Resources” (Docs, Blog, Support, Articles, College, Video Channel, Changelog, Status, Report Abuse), “Company” (Careers, About, Press, Open Source, Events, League, Hackathons, Affiliate Program, Agency Partners), “Compare” (All Alternatives, plus five fictional “vs …” entries with invented rival names), and “Legal” (Pricing, Terms, Privacy, Trust Center, Cookie settings as a plain fictional link that opens nothing). All links point to `https://bramble.example/` paths. A bottom row carries “© 2026 Bramble Labs, Inc. All rights reserved.” and a line “Made with love in fictional places everywhere.”, plus a small announcement line “Bramble has joined a fictional parent company — read the announcement” as a quiet link. On mobile the columns wrap two per row and the bottom row stacks.

## §8A Motion Table
Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is written as not recorded and must not be given an invented duration.

| Element / trigger | Effect | Duration | Easing | Source |
|---|---|---|---|---|
| Header and footer links, hover | Colour brightening | 100 ms | not recorded | Measured stylesheet and markup |
| Cards and bento cells, hover | Border and background colour change | 100 ms | not recorded | Measured stylesheet and markup |
| White pill buttons, hover and press | Transform and filter change, slight brighten, press scale to about 0.98 | 200 ms | ease-out | Measured markup |
| General interactive rows, state change | Colour and transform change | 200 ms | ease-out | Measured markup |
| Slower colour transitions on large surfaces | Background and border colour change | 300 ms | not recorded | Measured stylesheet |
| Default transition where no duration is set | Colour, opacity, shadow, transform | 150 ms | standard ease curve | Measured stylesheet default |
| FAQ accordion, open and close | Height expand and collapse with chevron rotation | not recorded | not recorded | Accordion classes present; exact duration not recorded |
| Hero copy and bento entrance | Fade in, blur from about 6px to sharp, rise about 12px | 550 ms | cubic-bezier(0.23, 1, 0.32, 1) | Rendered, both viewports |
| Section and panel reveal on scroll | Opacity and transform Web Animations | 300 ms | ease-out, and a cubic-bezier(0.25, 0.1, 0.35, 1) variant | Rendered, both viewports |
| Tab and panel opacity cross-fade | Opacity change | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered, both viewports |
| Scrolling surface strip, ambient | Horizontal transform travel, looping seamlessly | not recorded | linear in character | Strip present; cycle duration not recorded |
| Pulsing status dot | Opacity pulse, repeating | 2000 ms | ease-in-out character curve | Measured stylesheet |
| Ping ring on status dot | Scale up and fade out, repeating | 1000 ms | ease-out character curve | Measured stylesheet |
| Spinner, if a loading state is ever shown | Full rotation, repeating | 1000 ms | linear | Measured stylesheet; no spinner in normal page flow |
| Caret blink in mock composer | Opacity blink, repeating | 1000 ms | step-end | Measured stylesheet |
| Install tab swap, agent-mode panel swap | Text content change | not recorded | not recorded | Not observed; swap immediately |
| Mobile menu panel, open and close | Panel appearance | not recorded | not recorded | Not observed; show immediately |
| Centred surface block settle | Transform/opacity Web Animation | 500 ms | ease-in-out | Rendered, both viewports |
| Post card cover zoom or tilt | Transform change | not recorded | not recorded | Not observed; keep static |
| Logo strip movement | Any scrolling or stagger | not recorded | not recorded | Static row only |
| Announcement bar rotation | Message change | not recorded | not recorded | Single static message |

No loader, skeleton screen, or consent artifact is part of the design. The pulsing dot and ping ring are status indicators inside the mock and stats, not loading indicators, and must be labelled as decoration in code comments so nobody “fixes” them into a spinner.

## Responsive
Two rendered viewports anchor this specification: a wide desktop around 1440×900 and a narrow phone around 390×844. Intermediate widths are inferred from measured breakpoints, not separately rendered, so treat tablet behaviour as a careful interpolation rather than a verified layout. Measured breakpoint bands cluster at about 640 pixels for small adjustments, 768 pixels for the main tablet switch, 1024 pixels for the bento and multi-column grids, and 1280 to 1400 pixels for container and header tuning.

Desktop: container about 1240 pixels, centred hero with the sixty-pixel monospace headline, bento with the large desktop-app cell beside smaller cells, three-card rows for the differentiators and routing tiers, six post cards three across, footer in many columns. Mobile at or below roughly 768 pixels: hero left-aligned with the headline near twenty-eight to thirty-six pixels, bento stacked with the desktop-app cell first and its mock window simplified to the chat pane, differentiator and routing cards one across, post cards one across, FAQ rows with larger tap targets, footer columns two per row, and the header collapsed behind the hamburger. The scrolling strip keeps moving on both viewports but shows fewer names at once on mobile. Nothing may scroll horizontally at 390 pixels wide; test the bento mock, the install tabs, and the strip especially.

## What does not exist
There is no pricing table, no monthly or annual toggle, no currency selector, no free-trial countdown, no testimonial carousel, no star-rating row, no newsletter form, no chat widget, no cookie or consent banner, no light mode, no language switcher, no search box, no video player, no real screenshot, and no model-provider logo wall beyond the six fictional company placeholders. Do not invent any of these to fill space. There is also no parallax, cursor follower, typewriter headline, rotating announcement, or page-transition effect; the page's character comes from the near-black ground, monospace display type, dense bento cells, and quiet colour cross-fades.

## Build
Create a single HTML file with embedded CSS in the head and a small script at the end of the body, or three plain files if the host prefers; either way there is no build step. Structure: announcement bar, header, main with hero, download bento, trust strip and stats, differentiators, surface strip, agentic engineering, routing tiers, recent posts, FAQ, closing call to action, then footer. Use CSS custom properties for the seven palette colours. Build the mock app window, code blocks, chips, and placeholder boxes from divs and inline SVG shapes; keep decorative marks hidden from assistive technology. The scrolling strip duplicates its name list once for a seamless loop and pauses on hover and focus. JavaScript responsibilities, in order: mobile menu toggle; install-method tabs swapping the code text; agent-mode switcher swapping the panel line; FAQ accordion with one answer open at a time; strip pause on hover and focus if not handled in CSS alone. No other script behaviour is required. All links use `https://bramble.example/` paths; the only email shown is `hello@bramble.example`.

## Verify
Before calling the page done, check each item and fix failures rather than describing them away:
- At desktop width the hero, bento, trust strip, differentiator cards, surface strip, routing cards, post grid, FAQ, closing call to action, and footer match the sections above, with no horizontal scrolling.
- At about 390 pixels wide every section stacks, the hero is left-aligned, the hamburger opens and closes the menu, and the mock window stays inside the bento cell.
- Install tabs and agent-mode pills work by keyboard, swap their content immediately, and change colour over 100 ms.
- The FAQ opens one answer at a time, the chevron rotates, and nothing marked “not recorded” has been given an invented animation.
- White pill buttons transition transform and filter over 200 ms ease-out and scale slightly while pressed; links and cards brighten over 100 ms.
- The surface strip loops seamlessly, pauses on hover and focus, and stops under reduced motion along with the pulsing dots and any entrance rise.
- Every image-like element is a labelled placeholder box; there are no external requests, no real brand, editor, platform, model, or company names, no real people, and no links outside the fictional example domain.
- Colour use stays within the seven measured palette values plus plain black, white, and tiny status colours described in words.
- Headings form a sensible outline, interactive elements have accessible names and visible focus, and the page is fully usable with JavaScript disabled except for the menu, tabs, switcher, and accordion.
