---
title: Meridian Treasury — Global Accounts for Ambitious Companies
sourceUrl: https://ebury.com/
siteType: Business & Services
author: tole
tags: fintech, global payments, multi-currency accounts, fx hedging, business platform
---

# Meridian Treasury — Global Accounts for Ambitious Companies

## Role

You are a senior front-end engineer and product designer building a polished marketing homepage for a fictional international business-finance platform. Work as if handing the finished page to a growth team that will judge it on clarity, trust, and how effortlessly a finance lead can understand four product lines in one scroll.

## Goal

Build a single-page marketing site for "Meridian Treasury", a fictional platform that lets companies open local-currency accounts abroad, send and receive cross-border payments, protect margins from currency swings, borrow working capital, and automate treasury work through APIs. The page must feel calm, premium, and corporate without feeling cold: warm off-white surfaces, near-black warm ink, a pale aqua accent used sparingly, generous white space, large confident headlines, and product imagery presented as tidy labelled placeholder panels. A visitor should leave understanding the four products, the scale proof points, the feature story, and the security posture, with one repeated call to action: "Get started".

## Rules

- Every brand, company, person, product name, statistic, testimonial, price, and sentence of copy on the page is fictional and written for this build. Do not reuse real company names, real customer logos, or real regulatory claims.
- Use only the measured colours listed in §1. Do not introduce additional hex colours anywhere in the build.
- Describe type by character only: a clean humanist sans for body and interface text, paired with a slightly more distinctive geometric-grotesque sans for large display headlines. Use system-available equivalents; do not load or name proprietary typefaces.
- All media is rendered as labelled placeholder boxes (for example "Placeholder: dashboard preview panel" or "Placeholder: photograph of two finance professionals at a laptop"). No external images, no stock-photo URLs, no embedded third-party widgets.
- Any email address or external link shown in the footer uses a `.example` address or domain only, such as `hello@meridian-treasury.example` or `https://meridian-treasury.example/help`.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget, no exit-intent overlay.
- No fake live data: exchange rates, balances, and counters shown inside placeholder panels are static fictional illustrations, clearly part of the mock interface.
- Motion follows the measured timings in §8A exactly. Anything not listed there either does not animate or uses a plain instant state change; never invent extra durations.
- Respect `prefers-reduced-motion`: disable the logo-strip marquee, the glass-badge drift, the pinned feature image cross-fades, and the stacked-card scaling when reduced motion is requested.
- The page is fully responsive and keyboard navigable: dropdown menus open on focus as well as hover/click, accordion footer groups are real buttons with expanded state, and focus rings are always visible.

# Replica Specification

## §1 Palette and type

Measured palette — these seven values are the only hex colours permitted in the build:

- Warm near-black ink `#231f20` — primary text, primary button background, dark section surfaces.
- Pure white `#fff` — page background, cards, text on dark surfaces.
- Pale aqua `#9ff6f3` — the signature accent: highlight chips, active tab underline, small glows behind the hero panel, tick marks, and hover washes. Use it as a light tint, never as body text on white.
- Muted steel blue `#73b0ca` — secondary accent for links on light surfaces, chart lines inside placeholder panels, and icon strokes.
- Warm charcoal `#433d3f` — secondary headings, footer background gradient partner to the ink, and dark card surfaces.
- Light warm grey `#ededed` — section banding, card borders, placeholder panel fills, and divider lines.
- Mid warm grey `#7b7477` — secondary body text, captions, stat labels, and placeholder labels.

Type scale, measured from the source design tokens: display headline around 4rem with tight 1.15 line-height; section headlines around 3.5rem; sub-headlines around 3rem; card titles between 1.5rem and 2.25rem; lead paragraphs 1.125rem; body text 0.875rem–1rem with 1.4–1.45 line-height; small labels and captions 0.75rem. Headlines use the display sans at regular-to-medium weight with tight letter spacing, sentence case, never all-caps except for tiny eyebrow labels which are uppercase, 0.75rem, and letterspaced. Body copy uses the humanist sans at 400 weight, with 500 for emphasis, links, and button labels.

Shape language, measured: corner radius steps of 0.25rem (chips), 0.5rem (inputs and small cards), 0.75rem (standard cards), 1.25rem (large feature panels), and fully round pill shapes for buttons and badges. Borders are 1px in the light warm grey. Shadows are soft, low, and warm-tinted, used only under the sticky header once it solidifies and under elevated product cards.

Layout rhythm: a centred container with wide side padding on desktop, sections separated by large vertical padding, two-column splits for hero and feature rows, four-up grids for product and security cards collapsing gracefully, and left-aligned text almost everywhere — this is a left-aligned, editorial-corporate page, not a centred landing page.

## §2 Sticky header with mega dropdowns

