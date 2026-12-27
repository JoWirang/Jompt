---
title: Casa Lumen Furniture Atelier
sourceUrl: https://bebitalia.com
siteType: E-commerce
author: tole
tags: furniture, interior, catalogue, minimal
---

# Casa Lumen Furniture Atelier

## Role

You are a front-end builder recreating the structure and mood of a refined
furniture catalogue website as a fully fictional brand. Every name, product,
price, person, and line of copy in this specification is invented. Build a
calm, gallery-like shopping experience for sofas, armchairs, tables, beds,
and storage pieces, presented with generous white space and quiet typography.

## Goal

Produce a single-page catalogue experience with a restrained header, a large
editorial hero, category browsing, a product grid, a designer story section,
a showroom invitation, and a complete footer. The result should feel like a
premium interiors showroom translated to the web: slow, spacious, and
product-led, with photography placeholders doing most of the visual work.

## Rules

- Use only the fictional brand, products, prices, and copy given here.
- Do not add a cookie banner, consent bar, newsletter pop-up, or chat widget.
- Media must be labelled placeholder boxes, never external image URLs.
- Contact details use .example addresses only, for example
  hello@casalumen.example and https://casalumen.example/showrooms.
- Motion timings that were not measured are marked "not recorded"; do not
  invent millisecond values for them.
- Re-capture status: a rendered capture completed in both viewports
  (desktop 1440 x 900, mobile 390 x 844) and recorded genuine animation
  events in each; the measured motion is in §8A. Palette and type remain
  described in words only, with no hex values or proprietary font names.

# Replica Specification

## §1 Palette and type

No colours were measured, so no hex values are published here. Describe the
palette in words: warm off-white page background, soft stone-grey panels,
near-black body text, muted taupe secondary text, and a single restrained
accent in deep olive or clay used only for links, prices, and small labels.
Type by character: an elegant, light-weight serif or refined humanist sans
for large headlines with generous letter spacing on small uppercase labels,
paired with a clean neutral sans for body copy, navigation, and prices.
Headlines are large and sparse; body text stays small, quiet, and widely
lead. No proprietary font names are specified.

## Header and navigation

A slim top bar carries the fictional wordmark "Casa Lumen" on the left,
primary links (Sofas, Armchairs, Tables, Beds, Storage, Designers) in the
centre, and search, account, and basket icons on the right. A thin utility
strip above it may announce fictional delivery terms. The header stays
visually flat with a hairline divider; header movement timing is measured
in §8A. On small screens the links collapse behind a menu button; the
exact mobile menu behaviour beyond the measured submenu and header timings
in §8A is not recorded.

## Hero

A full-width editorial hero: one large labelled placeholder box for a living
room scene, an oversized headline such as "Rooms that breathe", a short
supporting sentence, and a single understated call to action, "Explore the
collection". Keep the composition asymmetrical with text resting in open
space rather than boxed cards. Carousel track and slide-figure timings are measured in §8A; any
parallax is not recorded.

## Category browsing

Below the hero, a row of category tiles (Living, Dining, Sleeping, Working,
Outdoor), each a labelled placeholder box with a small uppercase caption and
a fictional piece count. Tiles sit in a strict grid with narrow gutters.
Hover zoom or caption movement is not recorded.

## Product grid

A catalogue grid of fictional products, for example the "Alba three-seat
sofa" at 2,450 credits, the "Nube lounge chair" at 890 credits, the "Tavolo
oak dining table" at 1,620 credits, and the "Riposo platform bed" at 1,980
credits. Each card shows a labelled placeholder box, product name, designer
name (invented, such as Mara Velluto or Jonah Feld), a one-line material
note, and the price. Filters for category, material, and price may sit in a
left rail on desktop. Card hover states, quick-view behaviour, and filter
transitions are not recorded.

## Designer story

An editorial two-column section pairing a labelled portrait placeholder with
a short fictional interview excerpt and a "Meet the designers" link. Keep
the tone quiet and architectural, with a pull-quote set in large type.
Scroll-triggered reveal behaviour is not recorded.

## Showroom invitation

A full-width stone-grey panel inviting visitors to a fictional showroom,
with an invented address, opening hours, and a booking link pointing to
https://casalumen.example/visit. No map embed; use a labelled placeholder
box if a visual is needed.

## Footer

A multi-column footer with fictional links for collections, company,
support, and legal pages, plus the contact address hello@casalumen.example.
Close with a small-print line carrying the fictional brand name and year.
No social icons beyond simple text links.

## §8A Motion Table

Measured by rendered capture in both viewports (desktop 1440 x 900, mobile
390 x 844): 174 genuine started animation events on desktop and 14 on
mobile, excluding cancelled events and one consent-dialog artifact on
desktop. Durations, delays, and easings below are exactly as captured;
anything not listed is not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Carousel advance / slide change | Carousel track | Transform slide movement | 500 ms | ease | Started transform events, delay 0 ms, both viewports |
| Carousel advance / slide change | Slide figures (including active and next states) | Visibility, opacity, and background-colour transitions | 350 ms | ease | Started events on desktop, delay 0 ms |
| Hover / click | Navigation submenus | Visibility and transform open-close movement; grid-template-columns change on the image submenu | 200 ms | cubic-bezier(0.42, 0, 0.58, 1) | Started events, delay 0 ms, both viewports |
| Hover | Navigation link underline (::after) | Width change | 200 ms | cubic-bezier(0.42, 0, 0.58, 1) | Started events on desktop, delay 0 ms |
| Scroll | Header | Transform hide/show movement | 200 ms | ease | Desktop delay 0 ms; mobile delay 500 ms, with a matching 200 ms z-index transition at 500 ms delay on mobile |
| Scroll | Section headings and tiles | Reveal on entry | not recorded | not recorded | Not observed as a distinct measured event |
| Hover | Product cards | Image or caption shift | not recorded | not recorded | Not observed |
| Click | Filter controls | Grid change | not recorded | not recorded | Not observed |
| Idle | Hero media | Ambient loop beyond the measured carousel movement | not recorded | not recorded | Not observed |

No cookie or consent banner is replicated; consent-dialog motion was
excluded from the genuine count and from this table.

## Responsive

Desktop structure is described at a wide catalogue layout; the mobile
capture completed (390 x 844) and its measured motion is in §8A, while
small-screen layout behaviour beyond that is not recorded. As a safe
fallback, stack the hero text above its placeholder, reduce the product
grid to two columns then one, move filters above the grid behind a toggle,
and collapse the header links behind a menu button. Treat layout details beyond the measured motion as provisional.

## What does not exist

No cookie or consent banner, no pop-up offers, no live chat, no real brand
names, no real product photography, no external image or font URLs, no
account system, and no checkout flow beyond a decorative basket icon. No
measured colour values or font names are published; animation timings are
only those measured in §8A.

## Build

Build one self-contained page using semantic landmarks: header, nav, main,
section, and footer. Use CSS grid for the category tiles and product grid,
flexbox for the header and footer columns, and labelled placeholder boxes
with visible captions wherever photography would sit. Keep the fictional
copy exactly as specified, keep prices in fictional credits, and keep every
link on .example addresses. Add gentle, generic transitions only where
needed for usability, without presenting them as measured replica motion.

## Verify

Check that the page renders with the fictional brand only, that every media
area is a labelled placeholder, that no consent banner or pop-up appears,
that all links use .example addresses, that motion follows the measured
§8A timings with unlisted motion left settled, and that the layout holds
together at desktop and small-screen widths.
