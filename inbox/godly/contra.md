---
title: Loopfolio — Commission-Free Creative Network
sourceUrl: https://contra.com
siteType: SaaS
author: tole
tags: marketplace, freelancers, portfolio-feed, hiring, creative-network
---

# Loopfolio — Commission-Free Creative Network

## Role

You are a senior front-end engineer building a single, self-contained landing page for a fictional commission-free creative network. The page must feel like a living product surface, not a brochure: a compact product header, a very large two-line headline, a search-and-prompt bar, and then an apparently endless masonry feed of independent creators' project cards that carries the rest of the page. Everything is fictionalised — brand, people, project titles, and copy are invented for this build — while the layout rhythm, density, colour discipline, and motion timings follow the measured specification below.

## Goal

Convince two audiences at once. Companies should feel they can describe a project in one sentence and immediately browse real-looking work; independents should feel the feed is where their next client will find them, with no commission taken from what they earn. The single conversion path is the prompt bar in the hero and the sign-up / post-a-job actions in the header. The work feed itself is the proof: dozens of varied project cards at mixed aspect ratios, each credited to a named creator with a message action.

## Rules

- One page only. No routing, no real authentication, no network calls; every link is a placeholder pointing at a `.example` address or an in-page anchor.
- All names, project titles, prices, and statistics are fictional. Contact addresses use the `.example` suffix only, for example hello@loopfolio.example.
- Media is never hot-linked. Every project thumbnail, avatar, and logo is a labelled placeholder box with a soft tinted fill, a small caption naming what belongs there, and the correct aspect ratio so the masonry rhythm survives without images.
- Colour comes only from the measured palette in §1. Do not introduce additional hues for decoration; variety inside the feed comes from the placeholder tints, which stay within the palette family.
- Motion follows §8A exactly. Durations and easings listed there are measured; anything marked "not recorded" must be implemented plainly without invented timing values in comments or copy.
- Never build a cookie banner, consent dialog, newsletter popup, chat bubble, or any overlay that interrupts the feed.
- The header stays compact and product-like. This is a working marketplace surface, so navigation labels are short, utilitarian, and set small.
- Accessibility: visible focus rings, semantic landmarks, alt-style labels on every placeholder, and a feed that remains fully readable with animation disabled.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used as the complete colour system:

- Paper white `#FFFFFF` — page background, header, cards, search bar.
- Ink black `#131313` — primary text, headline, primary buttons, footer text.
- Deep slate `#14171F` — secondary dark surfaces and dense small text where pure ink feels too harsh.
- Mid grey `#3F3F3F` — body copy, metadata, creator names under cards.
- Hairline grey `#E5E7EB` — card borders, dividers, input outlines, footer rules.
- Mist grey `#F2F4F7` — placeholder fills, hover washes, chip backgrounds, saved-stack panel.
- Signal violet `#6A57E3` — the one accent: focus rings, the small "commission-free" marker, active states, and sparing highlights inside placeholder artwork. A deep teal is part of the wider product family but is not needed on this page; keep violet as the only chromatic voice so the feed artwork supplies the colour.

Type is a clean grotesque sans throughout, in two weights of character rather than two families: a light, large, tightly-tracked display cut for the headline and section statements, and a regular text cut for everything else, with a monospace reserved for tiny labels, counts, and timestamps. Headline scale is dramatic — roughly 72–96px on desktop across two lines with line-height near 1.0 and slight negative tracking. UI text sits at 14px, metadata at 12–13px, card titles at 15–16px medium weight, and footer column headings at 13px semibold. Numbers in stats and counts use tabular figures. Corner radii are consistently soft: 8px on small controls, 12px on cards and inputs, 16–20px on large panels, and full pill radius on chips and the primary call-to-action buttons.

## §2 Header

A slim white header, about 56–64px tall, full width, with a hairline bottom border in the hairline grey. Left: the wordmark "Loopfolio" in semibold ink with a small violet dot or loop glyph. Centre-left navigation, 14px medium, spaced generously: Payments, Partnerships, Challenges, Expert Networks, Research. Some items carry a small dropdown chevron; hovering one opens a simple white menu panel with a soft shadow, a one-line description under each entry, and 12px radius — for example under Challenges, "Kickstart growth with a creator-led challenge"; under Expert Networks, "Fuel your product with real people and real earnings". Right side: a text link "Log in", a secondary outline button "Post a job", and a filled ink pill button "Sign up". The header is sticky; on scroll it keeps its white background and hairline, with no shrink or colour change. On mobile the centre navigation collapses behind a "Toggle Menu" button at the right, while Log in and Sign up remain visible.