A sticky top header, transparent-to-solid: it begins blended with the hero surface and gains a white background plus a soft shadow once the page scrolls or a dropdown opens. Left: the fictional wordmark "Meridian Treasury" in the display sans with a small aqua square-dot mark. Centre-left navigation: "Products", "Solutions", "Resources", and "Company", each opening a wide mega dropdown panel. Right: a language selector button showing "en", a quiet "Log in" text link, and a pill-shaped primary button "Get started" in ink with white text.

The Products mega dropdown is the richest: a left column of four product tabs (Global Accounts, Protect, Financing, Connect) and a right pane that swaps content per tab, each pane listing three to four sub-features with a one-line description and a small arrow that rotates on hover, plus an "Explore" link at the foot of the pane. Solutions lists company-size and industry groupings in plain columns. Resources and Company are simple two-column link lists. A dimmed backdrop fades in behind the open dropdown, covering the page below the header. On mobile the header collapses to wordmark, "Get started", and a menu button opening a full-height panel with expandable groups mirroring the same structure.

## §3 Hero: headline, glass badge, platform panel

The hero sits on white with a very soft aqua-tinted wash in one corner. Above the headline, a small pill-shaped "glass" badge with a translucent gradient sheen that slowly drifts across it; the badge reads "New: faster settlement tools" with a small arrow, and on hover a brighter glint sweeps the badge text. The headline, in large display type, reads along the lines of "Global accounts built for ambitious companies". Beneath it, a lead paragraph explains in one sentence that the platform simplifies international payments, manages currency risk, and unlocks working capital from a single dashboard. Two calls to action follow: the ink pill "Get started" and a quieter outlined pill "Talk to sales".

Below the copy, a wide placeholder panel labelled "Placeholder: platform dashboard preview showing multi-currency balances, cards, hedging and integrations" presented inside a rounded 1.25rem frame with a soft shadow, slightly overlapping the next section's band. Small floating stat chips in aqua and white may sit on the panel corners (fictional figures only, such as "38 currencies held" or "Settlement in minutes"). The hero composition is left-aligned copy over a full-width panel, not a split screen.

## §4 Proof strip: trusted-by marquee and key numbers

Directly under the hero, a quiet line "Trusted by ambitious businesses globally" precedes an infinite logo marquee: a single row of fictional company wordmarks (invented names in varied type styles, rendered as text, never real logos) scrolling continuously and seamlessly, pausing under reduced-motion. The track is duplicated so the loop has no visible seam.

Beneath the marquee, a row of five key statistics with large display numerals and small grey captions, for example: a fictional processed-volume figure in the tens of billions, "130+ currencies supported across 150+ countries", "40+ offices worldwide", "1,800+ team members", and "20,000+ active clients in the past year". The numerals animate as rolling digit strips when the strip first enters the viewport, settling on the final value; after that first reveal they stay still.

## §5 Products: four stacked product cards

Section heading "One platform for global payments and FX" with a supporting paragraph naming the four capabilities in one breath. Then four large product cards, each a wide rounded panel with a left text column and a right visual column. As the visitor scrolls, each card sticks briefly and the next card slides over it, the covered card scaling down slightly — a stacked-deck effect. Card contents:

1. **Global Accounts** — "Simplify how you send, manage and receive money worldwide." Sub-features: Payments & Collections, Mass Payments, Corporate Cards, Accounting Integrations, each with a one-line fictional description. Link: "Explore Global Accounts". Visual: placeholder panel of an accounts dashboard with balances in several currencies.
2. **Protect** — "Shield payables and receivables from currency swings." Sub-features: Spot FX, Unified Payments and FX, Hedging Policies. Link: "Explore Protect". Visual: placeholder panel of a rate chart and a locked-rate card.
3. **Financing** — "Working capital that keeps up with your ambitions." Sub-feature: Supplier Payment Finance, described as fast, flexible credit that closes cash-flow gaps. Link: "Explore Financing". Visual: placeholder panel of an approved-credit summary.
4. **Connect** — "Build, integrate, and automate with powerful APIs." Sub-features: Business APIs, Software Integrations, Embedded Finance. Link: "Explore Connect". Visual: placeholder panel showing a grid of fictional integration tiles and a code snippet block with invented endpoint names.

Each card has its own soft tint derived from the palette (white, light grey banding, aqua wash, steel-blue wash at low opacity via the permitted hex values with alpha). Hovering a card gently fades in its lower detail row and shifts the visual panel's background tone; sub-feature rows show a rotating arrow on hover and the card image scales very slightly.

## §6 Feature story: pinned image, scrolling text

A two-column feature section headed "Supercharged with features you need to succeed globally". The left column holds a sticky placeholder image panel; the right column holds three stacked text blocks that scroll past it. As each text block reaches the middle of the viewport, the sticky panel cross-fades to the matching visual:

