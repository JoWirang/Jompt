---
title: Northledger — Registration Notice
sourceUrl: https://investmentcalculator.io
siteType: Finance
author: tole
tags: finance, notice, minimal, auction, utility
---
# Northledger — Registration Notice

## Role

You are a front-end developer building a single-page registration-notice site for a fictional finance brand called Northledger. The page is not a working calculator: it is the calm, utilitarian notice a visitor sees when a web address registration has lapsed, with renewal guidance, a small strip of names currently at auction, and an app-download footer. Every name, address, price, and label in this prompt is invented and must be used exactly as written. Do not substitute any real registrar, marketplace, app store, product, or company.

In live order the page contains: a slim top bar holding only a wordmark at the left; a very large bold heading showing a fictional web address; a section headed "Domain registration has expired." containing a bordered notice panel with renewal instructions, three underlined help links, and one large red renewal button; a tinted middle band headed "Want a domain name like this?" with an auction button and a short table of names for sale; and a footer inviting the visitor to download a companion auctions app, with two store-badge placeholders. There is no navigation menu, no calculator, no form, no pricing, and no sign-up flow anywhere.

## Goal

One self-contained, quiet page that reads like an official notice rather than a marketing site: white ground, near-black bold type, one saturated red reserved for the two main actions and the notice panel's accent edge, generous vertical whitespace, and a single centred content column. The expired heading and the notice panel must be unmistakable in one glance. Motion is almost entirely absent; the only measured movements are a small loading spinner in the auction area and a brief background-fill transition on auction table rows under the pointer. Everything else rests still. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, names, addresses, prices, and copy written in this prompt. Do not substitute real registrars, marketplaces, app stores, or companies anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, and borders; derive tints with opacity over the ground instead.
- Type is described by character only. Do not name or load any proprietary font; use a generic system sans stack throughout.
- Motion must follow §8A. Only the timings listed there were measured in rendered capture; anything not listed there is not recorded and must rest settled — no invented reveals, parallax, or page transitions.
- Respect reduced-motion preferences: the loading spinner stops and any state change is instant.
- All links point to in-page anchors or to addresses ending in .example, for example https://northledger.example/renew. Never use a real destination.
- Media are labelled placeholders only, for example "[Placeholder: wordmark]" and "[Placeholder: store badge, 144x48]". No external images, logos, or badges.
- No banner, popup, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- All interactive elements must work by keyboard, with a clearly visible focus state, and no text may exist only after a hover or click.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used for everything including placeholders and table rules:

- Ground, white: #fff (measured short form; use this value only).
- Deepest ink, notice-panel tint base: #1f1f1f.
- Middle-band tint base: #292929.
- Strong grey for secondary headings and table emphasis: #353535.
- Body grey for buttons and muted text: #4a4a4a.
- Action red for primary buttons and the notice accent edge: #d3321f.
- Darker red for the primary-button hover and active states: #962416.

Panel and band fills are the ink values at low opacity over the white ground (the notice panel roughly 60% of its tint base softened over white in the source layering; the middle band a faint wash of its tint base). Hairlines are body grey at low opacity. Never introduce an eighth hex.

Type character: a neutral system sans throughout, bold (700) for every heading, regular (400) for body copy. The address heading is very large — roughly 36px on small phones, 48px from the small breakpoint, 72px from the medium breakpoint — bold, tightly tracked (about -0.4px), allowed to break across lines. Section headings run about 24px / 30px / 36px across the same steps. Body copy is 14px on phones and 16px above. Buttons are 18px, medium height, with 8px rounded corners; the large variant is 56px tall with 16px horizontal padding, the small table variant 32px tall. Content sits in a centred column with 16px side padding on phones and 48px on wider screens, widening in steps with the viewport.

## §2 Top bar and address heading

A plain white bar about 80px tall holds a single left-aligned wordmark placeholder, "[Placeholder: wordmark, 155x28]", linking to https://northledger.example/. There are no menu links and no account button. Below it, after roughly 80px of vertical space, the fictional address appears as the page's one huge heading: "northledger.example" in bold near-black, left-aligned on desktop and centred on narrow screens. Nothing sits beside or beneath it except whitespace before the notice section.

## §3 Expired-registration notice

A section headed "Domain registration has expired." in bold, centred on phones and left-aligned on desktop, followed by the notice panel. The panel has a soft tinted fill, 8px rounded corners, 24px padding on phones and 32px above, and a thick 4px red accent edge — along the bottom on narrow screens, along the left on desktop. Inside, a bold subheading "Renewal instructions" precedes one paragraph: "If you own northledger.example, you may still be able to renew it through your Northledger account. To renew: sign in, open Domain List, select northledger.example, and choose Renew." Beneath it, a bold line of three underlined links separated by middle dots: "Sign in", "Renewal help", and "Renewal and redemption fees", each pointing to a .example address. To the right of the text on desktop (below it, centred, on phones) sits one large red button, "Renew this domain", white 18px text on the action red, darkening to the darker red on hover and press, linking to https://northledger.example/renew.

