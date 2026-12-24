---
title: Aurora Loom — Woven Colour Blends in Your Canvas
sourceUrl: https://www.meshgradients.com/
siteType: Landing Page
author: tole
tags: design-tool, colour, plugin, pricing, faq
---

# Aurora Loom — Woven Colour Blends in Your Canvas

## Role

You are a front-end developer building a single-page marketing site for a fictional design-tool add-on. The page sells one small, focused utility: a plug-in that lets a designer weave smooth, multi-point colour blends directly inside a fictional vector design application called Canvasboard. The whole page is one long scroll with a top navigation bar, a hero, a feature walkthrough, a gallery of ready-made blends, two yearly pricing plans, a frequently-asked-questions block, and a closing call to action above a slim footer. Build it as a static page with no backend, no accounts, and no real checkout.

## Goal

Recreate the structure, rhythm, and feel of a cheerful indie design-tool landing page: big friendly headlines on a clean white ground, saturated colour-blend artwork doing the visual heavy lifting, pill-shaped call-to-action buttons that grow slightly on hover, and short benefit-led copy blocks that alternate with large labelled placeholder panels standing in for product screenshots and blend artwork. A visitor should understand in one scroll what the tool does, see examples, compare the single and team plans, get common questions answered, and reach a final download prompt.

## Rules

- Everything is fictional: the brand Aurora Loom, the host application Canvasboard, all people, prices, and copy are invented for this build. Do not use any real product, company, or person names anywhere.
- All artwork is a labelled placeholder box: a rounded rectangle with a soft multi-colour blurred blend painted in CSS and a small centred caption naming what the image would show, for example "Placeholder: editor panel with colour points". Never hotlink or invent image URLs.
- Links are inert anchors to page sections or to addresses ending in .example, such as hello@auroraloom.example. No real external destinations.
- No cookie banner, consent bar, pop-up, modal, newsletter form, or chat widget of any kind.
- Motion is limited to what the Motion Table records: short 200 ms ease-in-out transform and colour transitions on hover. Do not add parallax, marquees, carousels, scroll-jacking, entrance or scroll fades, or looping decorative animation — none of those were observed in the 24 Dec 2026 re-capture.
- Keep the layout a single centred column of generous sections; this is a one-page site with no routing, no search, and no filtering.

# Replica Specification

## §1 Palette and type

The page sits on a plain white ground with near-black text and one mid-grey for secondary copy. Two saturated accents carry the brand: a vivid violet used for primary buttons, links, and highlights, and a clear azure blue used for secondary accents and the team-plan emphasis. The blend artwork itself is the third colour source and is deliberately rainbow-adjacent: soft fields where violet melts into blue, pink, amber, and mint, always blurred so no hard edge survives. Measured palette values to use exactly:

- Violet accent: #540cfa
- Azure accent: #0073e2
- Ink text: #000000
- Page ground and reversed text: #ffffff
- Secondary grey text: #575757

No other hex values should be introduced for UI chrome; the placeholder blend panels may use soft CSS colour stops in words-to-colour terms (violet, azure, rose, amber, mint) derived from the two accents, kept pastel and heavily blurred.

Typography is a geometric-humanist sans-serif with rounded terminals and a friendly, slightly wide stance: bold weights for headlines, medium weight for body copy, never light. Headlines are large and tight — the hero headline around 54–64px on desktop, section headlines around 38–48px, feature headlines around 27–29px — with body text at 16–21px and small print at 12–14px. Line height is comfortable, roughly 1.3 for headlines and 1.5 for paragraphs. Buttons and labels use the bold weight at 16–20px. There is no serif, no monospace, and no uppercase tracking anywhere; the voice is sentence case throughout, including buttons.

Buttons are full pills with a 37px corner radius, filled violet or azure with white bold text, or white with a coloured label in reversed areas. Cards and artwork panels use large soft corners. Shadows are minimal to absent; separation comes from white space and the colour artwork, not from elevation.

