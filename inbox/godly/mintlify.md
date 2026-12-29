---
title: Alderbase — The Knowledge Platform for Agents
sourceUrl: https://www.mintlify.com
siteType: SaaS
author: tole
tags: saas, documentation, ai-agents, landing-page, developer-tools
---

# Alderbase — The Knowledge Platform for Agents

## Role

You are a senior front-end engineer rebuilding a single marketing homepage for a fictional documentation platform. Build one self-contained page that matches the layout, rhythm, palette, typography character, and measured motion described below. All brand names, people, companies, statistics, and copy in this specification are invented for the rebuild; use them as written and do not substitute real-world names.

## Goal

Produce a polished, light, editorial SaaS homepage that sells one idea: documentation that stays current by itself and is readable by both people and software agents. The page flows from a slim top navigation, through a centered hero with a live-activity panel, a customer wordmark strip, a six-card capability grid, customer story cards, a dark scale-statistics band, a startup story rail, testimonials, latest updates, a final call to action, and a dense multi-column footer. The overall feeling is calm, precise, and technical, with one confident green accent and generous white space.

## Rules

- One page only. No routing, no real authentication, no network calls; every link points to a placeholder such as `https://alderbase.example/start` or a same-page anchor.
- Media is represented by clearly labelled placeholder boxes (for example, "Placeholder: product screenshot, light theme") with a subtle border and muted fill. Never hotlink external images.
- Use only the measured hex values listed in §1. Do not introduce additional brand colors; derive tints by opacity over the listed neutrals.
- Type is described by character, not by name: a neutral grotesque sans for interface text, a soft flared serif for large display moments, and a compact monospace for labels, numbers, and code-like details.
- Motion uses only the measured durations and easings in §8A. Anything marked "not recorded" must stay still or use a plain opacity change with no invented timing claim in comments or copy.
- Respect `prefers-reduced-motion`: disable the marquee, the pulsing signal dot, and entrance transforms.
- Never add a cookie banner, consent dialog, newsletter popup, chat bubble, or exit-intent overlay. None of those exist in this build.
- Keep the page fully responsive and keyboard accessible: visible focus rings in the accent green, semantic landmarks, and alt text on every placeholder region via `role="img"` and `aria-label`.

# Replica Specification

## §1 Palette and type

Measured palette (seven values maximum, used exactly as written):

- Accent green: `#0c8c5e` — primary buttons, links on hover, active states, small signal marks.
- Bright signal green: `#18e299` — the pulsing live dot, chart highlights, and small success ticks only; never large fills.
- Near-black green ink: `#121715` — headings and primary body text.
- Deep page ink: `#0a0b0f` — the dark statistics band background and footer text on light ground.
- Slate green-grey: `#485450` — secondary text, captions, and muted labels.
- Warm paper: `#f9f6f3` — the page background and alternating section wash.
- Hairline stone: `#ebe9e6` — borders, dividers, card outlines, and placeholder fills.

White cards sit on the warm paper background; the only fully dark region is the scale band, which uses the deep page ink with paper-colored text and bright signal green numerals. Shadows are soft and low: a faint large-radius shadow under the hero panel and story cards, never hard offset shadows.

Typography character: interface and body copy use a neutral grotesque sans with tight tracking on headings and comfortable 1.6 line height on paragraphs. The hero headline and section headlines may use a soft flared serif at large sizes for an editorial contrast, falling back to the sans on small screens if space is tight. Eyebrow labels, statistic numerals, timestamps, and table-like rows use a compact monospace, uppercase for eyebrows with wide letter spacing. Scale: hero headline roughly 56–72px on desktop, section headlines 36–44px, card titles 18–20px, body 16px, captions and mono labels 12–13px.

Layout system: a centered container of about 1200px with 24px gutters, sections separated by 96–128px of vertical space on desktop and 64px on mobile. Cards use 16px corner radius and a 1px hairline border. Buttons are pill-shaped; the primary button is accent green with white text, the secondary is white with a hairline border and ink text.

## §2 Top navigation

