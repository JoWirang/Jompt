---
title: Quaystone — Cover in Tune with Frontier Tech
sourceUrl: https://www.native.inc/
siteType: Landing Page
author: tole
tags: insurance, fintech, brokerage, editorial, marquee
---

# Quaystone — Cover in Tune with Frontier Tech

## Role

You are a senior front-end engineer and interaction designer rebuilding a single marketing homepage as a faithful, self-contained replica. The fictional company is Quaystone, an independent specialist insurance broker for digital-asset firms and emerging-technology businesses. Every brand name, person, quotation, statistic, client reference, address, and regulatory statement in your build must be the fictional copy supplied in this specification. Do not import real logos, real photographs, real client marks, or real legal text. Where the reference uses photography, illustration, award badges, or partner logos, use clearly labelled placeholder boxes with the exact label text given here, sized and positioned as described, so the layout rhythm survives without any real asset.

## Goal

Produce one long, confident, editorial homepage that sells specialist cover to frontier-technology teams. The page must feel like a serious City brokerage that happens to speak fluent protocol: mostly warm off-white and soft charcoal, very large calm headlines, generous vertical breathing room, hairline rules, numbered arguments, and sudden controlled bursts of acid yellow-green, vivid orange, and violet. A visitor should understand within the first viewport that this broker insures what comes next, then be walked through what it does, a client endorsement, three numbered reasons it is different, three proof cards, a products/services/industries triptych, an endlessly repeating industries ticker, and a final expert-contact call to action above a dense legal footer with a newsletter form.

## Rules

- Build a single page only. Navigation items, mega-menu links, footer links, and calls to action are visual and may point to in-page anchors or to `https://quaystone.example/...` addresses; they must not lead to a real company.
- Use only the fictional copy in this document. Invent no additional claims, prices, clients, awards, or people.
- Use at most the seven measured hex colours listed in §1. Every other colour must be described in words or derived as a translucent version of one of those seven.
- Do not name or load any real typeface. Describe and approximate the type by character only, using a locally available serif/display stack for headings and a clean grotesque sans stack for body text.
- Media is placeholder boxes only: a bordered or softly filled rectangle carrying a centred label such as `[Placeholder: award badges row]`. No external images, no stock photography, no generated imagery, no icon fonts. Small arrows and the burger strokes may be drawn with CSS or inline SVG.
- Never replicate a cookie banner, consent dialog, age gate, or newsletter pop-up. The only form on the page is the footer newsletter field.
- Motion must follow the §8A Motion Table exactly. Anything marked "not recorded" must be built static or with an un-timed, unobtrusive state change; do not invent durations for it.
- Keep the page usable with JavaScript disabled for reading: all copy must be present in the initial HTML, with animation as progressive enhancement.
- Respect `prefers-reduced-motion`: stop the ticker, the stroke-fill loop, and reveal animations, and show all content in its final state.
- Email addresses, if shown, use the `.example` suffix only, for example `hello@quaystone.example`. Never use a real domain.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Soft charcoal ink and dark surfaces: `#343434`
- Vivid signal orange, primary accent and call-to-action emphasis: `#FF4D00`
- Acid yellow-green, highlight panels and ticker energy: `#DCF251`
- Pure white, cards and reversed text: `#FFFFFF`
- Electric violet, secondary accent for selected cards and links: `#6F57FF`
- Warm off-white page ground: `#FAFAFA`
- Pale salmon, soft tint panels and hover washes: `#FFBA92`

All other tones are words or translucency: mid greys for secondary text and hairlines are charcoal at reduced opacity; pale grey-blue panel fills are a desaturated grey described in words; the deep footer ground is charcoal darkened in words. Do not introduce additional hex values anywhere, including shadows, borders, focus rings, and placeholder fills. Focus rings use the orange. Selection colour is acid yellow-green behind charcoal text.

Type is described by character only. Headings use an elegant, editorial serif-display voice with a true italic companion: high contrast, calm, slightly literary, set tight with near-zero letter-spacing and a line-height close to 1.05 at display sizes. Body and interface text use a plain, neutral grotesque sans with regular, semibold, thin, and italic companions; it should feel engineered rather than friendly. Eyebrow labels, numbered markers, and ticker items may use the sans in uppercase with modest tracking. Measured size steps to honour: display headlines reach roughly 72–80px on desktop, section headlines around 48–56px, lead paragraphs 24–32px, body copy 18px, small interface text 14px, and legal text 12px. Buttons are 14px sans, semibold, sentence case. Corner radii are restrained: 4px on small controls, 8px on cards, 16px on large panels, and fully round only on pill chips and circular arrow buttons.

