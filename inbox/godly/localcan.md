---
title: Portlane — Shareable Links for Dev Servers
sourceUrl: https://www.localcan.com
siteType: SaaS
author: tole
tags: developer tools, tunneling, saas, landing page, webhooks
---

# Portlane — Shareable Links for Dev Servers

## Role

You are a senior front-end engineer building a faithful replica of a developer-tool marketing homepage. The product, Portlane, gives a dev server running on a private machine a stable public HTTPS address, plus a published snapshot that keeps serving after the laptop lid closes. Build one long, dense, confident landing page. Every name, person, company, price, quote, and link in this specification is invented; use the invented copy given here and never substitute real-world brands.

## Goal

Recreate the structure, rhythm, and visual character of the reference homepage: a warm stone-grey page with near-black ink, deep forest-green feature panels, a monospace flavour for technical labels, numbered feature chapters with live-feeling product mock panels, an animated routing diagram, a team panel, a long question-and-answer accordion, a sign-in product banner, a wall of short developer quotes, a closing call to action, and a large multi-column footer. The page should feel like a serious tool built by people who ship: compact type, hairline rules, small pills, terminal-flavoured details, and restrained motion that mostly loops inside the product mock-ups rather than decorating the page chrome.

## Rules

- One page only. No routing, no real accounts, no network calls, no form submission. Buttons and links are inert placeholders pointing at `#` or at `.example` addresses such as `hello@portlane.example`.
- All media are labelled placeholder boxes: grey or green rectangles with a centred caption naming what belongs there, for example `[Logo: Northwind]`, `[Avatar: M. Okafor]`, or `[Screenshot: request inspector]`. Never hot-link real images and never draw fake product screenshots with text baked in as an image.
- No consent banner, no cookie notice, no pop-up, no chat widget, no newsletter modal. Nothing overlays the page except the sticky header.
- Keep the palette to the measured colours in §1. Do not introduce extra hues for decoration; status colours inside mock panels stay within the green family plus ink and stone.
- Type is described by character only: a neutral grotesque sans for prose and headings, and a true monospace for addresses, commands, labels, and numbers. Do not name or load proprietary typefaces.
- Motion follows §8A exactly. Durations listed there are measured; anything marked "not recorded" must be implemented without an invented timing claim — either omit the effect or use a plain instant state change.
- Respect `prefers-reduced-motion`: looping diagram, feed, marquee, and pulse animations stop, and accordion height animation becomes instant.
- Invented copy only. People, companies, handles, prices, and quotes below are fictional; keep them fictional if you extend the page.

# Replica Specification

## §1 Palette and type

Measured colours, seven maximum, used as the whole palette:

- Warm stone page background `#e7e5e4` — the ground the whole page sits on, slightly warm rather than blue-grey.
- Near-black warm ink `#1c1917` — headings, body text, dark pills, and the footer-adjacent dark surfaces.
- Pale stone surface `#f5f5f4` — cards, mock-panel bodies, and raised rows sitting on the page ground.
- White card `#ffffff` — the brightest card faces and text on dark green.
- Deep forest green `#253f30` — the large feature and team panels.
- Board green `#2b5a43` — diagram board and secondary green surfaces inside panels.
- Soft signal green `#a7e68f` — live dots, lit nodes, success ticks, and small highlights on dark green.

Derived tints come from opacity of ink or white over these grounds, and hairline rules are ink at low opacity. Dark-mode styling exists in the reference through system colour-scheme variants — stone grounds invert toward near-black and ink toward pale stone — but the replica ships the light scheme as primary; a `prefers-color-scheme: dark` pass that swaps ground and ink while keeping the greens is a faithful extra, not a requirement.

Typography: a neutral grotesque sans carries everything, tight tracking on large headings, comfortable 1.5-ish line height on prose. Headings are semibold, sentence case, and large but not billboard-sized; the hero headline wraps across two lines with a hard break. A monospace companion face appears wherever the page speaks "machine": the install command, public addresses, request rows, numbered chapter markers, small uppercase eyebrow labels, and footer column headings. Eyebrows are tiny, uppercase, letter-spaced, and muted. Body copy is muted stone against the ground; headings are full ink. Links inside prose take a blue-leaning treatment in the reference, but in this replica keep links ink with an underline offset so the seven-colour budget holds.

Layout grammar: a centred column with generous side gutters on desktop, sections separated by hairline rules and large vertical padding, cards with modest corner radius and hairline borders rather than heavy shadows. Numbered chapters use a two-column split: sticky-feeling text on one side, a product mock panel on the other. Pills are fully rounded; primary buttons are ink-filled with pale text, secondary buttons are outlined.

## Announcement strip and header

