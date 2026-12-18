# GridRunner Collective — iOS Menu List Screen (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds a single mobile app screen faithfully, without adding or "improving" anything.

## Goal
Rebuild ONE iOS screen of GridRunner Collective, a fictional fast-casual Mexican grill: the menu browse list shown before add-to-bag and checkout. Output one self-contained portrait `index.html` (phone-width, no device frame, inline CSS and JS only).

## Rules
- Copy menu names verbatim in ALL CAPS: BURRITO, BURRITO BOWL, LIFESTYLE BOWL, QUESADILLA, SALAD.
- Stacked list: every row visible at once, plain vertical scroll — no accordion, no carousel, no dividers between rows.
- "DIGITAL ONLY" is a small dark-brown pill with white text (not a rotated stamp), only on LIFESTYLE BOWL and QUESADILLA.
- No prices, no tab bar, no app header, no bag button on this screen.
- Food photos are replaced with CSS/SVG stand-ins in the same composition (photo left, name right).
- The website (white header with red pepper logo, MENU / CATERING / REWARDS / OUR VALUES / NUTRITION, "SMOKED BRISKET" hero) is NOT part of this screen and must not be built.
- Row tap behaviour was not observed; do not invent detail pages. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
GridRunner Collective iOS app, menu browse screen. Description: "Menu screen displaying various food items with corresponding images and names." Tags: Browse & Discover, Stacked List, Adding to Cart & Bag, Selecting & Choosing, Sharing.

## §2 Palette and Type
White background `#FFFFFF`; menu names dark brown `#451400`; "GROUP" label gold/tan `#C2A878`; "DIGITAL ONLY" pill `#451400` with white text; black iOS status bar text. Menu names: bold all-caps sans, relatively large, left-aligned beside the photo. "GROUP": small all-caps regular/medium in tan with a people icon. Generic system sans stack only. Generous vertical spacing between rows.

## §3 Status Bar
"9:41" at the top (signal, Wi-Fi and battery details not recorded — keep generic).

## §4 Group Label
"GROUP" in tan all caps with a people icon, above the first menu row.

## §5 Menu List
Each row: food photo on the LEFT, name on the RIGHT.
1. BURRITO — foil-wrapped burrito.
2. BURRITO BOWL — bowl with guacamole.
3. LIFESTYLE BOWL — bowl; pill "DIGITAL ONLY".
4. QUESADILLA — quesadilla; pill "DIGITAL ONLY".
5. SALAD — salad.
6. One more item cut off at the bottom — show only the top of its photo, no name.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Row tap | tap | Destination not observed | Not observed |
| 2 | List scroll | scroll | Plain vertical scroll | Implied |
| 3 | Image load | load | Static | Not observed |
| 4 | Badge animation | load | None | Not observed |
| 5 | Hover / pressed | tap | Not observed | Not observed |
| 6 | Loader | load | None observed | Not observed |
No motion is verified; at most a subtle pressed state.

## Responsive
Observed only as one portrait phone screen. On wider viewports centre a phone-width column (max ~430 px).

## What Does Not Exist
No prices, tab bar, app header, bag, checkout, filters, search, pagination, website navigation, hero, rewards strip, cookie banner, video or map.

## Build
One portrait HTML file from this specification only: status bar, GROUP label, five stacked rows and one cut-off row.

## Verify
Compare with the captured screen top to bottom and report: No. | Screen | Section | Source | Replica | Fix | Priority, ordered by impact (structure first, then missing/invented elements, then text, then spacing).
