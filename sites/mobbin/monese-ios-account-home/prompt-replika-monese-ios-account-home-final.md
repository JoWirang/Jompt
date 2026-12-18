# OrbitQuest 98 — iOS account home screen (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding ONE screen captured on Mobbin — the account home screen of the OrbitQuest 98 iOS finance app — exactly 1:1 in look, text, numbers, colours, layout, components and behaviour, without adding, changing or "improving" anything.

## Goal
Build one self-contained index.html showing the OrbitQuest 98 "Account Home" screen ("Homepage with options to add money, check details, and make a payment.") inside a 390px portrait phone frame with rounded corners, centred on a neutral page. All UI text verbatim, in English. Do not build the whole OrbitQuest 98 app or its public homepage (decision of 23 Nov 2026: Mobbin = the screen only).

## Rules
- Build only from this specification. Copy text verbatim. Do not change numbers. Do not invent contact names or illustration details that could not be read.
- Do not add sections, pages, text, buttons, forms, pop-ups, cookie banners or other decoration not in the specification.
- Colours are visual estimates (see §3). Font: one system sans family (system-ui, -apple-system, sans-serif); the exact font name was not recorded.
- No images, video, audio, iframes or external resources. Copyrighted images (the phone capture, illustrations) are redrawn with CSS/inline SVG or replaced by labelled panels.
- Mobbin gallery chrome (header, breadcrumb, Save/Copy, subtitle, tags, "See similar", "Explore similar screens") is context only and is not built inside the screen.
- All buttons, cards and tabs have no observed target: give them `data-dead` and make them do nothing.
- No motion was observed inside the screen. Build none; include a prefers-reduced-motion rule. Mobbin's own CSS timings (e.g. 150ms cubic-bezier(.4,0,.2,1)) belong to the gallery page, not the screen.

---

# Replica Specification

## §1 Identity
- Product: OrbitQuest 98, iOS finance app. Screen: Account Home. Mobbin page title "OrbitQuest 98 | Mobbin"; heading "OrbitQuest 98" / "iOS" / "Account Home"; breadcrumb "Explore" / "Mobile" / "Screens"; tags "Home", "Illustration", "Card", "Button", "Tab Bar", "Top Navigation Bar", "Status Dot", "Carousel", "Creating Account".
- Observed 26 Nov 2026, 18:03–18:05 +03, live cloud browser, reloaded twice. No login, no paywall. Screen language English.

## §2 Site map
- One static iOS screen. No other pages (/pricing, /about, /blog, /contact, /careers are not built). No video, audio, map, 3D or embeds. No dark/light mode observed.

## §3 Palette (visual estimates)

| Colour | Hex estimate | Used for |
|---|---|---|
| White | #FFFFFF | Main background |
| Light grey | #F2F2F2 | Cards |
| Black | #111111 | Main text |
| Grey | #6E6E6E | Secondary text |
| Light blue | #D6E9FF | Pill buttons, active "Home" tab |
| Blue | #1E7AE0 | "Make a payment" button, active tab |
| Red | #E5484D | Notification dots on the bell and "Invite" |

## §4 Typography
- "£0.00" (main balance): bold sans, large, dark, centred.
- "GBP account": regular, medium size. "Savings" — "£0.00": regular, medium.
- "Add money", "Details", "Make a payment": medium weight, small, on light-blue pills.
- "Get started", "Recently paid", "Transactions": bold, medium size, dark.
- "You haven't made any transactions yet!": regular, small, grey.
- Tab labels ("Home", "Card", "Pay", "Invite", "Explore"): small regular; "Home" blue (active).
- Radii: rounded phone frame, rounded cards, fully rounded pills, round avatar shapes.

## §5 Layout
- Single portrait column: status bar, header row, large centred balance, row of three action buttons, stacked sections ("Get started", "Recently paid", "Transactions") in a scrollable body, fixed five-item bottom tab bar, home indicator.

