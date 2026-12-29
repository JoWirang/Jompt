---
title: White-Glove AI Guide for B2B Software
sourceUrl: https://handhold.io
siteType: Landing Page
author: tole
tags: saas, ai-agent, landing-page, serif, onboarding
---

# White-Glove AI Guide for B2B Software

## Role
You are a front-end developer building a polished marketing homepage for a fictional B2B software company whose AI agent qualifies leads, gives live product demos, and onboards new users. The page should feel calm, editorial, and premium rather than loud or neon.

## Goal
Recreate a long, light, warm-neutral landing page: a slim announcement bar and header, a large light-serif hero with proof statistics and a customer quote, an invitation panel to start a live demo, three alternating product-story sections, an integrations strip, a three-step setup section, a values trio, testimonials, an FAQ accordion, a closing call to action, and a multi-column footer. All company, product, person, and customer names are fictional.

## Rules
- Invent all copy in the same spirit; never reuse real brand, customer, or integration names. Refer to third-party tools generically (CRM, team chat, scheduling, help desk, docs, analytics).
- External links and contact addresses use `.example` destinations only, e.g. `https://guide.example/start` and `hello@guide.example`.
- Do not add a cookie or consent banner, pricing table, checkout, blog index, or account dashboard.
- Use placeholder panels, simple line diagrams, and labelled image placeholders instead of real screenshots or logos.
- Motion values come only from the Motion Table in §8A; where it says "not recorded", pick a tasteful equivalent without claiming a measured duration.
- Honour reduced-motion preferences: entrance animations and the logo marquee must be disabled under `prefers-reduced-motion`.

# Replica Specification

## §1 Palette and type
Measured palette (seven values maximum): white page surface `#fff`, warm stone elevated surface `#f2f1ed`, black primary text and primary buttons `#000`, warm near-black button hover `#2a2420`, strong warm border `#dbd7cd`, muted warm brown-grey interactive hover text `#50473e`, and a soft terracotta reserved for danger or small accents `#e27457`. Secondary text is black at roughly 55% opacity and tertiary text black at roughly 40% opacity. Type pairs a clean humanist sans (regular 400, medium 500, semibold 600) for UI and body copy with a light, elegant serif (extralight, including italic accents) for headlines. Section headlines are about 40px with tight tracking (about -1.2px) and 100% line-height; sub-headlines about 28px; body and UI text is mostly 14px/20px with slightly tight tracking. Buttons and chips are fully rounded pills; cards use roughly 16px radii; content sits in a wide centred container with generous side padding that grows at large breakpoints.

## §2 Announcement bar and header
A slim top announcement line with a short fictional milestone message and a small arrow link. Below it, a header with a simple fictional wordmark on the left, centred navigation (Product and Resources menus with dropdown panels, plus a Docs link), and right-aligned "Sign in" text link and a black pill "Try for free" button. Dropdown panels are white, softly shadowed, and list three fictional product areas with one-line descriptions. On mobile the navigation collapses behind a menu button.

## §3 Hero
A spacious hero on white with a soft decorative wave or gradient wash behind the lower edge. The headline is a large light-serif sentence along the lines of treating every account like your biggest, followed by a one-sentence sans subheading explaining that the agent qualifies, demos, and onboards every buyer the moment they are ready. Two pill buttons follow: a black primary "See it in action" and a stone secondary "Start free trial". Beneath, two proof statistics sit side by side (a large serif percentage with a small caption each, e.g. a reduction in poor-fit sales calls and growth in qualified pipeline), then a short customer quote with a fictional name and role. A row of fictional customer wordmarks closes the hero; on narrow screens this row becomes a slow infinite marquee.

## §4 Live demo invitation
A warm stone rounded panel inviting the visitor to start a demo immediately, with a serif headline, one line explaining they can chat or talk with the fictional agent for a tailored demo, and a single black pill button. Keep it simple and centred, with plenty of breathing room.

## §5 Product story sections
An intro headline about the journey from first question to first login, with a short paragraph naming the drop-off problem. Then three feature blocks, each with a small eyebrow label, a serif headline, and three short sub-features with bold lead-ins and one or two sentences each: (1) lead qualification without forms — conversation, fit sorting, and CRM briefings; (2) live demos — showing the real product with a second cursor, learning what each buyer cares about, and routing good fits to sales; (3) personal onboarding — keeping up with releases, guiding users inside the product, and personalising by role. Alternate text with a placeholder product panel (labelled mock window with a fake cursor, chat bubbles, or checklist) so the page reads as a sequence of calm editorial spreads separated by hairline rules.

