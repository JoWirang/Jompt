---
title: Verdant Compute Platform
sourceUrl: https://modal.com/
siteType: SaaS / Dashboard
author: tole
tags: dark, ai-infrastructure, lime-green, monospace, marquee
---
# Verdant Compute Platform

## Role
You are a front-end builder recreating a single long-form marketing homepage for a fictional cloud platform that runs production AI workloads. Build one self-contained page with a slim announcement bar, a sticky navigation bar with two dropdown menus, a dark hero with four large product tiles, a scrolling customer-logo strip, a tabbed workload explorer with a code panel, infrastructure and global-capacity sections with a dotted world-map placeholder, a production-readiness section built from small product-UI mock panels (audit log, security, observability chart, usage billing), customer quotes, three update cards, a closing call to action, and a multi-column footer. The visual language is technical and precise: near-black and pale sage surfaces, hairline borders, small monospace labels, a bright lime accent, glyph-like geometric marks, and dense but orderly grids.

## Goal
Reproduce the layout, hierarchy, spacing rhythm, interaction states, and motion of the reference homepage while replacing every brand name, product name, model name, customer, person, number, price, and sentence with the invented equivalents in this specification. A visitor should understand, in order: what the platform runs, its four product areas, that established teams use it, how each workload type works in a tabbed explorer, the underlying primitives and storage, where capacity lives, why it is production-ready, what customers say, what is new, and how to start. This is a marketing gateway, not the product itself: there is no working console, no real sign-in form, no checkout, and no live data anywhere on the page.

## Rules
- Use only the fictional brand, product names, model names, customers, people, figures, and copy supplied here. Do not copy any real brand, company, model, or product name into the build.
- Every link is a placeholder pointing at an invented `.example` address, for example `https://verdant-compute.example/pricing`. Email-style addresses, if needed, use the same invented domain, for example `ops@verdant-compute.example`.
- All photography, logos, maps, charts, and product screenshots are labelled placeholder boxes: a flat rectangle with a hairline edge and a small monospace caption inside it naming what would live there, such as `[Placeholder: customer logo]` or `[Placeholder: dotted world map]`. Code panels, the audit-log table, and the usage figures are typeset text, because their content is the point.
- Do not build any cookie banner, consent dialog, chat widget, toast notification, or newsletter popup, even as decoration. Navigation dropdowns and the workload tabs are the only overlay-style interactions.
- Keep the palette to the seven measured hex values in §1. No gradients except a soft lime glow behind hero glyphs and a fade mask at the edges of the logo strip.
- Corners are small and technical: 3–10 px radii on cards and panels, fully rounded pills only for small status chips and the primary buttons where specified. No drop shadows heavier than a faint hairline lift on hover.
- Motion timings must match the Motion Table exactly where a duration is given. Where the table says "not recorded", use an instant state change or a plainly labelled approximation of your own, but never present an invented timing as measured fact in comments or captions.
- Respect `prefers-reduced-motion`: stop the logo marquee, glyph flashing, glow pulsing, swaying marks, blinking cursor, and carousel progress, and show all content statically.
- Refer to hardware generically as "accelerators"; do not name real vendors, cloud providers, frameworks, or model families.

# Replica Specification

## §1 Palette and type
Measured palette, and the only hex values permitted in the build:
- Near-black page and hero background: `#181818`
- Raised dark panel background: `#232323`
- Bright lime accent (glyphs, highlights, primary call to action on dark): `#7fee64`
- Deeper green accent (links and accents on light surfaces): `#09af58`
- Pale sage light-section background: `#e9ede8`
- Near-white light panel background: `#fcfdfc`
- Mid grey for secondary text, hairlines on dark, and placeholder captions: `#a3a3a3`
All other colours are tints or transparencies of these seven: white text on dark is the near-white at full strength, muted dark-section text is the mid grey, hairlines are the mid grey at roughly 10–20 percent opacity, and light-section body text is the near-black at roughly 70 percent opacity. Syntax colours inside code panels are limited to the lime, the deeper green, the mid grey, and near-white.