Spacing follows a measured scale: 4, 8, 16, 32, 64, 120, 240, and 300px steps, with the largest steps reserved for section separation on desktop. The fixed header is 68px tall on desktop and 52px on mobile. Content sits in a wide container with roughly 12px side padding at the header and more generous gutters in body sections; do not centre the page into a narrow column — the reference is full-bleed with edge-aware padding.

## §2 Fixed header and mega-menu

The header is fixed to the top, full width, transparent over the hero, with 12px padding, the fictional wordmark "Quaystone" at the left as text (never a copied logo), and a right-aligned desktop navigation. Top-level items, in order: "Cover products", "Services", "Industries", "Partnerships", "Risk Circle", "About", and "The Signal" (a journal label). The final element is a compact pill call to action, "Speak to an expert", about 36px tall, charcoal ground with white text, turning orange on hover. Header colour transitions are measured at 300ms ease-out; see §8A.

Four of the top-level items open a full-width mega-menu panel on hover or focus. Each panel has a left column with a heading, a "View all … →" link, and one sentence of framing copy, and a right area listing child links in two or three columns. Fictional panel content:

- Cover products — "View all products →" — "Explore regulated and on-chain solutions, both supervised and protocol-first." Children: Compute and Mining Cover; Bespoke Cover; Custody Cover; Cyber Cover; Directors' and Officers' Cover; Kidnap and Ransom Cover; Mergers and Acquisitions Cover; Professional Indemnity Cover; Property Cover; Regulated Decentralised-Finance Cover.
- Services — "View all services →" — "We help clients manage the full range of risk." Children: Token-Denominated Mutuals and Captives; On-Chain Underwriting; Product Innovation.
- Industries — "View all industries →" — "Helping businesses across all sectors." Children: Artificial Intelligence; Carbon Credits; Custodians; Decentralised Finance; Decentralised Physical Infrastructure; Exchanges; Financial Institutions; Layer Ones; Layer Twos and Scaling; Metaverse and Gaming; Mining; Collectibles, Tokenisation and Real-World Assets; Quantum Computing.
- Partnerships — "View all →" — "Access exclusive products through the Quaystone Network." Children: Partnerships for Brokers; Partnerships for Businesses.

"Risk Circle", "About", and "The Signal" are single links with no panel. On mobile the navigation collapses to a two-stroke burger at the right; opening it reveals a full-screen menu with accordion groups mirroring the same four panels, each accordion head a large sans heading with a plus/minus affordance, children as a simple stacked list, and the expert call to action pinned at the bottom. The burger strokes animate on toggle; the exact timing is governed by §8A. The header gains a solid off-white background and a hairline bottom rule once the page scrolls, and may hide on scroll down and return on scroll up; if you implement hide-on-scroll, keep the measured 300ms ease-out for its top/background change.

## §3 Hero

The hero occupies at least the first viewport on the warm off-white ground. A small eyebrow reads "Cover in tune with frontier tech". The display headline, set in the serif-display voice at the largest step, reads: "Quaystone is the independent specialist insurance broker for digital assets and emerging technologies." Italicise the words "independent" and "emerging" to mimic the reference's mixed roman/italic emphasis, with generous non-breaking spacing so phrases break into sculptural lines rather than a justified block. Beneath it, a single pill call to action, "Speak to an expert", charcoal on off-white, with a small right arrow that nudges on hover. To the right or below, depending on viewport, place a large labelled placeholder: `[Placeholder: abstract line artwork of interlocking arcs]` inside a softly tinted panel with 16px radius; inside it, an SVG stroke drawing may use the measured eight-second stroke-fill loop from §8A. Keep the hero almost empty otherwise: the confidence comes from scale and whitespace, not decoration. A thin scroll hint or hairline at the hero's bottom edge is optional; if present it must be static unless §8A records otherwise.

## §4 What we do