## §3 Hero statement

Directly under the header, generous white space, then the headline set in two stacked lines, left-aligned within a wide container: "Get more" on the first line, "creative." on the second, in the light display cut at maximum scale, ink black, with the full stop optionally picked out in signal violet. Beneath it, a row of small pill chips naming creator categories — Motion designers, Content creators, Graphic designers, Web developers, Brand designers, Illustrators — mist-grey fill, 13px text, pill radius. One chip at a time may read as active with an ink fill and white text. To the right of the headline block, or directly beneath the chips on narrower screens, sits a short supporting line: "The commission-free creative network. Hire independents, start projects, and keep every cent of what you earn." Keep the hero shallow: the feed must begin within the first viewport so the page immediately feels alive.

## §4 Prompt search bar

The centrepiece control is a wide, white, pill-to-rounded search bar with a hairline border and a soft shadow, containing a sparkle or magnifier glyph, placeholder text such as "Find a brand designer for my startup", and a filled ink circular submit button with an arrow at the right end. Under or beside it, two quiet text actions: "Get paid commission-free" for independents and "Keep this for later" with a bookmark glyph. Focusing the bar raises the shadow slightly and shows a violet focus ring. Submitting does nothing destructive: it scrolls to the feed and briefly highlights the first row of cards, demonstrating intent without a backend. A small saved-stack button may sit at the left edge of the feed area, showing a stacked-cards glyph; it is decorative in this build.

## §5 Work feed

The body of the page is a masonry feed of project cards in three to four columns on desktop, with 16–24px gutters and no section headings interrupting it. Cards have white backgrounds, hairline borders, 12px radius, and a placeholder artwork area whose aspect ratio varies deliberately — portrait, square, landscape, and tall — so columns stagger naturally. Artwork placeholders are labelled, for example "[Placeholder: brand identity board, warm neutrals]" or "[Placeholder: mobile app screens, violet gradient]", with tints drawn from the palette family plus muted artwork tones inside the box only. Under each artwork: the project title in 15px medium ink, up to two lines, then a creator row with a small circular avatar placeholder, the creator's fictional name in 13px mid grey, and a quiet "Message" text button at the right. Invent at least twenty-four cards with plausible fictional projects: a landing page for a fictional tea brand, packaging for a fictional skincare label, a motion reel for a fictional fintech, an editorial system for a fictional running club, app design for a fictional membership product, and so on, credited to invented creators such as Mara Voss, Denny Okafor, Priya Lindqvist, Tomas Herrera, June Park, and Felix Adeyemi. Hovering a card lifts it very slightly, deepens its shadow, and reveals the Message action more strongly; the artwork itself may scale a fraction inside its clipped frame. The feed should feel long — the reference page is extremely tall — so repeat the card pattern with fresh titles rather than ending after one screen, and finish with a centred outline button "Load more work" that appends another batch of cards in place.

## §6 Audience pathways

After the first long stretch of feed, or woven as a wide panel between card batches, place a two-column pathways band on mist grey. Left column, headed "For independents": short lines with small glyphs — Manage freelance projects, Get verified as an expert, Find jobs, Get discovered, Sign agreements, Send invoices, Commission-free, Sell digital products. Right column, headed "For companies": Manage team projects, Share a hiring workspace, Post jobs, Discover specialists, Approve invoices, Global payments and tax compliance. Each line is a placeholder link with a hover wash. Keep the band flat and typographic; no photography, no gradient hero treatment.

## §7 Footer