A slim, sticky header on warm paper with a hairline bottom border. Left: a small square logo placeholder box beside the wordmark "Alderbase" in semibold sans. Center or left-of-center: four text links — Products, Solutions, Resources, Pricing — each with a small chevron where a menu would open. Right: a quiet "Sign in" text link, a secondary "Dashboard" button, and a primary "Contact sales" button. On hover, links shift color toward the accent green over the measured short transition in §8A; dropdown panels, if implemented, fade and rise 6px using the measured navigation entrance. On mobile the links collapse behind a menu button; the wordmark and primary button remain visible. A tiny live readout may sit in the header area on wide screens: a bright signal dot with the mono label "Agent traffic" and a slowly changing decimal number, purely decorative.

## §3 Hero

Centered composition. A small mono eyebrow pill reads "Documentation, kept current". The headline, in large serif, reads "The intelligent documentation platform". Beneath it, a two-line subhead: "Self-updating documentation for startups, enterprises, and agents." The final word of the subhead cycles through audience words in the original layout; in this rebuild, present the three words as a static comma list unless the cycle can be done without inventing a timing value — its interval was not recorded, so a static list is the honest default. Two actions follow: a primary pill button "Get started" and a secondary button "Sign up with email", plus a quiet text link "Set up with agents" with a small arrow.

Below the actions sits the hero panel: a wide white card with hairline border and soft shadow containing a labelled placeholder box for a product screenshot ("Placeholder: documentation editor with sidebar, light theme"). Overlapping or directly beneath the panel is a live-activity strip titled "Docs activity today" with five mono statistic cells — Pages read 8,412,907; Search requests 104,318; API requests 17,540; Feedback provided 2,214; Content updates 18,906 — each with a small label above its number. The strip content is duplicated once so it can scroll as a seamless marquee using the measured long linear loop in §8A; pause it under reduced motion and on hover if that can be done without extra timing claims.

## §4 Customer wordmark strip

A centered line: "Join 14,000+ of the world's most ambitious companies building for agents." Under it, a row of six fictional wordmarks rendered as styled text (not logos): Northwind, Helios Bank, Cartwheel, Fable Health, Orbital, and Juniper Labs, in muted slate at varied weights to suggest real logotypes. A quiet link "Read customer stories" sits below. The strip is static; no marquee timing is claimed for it.

## §5 Capability grid

Section headline: "One platform for your entire knowledge stack." Supporting line: "Agents that keep work moving 24/7." A primary "Get started" button aligns with the headline block. Below, a three-column grid (two on tablet, one on mobile) of six white cards, each with a small line-icon placeholder box, a title, and two sentences of copy:

1. Agent-native platform — "Every page is structured so software agents can read, cite, and act on it without scraping."
2. Self-updating knowledge — "When the product changes, draft updates appear for review instead of quietly going stale."
3. Control who has access — "Granular permissions decide which people and agents can see each collection."
4. Connect with your systems — "Sync sources from your repos, tickets, and internal wikis into one searchable base."
5. Collaborate with your team and agents — "Humans and agents edit side by side, with every change attributed and reversible."
6. Build on top of your existing setup — "Keep your current stack and layer publishing, search, and analytics on top."

Cards lift very slightly and deepen their border on hover using the measured short transition; no tilt, no glow.

## §6 Customer stories

Headline: "Powering businesses of all sizes." Supporting line: "Run your business on a reliable platform that adapts to your needs." A small eyebrow link reads "For enterprises". Then a two-by-two grid of story cards. Each card has a labelled placeholder image area, a headline naming a fictional company, two statistic blocks, and a "Read the story" link:

- "See how Northwind accelerates AI adoption with Alderbase" — 8M+ monthly documentation visits; 40+ products serviced.
- "How Cartwheel became agent-ready with Alderbase" — 40x faster deployment time; 12+ products serviced.
- "How Fable Health powers next-generation developer experience" — 50% faster build times; half the engineering resources.
- "See how Orbital modernized their knowledge infrastructure" — 45K+ monthly active users; 25+ products serviced.

Statistic numerals are mono, large, and ink-colored, with slate captions beneath.

## §7 Dark scale band and startup rail