Type is set in two voices. Headings and body use a clean, neutral grotesque sans with tight letter-spacing on large sizes, regular weight for headlines rather than bold, and a slightly condensed feel. Labels, eyebrows, code, table cells, region names, and figure captions use a plain monospace with a technical, typewriter character. Indicative sizes measured from the stylesheet scale: hero headline around 60 px (3.75 rem) with line-height 1.0, section headlines 36–48 px, card titles 20–24 px, body 15–16 px, small body 14 px, monospace labels 12–13 px, and table text 13 px. Eyebrows are monospace, uppercase or sentence case with wide tracking, often preceded by a small geometric glyph. Buttons are 14–15 px sans, medium weight.

Layout rhythm: a centred content column with generous side gutters, sections separated by hairline rules and large vertical padding, and grids that align to visible hairline dividers rather than floating cards. Breakpoints measured in the stylesheet cluster around 640 px, 768 px, 840 px (52.5 rem), 1024 px, 1200 px (75 rem), and 1536 px; the navigation collapses below the tablet range and multi-column grids stack to one column on small screens.

## Announcement bar and navigation
A slim full-width bar sits above the navigation on the near-black background, separated by a hairline. Centred or left-aligned small text announces a fictional model release: "Aurora-9 is now available on Model Gateways: frontier-class intelligence at a fraction of the cost." followed by a "Learn more" link with a small arrow, pointing at `https://verdant-compute.example/models/aurora-9`. The bar is one line on desktop and wraps to two lines on mobile; it does not dismiss.

Below it, a sticky navigation bar on the same near-black background with a bottom hairline. Left: a geometric glyph mark (a small cluster of squares or a stylised leaf-grid, drawn as inline SVG shapes or a labelled placeholder) beside the wordmark "Verdant" in the grotesque sans. Centre-left: two dropdown triggers labelled "Product" and "Resources", each with a small chevron, then plain links "Customers", "Pricing", and "Docs". Right: a quiet "Log in" link and a lime "Sign up" button with near-black text. All links point at `.example` addresses.

The Product dropdown is a wide dark panel with hairline border and 10 px radius, organised in columns. The first column lists four products, each with a small glyph, a title, and a one-line description: "Serving — Run language, image, video, and audio models, from real-time to batch"; "Isolated Workspaces — Sealed environments for coding agents, rollouts, and untrusted code"; "Training Runs — Fine-tune and evaluate models on hardware that starts in seconds"; "Model Gateways — Access open-weight models through one production endpoint". A second column headed "Featured models" lists four fictional model names (Aurora-9, Kestrel 3.1, Halcyon 5.4, Bramble 4.1) with a "See all models" link. The Resources dropdown has three groups: "Tools" (Accelerator Glossary, Verdant-Bench, Model Engine Advisor, each with a one-line description), "Resources" (Blog, Changelog, Startup Credits, Partners, Community), and "Company" (About, Careers, Events), plus a featured article card at the edge: "Scaling to a million concurrent workspaces in seconds — Engineering", shown as a labelled placeholder panel. Dropdowns open on hover or click on desktop and close when the pointer leaves or Escape is pressed; their fade timing is in the Motion Table.

On mobile the centre links collapse behind a menu button showing the same links stacked, with Log in and Sign up at the bottom.

## Hero
The hero is a dark, near-black section. A large headline in regular-weight grotesque, two lines, reads "Compute blocks for production AI" with the second line optionally carrying a subtle pulsing highlight word (see Motion Table). Beneath it, one sentence of muted body text: "Cloud infrastructure for teams that train models, build agents, and serve AI applications at scale." Two buttons follow: a lime primary "Get started" with near-black text, and an outlined secondary "Contact us" with near-white text and a hairline border. Both are pill-shaped or small-radius rectangles consistent with the navigation button; hover states shift background and border colour.

