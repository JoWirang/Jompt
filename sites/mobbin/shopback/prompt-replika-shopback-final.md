# Arunika North — iOS Available Promos Screen (1:1 Replica Prompt)

## Role
You are a UI designer and front-end engineer who recreates captured mobile app screens exactly as observed, drawing every element in HTML and CSS without guessing or adding anything.

## Goal
Build a 1:1 replica of ONE captured iOS screen of the Arunika North app (fictional cashback and payments app): "My Promos", the available promos list. One self-contained `index.html` with a single portrait phone frame centred on a neutral light grey page. Only the app screen inside the frame is built; the screen gallery around it (header, breadcrumb, "Save" / "Copy", tag pills, footer, floating buttons, "See similar") is NOT built. English copy verbatim.

## Rules
- Copy text verbatim; each card keeps its own values.
- The capture is cut off in the middle of the fourth promo card: show only its top edge "$20 off purchases". Do not invent the rest of that card and do not add a bottom navigation bar (none is visible).
- Colours in words only: pale grey screen background, white cards, black bold title, dark small text, thin dark outline pills, a soft peach-to-orange gradient banner with a small orange-red "plus" mark, blue text on pale blue pills for "Coming Soon" and "Shop Now", a blue "New" badge with white text, grey secondary text. Clean modern generic sans; no font names.
- Merchant logos are drawn as colour blocks with simple glyphs (white glasses on dark blue for Optiview, a small light blue and white "G" mark for GoldMark Jewellery). No real logos, no images.
- Every button whose result was not observed gets `data-dead` and goes nowhere.
- Nothing on the capture moved. The only motion in the build is a placeholder 150 ms press feedback on tappable elements, recorded as a placeholder. Honour `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- App: Arunika North. Screen: iOS Available Promos. Gallery title "Arunika North iOS Available Promos".
- Gallery description: "Promos screen displaying a list of available promotions with options to sort and enter promo codes." Tags "Promotions & Rewards", "Button". Alt text "Arunika North iOS Available Promos containing Button UI element".
- Observed 26 Nov 2026, live browser, page loaded twice.

## §2 Status bar
"9:41" on the left (the time in the capture, not a live clock); signal bars, Wi-Fi and battery on the right.

## §3 Header
"My Promos" large, bold, black, left aligned. "Sort" small and dark at top right, with a small up/down sort icon on its left. Below the title, left aligned: a small outlined pill "Arunika North Pay".

## §4 Promo code card
White card: tag outline icon and bold "Got a Promo code?", then an outlined pill button "Enter Promo Code" (white fill, thin dark border, bold dark text).

## §5 Banner
Wide soft peach-to-orange gradient. Small orange-red "plus" mark on the left. Bold dark "Get 2x $1 off Arunika North Pay"; smaller dark "Enjoy exclusive bonuses, Promos, higher Cashback on Arunika North Plus."; a white circular button with a dark right arrow at the far right.

## §6 Promo card 1
White rounded card with a thin border; blue "New" badge over the top left corner; dark blue square logo with white glasses (Optiview). "$60 off purchases" (bold), "Min spend $450" (grey), "Arunika North Pay • Optiview". Thin divider, then "Starts on Feb 18, 2025." (grey, left) and pill "Coming Soon" (right).

## §7 Promo card 2
Same style, no badge; GoldMark Jewellery logo. "$15 off purchases", "Min spend $300", "Arunika North Pay • GoldMark Jewellery", "Use by Mar 31, 2025.", "Shop Now".

## §8 Promo card 3
Same as card 2: "$10 off purchases", "Min spend $200", "Arunika North Pay • GoldMark Jewellery", "Use by Mar 31, 2025.", "Shop Now". (In the gallery a floating "See similar" pill covered this button; it is gallery UI and is not built.)

## §9 Promo card 4 (cut off)
Only the top edge with "$20 off purchases" is visible at the bottom of the frame; the home indicator bar crosses it.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Tap feedback on "Sort" | tap | unobserved | not recorded |
| 2 | Tap feedback on "Enter Promo Code" | tap | unobserved | not recorded |
| 3 | Tap feedback on the peach banner | tap | unobserved | not recorded |
| 4 | Tap feedback on "Coming Soon" / "Shop Now" | tap | unobserved | not recorded |
| 5 | Scrolling the promo list | swipe | unobserved | not recorded |

Zero motions documented. Build placeholder: 150 ms opacity press feedback.

## Responsive
Only the phone capture was observed; the frame size was not measured. Tablet and desktop not verified. Keep the frame centred and scale it down on small viewports.

## What Does Not Exist
Bottom navigation, the rest of card 4, toggles or checkboxes, sort options, the promo code field, banner destination, any gallery chrome.

## Build
One `index.html`, inline CSS and JS, no external resources, CSS-drawn icons and logos, generic font stacks.

## Verify
- "My Promos", "Sort", "Arunika North Pay", "Got a Promo code?", "Enter Promo Code", banner copy and the three full cards match verbatim.
- Card 4 shows only "$20 off purchases" before the frame edge.