A two-column section: left, the heading "What we do" in serif at section size; right, two lead paragraphs at 24–32px. Fictional copy: "We help protocol teams and financial institutions get cover for digital-asset risks — including theft of private keys, smart-contract exploits, infrastructure failures, and more. Our solutions include fully regulated, market-backed policies, on-chain cover, or a mix of both." Second paragraph: "We also unlock liquidity for treasuries holding large token balances, providing risk-transfer solutions that enable infrastructure loans without moving the underlying assets." Separate this section from the hero with a hairline rule and the 120px spacing step on desktop. Words such as "private keys" and "smart-contract exploits" may be underlined with a 2px orange rule that fills on hover; the fill timing is in §8A.

## §5 Awards and endorsement

Heading: "Awards & Recognition". First, a row of three labelled placeholder boxes, equal width, 8px radius, pale grey fill described in words: `[Placeholder: commercial-lines award badge]`, `[Placeholder: insurance start-up award badge]`, `[Placeholder: technology and innovation award badge]`. Below, a large pull-quote in serif at 32–48px: "Listing on a public market raises the bar on every part of how a business is run, including its risk and insurance arrangements. Quaystone ran a disciplined global process and built a programme that fits us as we are today: a regulated, institutional asset manager operating at scale in digital assets. Their work is a good example of what specialist execution looks like in our sector." Attribution in sans: "Maren Ellison — Co-founder, President and Chief Executive, Northbeam Asset Group". The quotation marks are oversized serif glyphs in orange. A row of five small partner placeholders follows, labelled `[Placeholder: partner logo]` each, evenly spaced, greyscale in words, at reduced opacity until hovered.

## §6 Broking at the core — three numbered arguments

A statement headline in serif: "Broking is at the core of what we do — but almost nothing about our work looks like a typical brokerage." A "Speak to an expert" pill sits beneath it. Then three numbered rows, each separated by a hairline, each with a large two-digit marker ("01", "02", "03") in sans, a serif subheading, and a paragraph:

1. "Regulated or on-chain" — "We take a new approach to digital-asset cover. Our clients can choose from fully regulated, market-backed insurance, on-chain cover, or a custom blend of both — built around their needs."
2. "Complex risks" — "We often work with risks the legacy system cannot support. That might mean supporting a protocol building new use cases on a base-layer network, or a marketplace using a ledger to power machine-learning services."
3. "Tech defines us" — "We use modern technologies to make insurance work the way it should: transparent, fast, and built to scale. That means fewer delays, fewer black boxes, and a smoother experience for everyone involved."

Rows highlight with a pale salmon wash on hover. The number markers may count or slide in on scroll only as recorded in §8A; otherwise they are static.

## §7 Clients — matching the pace

Eyebrow: "Our clients". Heading: "Matching the pace of frontier tech". Three cards in a row on desktop, stacked on mobile, each white with 8px radius, a coloured top rule (orange, acid yellow-green, violet respectively), a serif card title, and body copy with one fictional statistic:

- "Regulated insurance" — "We bring institutional-grade protection to emerging models — like securing 100 million dollars of market-backed cover for a multi-institution custody model for long-term holders."
- "On-chain cover" — "For novel or hard-to-place risks that traditional models do not support, we build fully on-chain solutions. A 25-million-dollar facility for a decentralised compute network was structured in under a month and cost under two dollars to process."
- "Better insurance terms" — "Through the Quaystone Risk Circle, we reward companies with strong security practices with lower premiums and better coverage, including exclusive rates from specialist underwriters when vetted security vendors are used."

Each card ends with a text link "Read the story →" pointing to a `.example` address. Card hover lift and shadow timing follow §8A; do not add tilt or parallax unless recorded there.

## §8 The right fit — products, services, industries

Heading: "The right fit, whatever the risk". Three columns, each with a serif title, a paragraph, and a "View all →" link:

- "Products" — "We protect against the full range of risks — from established categories like liability, custody, and property damage to protocol-level threats like smart-contract exploits and slashing events."
- "Services" — "We offer end-to-end solutions — including regulated broking, on-chain capacity and underwriting, consulting, and product innovation — bridging traditional and decentralised markets."
- "Industries we work with" — "From autonomous organisations to decentralised exchanges, we team up with the best insurers around the world to solve the digital world's most complex risks."