Below the buttons, a four-tile product grid spans the content width, divided by hairlines, each tile a dark panel with a large geometric glyph mark at its centre, a product title, and a short description with key words set in near-white and connective words in mid grey. The tiles are: "Serving — Serve language, image, video, and audio models, from real-time to batch"; "Isolated Workspaces — Sealed environments for coding agents, rollouts, and untrusted code"; "Model Gateways — Access the latest open-weight models, optimised for production performance and security"; "Training Runs — Fine-tune, run reinforcement learning, and evaluate models on hardware that starts in seconds". Each tile is a link to its `.example` product page. The glyph marks flash in a staggered sequence (each tile offset by a phase delay) and sit over a soft lime glow; on hover a tile's border brightens, its glyph stops flashing and stays lit, and a small arrow appears. Tile focus transitions are measured in the Motion Table.

Under the tiles, a trust strip: a small monospace label "Trusted by the world's leading AI teams" and a horizontally scrolling marquee of customer wordmarks, each a labelled placeholder box of equal height, fading out at both edges through a gradient mask. The marquee loops seamlessly, pauses on hover, and its measured duration is in the Motion Table. On small screens the strip may show fewer logos without the edge fade.

## Workload explorer
A light sage section opens with a large headline: "Container infrastructure that won't box you in". Below it, a row of four tab triggers with small glyphs: "Serving", "Workspaces", "Training", "Functions". Selecting a tab swaps the panel beneath; the active tab is marked with a darker underline or filled chip and near-black text, inactive tabs are muted. An automatic advance with a thin progress bar under the active tab is part of the design; the progress timing is measured in the Motion Table, and manual selection resets it.

Each panel has the same anatomy: a headline, one supporting sentence, a dark code panel on one side showing a short fictional Python-style snippet with a blinking block cursor and a highlighted line that pulses when a simulated "run" is triggered, three sub-feature rows (title plus one sentence each), and a "Learn more" link. The four panels are:

1. Serving — headline "Accelerating inference from endpoint to engine"; sentence "Build, serve, and scale inference apps however your workload demands." Sub-features: "Serverless model gateways — Compatible endpoints built for out-of-the-box performance."; "Deploy dedicated serving — Tune endpoints for the shape of your traffic on isolated, autoscaling compute."; "Serve custom stacks — Bring your entire serving stack; Verdant handles the infrastructure." A side list headed "Frontier model gateways" names Aurora-9, Kestrel 3.1, Halcyon 5.4, Bramble 4.1, and Halcyon 5.3, with a "See all models" link.
2. Workspaces — headline "Computers for agents"; sentence "From long-running rollouts to interactive coding agents, Verdant Workspaces are secure, flexible, and built to scale." Sub-features: "Built for scale — Create over a million workspaces in under a minute, and run up to a million concurrently."; "Active-resource pricing — Skip reserving CPU and memory: burst to your peak and pay only for what you use."; "Consistently fast — Sub-second starts on large custom images and at high concurrency."
3. Training — headline "Reinforcement learning and research at scale"; sentence "From single-device fine-tuning to multi-node runs, Verdant handles capacity and cluster management." Sub-features: "Fine-tune on any framework — Reinforcement learning, supervised fine-tuning, adapters, and full fine-tunes with instant access to the resources you need."; "Battle-tested open-source infra — Designed to work out of the box with popular open-source frameworks."; "Elastic single or multi-node — Autoscaling, near-instant access to single and multi-node accelerator capacity."
4. Functions — headline "Build complex, compute-heavy applications."; sentence "Cloud compute that feels like local development. Scale any arbitrary code, any time you need it." Sub-features: "Massively parallel compute — Fan out over thousands of accelerators, fully parallel, no job orchestration to manage."; "Async batch jobs — Spawn asynchronous batch processing and long-running work in the background."; "API gateways — Turn any function into an HTTPS endpoint that scales with traffic and idles at zero."

