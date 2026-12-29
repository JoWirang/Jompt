---
title: Loopwell — Checkout and Payments Platform
sourceUrl: https://lassocommerce.com
siteType: SaaS
author: tole
tags: checkout, payments, saas, landing page, dashboard mockups
---

# Loopwell — Checkout and Payments Platform

## Role

You are a senior front-end engineer and product designer building a single, polished marketing landing page for a fictional checkout-and-payments platform. You work from the specification below only: every brand name, person, product, price, and line of copy in this document is invented, and you must keep it that way. Build the page as one self-contained front end with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for scroll reveals, tabs, an accordion, a pricing toggle, and a logo marquee. No backend, no real payment processing, no external assets.

## Goal

Recreate the feel of a confident, playful, product-led SaaS homepage: a light, airy page with deep navy ink, a bright blue primary, and a warm western-tinged accent system (a small cowboy-hat motif, a hand-drawn underline, a rolling tumbleweed). The page sells one idea — merchants should own their checkout instead of renting it — and proves it with large, detailed, animated product mockups rather than stock photography. Every section pairs a short, punchy headline with a working-looking interface panel built from labelled placeholder boxes, tiny charts, toggles, and form fields. Motion is a first-class part of the design: headlines arrive word by word, mockup parts assemble in staggered sequence, tabs auto-cycle, and a payment-method marquee drifts continuously.

## Rules

- All copy, names, numbers, and prices are fictional; do not substitute real companies, real payment brands, or real people anywhere.
- Use only the seven measured hex colours listed in §1. Every other colour must be a tint or transparency of those, expressed with opacity or `color-mix`, never a new hex value.
- Type is described by character only. Do not load or name proprietary typefaces; use system font stacks that match the described character.
- Media are labelled placeholder boxes (for example `[Product photo]`, `[Provider logo]`, `[Chart]`). Never hotlink images and never draw fake brand logos.
- Email addresses and links use the `.example` suffix only, for example `hello@loopwell.example`.
- Do not build a cookie or consent banner of any kind.
- Respect `prefers-reduced-motion`: when it is set, content appears in its final state with no entrance animation, no marquee drift, and no auto-cycling tabs.
- Every animation duration in §8A is measured. Do not invent additional millisecond values; anything not listed there should either reuse a listed duration or not animate.
- Keep the page fully usable with JavaScript disabled: all copy and mockup content visible, accordion answers readable, pricing readable.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, used for everything):

- Ink navy `#000f23` — headlines, body text at reduced opacity, dark footer panel, borders at low alpha.
- Primary blue `#2878eb` — primary buttons, links, active tab indicator, chart line, focus rings.
- Accent pink `#eb2866` — small highlights only: the hand-drawn underline stroke, sale badges, one chart series, the "New" pill dot.
- Paper white `#fff` — page background and card surfaces.
- Mist grey `#f7f8f8` — alternating section wash, mockup chrome, input fills.
- Hat yellow `#ffc53a` — the cowboy-hat motif and tiny celebratory details; never body text.
- Indigo `#4b56c4` — secondary chart series and the assistant-chat avatar.

Derived tones come from ink navy at roughly 58% opacity for secondary text, 8–14% for hairline borders, and blue at 10% for soft fills. Shadows are large, soft, and navy-tinted, never pure black.

Type character: headlines use a warm, slightly old-style serif with tight letter-spacing and generous line-height near 1.05, set large (clamp roughly 2.6rem to 4.5rem for the hero). Interface text, body copy, and mockup labels use a neutral grotesque sans with tabular numerals for prices and metrics. Eyebrow labels are small sans, uppercase, letter-spaced, in blue or muted ink. Numbers inside mockups are semibold sans. A monospace is used only for the tiny connection status line in the assistant panel.

Layout rhythm: a centred column with a maximum width near 80rem, wide side gutters, sections separated by hairline rules and large vertical padding. Cards have 16–24px radii and 1px navy-alpha borders. Buttons are pill-shaped; the primary button is solid blue with white text, the secondary is white with a navy-alpha border.

## Header and navigation

