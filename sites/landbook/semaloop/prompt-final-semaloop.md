# RelayFlow West — AI Mobile App Testing SaaS (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, editorial B2B SaaS sites: off-white canvas, black pill buttons, numbered section labels and one bold scroll-pinned colour panel.

## Goal
Build a 1:1 replica of RelayFlow West, a fictional SaaS whose agents test mobile apps on real devices the way real users do. One `index.html` with hash views for Home, Pricing, Blog, Careers and the 404 page that the source serves for About and Contact. Home title: "AI mobile app testing on real devices | RelayFlow West". English copy verbatim.

## Rules
- Copy text verbatim. Do not add pages, prices, statistics, testimonials or content that were not observed. Truncated sentences stay truncated.
- Palette from the source stylesheet: near-black `#1a1a1a` text and buttons, brand green `#28775c` for the pinned panel, warm off-white `#f3f3f0` canvas, stone `#e6e5e0` lines and cards, sage grey `#b3c1b9`, pink `#ff52a2` for the "LOOKING" label, signal green `#34c759` and red `#e5483d` for pass/fail chips.
- Type: a clean grotesk for headings and body, a monospace for numbered labels ("00 Problem") and UI chips. Generic stacks only. H1 34 px, 40 px from 768 px. Container max 1200 px.
- No `<video>` and no images: the hero "testing dashboard" and all photos are labelled CSS panels.
- Default transition 0.15 s; dropdown menu-in 0.14 s ease-out; logo marquee 48 s linear infinite; fade-in 0.3 s ease-out.
- Testimonial quotes are verbatim; do not invent new ones.
- No loader, cookie banner, pop-up, modal or announcement bar.
- Honour `prefers-reduced-motion`: stop the marquee and show the pinned steps as a plain list.

---

# Replica Specification

## §1 Identity
RelayFlow West, B2B SaaS. Team based in London. No address, email, phone or copyright line anywhere.

## §2 Header (sticky, translucent blur)
Logo "RelayFlow West" left; centre nav "Product" (dropdown, contents not observed), "Resources" (dropdown, contents not observed), "Pricing", "Careers"; right pill "Log in". After scrolling, a black pill "Book a demo" appears beside "Log in".

## §3 Hero
H1 "Catch mobile bugs before your users do." followed directly (no paragraph) by a pill form: field placeholder "Your work email" + black button "Book a demo". Two-row logo strip of 16 customers: "oatcake", "quickbasket", "truewave", "cardamom", "Drillwise", "catapult labs", "Lens", "vertexa", "dashdot", "Betmate", "encore", "RISE UP", "savvi", "kelp", "Balance", "pathlog". Hero visual labelled "RelayFlow West testing dashboard": a phone on a desk showing "Catch-up with James" with "Summary", "Key points", "Decisions".

## §4 Problem / Solution
"00 Problem" — "Mobile teams either skip end-to-end testing or waste time maintaining tests that break as their app changes." "01 Solution" — "Agents that test apps like real users, across every flow that matters."

## §5 How it works (green pinned panel)
Scroll-pinned panel; steps change while scrolling with a text crossfade and progress dots on the right edge.
- "01a Describe what matters" — "Explain the flow, behaviour, or outcome you care about, without writing code."
- "01b Run it across real devices." — "Your app is tested the way a user would interact with it, across the devices that matter."
- "01c Understand every failure" — "See what went wrong, why it failed, and all the context behind it."
- "01d Fix it instantly" — "Go from failure to fix quickly, with a PR ready to merge."
- "∞ Confidence in every release" — "As your app evolves, changes are validated in the background, problems are caught before production, and your app improves with every release."
Visual fragments: "What is happening in the following images?", "Thinking…", "Oops, something's gone wrong…", "Thought for 2s"; card "ROOT CAUSE" / "CRASH" / "HIGH CONFIDENCE": "THE CLIENT CRASHED WHILE PARSING RESPONSE DUE TO UNEXPECTED OR MALFORMED JSON PAYLOAD FROM API."; "NEXT STEPS" / "WORKING...": "ADD RESPONSE VALIDATION AND ERROR HANDLING, LOG RAW PAYLOADS, AND ENFORCE A CONSISTENT API SCHEMA."; build "V1.05.111 (2750)"; "PR #3450" with "Opened", "Approved", "Merged".

