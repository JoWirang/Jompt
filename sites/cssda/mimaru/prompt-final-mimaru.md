# Harbor Craft Lab — Apartment Hotel Brand Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds warm, family-travel hotel brand sites with a floating pill header, video-led experience sections, manual carousels and FAQ lists.

## Goal
Build a 1:1 replica of Harbor Craft Lab ("APARTMENT HOTEL Harbor Craft Lab"), a fictional chain of apartment hotels in the fictional country of Aoshima. One `index.html` with views: Home, About (`#/about`) and a "Not Found" view (`#/404`, used for /pricing, /blog, /contact, /careers). English copy verbatim.

## Rules
- Copy text verbatim, including the joined "deletedor" on the 404 view.
- No prices anywhere; offers are percentages only. Testimonials show the name only with a "quote text not verified" note.
- Palette: warm blush background #fcf6f4 and #eeebe9, ink #222222, navy #1c2a4e, slate #495571. Body in a geometric sans, headings in a serif; generic stacks.
- Videos (4 in source, all "Unable to play media.") become labelled placeholders; no `<video>`.
- The source shows a cookie banner bottom-right on every page and a Black Friday pop-up centre-right on Home and About (not on 404); both close with "×".

---

# Replica Specification

## §1 Header (fixed white pill, hides on scroll down)
Logo "APARTMENT HOTEL Harbor Craft Lab"; "Menu", "About Harbor Craft Lab", "Find Harbor Craft Lab", "Search by List", "Search by Experiences", "Search by Destination", "Bookmark", "My Page", "Language English", navy button "BOOK".

## §2 Hero
H1 "Stay Together, Feel at Home in Aoshima"; "Find Your Harbor Craft Lab"; "Experience at Harbor Craft Lab Watch the video"; "Scroll"; button "Search"; video placeholder. Search tabs: "Search by List", "Search by Experiences", "Search by Destination".

## §3 Travel Style Finder and Experiences
"Travel Style Finder". "Experience at Harbor Craft Lab The Family Trip", "... The Couple's Trip", "... The Friends' Trip", each with a video placeholder.

## §4 For a precious trip
"For a precious trip that makes you want to come back." — "Unwind at Harbor Craft Lab like you would at home", "Together, let's create a trip that is uniquely "you"", "Travel effortlessly without the hassle of hotel searches". Facts: "Rooms varying in size from roughly 40 to 100 m2", "Comfortable living room and dining space", "Up to 10 guests can stay together depending on the room type", "Staff who feel like friends are here for your support", "Support for concerns and problems during travel", "29 locations in Eastport, Bayport, Old Capital", "Convenient location, close to the station". Closing: "Travel effortlessly with family and friends in your own style. Welcome to Harbor Craft Lab, the urban area apartment hotel."

## §5 Harbor Craft Lab Series
Manual carousel ("Next slide", "Go to slide 1/2/3", no auto-advance): "Harbor Craft Lab SUITES Eastport Riverside", "APARTMENT HOTEL Harbor Craft Lab -SUITES-", "Harbor Craft Lab Eastport North Gate", "Harbor Craft Lab SUITES Eastport Bridge Ward", and more.

## §6 Stories, Special Offers, Voices
"Stories". "Special Offers": "BLACK FRIDAY SALE — Up to 60% OFF Stays from December 2025 to March 2026" ("2025.12.01 - 2026.03.31"), "New Hotel Openings — Enjoy Up to 30% OFF!", "Long Stay Discount", "Early Bird Discount — Stay for up to 4 nights with a 10% discount", "Harbor Craft Lab x Pocket Pals — Discover the Pocket Pals Room!", "The Best Time to Visit Eastport, Old Capital, and Bayport". "Travelers' Voices": "Lena and family".

## §7 FAQ
"Can I make a reservation with an early check-in or late check-out?", "Where can I park my car?", "Is breakfast included in the room rate?", "Can I send my luggage ahead to Harbor Craft Lab?", "Are there any rooms available for 5 or more people?", "What is the process for check-in and check-out?"

## §8 News and Find
"News" / "New Hotel Openings" / "Notice of Temporary Suspension of Booking and Customer Service Phone Lines During the Year-End and New Year Holidays", "Now Open: Harbor Craft Lab SUITES Old Capital Central", "What's New". "Find Harbor Craft Lab": "Search by List", "Search by Experiences", "Search by Destination", "Travel Style Finder", "[Eastport]", "[Old Capital]", "[Bayport]".

## §9 Footer
No address/phone/email. Links News, FAQ, Contact Us, Sustainability, Travel Agent, Instagram, Facebook, YouTube, Terms of Use, Global Privacy Policy, Membership Regulations, Social Media Terms of Use, Social Media Policy, Accommodation Contract, Specified Commercial Transactions Act, Operating Company, Recruit. "COPYRIGHT © HARBOR HOTEL MANAGEMENT CO., LTD. ALL RIGHTS RESERVED." / "HARBOR HOTEL MANAGEMENT Example Group®".

## §10 Overlays
Cookie banner: "This website uses cookies." "Details" "×". Pop-up: "BLACK FRIDAY SALE", "Now till Dec.3", "Click here for details", "Book now for the New Year holidays or cherry blossom season!", "×".

## §11 Sub-views
About: "Our Inspiration", "Unwinding time. Endearing ties.", an empty navy ribbon, the Family Trip block, "For a precious trip…" with facts, "Harbor Craft Lab Series", "Find Harbor Craft Lab". Not Found: "Not Found" / "The page you are looking for might have been deletedor its URL might have changed. Please return to the top page, or use the search." / "Back to Top Page".

## §8A Motion Table
| # | Element | Timing | Status |
|---|---|---|---|
| 1 | Header fixed, hides on scroll down | — | verified |
| 2 | Transform transitions | 400 ms cubic-bezier(0.215,0.61,0.355,1) | verified |
| 3 | Long transform transitions | 850 ms cubic-bezier(0.23,1,0.32,1) | verified |
| 4 | Colour/background | 200 ms linear-like | verified |
| 5 | Reveal | opacity 750 ms + transform 1000 ms | verified |
| 6 | Series carousel (manual) | not recorded | unverified |
| 7 | Overlays fixed, no loader | — | verified |

## Responsive
Desktop only observed. Header collapses to logo + Menu + BOOK under 800px; grids stack.

## What Does Not Exist
Prices, loader, playable video, forms, verified testimonial quotes.

## Build
One `index.html`, inline CSS/JS, hash views, manual carousel, dismissible overlays, reduced-motion support added.

## Verify
- "deletedor" kept; pop-up absent on Not Found; header hides on scroll down; no `<video>` or external requests.
