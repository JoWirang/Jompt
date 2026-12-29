---
title: Northlane Registry — Expired Domain Notice
sourceUrl: https://encrypter.site
siteType: Landing Page
author: tole
tags: domain, registry, auction, notice, landing
---

# Northlane Registry — Expired Domain Notice

## Role

You are a front-end developer rebuilding a single-page domain-registry notice as a faithful, self-contained web page. Work from this specification only; invent no extra sections, navigation, forms, or marketing claims beyond what is described here.

## Goal

Recreate a quiet, utilitarian landing page that tells a visitor one specific web address has lapsed, explains how its owner can renew it, and then offers a short list of other addresses currently up for auction plus a mobile-app download prompt. The page is mostly typography on a dark gradient, with one translucent notice card, one translucent auction band, white auction rows, and red call-to-action buttons.

## Rules

- Use only fictional names, addresses, prices, and copy in the spirit of the examples below; every outbound link must point to a `.example` address such as `https://northlane.example/renew` and every email, if one is needed, must use a `.example` domain.
- Do not add a cookie banner, consent dialog, newsletter form, search box, account menu, or site navigation; none of those belong on this page.
- Do not fetch live data. Hard-code a small set of fictional auction rows so the page renders completely offline.
- Media are labelled placeholder boxes only: a wordmark placeholder in the header and two app-store badge placeholders in the footer. Draw no logos and hot-link no images.
- Keep the layout single-column and centred on narrow screens, widening into the two-column arrangements described below on large screens.
- Motion is minimal and functional. Only the measured timings in §8A may be implemented; anything marked "not recorded" must be left static rather than given an invented duration.

# Replica Specification

## §1 Palette and type

The page background is a radial gradient anchored at the bottom-left corner, moving from a deep teal `#1c7277` into a very dark indigo `#1c1342`, so the lower-left of the viewport glows teal while the rest settles into near-black blue. Body text is white `#fff`. The single accent is a brick red `#d3321f` used for primary buttons and for the thick edge of the notice card; its hover state darkens to `#962416`. The notice card sits on a translucent near-black fill derived from `#1f1f1f` at roughly sixty percent opacity, and the auction band uses an even fainter translucent dark wash. Auction rows are solid white cards with dark grey text `#353535`, and row hover lightens the row to a pale grey described in words only. Focus rings on buttons are a bright blue outline, also described in words rather than as an extra swatch.

Type is a plain system sans-serif stack — the character of a default operating-system UI font, neutral and unbranded, with no display face anywhere. Headings and buttons are bold (weight 700); body copy is regular (weight 400). The lapsed address itself is the largest text on the page, bold, tightly tracked, and allowed to break across lines. Section headings step down through large bold sizes, body copy sits at small-to-base sizes, and the auction table mixes large bold names and prices with small muted countdown text.

## §2 Header and lapsed address

At the very top, inside a centred container capped at about 80rem with modest side padding, an 80px-tall bar holds a single left-aligned wordmark placeholder box, roughly 155 by 28 pixels, labelled "Northlane Registry wordmark". Below it, generous vertical padding (about 80px top and bottom) frames the lapsed address as the page's main heading — for example "vaultmeadow.example" — set bold at roughly 36px on small phones, 48px from the small breakpoint, and 72px from the medium breakpoint up, with slightly tightened letter-spacing. The heading is centred on narrow screens and left-aligned on large screens. There is no tagline, menu, or secondary link in this header area.

## §3 Expiry notice card

Under the address, a bold heading reads "Domain registration has expired." at roughly 24px on phones, 30px from the small breakpoint, and 36px from the medium breakpoint, centred on narrow screens and left-aligned on large ones, with about 80px of space below the whole section. The notice itself is a rounded-corner card with a translucent near-black fill and a thick 4px brick-red edge: along the bottom on narrow screens, switching to the left edge on large screens. Inside, padding is about 24px, rising to 32px on small screens and up, and the content stacks vertically with a 24px gap before becoming a horizontal row, vertically centred, on large screens.

The card's text column opens with a bold sub-heading, "Renewal instructions", followed by a short paragraph in the spirit of: "If you own vaultmeadow.example, you may still be able to renew it through your Northlane Registry account. To renew: sign in, open Domain List, select vaultmeadow.example, and choose Renew." The address and the words "Domain List" and "Renew" are bold within the sentence. Beneath it, a bold line of three underlined text links separated by middle dots: "Sign in", "Renewal help", and "Renewal and redemption fees", each pointing to a `.example` address. To the right of the text on large screens — centred below it on narrow ones — sits one large primary button, 56px tall with 16px side padding, 8px corner radius, bold 18px white text on brick red, labelled "Renew this domain".

## §4 Auction band

