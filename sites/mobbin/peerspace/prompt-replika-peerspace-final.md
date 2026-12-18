# Aperture Journal One — Venue Rental Marketplace Search Screen (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds single captured web screens faithfully as one static HTML file.

## Goal
Rebuild ONE captured desktop screen of Aperture Journal One (fictional marketplace to rent spaces by the hour for meetings, workshops, events and shoots): a full-bleed photo hero with the header, a white search card whose "Where?" dropdown is open, a bottom-left headline, a bottom-right listing caption and a black strip at the bottom. Only this screen.

## Rules
- Copy text verbatim, including the lowercase value "dallas" and the arrow in "Search →". "Earn $50" stays "$50".
- The header links appear in this exact order: "Earn $50", "Inbox", "Bookings", "Boards", avatar.
- The hero photo is copyrighted: draw a bright loft interior with CSS gradients (large windows, plants, people at a table, darker edges).
- The black bottom strip has no recorded content; build it empty.
- No loader, cookie banner, pop-up, video or animation.

---

# Replica Specification

## §1 Identity
- Aperture Journal One, aperturejournalone.example, English, desktop viewport.
- Palette (estimates): photo darks #1A1A1A–#2A2A2A, warm lights #E8E0D4–#F2EDE6, plant green #4A6B4A; search card and dropdown white #FFFFFF; Search button black #111111 with white text; header text white; field labels grey #6B7280; field values #111111; headline line 1 white, line 2 light grey #D9D9D9; caption white / grey #C9C9C9; bottom strip black #000000.
- Type: bold uppercase sans wordmark; large bold sans headline; small sans labels.

## §2 Header (over the photo)
Left: wordmark "APERTURE JOURNAL ONE" (white, bold, uppercase). Right: "Earn $50", "Inbox", "Bookings", "Boards", round avatar.

## §3 Search card (white, centred in the hero, one row)
- "What are you planning?" / "Workshop"
- "Where?" / "dallas"
- "When?" / "Anytime"
- Black button "Search →"

## §4 Location dropdown (open under "Where?")
"Dallas, TX, USA" / "Dallas, GA, USA" / "Dallas, OR, USA" / "Dallas, NC, USA" / "Dallas, PA, USA"; footer "Results powered by Mapline".

## §5 Headline (bottom-left)
"Find a space." (white) / "Fulfill your vision." (light grey).

## §6 Listing caption (bottom-right)
"Meeting — Industrial Loft" / "MINNEAPOLIS MN, US".

## §7 Bottom strip
Thin black strip along the bottom edge; no text.

## §8A Motion Table
| # | Element | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Location dropdown | Focus "Where?" | Open in the capture; opening motion not seen | not recorded | Not verified |
| 2 | Search button, header links | Hover / tap | Not tested | not recorded | Not verified |
| 3 | Hero photo | Load | Static image | none | Not verified |
| 4 | Loader, pop-up, video, carousel | Load | None | none | Absent |

## Responsive
Desktop captured. Under 800px the search fields stack vertically and the caption moves under the headline.

## What Does Not Exist
No further sections, no footer, no listings grid, no cookie banner on this screen.

## Build
One self-contained `index.html`, inline CSS (a small inline script may toggle the dropdown), generic fonts, CSS-gradient photo, `prefers-reduced-motion` respected.

## Verify
Header order exact; three fields with exact values; five dropdown rows plus attribution; headline two lines; caption two lines; black strip present.