Code snippets are invented, six to ten lines each, using fictional decorators such as `@verdant.function()` and fictional image and hardware arguments; never reproduce real API names beyond generic Python. The code panel header shows a small filename such as `serve.py` and a status chip reading "Live" with a lime dot.

## Infrastructure primitives
A section headed "Infrastructure reimagined for the demands of AI workloads" with a "Learn more" link at the headline's side. Two large feature blocks follow, each with a labelled placeholder visual, a title, and two sentences. First: "Powerful primitives for end-to-end systems — Functions for serverless compute, Workspaces for running untrusted code, and Servers for low-latency model serving, plus tools for state and networking." Second: "CDN-style storage for models, weights, and more — A distributed filesystem for loading container images, model weights, and datasets at full bandwidth, everywhere your functions run." A third block, "Fast container scheduling and startup", explains that the platform runs a custom container runtime and image system built for large images and accelerator scheduling. Blocks alternate visual-left and visual-right on desktop and stack on mobile; visuals are placeholder panels with monospace captions such as `[Placeholder: primitives diagram]`, `[Placeholder: storage flow diagram]`, and `[Placeholder: container startup timeline]`.

## Global capacity
A dark section headed "Capacity that scales with your ambition" with a "Learn more" link. The centrepiece is a wide dotted world-map placeholder panel with small lime markers and a caption `[Placeholder: dotted world map with region markers]`. Around or beneath it, a monospace list of fictional region labels in columns: "US West, US Central, US East, US South, EU West, EU North, EU South, Asia Pacific Northeast, Asia Pacific Southeast, Asia Pacific South, Asia Pacific Melbourne, Japan, Australia, United Kingdom, Canada, Middle East, South America, Africa, Mexico". These are generic geographic labels, presented as plain text rows with hairline dividers.

Four feature cards in a hairline grid follow: "Globally distributed capacity — Infrastructure spanning 20+ clouds. Verdant routes your workload to the right hardware, in the right region, automatically."; "True, on-demand autoscaling — Burst to thousands of accelerator and CPU resources at peak traffic, then back to zero when you're done. Only pay for what you use."; "Any accelerator, any time — Access the right resource for your workload in seconds without quota requests or long lead times."; "Automated fleet health — Every node runs continuous passive and active health checks. Bad hardware is drained and replaced before it touches your workload."

## Production readiness
A light section headed "Production-ready from day one" with the sentence "Everything you need to build and run AI workloads in production, from writing code to accessing compute, scaling across thousands of accelerators, and monitoring everything along the way." Four blocks, each pairing a small product-UI mock panel with a title and paragraph:

1. Audit log panel: a near-white panel with a filter field placeholder reading "Filter by action, actor, IP address…", a heading "Audit Logs", column labels "Action / Actor / Targets", and four monospace rows with timestamps and fictional entries, for example "Sep 10, 13:54:49 — workspace.create — verdant-bot — bot@verdant-compute.example — workspace-7f2a", "Sep 10, 13:54:32 — workspace.terminate — deploy-bot — deploy@verdant-compute.example — workspace-3c91", "Sep 10, 13:54:32 — image.push — ci-runner — ci@verdant-compute.example — image-84bd", and "Sep 10, 13:54:32 — volume.delete — verdant-bot — system@verdant-compute.example — volume-19ac". Beside it: "Security and compliance for enterprise teams — Workload isolation by design, configurable network and endpoint access, granular role-based access control, audit logs, and data residency controls. Independently audited and healthcare-ready."
2. Observability panel: a dark panel with a "Containers" heading, a "Live" chip, a "Total" label, and a placeholder line chart captioned `[Placeholder: live container count chart]`, plus a time label such as "05:17am" and a count such as "108". Beside it: "Out-of-the-box observability — Comprehensive logs and metrics for every function and workspace, down to the container. Export to any telemetry provider."
3. Usage panel: figures in large grotesque numerals — "94%" labelled "Accelerator Utilisation", "Live Usage", and a hardware label such as "H-class accelerators" — over a placeholder bar chart. Beside it: "Maximum accelerator utilisation, billed by the second — Hardware when you need it, without quotas or reservations. You pay only while your code runs, with granular cost and usage controls built in."