A slim strip sits above the header: a small "Free preview" pill, then text announcing a companion sign-in product — "Portlane Gate: company sign-in for internal tools" — ending with an arrow glyph, the whole strip acting as one link. Below it, the sticky header carries the wordmark "Portlane™" at the left in semibold sans, centre-left navigation links "Docs", "Changelog", "Pricing", and right-aligned "Log In" as a plain link plus "Start Building" as a filled ink pill button. The header ground matches the page ground with a hairline bottom rule once scrolled; the exact scroll behaviour timing is not recorded, so keep the rule always present. On narrow screens the navigation collapses behind a menu button; the collapsed menu contents beyond the same links are not recorded.

## Hero

The hero opens with a monospace install-command chip — a pill or rounded rectangle reading `brew install portlane` with a copy affordance icon — placed above or beside the headline area. The headline, two lines with a hard break, reads: "Public links for developers, designers and agents." Under it, a two-sentence paragraph: "Put the server on your machine behind a stable public address to test webhook deliveries or share a preview without deploying. Publish a snapshot and reviewers keep commenting after you close the laptop." Two actions follow: a filled ink pill "Start building" and an outlined pill "Download". Beneath, a small muted line: "Free 14-day trial included. No credit card required." A "Trusted by the dev teams at" caption introduces a row of six to eight fictional company wordmarks as labelled placeholder boxes: Northwind, Helios Labs, Fernway, Cobalt Systems, Marlin Health, and Tessellate. The hero's lower half is occupied by the first numbered chapter's mock panel bleeding into view, so the page feels like product first, marketing second. No hero photograph, no gradient blob, no floating shapes.

## Numbered chapters 01–04

Four chapters, each marked with a two-digit monospace number, a heading, a short paragraph, and a working-feeling mock panel. Chapter text and panel alternate sides on desktop and stack on mobile.

Chapter 01, "Test webhooks and sign-in callbacks": copy explains pointing a payments provider, an identity provider, or a code host at a stable public address and watching every delivery land in an inspector, with replay of a failed request instead of re-triggering the provider. The panel is a request inspector: a header row with a pulsing live dot and a monospace address such as `https://fernway.portlane.example`, then a feed of request rows — method pill (POST, GET), path (`/hooks/payments`, `/auth/callback`, `/hooks/deploy`), status code, and a relative time. Rows cycle upward through the panel in a stepped loop and the newest row flashes briefly; see §8A for the measured feed, flash, and pulse timings. A selected row expands to show invented headers and a small JSON-ish body in monospace.

Chapter 02, "Share it without deploying": copy covers building with an AI coding assistant, running the result on a private machine, and sending a real HTTPS link with no commit, no build pipeline, and no hosting account. The panel shows a browser-chrome mock: address bar with the public link, a placeholder box labelled `[Preview: client site]`, and a share row with a copy button and an invented short link.

Chapter 03, "Share the link, get feedback.": copy describes publishing a snapshot so the same address serves a deployed copy, locking it with a password or secret link, and reviewers commenting directly on the page. The panel shows the snapshot page with two comment pins and a small comment thread card with invented names — "Priya Nair: hero spacing feels tight on tablet" and "Tomás Rivera: agreed, bumping it now" — plus a lock pill reading "Password protected".

Chapter 04, "Everything above, agents will do": the word "agents" in the heading carries a shifting holographic gradient treatment. Copy is one line: "Over an agent protocol or the command line, from your coding assistant or any agent." The panel is an agent console: a blinking block cursor, a typed prompt line, and four action buttons — "Create a public link", "Publish a snapshot", "Set a password", "Debug a failing webhook" — with a small "paused" indicator. Selecting an action expands a transcript block beneath it with invented tool-call lines in monospace; the expand and cursor-blink timings are in §8A.

## Beyond public links

A section headed "Not just public links" with three columns, each introduced by a small asterisk-like sparkle glyph. "Expose TCP services" — tunnel databases, shell boxes, and clusters; anything speaking TCP, not only HTTP. "Test on a real device" — open the build on an actual phone over HTTPS with no deploy and no certificate warnings. "Build agent tool servers" — hosted AI clients need a real public address and you need to see every payload they send; the product does both. Columns are text-only with hairline top rules, no icons beyond the glyph.

## How it works diagram

A large panel headed "How it works" containing an animated routing diagram on the board-green ground. Left side lists sources: "Visitors", "Webhooks", "API calls". Centre is a network node labelled "Portlane Network" with a checklist — Security, Access control, Abuse protection, Routing. Right side splits into two destinations: "Secure tunnel → App on your computer" and "Snapshot → Static copy, published". Animated packets travel along horizontal and vertical connector paths between nodes on a repeating cycle; the two destination nodes light up in alternation, one bright while the other dims, swapping halfway through each cycle. Under the diagram, a line reads "Framework-agnostic, and fully tested with:" followed by a row of eight framework placeholder boxes labelled `[Framework logo]`. Packet travel, gate swapping, and node lighting timings are measured in §8A; geometry is a grid of nodes and elbow connectors drawn with plain elements or inline SVG shapes, no images.

