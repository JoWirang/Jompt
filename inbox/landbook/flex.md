---
title: Northmere — Private Finance for Global Owners
sourceUrl: https://flex.one
siteType: Landing Page
author: tole
tags: fintech, private-banking, dark-green, mega-menu, product-grid
---

# Northmere — Private Finance for Global Owners

## Role
You are a front-end builder recreating a premium private-finance marketing homepage as a single self-contained page. All names, people, products, figures and copy in the build are fictional, as specified below. Use placeholder boxes for photography, cards and logos; do not hotlink real imagery.

## Goal
Convey one calm, expensive idea: a single financial home for an owner who operates across borders. The page moves from a full-viewport dark hero, through an ambition statement and a searchable product-availability grid, into private-credit and operator-persona sections, and ends with a quiet call to action above a dense legal footer.

## Rules
- Fictional brand only: "Northmere". Invent every product name, rate, country count and testimonial; never reuse real-world brand, bank, card-network or company names.
- Links point to `.example` addresses only (for example `https://northmere.example/apply`).
- No cookie or consent banner, popup, modal gate or newsletter overlay is built.
- Honesty note on motion: every timing in §8A was measured in a rendered desktop (1440×900) and mobile (390×844) capture of the live homepage, including scroll, hover and menu-open passes. Anything the capture did not observe is written as "not recorded" rather than estimated. Consent and promotional-popup motion is excluded from the design and is not built.

# Replica Specification

## §1 Palette and type
Measured palette (seven values, no others): deep green-black `#071c14` as the dominant page and hero ground; warm bone `#f6f3ee` for hero text and light sections; sea green `#437e5b` for accents and active states; pale sage `#a1bead` for secondary text on dark; forest `#223f2e` for raised dark surfaces; muted gold `#deaa57` used sparingly for premium highlights; near-black ink `#191818` for text on light cards. Everything else is described in words: soft sand borders, translucent white hairlines on dark, and white product cards.
Type character: a clean neo-grotesque sans for interface, navigation and body, set at a fluid root size that scales with viewport width; a high-contrast editorial serif character for large display headlines; a second, quieter serif character for italic accents. Headlines are large, tight-leading and sentence-case; eyebrow labels are small, uppercase and letterspaced; body copy is relaxed 1.5 line-height. Do not name or load any real typeface; approximate by character with system stacks.

## §2 Header and mega menu
A fixed header over the hero: fictional wordmark left, primary items (Business, Personal, Resources, About) centre-left, "Log in" text link and a pill "Get started" button right. Business opens a wide mega menu organised in titled columns (Banking, Private Credit, Payments, Billing, Accounting), each entry a product name plus a one-line descriptor; Personal and Resources open narrower menus with the same row pattern. A slim promo strip sits above or below the header announcing a fictional premium card with a "Learn more" link. Menu titles sit at half opacity and come to full opacity when active or hovered; a small chevron beside each title rotates when its menu opens. On small screens the header collapses to wordmark, log-in and a menu button that opens a full-height panel.

## §3 Hero
Full viewport height, deep green-black ground, content vertically centred with generous top padding. A large serif headline in bone, two to three lines, along the lines of "The financial home for owners everywhere", followed by one short paragraph explaining that revenue, spend and personal money live in one platform, then a single pill call to action. A full-bleed photographic placeholder box (dark architectural or city imagery, top-anchored) sits behind or beside the copy with a dark overlay so text stays legible. Below the fold line, three small audience tabs — Global, Business, Personal — hint at the sections that follow. No stats row, no logo cloud in the hero.

## §4 Ambition statement
A light bone section. Serif headline about building for an owner with boundless ambition, then two long editorial paragraphs: most platforms assume one entity, one jurisdiction, one currency; this one assumes a supplier paid in one country, revenue received from another, payroll run in a third. A closing line lists four fictional pillars (global accounts, digital dollars, a rewards card, revenue-based capital) and notes each works alone but together forms one operating layer. Keep the measure narrow and the whitespace large.

## §5 Product availability grid
Headline asking which products are available where the visitor operates, a country selector labelled "Where are you based?", and a search field with an animated underline. Below, a grid of roughly fourteen white product cards. Each card: small icon placeholder, product name, an availability badge (for example "US only" or "Coming soon" — fictional equivalents are fine), audience tags (Business / Personal), and a "Get started" link that is revealed only once the card has entered. Cards filter live as the visitor types or changes country; non-matching cards leave the grid. Include fictional equivalents of multi-currency accounts, cards, working capital, bill pay, invoicing, global payments, expense management, travel and a family-office suite. A footnote states availability is subject to change.

## §6 Private credit
A dark split section: left, a serif headline about private credit for compounding ambition and a paragraph on holistic underwriting across many industries; right, a stacked list of five fictional financing products (term card, payables financing, revenue-based financing, business line, receivables financing), each row separated by a hairline with a numeral or arrow. A small superscript footnote marker follows the first product. Checklist rows elsewhere on the page use a small check glyph in a two-column grid.