## Customers
A section headed simply "Customers" on a light background, presenting four quotes in a two-by-two grid or a horizontally stepping carousel; if a carousel is used, its progress timing follows the Motion Table and manual stepping is available. Each quote is set in large grotesque type with the speaker's name and role beneath, and a placeholder logo box above. Invented quotes and people:

- "We have to ship quickly and securely. Our AI platform supports teams across the company building internal tools and customer-facing apps, with serving, workspaces for agents, and compute for custom code. Verdant is a big part of how we get those apps from experiment to production." — Mara Ellison, Co-founder, Northwind Delivery.
- "Verdant powers both our reinforcement learning infrastructure and production serving. Millions of workspaces on one end, real-time serving on the other." — Theo Lindqvist, CEO, Fieldstone Labs.
- "Verdant served a trillion tokens for us within three days of launch. Their team was proactive and responsive as we scaled to meet unprecedented demand, and we could stay focused on shipping instead of managing infrastructure." — June Okafor, Co-founder and CTO, Brightpath AI.
- "It would have been really hard to build our product without Verdant. A lot of the complexity is hidden behind just being able to spin up workspaces very quickly with a lot of services and data, and effectively have an unlimited number of them at any given time." — Rafael Mendes, Head of Applied AI, Copperline.

## Latest updates
A section headed "Latest updates" with three article cards in a row, each a labelled placeholder image panel, a title, a two-sentence summary, and a monospace category label, all linking to `.example` article addresses:

1. "Verdant-Bench: measuring coding agent performance on production cloud workloads" — "Verdant-Bench is an open-source benchmark that measures how well AI coding agents build, deploy, and operate production cloud workloads on Verdant." — Research.
2. "How agent harnesses shape behaviour in open-weight models" — "We tested how agent harnesses and post-training change the way open-weight models answer sensitive questions." — Research.
3. "How a simulation team runs fast, isolated physics workloads at scale on Verdant" — "Free-energy-style simulations run on Verdant, scaling across mixed hardware with highly variable demand." — Customer Stories.

Cards lift slightly on hover; timings are in the Motion Table.

## Closing call to action and footer
A dark closing section with a very large headline across three lines: "Ship / your first app / in minutes", the same Get started and Contact us buttons as the hero, and a small monospace note "€30 / month free compute" — an invented figure in an invented currency presentation; keep it as plain text, not a pricing table. A large glyph mark or a field of small glyphs with the flashing treatment may sit behind or beside the headline.

The footer is near-black with hairline dividers and five link columns. "Product": Serving, Workspaces, Training, Model Gateways, Batch, Verdant Platform. "Solutions": Model Serving, Coding Agents, Image + Video Serving, Audio Transcription, Life Sciences, View all examples. "Resources": Documentation, Pricing, Blog, Changelog, Community, Model Library. "Tools": Accelerator Glossary, Verdant-Bench, Model Engine Advisor, Serverless Accelerator Calculator. "Company": About, Careers, Events. Below the columns, a bottom row with the glyph mark, "Privacy Policy" and "Terms & Conditions" links, and the line "© Verdant 2026". All footer links point at `.example` addresses. The footer stacks to two columns, then one, on small screens.

