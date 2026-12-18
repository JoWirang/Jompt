# Halcyon Co Two — Fuel, Pay and Parking App (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds consumer fintech and mobility app landing pages exactly as observed: bold navy headings, bright blue buttons, an auto-advancing feature carousel and rows of benefit tiles.

## Goal
Build a 1:1 replica of the Halcyon Co Two website (fictional app to fuel, pay, park, charge EVs and renew road tax, owned by the fictional fuel company PETRAVIA). One `index.html` with two views: the home page and the "Seri Rewards" page (hash route `#serirewards`, reached from the nav link "Seri rewards"). English copy verbatim, including the few Malay phrases on the video banner.

## Rules
- Copy text verbatim. Keep cut-off carousel text cut off: "Pay with Halcyon Co Two QR at prominent st" and "Pay for fuel from you". Do not complete them.
- Amounts exactly as given (RM values, points, percentages, "4.9", "243K", "161K").
- Colours and fonts in words only: white page, bold dark-navy or black headings, bright blue buttons, a pale blue app-download strip, a pale pink Seri Rewards page. Generic font stacks.
- The feature carousel under the hero advances automatically; cards shift left and a new card enters from the right. Three observed orders (A, B, C) are built. The interval is a stand-in, not measured: 8 seconds per slide. Pause it under `prefers-reduced-motion`.
- Hovering "Features" or "Seri rewards" shows no visible change. "LOGIN" does nothing.
- The video banner is a single static frame, drawn as a placeholder. No `<video>` element.
- Do NOT build the chat widget, the "Welcome to Seri Rewards" popup or a cookie banner (none was seen).

---

# Replica Specification

## §1 Identity
- Name: Halcyon Co Two. URL: https://halcyoncotwo.example. Type: fuel, payment, parking and EV app (PETRAVIA). Language: English with some Malay on the video banner.
- Observed 29 Nov 2026, desktop, two loads, full scroll, two hovers, second page /serirewards.

## §2 Header (one row)
"Halcyon Co Two" logo; "Features", "Seri rewards", "PETRAVIA Shop", "Help"; buttons "Get app" and "LOGIN".

## §3 Hero
- "Easiest way to get your BUDI MURNI RON95 & Diesel"
- "Get the Halcyon Co Two app and discover the easiest way to fuel, pay, park, and more!"
- Rating and download figures: "4.9", "243K", "161K". A phone illustration on the right.

## §4 Feature carousel (auto-advancing)
- Order A: "Park on street parking easily with a few taps.", "Pay for fuel from your vehicle", "Locate & activate EV chargers easily", "Pay with Halcyon Co Two QR at prominent st" (cut off).
- Order B: "Renew road tax in a few taps, minus the long queues.", "Compare & purchase motor insurance", "QuickDuit instant transactions with a few taps", "Park on street parking easily with a few taps."
- Order C: the same cards shifted, with "Pay for fuel from you" cut off at the right edge.

## §5 Video banner (static frame)
"Halcyon Co Two je!", "BUDI MURNI DIESEL & RON95", "Siapa Halcyon Co Two dulu?"

## §6 Halcyon Co Two Savers
"Halcyon Co Two Savers", "Now includes fuel & QuickDuit QR rewards", "Up to 1,100 pts", "RM60 cashback", "UNLIMITED +2X pts", "SUBSCRIBE FOR A 1-MONTH FREE TRIAL", "NEW BENEFITS".

## §7 Seri Rewards and Fuel
"Seri Rewards", "Fuel", "Pay for fuel conveniently with just one tap", "Seri Rewards points", "Earn & convert Seri Rewards points with Halcyon Co Two", "Petrol credit card", "Apply & enjoy up to 10% fuel rebates on selected cards."

## §8 Parking, Motor insurance, Road tax
"Parking", "Pay for street parking", "50% cashback"; "Motor insurance", "Compare & purchase", "Up to RM300 cashback"; "Road tax", "Renew road tax", "RM5 = 1 Seri Rewards points".

## §9 Reviews
- "Hafiz Rahman": "A brilliant app, very well made and user-friendly, that even your grandma could use it"
- "Siti Hanani": "I just started using Halcyon Co Two last month and I'm loving it! Everything is so easy, and the cashback for Halcyon Co Two Savers is real"
- "Zainal": "I am a regular user of Halcyon Co Two, and I find it easy to use and convenient"

## §10 Promotions
"Our latest promotions": "PETRAVIA x JDR: 40% off exclusive vouchers", "Spend min. RM5 on food delivery & enjoy 20% cashback on first-time Halcyon Co Two purchases", "RM20 Off on your first motor insurance purchase".

## §11 App strip (pale blue)
"Get the Halcyon Co Two app now!", "Let's fuel & pay at the same time", "Halcyon Co Two's here to help."

## §12 Footer (link columns)
"About us", "Explore Halcyon Co Two", "Support"; "Newsroom", "Help centre", "Careers", "Contact us", "Blog"; "Fuel", "Seri Rewards", "QuickDuit", "Parking", "EV charging", "Motor insurance", "Road tax", "Halcyon Co Two Savers", "Halcyon Co Two Pay"; "Privacy Policy", "Terms of Use", "Privacy Notice"; "© 2025 Halcyon Co Two Ventures Sdn. Bhd."

## §13 Seri Rewards view (pale pink)
"Seri Rewards", "Triple the points, triple the happiness!", "Earn up to 3x more Seri points when you pay with Halcyon Co Two.", "The more points you earn, the greater rewards you can unlock!", "LEARN MORE", "Get the Halcyon Co Two app for a seamless refuel & retail experience!", "Your privacy matters. Learn more about how we collect data to personalise your experience in our privacy policy.", phone field showing the dummy "+60 1234567890", "DOWNLOAD VIA SMS", "Existing physical Seri card member?", "You can top up Halcyon Co Two with cash.", "No card, no problem.", "Existing Halcyon Co Two user?". Same header and footer.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Feature carousel advances; cards shift, a new card enters from the right (orders A, B, C) | time | verified | not recorded; stand-in 8 s per slide |
| 2 | "Features" hover | hover | no visible change | not recorded |
| 3 | "Seri rewards" hover | hover | no visible change | not recorded |
| 4 | Video banner | load / scroll | single static frame | not recorded |
| 5 | "Welcome to Seri Rewards" popup closes at once on X | click | not built | not recorded |

## Responsive
Desktop only checked. Other sizes not verified; sections stack under 768 px.

## What Does Not Exist
Chat widget ("Hi. Do you need any help?"), the Seri Rewards popup ("Welcome to Seri Rewards", "Enjoy up to 3x Seri points* today!", "Redeem vouchers, fuel discounts, and more — only on Halcyon Co Two.", "LATER", "LEARN MORE"), cookie banner, login, any form submission, video playback.

## Build
One `index.html`, inline CSS and JS, hash routing (`#serirewards`), CSS-drawn phones and banner, no external resources, generic font stacks.

## Verify
- Carousel cycles A → B → C every 8 s and stops under reduced motion.
- All section copy, review quotes and footer links match verbatim.
