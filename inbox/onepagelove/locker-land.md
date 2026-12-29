---
title: Cubby Row — Pickup Boxes for Shops and Hosts
sourceUrl: https://www.lockerland.com.au
siteType: Landing Page
author: tole
tags: pickup, retail, b2b, carousel, accordion
---

# Cubby Row — Pickup Boxes for Shops and Hosts

## Role
You are a front-end builder recreating a single-page B2B campaign site for a fictional network of self-service pickup boxes. Build it as one self-contained page with fictional copy throughout; do not reuse any real brand, organisation, place, person, statistic source, or downloadable document.

## Goal
Persuade two audiences — online shops and venue hosts — that adding free, round-the-clock pickup compartments helps customers and foot traffic. The page flows: hero carousel, proof statistics, three shopper personas, a video section, a host/merchant benefits toggle, two downloadable toolkits, a get-started split, and an FAQ accordion.

## Rules
- Fictional brand "Cubby Row", fictional copy, fictional statistics with fictional source lines.
- Every photograph or video is a labelled placeholder box (for example `[Photo: shopper collecting a package at dusk]`); never hotlink real media.
- Links are inert placeholders such as `https://shop.example/hosts` and the contact address is `hello@cubbyrow.example`.
- No cookie banner, no consent popup, no tracking scripts, no real checkout, no login.
- Keep the checkerboard motif, the cream-and-red palette, and the rounded, friendly card language described below.

# Replica Specification

## §1 Palette and type
Measured colours (use only these): warm cream `#FDF3DB` as the dominant page and checker ground, signal red `#DC1928` for the checker squares, primary buttons and big numerals, deep oxblood `#580A10` for dark panels and footer text, muted brick `#952425` for secondary panels and hover states, near-black ink `#171717` for body copy, and soft off-white `#FAFAFA` for card surfaces on coloured grounds. Type character: a humanist grotesque display face with light, regular, medium and bold weights plus italics, set tight and large for headlines, paired with a mono face for small eyebrow labels, stat captions and button microcopy. Headlines are sentence case, generously sized, with occasional italic accent words. Body copy is short, plain and benefit-led; nothing is justified.

## Header
A slim sticky header on cream: wordmark placeholder at left, a single pill button with a mail glyph reading "Enquire now" at right. No multi-item navigation menu; the page is a scroll story with that one persistent call to action.

## Hero carousel
Full-width hero on a red-and-cream checkerboard field. A large rounded card holds a five-slide carousel: each slide is a labelled photo placeholder (shoppers, pickup wall in use, merchant counter, host venue, toolkit flat-lay) with a short caption chip. Previous/next chevron buttons and five dot indicators sit below the card, with an aria-live "Carousel playing" status for screen readers. Beside or above the card, the headline reads "Give your customers more delivery choice, or bring more visitors through your door" with a supporting line inviting the visitor to step inside and see how pickup boxes help a business grow, plus the same "Enquire now" pill.

## The stats
Section heading "The stats" over three oversized red numerals on cream: "3 in 4", "69%" and "1 in 2", each with a one-line caption about delivery experience, checkout choice, and wanting nearby collection points. A small mono source line under the row credits two fictional research reports with a year. Numerals animate in on scroll (see §8A); captions stay static.

## Who is using the boxes
Heading "Who's using pickup boxes?" followed by three expandable persona cards, each a photo placeholder with a headline and an "Expand" affordance: a younger always-online shopper rarely home for deliveries; a time-poor frequent buyer; a value-driven careful shopper who prizes security and reliability. Expanding a card reveals two or three short fictional bullet points; only one card needs to be open at a time.

## See it in action
A video section: heading "See pickup boxes in action", a line about an interactive video series for shoppers, merchants and hosts, and a large rounded placeholder frame with a centred circular play button. The frame is inert — clicking may toggle a "Video placeholder" label, but no real player, embed or autoplay.

## Explore the benefits
Heading "Explore the benefits" with the prompt "Open a compartment to explore". A two-way toggle switches between "For hosts" and "For merchants"; each state shows a panel with a photo placeholder, three checkmarked benefit lines, and a sun/moon-style icon pair used as a decorative day-night motif for round-the-clock access. Switching swaps panel content without a page reload.

## Toolkits
A dark oxblood panel: heading "Bring your 24/7 delivery aisle to life", copy about tools, tips and resources for adding free pickup boxes to a checkout or a venue, and a mono eyebrow "Inside these toolkits, you'll discover:" above three checkmarked lines (value for business and customers, real examples from current partners, practical first steps). Two download cards — "Merchant toolkit" and "Host toolkit" — each with a download glyph; both link to inert `.example` placeholders, never real documents.