A full-width band with a faint translucent dark wash separates the notice from the footer. Inside the same centred container, about 32px of vertical padding and a minimum height near 296px hold two halves that stack on narrow screens and sit side by side, vertically centred, on large screens, with a 32px gap. The left half is centred text on narrow screens and left-aligned on large ones: a bold heading "Want a domain name like this?" at roughly 24–30px, a supporting line "Discover domains on auction now" stepping from 14px up to 24px across breakpoints, and below it another large 56px brick-red primary button labelled "See all auctions".

The right half is the auction list: a full-width table with separated rows, about 8px of vertical space between rows, and no visible header row. Each row is a white rounded card whose cells share the row's background: the address name in large bold dark text, truncated with an ellipsis if too long; the price right-aligned in large bold text, such as "$1,240"; a small muted countdown such as "Ends in 2d 5h" that is hidden on the narrowest screens and appears from the small breakpoint up; and a small 32px-tall brick-red "Bid now" button right-aligned at the row's end. Cell padding is about 8px, with extra left padding on the name cell. The whole row behaves as a link to that address's `.example` auction page, while the button is a link in its own right. Invent four to six fictional rows with varied names, prices, and countdowns, including one that simply reads "Ended". While such a list would load, a small spinning loader may appear in this column; in this static rebuild the rows are present immediately.

## §5 Footer and app badges

The footer returns to the plain gradient, inside the centred container with about 80px of vertical padding, centred on narrow screens and left-aligned from the medium breakpoint up. A bold heading, "Download the Northlane Auctions app", steps from 14px through 18px to 24px across breakpoints, followed by the line "Take auctions with you wherever you go" at 14–18px. Below, a list with 32px gaps stacks two badge placeholder boxes vertically and centred on narrow screens, then lays them out in a row from the medium breakpoint: one roughly 144 by 48 pixels labelled "Download on the App Store" and one roughly 162 by 48 pixels labelled "Get it on Google Play", each wrapped in a `.example` link. There is no copyright line, legal row, or social icon set.

## §6 Buttons, links, and focus states

Primary buttons are inline-flex, bold, white on brick red, with an 8px radius and no visible border; on hover the red darkens, and on active press it darkens further still. The large size is 56px tall with 18px text; the small auction size is 32px tall with 16px text and 8px side padding. Underlined text links in the notice card keep the white body colour. Keyboard focus on a button shows a bright blue border with an inset ring of the same blue and no default outline. Disabled buttons, if any are shown, are reduced to forty percent opacity with a not-allowed cursor. No button scales, lifts, or casts a shadow in any state.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover | Auction table row cells | Background colour shifts from white to pale grey | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP re-capture (mobile pass): repeated background-color transitions on table cells at this duration and easing |
| Loading | Auction list loader | Circular spinner rotates a full turn, repeating | 1000ms | linear | CDP re-capture (desktop and mobile passes): loader spin animation at this duration and easing |
| Hover / active | Primary buttons | Background red darkens in two steps | not recorded | not recorded | Colour states measured; no transition timing recorded |
| Page load | Heading, notice card, auction band, footer | Entrance or reveal animation | not recorded | not recorded | No entrance animation observed |
| Scroll | All sections | Scroll-triggered reveal or parallax | not recorded | not recorded | No scroll animation observed |
| Click | Auction row | Navigates to the row's auction page | not recorded | not recorded | Behaviour only; no animated transition |

## Responsive

The container is fluid with side padding that grows from about 16px to 48px on wider screens, capped near 80rem. Breakpoints that matter are roughly 400px, 768px, 980px, 1200px, 1440px, and 1920px for container widths, with the main layout switch — centred stacked content becoming left-aligned two-column rows, and the notice card's red edge moving from bottom to left — at the large breakpoint around 1024px. The countdown cell in auction rows is hidden below the small breakpoint. Heading sizes step up at the small and medium breakpoints as specified in each section. Behaviour between the named breakpoints, and on very short viewports, was not separately verified; interpolate plainly rather than inventing extra layouts.

## What does not exist

There is no navigation bar, menu, search field, sign-in form, price filter, sort control, pagination, testimonial, feature grid, pricing table, FAQ, newsletter signup, cookie banner, chat widget, or footer link column. There are no photographs, illustrations, icons, or maps — only the wordmark and badge placeholder boxes. Nothing auto-plays, auto-scrolls, or loops except the small loading spinner while auction rows would load.

## Build

Build one static page with semantic header, main, and footer regions, the gradient on the body, and the container, card, band, table, and button styles exactly as specified. Hard-code the fictional auction rows; add no network requests, analytics, or external assets. Keep the row-click behaviour with a small script or by making each row's cells contain links, ensuring the "Bid now" button still works independently. Use the system sans-serif stack so no font files are needed.

## Verify

Check at a narrow phone width and a wide desktop width that: the address heading wraps without overflowing; the notice card's red edge sits on the bottom when stacked and on the left when wide; the auction countdown cell hides on the narrowest screens; row hover lightens the whole row over the measured timing; buttons darken on hover and press with a visible blue focus ring when tabbed to; every link points to a `.example` address; and no banner, form, or extra section appears anywhere on the page.