Beneath, a lead line: "Experts across industries trust our expertise." Then the industries ticker: a full-bleed band, charcoal ground with off-white text (or acid yellow-green ground with charcoal text if the band needs to shout), carrying the repeating sequence "Financial Institutions · Mining · Ledger Developers · Collectibles · Tokenisation and Real-World Assets · Exchanges · Custodians · Gaming and Metaverse · Decentralised Physical Infrastructure · Decentralised Finance · Quantum Computing · Carbon Credits · Artificial Intelligence ·" repeated enough times to loop seamlessly. The sequence repeats many times in the reference markup; in the build, duplicate the list in the DOM only as needed for a seamless loop and mark duplicates `aria-hidden`. Ticker speed is governed strictly by §8A: if no duration was recorded, the ticker must still move only if a measured value exists; otherwise present it as a static, horizontally scrollable strip. Pause the ticker on hover and under reduced motion.

## §9 Expert call to action

A full-width panel, acid yellow-green ground, charcoal text, 16px radius inset from the page edges, containing the serif headline "Speak to an expert", one sentence — "Tell us what you are building and what keeps your risk team awake. We will reply within one business day." — and a charcoal pill button "Book a conversation" linking to `https://quaystone.example/contact`, plus a plain text option: `hello@quaystone.example`. Keep the panel otherwise bare; its colour is the decoration.

## §10 Footer

Charcoal ground, off-white text, generous top padding. Top area: the wordmark "Quaystone" as text, a labelled placeholder `[Placeholder: footer background artwork]` as a wide, low, translucent band, and four link columns:

- Contact: "Speak to an expert"; `hello@quaystone.example`.
- Company: Cover products; Services; Industries; About.
- Legal: Cookie Policy; Terms and Conditions; Privacy Policy. (Text links only — never a consent banner.)
- Social: LinkedIn; Warpcast-style community link labelled "Community"; X. All pointing to `.example` addresses.

Newsletter block: heading "Subscribe to our newsletter", line "Insights and updates you actually care about.", an email input with placeholder "Email", and a "Submit" button. Beneath, small print: "By providing your email address to Quaystone, you confirm your agreement to our Privacy Policy." The form must not submit anywhere real; on submit, show an inline fictional confirmation, "Thank you — please check your inbox to confirm." Legal block in 12px at reduced opacity, entirely fictional: "© 2026 Quaystone Broking Limited. All rights reserved. Quaystone Broking Ltd is a fictional company used for demonstration, registered office 12 Example Wharf, London. Cover is arranged through authorised partners; this page is a design replica and offers no regulated service. Complaints may be referred to complaints@quaystone.example." Do not reproduce any real company number, regulator reference, or street address.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Rows marked "not recorded" have no measured duration and must not be given invented timing.

| Trigger | Element | Effect | Duration / easing | Evidence |
|---|---|---|---|---|
| Page load / idle loop | Hero line artwork strokes | Stroke fill sweeps along the arcs, looping | 8000ms ease-in-out, infinite | Measured stylesheet keyframes |
| Scroll | Fixed header | Background and top position change as the solid state engages | 300ms ease-out | Measured stylesheet |
| Hover | Header call to action and pill buttons | Background colour shifts toward orange | 300ms ease-out | Measured stylesheet |
| Hover | Navigation items and text links | Opacity fades between resting and hovered states | 300ms ease | Measured stylesheet |
| Hover | Cards and menu children | Transform nudge / lift | 200ms ease-out | Measured stylesheet |
| Hover | Underlined key phrases | Underline width grows | 500ms cubic-bezier(0.19, 1, 0.22, 1) | Measured stylesheet |
| Hover | Link colour and padding | Colour shifts, padding expands | 100ms ease-out colour, 200ms ease-out padding | Measured stylesheet |
| Hover | Icon strokes (burger, arrows) | Stroke colour changes | 150ms ease-out | Measured stylesheet |
| State change | Panels, accordions, generic surfaces | All-property transition | 600ms ease | Measured stylesheet |
| State change | Small surfaces | All-property transition | 300ms ease | Measured stylesheet |
| Scroll into view | Section blocks (motion containers) | Reveal, staggered | 600ms, 300ms delay, cubic-bezier(0.25, 0.1, 0.25, 1) | Rendered capture, both viewports |
| Load / scroll into view | Headline and image blocks | Reveal with long stagger | 300ms, delays stepping 0–1500ms, cubic-bezier(0.25, 0.1, 0.35, 1) | Rendered capture, both viewports |
| Scroll | Sticky stacked cards | Card content transition, staggered | 500ms, delays 0 / 250 / 500ms, ease-out | Rendered capture |
| Continuous | Industries ticker | Horizontal loop | not recorded | — |
| Click | Mobile burger and accordions | Menu inner panels animate | 100ms ease-out | Rendered capture, mobile |
| Hover | Mega-menu panel | Panel appearance | not recorded | — |
| Load | Hero headline | Entrance choreography | 300ms with staggered delays, cubic-bezier(0.25, 0.1, 0.35, 1) | Rendered capture |