## §8A Motion Table
Evidence priority: rendered capture events first, then measured stylesheet values, then script literals, then visual impression. Durations below are measured stylesheet values unless a row says otherwise. Anything not observed is marked "not recorded" and must not be presented as measured.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load / ambient | Customer logo strip (desktop) | Marquee translating to -100% and looping seamlessly; pauses on hover | 120000 ms rendered | linear, infinite; stylesheet default is 90000 ms but the rendered duration overrides it, so build 120000 ms |
| Ambient | Logo ticker variant (mobile) | Translate to -50% loop | 16775 ms rendered | linear, infinite; stylesheet variable default is 20000 ms, rendered mobile duration is 16775 ms |
| Ambient | Hero tile glyph marks | Opacity flash: 0, rising to 1 at 12 percent, back to 0; staggered by a negative phase delay per tile | 1800 ms | ease-out, infinite; delay = phase × -1800 ms |
| Ambient | Lime glow behind glyphs | Opacity pulse between 0.3 and 0.85 | 3200 ms | ease-in-out, infinite |
| Ambient | Small swaying marks | Rotate to -2.4 degrees at midpoint and back | 2000 ms | cubic-bezier(.45, 0, .55, 1), infinite |
| Ambient | Highlighted headline words | Opacity pulse per word: hidden, visible through the middle of the cycle, hidden again | about 2750–3260 ms rendered per word | Stylesheet nominal 3000 ms with per-word variation in rendered evidence; cubic-bezier(.65, 0, .35, 1) per keyframe segment, infinite |
| Ambient | Code panel cursor | Blink, opacity to 0 at midpoint | 1000 ms | step-end, infinite |
| Simulated run | Code panel highlight line | Opacity pulse peaking at 0.05 at 45 percent; terminal press uses the same timing | 560 ms | cubic-bezier(.4, 0, .2, 1) |
| Tab auto-advance | Workload tab progress bar | Horizontal scale from 0 to full | 5000 ms | linear, forwards |
| Dropdown / dialog open | Navigation dropdown panel | Fade in while translating up 12 px and scaling from 0.98 | 300 ms | cubic-bezier(.165, .84, .44, 1) |
| Dropdown / dialog close | Navigation dropdown panel | Fade out | 200 ms | ease-in, forwards |
| Panel swap | Workload tab panel, quote panel | Fade in | 300 ms | cubic-bezier(.165, .84, .44, 1) |
| Panel swap out | Workload tab panel | Fade out | 200 ms | ease-in, forwards |
| Page load | Wordmark sweep | Logo sweep reveal, both fill mode | 950 ms | cubic-bezier(.42, .06, .4, .98) |
| Ambient | Caption chevron | Nudge loop | 1600 ms | ease-in-out, infinite |
| Hover | Links, buttons, tiles (opacity) | Opacity transition | 200 ms | ease |
| Hover | Buttons (background, border) | Background and border colour transition | 150 ms | ease |
| Press | Buttons | Transform press | 160 ms | cubic-bezier(.2, .7, .3, 1) |
| Hover / focus | Hero tiles | Focus ring transition 200 ms; scene scale transition 260 ms | 200 ms / 260 ms | ease-out / cubic-bezier(.165, .84, .44, 1) |
| Hover | Cards and panels | Opacity, scale, and filter transition | 250 ms | cubic-bezier(.165, .84, .44, 1) |
| Hover | Article cards | Transform and opacity | 400 ms | measured stylesheet transition |
| Scroll reveal | Section shapes | Reveal with backwards fill | 200 ms rendered | ease-out |
| Scroll reveal | Caption and label rows | Opacity reveal, both fill mode | 900 ms rendered | WAAPI evidence; easing reported linear at effect level |
| Scroll reveal | Diagram shapes (rect/path) | Shape draw reveal, both fill mode | 2400 ms rendered | WAAPI evidence; easing reported linear at effect level |
| Scroll | Parallax or scroll-linked hero motion | Not established from measured evidence | not recorded | Do not invent; static or labelled approximation only |
| Mobile menu | Stacked navigation panel | No separately measured timing | not recorded | Use dialog fade as labelled approximation or instant toggle |

Reduced-motion rules in the stylesheet disable the flashing glyphs and transitions; the build must honour `prefers-reduced-motion` for every ambient loop above.

