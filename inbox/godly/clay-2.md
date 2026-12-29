---
title: Fernloop Revenue Systems
sourceUrl: https://www.clay.com
siteType: SaaS Landing Page
author: tole
tags: saas, data-platform, agents, warm-neutral, mega-menu
---

# Fernloop Revenue Systems

## Role
You are a front-end developer building a single-page marketing site for Fernloop, a fictional go-to-market data and automation platform. The page should feel like a mature, well-funded B2B product: warm off-white ground, near-black ink, generous whitespace, rounded cards, a dense mega-menu navigation, and a long scrolling story that moves from hero to proof to product pillars to customer stories to a final call to action.

## Goal
Recreate the structure, rhythm, and visual character of a modern revenue-systems homepage: a centred hero with a prompt-style input, a wall of customer proof with testimonial cards, a tabbed set of use-case plays, five alternating product-pillar sections each backed by small customer result rows, a stories and learning area, and a large footer. All brand names, people, companies, quotes, and numbers are invented for Fernloop.

## Rules
- Fictional content only: the brand is Fernloop; every customer company, person, quote, and statistic is invented. Links point to `#` or to `.example` addresses only (for example `hello@fernloop.example`).
- Media is shown as labelled placeholder boxes (for example "Product canvas placeholder", "Customer portrait placeholder", "Logo placeholder") with soft tinted fills; do not hotlink real photography, logos, or video.
- No cookie banner, consent dialog, chat widget, or newsletter popup anywhere on the page.
- Keep the page self-contained and static: tabs and menus may switch visible panels with plain scripting, but there is no backend, login, or real form submission.

# Replica Specification

## §1 Palette and type
Measured palette (use only these hex values): warm paper `#fefdfb` as the page ground, near-black ink `#1b1a18` for text and dark buttons, pale oat panel `#f4f3f0` for cards and alternating bands, hairline border `#e0dedc`, muted warm grey `#7b7974` for secondary text, and a soft lilac tint `#f5ebfd` reserved for one accent card family. Other tints (pale butter, blush, sky) may be described in words for small result chips, without extra hex values.
Type is a clean humanist grotesque throughout: large display headings at a medium weight with tight letter-spacing and a line-height near 1.05, body copy around 16–18px at a relaxed 1.5 line-height, and small uppercase eyebrow labels with wide letter-spacing above section headings. Buttons are pill or softly rounded rectangles (roughly 8–12px radius on cards, fully rounded on primary calls to action), dark ink fill with paper text for the primary action and a hairline outline for the secondary.

## §2 Top navigation
A slim sticky header on the paper ground with a hairline bottom border. Left: the Fernloop wordmark beside a small rounded-square logo placeholder. Centre-left: menu items "Product", "Solutions", "Resources", and "Company", each opening a wide mega-menu panel, plus a plain "Pricing" link. Right: a search pill showing a keyboard-shortcut hint, a quiet "Log in" link, a dark "Start free trial" button, and an outlined "Get a demo" button. Mega-menu panels are multi-column: each column has a small uppercase header and rows made of a small tinted icon tile, a bold link title, and a one-line muted description; hovering a row gently scales its icon tile (see §8A). On narrow screens the menu collapses behind a single menu button and the trial button stays visible.

## §3 Hero
Centred hero on paper with generous top padding. A huge two-line display headline, "Build systems to grow revenue", followed by a one-line muted subhead about getting any data, running agentic workflows, and launching growth plays. Below, a wide rounded prompt box with a hairline border and soft shadow containing placeholder text inviting the visitor to describe what they want to build, a small submit arrow button at its right edge, and a row of three suggestion chips underneath ("Find people data", "Find company data", "Find jobs data"). Under the prompt box, a quiet line offering installation through a coding agent with a "Copy" button. Behind or beneath the hero text sits a large rounded product-visual placeholder panel whose poster layer fades in on load (see §8A).

## §4 Social proof and testimonials
A centred line, "Trusted by more than 40,000 leading revenue teams of all sizes", followed by a muted row of invented customer logo placeholders. Below, a masonry-like cluster of testimonial cards on oat and tinted grounds: each card carries a short invented quote, a portrait placeholder, a fictional name and role (for example "Mara Ellison, Chief Revenue Officer"), and some cards lead with a large metric instead ("+140% outbound pipeline", "80%+ enrichment coverage", "All inbound qualified and scored"). Cards vary in height and tint so the cluster feels editorial rather than a uniform grid.