Rendered-capture summary: desktop and mobile both produced genuine started animations after excluding loader and consent artifacts, including the infinite eight-second stroke loop on two path elements, header top/background transitions, staggered block reveals, and sticky-card transitions. No consent control was clicked in either viewport.

Script-literal note: bundled scripts contain generic animation-library duration literals (for example 100–1500ms values and spring stiffness/damping pairs) that cannot be attributed to a specific visible element from the homepage alone; they are therefore not promoted into the table above. Only element-attributable, measured values are listed.

## Responsive

Measured breakpoints: at most 768px (mobile), 768–1024px (tablet), at least 1025px (desktop), with hover-only rules gated behind a hover-capable media query. Mobile: header 52px, burger menu with accordions, hero headline steps down toward 48px, all multi-column sections stack to one column, cards stack, ticker remains full-bleed, footer columns stack above the newsletter block, and section spacing compresses from the 120–240px steps toward 64px. Tablet: two-column arrangements where desktop has three, mega-menu children in two columns. Desktop: three-column cards and triptych, full mega-menu. Honest limits: the reference was inspected at desktop and mobile widths through rendered capture and stylesheet measurement; intermediate widths between the named breakpoints, landscape phones, and very tall viewports (the stylesheet contains tall-viewport rules at 1100px and 1500px minimum heights) were not individually verified, so behaviour there is interpolated from the measured breakpoints and marked not verified. Touch devices get no hover states; every hover-revealed panel must also open on focus and on tap.

## What does not exist

- No cookie banner, consent dialog, or privacy pop-up of any kind.
- No pricing table, quote calculator, login, dashboard, search, or checkout.
- No real logos, photographs, award badges, client marks, or map; placeholders only.
- No video, audio, canvas scene, or WebGL element on the homepage.
- No blog feed or article cards; "The Signal" is a navigation label only.
- No chat widget, floating action button, or back-to-top control.
- No second page: every link is an anchor or a `.example` address.

## Build

Build one self-contained page with semantic landmarks: `header`, `nav`, `main`, one `section` per numbered part above, and `footer`. Use CSS custom properties for the seven palette values and the spacing scale; no other hex values anywhere. Implement the mega-menu with hover plus focus-within, the mobile menu with a button toggling `aria-expanded`, accordions with buttons and `aria-expanded`, and the ticker with a duplicated `aria-hidden` list only if §8A gives it a measured duration, otherwise as a static scrollable strip. Reveal-on-scroll uses the recorded 600ms / 300ms-delay and 300ms staggered values from §8A; content must never depend on it to become visible if scripting fails. The hero stroke loop uses the measured 8000ms ease-in-out infinite keyframes. All copy comes from this specification verbatim, including fictional statistics and legal text. Placeholder boxes carry their labels as visible text and `role="img"` with an equivalent `aria-label`.

## Verify

- Search the finished source: the only occurrence of the reference domain is the `sourceUrl` line of this prompt, and no real brand, client, person, or regulator name appears anywhere in the build.
- Count hex values in the stylesheet: at most the seven listed in §1, each spelled exactly as given.
- Check every duration in the build against §8A; anything not in the table must have no invented timing.
- Resize through 390px, 768px, 1024px, and 1440px widths: header heights 52px/68px, stacking, burger below desktop, no horizontal overflow except the ticker strip.
- Keyboard-only pass: mega-menu opens on focus, accordions toggle, focus ring is the orange and always visible, newsletter form is labelled.
- Reduced-motion pass: ticker and stroke loop stopped, all content visible, no reveal dependency.
- Confirm no cookie banner, no external assets, no real links, and that the newsletter confirmation is fictional and inline.