## §6 Testimonial 1 (label "AGENT")
"RelayFlow West gives us far more confidence in every mobile release. It recently caught a critical iOS issue early enough for us to recover quickly and avoid a much bigger incident." — Theo Hartwell, Product Engineer, Oatcake.

## §7 Core features
"02 Core features", H2 "Built for the complexity of mobile apps." Cards: "Works across text, visuals, and audio" — "Understands what's on screen, what's playing, and how your app responds in real-world scenarios."; "Tests that keep up with your app" — "As screens, flows, and UI details change, tests stay useful without constant rewrites."; "Complete visibility into every run" — "Surfaces the context your team needs to reproduce, debug, and fix issues faster."

## §8 Debug faster
"03 Debug faster", "See exactly what happened in every run.", "Go beyond pass or fail with the evidence you need to find bugs, understand them, and fix them faster", truncated line "Each test is recorded at high FPS, so you can replay the exact sequence of interactions that led to". Eight tabs: "Video replay" (default, the only one verified), "Audio capture", "Interaction timeline", "System logs", "Network activity", "Root cause analysis", "Suggested fixes", "Issues". Default visual: "TAP BUTTON", "WAIT FOR MODAL", "NO MODAL APPEARED, MEANING THE PAGE TITLE COULD NOT BE UPDATED", "SESSION REPLAY", "NETWORK ACTIVITY". Other tabs show "Tab content not verified".

## §9 Testimonial 2 (label "AGENT")
"RelayFlow West gives us confidence in every release by validating the app on real iOS phones before it goes live. It has made our release process more predictable and reliable." — Jonah Silvane, Principal QA Engineer, Quickbasket.

## §10 Team
"04 Team", H2 "Built by people who have worked on mobile systems, developer tools, and testing at scale. Our team comes from Orchard Devices, Watchtower Data, and London's leading startups." Link "Careers →". Photo placeholder: five people taking a beach selfie.

## §11 Testimonial 3 (label "AGENT")
"Testing should increase velocity, but teams spend more time fixing tests than shipping. RelayFlow West is the first tool I've found that genuinely changes this, making mobile end-to-end testing finally possible." — Reid Dalton, Founding Engineer, Cardamom.

## §12 Get started
"05 Get started", H2 "Start testing your app the way it's actually used.", truncated "See how RelayFlow West catches issues before they reach production and helps your team ship every release", field "Work email" + "Book a demo".

## §13 Footer
Links "Linkedup", "Chirp". Columns: Product — "DOCS", "INTEGRATIONS", "PRICING", "USE CASES", "COMPARE", "DEMO"; Company — "BLOG", "CAREERS", "STATUS", "TRUST"; Legal — "PRIVACY", "TERMS", "DPA", "COOKIES" (a button). Giant "RelayFlow West" wordmark cut off at the bottom edge.

