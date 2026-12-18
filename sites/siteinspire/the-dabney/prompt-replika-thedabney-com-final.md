# Stackline 63 — Restaurant Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds warm, editorial restaurant sites: mustard/gold page, cream cards, elegant serif headings and small spaced capital labels.

## Goal
Build a 1:1 replica of the Stackline 63 homepage, a fictional hearth-cooking restaurant at 63 Lantern Row, Harbor City, Eastmere. One `index.html`, one long page. The second page observed (the à la carte menu) is a PDF; it is documented in §9 and is NOT built as a web page.

## Rules
- Copy text verbatim, including capitalisation and odd spacing ("Tues - Thurs, 5:30 - 9:30PM Fri - Sat, 5:30 - 10:00pm", "HOLIDAYS HOURS AND CLOSINGS").
- Truncated text is copied up to the cut and marked "[truncated — rest not observed]"; do not complete it.
- The right-hand navigation column is fixed (right edge, full height) on desktop. The footer card is fixed at the bottom behind the content and is revealed when scrolling to the end.
- Section photographs were only ever seen as thin horizontal strips; render them as thin gradient strips, never full images.
- No cookie banner, no pop-up, no loader. No animation durations are verified (see §8A); do not invent reveal motion.
- Colours (measured): mustard/gold #B48400 page, cream #F2EDD7 cards and light text, body text #2B292A, dark text #2D3037, blue-grey notice card #B2C1C3. Sharp corners (no radius). Fonts: a script-like light serif for H1, a regular serif for body, a condensed grotesk sans for labels — use generic stacks.

---

# Replica Specification

## §1 Identity
Stackline 63 — "Mid-Atlantic Cuisine" (the H1). Restaurant; homepage + PDF menu. Centred serif wordmark "Stackline 63" at the top of the mustard page.

## §2 Right navigation column (fixed)
"MENUS", "RESERVATIONS", "LOCATION", "CONTACT", "GIFT CARDS", "THE CELLAR", "PRIVATE EVENTS", "STAR GUIDE 2025". Small spaced capitals. Hover on MENUS showed no visible change.

## §3 Hero notice card
Centred blue-grey/cream card, centred text: "STACKNOG IS BACK!", a bottle photograph, "PRE-ORDER YOUR BOTTLES HERE", "HOLIDAYS HOURS AND CLOSINGS", "Stackline 63 will be closed the following dates for private events:", "Tuesday, December 1st", "Thursday, December 3rd", "We will be closed Thanksgiving and December 24-26th for the Holidays.", "We will be OPEN the following Sundays and Mondays: [truncated — rest not observed]".

## §4 About — three text sections with photo strips
H1 "Mid-Atlantic Cuisine". Two-column grid (gap 80px) on desktop, body 20px/28px.
- "FROM THE LAND" — "At Stackline 63 we know the names and faces of the people who grow our produce and provide our proteins. We work with farmers, purveyors and watermen to source the very best ingredients from the Mid-Atlantic region. Our goal is to showcase the quality and diversity of the ingredients and the wonderful people who raise, grow and produce them."
- "TO OUR KITCHEN" — "At the heart of Stackline 63 is our hearth – an open wood-burning fire where so much of our cooking takes place. This simple, soulful approach to cooking is the very root of our cuisine."
- "AT YOUR TABLE" — "At Stackline 63, you are a guest in our home – not a number. We make it a priority to get to know our guests, and give them a dining experience that is relaxed and approachable, while providing the highest level of hospitality."

## §5 Today's Menus
"TODAY'S MENUS" with large serif underlined links "à La Carte", "Drinks", "Wine" (each opens a PDF; link to "#").

## §6 Our Team
"OUR TEAM": "Elias Marrow Owner & Chef", "Rowan Pike Owner & Director of Operations", "Theo Quill Bar Director", with a portrait strip.

## §7 Location + Hours/Contact (fixed footer card)
"LOCATION" / "63 Lantern Row, Harbor City, Eastmere". "HOURS" / "Tues - Thurs, 5:30 - 9:30PM Fri - Sat, 5:30 - 10:00pm" / "Contact" / "555-010-0263" / "hello@stackline63.example" / "Join Our Team", "Press Inquiries", "Gift Cards", "Private Events", "The Cellar", "Instagram". Bottom line: flower emblem, "Make a reservation" (underlined serif), "STAR GUIDE 2025". No copyright line.

## §8A Motion Table
| No. | Animation | Trigger | Status | Duration | Easing |
|---|---|---|---|---|---|
| 1 | section photo strips | scroll | NOT VERIFIED | not recorded | not recorded |
| 2 | right nav column | scroll | NOT VERIFIED (fixed, not animated) | not recorded | not recorded |
Measured stylesheet transitions (nav link colour 200ms ease-in-out, notice card opacity 150ms linear, menu link border 100ms linear) were never seen moving; a colour change on hover is acceptable but not required.

## §9 Second page — à la carte PDF (not built)
"DINNER", "Friday, November 6th, 2026", "— SNACKS —", "SWEET POTATO ROLL baymouth catfish, preserved ramp 18/ea", "MAINE LOBSTER crispy potato, chives 15/ea", ... "— SMALL PLATES —", "— FAMILY STYLE —", "— SIDES & SUPPLEMENTS —", ending "HOLLOW RIDGE FARMS WAGYU TENDERLOIN 12 per ounce [truncated — rest not observed]".

## Responsive
Breakpoints 700px / 1000px / 1350px. Below 1350px the right nav becomes a top bar row; below 700px the about grid stacks to one column and the footer card is static.

## What Does Not Exist
No cookie banner, no pop-ups, no loader, no carousel motion, no web page for the menus, no copyright line, no full section photos.

## Build
Single `index.html`, inline CSS/JS, generic font stacks, photo strips as CSS gradients, no external resources, honour `prefers-reduced-motion`.

## Verify
All copy above present verbatim; right nav fixed; footer card revealed at page end; photos only as thin strips; no external URLs.