## Teams panel

A full-width deep forest-green panel. The heading mixes white and muted stone spans: "Built for Teams." in white, then "Flat per-seat billing. Roles and seat control. Team-level custom domains. Shared access policies. Single sign-on plus provisioning. Audit log. Founder-led support." in muted tone, all one flowing statement rather than a bullet list. A white pill button reads "Start a Team Trial", with the same trial line beneath in muted text: "Free 14-day trial included. No credit card required." The panel is otherwise empty — the confidence is the design.

## Frequently asked questions

A long accordion, roughly fourteen questions, hairline rules between rows, question in semibold sans, answer in muted prose, chevron or plus marker at the right. Only one answer open at a time is acceptable; the reference opens and closes with a measured height animation (§8A). Invented questions and answers, faithful in topic to the reference: whether AI agents will use the product (agent protocol with a tool set, read-only until changes are allowed, sensitive headers redacted); use without a subscription (free tier with one live link at a time, timed sessions, monthly traffic allowance); team pricing (flat per seat, no metered charges); what is stored and whether traffic stays private (inspector runs on your machine, only metadata kept, HTTPS throughout, optional password, secret link, or IP rules); difference between a live link and a snapshot; custom domains; whether domains stay with the team when someone leaves; use by non-command-line teammates (native app plus optional CLI, three desktop platforms); single sign-on and provisioning; roles and permissions (Owner, Admin, Member); how many members fit; adding and removing seats with prorated billing; one invoice per team; switching plans. Write each answer in two to four sentences of invented copy with invented numbers where numbers help, for example a 60-minute free session and 1 GB monthly allowance.

## Sign-in product banner

A banner card for the companion product: eyebrow "Portlane Gate — Preview", heading "Company sign-in for your team's internal tools", copy about putting a company identity provider in front of internal dashboards and automation tools, priced per app rather than per person, free during preview. Two links: "See Portlane Gate" and "See pricing". The card sits on a pale surface with a hairline border, visually quieter than the green teams panel.

## Developer quotes wall

Heading "What developers say." followed by a wall of short quote cards, each with an avatar placeholder box, an invented name, an invented handle such as `@marlowe_builds`, and one to three lines of praise. Twelve to sixteen cards, with the set repeated once so the wall drifts as a slow marquee track; the measured marquee timing is in §8A. Invented quotes in the same register: "Portlane is wonderful ❤️", "This tool is a must for any SaaS developer ✨", "Replaces my old tunnel setup and makes webhook testing a delight", "Assign a public link in one click; testing on my phone is trivial now", "Best purchase I made this week", "I tried the alternatives and this is the best by far". Keep emoji sparing, at most one per card.

## Closing call to action

A closing block echoing the teams panel: heading "Twelve seats. One bill." followed by a muted span "Flat per-seat pricing, no surprises, set up in a minute." Buttons "Start Free Trial" (filled) and "Download" (outlined), then the trial line once more. This is the last content before the footer.

## Footer

