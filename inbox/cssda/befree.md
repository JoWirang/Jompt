---
title: Alder and Vale Clothing Store
sourceUrl: https://befree.ru
siteType: E-commerce
author: tole
tags: fashion-store, womenswear, menswear, campaign-grid, newsletter
---

# Alder and Vale Clothing Store

## Role

You are a front-end developer building a fictional online clothing store homepage for Alder and Vale, an invented fashion label selling womenswear, menswear, shoes, and accessories. The page is a dense retail front door rather than a brand essay: a slim utility header, a large campaign banner area, rows of category shortcuts, seasonal collection tiles, a newsletter offer, and a deep service footer. Everything named here is fictional, including the label, collections, prices, offers, people, and contact details.

## Goal

Build one self-contained homepage that feels like a busy high-street fashion store online: white ground, near-black text, grey secondary copy, pale aqua highlights, big photographic campaign panels represented by labelled placeholders, and compact uppercase navigation. A visitor should be able to scan women and men departments, jump to dresses, denim, knitwear, outerwear, shoes, or accessories, see sale and new-arrival entry points, and reach delivery, payment, returns, stores, and support information without leaving the page structure described here.

## Rules

- Use only the fictional Alder and Vale brand and the invented copy in this prompt. Do not use real retailer names, real collection names, real prices, or real contact details.
- Keep the palette to the seven measured hex values in section 1. Make tints with opacity over those colours instead of adding new hex values.
- Describe type by character only; do not name or load any proprietary font.
- Media must be labelled placeholder boxes, for example "CAMPAIGN IMAGE", "CATEGORY IMAGE", or "PRODUCT IMAGE". Do not embed external photography.
- Links and email addresses must use .example addresses or in-page anchors, for example hello@aldervale.example.
- Do not add a cookie banner, consent notice, consent-settings control, chat widget, account dashboard, checkout flow, or second page beyond the homepage structure specified here.
- Motion timings must follow the motion table. Anything marked not recorded must not be given an invented millisecond value.

# Replica Specification

## §1 Palette and type

Measured homepage palette, limited to seven values: near-black green-tinted ink #000b0b for primary text and header marks; mid grey #535353 for secondary navigation and footer copy; white #ffffff for the page ground and cards; pale aqua #99dce1 for soft highlight panels and offer accents; muted grey-green #798686 for captions, borders, and disabled-looking states; light grey #f3f3f3 for tile backgrounds and footer separation; and teal #00a8b4 as a sparing interactive accent. The overall impression is clean retail white with black typography, grey metadata, and occasional cool aqua campaign washes.

Type is a neutral humanist sans-serif throughout: compact, highly legible, and commercial rather than editorial. Navigation and category labels are small, often uppercase, with tight spacing. Campaign headlines are larger, bold, and short. Body and footer text stays small and dense, with many links grouped in columns. Use a generic sans-serif stack with strong bold weights for headings and regular weights for link lists; do not reproduce any proprietary typeface name.

## Header and department navigation

At the very top, place a slim scrolling announcement strip with short fictional phrases such as "New season arrivals" and "Sale now on" repeating in a continuous loop (see the motion table), then a white header with the fictional wordmark "ALDER AND VALE" on the left, department switches for "Women" and "Men", and utility actions for search, favourites, account, and basket on the right, shown as simple text or generic icon placeholders. Below it, add a horizontal category row with invented but ordinary retail labels: Sale, New In, Outerwear, Knitwear, Denim, Dresses, Blouses and Shirts, Trousers, Skirts, Tops, Shoes, Accessories, Gifts, and Plus Sizes. On narrower widths the row should scroll horizontally or collapse behind a menu button; the exact collapsed behaviour was not rendered, so keep it simple and usable. A thin divider separates the header from the campaign area. Hover states may darken text or underline links using the measured short transition in the motion table.

## Campaign banner grid

The main opening area is a grid of large campaign placeholder panels in portrait and landscape proportions, resembling a sequence of seasonal fashion banners. Include at least six panels with short fictional headlines such as "Winter Layers", "Denim Days", "Party Edit", "Soft Knits", "City Outerwear", and "Gift Guide". Each panel is a labelled placeholder box with a headline, a one-line supporting phrase, and a small call to action such as "Shop women", "Shop men", or "Explore". Alternate white, light grey, and pale aqua placeholder fills so the grid feels photographic without using real images. Panels should sit edge to edge with narrow gutters, creating a catalogue wall rather than separated cards with heavy shadows.

## Category shortcuts

Below the campaign grid, add a category shortcut section with a compact heading such as "Shop by category" and a row or grid of twelve tiles: Dresses, Outerwear, Denim, Blouses, Skirts, Knitwear, Accessories, Gifts, Shoes, Trousers, Shirts, and Hats. Each tile contains a square labelled placeholder, a category name, and no price. Tiles are plain and scannable, with text under or over the lower edge of the placeholder. Keep the labels in sentence case or uppercase consistently, and make the whole tile a link to a .example address or an in-page anchor.

## Collection and trend tiles