A slim sticky header, 56px tall, white at slight translucency with a hairline bottom border. Left: the Loopwell wordmark as a labelled placeholder `[Loopwell logo]` beside a tiny hat-yellow cowboy-hat glyph that idles with a gentle tip (see §8A). Centre: a "Products" button with a chevron that opens a dropdown panel listing four fictional modules — Checkout Builder, Smart Routing, Optimizers, Insights — each with a one-line description and a small icon placeholder; plus a plain "Pricing" link. Right: "Log in" text link and a solid blue pill button "Book a call". Above the header content, a thin announcement strip reads "New — Launching smart routing" with a pink dot. On narrow screens the centre nav collapses away, leaving logo, "Book a call", and a menu button; the dropdown behaviour on small screens is not recorded, so use a simple stacked panel.

## Hero

Centred, generous top padding, on paper white with a very soft mist-grey radial wash behind the mockup. Eyebrow pill: "New · Launching smart routing". The H1 is a serif statement in the spirit of "Make ownership the default at checkout." with the word "ownership" carrying a hand-drawn pink underline that draws itself in. Inline in the headline, three tiny formatting buttons labelled B, I, and U sit like a text-editor toolbar — a playful nod to editing your own checkout; clicking them toggles bold, italic, and underline on the following word, with a springy press (see §8A). A muted sans subline explains open infrastructure for running checkout on your own terms. One primary pill button, "Book a call", centred below. A row of three small feature chips follows: "Subscriptions", "One-click upsells", "Global payments", each with a tick glyph that pops in. Headline words rise one by one with a 26ms stagger; the underline draws over 700ms.

## Checkout builder mockup

Directly under the hero, a large browser-like panel showing a fictional checkout editor. Left rail: tabs "Content", "Style", "Configure" and a list of toggleable blocks — Logo, Button, Urgency banner, Reviews, Promo code, Checkout form, Affirmation box, Order bumps, Payment methods — each row with a drag handle placeholder and a switch. Centre: a realistic checkout preview with an urgency countdown bar ("09:12 remaining for your order"), express-checkout placeholder buttons, contact and delivery fields, a shipping-protection add-on priced at $4.49, payment method placeholders, and policy links. Right: an order summary with two fictional products ("Dune Wash Sweatshirt", $68.40; "Canvas Buckle Cap", $14.00), a promo field, subtotal, savings line in pink, and a total. Under the preview, three trust rows ("2-day shipping", "Hassle-free returns", "Made with care") and one short customer review card attributed to an invented reviewer. The whole panel assembles part by part on scroll into view: rows rise, the summary fades, bars grow. A caption strip beneath reads "Seamless integration across all your apps" with a row of `[App logo]` placeholders.

## Platform section

Eyebrow "Platform". Serif H2 in the spirit of "Build, route and optimize your checkout." Below, a bento grid of five cards, each with a heading, one muted sentence, and a miniature interface vignette built from placeholder boxes:

1. "Checkout your way" — a settings panel with toggles for rewards, affirmation box, reviews, state selection, phone requirement, and a logo upload row with size options Tiny / Small / Medium / Large.
2. "Scale without limit" — a volume split bar across four fictional providers (NorthPay 45%, BlueRail 30%, CardNest 18%, PayHarbor 7%) with a "+34.7%" badge; the bar segments grow from zero height on reveal.
3. "Grow revenue with insights" — metric tiles (checkout sessions, orders placed, conversion rate, total revenue) each with a small percentage delta, plus a line-chart placeholder.
4. "Protect your revenue" — a single order row flagged "Blocked — fraud detected" with a warning glyph.
5. "Earn more from every sale" — two upsell offer cards with invented products, struck-through prices, discount percentages, and editable offer-price fields.

Cards lift slightly and deepen their shadow on hover. A tab row above the grid (Checkout Builder / Smart Routing / Optimizers / Insights) auto-cycles every 5000ms with a progress fill, pausing on hover or focus; selecting a tab swaps the highlighted card group.

## Volume and routing section

Serif H2 in the spirit of "Send volume. We can handle it." Three columns with icon placeholders: "Smart scaling" (spread volume across processors), "400+ payment methods" (matched to customer location and habits), and "Smart routing" (traffic sent through personalised funnels). A primary "Book a call" button sits under the columns. A small tumbleweed glyph rolls across the section divider on a long loop (see §8A); it is decorative, aria-hidden, and disabled under reduced motion.

## Assistant section

