# OrbitDesk Group — Product-Development SaaS Landing (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds a dark, precise SaaS marketing site exactly as observed: verbatim copy, recorded end states, no invented motion or content.

## Goal
Build a 1:1 replica of the OrbitDesk landing site (orbitdeskgroup.example), a fictional issue-tracking and product-development tool, as it stood live on 22–23 Nov 2026 (the gallery entry curated an older release; follow the current live site). One self-contained `index.html` with hash views: Home (`#/`), plus skeleton views Pricing (`#/pricing`), Customers (`#/customers`) and Changelog (`#/changelog`) that share the header and footer and say their content was not recorded. The logged-in app is not built.

## Rules
- Copy text verbatim, including truncations: "Reduce latency in autonomy st…", "OrbitDesk App 1.6881... ⋅ Jun 25". Keep numbers exactly: "Cycle 144", "Worked for 10 sec", "2min ago", "ENG-2076" etc.
- The hero has CTA buttons "Get started" / "Talk to sales" (verified live 23 Nov 2026; an older note saying there were none is contradicted). The hero subhead line is not recorded — mark it, do not invent it.
- Do not add sections, pages, forms, popups, cookie banners, newsletters, eyebrows, marquees or arrows. Do not build product pages (Intake, Plan, AI, Build), About, Now or Contact — nav links to them point to `#`.
- Feature chapters are static sections with recorded content, not working tabs. The agent panel shows only its recorded end state "Worked for 10 sec" (no typing animation was observed). "Record video clip" / "Record audio clip" are labels inside a UI mockup, not players. The "Theme" control (set to "OrbitDesk") lives only inside the Build code-diff demo — it is not a site theme toggle.
- Keep the source's accessibility flaws visually as they are (duplicated h1, broken heading order, low-contrast grey text); do not "fix" them.
- Colours and fonts are third-party reported, not observed: canvas near-black `#08090a`; panels `#0f1011`, `#141516`, `#18191a`; hairlines `#1c1d1e` / `#23252a`; headline `#f7f8f8`; secondary `#d0d6e0`; muted `#8a8f98`; quiet `#62666d`; indigo accent `#5e6ad2` (brand mark, focus ring, rare highlight); light CTA pill `#e5e5e6` with `#08090a` text. Saturated colour appears only inside product screenshots and on two light quote cards (pale blue + acid yellow). Geometric sans throughout — headline 64px/64px, weight 510, letter-spacing −0.022em; section headline 40/44px; body 16/24px; labels 13px; a mono face for code and small labels ("Fig", dates). Use generic font stacks; do not make headlines extra-bold.
- Copyrighted product screenshots are rebuilt as UI mockups from the recorded text, with gradient stand-ins.
- Desktop only observed; tablet and mobile are unverified.

---

# Replica Specification

## §1 Identity
OrbitDesk — "The product development system for teams and agents". Company landing page; dark by default, no site-wide light/dark toggle, English only.

## §2 Header
Left: OrbitDesk logo. Centre: "Product" (dropdown), "Resources" (dropdown), "Customers", "Pricing", "Now", "Contact". Right: "Log in" + light pill "Sign up".
- Product dropdown (observed live by click): a wide dark panel opens under the nav listing Agent, Plan, Build, Customer Requests, Insights, Integrations, Mobile apps, OrbitDesk for Startups, OrbitDesk for Security, Enterprise, Changelog, Roadmap, Pricing, with a "Bring your own key" strip below; clicking "Product" again closes it. (An older capture listed Intake, Plan, AI, Build, Integrations, Changelog, Security, Mobile.)
- Resources dropdown: About, Careers, Docs, Developers, Switch, For enterprise, For startups, Download.

## §3 Hero
"Plan and build products with precision" — [subhead not recorded] — "Get started" / "Talk to sales".
Product window mockup (dark framed panel, rounded corners, soft glow behind):
- Issue heading "Faster app launch"; copy "Render UI before `vehicle_state` sync when minimum required state is present, instead of blocking on full refresh during iOS startup."
- Activity: "OrbitDesk created the issue via Huddle on behalf of Kai · 2min ago" / "Triage Intelligence added the labels Performance and iOS · 2min ago" / "OrbitDesk moved from Todo to In Progress · just now".
- Properties: "Reviews", "Revert", "Properties", "In Progress", "Medium", "Cycle 144", "Labels", "Releases", "OrbitDesk App 1.6881... ⋅ Jun 25"; labels "Record video clip" / "Record audio clip".
- Live capture also showed issue ENG-426 "Upgrade to Atlas Model 5.5", comment "anders 6:26 AM", composer "@orbitdeskgroup create issues and assign to me", and a floating card "OrbitDesk Atlas 5.5" bottom right.