- "Go global, operate like a local" — open local accounts and receive funds in customers' preferred currencies without extra conversion fees. Link: "Explore local accounts". Visual: placeholder photograph of two professionals reviewing a laptop.
- "Stabilise your cash flows" — take control of currency fluctuations online or with a dedicated client manager. Link: "Discover hedging policies". Visual: placeholder tablet showing a hedging overview.
- "Streamline your workflows" — connect accounting software so bookkeeping reconciles itself. Link: "Explore integrations". Visual: placeholder grid of fictional software tiles.

On mobile the sticky behaviour is dropped: each text block is followed by its own image panel in normal flow.

## §7 Why us, security, call to action, and footer

**Why section.** Heading "Engineered for control, transparency, and efficiency" with a short lead line about moving past high fees and complex processes. Four tiles in a grid: "Customised solutions" (built for funds, sports, online sellers, charities, maritime and travel companies), "Dedicated support" (multilingual local expertise across many markets), "Real-time clarity" (balances and transactions in a single view), and a fourth tile on speed or coverage of your choosing, each with a small line icon in steel blue, a title, and two lines of fictional copy.

**Security section.** Heading "Your funds are safe and secure" with a lead line about enterprise-grade security. Four cards: "Secure" (two-factor authentication on every login), "Robust" (strong security and multi-level encryption), "Regulated" (services overseen by national authorities in the markets served — phrased generically, no invented licence numbers), and "Safe" (client funds held in separate safeguarded accounts). A small certification placeholder badge may sit beside the heading, labelled as a placeholder.

**Call-to-action banner.** A dark ink rounded panel with the heading "One platform for global payments, FX, and financing", one sentence inviting the visitor to open an account, and a white pill "Get started" button plus a quiet "Talk to sales" link. A soft aqua glow accents one corner of the panel.

**Footer.** A dark warm-charcoal footer opening with the tagline "Global growth, unlocked" in display type and the wordmark. Link columns mirror the header structure: the four products with their sub-pages, company-size and industry groupings, partners, company pages, resources, connect pages, platforms, and legal links. On mobile each column becomes an accordion group that expands and collapses smoothly. The footer closes with a language selector, contact and subscribe links using `.example` addresses, and a fine-print paragraph stating that products and services may not be available in all jurisdictions and that availability depends on local permissions and law — generic fictional wording, no real entity names.

## §8A Motion Table

All timings below are measured from the source page's own stylesheets and scripts. Anything not listed is not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load, continuous | Logo marquee track | Translates horizontally from 0 to −33.3333% of its width, looping seamlessly | 36000ms | linear, infinite | CDP rendered + CSS keyframes |
| Page load, continuous | Hero glass badge sheen | Background gradient position drifts from 130% to −30% and back | 3200ms | ease-in-out, infinite alternate | CDP rendered + CSS keyframes |
| Hover / focus | Hero glass badge text | Bright glint sweeps across the badge text once | 900ms | ease-out | CDP rendered (mobile) + CSS keyframes |
| Scroll | Sticky header | Slides / settles into its solid state (transform) | 350ms | cubic-bezier(.22, 1, .36, 1) | CDP rendered + CSS transition |
| Dropdown open/close | Header backdrop | Fades in/out behind the mega dropdown | 400ms | ease | CSS transition |
| Dropdown open/close (light header variant) | Dropdown panel and backdrop | Opacity fade | 200ms | ease | CSS transition |
| Header state change | Solid header bar | Background colour and shadow settle | 200ms | ease | CSS transition |
| Hover | Product tab in mega dropdown | Tab opacity change | 200ms | ease | CSS transition |
| Hover | Card / link image marked for scale | Image scales slightly (transform) | 300ms | ease | CSS transition |
| Hover | Arrow icon in links and rows | Arrow rotates (transform) | 300ms | ease | CSS transition |
| Hover | Brand-tinted background targets | Background colour shift | 300ms | ease | CSS transition |
| Menu / modal open-close | Navigation modal group | All-property state transition | 200ms | linear | CSS transition |
| Hover | Product card lower detail row | Fades in (opacity) | 800ms | ease-in-out | CDP rendered + CSS transition |
| Hover | Product card visual panel | Background colour shift | 800ms | ease-in-out | CSS transition |
| Hover | Product card video/visual layer | Background colour and opacity shift together | 800ms | ease-in-out | CSS transition |
| First scroll into view | Key-number digit strips | Rolling digits settle on final value (transform); intro pass runs slower than later updates | 900ms standard, 2000ms intro | cubic-bezier(.16, 1, .3, 1) | CDP rendered (2000ms intro) + CSS transition |
| Scroll (stacked deck) | Covered product card | Scales down to 0.95 as the next card slides over | 300ms | not recorded | JS literal |
| Scroll (feature story) | Sticky feature image panels | Cross-fade (autoAlpha) to the active block's visual | 500ms | power2.out | JS literal |
| Tap (mobile footer) | Footer link-list accordion | Grid rows expand/collapse | 600ms | ease | CDP rendered (mobile) + CSS transition |
| Hover | Video facade / poster layer | Opacity fade revealing the visual beneath | 400ms | ease | CSS transition |

