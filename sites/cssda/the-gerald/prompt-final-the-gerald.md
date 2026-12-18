# Halcyon Co 22 — Apartment Hotel Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds hotel booking homepages: white header with phone and Book Now, aerial hero with a teal booking bar, room cards and a direct-booking modal.

## Goal
Build a 1:1 replica of the Halcyon Co 22 Apartment Hotel homepage (halcyonco22.example). One `index.html`, one scrolling page with a benefits modal and a chat bubble.

## Rules
- Copy text verbatim. H1 "Halcyon Co 22 APARTMENT HOTEL" sits white over the hero.
- No cookie banner or sign-in wall on load. The benefits modal appears only after scrolling near the footer; a chat bubble "Hi, how can I help?" sits bottom-right.
- No prices, no testimonials, no email address. One room only: "Classic King Studio".
- Colours: white #fff, text #333, greys #ddd / #777, teal #0f766e for buttons and booking bar. Fonts: a clean humanist sans for body, a book serif for headings (generic stacks).
- No video, no iframe. Imagery is drawn with CSS gradients.

---

# Replica Specification

## §1 Identity
Halcyon Co 22 Apartment Hotel — apartment-style accommodation on the Corran Bay foreshore, WA.

## §2 Header
White bar: boxed logo "Halcyon Co 22 Apartment Hotel", phone "(00) 0000 0100", teal "BOOK NOW". Menu: HOME, STAY, EAT & DRINK, FUNCTIONS, OFFERS, EXPLORE, GALLERY, ABOUT US, WHAT'S ON.

## §3 Hero
Aerial beach/foreshore image, H1 "Halcyon Co 22 APARTMENT HOTEL", 4.5-star rating, carousel arrows, teal booking bar: "Arrival", "Departure", "2 guests", "BOOK NOW".

## §4 Welcome
H2 "Welcome to Halcyon Co 22 Apartment Hotel"; H3 starting "Bringing together attention to detail…" and a short summary of the stay.

## §5 Rooms
H3 "Rooms"; card H4 "Classic King Studio", "1 Bed, 2 Guests", "VIEW ROOM".

## §6 About Us + Gallery
H3 "About Us" with a summary; H3 "Gallery" with a thumbnail strip.

## §7 Book now
H2 "Book now", H3 "Plan your stay", "Find your Corran Bay".

## §8 Footer
Headings "Halcyon Co 22 Apartment Hotel", "Corran Bay Accommodation", "About Halcyon Co 22", "Social Media" (Facepage, Picturegram). "25 Harbour Ave, Corran Bay, WA, 6530"; "(00) 0000 0100"; "2026All rights reserved"; "Powered by Canvasly".

## §9 Overlays
Modal H2 "Unlock Exclusive Benefits When You Book Direct" + "MAKE A BOOKING" + "Close dialog", fades in after scrolling to the footer. Chat bubble "Hi, how can I help?" + "Close".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Modal fade | 0.3s | ease-out | verified |
| 2 | Hero carousel slide | 0.6s | ease-in-out | verified |
| 3 | Spinner | 1s steps(8) / 2s | steps(8) / linear | verified |
| 4 | General transitions | 0.15s / 0.2s / 0.6s | ease-in-out | verified |
| 5 | Modal backdrop fixed, opacity .5 | none | none | verified |

## Responsive
Below 768px the menu collapses to a toggle, the booking bar stacks vertically and room/gallery cards go full width.

## What Does Not Exist
Prices, testimonials, email address, more than one room, video, iframe, cookie banner, reduced-motion rules in the source. Sub-pages /pricing /about /blog /contact /careers are identical 404s ("SORRY, PAGE NOT FOUND") and are not built.

## Build
One `index.html`, inline CSS/JS, hero carousel (two slides), modal triggered near the footer, dismissible chat bubble. Respect prefers-reduced-motion.

## Verify
- Header with phone and BOOK NOW; H1 over hero; booking bar with Arrival / Departure / 2 guests.
- One room card; modal appears near the footer and closes.
- No external requests, no media tags.
