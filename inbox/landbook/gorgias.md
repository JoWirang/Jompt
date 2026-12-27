---
title: Coral Inbox — Conversations That Change Everything
sourceUrl: https://www.gorgias.com
siteType: Tech & SaaS
author: tole
tags: conversational-ai, helpdesk, ecommerce, auto-tabs, logo-marquee
---

# Coral Inbox — Conversations That Change Everything

## Role

You are a senior front-end engineer rebuilding a single-page conversational-AI helpdesk homepage for online shops as a faithful visual and interaction replica. Every name, headline, statistic, quote, person, and link below is fictional; build exactly this fictional version, not any real company.

## Goal

Recreate a warm, cream-and-coral software homepage: a thin announcement bar, a fixed navigation with large hover panels, a centred hero over a soft background video, a scrolling brand-logo marquee, an auto-advancing product tour with progress bars, a bento feature grid, customer-story statistics with a sliding video-card row, a four-step onboarding timeline, a trust and integrations block, a dark closing call to action, and a large multi-column footer. The page should feel friendly and editorial rather than dark and technical, with rounded cards, generous whitespace, and coral used sparingly for emphasis.

## Rules

- Single homepage only; no sub-pages, search, login form, pricing table, checkout, or working chat.
- Use only the fictional copy and placeholder links given here. Placeholder destinations use the `.example` domain only, for example `https://coral-inbox.example/pricing`.
- Do not add a cookie banner, consent dialog, newsletter popup, live-chat widget, or any marketing overlay.
- Images and video are placeholders: use warm retail, support-team, and product photography from `https://images.example/` style placeholder sources, or CSS/SVG stand-ins with the same aspect ratios. Never hotlink a real brand asset or logo; draw fictional wordmarks as plain text.
- Motion timings must match the Motion Table; where it says "not recorded", do not invent a duration.
- Keep keyboard focus visible and honour `prefers-reduced-motion` by stilling the marquees, pulse dot, and auto-advancing tour.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum:

- Warm near-black, body text, dark buttons, dark closing section: `#1b1a19`
- Warm cream, page background: `#fcfaf8`
- White, cards and panels: `#ffffff`
- Soft coral, primary accents, progress and highlight fills: `#ff9780`
- Deep coral, small status dot and stronger accents: `#fb6b4b`
- Pale warm grey, borders, dividers, muted card fills: `#e8e2dc`
- Mid warm grey, secondary text and button hover: `#74706c`

Type: a tight grotesque sans (Inter Tight, then Arial, then generic sans-serif) carries almost everything — body text at 1rem, weight 400, line-height 1.4, with pretty text wrapping. Headlines use the same family at weight 400 with tight letter-spacing (about -1px on the largest) and line-height about 1.2; the heading scale runs 64px / 48px / 36px / 28px / 24px from large to small, stepping down on smaller screens. A serif display cut and a mono cut exist for occasional accents and small labels. Body sizes run 12px tiny, 14px small, 16px regular, 18px medium, 20px large, 24px extra-large. The content container caps at 75rem and centres; section headers centre in a 42rem column. Corner radii are soft throughout: 8px small, 12px medium, 20–24px on large cards, fully round on pills.

## §2 Announcement bar and fixed navigation

A slim announcement strip sits at the very top: a small "New" pill, one line of text such as "Your AI assistant can now pick up the phone. Voice support is in early access.", and a text link "Join early access", with a small coral dot pulsing beside it. Below it, the main navigation is fixed to the top of the viewport, full width, transparent over the hero, above everything else. Left: a simple fictional wordmark "Coral Inbox". Centre: five text items — Product, Solutions, Pricing, Integrations, Resources — the first, second, fourth, and fifth carrying a small chevron. Right: a quiet "Login" link, a dark pill "Book a demo", and a coral pill "Sign up free".

On desktop, hovering (or clicking) a chevron item opens a large white mega-panel beneath the bar: grouped product links with small icons and one-line descriptions, a showcase card with an image on one side, and a footer row of secondary links inside the panel. Only one panel is open at a time; the active nav item is highlighted with a pale warm-grey fill, panel links dim slightly on hover, and the panel fades and settles downward as it appears (see Motion Table). On mobile the centre items and secondary actions collapse behind a burger button at the top right; tapping it slides the menu in while the burger lines morph.

## §3 Hero