Add a second editorial row for collections and trend stories. Use four wider tiles with fictional names such as "North City", "Weekend Casual", "After Dark", and "Co-Create Studio". Each tile has a placeholder image area, a collection title, and a short line describing the mood, for example "Tailoring, denim, and monochrome layers for weekday dressing." Include entry points for a trend guide, bestsellers, sale, and gift ideas. This section should feel like merchandising, not a blog: no dates, authors, article excerpts, or comment counts.

## Newsletter offer

Include a newsletter block with the headline "Subscribe and get 10% off your first order" and fields for email address, date of birth, and a women or men preference choice, followed by a subscribe button. Add a short privacy sentence in fictional wording and a link to https://aldervale.example/privacy. The form is presentational only; submitting it must not send data anywhere. Style it as a clean white or pale aqua panel with near-black text, thin grey field borders, and a solid near-black button with white text. Do not turn this block into a consent banner and do not add cookie wording.

## Footer

Finish with a deep footer in white and light grey. Organise links into columns headed "For customers", "Company", and "Help", with fictional links for gift certificates, mobile app, delivery, payment, returns and exchanges, support, stores, about the company, about the brand, careers, wholesale, and contacts. Add a fictional phone-style line written as "8 (800) 000-00-00", social links labelled Telegram, VK, TikTok, and YouTube pointing to .example addresses, and app badges represented by labelled placeholder boxes for app stores. Close with small legal links for terms, user agreement, loyalty rules, privacy policy, and a sitemap, all pointing to .example addresses. Footer text is small, grey, and dense, with headings in near-black.

## §8A Motion Table

Measured in a rendered capture at desktop 1440x900 and mobile 390x844. Only the rows below were measured; do not invent other timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Autoplay on page load | Announcement marquee strip, desktop | Continuous horizontal scroll, two duplicate tracks, infinite loop | 34080 ms per loop | linear | Rendered capture, running animation snapshot |
| Autoplay on page load | Announcement marquee strip, mobile | Continuous horizontal scroll, two duplicate tracks, infinite loop | 8520 ms per loop | linear | Rendered capture, running animation snapshot |
| Hover or state change | Header icon / link element, desktop | Colour change | 250 ms | ease | Rendered capture transition |
| Focus or state change | Newsletter-style form field border | Border colour change on all four sides | 250 ms | ease | Rendered capture transitions, desktop and mobile |
| Focus or state change | Form field floating label and its text | Transform, font-size, letter-spacing, and line-height change together | 250 ms | ease | Rendered capture transitions, desktop and mobile |
| State change | Sliding panel element, desktop | Transform shift | 300 ms | ease | Rendered capture transition |
| State change | Sliding panel element, mobile | Transform shift | 200 ms | ease | Rendered capture transition |

No other entrance, scroll-reveal, carousel-autoplay, loader, or parallax timing was measured in the rendered capture; anything beyond the rows above is not recorded and must not be given an invented millisecond value.

## Responsive

The homepage stylesheet contains a large-screen breakpoint at a minimum width of 1280 px, so treat wide desktop as the primary composition: multi-column campaign grid, full category row, and multi-column footer. For smaller screens, stack campaign panels, allow category shortcuts to wrap or scroll horizontally, keep tap targets generous, and collapse footer columns into a single column or accordion-like groups. A rendered capture was completed at both widths: the mobile page renders taller than the desktop page and its announcement marquee loops faster (see the motion table). Exact mobile ordering, menu behaviour, sticky-header behaviour, and banner proportions beyond that are not recorded and must be kept plain, accessible, and free of horizontal page overflow. The viewport should support a 390 px wide phone layout and a 1440 px wide desktop layout without overlapping text.

## What does not exist

There is no blog, no article page, no product detail page, no working basket, no checkout, no payment form, no account dashboard, no order tracking, no chat widget, no cookie banner, no consent-settings button, no video player, no audio, no map, and no external image or font loading in this specification. Prices, stock counts, ratings, reviews, and delivery promises are not specified and must not be invented as real-looking retail data beyond the fictional newsletter offer already stated.

## Build

Build a single self-contained homepage using semantic header, nav, main, section, and footer elements. Use CSS grid for the campaign wall, category tiles, collection tiles, and footer columns. Represent every photograph with a labelled placeholder box in the palette. Keep JavaScript minimal: department switching may toggle an active state, the mobile menu may open and close, and the newsletter form may show a harmless in-page confirmation, but no data leaves the page. Respect reduced-motion preferences by disabling non-essential transitions. Ensure focus states are visible using the teal accent or near-black outline.

## Verify

Check that the header shows Women and Men departments, search, favourites, account, and basket actions; that at least six campaign panels, twelve category tiles, and four collection tiles are present; that the newsletter block contains email, date of birth, preference choice, and a subscribe button; and that the footer contains customer, company, and help columns plus social and app placeholders. Confirm only the seven palette hex values appear, no proprietary font is named or loaded, all links use .example addresses or anchors, no cookie or consent banner exists, no external media is embedded, and the layout works at desktop and phone widths without overlap or horizontal scrolling. Confirm motion uses only the measured values in the motion table and that unrecorded motion has no invented timing.