## §4 Logo strip
"Powering the companies building the future" — Open Lattice, Coin Pouch, Rampart, Rekit, Vertex Cloud, Scalar, Boomline, n9x (text wordmarks, static). A later live capture labelled the row "Powering the world's best product teams" with Rampart, Open Lattice, Rekit, Caret, Vertex Cloud, Scalar, Coinyard, Coin Pouch, Quicksilver, Substrate — the row may rotate.

## §5 Statement
"A new species of product tool. Purpose-built for modern teams with AI workflows at its core, OrbitDesk sets a new standard for planning and building products."

## §6 Three principles
"Fig 0.1" — "Purpose-built" — "OrbitDesk is shaped by the practices and principles of world-class product teams."
"Fig 0.2" — "Powered by agents" — "Designed for workflows shared by humans and agents. From drafting PRDs to pushing PRs."
"Fig 0.3" — "Designed for speed" — "Reduces noise and restores momentum to help teams ship with high velocity and focus."

## §7 Feature chapters (intake, planning, AI and automations, build and review)
Short title left, paragraph right, above a cropped UI mockup fading at its edges. Recorded content:
- Huddle thread: "Anyone else noticing the iOS app feels slow to open if you haven't used it in a bit?" / "Yea, we're still blocking initial render on a full vehicle_state sync every time…" / "@orbitdeskgroup create issues and assign to me". A "OrbitDesk Agent +" button opens a "TECH SPECS" drawer from the right (~35% width, page dims behind) with heading "OrbitDesk Agent", a blueprint image and an Integrations table.
- Issue list: "ENG-2076 Reduce ETA jitter", "ENG-2108 Handle GPS dropouts gracefully", "ENG-2143 Optimize map tile loading on initial app open", "ENG-2187 Prevent duplicate ride requests on poor networks", "ENG-2254 Reduce unnecessary map re-rendering on home screen", "ENG-2291 Clean up deprecated APIs used by the rider app", "ENG-2327 Speed up CI pipelines for mobile builds", "ENG-2358 Reduce flakiness in mobile UI tests".
- Code diffs: "Upgrade to Atlas Model 5.5", "Optimize load times", "Reduce latency in autonomy st…".
- Agent panel end state: "Worked for 10 sec".
- Build code-diff demo with a "Theme" control set to "OrbitDesk".

## §8 Changelog, quotes, remaining sections
"Changelog" (entries not recorded). Two light quote cards, pale blue and acid yellow (quote text not recorded). "Made for modern product teams", Startups, Enterprise, a 14-day free-trial CTA (copy not recorded). Closing "Built for the future. Available today." (third-party reported). The relative order of these sections is a synthesis.

## §9 Footer
Five columns, no column headings, no copyright line (none recorded): Asks, Agents, Cloud Coding Agent, Customer Requests, Insights, Reviews, About, Careers, Method, Quality, Brand, Switch, Download, Documentation, Developers, Enterprise, Startups, Status, Legal, Community, Privacy, Terms, Other Policies; socials X, YouTube, CodeHub, LinkedIn.

## §10 Skeleton views
Pricing, Customers and Changelog: shared header/footer, H1 with the page name and the marker "[Content of this page was not recorded]".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Hero renders after ~6 s of black below the nav | load | verified (cause unclear) — build a short fade-in |
| 2 | Hero app screenshot parallax (moves slower than the page) | scroll | verified |
| 3 | Product dropdown panel opens/closes | click | verified |
| 4 | "TECH SPECS" drawer slides in from the right, page dims | click "OrbitDesk Agent +" | verified |
| 5 | Hero mockup static for 5 s (no typing, no cursor) | auto | verified |
| 6 | Logo row static | load / scroll | verified |
| 7 | Agent panel typing, code-diff reveal, h1 text animation | auto / scroll | unverified claims — not built |
| 8 | "Theme" control, header on scroll, hover states | click / scroll / hover | not observed |

## Responsive
Desktop only. Below 800px the nav collapses to Log in / Sign up, grids stack, mockups may bleed off the right edge without horizontal scroll.

## What Does Not Exist
No price signals above the fold, no video, audio, map, 3D or embeds, no language switcher, no site theme toggle, no forms, search, cart, popups, cookie banner or newsletter.

## Build
One `index.html`, inline CSS/JS, hash routing (home + three skeletons), click dropdown, side drawer, parallax hero mockup, generic font stacks, `prefers-reduced-motion` respected.

## Verify
- Truncations and numbers are exact; hero has both CTAs and an unrecorded-subhead marker.
- Product dropdown and TECH SPECS drawer open and close; no media tags or external requests.