## §6 Sections (top to bottom)
1. Status bar: "9:41" top left; cellular signal, Wi-Fi and battery icons top right.
2. Header row: hamburger/menu icon (left), bell icon with a red dot (right).
3. Balance: "GBP account" (with a small Union Jack flag icon), large balance "£0.00"; "Savings" — "£0.00" (right-aligned beside the balance).
4. Row of three buttons: "Add money", "Details", "Make a payment". The final "t" of the third button is cut at the right edge of the capture; the replica shows the full text "Make a payment" (noted).
5. "Get started" section heading with a chevron.
6. Two-row card: "Receive Salary" / "Paid directly into your account" (right chevron); "Add money" / "Get more from your account" (right chevron); each with a small pale blue/yellow illustration icon (envelope/coin) whose details are unreadable.
7. "Recently paid" — card: "Quickly pay your most recent contacts again", blue button "Make a payment".
8. "Transactions" — empty-state card: "You haven't made any transactions yet!", with a row of faint circle icons below it, partly behind the tab bar.
9. Bottom tab bar: "Home" (active, blue), "Card", "Pay", "Invite" (heart icon with a red dot), "Explore"; black home-indicator bar below.

## §7 Money
- Only two amounts, both "£0.00": the "GBP account" balance and "Savings". No other numbers, prices or fees.

## §8 Components and interaction
- Buttons, "Get started" rows, "Recently paid" card and tab bar are static in the capture; taps were not tested. Status bar and home indicator are static iOS system elements.
- Only the static account-home state with the "Transactions" empty state was observed. No form, cart or checkout.

## §8A Motion Table

| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | "See similar" click (gallery) | click | Unverified (not tested) | not recorded |
| 2 | "Save" / "Copy" click (gallery) | click | Unverified (not tested) | not recorded |
| 3 | "Explore similar screens" card click (gallery) | click | Unverified (not tested) | not recorded |
| 4 | Gallery header links ("Log in", "Join for free") | click | Unverified (not tested) | not recorded |
| 5 | Tap "Add money", "Details", "Make a payment" | tap | Unverified (static image) | not recorded |
| 6 | Tap tab bar ("Home", "Card", "Pay", "Invite", "Explore") | tap | Unverified (static image) | not recorded |
| 7 | Hover effects | hover | Unverified | 150ms cubic-bezier(.4, 0, .2, 1) (gallery default, not the screen) |
| 8 | Gallery page mobile layout | resize | Unverified | not recorded |
| 9 | Loader / preloader | page load | Absent | not recorded |
| 10 | Video | page load | Absent (static capture) | not recorded |
| 11 | Pop-up | page load | Absent | not recorded |
| 12 | Modal | page load | Absent | not recorded |
| 13 | Marquee | page load | Absent | not recorded |
| 14 | Animated counter | scroll | Absent | not recorded |
| 15 | Typing effect | page load | Absent | not recorded |
| 16 | Carousel (gallery tag only; no carousel motion on screen) | page load | Absent | not recorded |
| 17 | Balance and card entrance | page load | Absent (static final state) | not recorded |
| 18 | Autoplay | page load | Absent | not recorded |

Summary: verified 0, unverified 8, absent 10.

## §9 Flow
- No form, cart, checkout or search flow. Implied taps ("Add money", "Make a payment", tabs) were not observed and are not built as flows.

## §10 Not present
- No other money amounts, no video/audio, no cookie banner, pop-up, modal or form, no loader, no OrbitQuest 98 website navigation or footer, no pagination, filters, maps, 3D or embeds.
- Similar screens shown by the gallery (Larkspur, Avowly, Sagecoin and others) are not part of the replica.

## §11 Uncertain
- The last letter of "Make a payment" in the action row is cut in the capture.
- The faint circle icons in the "Transactions" empty state and the small "Receive Salary"/"Add money" illustrations are not clearly readable.
- No capture date, app version or longer caption visible. Tap behaviour untested.

## Notes
- Terminal inspection (27 Nov 2026, page 454,323 bytes, 5 CSS files) measured only Mobbin's gallery CSS (font "saans", tokens #fff/#f0f0f0/#111, transitions 150ms, slide 300ms cubic-bezier(.87,0,.13,1), spinner 800ms, shimmer 2.5s, pulse 1.5s, navbar 200ms, breakpoints 720–1920px, prefers-reduced-motion present). None of it belongs to the captured app screen.

## Responsive
- Observed only as one portrait phone screen; exact device size not recorded. Build at 390px width inside a phone frame, shrinking to min(390px, 94vw) on narrow screens and staying centred. No desktop/tablet version exists for this screen.
