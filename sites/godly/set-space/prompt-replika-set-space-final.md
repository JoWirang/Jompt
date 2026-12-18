# VantageGrid Press — Production Locations SaaS Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds cinematic, editorial SaaS landing pages: pure black canvas, very large white serif headlines, small lowercase typewriter labels, warm film-style photography and a single vivid orange accent.

## Goal
Build a 1:1 replica of the VantageGrid Press site (fictional software for managing film, TV and advertising production locations). One `index.html` holds two views: the long home page and the About page, reached through the header link "about" (hash route `#/about`; the logo returns home). English copy verbatim.

## Rules
- Copy all text verbatim, including the repeated identical sub-block sentences in sections 01, 03 and 04 — they look like copy errors on the source page; never "fix" them.
- The hero heading reads "All your locations, together at last." on two lines (the source's extracted text lost the spaces as "togetheratlast."; build the visible form). It appears word by word on load.
- The header clock is static text matching the captures: "10:49pm" on the home view, "10:50pm" on the About view. Never a live clock.
- A ticker line scrolls horizontally under the hero; section headings and images fade/slide in on scroll.
- Colours in words: black background, white text, white serif headlines, small white lowercase typewriter labels, one vivid orange accent for "create account" and the final call-to-action band, black-on-white "MOST POPULAR" tag, warm film-style photo placeholders. Fonts: a serif for headlines, a monospace for nav and labels, a plain sans for body. Generic stacks only.
- All photos and the map are drawn gradient placeholders. No `<img>`, `<video>`, `<audio>`.
- Every click whose effect was never observed ("Explore locations", "Watch demo", "create account", "sign in", "Get started", "Choose Studio", "Start free trial", "request a feature", "faqs", footer links) is a dead link/button. The AI search in section 05 is text only.
- No cookie banner, pop-up, form, cart or checkout. Inline CSS and JS only, no external resources. Honour `prefers-reduced-motion` (words, ticker and reveals appear static).

---

# Replica Specification

## §1 Identity
- Site: VantageGrid Press (vantagegridpress.example). Type: company profile / SaaS landing page for production locations; long home page + About page.

## §2 Header (both views)
One row. Left: logo mark + "vantagegridpress.example", "about", "faqs". Right: clock ("10:49pm" home / "10:50pm" About), "sign in", orange filled button "create account".

## §3 Hero (home)
- H1 "All your locations, together at last." (two lines, huge white serif, word-by-word entrance).
- Subheading "Find, manage, and share locations."
- Body "Locations are the foundation of every production. VantageGrid Press brings yours together in one calm place."
- Buttons "Explore locations" and "Watch demo". Large location photo below.

## §4 Ticker
White on black, scrolling horizontally: "Locations for film, TV, advertising, photography & content —" repeated.

## §5 "01 — LOCATIONS"
Photo. Heading "Every location, all in one place." Body "Build a library of locations. Track details, contacts, and history, all tied to the place itself." Sub-blocks (identical sentence ×3): "ADD NOTES — Create notes about a location and assign them to your team."; "ADD AREAS — Create notes about a location and assign them to your team."; "ADD TAGS — Create notes about a location and assign them to your team."

## §6 "02 — MAP & EXPLORE"
Map image with pins. Heading "See your world at a glance." Body "Explore the map and your locations in one place. Filter by type, region, or saved collections."

## §7 "03 — COLLECTIONS"
Photo. Heading "Share collections with your team or clients." Body "Create collections of locations and share them with anyone. Collaborators can view, comment, and download." Sub-blocks (identical sentence ×3): "CREATE COLLECTIONS — Share your locations with collaborators and clients."; "SHARE EXTERNALLY — Share your locations with collaborators and clients."; "DOWNLOAD — Share your locations with collaborators and clients."

## §8 "04 — COLLABORATE"
Photo. Heading "Work together, beautifully." Body "VantageGrid Press is built for teams. Assign tasks, leave comments, and keep everyone on the same page." Sub-blocks: "COMMENTS — Create notes about a location and assign them to your team."; "WORK TOGETHER — Create notes about a location and assign them to your team."; "PITCH-READY — Create notes about a location and assign them to your team."; "DOWNLOAD — Keep your collection in full resolution. Download a single image, or your whole collection as a zip."

## §9 "05 — SEARCH & AI"
Dark, with an "AI" badge. Heading "Search that understands you." Body "Find the perfect location with natural language search." Bullets: "AI SEARCH — Describe the location in your own words. VantageGrid Press will find it."; "FILTERS — Narrow down by permits, sun direction, region, or style."; "SMART TAGS — Tags are added automatically as you upload images."

## §10 "06 — EVERYTHING ELSE"
Heading "And so much more." Items: "FULL-RES IMAGES — Keep your collection in full resolution. Download a single image, or your whole collection as a zip."; "MAP & SATELLITE VIEW — Explore your locations on a detailed map with satellite view."; "LOCATION HISTORY — Track location usage, contacts, and permits for every place."

## §11 Pricing
Heading "Pricing that just makes sense." Body "Simple plans for productions of every size. No hidden fees." Note above the cards "The first plan is free for 30 days".
- "Scout — $12 /mo — For location managers scouting the next great spot. — 1 user — 25 active locations — 50 GB storage — Standard support" — button "Get started".
- "Studio — $29 /mo — For production teams managing multiple locations. — Up to 5 users — Unlimited locations — 500 GB storage — Priority support" — tag "MOST POPULAR" — button "Choose Studio".
- Note below "Prices in AUD, plus GST."

## §12 Final call to action
Full-width orange band: "Ready to find your next location?" with buttons "Start free trial" and "Watch demo".

## §13 Footer (both views)
Two-column wordmark "Vantage / Grid". Acknowledgement: "VantageGrid Press acknowledges the Traditional Custodians of the land on which we work and live. We recognise their continuing connection to land, water and community and celebrate their enduring presence and knowledge." Links "ROADMAP / TERMS / PRIVACY / MEDIA / WALKTHROUGH / hello@vantagegridpress.example / INSTAFRAME / LINKEDUP". Address "FERN HOUSE / 15 LANTERN ST / HARBOURVALE 3999". Bottom "© 2026 VantageGrid Press, ALL RIGHTS RESERVED".

## §14 About view
- Full-width photo (hands holding an "I'D RATHER BE ON LOCATION" sticker, a can marked "RIPTIDES", bread and candles) with white serif overlay "We believe that thoughtfully designed software has the power to transform how we work." The photo area starts black and then loads; the heading enters word by word.
- Body "VantageGrid Press is crafted in Harbourvale, Australia, by a team with backgrounds in film, design and technology. We have a shared passion for building things digital, while celebrating the physical world." Caption "PHOTOGRAPH BY THEO BRANDT".
- Team: "Callum Ashby is a designer, programmer and educator whose practice focuses on creating websites and digital tools that are both visually considered and functionally robust — exploring how code and design thinking can work together to support contemporary visual communication." / "Nina Lowe works between documentary, locations and casting, with several years of experience in location management across both screen agency and production. She previously spent two years in Screenfund's Location and Production Support department managing the state locations database."
- Line "Collaborating with location managers and screen industry experts to transform how we work." + link "request a feature".
- Roadmap: "UPCOMING — Bulk edit location info / Native Image Editing / Location Status / Reverse Image Search / Download CSV data / Video Uploads"; "IN PROGRESS — Star favourites in collections and projects / Favourite Locations / Location Sunrise / Sunset Tracking"; "COMPLETED — Bulk Location Uploads / Full Screen Gallery / Location Files / Switch Dark mode / Light mode / Download Collection Images / AI Search / Automatic Image Tagging / Map Satellite View".
- Footer as on home (assumed; not recorded separately).

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Hero heading appears word by word | load | verified | not recorded (stand-in 0.12 s stagger) |
| 2 | Ticker scrolls horizontally | load | verified | not recorded (stand-in 40 s linear) |
| 3 | Section headings and images fade/slide in | scroll | verified | not recorded (stand-in 0.7 s) |
| 4 | Header clock differs between views (10:49pm → 10:50pm) | load | verified | static text in the replica |
| 5 | About hero photo loads (black first) | load | verified | not recorded |
| 6 | Nav "about" opens the About view | click | verified | not recorded |
| 7–15 | "Explore locations", "Watch demo", "create account", "sign in", "Get started"/"Choose Studio", "Start free trial", "request a feature", footer links, AI search/filters | click / type | not observed | not recorded |

## Responsive
Observed at 1919 × 998 only. Under 900 px stack media and text, stack pricing cards, hide "faqs" and "sign in".

## What Does Not Exist
Cookie banner, pop-up, forms, cart, checkout, login wall, a working search, the "faqs" page content.

## Build
One `index.html`, inline CSS and JS, hash routing for About, no external resources, generic font stacks.

## Verify
- Repeated sub-block sentences are present exactly as listed.
- Clock text is "10:49pm" on home and "10:50pm" on About.
- Prices "$12 /mo", "$29 /mo", "Prices in AUD, plus GST." and "The first plan is free for 30 days" are present.
