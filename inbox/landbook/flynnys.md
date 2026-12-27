---
title: Tussock Shave Co.
sourceUrl: https://flynnys.com
siteType: Shopping & Retail
author: tole
tags: razors, subscription, e-commerce, comparison-table, outdoor-cause
---

# Tussock Shave Co.

## Role

You are a front-end developer building a one-page e-commerce homepage for Tussock Shave Co., a fictional subscription razor label that gives a share of profit to outdoor and sporting initiatives. The page is bold, plain-spoken, and commerce-first: deep olive grounds alternate with white, one acid-yellow accent carries every call to action and highlight, and photography and video are represented everywhere by labelled placeholder panels. In live order it contains: a slim scrolling announcement bar; a header with navigation, a centred wordmark, and search, account, and cart icons; a deep-olive hero with a huge uppercase headline, a highlighted final word, a star-rating line, a yellow Starter Pack button, and a wide product photograph panel with small award-badge placeholders; a white word bar reading "START FRESH" and "GO FAR" around a small animal icon; a split video-and-copy section; a full-bleed brand banner image; a three-step "how it works" row; a wide yellow "Subscribe and Save" pill flanked by hairlines; a deep-olive savings section with three benefit cards; a white comparison table against unnamed others; a "Follow Us" social card row; a four-item information accordion beside a logo panel; and a footer with links, a newsletter email field, and policy links.

Add nothing beyond this specification: no product detail page, no working cart or checkout, no account area, no search results, and no second page. Every link points to an in-page anchor or an address ending in .example and goes nowhere. Prices, review counts, and claims below are fictional and stay consistent wherever they repeat.

## Goal

One self-contained page that feels like a confident, no-fuss razor storefront with a cause: deep olive and white grounds, near-black text, acid-yellow buttons with dark borders and soft 8–15 px corners, and oversized uppercase display type. Headlines run about 63 px on desktop with tight 1.02 leading; body copy is a clean sans at 15–16 px with 1.4–1.5 leading. Motion is restrained and measured: a slow scrolling announcement, an autoplaying muted looping video placeholder, smooth-scrolling step and benefit carousels on small screens, a 200 ms accordion, and short 125 ms hover colour changes on buttons. Where a duration is not recorded in §8A, do not invent one. Load nothing external, embed no real media, and play no audio.

## Rules

- Use only the fictional brand, product names, prices, and copy written in this prompt. Do not substitute real names, real products, or real contact details anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; placeholder panels use those values plus plainly described muted tones rendered without new hex codes, for example through opacity of the deep olive over white.
- Type is described by character only. Do not name or load any proprietary font; use a generic stack pairing a characterful display face for headlines with a clean sans for body text.
- Motion must follow §8A, whose timings come from rendered capture and from measured stylesheet and script values. Anything not listed is not recorded and must rest settled — no invented fades, parallax, or scroll reveals.
- Respect reduced-motion preferences: stop the announcement scroll, hold the video placeholder still, make carousel steps jump instantly, and settle every transition at once.
- All links point to in-page anchors or addresses ending in .example. The contact address is hello@tussockshave.example and the social handle shown is tussock.shave.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: wide photograph of a razor and its packaging on a deep olive ground".
- No banner, popup, chat widget, floating review tab, or third-party review widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The yellow call-to-action buttons are one component reused everywhere: same fill, border, corner radius family, and hover behaviour.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Deep olive #3d3a1f: hero and savings-section grounds, and dark placeholder tones.
- Acid yellow #ffff5d: every call-to-action button fill, the highlighted headline word, icon discs, and the social pill.
- Pale sage #e3e9c5: button hover fill and quiet tinted panels.
- White #ffffff: page ground, text on deep olive, and card grounds.
- Near-black olive #1f1d0f: primary text on white, button text, hairlines, and borders.
- Mid olive #7a743d: secondary accents, muted captions, and placeholder label text.
- Announcement navy #14284d: the scrolling announcement bar ground only.

Typography by character: headlines use a characterful, slightly condensed display face, uppercase, tight letter spacing around −0.02em, line height about 1.02, reaching roughly 63 px for the hero headline on desktop and scaling down fluidly on mobile. Section headings use the same face at roughly 36–48 px. Body copy, navigation, prices, and footer links use a clean neutral sans at 15–16 px, regular weight, 1.4–1.5 leading; small captions and the announcement text sit near 13–14 px. Button labels are sentence case, medium weight, about 18–22 px on the large yellow buttons. The wordmark is a simple bold wordmark, roughly 199 px wide on desktop and 155 px on mobile.

Layout character: full-bleed coloured sections edge to edge; contained rows centred in a wide container up to about 1440 px with roughly 64 px side padding on desktop and 16–20 px on mobile. Buttons are large and thumb-friendly — the subscribe pill is about 720 px wide on desktop, comparison and savings buttons roughly 240–380 px wide and 50–84 px tall — with a 1 px near-black border and 8–15 px corner radius, some with a small hard offset shadow. Cards have square-to-slightly-rounded corners and no soft shadow.