## §2 Top navigation

A slim white header bar spans the width with generous side padding. On the left sits the Aurora Loom wordmark beside a small rounded-square logo placeholder filled with a violet-to-azure blend. On the right, a row of plain text links in ink: "How it works", "The collection", "Pricing", and "Aurora Loom for Canvasboard", followed by a violet pill button labelled "Get Aurora Loom". Links have no underline and no background; the pill is the only filled element in the bar. The header is not sticky in any dramatic way — it simply introduces the page — and on narrow screens the link row collapses away leaving the wordmark and the pill button.

## §3 Hero

The hero is centred text on white. A two-line bold headline reads "Creating woven colour blends has never been this easy." with a second, quieter line beneath: "And right inside Canvasboard." Under the headline sits one large violet pill button, "Start weaving now", with a smaller text link under it for the team option, "Get it for the team". Below the buttons, a wide hero artwork placeholder fills most of the column width: a rounded panel of blurred violet, azure, rose, and amber fields captioned "Placeholder: a woven colour blend filling a rounded card, editor panel alongside". The mood is bright and uncluttered; nothing competes with the headline, the single button, and the colour panel. A small line of reassurance copy may sit under the button noting the free trial, in grey 14px text.

## §4 How it works — feature walkthrough

A section headline, "Creating a woven colour blend has never been this easy", opens a sequence of four alternating feature rows. Each row pairs a text block (bold 27–29px headline plus a 16–20px paragraph in ink with grey supporting lines) with a labelled placeholder panel showing the relevant editor moment. Rows alternate left and right on desktop and stack text-above-artwork on mobile. The four features, in order:

1. "Set your weave, pick some colours" — copy explains placing colour points on a loose grid and watching the field blend curvingly between them, or starting from a ready-made blend in the collection. Placeholder caption: "Placeholder: colour points on a grid over a soft blend".
2. "A real weave. A real blend." — copy explains the blend is computed from a genuine three-dimensional woven surface with smooth bicubic colour interpolation, not circles under a heavy blur, with a playful tone. Placeholder caption: "Placeholder: wireframe surface bending through colour".
3. "Use them on any shape as a fill" — copy explains the result lands as an image fill usable on any layer, adjustable to fill, fit, tile, or stretch from the inspector panel. Placeholder caption: "Placeholder: blend applied inside a star and a blob shape".
4. "Tweak the blend as many times as you wish" — copy explains the recipe is stored safely inside the design file, so the designer, or anyone with the tool installed, can reopen and adjust it later. Placeholder caption: "Placeholder: reopening a saved blend for editing".

Between the rows, a short centred interlude line reads "Go light or go dark. The blend will follow." above a pair of side-by-side placeholder panels, one light-themed and one dark-themed, each captioned accordingly. A text link "See the collection" closes the section and anchors down to the gallery.

## §5 The collection

A section headline "The collection" with a supporting line inviting the visitor to use a ready-made blend to bootstrap a new creation. Below it, a grid of blend swatch placeholders: rounded rectangles, each a distinct soft colour field (sunset rose-to-amber, lagoon azure-to-mint, ultraviolet violet-to-pink, meadow green-to-cream, dusk indigo-to-coral, and similar), each captioned only with its fictional blend name such as "Apricot Dusk", "Lagoon Study", "Ultraviolet Picnic", "Meadow Static", "Coral Hour", and "Mint Meridian". The grid runs three or four across on desktop and two across on mobile, with even gutters. The swatches are display only — no filtering, no search, no download buttons. A closing line under the grid reads "More coming! Stay tuned for updates!" in bold, followed by a violet pill button "Get Aurora Loom".

## §6 Pricing