A full-bleed dark band in deep page ink. Headline in paper color: "Built to scale with the agent web." Supporting line: "Built for scale with enterprise-grade reliability and performance." Two quiet links: "For enterprises" and "See the data". Three large mono statistics in bright signal green with paper captions: "1.2B+ visits by people in the past year", "1.8B+ agent visits in the past year", "99.99% uptime across all services". A small pulsing signal dot beside an "All systems normal" label uses the measured ping and flicker loops in §8A.

Next, back on warm paper: headline "Enabling the next generation of startups." Supporting line: "Powering a quarter of the last accelerator batch to 40% of the leading AI index." Eyebrow link: "For startups". A horizontal rail of six compact story cards, each a placeholder thumbnail, one sentence, and a "Read the story" link, for fictional companies named Loomlytic, Kaldera, Decafield, Replika Labs, Perihelion, and Polymath Markets. The rail scrolls horizontally on overflow; cards away from the center may dim using the measured scroll-driven dimming described in §8A, with its duration not recorded because it is scroll-linked rather than timed.

## §8 Testimonials and latest updates

Headline: "Trusted by teams building for agents." A "Read more" link and a "Pause testimonials" control sit at the section edge. A masonry-like arrangement of six quote cards, each with the quote, a fictional name, and a role: for example, "Honestly, it has been one of the best decisions we have made in a long time." — Priya Nair, Developer Support Lead, Cartwheel; and "The idea that developers hate updating docs will be lost on the next generation." — Daniel Osei, CEO, Codefern. Invent the remaining four quotes in the same plain, credible register; no real people or companies. The pause control must actually stop any automatic movement; if no automatic movement is implemented, omit the control rather than faking it.

Latest updates: headline "Latest updates", category links "All posts" and "Announcements", and three article rows or cards with mono dates and titles: "Alderbase V2: Rebuilt", "Autopilot is now generally available", and "Improved Admin Tools", each with a labelled placeholder thumbnail. Dates are fictional and formatted like "Dec 10, 2026".

Final call to action: a centered block on warm paper with the serif headline "The knowledge platform built for agents", a secondary "Talk to sales" button, and a primary "Get started" button.

Footer: five link columns headed Explore, Resources, Documentation, Company, and Legal, with five to seven quiet links each (for example Explore: Autopilot, Startups, Enterprise, Build vs Buy, Switch, Open source, Desktop). A status line with the pulsing dot reads "All systems normal". Contact details, if shown, use the placeholder domain only, for example `hello@alderbase.example`. Footer links use the measured short color transition on hover.

## §8A Motion Table

Rendered motion was verified by CDP animation capture at 1440x900 and 390x844 (load, scroll, hover, and navigation-menu interaction). Every row below is a measured CDP/WAAPI value from that capture; durations are given in milliseconds exactly as measured. Where a duration could not be measured, the row says "not recorded" and the effect must not be given an invented timing.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Continuous loop | Live-activity strip in hero | Horizontal marquee translating across its duplicated width, linear, infinite | 40000 ms |
| Continuous loop | Signal dot ring | Ping: opacity fades while scaling outward, cubic-bezier(0, 0, 0.2, 1) keyframe easing, infinite | 1050 ms |
| Continuous loop | Signal dot core | Flicker: opacity dips near the end of the cycle, ease-in-out keyframe easing, infinite | 1050 ms |
| Number change | Rolling digit column in counters | Transform transition, cubic-bezier(0.22, 1, 0.36, 1) | 700 ms |
| Entrance / reveal | Stacked content blocks | WAAPI entrance animation, cubic-bezier(0.22, 1, 0.36, 1), fill both | 450 ms |
| State change | Centered overlay labels | Translate and opacity transition, cubic-bezier(0, 0, 0, 1) | 500 ms |
| Menu open | Navigation dropdown panel | Fade in while rising, cubic-bezier(0.23, 1, 0.32, 1) keyframe easing, fill both | 220 ms |
| Menu open | Navigation viewport container | Scale in, cubic-bezier(0.19, 1, 0.22, 1) keyframe easing | 200 ms |
| Menu close | Navigation viewport container | Scale out, cubic-bezier(0, 0, 0.2, 1) keyframe easing | 150 ms |
| Panel enter | Sliding navigation panel from right or left | Enter from the named side, ease keyframe easing | 250 ms |
| Panel exit | Sliding navigation panel to right or left | Exit toward the named side, ease keyframe easing | 250 ms |
| Menu state | Navigation chevron | Rotate and color transition, cubic-bezier(0.23, 1, 0.32, 1) | 200 ms |
| Menu resize | Navigation viewport container | Width and transform transition, cubic-bezier(0.77, 0, 0.175, 1) | 200 ms |
| Hover | Buttons, links, cards | Color, background, border, height, and opacity transitions at the measured steps, cubic-bezier(0.4, 0, 0.2, 1) | 150 ms, 200 ms, or 300 ms depending on element |
| Mobile entrance | Figure / card blocks | WAAPI entrance animation, ease-out | 200 ms |
| Scroll | Startup rail cards | Opacity dims toward the edges and returns through the center, scroll-linked, linear; WAAPI duration is auto, so no timed value is claimed | not recorded |