## §14 Pricing view
H1 "Cheaper than a bad release."; "Fewer bugs in production and less time testing, whatever size your team is."; same logo strip.
- "STARTER" — "$260" "a month", H2 "Stop testing your app by hand.", features "200 test executions a month", "Up to 5 seats", "One test at a time per platform", "Simulators and emulators only", "CodeHub, CI and MCP integrations", "30 days of run history", "Docs and email support"; field "Work email" + "Get started".
- "ENTERPRISE" — "Custom" "pricing", H2 "Confidence in every release.", "Real devices" / "iOS and Android phones", "Sized to you" / "Executions and seats to fit", "Parallel runs" / "Many tests at once", "Unlimited history" / "Every video, log and trace"; "Everything in starter, plus:" "SMS codes, phone calls and voice input", "SSO, SOC 2 Type II and security review", "Shared Chatline channel with our engineers", "Priority support and an account manager", "Hands-on onboarding for your team", "Annual terms and invoicing"; link "Book a demo".
- "Compare plans" table "Starter and enterprise compared" (groups USAGE, DEVICES, TESTING, INTEGRATIONS, SECURITY AND COMPLIANCE, SUPPORT AND CONTRACT). Recorded rows: Test executions "200 a month" / "Sized to your team"; Parallel runs "Not included" / "Included"; Run history "30 days" / "Unlimited"; Seats "Up to 5" / "Unlimited"; Real iOS and Android devices "Not included" / "Included".
- "How pricing works", "Anything else, ask us on the call.", six collapsed FAQs (answers not verified): "What counts as an execution?", "What happens when starter reaches 200 executions?", "Can I add more to starter?", "How do I move from starter to enterprise?", "Do you charge per seat?", "Do I need separate plans for iOS and Android?". Then the three testimonials and the get-started block.

## §15 Blog view
H1 "Notes on testing mobile apps." 28 posts, newest first; the first is tagged "Latest": "Your agent can run the change. Can it answer the phone?" — Carys Kingsley, Co-founder & CEO, November 23, 2026. Others include "Why we started RelayFlow West", "Docs that listen", "Flaky tests should embarrass us", "QA isn't dying, it's changing shape", "Never twice... but maybe never" (Milo Ashworth, Founding Engineer), "Loops need verifiers" (Rowan Pike, Co-founder & CTO), "Is there a glass ceiling in agentic mobile development?" (Devi Underhill, Chief of Staff), down to "When tests start drawing the map" (October 22, 2025). Ends with the get-started block.

## §16 Careers view
H1 "Come build the future of mobile."; "Join our small team in London building agents that can see, navigate, and operate mobile apps the way people do."; logo strip; H2 "Open roles": "We don't have any roles open right now. You can still see everything on our job board."; team block; link "Candidate hub →".

## §17 404 view (About, Contact)
No H1. Pink label "LOOKING" with a monitor illustration, "Not found", "The page you are looking for does not exist", link "Return home".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Sticky header; "Book a demo" pill appears after scroll | scroll | verified | not timed |
| 2 | Green "How it works" panel pinned, steps change with crossfade | scroll | verified | not timed (fade-in 0.3 s available) |
| 3 | Progress dots on the panel's right edge follow the step | scroll | verified | not timed |
| 4 | Hero "testing dashboard" media | load | not verified; built as a still panel | n/a |
| 5 | Product / Resources dropdown | click | not opened | menu-in 0.14 s ease-out |
| 6 | Debug faster tabs | click | only default verified | 0.15 s |
| 7 | Pricing FAQ | click | answers not opened | 0.15 s |
| 8 | Logo marquee | load | from CSS | 48 s linear infinite |
| 9 | Loader, cookie banner, pop-up, announcement bar | — | not on the site | — |

## Responsive
Only desktop (~1920×1000) observed. Breakpoints 640, 768, 1024, 1280 px. Under 768 px the nav collapses, cards stack and the pinned panel becomes a normal stacked list.

## What Does Not Exist
About and Contact pages (both 404), any address, email, phone or copyright line, prices or statistics on the home page, open roles, loader, cookie banner, pop-ups, modals, announcement bar.

## Build
One `index.html`, inline CSS and JS, hash routes `#/`, `#/pricing`, `#/blog`, `#/careers`, `#/about`, `#/contact`. Forms do not submit. No external resources.

## Verify
- The hero has no supporting paragraph; the form follows the H1 directly.
- The pinned panel shows the five steps in order with the dots tracking progress.
- STARTER shows "$260" "a month"; ENTERPRISE shows "Custom" "pricing".
- `#/about` and `#/contact` show the 404 view with no H1.