A centred section headline "Start creating woven colour blends in minutes" sits above two pricing cards side by side on desktop, stacked on mobile. A grey note above the cards states that both plans are yearly subscriptions and all updates are included. The left card is the team plan, visually emphasised with the azure accent: headline "Team licence", copy "A shared licence for the team, no matter how big it is.", a large price line "$44.99 /year" in bold, and an azure pill button "Get a team licence". Beneath it, a small text link asks "I want a single licence" and anchors to the second card. The right card is the single plan in violet: headline "Single licence", copy "A single licence, for just one designer.", price "$11.99 /year", and a violet pill button "Start weaving". Both cards are white with a hairline grey outline, large soft corners, and centred text. A reassurance line under the cards notes the fully functional 7-day free trial. No toggle between monthly and yearly exists, because only yearly plans are offered.

## §7 Frequently asked questions

A section headline "Frequently Asked Questions" introduces a simple stacked list of question-and-answer pairs, each question in bold 20–21px ink and its answer in 16px grey beneath, separated by generous white space rather than rules or accordions. Everything is expanded; nothing collapses. The fictional pairs cover: whether a trial exists (yes, seven days, fully functional); how the licence works (per designer or per team, yearly, updates included); what the licence includes (team plan activates every designer on the team); use across multiple devices (the licence follows the designer or the team, not the machine); discounts for students and beginners (write to hello@auroraloom.example and explain the case); and availability for a second fictional design application called Paperplane (yes, with a cheerful "Check it here!" link to a .example address). A closing centred block reads "We'd love to hear from you! Have any further question?" with the contact email shown as a violet link.

## §8 Closing call to action and footer

The final section repeats the hero's promise in compact form: a bold headline "Aurora Loom, right inside Canvasboard", one violet pill button "Get Aurora Loom", and a wide final blend placeholder panel echoing the hero artwork with a different colour field, captioned "Placeholder: closing blend artwork". The footer is a single slim line on white: on the left, "© Aurora Loom Studio — All rights reserved" in 12–14px grey; on the right, small text links "How it works", "The collection", and "Pricing". No social icons, no newsletter field, no legal link farm.

## §8A Motion Table

Re-capture evidence (24 Dec 2026, R20, allowlist capture of the sourceUrl): desktop 15 CDP events (12 started, 3 canceled), mobile 9 CDP events (8 started, 1 canceled), no errors, no gate or click targets, and no consent, loader, spinner, or banner artifacts, so genuine counts equal the raw counts (desktop 15, mobile 9). Every started transition below was measured in that capture; anything not observed there is recorded as not recorded, superseding earlier unmeasured motion claims. No WAAPI animation was present after load, after scroll, or at the end in either viewport.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover | "See the collection" button (desktop) | Transform transition; sampled matrix changed and returned toward scale 1, exact scale endpoint not recorded in the capture summary | 200 ms | ease-in-out |
| Hover | Single-licence and team-licence pricing content (desktop and mobile) | Transform transition; sampled matrix changed and returned toward scale 1, exact scale endpoint not recorded in the capture summary | 200 ms | ease-in-out |
| Hover | Call-to-action and button elements (mobile) | Transform transition; sampled matrix changed and returned toward scale 1, exact scale endpoint not recorded in the capture summary | 200 ms | ease-in-out |
| Hover | Contact email link and its centred sub-headline block (desktop) | Colour transition; sampled opacity stayed at 0.8 | 200 ms | ease-in-out |
| Hover end / interrupted hover | Pricing content (desktop) and call-to-action (mobile) | One reversed transform transition each was truncated by the next hover, measured at 25.89 ms (desktop) and 2.73 ms (mobile); these are interrupted reversals, not separate design durations | 25.89 ms / 2.73 ms (interrupted) | ease-in-out |
| Page load / entrance | Hero and section blocks | No entrance, fade, or slide observed in the re-capture | not recorded | not recorded |
| Scroll into view | Blocks revealed on scroll | No scroll fade observed in the re-capture | not recorded | not recorded |
| Hover | Navigation text links | Colour or emphasis change | not recorded | not recorded |
| Hover | Collection swatch placeholders | Any lift, scale, or shadow change — swatch artwork was hovered with no resulting transition event | not recorded | not recorded |
| Click | Pricing and download buttons | Pressed-state feedback — no click targets were exercised | not recorded | not recorded |
| Ambient / loop | Blend artwork panels | Continuous colour drift or pulsing | not recorded — artwork is static imagery | not recorded |
| Page load | Loading spinner or progress indicator | Any loader animation | not recorded — no loader is part of the design | not recorded |