Serif H2 in the spirit of "Ask your store anything, anywhere". Copy explains connecting an AI assistant to Loopwell through a connector so merchants can ask about revenue, drop-off, or traffic sources. The visual is a chat panel: header "Your AI assistant" with a monospace status "loopwell · connected", a user bubble asking for this month's total revenue, and an answer bubble with an invented total, a three-row source breakdown with percentages, and a small bar chart with axis labels. Below, a disabled-looking input reading "Ask about your Loopwell data…". The answer rows rise in sequence when the panel scrolls into view; the chart bars grow.

## Pricing section

Serif H2 in the spirit of "Pricing that pays for itself", with a muted subline. A segmented toggle switches Annual (with a "-25%" badge) and Monthly; prices cross-fade and count between values without layout shift. Two cards: "Grow with Loopwell" at $129 per store/month billed annually or $169 billed monthly, listing global payment solutions, upsells and order bumps, full page customisation, funnel routing, reporting, custom dashboards, chargeback mitigation, fraud protection, AI-powered optimisation, and a 1.2% per-transaction fee; and "Enterprise" at "Custom" for merchants above an invented monthly volume threshold, listing everything in Grow plus lower fees, a dedicated account manager, priority support, and custom integrations. Each card ends with a "Book a call" button; the Grow card is visually primary with a blue border and soft shadow.

## FAQ section

Serif H2 in the spirit of "You have questions, we have answers." with a line inviting visitors to book a call. Five accordion items with invented-but-plausible answers: whether a developer is needed, whether the current store builder can stay, whether merchants can bring their own merchant account, how order bumps differ from post-purchase offers, and why split-test the cart at checkout. One item open at a time; the panel expands with a grid-rows transition and the chevron rotates (see §8A). Answers are present in the DOM and readable without JavaScript.

## Reroute section and payment marquee

Serif H2 in the spirit of "No transaction left behind." Copy explains that when a processor declines, Loopwell reroutes the payment under rules the merchant controls. A horizontally scrolling marquee lists fictional payment-method names and `[Payment logo]` placeholders — wallet marks, card schemes, and regional methods, all invented labels — duplicated once for a seamless loop, drifting over 40000ms, pausing on hover. Beside it, a second, smaller checkout preview card repeats the countdown bar, contact fields, and order summary in compact form to reinforce the product.

## Closing call to action and footer

A full-width ink-navy panel with rounded top corners. Serif H2 in the spirit of "Ready to catch every sale?" in white, three stat chips ("400+ payment methods", "20+ processors", "1.2% per transaction"), a short paragraph, an email input with a "Contact sales" button, and the hat motif tipping once when the panel enters view. The footer inside the same panel has four link columns — Product, Resources, Company, Socials — with fictional links (`hello@loopwell.example` for contact), a small print line, and policy links. Form submission is a front-end no-op that shows a polite inline confirmation; it never sends data anywhere.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. One shared easing, `cubic-bezier(0.32, 0.72, 0, 1)`, drives nearly every entrance; a spring easing with a slight overshoot (peak about 1.038) drives ticks, dots, and button presses. Base tokens measured in the stylesheet: reveal 280ms, enter 448ms, part 378–520ms, hover-in 140ms, hover-out 220ms, press-in 90ms, press-out 340ms.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Page load | Hero headline words | Rise 0.34em and fade in, staggered 26ms per word | 448ms |
| Page load | Hero subline and button | Fade and rise 6px, delays up to about 760ms | 280ms |
| Page load | Hand-drawn underline | Clip-path draw from left | 700ms |
| Page load | Feature-chip ticks | Scale from 0.4 with spring overshoot | 260ms |
| Page load / idle | Header hat glyph | Gentle tip and settle, infinite loop | 4200ms |
| Hover | Header hat glyph | Larger tip and settle (stylesheet only; not observed rendered) | 1000ms |
| Scroll into view | Section headlines | Word-by-word rise, 26ms stagger | 448ms |
| Scroll into view | Mockup and card parts | Rise 12px and fade, delays 160–1352ms | 378ms (some 420ms, 460ms) |
| Scroll into view | Bars, chart columns | Grow from scaleY 0, origin bottom | 378ms |
| Scroll into view | Drawn rules and chart lines | Clip-path or background-size draw | 420ms |
| Scroll into view | Badges and pills | Pop from scale 0.86 | 520ms |
| Scroll into view | Whole panels | Rise by an 18px shift and fade | 448ms |
| Auto-cycle | Platform tabs | Progress fill 0 to 1, linear, then advance | 5000ms |
| Continuous | Payment marquee | Translate -50% for seamless loop, linear, infinite | 40000ms |
| Continuous | Tumbleweed glyph | Roll across, spin 1800deg, hop (stylesheet only; not observed rendered) | 11000ms |
| Hover | Buttons, links, cards | Background, border, colour, shadow cross-fade | 140ms in, 220ms out |
| Press | Buttons incl. B / I / U toggles | Translate/scale dip, spring release | 90ms in, 340ms out |
| Click | FAQ accordion | Grid-rows expand, padding, chevron rotate | 280ms |
| Click | Pricing toggle | Price and label cross-fade | 200ms |
| Click | Products dropdown | Opacity and visibility fade | 200ms |
| Hover | Chart points | Readout fade and rise 4px; dot spring pop (stylesheet only) | 140ms readout, 260ms dot |
| Any | Loading spinner | Rotate 360deg linear infinite (stylesheet only) | 1000ms |