## Announcement bar and header

At the very top sits a slim announcement bar on the announcement-navy ground with white text, scrolling slowly and continuously sideways. Its messages, repeated to fill the track, are "Free gift wrapping – use code GIFT at checkout!" with the code word picked out on a pale-yellow highlight, and "Free shipping!". The scroll runs on a very long measured cycle (timing in §8A); it is decorative, pauses under reduced-motion, and the same messages remain readable as static text for assistive technology.

Below it, the header is a white row: navigation on the left — Shop, Starter Pack, Our Mission, and More — the TUSSOCK wordmark centred, and search, account, and cart icon buttons on the right, the cart showing a count of 0. Shop opens a wide dropdown of four product cards with portrait placeholder panels, name, and price: Refill Pack $24.99, Razor + Stand $29.99, Jumbo Pack $48.00, and Razor Pack $21.99; the cards fade in over 150 ms when the panel opens. On mobile the navigation collapses behind a menu button and opens a full-height drawer listing the same items. Drawer opening timing is not recorded; show and hide it without invented animation.

## Hero

The hero sits on the deep-olive ground with white text. Left-aligned copy block: the headline "SHAVE WITH PURPOSE" stacked over three lines with the final word, PURPOSE, set on an acid-yellow highlight mark with near-black text; beneath it a short subline, "Backing outdoor and sporting initiatives across the country."; a row of five stars with the text "87 reviews"; and a large acid-yellow "Starter Pack" button with near-black text, 15 px corners, and generous padding. Below the copy, a wide placeholder photograph panel at roughly 3:2 aspect shows a razor and its packaging on the deep-olive ground, with three small award-badge placeholders and a caption line tucked at one corner. The button hover moves the fill from acid yellow to pale sage and underlines the label.

## Word bar and video section

A white word bar follows: "START FRESH" stacked at the left, a small sheep icon placeholder in the centre, and "GO FAR" stacked at the right, all in large uppercase display type, spread across the full width with about 64 px side padding. It is static; no motion is recorded for it.

Next, a white split section: a tall placeholder video panel on one side (autoplaying, muted, looping, plays-inline in the live page; here a labelled still panel with a play affordance and no audio) and copy on the other. The copy reads, with the phrases "start fresh" and "go far" picked out on acid-yellow highlights: "A high performance shave for those that want to start fresh and go far." Then: "100% locally owned with 10% of profit supporting outdoor and sporting initiatives across the country. Shave with purpose." A yellow "Starter Pack" button with a hard offset shadow closes the block; its hover fill change runs at 125 ms ease-in-out.

## Banner, how it works, and subscribe pill

A full-bleed placeholder brand banner image spans the width with no text over it. Then the how-it-works row: three steps, each with a placeholder image, a numbered heading, and one line of copy — "1. Shop or Subscribe / Pick the option that suits your shave routine. Subscribe saves 25%.", "2. Receive / No fuss shaves, delivered straight to your door.", and "3. Enjoy / Clean, comfortable shaves without the fuss." On desktop the three steps form a grid; on mobile they become a horizontally scrolling carousel with previous/next arrow buttons that step one card at a time with smooth scrolling and disable at each end. The scroll duration is not recorded; use the platform smooth scroll, or an instant jump under reduced-motion.

Beneath, a subscribe banner: a hairline, a very wide acid-yellow pill button labelled "Subscribe and Save" with 15 px corners, and a hairline, in one centred row on white.

## Savings section

On the deep-olive ground again: a heading "Save up to 50% vs comparable blades" with "50%" highlighted in acid yellow, a yellow "Subscribe and Save" button, and three benefit cards in a row, each with a yellow icon disc, a bold title, and one line — "Backs the outdoors / 10% of profit backs outdoor and sporting initiatives", "Quality, affordable / Top quality, fair price", and "Free shipping / No fuss, straight to your door". A placeholder image of a razor blade cartridge accompanies the cards. On mobile the cards become a swipeable carousel with small dot indicators beneath; tapping a dot smooth-scrolls to that card, the active dot widens, and the dot width/opacity change runs at 150 ms ease.

## Comparison table

A white section with a two-column layout: left, the heading "The highest quality shave, without the high price tag." and a yellow "Subscribe and Save" button; right, a comparison table with two columns headed by the TUSSOCK wordmark and "OTHERS". Rows: "REFILL BLADES" priced $21 against $36–42, then "BACKS OUTDOOR INITIATIVES", "FREE SHIPPING", "BIODEGRADABLE PACKAGING", and "STRAIGHT TO YOUR DOOR", each with a tick in the brand column and a cross or dash in the others column. Row labels are small uppercase; hairlines separate rows.

## Follow us and information accordion

