# Bramble Labs 771

- **URL:** https://bramblelabs771.example
- **Gallery:** ScreenShelf
- **Type:** Peer-to-peer car-rental marketplace; search home. ScreenShelf tags: Pricing, Home, Tab Bar, Search Bar, Card, Carousel. Description: "Search bar to find a car by city, airport, address, or train station."
- **Author:** agot
- **Source:** DPS/prompt-library (08-stand-in brand)

---

You are a Senior UI/UX Designer and front-end developer. Rebuild the "Bramble Labs 771" car-rental marketplace home exactly as described below.

COLOURS: white background, black text, a purple magnifier icon and a square purple search button; the live site adds a teal car hero photo. (No hex codes were published — use white + black + purple.)

TYPOGRAPHY: large bold black sans headline ("Skip the rental counter" / "Rent a car, not a rental car"); grey subtext; bold model names and $/day prices.

LAYOUT:
1. App screen: white background, a large bold black sans headline "Skip the rental counter", grey subtext "Find the perfect car"; a light-grey fully-rounded search field with a purple magnifier icon and the placeholder "City, airport, address, or train station"; a "Recently viewed" section with a horizontal carousel of car cards — a photo on top, a white card body, a bold black model name (e.g. Harbor Voyager 2016), grey "No trips", a bold "$46/day" right-aligned.
2. Live site: a thin top banner "Earn up to $1,000 per month sharing your car on Bramble Labs 771"; a white header with a black Bramble Labs 771 wordmark and an outlined "Earn on Bramble Labs 771" pill; a large rounded-corner hero photo (teal car) with a centred white bold headline "Rent a car, not a rental car" and a white search card overlapping its bottom edge, divided into Where / From / Until fields (date and time dropdowns, labelled, keyboard-operable) and a square purple search button with a white magnifier (on mobile, the search card stacks below the hero photo instead of overlapping it); an icon tab row below (All, Airports, Monthly, Nearby, Delivered, Cities) — sticky, so users can jump between carousels; repeated carousels ("SUV rental in Dallas", "Average daily prices for a 3-day trip", Tesla in Honolulu, monthly rentals, trucks…) with round prev/next arrow buttons (previous disabled at start, reduced opacity) — cards have large rounded photos (~16px radius, lazy-loaded), a white heart favourite button on the photo (with a pressed state), a bold model/year, a star rating with a review count (e.g. ★4.96 (32)), a bold $/day and a grey $ total (e.g. $236/day, $708 total); a footer with expandable accordion sections (Bramble Labs 771, Locations, Explore, Hosting) with aria-expanded.

ANIMATIONS & INTERACTIONS (required):
- The carousels scroll with prev/next arrows; the icon tabs filter the carousels; the search card submits a search; hearts toggle favourites; the footer accordions expand/collapse.

RESULT: one app search screen + one marketplace website (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
