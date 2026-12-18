# Velora Digital — Fossil-Free Last-Mile Delivery (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds modern logistics brand sites: full-bleed motion-blur hero photography, sticky transparent headers, count-up statistics and long scroll-pinned product sections.

## Goal
Build a 1:1 replica of the Velora Digital site (fictional, https://veloradigital.example): a fossil-free, fast home and locker delivery company. One `index.html` holds the home page plus in-page views About (/about), Contact sales (/contact) and a plain 403 error view (/pricing, /blog, /careers). English copy verbatim.

## Rules
- Copy text verbatim; truncated copy stays truncated with "…".
- Colours (visual estimates): white #FFFFFF content, near-black #111111 text, yellow #FFD400 accents (Support pill, closing card, cookie Close), black #000000 Smart Logistics section and cookie bar, motion-blur lavender/grey/pale-yellow hero.
- Type in words: bold uppercase wordmark; large left-aligned section headings; small uppercase eyebrows; big bold statistics. Generic font stacks only.
- Photos, phone mock-ups and the tablet are labelled CSS placeholders. No `<video>`, no external resources.
- No prices anywhere. No loader. The hero has an empty H1 and one button.

---

# Replica Specification

## §1 Identity
Tab title "Velora Digital | Fossil free, fast delivery". Locale prefix /en/; footer language switch English / Svenska.

## §2 Header (sticky)
Wordmark left; five two-line items "Download app / IOS & Android", "About Velora Digital / What we do", "Sustainability / Our efforts", "For retailers / Partner up", "Velora Digital careers / Work with us"; white pill "For carriers"; yellow pill "Support". Transparent over the hero, white after scrolling (0.3s, cubic-bezier(.33,1,.68,1)).

## §3 Hero
Full-bleed horizontal motion-blur photo (lavender, grey, pale yellow; dark van at the right edge). Single large white pill centred: "Track your delivery →". Empty H1.

## §4 Home sections
1. "THE Velora Digital APP" — "The best way to experience Velora Digital." — "Track your packages and see your delivery history, all in one place." — phone mock-up — "Download app".
2. Tall white gap where two large images were still loading.
3. "This is Velora Digital." — "The new standard in last mile delivery." / "Fast deliveries to your doorstep or closest locker." Four stats that count up when they enter the viewport; labels "customer satisfaction rating", "delivery precision", "customers reached", "fuel and vehicle performance are measured and reported by market." Values were never stable (e.g. 4.8/5, +98%, +10m, +99%).
4. "THIS IS WHAT WE DO": "Home delivery." ("For all consumer preferences, 7 days a week, evening, daytime and express delivery. From small to bu…"), "Locker delivery." ("An extension to the home. Conveniently located outdoors, with 24/7 accessibility. Same day, 7 days a…"), "Label-less returns." ("As convenient as our home delivery. 7 days a week, pick up service directly from your home."); each "Read more".
5. "NEWS" carousel (arrows): "Velora Digital partners with Lockbay to make deliveries even faster", "Maja, 22, first to deliver by electric bike", "Velora Digital's new delivery app: "Track your package from home to door"", "Velora Digital launches fossil-free deliveries in Stockholm" (6 cards, some repeated).
6. "Powering your business." — "Fast, flexible last-mile delivery – powered by technology and built around the consumer." — "Contact sales", "Read more" — retailer logo row (placeholders).
7. "Smart Logistics Platform" on black, pinned while scrolling: "We are a tech driven logistics company." / "Our Smart Logistics Platform is an end-to-end solution for a highly scalable logistics network, enab…"; tablet and parcels image pans/rotates with scroll.
8. Two cards: light "THE Velora Digital APP / Download app"; yellow "FIND ANSWERS / Velora Digital support".
9. Dark footer: Privacy Policy, Cookie Policy, News, Support, Contact sales, LinkedIn, Instagram; logo; "© 2022"; language EN (English / Svenska). No address, email or phone.

## §5 Cookie banner
Black, fixed bottom on every view: "We use cookies on our website to provide you with a great user experience. If you continue to use our website, you accept our use of cookies." + yellow "Close".

## §6 Views
- About: dark header; H1 live counter "32,467,975 deliveries. And counting."; "We are the leader in the home delivery market." / "Offering the fastest and most precise last mile delivery to your doorstep or closest locker."; "OUR STORY" ("Velora Digital was founded in 2018 by Elin Marsk and Tobias Lind with a bold mission: To redefine how…"); services; app; "TECH PLATFORM"; "Boost your business."; "Our mission.", "Our vision.", "Our values.".
- Contact: light grey header; H1 "Contact sales. Let Velora Digital solve your logistics challenges."; "General information" (Full name*, Job title, Email address*, Phone number*), "Retailer information" (Company name, Organisational number, Website, Number of monthly orders, TMS-system, package type Small / Bulky / Small & bulky, Warehouse location, Other information); privacy checkbox; "Send now".
- 403: plain white "403 Forbidden", "Code: AccessDenied", "Message: Access Denied".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Header transparent → white | Scroll | Background fills after hero | 0.3s cubic-bezier(.33,1,.68,1) | Verified |
| 2 | Stats count-up | Enter viewport | Numbers climb | ~1s (build) | Verified |
| 3 | Smart Logistics pin | Scroll | Section pinned; image pans/rotates | Scroll-linked | Verified |
| 4 | About counter | Live | Number keeps rising | Build: +1 every ~1.5s | Verified |
| 5 | Cookie banner | Load | Persistent bar | — | Verified |
| 6 | NEWS arrows, hero button | Click | Not clicked | — | Not verified |
| 7 | Loader | Load | None | — | Absent |

## Responsive
Desktop observed. Below 860px: header items collapse to the two pills, stats 2×2, services and cards stack, pinned section becomes a normal block.

## What Does Not Exist
No prices, pricing page, blog, careers page, address, email or phone; no loader; no visible hero headline.

## Build
Single self-contained `index.html`, inline CSS/JS, hash routes, IntersectionObserver for count-up, `prefers-reduced-motion` shows final numbers and disables pinning motion.

## Verify
Header fills on scroll; stats count up once; pinned image rotates with scroll; About counter ticks; views render; no external requests.