A white footer with a hairline top border and five to six link columns under 13px semibold headings: For independents, For companies, Use Cases, Resources, Hire Freelancers, Company, Contact. Hire Freelancers lists categories — Design, Engineering, Marketing, Music and audio, Social media, Video and animation, Product, Business consulting. Resources lists guides, customer stories, a blog, and FAQs for both audiences. The bottom row carries the wordmark, a fictional copyright line, and text links for Privacy, Terms, and hello@loopfolio.example. Footer links are 13px mid grey, darkening to ink on hover, with comfortable line spacing. On mobile the columns stack into two columns, then one, with headings kept visible rather than collapsed into accordions.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is written as "not recorded" and must not be given invented timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load / feed mount | Hero and first card batch | Grouped fade-and-settle entrance, elements arriving together in one choreographed pass | 200 ms | ease-out | Rendered capture, both viewports |
| Page load / feed mount | Larger panels and artwork frames | Longer settle with a soft spring-like curve, running alongside the 200 ms group | 650 ms | spring-like linear curve (many small steps approximating a spring) | Rendered capture, both viewports |
| Scroll into view | Card batches and pathway rows | Fade with a gentle rise as each batch enters | 640 ms | ease-out per keyframe | Rendered capture, both viewports |
| Hover | Cards, chips, nav items | Background, border, and shadow transitions | 150–200 ms | ease-out | Measured stylesheet |
| Hover / focus | Buttons and links | Opacity and background-colour transitions | 160–200 ms | ease-out / ease-in-out | Measured stylesheet |
| Menu open | Header dropdown panels | Fade in | 150–200 ms | ease-out | Measured stylesheet |
| Ambient | Logo or category strip, if present | Continuous horizontal marquee translation | not recorded | linear | Measured stylesheet keyframes only; duration not recorded |
| Ambient | Loading shimmer on placeholder artwork | Soft pulse while content settles | not recorded | ease-in-out | Measured stylesheet keyframes only; duration not recorded |
| Click | Prompt bar submit | Scroll to feed and highlight first row | not recorded | not recorded | Behaviour specified; timing not recorded |
| Click | Load more work | New cards append with the scroll-reveal treatment | 640 ms | ease-out per keyframe | Same rendered reveal as scroll batches |

Entrance motion is a single coordinated pass, not a long staggered cascade: the 200 ms group and the 650 ms spring group start together, and scroll reveals reuse the 640 ms treatment. Nothing loops except the optional marquee and shimmer, and both must respect reduced-motion preferences by becoming static.

## Responsive

Desktop at 1440×900: four-column masonry feed, full centre navigation, headline at maximum scale, prompt bar spanning roughly two-thirds of the container. Tablet widths drop the feed to three, then two columns; the headline scales down proportionally and the category chips wrap. Mobile at 390×844: single-column feed with full-width cards, headline around 44–52px still across two lines, prompt bar full width with the submit button inside, navigation behind the Toggle Menu button, pathways band stacking into one column, and footer columns in two then one. Card metadata rows must never wrap awkwardly: creator name truncates with an ellipsis before the Message action is squeezed. The page remains very tall on mobile as well; that length is part of the character, so do not paginate the feed away.

## What does not exist

- No cookie or consent banner, no newsletter popup, no chat widget, no exit-intent overlay.
- No pricing table, no plan comparison, no checkout flow on this page.
- No real search results, filters sidebar, or sorting controls; the prompt bar is presentational.
- No testimonials carousel, logo wall of real companies, or press quotes.
- No dark mode toggle and no dark sections; the page is white and mist grey throughout.
- No video hero, parallax background, or scroll-jacking; scrolling is native and the feed is the spectacle.
- No real brand names, real creator names, real project titles, or real statistics anywhere in copy or placeholders.

## Build

Build as one self-contained page with semantic landmarks: header, main, section elements for hero, pathways, and footer contentinfo. Use CSS columns or a grid with row spans for the masonry effect, keeping card order readable. Define the seven palette colours as custom properties and reference them everywhere; placeholder artwork tints are the only exception and stay muted. Implement the entrance pass with the 200 ms ease-out group and 650 ms spring-curve group starting together on load, an intersection observer for the 640 ms scroll reveals, and 150–200 ms hover transitions on interactive elements. The Load more button clones fresh fictional cards from a small data array. All links point to `.example` addresses or in-page anchors. Keep the whole build dependency-light and readable, with comments naming the motion groups by their measured durations.

## Verify

Check at 1440×900 and 390×844: header collapses correctly, headline holds two lines, prompt bar is usable with keyboard only, feed columns reflow without overlap, and footer stacks cleanly. Confirm the palette uses no more than the seven measured colours outside placeholder artwork, that every name and project is fictional, that every contact address ends in `.example`, and that no consent banner or popup exists at any scroll depth. Time the entrance groups and scroll reveal against §8A, confirm hover transitions sit in the 150–200 ms band, and confirm reduced-motion settings disable the marquee, shimmer, and entrance movement while leaving all content visible. Finally, scroll the full page: it should feel like a long, living marketplace feed, ending at the pathways band and footer rather than stopping after a single screen.