## Responsive
Desktop capture evidence covers a 1440×900 viewport and mobile evidence a 390×844 viewport; intermediate widths are inferred from stylesheet breakpoints, not separately rendered, and should be treated as such. Measured breakpoints cluster at 640 px, 768 px, 840 px, 1024 px, 1200 px, and 1536 px. Above roughly 1024 px: full navigation with dropdowns, four hero tiles in a row, workload panel with code beside text, four capacity cards in a row, two-by-two customer quotes, three update cards, five footer columns. Between 640 px and 1024 px: hero tiles two by two, capacity cards two by two, update cards stack or scroll, footer three columns. Below 640 px: navigation collapses to a menu button, hero headline scales down, tiles stack one per row (or two compact columns), tabs scroll horizontally, code panel below text, region list two columns, audit table scrolls horizontally inside its panel, quotes and cards stack, footer one to two columns. The logo marquee keeps looping at all widths with a narrower edge fade on small screens. Touch targets for tabs, buttons, and footer links stay at least 40 px tall.

## What does not exist
- No working console, dashboard, or account area; Log in and Sign up are placeholder links only.
- No pricing table, calculator with real inputs, cart, or checkout; the only figure is the invented free-compute note in the closing section.
- No real model catalogue, search, or filtering; model names are static invented text.
- No live metrics: the observability chart, usage figures, audit rows, and region list are static mock content.
- No blog, changelog, documentation, or article pages; update cards link to `.example` placeholders.
- No contact form, newsletter signup, chat widget, or support portal.
- No cookie or consent banner of any kind.
- No video, audio, or photographic imagery; every visual is a labelled placeholder box or typeset mock UI.
- No dark/light theme toggle; dark and light sections are fixed by design.
- No language switcher and no currency switcher.

## Build
Build a single self-contained page (one HTML file with embedded CSS and a small amount of JavaScript for dropdowns, tabs with auto-advance progress, the logo marquee, and reduced-motion handling). Use semantic landmarks: header for announcement and navigation, main with one section per specification heading, footer for the link columns. Draw glyph marks as inline SVG geometric shapes; every other visual is a labelled placeholder box with a monospace caption. Keep all copy, names, and figures exactly as invented in this specification, all links on `.example` addresses, and all hex values within the seven measured values in §1. Implement the Motion Table timings literally, including the staggered glyph flash, the 120-second desktop logo marquee (16775 ms mobile ticker), the five-second tab progress, and the 300/200 ms dropdown fades. Ensure keyboard access: dropdown triggers and tabs are buttons with visible focus rings, Escape closes dropdowns, and tab panels are reachable without a pointer.

## Verify
- Header, title, and fictional brand are consistent; no real brand, company, model, customer, or product name appears anywhere in the build.
- Every link and email-style address uses an invented `.example` domain; no real domain is referenced.
- Hex audit: only the seven §1 values appear, plus their transparencies.
- Motion audit: desktop marquee 120000 ms linear, mobile ticker 16775 ms, glyph flash 1800 ms staggered, glow 3200 ms, sway 2000 ms, headline pulse 3000 ms, cursor blink 1000 ms step-end, tab progress 5000 ms linear, dropdown in 300 ms and out 200 ms, hover opacity 200 ms, button press 160 ms; rows marked "not recorded" carry no invented measured claim.
- Responsive audit at 1440×900 and 390×844: no horizontal page scroll, tiles and cards stack as specified, audit table scrolls only inside its panel, navigation collapses below the tablet range.
- Reduced-motion audit: with `prefers-reduced-motion` emulated, all ambient loops stop and all content remains visible.
- Placeholder audit: every logo, map, chart, and article image is a labelled placeholder box; no external image is loaded.
- Accessibility audit: focus rings visible on all interactive elements, dropdowns and tabs operable by keyboard, colour contrast of body text on both dark and light sections passes WCAG AA.