## §5 Use-case tabs
A section headed "Revenue engineers build on Fernloop" with a supporting line about reaching every buyer. A row of pill tabs — "Market Sourcing", "Automated Inbound", "Lead Scoring", "Automated Outbound", "CRM Enrichment", "Launch Ads", "Rep Productivity" — switches a large rounded panel below. Each panel pairs a bold one-sentence promise (for example "Find every account in your market in one place") with a labelled workflow-canvas placeholder showing rows of data cells and agent steps. The active tab is dark ink with paper text; inactive tabs are paper with a hairline border. A second prompt box headed "What do you want to build?" with example prompts listed beneath may close this section.

## §6 Product pillars
Five stacked pillar sections, each introduced by a small uppercase eyebrow ("Data", "Agents", "Orchestration", "Activation", "Revenue Infrastructure"), a large two-line heading (for example "Get data from the most complete data marketplace", "Put agents that know your business to work", "Build growth plays on a visual canvas", "Launch new plays as fast as you have ideas", "Build systems that make reps more productive"), and a short paragraph. Each pillar pairs a large product placeholder visual with three compact customer-result rows: an invented company name in bold followed by a one-line outcome ("tripled their enrichment rate", "grew outbound pipeline 140%", "cut market mapping from two months to ten days"), ending with a text link such as "Explore the data marketplace" with a right-arrow icon. Alternate the visual left and right down the page and separate pillars with hairlines.

## §7 Stories, learning, and final call to action
A stories band headed "Hear from the teams that grow with Fernloop" with two large case-study cards (cover placeholder, headline, "Read case study" link) and a learning row of three article cards with small category labels ("Livestream", "Guide", "Story") and "Watch" or "Read" links, plus a careers card ("Come and join us — see open roles"). The page closes with a centred final call to action on an oat panel: "Turn your growth ideas into reality today", a muted line "Start for free today. No credit card required.", and the dark trial button beside the outlined demo button.

## §8 Footer
A dense multi-column footer on paper with a hairline top border: columns headed "Use cases", "Product", "Blog", "Resources", "Company", and "Customers", each a stack of small muted links that darken on hover (see §8A). The bottom row carries the copyright line "© 2026 Fernloop Labs", a short "Born in Brooklyn" style sign-off with invented wording, legal links ("Privacy policy", "Terms of service"), and three social text links pointing to `.example` profiles.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load / scroll into view | Hero and section video-poster placeholder layers | Opacity fade-in | 200ms | not recorded | Rendered capture, desktop |
| Hover | Footer text links | Colour darkens from muted grey toward ink | 100ms | not recorded | Rendered capture, desktop |
| Hover | Mega-menu row icon tiles | Scale up slightly | 300ms | not recorded | Rendered capture, desktop |
| Hover | Buttons and cards generally | Background/border colour softening | 300ms | cubic-bezier(.165,.84,.44,1) | Measured stylesheet |
| Hover | Small interactive elements | Opacity change | 200ms | not recorded | Measured stylesheet |
| Continuous | Announcement/logo marquee strip | Horizontal translate loop | 12000ms | linear | Measured stylesheet |
| Scroll reveal | Section headings and cards | Fade/rise entrance | not recorded | not recorded | Not observed in capture |
| Tab switch | Use-case panels | Panel crossfade | not recorded | not recorded | Not observed in capture |
Mobile motion was not recorded; apply the same transitions at small sizes without inventing separate timings. Respect reduced-motion preferences by disabling the marquee loop and entrance fades.

## Responsive
Desktop is a wide centred column (roughly 1200–1280px) with the mega-menu, two-column pillar layouts, and multi-column footer described above. Below roughly 900px, pillar sections stack visual-over-text, testimonial cards become a single column, the tab row scrolls horizontally, and footer columns wrap to two per row. At phone width (around 390px) the header keeps only the wordmark, trial button, and menu button; the hero headline steps down to about 40px; the prompt box and suggestion chips stack full-width; and every card, result row, and footer column reads in a single column with comfortable side padding. Nothing should overflow horizontally at any width.

## What does not exist
No cookie or consent banner, no chat bubble, no pricing table, no login form, no real customer logos or photography, no embedded video player, no newsletter signup, and no dark-mode toggle. The prompt boxes are decorative placeholders that do not submit anywhere.

## Build
Build one self-contained page with semantic landmarks (header, nav, main, section, footer), the palette and type from §1, labelled placeholder boxes for all media, working tab switching and mega-menu open/close with keyboard focus states, and the motion timings from §8A. Keep invented copy throughout and `.example` destinations for every external-looking link.

## Verify
Check that the hero, proof cluster, tabs, five pillars, stories, final call to action, and footer all render in order; that tabs switch panels and mega-menus open and close; that hover timings match §8A; that the layout holds at desktop and phone widths with no horizontal scroll; and that no real brand names, logos, or non-`.example` external links appear anywhere.