The footer opens with the wordmark "Portlane™" and the line "Develop your apps with public links and private domains", plus three social placeholder boxes. Link columns: Product (Download, Portlane Gate, Pricing, Changelog, Dashboard), Resources (Blog, Free webhook tester, AI code assistant, llms.txt), Legal (Terms, Privacy, Security, DPA), Documentation (Quick start, Installation, Public links, Custom domains, Private domains, Portlane Gate, CLI, AI agents, Troubleshooting), Alternatives (Tunnel A alternative, Tunnel B alternative, comparisons), and Webhooks (a list of invented provider categories — Payments, Code hosting, Commerce, Messaging, Chat, Identity, Database, and "All webhooks"). A bottom row carries "© 2023–2026 Portlane™. All rights reserved." and a right-aligned line "Like how Portlane works? We design and build products for founders." All footer links are inert `#` placeholders. Column headings are small monospace uppercase; links are small muted sans.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Rendered capture at desktop and mobile sizes confirmed the diagram packets, node lighting, gate swapping, holographic drift, cursor blink, agent expansion, marquee track, and the opacity, colour, and shadow transitions below with the durations shown; the inspector feed, row flash, live pulse, and accordion heights come from measured stylesheet values. Unobserved effects are marked "not recorded" and no duration is invented for them.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Page load / idle loop | Request-inspector feed rows | Stepped upward cycle through request rows, pausing between steps | 24000 ms linear, infinite |
| Idle loop | Newest inspector row highlight | Opacity flash from faint to transparent | 2000 ms ease-out, infinite |
| Idle loop | Inspector live dot | Opacity pulse between full and roughly one-third | 1600 ms ease-in-out, infinite |
| Idle loop | Agent console cursor | Block cursor blink, hard on/off steps | 1100 ms steps, infinite |
| Click on agent action button | Agent transcript block | Expands open with fade and row growth | 380 ms, cubic-bezier(0.22, 1, 0.36, 1) |
| Idle loop | "agents" heading word | Holographic gradient background-position drift, alternating direction | 7000 ms ease-in-out, infinite alternate |
| Idle loop | Diagram packets, horizontal paths | Packet travels connector path with fade in and out | 3000 ms linear, infinite |
| Idle loop | Diagram packets, vertical paths | Packet travels connector path with fade in and out | 3000 ms linear, infinite |
| Idle loop | Diagram gate layers | Two layers swap visibility at the halfway point of the full cycle | 18000 ms linear, infinite |
| Idle loop | Diagram destination node, live app | Brightens for its half of the cycle, dims for the rest | 18000 ms linear, infinite |
| Idle loop | Diagram destination node, snapshot | Brightens in opposition to the live-app node | 18000 ms linear, infinite |
| Idle loop | Quotes marquee track | Slow horizontal drift of the repeated card set | 60000 ms linear, infinite |
| Click on question row | FAQ answer panel | Height expands from zero to content height | 200 ms ease-out |
| Click on open question row | FAQ answer panel | Height collapses to zero | 200 ms ease-out |
| Click on accordion row (generic) | Accordion content | Height and opacity expand together | 200 ms ease-out, both fill |
| Hover on buttons and cards | Button shadow, opacity, background | Soft state change | 200 ms |
| Hover on links | Link colour | Colour shift | 150 ms |
| Hover on liftable cards | Card transform | Slight upward shift | 200 ms |
| Scroll into view | Section and panel entrances | Opacity fade-in | 700 ms ease-out |
| Page load | Hero entrance sequence | Staggered reveal of headline and actions | not recorded |
| Hover on quote cards | Quote card | Lift or shadow change | not recorded |

## Responsive

Two viewports were captured for this specification: desktop 1440×900 and mobile 390×844, and both rendered the full page with the diagram switching between horizontal packet paths on desktop and vertical packet paths on mobile. Breakpoints observed in the stylesheet cluster around 640 px, 768 px, 1024 px, 1280 px, and 1536 px, with an extra-small step near 375 px. Behaviour to implement: numbered chapters stack text above panel under roughly 1024 px; the three "beyond" columns stack under 768 px; the diagram reflows to a vertical source-to-destination flow on narrow screens with packets travelling vertical paths; the quotes marquee keeps drifting at both sizes with narrower cards on mobile; footer columns wrap into two, then one; the header navigation collapses behind a menu button on small screens; hero type scales down while keeping the two-line break on desktop and allowing natural wrap on mobile. Touch targets stay at least 40 px tall. Nothing horizontal-scrolls at 390 px wide.

## What does not exist

No pricing table on this page, no sign-up form, no login form, no search, no blog index, no documentation content, no changelog entries, no video, no carousel with controls, no chat widget, no consent banner, no pop-up, no toast system, no dark-mode toggle switch (scheme follows the operating system only), no language switcher, and no back-to-top button. The download, dashboard, docs, and pricing destinations are separate pages in the reference and are out of scope; their links here are inert.

## Build

Build a single static page with semantic landmarks: header, main with one section per chapter and block above, and footer. Use plain elements and inline SVG for the diagram connectors and sparkle glyphs; placeholder boxes are styled divs with centred captions. Implement the inspector feed, diagram packets, node lighting, cursor blink, gradient drift, marquee, and live pulse as CSS keyframe loops using the §8A durations; implement FAQ and agent-transcript expansion with a small script toggling classes so the measured height and expansion animations run. Keep the script minimal: accordion toggling, agent action selection, copy-button feedback with an instant label swap (timing not recorded), and the mobile menu toggle. No frameworks are required; if one is used, output must remain a single page with no network calls. All links point at `#` except contact-style links, which use `.example` addresses.

## Verify

Check at 1440×900 and 390×844: header, announcement strip, hero, four numbered chapters, three-column block, diagram panel, green teams panel, FAQ accordion, sign-in banner, quotes wall, closing call to action, and footer all present in order. Confirm the palette uses only the seven §1 colours plus opacity derivatives. Confirm every §8A loop runs at its measured duration and that reduced-motion stops the loops. Open and close two FAQ rows and one agent action; confirm height animation rather than instant jumps. Confirm no consent banner, pop-up, or chat widget appears, no real brand names appear anywhere, all media are labelled placeholders, and the page makes no network requests beyond its own assets.