Anything not listed — for example the mobile menu open animation and the exact dropdown item stagger — was not recorded; reuse the 200ms fade or leave it unanimated rather than inventing a value.

## Responsive

Breakpoints measured in the stylesheet sit near 40rem, 48rem, 64rem, 80rem, and 96rem. The layout was verified rendered at 1440×900 and 390×844; intermediate widths follow the breakpoint rules but were not individually verified. At desktop width the builder mockup shows rail, preview, and summary side by side, the bento grid uses two to three columns, and pricing cards sit in a pair. At phone width everything stacks to one column: header keeps logo and call-to-action only, the mockup rail becomes a horizontal chip row above the preview, the order summary moves below the form, bento cards and pricing cards stack, and the marquee keeps drifting. Headline sizes clamp down so the serif never overflows; mockup text may shrink but must stay legible, and tap targets stay at least 40px tall. Page height grows substantially on mobile because of stacking; that is expected.

## What does not exist

- No real checkout, cart, account, or payment functionality; every form is decorative.
- No real brand logos, provider names, app icons, or payment marks — placeholders and invented labels only.
- No photography, video, or illustration beyond the hat glyph, underline stroke, and tumbleweed motif.
- No cookie banner, consent dialog, chat widget, or newsletter popup.
- No blog, documentation, or secondary pages; footer links are inert `.example` placeholders.
- No dark mode; the navy closing panel is the only dark surface.
- No pricing calculator, currency switcher, or language selector.

## Build

Build one page with semantic landmarks (`header`, `main`, `section`, `footer`), a single H1, and H2 per section. Implement reveals with an IntersectionObserver that adds an "in" class once per element; initial hidden states must only apply when JavaScript is running and reduced motion is not preferred, so content is never trapped invisible. Headline word-splitting happens in script, preserving the original text for assistive technology via `aria-label` on the heading and `aria-hidden` on the split spans. The tab auto-cycle uses a 5000ms timer driving a CSS progress fill, pauses on hover, focus, and when the tab is hidden, and stops entirely under reduced motion. The marquee duplicates its list once, translates -50% over 40000ms linear infinite, and pauses on hover. The accordion uses buttons with `aria-expanded` and grid-template-rows animation at 280ms. The pricing toggle swaps price text with a 200ms cross-fade and updates the billing caption. The B / I / U hero toggles flip `aria-pressed` and apply the corresponding style to the target word. Placeholder boxes get dashed navy-alpha borders, mist-grey fills, and centred muted labels. Focus states are a 2px blue outline offset by 2px, visible on every interactive element.

## Verify

Check that the page renders completely with JavaScript disabled and under `prefers-reduced-motion`, with no invisible content. Confirm only the seven §1 hex colours appear in the stylesheet. Confirm every duration in the code matches a value in §8A and no other millisecond values were introduced. Tab through the header dropdown, hero toggles, tabs, pricing toggle, and accordion, verifying visible focus and correct `aria-expanded` / `aria-pressed` states. Resize through 1440×900 and 390×844 and confirm the mockup, bento grid, and pricing stack without overlap or horizontal scrolling. Confirm the marquee loops seamlessly, pauses on hover, and that all email addresses and links use `.example`. Finally, search the finished page for any real company or payment-brand name and remove it if found.