Implementation notes: apply a uniform 200 ms ease-in-out transform transition to the pill buttons, call-to-action, and pricing content, with only a slight hover growth whose exact endpoint is not recorded — keep it subtle and identical in timing, and do not invent per-button durations or scale values. Apply the same 200 ms ease-in-out timing to the contact email link's colour change. Do not add an entrance slide, a scroll fade, or staggered per-item delays; none were observed in the re-capture.

## Responsive

The layout is designed in four width bands: up to 699px, 700–959px, 960–1439px, and 1440px and above, with the composition re-flowed per band rather than fluidly scaled. On the widest band the content column is broad, feature rows alternate side by side, pricing cards sit in a pair, and the collection grid runs four across. In the middle bands the column narrows, headline sizes step down (hero nearer 48px, then 38px), feature artwork shrinks, and the collection grid drops to three across. At 699px and below everything stacks in a single column: navigation links disappear leaving wordmark and pill, hero headline is around 38px, feature rows stack text above artwork, pricing cards stack team first, the collection grid runs two across, and pill buttons remain comfortably tappable at roughly 54–64px tall. Honest limits: exact intermediate spacing at untested widths, behaviour below 360px, and landscape-phone composition were not verified; implement them sensibly from the stacking rules above rather than treating them as recorded fact. Touch devices get no hover growth, which is fine because no information is hover-only.

## What does not exist

- No cookie or consent banner, and no privacy pop-up of any kind.
- No sign-up, login, account area, or checkout flow; buttons are inert.
- No monthly pricing toggle, no currency switcher, and no discount code field.
- No accordion behaviour in the questions section; all answers are always visible.
- No carousel, slider, marquee, parallax, video, or autoplaying media.
- No blog, changelog, documentation section, or community links.
- No search, filtering, or sorting in the collection grid.
- No dark-mode toggle for the page itself; light and dark appear only as artwork panels.
- No newsletter form, chat widget, testimonial wall, logo strip, or star ratings.

## Build

Build one static HTML page with a single stylesheet and no script required for motion. Structure it as header, hero, feature walkthrough, light/dark interlude, collection, pricing, questions, closing call to action, and footer, in that order. Use the five measured palette values for all chrome, the bold/medium sans pairing described in §1, pill buttons with 37px radius, and labelled placeholder panels with soft blurred CSS colour fields for every image. Apply the uniform 200 ms ease-in-out transform transition to the pill buttons, call-to-action, and pricing content with a slight hover growth (exact endpoint not recorded), and the 200 ms ease-in-out colour transition to the contact email link; add no entrance or scroll fade, as none were observed in the 24 Dec 2026 re-capture. Keep all copy fictional, all links inert or .example, and the page fully readable with the script disabled.

## Verify

Check that the header shows wordmark, four links, and one pill; the hero headline, single primary button, and wide blend placeholder appear before any feature copy; the four features alternate and stack correctly at mobile width; the collection grid shows named swatches with no controls; both pricing cards show yearly prices, the trial note, and the single-licence cross-link; every question is expanded with its answer; and the footer is one slim line. Hover every pill, the pricing content, and the contact email link and confirm the change is slight, smooth, and identical 200 ms ease-in-out timing, then scroll the full page and confirm there is no entrance slide, scroll fade, bouncing, or looping. Resize through the four width bands and confirm stacking, grid column counts, and the disappearing navigation links. Finally, confirm there is no banner, modal, form, real brand name, real price, or non-.example link anywhere on the page.
