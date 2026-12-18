# Alba Botanicals Collective — Wearable E-Reader Product Store (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding the Alba Botanicals Collective product homepage (a store for a wearable e-reader) and its product page, exactly as observed.

## Goal
Produce a 1:1 replica as one self-contained index.html with two views (Home and Product), following the section order below. Text comes ONLY from screenshots, verbatim.

## Rules
- Copy verbatim; fragments cut off at screenshot edges stay cut off ("Discontinu", "When was the last time you got lost in a good boo", "Pr", "side-lit w", etc.).
- No hex codes or font names were recorded in the browser; colours are described in words (terminal values are listed only as measured data).
- The cookie panel is NOT built — its text lives only in What Does Not Exist.
- Product photos become labelled placeholders; the three video areas become black boxes with a placeholder label — no `<video>`.
- No verified animations: all §8A rows are NOT OBSERVED, so the build stays essentially still (a sticky header is allowed as layout).

---

# Replica Specification

## §1 Identity
- Name: Alba Botanicals Collective — https://albabotanicalscollective.example. English. Product store for a wearable e-reader ("The world's first wearable e-reader."). Product: Alba Botanicals Collective Reader, First Edition.
- Observed live 29 Nov 2026, desktop, homepage loaded twice + full scroll + hover twice + second page + final reload. No form, no login.
- Colours: hero on a very dark brown-black ground with a warm orange-brown glow, big plain white heading, small white nav text, dark pill buttons with white text. Following sections black with white text and light-grey product images; footer black with white and grey text.
- Typography: large bold headings; smaller plain body text.

## §2 Header (stays at the top on scroll)
- One row: wordmark "Alba Botanicals Collective" left; "Buy" and "Menu" right; "Cart (0)" at the far right.

## §3 Hero
- Full-width column with a product photo and the large heading "The world's first wearable e-reader."; button "Learn More".

## §4 Press Logos (one row)
- "E-INK DAILY" / "TECH BEAT" / "Fortune Weekly" / "HOURS"

## §5 Comfort
- "Immersive reading. Maximum comfort." / "Get lost in a good book again."

## §6 Product
- "First Edition" / "Alba Botanicals Collective Reader"
- "01 Lightweight" / "02 Adjustable Focus" / "03 Magnified Words" / "04 25 Hour Battery Life" / "05 Handheld Remote"
- "Color:" / "Black" / "Discontinu" (cut off)

## §7 Reading Modes
- "Real Focus Mode" / "Built to be 100% distraction-free so you can escape pings and doomscrolling on your phone"
- "Rediscover Reading" / "Form a new reading habit or return to an old one with our immersive design."
- "Lights Off, Cozy On" / "Rest and read comfortably in bed with no extra light to disturb your partner."

## §8 Technical Features
- "01 E Ink Screen" / "Inspired by the warmth and texture of the printed page, with an E Ink screen and displays side-lit w" (cut off)
- "02 Nose Bridge" / "Made of supple moldable silicone, so you can find the perfect fit for your unique face shape."
- "03 Light Sensors" / "The perfect brightness, no matter the time of day. The light sensor automatically adjusts the screen" (cut off)
- "04 Advanced Optics" / "A state-of-the-art optical system designed to accommodate your natural eyesight with streamlined pro" (cut off)
- "05 Multiple Finishes" / "Available in four premium finishes: black, silver, rose gold, or dark blue."

## §9 Video Areas (three black boxes)
- "Connect your existing e-book library."
- "Ask your book a question and get an answer from AI!"
- "Learn to speed read with Alba Botanicals Collective AutoPilot mode."

## §10 App
- "Alba Botanicals Collective App" / "Using The App" / "01 Buy Books" / "02 Connect To Library" / "03 Upload Content" / "04 Stay Up To Date" / "05 Remove Books"
- Phone image text: "11:51" / "Store" / "The Life and Adventures of Robinson Crusoe" / "By Daniel Defoe" / "625 pages" / "Buy for $1.99" / "Summary:" / "Short Medium Long XL" / "Robinson Crusoe, a young man, endures a" (cut off)
- App screen text: "3:06 pm" / "Recent pages" / "Current chapter" / "Book up until now" / "Entire book (spoilers)" / "the quiet lower halls, where the great old machine hummed alone. Unattended, idling, sorting its records with slow contented clicks, the machine, too, had earned its" (cut off)

## §11 Testimonials
- Horizontal cards; centre card fully shown: "The single word I'd use to describe the experience is "immersion." Less "the book comes to life" and" (cut off at the card edge).
- Names seen on edge cards: "— Tim B." / "— Kim C." / "— Jon T." / "— Brock B." / "— Ben P." / "— Austin P."

## §12 Tech Specs
- "Tech Specs" / "01 Speed and Capacity" / "02 Lenses and Display" / "03 Power and Battery" / "04 Languages"

## §13 Final CTA
- "When was the last time you got lost in a good boo" (cut off) / "Shop Alba Botanicals Collective Reader"

## §14 Footer (black, multi-column)
- "Products": "Alba Botanicals Collective Reader", "Accessories" · "Company": "About", "Careers", "Press", "Blog" · "Support": "Contact", "Returns", "Tech Specs", "FAQs" · "Connect": "Pixgram", "Chirper", "Letterbox", "Chatroom".
- "© 2026 Alba Reader Labs, Inc. All Rights Reserved." / "Pr" (cut off).

## §15 Second View — Product Page (via "Buy")
- "Alba Botanicals Collective Reader" / "First Edition" / "01 Lightweight" / "02 Adjustable Focus" / "03 Magnified Words" / "04 25 Hour Battery Life" / "05 Handheld Remote" / "Color:" / "Black" / "Discontinued". No price visible. The wordmark returns to the homepage.

## §8A Motion Table
| No. | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | On load | Hero image | Appears as a still photo | NOT OBSERVED | not recorded |
| 2 | On scroll | Press-logo row | Possibly a moving strip | NOT OBSERVED | not recorded |
| 3 | On load / scroll | Video areas | Black rectangles, no playing video | NOT OBSERVED | not recorded |
| 4 | On hover | "Buy" button | No visible change | NOT OBSERVED | not recorded |
| 5 | On hover | "Learn More" button | No visible change | NOT OBSERVED | not recorded |
| 6 | On scroll | Product image views | Still images | NOT OBSERVED | not recorded |
| 7 | On scroll | Testimonial cards | Still cards | NOT OBSERVED | not recorded |
| 8 | Scroll | Header | Stays at the top | NOT OBSERVED | not recorded |

Verified: 0. Terminal inspection (measured data only, not bound to any row): press-logo marquee keyframes with inline duration 0s; generic transitions .3s / .5s with cubic-bezier(.4,0,.2,1); breakpoints 950px and 768px; pill radius 9999px.

## Responsive
- Only desktop checked; other sizes not verified. Stack below 950px.

## What Does Not Exist
- Cookie panel (not built): "We use cookies to improve your browsing experience. Privacy Policy", "Storage Preferences", "Targeted Advertising", "Personalization", "Analytics", "Save", "Accept All", "Reject All" — it persisted on both loads and covered part of the page and footer.
- No playing video, no price on the product page, no form or sign-in.

## Build
- One self-contained index.html, inline CSS/JS, generic sans stack, two views (Home / Product) toggled by "Buy" and the wordmark, sticky header, black placeholder boxes for videos, prefers-reduced-motion respected.

## Verify
- Copy and cut-off fragments exactly as listed; no cookie panel; no external requests.
