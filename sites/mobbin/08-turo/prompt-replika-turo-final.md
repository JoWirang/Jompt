# Bramble Labs 771 — iOS Car Search Home (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds a single mobile app screen faithfully, without adding or "improving" anything.

## Goal
Rebuild ONE iOS screen of Bramble Labs 771, a fictional peer-to-peer car-rental marketplace: the car search home with a headline, a pill search field, a "Recently viewed" card carousel and a row of small car thumbnails. Output one self-contained portrait `index.html` (phone-width, no device frame, inline CSS and JS only). Prices are a snapshot from 22 Nov 2026.

## Rules
- Copy text verbatim: "Skip the rental counter", "Find the perfect car", "City, airport, address, or train station", "Recently viewed", "Harbor Voyager 2016", "No trips", "$46/day".
- The carousel is horizontal: card 1 fully visible, card 2 partly visible and cut at the right edge with a photo stand-in only (no invented text).
- No prev/next buttons, dots, star ratings, review counts or heart icons on the cards.
- The small thumbnail row has no heading and no text; it is cut off at the bottom.
- The tab bar exists below the visible area but its contents were not verified: do not build it.
- No header, logo or status bar. Car photos are CSS/SVG stand-ins.
- The website view (host earnings banner, "Rent a car, not a rental car" hero, location tabs, footer) is NOT part of this screen.
- Generic font stacks only. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Bramble Labs 771 — peer-to-peer car rental; screen: Car Search (iOS). Description: "Search bar to find a car by city, airport, address, or train station." Tags: Pricing, Home, Tab Bar, Search Bar, Card, Carousel.

## §2 Palette and Type
White background `#FFFFFF`; headline, names and price black `#111111`; subtext and "No trips" grey `#7A7A7A`; search field `#F3F3F3` with grey placeholder; purple magnifier `#593CFB`; white card bodies, no shadows. One system sans family: large bold headline, regular grey subtext, bold section title, bold model name and price. Pill search field, rounded cards, left-aligned single column with side padding.

## §3 Headline
"Skip the rental counter" (large, bold, black, left). Below: "Find the perfect car" (grey, regular).

## §4 Search Field
Full-width light-grey pill with a purple magnifier on the left and placeholder "City, airport, address, or train station". No separate search button, no date fields, no dropdown.

## §5 Recently Viewed
Section title "Recently viewed". Horizontal carousel. Card 1: minivan photo stand-in on top, white body: "Harbor Voyager 2016" (bold), "No trips" (grey), "$46/day" (bold, right-aligned). Card 2: partial, photo stand-in only.

## §6 Thumbnail Row
One horizontal row of small car thumbnails under the carousel, cut off by the bottom edge, no text.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Carousel scroll | swipe | Horizontal scroll with card 2 peeking | Implied by layout |
| 2 | Search focus | tap | Not observed | Not observed |
| 3 | Card tap | tap | Destination not observed | Not observed |
| 4 | Entrance animation | load | None observed | Not observed |
| 5 | Price count-up | load | Static snapshot | Not observed |

## Responsive
Observed only as one portrait phone screen. On wider viewports centre a phone-width column (max ~430 px).

## What Does Not Exist
No header, logo, status bar, tab bar contents, date pickers, filters, ratings, favourites, carousel arrows or dots, website banner, hero, footer, cookie banner, video or map.

## Build
One portrait HTML file from this specification only: headline, search pill, "Recently viewed" carousel with one full and one cut-off card, and the cut-off thumbnail row.

## Verify
Compare with the captured screen top to bottom and report: No. | Screen | Section | Source | Replica | Fix | Priority, ordered by impact (structure and interaction first, then missing/invented elements, then text and prices, then spacing).