A tall, centred hero on the cream background with a soft, muted, looping background video of a support team at work, washed out behind the copy so text stays dominant, and very large bottom padding (about 24rem on desktop) so the next section overlaps the empty space. Centred stack: an enormous headline in two lines, "Conversations that" / "change everything."; a sub-line, "The customer-experience platform for online brands. AI handles the routine. Your team owns the moments that matter."; then two pills side by side — a dark "Discover pricing" and a light outlined "Book a demo". Nothing else lives in the hero: no form, no screenshot frame, no badge row.

## §4 Brand marquee and product tour

Directly under the hero, a centred line — "Where leading online brands deliver exceptional customer experiences." — above an endless horizontal marquee of fictional brand wordmarks in muted grey, moving at a constant linear speed and looping seamlessly. Next, a section headed "Get to know Coral Inbox" with the line "Built for brands that know every conversation counts. Automate routine tickets and personalise the rest."

The centrepiece is an auto-advancing tab tour. A vertical (desktop) list of four topics — "AI assistant trained on your brand", "One conversation. Everywhere.", "High-quality answers. Measurable results.", "Engage. Guide. Convert." — each with a short description that expands when active and a thin coral progress bar that fills while the topic is showing. The matching product screenshot cross-fades beside the list. The tour advances on its own roughly every six seconds, loops, and clicking a topic jumps straight to it and restarts its progress. One topic carries a result callout such as "8.8× return" with a short fictional quote about helpful, conversational upselling.

## §5 AI plus helpdesk bento

A section headed "AI assistant + Helpdesk, built as one." with a paragraph explaining that most brands bolt third-party AI onto a generic helpdesk, while this platform unifies both so people and automation share context. Below, two large bento groups. The first, "One AI assistant. Pre-sale to post-sale.", with a "Learn more" arrow link and six feature cells: pre-trained on a billion-plus conversations; your rules, your AI, with tone and policy guardrails; automate 60% of support; built-in AI coaching for agents; proactive, not reactive, engagement; and knowing when to hand off to a human with full context. The second, "One inbox. Full store context.", also with a "Learn more" link and six cells: one omnichannel inbox for email, chat, text, and social; in-conversation actions such as cancelling, discounting, or upselling; native store integration for orders and customers; 300+ integrations; team routing and assignment; and revenue-attribution reporting. Cells are white or pale warm-grey rounded cards with a small icon, a medium heading, and one or two lines of grey text; some cells carry a small product image with a soft coral gradient burst behind it. Hovering a cell gently fades its highlight in.

## §6 Customer stories and statistics

A section headed "Customer stories" / "Our customers say it best" with the line "Every conversation is a revenue opportunity. Here's the proof." A horizontally sliding row of rounded video story cards — portrait thumbnails with a play affordance and a quote panel that rises into place on hover — moves sideways in smooth steps. Beneath it, a statistics grid of six large figures with small captions, for example "19× return on AI-driven sales", "56% automation rate in under two months", "10% lower total cost of ownership", "$500M+ revenue driven through conversations", "17,000+ brands powered globally", and "4.2× average return on investment". Figures are set large in the tight sans; captions are small and grey; thin warm-grey dividers separate the cells.

## §7 Onboarding timeline, trust block, closing call to action

A section headed "50 in 50 programme" / "We help you get to 50% in 50 days." Four steps in a row — Today: connect your channels and migrate your data; Day 7: launch in one week with full store context; Day 21: automate at scale so the team handles high-impact work; Day 50: drive measurable revenue from high-intent moments — followed by one wide fictional testimonial quote with a named customer-service lead, her fictional company, and a "Read the full story" arrow link.

Next, a trust section headed "Backed by the best" with six cells: a direct model-provider partnership, native store-platform investment, platform stability with zero downtime in peak season, continuous commerce-first innovation, deepest integrations, and protected investment that scales from a hundred to a hundred thousand tickets a month. Then a dark near-black closing band: a large cream headline "Start driving revenue from every conversation", the line "Start free. No credit card required. Live on your store in under an hour.", and two pills, "Book a demo" and "Sign up for free".

## §8 Footer

