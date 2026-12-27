---
title: Velora Skin — Science Meets Soul
sourceUrl: https://eadem.co
siteType: Fashion & Beauty
author: tole
tags: skincare, e-commerce, editorial, cream, serif
---

# Velora Skin — Science Meets Soul

## Role

You are a front-end developer building a single-page e-commerce homepage for a fictional everyday skin and lip care label. Build one self-contained page with labelled placeholder boxes wherever photography, product shots, badges or logos would appear; never hotlink real images.

## Goal

Recreate a quiet, editorial beauty storefront: a slim rotating announcement line, a minimal header with a shop mega-menu, a full-bleed gift-card hero, a manifesto block, three best-seller product cards, a standards/pledge strip, five short five-star reviews, a journal list, and a footer with a first-order signup. Every name, product, price and quote below is invented for this build.

## Rules

- Use only the fictional copy given here; do not add real company, product or publication names.
- All media are labelled placeholder boxes (for example "Placeholder: amber serum bottle on cream") with the aspect ratios specified.
- Any email or external link uses a `.example` address, such as hello@veloraskin.example.
- No cookie banner, consent dialog, newsletter popup, chat widget or cart drawer anywhere on the page; the signup is a plain inline footer form and the cart count is a static header label.
- Motion timings come only from the Motion Table in §8A; where it says "not recorded", use a plain instant state change rather than inventing a duration.
- Respect `prefers-reduced-motion` by disabling the marquee drift and reveal fades.

# Replica Specification

## §1 Palette and type

Measured palette, used sparingly: warm cream `#F5F1EE` as the page and panel background; deep bronze-brown `#7D5D24` for text, hairline borders and primary buttons; deep forest `#2C3B32` for dark panels and selected states; pale sage `#D6DBCB` for quiet section washes and badge fills; soft coral `#FF7775` for small sale/new accents only; white `#FFF` and black `#000` reserved for image placeholders and the darkest text. Corners are mostly square — cards, panels and buttons read as flat rectangles with 1px bronze hairlines; only small circular radio/badge marks are fully round.

Type pairs an elegant old-style serif for display headlines and product names (hero roughly 36–48px at desktop, tight line-height, medium weight, occasional italic) with a clean humanist sans for body text at about 16px/1.5, navigation and buttons. Eyebrows and section labels are small uppercase sans, about 11–12px, with wide letter-spacing. Big manifesto lines are uppercase serif or sans at 30px and above. Prices and ratings sit in small sans under product names.

## §2 Announcement line and header

A slim cream announcement bar at the very top shows one short message at a time, cross-fading between lines such as "Free shipping on orders above $45" and seasonal set announcements (fade timing in §8A). Below it, a transparent-to-cream header: left, a fictional serif wordmark placeholder "VELORA"; centre, text links "Shop", "Journal", "Our Story"; right, "LOGIN" and a bag label with count "0". Hovering or tapping "Shop" opens a full-width cream mega-menu panel that slides down from above the header (timing in §8A), organised in columns: "LIP CARE" (new sets, build your own bundle, all lip care), "SKIN CARE" (holiday shop, best-sellers, all skincare), "SETS & GIFTS", and "CONCERN" (hyperpigmentation, dullness, pores, hydration), each column headed by a small uppercase eyebrow. On mobile the links collapse behind a burger into a stacked panel: Lip Care, Skin Care, Best Sellers, Concern, About, Help, Login.

## §3 Hero

The hero is a wide, near-full-viewport photographic placeholder (warm skin tones, hands holding a small gift box) with 35px side padding on desktop and none on smaller screens. Overlaid or directly beneath, a large serif headline: "The gift card they'll love. Sent in seconds, treasured all year." with a single underlined text link or bronze rectangular button "Shop Gift Card". Keep the composition airy: one headline, one action, no badges, no countdown, no secondary copy.

## §4 Manifesto

A cream section with a huge uppercase headline "SCIENCE MEETS SOUL." followed by a centred paragraph, maximum width about 720px: "Velora began with something personal: we never believed you should have to fit neatly into one box, and we didn't think your skincare should either. We wanted proven results without sacrificing pleasure — beautiful objects with a reason for being beautiful. Award-winning formulas, clinically proven across skin tones, where every ingredient, texture and detail is intentional." Under it, a small uppercase link "EXPERIENCE THE DIFFERENCE".

## §5 Best-sellers

Three equal product cards in a row on desktop, stacked or horizontally scrollable on mobile. Each card: a tall portrait product placeholder (about 3:4) on a sage or cream wash, a small uppercase benefit eyebrow, a serif product name, a price, and a one-line descriptor. The three fictional products: eyebrow "Exfoliates and Unclogs", name "Velvet Peel", $42, "Milky Exfoliant & Hydrating Essence"; eyebrow "Softens and Plumps", name "Bisou Balm", $24, "Lip Softening Balm", with a small coral "NEW" tag; eyebrow "Repairs and Soothes", name "Cloud Cream", $48, "Dewy Plumping Moisturizer". Product images fade in as they reveal on scroll (timing in §8A). Hovering a card may swap to a second placeholder view; that swap timing is in §8A.

## §6 Standard and pledge strip

