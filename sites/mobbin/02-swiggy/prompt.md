# EchoShift Digital — Food Delivery App Home + Website (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds app screens and marketing pages faithfully, without adding or "improving" anything.

## Goal
Rebuild the EchoShift Digital food-delivery app home screen plus its live website landing view, exactly as described below, in one self-contained `index.html` (inline CSS and JS only, no external assets). Gallery tags: Home, Browse & Discover, Adding & Creating, Creating Account, Logging In, Onboarding, Searching & Finding; elements: Tab Bar, Segmented Control, Avatar.

## Rules
- Colours: deep navy/indigo app header, white category tiles, an orange microphone icon, a yellow ORDER NOW button, green rating badges; the website uses a bright orange header and a pale-pink illustrated hero. No hex codes were published — use deep navy + white + orange + green.
- Type: bold rounded sans for headings, smaller grey text for details. Generic font stacks only.
- Food photos and illustrations are replaced with CSS/SVG stand-ins.
- Do not add colours, sections or components beyond this description.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "EchoShift Digital" — food delivery, quick commerce, dining out. Domain echoshiftdigital.example.

## §2 App Header
Deep navy/indigo header with white location text "Lakeview Metro Station" and a circular avatar top-right.

## §3 Category Tiles
Four large rounded-square tiles: FOOD (white, burger emoji), QUICKMART (dark, "9 mins" badge), TABLEOUT, SCENES.

## §4 Search
White fully rounded search pill "Search for 'Pizza'" with an orange microphone icon and a VEG toggle. The search row sticks to the top on scroll.

## §5 Promo Banner and Tiles
Banner "Foodie Weekend — Flat ₹150 OFF" with a yellow ORDER NOW button. Four small promo tiles: "65% OFF", "Dishes From ₹29", "Flat ₹150 OFF", "Food In 10 Mins Bolt".

## §6 Restaurant List
Segmented control: "MIN Rs. 100 OFF" / "10 MINS DELIVERY". Horizontal restaurant cards with photo stand-ins (lazy), green rating badges 4.4, 4.3, 4.2 (text alternative "4.4 out of 5"), discount text "65% OFF UPTO ₹125" and "₹165 OFF", delivery time "30–35 mins", heart favourite icons with a pressed state. Bottom tab bar.

## §7 Website View
Bright orange header, white EchoShift Digital logo with an orange pin, links "EchoShift Digital Corporate", "Partner with us", an outlined "Get the App" pill and a black "Sign in" pill. Two pill search fields: location (orange pin + chevron) and "Search for restaurant, item or more". Pale-pink illustrated hero (buildings, burger characters) with bold black heading "We're not there yet!" and the city list ("685 cities", e.g. Bangalore, Gurgaon). Round prev/next carousel buttons at the hero's right edge. Light-grey footer with columns Company, Contact us, Available in (Bangalore, Gurgaon…), Life at EchoShift Digital, and "685 cities".

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Segmented control | tap | Switches the restaurant list |
| 2 | VEG toggle | tap | Filters vegetarian restaurants |
| 3 | Heart | tap | Toggles favourite with a pressed state |
| 4 | Hero carousel | prev/next | Moves the hero slide |
| 5 | Sticky search | scroll | Search row pins to the top |
Durations and easings were not recorded; use short natural values.

## Responsive
App home shown as a phone-width column; website view full width, stacking columns under 800px.

## What Does Not Exist
No checkout, cart page, login form, cookie banner, video or map. No extra sections, colours or badges.

## Build
One HTML file containing the app home screen followed by the website view, with the interactions above in inline JS.

## Verify
Compare with the source top to bottom and list differences as: No. | View | Section | Source | Replica | Fix | Priority, ordered by impact (structure and interaction first, then missing/invented elements, then text, then spacing).