A dark footer with generous top padding. Five link columns headed Product, Industries, Compare, Resources, and Company, each with eight to twelve small grey links (platform variants, support by phone, release notes, documentation, status, roadmap; clothing, beauty, home, subscriptions, health, food, luxury, sports, pet, baby, retail, electronics; comparison pages against fictional rivals; playbooks, ebooks, blog, stories, app store, referrals, help centre, academy; about, careers, events, sustainability, partners, affiliates). Below the columns: the wordmark with the line "The conversational AI platform for ecommerce.", a "Get updates" text link, a small social row, and a legal row with a copyright line for the fictional firm plus Privacy, Legal, Terms of Use, Terms of Service, Security, and Accessibility. No newsletter input field.

## §8A Motion Table

Evidence order: live capture first, then measured CSS, then measured script literals. Anything not observed is marked "not recorded".

| Trigger | Element / effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Hover or click nav item (desktop) | Mega-panel fades in and settles down; visibility flips with the fade | opacity 180ms, transform 220ms | ease / cubic-bezier(0.2, 0.6, 0.2, 1) | Live + CSS |
| Leave nav item (desktop) | Panel fades and rises out, faster than entry | opacity 140ms, transform 160ms | ease-out / cubic-bezier(0.16, 1, 0.3, 1) | Live + CSS |
| Hover nav item, panel link, or card | Background / colour / opacity highlight | 120–200ms | ease | Live |
| Hover button | Background, colour, and outline cross-fade | 150ms | ease | Live |
| Continuous | Brand wordmark marquee, linear, looping | 40000ms per loop | linear | Live + CSS |
| Continuous | Coral announcement dot pulse | 2000ms, infinite | cubic-bezier(0.4, 0, 0.6, 1) | Live + CSS |
| Auto-advance / click tour topic | Coral progress bar fills, then next topic activates | 6000ms per topic | linear | Live |
| Tour topic activates | Description expands via grid rows; screenshot cross-fades; heading colour shifts | 800ms expand, 450ms / 1000ms fades, 400ms colour | ease | Live |
| Story row advances | Video-card row slides sideways in steps | 600ms per step | ease | Live |
| Hover bento cell | Highlight / gradient opacity fades in | 200ms | ease | Live |
| Tap burger (mobile) | Burger lines morph; menu panel slides in | lines 220ms, panel 400ms | cubic-bezier(0.4, 0, 0.2, 1) / ease | Live |
| Scroll through page | Section entrances beyond the tour and story row | not recorded | not recorded | — |
| Hero background video | Internal video motion and poster behaviour | not recorded | not recorded | — |

## Responsive

Breakpoints at 991px, 767px, and 479px, with a few wider adjustments around 1112–1350px. At 991px and below the centre navigation collapses behind the burger, the mega-panels become stacked menu groups, and the hero's large bottom padding shrinks. The product tour stacks: topic list above the screenshot, descriptions still expanding in place, progress bars still filling. Bento groups, the timeline, and the trust cells go from multi-column grids to two columns, then one; the statistics grid wraps to two columns. Headline sizes step down through the measured scale so the hero still fits at 390px wide without wrapping mid-word. The wordmark marquee, story-row slide, and auto-advancing tour keep running on mobile; hover highlights are simply inert on touch.

## What does not exist

No cookie or consent banner, no popup or newsletter capture, no live-chat widget, no search, no login form, no pricing table, no FAQ accordion, no contact form, no testimonial carousel controls beyond the sliding story row, and no second page. The only interactive elements are the navigation panels / mobile menu, the auto-advancing product tour, the sliding story row, and the pill buttons and text links.

## Build

Build one static page with semantic landmarks (header/nav, main, sections, footer), CSS custom properties for the seven palette values, and a small script for the nav panels, burger menu, wordmark marquee loop, six-second auto-tab tour with progress bars, and story-row stepping — plain timers and CSS transitions are enough if timings match the table. The hero video is muted, looping, playsinline, with a poster fallback and a cream wash overlay. Keep all copy fictional as specified and all links on `.example` placeholders.

## Verify

Check at 1440×900 and 390×844: the announcement bar and fixed nav with one mega-panel open at a time, the centred hero with its two pills, the wordmark marquee looping without a visible seam, the tour advancing about every six seconds with expanding descriptions and filling progress bars, the story row sliding in steps, statistics and timeline grids wrapping cleanly, the dark closing band, and the five-column footer collapsing on mobile. Confirm no consent banner, popup, or chat widget appears, no real brand name, logo, or asset is used, timings match the Motion Table, and reduced-motion mode stills the marquees, pulse, and tour.