A white "Follow Us" row of three cards: the first card holds the heading "Follow Us" and a yellow pill with a camera icon and the handle "tussock.shave"; the other cards are placeholder photographs, one showing a razor with shaving cream beside a logo badge. Then an information section: a logo-and-tagline placeholder panel beside a four-item accordion — "Razor features" (a premium five-blade cartridge in stainless steel with a precision trimmer on the back; no gimmicks, just a sharp reliable razor), "Packaging information" (natural bamboo pulp, fully biodegradable and plastic free), "Manufacturing" (stainless steel put through multi-stage testing for sharpness, durability, and consistency), and "Shipping" (packed and shipped locally, free on standard deliveries, rural addresses may incur extra charges). One item opens at a time; the panel height and opacity animate over 200 ms ease-in-out and the toggle icon rotates over 125 ms ease-in-out.

## Footer

The footer is white with hairline dividers: link columns for Shop, Our Mission, and Contact; a short line "Join Tussock below or follow tussock.shave on social" with an email input and submit button for the newsletter (inert in this build); then a bottom row with "© 2026 Tussock Shave Co." and policy links — Privacy policy, Refund policy, Terms of service, Contact information, and Cancellation policy. All links end in .example or point to in-page anchors.

## §8A Motion Table

Timings are from rendered capture (mobile viewport completed; the desktop pass timed out on load, so desktop-only timings rest on measured stylesheet values) and from measured stylesheet and script values, in that order. Anything not listed is not recorded.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load, continuous | Announcement bar track | Sideways scroll loop of the repeated messages | 160000 ms per cycle | Linear, infinite; measured stylesheet value |
| Page load | Video panel | Autoplay, muted, looping, plays-inline | Not recorded (media length) | Still placeholder in this build; no audio |
| Header state change | Header bar | Opacity transition | 125 ms | ease-in-out, captured |
| Opening Shop dropdown / menu drawer | Product cards | Fade in | 150 ms | Captured; fill forwards |
| Hover / focus | Yellow call-to-action buttons | Fill acid yellow to pale sage, label underline | 125 ms | ease-in-out, measured stylesheet value |
| Tap arrow (mobile) | How-it-works carousel | Smooth-scroll one card | Not recorded | Platform smooth scroll; instant under reduced-motion |
| Tap dot (mobile) | Benefit carousel | Smooth-scroll to card | Not recorded | Platform smooth scroll |
| Carousel scroll | Benefit dot indicators | Active dot widens, opacity change | 150 ms | ease, measured stylesheet value |
| Tap accordion heading | Accordion panel | Height and opacity open/close | 200 ms | ease-in-out, captured |
| Tap accordion heading | Accordion toggle icon | Rotate | 125 ms | ease-in-out, captured |
| Scroll | All body sections | No scroll reveal recorded | Not recorded | Sections rest settled; do not add reveals |
| Hover | Word bar, banner, comparison rows | No motion recorded | Not recorded | Static |

Marketing-popup and search-overlay animations seen during capture belong to third-party/overlay UI that this specification excludes; they are not replicated and carry no timings here.

## Responsive

The main breakpoint is 750 px. At and above it: the header shows full navigation, the hero copy and media use the wide layout with 64 px side padding, the video section is two columns, how-it-works is a three-column grid with arrows hidden, benefit cards sit three-across, the comparison is two columns, and the follow-us row is three cards. Below 750 px: navigation collapses to a menu button and drawer, the wordmark shrinks to about 155 px, side padding drops to 16–20 px, the hero headline scales down fluidly, the video section stacks copy over media, how-it-works becomes a one-card-at-a-time scrolling carousel with arrow buttons, benefit cards swipe with dot indicators, the comparison stacks heading over table, the subscribe pill shrinks to a minimum of about 260 px, and footer columns stack. Touch targets stay at least 44 px. Nothing overlaps or clips at 390 px wide, and the announcement text remains legible.

## What does not exist

No consent or cookie banner, no popup, no chat widget, no floating review tab and no third-party review widget, no search overlay results, no working cart, checkout, account, or login, no product detail or collection page, no blog or journal section, no testimonial carousel in the body, no prices or products beyond those named, no real photography, video, logos, or award badges, and no audio. The newsletter form, dropdown cards, and all buttons are inert beyond the interactions described.

## Build

Build one self-contained page with inline styles and script only; load no external fonts, images, video, or libraries. Use semantic landmarks — header, nav, main, section, footer — with one h1 (the hero headline), section headings as h2, and the accordion as buttons with expanded state. Placeholder panels are labelled divs using the palette values and described muted tones, each with role="img" and an aria-label matching its visible label. The announcement track duplicates its messages for the loop and hides the duplicate from assistive technology. Carousels use native horizontal scrolling with scroll-snap; arrow and dot buttons scroll by one card. Keep the yellow button component identical everywhere it appears.

## Verify

Check at 1440×900 and 390×844: sections appear in the specified order with no extra blocks; only the seven palette hex values appear anywhere in the code; every link ends in .example or is an in-page anchor; the announcement scrolls on its measured cycle and stops under reduced-motion; hero highlight, star line, and button match the copy exactly; mobile carousels step one card, disable arrows at the ends, and sync dots; the accordion opens one item at a time at 200 ms; button hovers move to pale sage with an underlined label at 125 ms; no banner, popup, review widget, or audio appears; and keyboard focus is visible on every interactive element.