Easing character overall: entrances and rolling digits use the soft strong ease-out cubic-bezier(0.22, 1, 0.36, 1); navigation uses cubic-bezier(0.23, 1, 0.32, 1) and cubic-bezier(0.19, 1, 0.22, 1); short interface transitions use cubic-bezier(0.4, 0, 0.2, 1). No bounce or elastic easing was observed in the capture.

## Responsive

Breakpoints follow the measured stylesheet steps at roughly 640px, 768px, 1024px, and 1280px. At desktop width the capability grid is three columns, story cards two, and the footer five. At tablet width the capability grid drops to two columns and the hero headline steps down. At mobile width (around 390px) everything stacks to one column, the navigation collapses behind a menu button, the live-activity cells wrap two per row, the dark band statistics stack, and the startup rail remains a horizontal scroll row with snap points. Honest limits: the desktop and mobile layouts above are specified from the measured stylesheet breakpoints and homepage structure; rendered motion was CDP-verified at 1440x900 and 390x844, but exact pixel positions remain guidance, so verify visually at those sizes during the build, and prefer the stacking rules over any fixed height.

## What does not exist

- No cookie banner, consent dialog, privacy popup, or preference center.
- No newsletter modal, exit-intent overlay, chat widget, or announcement bar beyond the slim header.
- No real logos, screenshots, avatars, or photography; every visual is a labelled placeholder box.
- No pricing table, checkout, login form, or dashboard on this page; those are placeholder links only.
- No autoplay video, background music, parallax hero, or scroll-jacking.
- No dark-mode toggle is specified; the single dark band is a section, not a theme switch.

## Build

Build a single static page with semantic sections in the order specified: header, hero, wordmark strip, capability grid, customer stories, dark scale band, startup rail, testimonials, latest updates, final call to action, footer. Use CSS custom properties for the seven measured hex values and the measured durations so the motion table maps one-to-one onto the code. Implement the marquee by duplicating the activity strip content once and translating the track to -50%. Implement the signal dot as a core circle plus an absolutely positioned ring using the ping keyframes. Keep JavaScript minimal: mobile menu toggle, testimonial pause if movement exists, and nothing else. All copy is the fictional copy given here; links use the `.example` placeholder domain.

## Verify

- The page renders with no console errors and no external requests.
- Only the seven listed hex values appear as brand colors; search the stylesheet to confirm.
- Every image region is a labelled placeholder; no real brand, person, or company name appears anywhere.
- Marquee, ping, and flicker loops run at 40000 ms, 1050 ms, and 1050 ms respectively, and all stop under `prefers-reduced-motion`.
- Navigation dropdown, if present, enters in 220 ms with the specified curve; popovers scale in at 200 ms and out at 150 ms.
- Layout holds at 1440x900 and 390x844 with no horizontal page scroll, overlapping text, or clipped buttons.
- Keyboard focus is visible on every interactive element, and the mobile menu opens, closes, and returns focus correctly.
- No cookie banner or popup of any kind appears at load, on scroll, or on exit intent.