## §4 Auction band

A full-width band with a faint grey wash separates the notice from the footer. Inside the content column, two halves sit side by side on desktop and stack, centred, on phones. The left half carries a bold heading "Want a domain name like this?", a larger supporting line "Discover domains on auction now", and a large red button "See all auctions" linking to https://northledger.example/auctions. The right half holds the auction list: while it loads, a small circular spinner (see §8A) stands in its place; once loaded it is a plain table with one row per name — a fictional address such as "harborledger.example", a price such as "$240", a remaining-time label such as "Ends in 2d 5h" with the duration emphasised, and a small red "Bid now" button. Show three invented rows. Rows are quiet: no card chrome, only hairline separation, and the whole row may act as a link to a .example address while the button remains the keyboard-focusable control. Under the pointer the row cells' background fill shifts with the brief transition measured in §8A.

## §5 App footer

The footer returns to the white ground with about 80px of vertical padding, centred on phones and left-aligned from the medium breakpoint. A bold heading reads "Download the Northledger Auctions app", followed by one line, "Take auctions with you wherever you go". Below, two store-badge placeholders sit in a row on wider screens and stack on phones, each an inert .example link: "[Placeholder: store badge A, 144x48]" and "[Placeholder: store badge B, 162x48]". Nothing else appears in the footer — no columns of links, no legal line, no social icons.

## §8A Motion Table

Only the timings below were measured, in rendered capture at desktop and mobile sizes; no other timing is claimed.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Auction list loading | Circular spinner in the auction band | Continuous rotation | 1000ms | linear, infinite | Rendered capture, desktop and mobile |
| Hover / press | Primary red buttons | Fill darkens from action red to darker red | not recorded | not recorded | Stylesheet states only; no transition declared |
| Page load | Address heading and notice panel | Entrance movement | not recorded | not recorded | Not observed |
| Scroll | Auction band and footer | Reveal movement | not recorded | not recorded | Not observed |
| Hover | Auction table row cells | Background fill change | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, mobile |
| Hover | Underlined help links | Colour or underline change | not recorded | not recorded | Not observed |

Apart from the auction-row background transition above, no other state-change timing was observed, so other state changes are instant. Do not add fades, slides, counters, marquees, or hover lifts.

## Responsive

Desktop (1440x900): the content column is wide and centred with 48px side padding; the address heading is left-aligned at its largest size; the notice panel places its text and renewal button side by side with the red edge on the left; the auction band splits into two halves; footer content is left-aligned with badges in a row. Mobile (390x844): side padding shrinks to 16px; the address heading centres and may break across lines; the notice heading centres, the panel stacks with its red edge along the bottom and the renewal button centred beneath the text; the auction band stacks and centres, with the table remaining readable without horizontal scrolling; the footer centres and the badges stack vertically. Breakpoints step the column width and heading sizes up through roughly 400px, 768px, 980px, and 1200px; no element changes order between layouts.

## What does not exist

There is no calculator, no input field, no chart, and no result panel — the product the address once pointed to is absent from the live page. There is no navigation menu, search box, account dashboard, pricing table, testimonial, blog, newsletter form, or checkout. There are no photographs, illustrations, videos, maps, or icon sets beyond the labelled placeholders. There is no cookie or consent banner, no popup, no chat widget, and no award badge. Do not invent any of these to fill the page out.

## Build

Build one self-contained page with semantic header, main, and footer landmarks, the address as the single top-level heading, and the notice, auction, and app blocks as labelled sections. Use only the seven palette values and a generic system sans stack; load no external fonts, images, scripts, or stylesheets. Every link ends in .example or points to an in-page anchor. The auction table uses real table markup with the three invented rows, and the spinner is a labelled loading indicator that disappears once the rows are present. Keep the layout exactly as specified at both viewport sizes, with instant state changes apart from the 200ms auction-row background transition and the 1000ms linear spinner as the only motion.

## Verify

Check that: the page shows only the wordmark bar, address heading, expired notice with renewal panel, auction band, and app footer, in that order; no calculator, form, menu, banner, or popup exists anywhere; every hex value on the page is one of the seven measured values; every link ends in .example or is an in-page anchor; all media are labelled placeholders with their sizes; the notice accent edge is on the bottom on mobile and on the left on desktop; the auction table's three rows and "Bid now" buttons are keyboard reachable with visible focus; the spinner rotates once per 1000ms linearly and stops under reduced-motion preferences; auction row cells shift background fill over 200ms with cubic-bezier(0.4, 0, 0.2, 1) under the pointer; and at 390x844 nothing scrolls horizontally while at 1440x900 the two auction halves and the notice text/button pair sit side by side.