## Get started
Heading "Get started" with a reassuring line about offering a delivery experience that fits around real life. Two large choice cards side by side: "I'm a merchant" and "I'm a host", each with a short line and an arrow; both are placeholder links.

## FAQs
Heading "FAQs" and a five-question accordion: what a pickup box is, why customers choose it, whether it helps checkout completion, whether it attracts visitors to a venue, and who it suits best. Each row shows the question with down/up arrow glyphs; answers are two or three fictional sentences. Rows open and close with the accordion motion in §8A.

## Footer
A minimal footer strip on cream with the wordmark placeholder, the fictional contact address, and small print. No sitemap columns, no social icon row, no legal link farm.

## §8A Motion Table
Only measured values are listed; anything not measured is marked not recorded. Rows below are from rendered CDP capture at 1440×900 and 390×844 (animationStarted events; durations, delays and easings as captured).
| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero carousel card | Fade/rise reveal | 600ms | ease-out |
| Page load | Hero supporting copy and overlay block | Delayed fade/rise reveal | 600ms, 1600ms delay | ease-out |
| Scroll into view | Section headings | Fade/rise reveal | 500ms | ease-out |
| Scroll into view | Section supporting copy | Delayed fade/rise reveal | 500ms, 250ms delay | ease-out |
| Scroll into view | Decorative badge and illustration elements | Spring settle (rotate/translate) | 750ms, delays 0ms / 150ms / 300ms | spring-like linear() curve |
| Scroll into view | Side decorative element | Spring settle | 800ms, delays 300ms / 500ms | spring-like linear() curve |
| State change | Side decorative element | Quick fade/transform | 200ms | ease-in |
| Hover / state change (desktop) | Navigation follower pill | Spring slide to active item | 450ms | spring-like linear() curve |
| Scroll / state change | Large panel | Scale blend | 1000ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / state change | Compartment door panel | Width and transform open/close | 300ms, delays 0ms / 200ms | cubic-bezier(0, 0, 0.2, 1) |
| Hover / state change | Primary buttons | Box-shadow, padding and height blend | 100ms | ease-in-out |
| Hover / state change | Accordion item frame | Box-shadow blend | 100ms | ease-in-out |
| Hover / state change | Carousel dot indicators | Opacity blend | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| State change | Small text/chip elements | Quick blend | 150ms | ease-in-out |
| Hover / state change | Choice card and its image | Background-colour blend; image rotate and scale | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Mount/unmount | Popover-style elements | Enter/exit fade-scale | 150ms | linear |
| Click | FAQ accordion row height | Height open/close | not recorded | not recorded |
| Toggle | Hosts/merchants panel swap | Crossfade | not recorded | not recorded |
| Autoplay | Hero carousel advance interval | Slide change | not recorded | not recorded |
| Scroll | Checkerboard background | Parallax or drift | not recorded | not recorded |

## Responsive
Desktop (1440px): hero card and copy share the checker field, stats sit three-across, persona cards three-across, get-started cards two-across, toolkits two-across inside the dark panel. Mobile (390px): everything stacks in one column, the carousel card goes full-bleed with dots centred, stat numerals stack with captions beneath, the benefits toggle stays two-up as a segmented control, and the header keeps only wordmark plus "Enquire now". Tap targets stay at least 44px; headline sizes step down but keep the tight leading.

## What does not exist
No pricing table, no checkout or payment flow, no account or login, no location finder or map, no blog, no careers page, no real video player, no downloadable real documents, no cookie or consent banner, and no multi-page navigation. Do not add any of these.

## Build
Single HTML file with inline CSS and vanilla JS (or one small framework component tree). Implement: sticky header, five-slide carousel with chevrons, dots and aria-live status, scroll-reveal via IntersectionObserver using the §8A timings, persona expanders, hosts/merchants toggle, FAQ accordion, and placeholder media boxes with visible labels. Checkerboard via CSS gradients in the two measured colours. Respect `prefers-reduced-motion` by disabling reveals and carousel autoplay.

## Verify
Check at 1440×900 and 390×844: checker field renders in cream and red only; carousel advances and dots track; stats, personas, benefits toggle, toolkits, get-started cards and five FAQ rows all present; accordion and toggle work by keyboard; no real brand names, no external media, no cookie banner, and every link or email uses `.example`. Motion timings match §8A, with unmeasured items left unanimated or instant rather than invented.