## §7 Operator personas and closing call to action
Three persona blocks in sequence — the multinational operator, the cross-border payments business, the internet-native operator — each a short headline plus two or three sentences about consolidating entities, vendors and approvals onto one platform. They may be presented as a scroll-driven stacked list where one item is emphasised at a time; the exact scroll behaviour was not recorded, so a static stacked list with clear emphasis is acceptable. Then a closing dark call-to-action band: a serif line to the effect of "Your business already operates globally. Your financial platform should too.", one sentence of support, and the pill "Get started" button again.

## §8 Footer
A dark footer with four link columns (Business, Personal, About, Resources) plus Policies and Follow columns with fictional social links to `.example` addresses. Below the columns, several paragraphs of small-print fictional legal disclosure: the company is a technology provider, not a bank; banking services are provided by fictional partner institutions; card, payments and financing eligibility terms apply. A fictional copyright line closes the page. Keep the small print genuinely small and muted; its density is part of the design.

## §8A Motion Table
All rows below were measured in the rendered capture (desktop 1440×900 and mobile 390×844; scroll, hover and menu-open passes). Durations and easings are the captured transition values; delays are noted where the capture recorded a stagger. Interactions the capture did not observe are marked "not recorded" — do not estimate them. Consent and promotional-popup transitions seen during capture are excluded and must not be built.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover | Header and call-to-action pill buttons | Filter and outline-width transition (colour also transitions on the header button) | 200ms | ease |
| Menu open/close | Nav chevron | Transform (rotation) | 200ms | ease |
| Menu open | Mega-menu column titles and content links | Opacity and transform rise, staggered by 40ms steps with recorded delays from 120ms to 320ms | 280ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Menu open/close | Menu backdrop panel | Height and opacity transition | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll | Header bar entering its scrolled state | Background-colour transition | 300ms | ease |
| Scroll | Header bar entering its scrolled state | Transform transition | 400ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll | Header backdrop layer | Background-colour transition | 250ms | ease |
| Scroll into view | Value-section animation container | Opacity fade-in | 900ms | cubic-bezier(0.5, 1, 0.89, 1) |
| Scroll into view | Value-section headline | Opacity and transform rise | 900ms | cubic-bezier(0.5, 1, 0.89, 1) |
| Scroll into view | Value-section paragraph | Opacity and transform rise, 500ms recorded delay | 800ms | cubic-bezier(0.5, 1, 0.89, 1) |
| Scroll into view | Value-section items | Opacity and transform rise, staggered with recorded delays of about 1538ms, 1638ms and 1738ms | 600ms | cubic-bezier(0.5, 1, 0.89, 1) |
| Scroll into view | Decorative circular line artwork | Stroke-dashoffset draw-on, recorded delays of 0ms, about 171ms and about 341ms | 1706.25ms | linear |
| Scroll into view | Decorative rectangular line artwork | Transform transition, staggered with recorded delays from about 2038ms to about 2694ms | 1925ms | cubic-bezier(0.5, 1, 0.89, 1) |
| Page load | Hero headline entrance | not recorded | not recorded | not recorded |
| Focus within | Product search field underline | not recorded | not recorded | not recorded |
| Scroll | Persona list emphasis change | not recorded | not recorded | not recorded |
| Hover | Product card lift or shadow | not recorded | not recorded | not recorded |

## Responsive
Breakpoints measured at 991px, 767px and 479px, with a fluid root font size that also steps at very wide viewports. At or below 991px the navigation becomes a full-height panel behind a menu button, mega-menu columns stack, and split sections become single column. At or below 767px the product grid drops to fewer columns and persona blocks stack full-width. At or below 479px type scales down further, cards go single column, and the hero keeps full viewport height with copy left-aligned. Touch targets for menu rows and card links stay comfortably tappable at 390px wide; nothing requires hover to be reachable.

## What does not exist
No pricing table, no testimonial carousel, no logo cloud, no blog or news section, no chat widget, no cookie banner, no video background, no countdown, no app-store badges in the hero, and no light-mode toggle. Do not invent a dashboard screenshot section; product imagery is placeholder boxes only.

## Build
One static page, semantic landmarks (header, nav, main, section, footer), CSS custom properties for the seven palette values, fluid type via clamp-style scaling, and small vanilla script only for the mega menu, mobile panel, product filter and scroll-into-view reveals. Respect reduced-motion preferences by disabling the rise/fade reveals. All imagery is labelled placeholder boxes with descriptive alt text; all links use `.example` hosts.

## Verify
Check: hero fills the viewport on desktop and mobile; mega menu opens for each primary item and the chevron rotates; product search filters cards and the underline animates on focus; value items reveal once on scroll; no horizontal scroll at 390px; footer small print is present and muted; no real brand names, no consent banner, and no hex values beyond the seven listed.