A sage-washed section headed by the uppercase lines "EVERY PRODUCT EARNS ITS PLACE." and a paragraph: "We don't launch for novelty. We start with what your skin actually needs, then obsess over everything else: proven actives, clinical results, exceptional textures and every considered detail. It has to work beautifully — and earn its place in your routine." Below, an eyebrow "THE VELORA STANDARD:" and four pledge items in a row, each a small circular badge placeholder above an uppercase label: "CLINICALLY TESTED", "PROVEN ACTIVES", "VEGAN", "CRUELTY-FREE". A slow marquee strip may repeat the standard labels sideways (timing in §8A).

## §7 Reviews

Five short review blocks in a row on desktop, stacked on mobile. Each: a product placeholder thumbnail, an uppercase product label followed by five stars, and a one-sentence quote. Fictional examples: "VELVET PEEL ★★★★★ — My husband thought I had foundation on. I didn't."; "BALANCE TONER ★★★★★ — My skin has never felt more balanced."; "BISOU LIP BALM ★★★★★ — One application leaves my lips soft for the entire day."; "SUN VEIL SPF 50+ ★★★★★ — So smooth and buttery on my skin. I use it every day."; "CLOUD CREAM MOISTURIZER ★★★★★ — It's somehow light AND thick, and doesn't pill under makeup."

## §8 Journal

A cream editorial section headed "Topic of Conversation". Five article rows or cards, each with an image placeholder, a small uppercase category eyebrow ("ESSAY", "BEAUTY", "POV", "WOMEN"), a serif headline, and a "READ" link on the lead item. Fictional headlines: "How I learned self-care despite my mother's asceticism"; "The Parisian Gaze: On Beauty, Identity, and Becoming Enough"; "How to Achieve Skin Balance for a Healthy Complexion"; "On Turmeric, the Root of Love and Healing in My Family Home"; "Brown Girl Hands Makes Space for Black Individuality in Beauty". A centred link "Read our POVs" closes the section.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Scroll into view / load | Product, pledge and editorial images | Opacity fade-in reveal | 300ms | ease | Rendered capture, desktop and mobile |
| Idle rotation | Announcement bar message | Current message cross-fades out/in | 300ms | ease-in | Rendered capture, desktop and mobile |
| Hover / tap "Shop" | Mega-menu panel | Slides down via transform from above the header | 1000ms | cubic-bezier(0.87, 0, 0.13, 1) | Rendered capture, desktop and mobile |
| Hover | Nav, footer and text links | Text colour fades | 300ms | not recorded | Measured CSS |
| Hover | Buttons and bordered controls | Border and text colours cross-fade | 300ms | not recorded | Measured CSS |
| Hover | Product card image | Opacity / image swap fade | 300ms | not recorded | Measured CSS |
| Page load / idle | Standard-label marquee strip | Slow sideways drift, looping | 30000ms | linear | Measured CSS |
| Expand / collapse | Accordion and dropdown rows | Grid rows / max-height open and close | 350ms grid rows; 600ms max-height | ease; ease-in-out | Measured CSS |
| State change | Panels and drawers (generic) | All-property transition | 600ms | cubic-bezier(0.87, 0, 0.13, 1) | Measured CSS |
| Submit | Footer signup form | Success/error message appears | not recorded | not recorded | not recorded |
| Tap | Mobile burger | Nav panel opens | not recorded | not recorded | not recorded |

## §9 Footer

A cream footer with hairline top border. Left: link columns headed "Company" (Beauty Burden, FAQ, Recycling, Shipping & Returns, Contact Us), "Community" (Instagram, TikTok, Careers) and "Legal" (Terms and Conditions, Privacy Policy, Accessibility). Right: a signup block headed "10% OFF YOUR FIRST ORDER" with the line "Signup for the latest product news, first-person essays, and expert skin tips.", an email input and a bronze rectangular submit button; an inline error line "Incorrect format, please try again." appears under the field on invalid input. Bottom row: "© 2026 Velora Skin LLC", "Terms & Conditions", and small credit lines. All footer links point to `.example` addresses or in-page anchors.

## Responsive

Breakpoints cluster around 640px, 768px, 1024px and 1281px. At or below 1024px the hero loses its 35px side padding and the mega-menu gives way to the stacked mobile panel; at or below 767px product cards, pledge items, reviews and journal cards stack in a single column, the announcement bar stays one line, and headline sizes step down while keeping the serif/sans pairing and cream/bronze palette. Page height measured roughly 5716px at 1440×900 and 4789px at 390×844, so the mobile page is a shorter single-column scroll, not a compressed desktop layout.

## What does not exist

No cookie or consent banner, no newsletter popup, no chat widget, no cart drawer, no checkout, no account pages, no search overlay, no video hero, no countdown timer, no star-rating widget beyond the static five-star labels, and no real photography, logos or product imagery — placeholders only.

## Build

Build one self-contained HTML page with inline CSS and minimal vanilla JS for the announcement rotation, mega-menu toggle, mobile nav and signup validation message. Use semantic landmarks (header, nav, main, section, footer), labelled placeholder boxes with fixed aspect ratios, and the palette and type scale from §1. Keep every timing exactly as listed in §8A.

## Verify

Check at 1440×900 and 390×844: announcement message cross-fades, mega-menu slides down on Shop hover/tap, product and editorial images fade in on scroll, marquee drifts slowly, cards stack cleanly on mobile with no horizontal overflow, the signup shows its error line for a malformed address, and no banner, popup, drawer or external image appears anywhere.