## §6 Integrations and setup
A "Works with your stack" section: a short paragraph about syncing sessions to CRM and team chat, booking meetings, and staying current with docs, followed by a grid of ten generic integration tiles (CRM, chat, support, scheduling, docs, analytics) as simple labelled placeholders. Then "Get started in minutes": three numbered steps — link your website and knowledge base, choose the agent's goals, tone, and content, add a small code snippet — with a black pill button and a reassuring line that most teams go live within a few days.

## §7 Values, testimonials, FAQ, closing, footer
A values section with a serif headline about having your best people in every conversation and three columns: live around the clock, multilingual, and personalised for each buyer. Testimonials: three fictional customer quotes in cards or columns, each with name and role. FAQ: an accordion of about seven questions (how it differs from a chatbot, setup time, staying up to date, personalisation, languages, analytics, showing the live product) with smooth height animation and only one answer open at a time. A closing serif headline about white-glove treatment for every account with a "Book a call" pill button. Footer: fictional wordmark and one-line descriptor, four link columns (Product, Resources, Company, Legal), and a copyright line.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Easing / delay | Source |
|---|---|---|---|---|---|
| Page load | Header | Fades in while translating down from -8px | 400ms | cubic-bezier(0.23, 1, 0.32, 1), no delay | CDP |
| Page load | Hero bottom block | Opacity fade-in | 400ms | cubic-bezier(0.23, 1, 0.32, 1), 350ms delay, backwards fill | CDP |
| Page load | Hero wave backdrop | Fades in while scaling from 1.02 to 1 | 500ms | cubic-bezier(0.215, 0.61, 0.355, 1), 150ms delay, backwards fill | CDP |
| Page load | Announcement bar | Fades in translating from -12px | 350ms | cubic-bezier(0.23, 1, 0.32, 1), backwards fill | CSS |
| Continuous | Customer wordmark row (mobile) | Translates from 0% to -100%, looping marquee | 40000ms | linear, infinite | CDP |
| Hover / focus | Links, buttons, nav items | Colour and background-colour transitions | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP |
| Hover / focus | Bordered controls | Border colour and outline transitions | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP |
| Accordion toggle | FAQ answer rows | Grid-template-rows and opacity expand/collapse | 400ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP |
| Panel swap | Feature/demo panels | JS-driven web animations swapping stacked panels | 300–400ms | not recorded beyond duration | CDP |
| Nav dropdown | Menu panel in / out | Fade with -6px rise and 0.98 scale in; fade to -4px out | 160ms in, 100ms out | cubic-bezier(0.23, 1, 0.32, 1) in, cubic-bezier(0.4, 0, 1, 1) out | CSS |
| Nav dropdown | Menu content slide | Content slides from ±24px with fade | 300ms in, 200ms out | cubic-bezier(0.23, 1, 0.32, 1) | CSS |
| Scroll | Section reveal animations | not recorded | not recorded | not recorded | — |
| Continuous | Live-status pulse dot | Scale pulse 1 to 1.6 and back | 2500ms | ease-in-out, infinite | CSS |

## Responsive
Desktop (1440×900): wide centred container, centred nav, two-column feature spreads, statistics side by side, wordmark row static. Mobile (390×844): single column, collapsed menu, stacked statistics and testimonials, wordmark row becomes the looping marquee, hero bottom block overlays the wave backdrop, and type scales down while keeping the light-serif headline character. Breakpoints step through roughly 360px, 510px, 580px, 640px, 768px, 1024px, and 1440px; side padding grows from 16px to 32px to 64px at larger widths.

## What does not exist
No cookie or consent banner, no pricing, no checkout, no real logos or screenshots, no video, no dark-mode toggle, no search, and no account or dashboard screens. The demo and trial buttons are inert links to `.example` destinations.

## Build
Build a single self-contained page with semantic sections, the palette and type system from §1, pill buttons, hairline separators, placeholder product panels, a working FAQ accordion, dropdown nav panels, and the motions from §8A. Keep everything fictional and self-contained; no external assets beyond system or embedded fonts.

## Verify
Check at 1440×900 and 390×844: header and announcement enter smoothly, hero wave and bottom block fade in with their delays, wordmarks marquee only on mobile, FAQ rows expand over 400ms, hover colour transitions feel like 150ms, reduced-motion disables entrances and the marquee, no real brand names appear anywhere, and every link points to a `.example` destination.