Not recorded: hero entrance choreography timings, dropdown panel slide distance, marquee pause-on-hover behaviour, button press states, and any page-transition effect. Build those as instant state changes or omit them; do not invent durations.

## Responsive

Measured breakpoints: 479px, 767px, 991px, with wide-layout adjustments from 1280px, 1440px, and 1920px, and a tablet band between 768px and 991px. Behaviour by band:

- **Above 991px:** full header with mega dropdowns; hero copy left-aligned over a full-width dashboard panel; five statistics in one row; product cards in the stacked-deck scroll pattern; feature story with sticky left image; four-up why/security grids; footer link columns fully expanded.
- **768px–991px:** header navigation condenses (secondary links hide, dropdowns narrow); statistics wrap to two or three per row; product card text and visual columns stack with the visual below; feature story keeps two columns but with a smaller sticky panel; grids drop to two columns.
- **At and below 767px:** hamburger menu with expandable groups; hero headline steps down toward roughly 2.5rem; statistics become a two-column grid; the stacked-deck effect is simplified to normal stacked cards; feature story becomes text-then-image in flow; why/security grids become single column; footer columns become accordions with the measured 600ms expansion.
- **At and below 479px:** tighter side padding, full-width call-to-action buttons, smaller stat numerals, and the language selector moves into the menu panel.

Touch targets stay at least 44px tall, body text never drops below 0.875rem, and no horizontal scrolling occurs at any width — the marquee is clipped by its container.

## What does not exist

- No pricing table, no plan comparison, no per-transaction fee calculator.
- No live exchange-rate ticker, no real-time chart, no currency converter widget.
- No sign-up form, login form, or account dashboard beyond the static placeholder panels.
- No blog index, article cards, podcast player, or resource library on this page.
- No testimonial carousel with named customers; social proof is limited to the fictional logo marquee and statistics.
- No cookie banner, consent dialog, chat widget, or newsletter pop-up.
- No video autoplay with sound; any motion visual is a labelled placeholder panel.
- No search field, no app-store badges, no QR code.
- No dark-mode toggle; the page has one fixed light theme with dark footer and call-to-action panels.

## Build

Build one self-contained page (semantic HTML, one stylesheet, one small script) with no external assets, fonts, images, or libraries fetched at runtime. Structure the document as: skip link, sticky header with mega dropdowns, main containing hero, proof strip, products, feature story, why, security, and call-to-action sections in that order, then the footer. Use the §1 palette tokens as CSS custom properties and the measured radius and type steps as variables so the design system is explicit. Implement the marquee, glass badge, header states, dropdown fades, card hovers, digit strips, footer accordions, and reduced-motion handling in pure CSS using the §8A timings; implement only the stacked-card scaling, the sticky feature cross-fade, dropdown open/close state, mobile menu, and accordion toggling in script, honouring the measured 300ms and 500ms script timings. All copy is fictional, all media is labelled placeholder boxes with descriptive labels, and all links are inert anchors or `.example` addresses.

## Verify

- Header: scroll the page and confirm the header solidifies with its shadow; open each mega dropdown by hover, click, and keyboard focus, and confirm the backdrop fades and the product tabs swap panes.
- Hero: confirm the glass badge sheen drifts continuously, the glint sweeps once on hover/focus, and both calls to action are reachable by keyboard.
- Proof strip: confirm the logo marquee loops seamlessly with no jump, and the five statistics roll once on first view then stay settled.
- Products: scroll slowly through the four cards and confirm each sticks, is covered by the next, and scales to 0.95; hover each card and confirm the detail row and visual tone fade over 800ms.
- Feature story: scroll each text block through mid-viewport and confirm the sticky panel cross-fades to the matching visual over 500ms; on a narrow viewport confirm the in-flow layout instead.
- Footer: at mobile width, expand and collapse each accordion group and confirm the 600ms row animation and correct expanded states.
- Responsive: check 1440px, 991px, 767px, and 390px widths for layout breaks, horizontal scrolling, and text overflow.
- Accessibility: tab through the whole page checking visible focus, enable reduced motion and confirm the marquee, badge drift, cross-fades, and card scaling stop, and confirm every placeholder panel has a readable label.
- Content audit: confirm no real brand, company, person, product, or regulatory names appear anywhere, no hex colour outside the seven in §1 is used, and every email or external link uses `.example`.
