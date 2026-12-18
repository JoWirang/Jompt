# Meridian Studio Lab — Money App Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds friendly fintech landing pages: bright green hero, colour-blocked sections, bold rounded headings, phone mockups and small coin-headed characters.

## Goal
Build a 1:1 replica of the Meridian Studio Lab site (UAE English edition), a fictional money app for pay later, cards, cash and savings. One `index.html` with two views: the homepage and the Business home (hash route `#/business`), reached from "Buy now, pay later" in the Business dropdown. English copy verbatim.

## Rules
- Copy text verbatim, including the typo "maybe" in the footnote ("Cashback rates and categories maybe subject to change."), the superscript "¹", the dirham sign "Ð" and both header ratings ("4.8 ★ 1.2M+ reviews" and "4.8 ★ 1.11M reviews" — two different numbers, render both).
- Text that was covered by the cookie box in the source stays a fragment and is never completed: "[pay]" (keep the square brackets), "…eries, dining, international shopping", "…n cashback on your top 3", "…nto buyers, increase average order", "…d your customer base.", "…usiness", and the legal line fragment.
- Do NOT build the cookie box (it existed in the source, but it is documented only in the notes).
- Colours: hero bright green `#6CFF93` (alt `#65ED89`), ink `#1a1919`, warm page background `#f5f4f2`, secondary text `#3d3b3a`, sections coloured white, yellow, lilac and pale blue; accent pink `#ff4c8b` used sparingly; pale blush `#fff0ee`.
- Type: heavy rounded black sans headings; small uppercase section labels; generic sans stacks only.
- Buttons: radius 12px, padding 12px 36px, black fill (`#1a1919`) with white text; pills where noted. Radii 12/16/20/24/40px.
- Phone mockups, card art and coin-headed figures are drawn with CSS/SVG placeholders.

---

# Replica Specification

## §1 Identity
- Name: Meridian Studio Lab — https://meridianstudiolab.example
- Type: money app (pay later, card, cash, savings) — homepage plus business page. Language: English (UAE flag, "English").
- No login or age gate. A cookie box sat bottom-left in the source (not built — see What Does Not Exist).

## §2 Header
One row: logo "Meridian Studio Lab" left; "Personal" / "Business" in the centre; "Business sign up" pill and a language picker (UAE flag + "English") on the right; ratings "4.8 ★ 1.2M+ reviews" and "4.8 ★ 1.11M reviews" under/right of the header.
- Hover "Business": opens a white dropdown panel — "Meridian Studio Lab for Business", "Power your business with flexible payments, fast financing and tools that drive growth", "Meet Meridian Studio Lab Business", links "Buy now, pay later", "Marketing", "Customer stories", "Research", "Marketing assets", "Support". While open, the hero behind turns dark green and the coin figures turn grey.
- Hover "Business sign up": the pill turns light grey.

## §3 Hero (bright green, one screen)
H1 "Money now answers to you"; text "Meridian Studio Lab is the money app that lets you spend, send, save and boss money around."; button "Get the app"; white coin-headed figures and a phone mockup on the right.

## §4 Pay Later (white)
Label "PAY LATER"; heading "Pay on your own schedule"; text "Split it in 4 interest-free payments with no fees or in up to 12 monthly payments."; button "Pace your payments". Phone: "Choose how to pay" / "1,600.00" / "Number of payments" / chips "12 8 6 4 3" / "400.00/mo" / "No interest. No fees."

## §5 Meridian Studio Lab Card (yellow)
Label "Meridian Studio Lab CARD"; heading "Take Meridian Studio Lab's flexibility anywhere"; bullets "5% cashback on top categories", "No down payments", "Up to 40 days to pay", "Payment plans up to 8 months"; button "Get your free card".

## §6 Cash Card (lilac)
Label "CASH CARD"; heading "Get up to 3% cashback¹ when you [pay] in full"; fragments "…eries, dining, international shopping" and "…n cashback on your top 3"; button "Earn on daily spending".

## §7 Cash Account (pale blue)
Label "CASH ACCOUNT"; heading "Send money without transfer fees"; text "Transfer abroad or to a UAE phone number or bank account."; button "Meet Cash". Phone: "Meridian Studio Lab Cash" / "Available" / "Ð 1,955.00" / "Account details and IBAN >" / "+ Add money" / "Send"; second screen "Send abroad" / "You send 1,000 AED" / "Ð 5.25 No fees" / "Ð 1 = INR 25.67" / "Arrives in 15 mins" / "Continue".

## §8 Savings (white)
Label "SAVINGS"; heading "Watch your money grow"; text "Earn 3.75% p.a. when you save in Meridian Studio Lab Cash."; buttons "Start saving", "Learn more". Phone: "Earn 3.75% p.a." / "AED 25,000.00" / "You could earn" / "AED 937.50 in one year" / "Balance grows automatically, no fees."

## §9 Stores & Deals
Label "STORES & DEALS"; heading "Find your next favourite store"; text "Discover thousands of stores, brands and deals tailored for you."; button "Shop now"; store cards "Corallo" and "Brands".

## §10 Buyer Protection + Business
"Regulated by the UAE Central Bank. Billions moved yearly under the highest payment security standards." / link "Learn about Buyer Protection". Then label "Meridian Studio Lab FOR BUSINESS"; heading "Take care of business"; fragments "…nto buyers, increase average order", "…d your customer base.", "…usiness".

## §11 Wallet payments
Label "APPLE PAY"; heading "Put Meridian Studio Lab in your wallet"; text "Tap to pay online or in-store with your Meridian Studio Lab Card or Cash Card using your iPhone or Apple Watch"; link "Learn more".

## §12 Closing call to action
Heading "Put money right under your thumb"; text "Make money work for you with flexible payments and exclusive deals that let you send, spend and save like a boss."; button "Get the app". Phone: "Samir >" / "72.18" / "Search" / "4,850.00 Total limit 5,000.00 Meridian Studio Lab CARD" / "16,420.50 Available Meridian Studio Lab CASH" / "+ Add money" / "Send" / "History >" / "Velmora Clothing -400.00 20.00" / "Top-up via •••• 2134 +100.00" / "PAY LATER PURCHASES +2" / "238.12 Due in 30 days" (cut off at the bottom).

## §13 Footer
Footnote "1. Early Cash customers earn 3% cashback as a limited promotional period. Cashback rates and categories maybe subject to change." Columns: "Meridian Studio Lab" — "Careers", "Newsroom", "Legal", "Privacy", "Whistleblowing"; "Personal" — "Help", "Chat with us", "Buyers protection"; "Business" — "Support for businesses", "Business sign up", "Create an account", "Integration docs". Legal line partly covered: "…vided …h … Meridian Studio Lab … licensed by the Central Bank of".

## §14 Business view (`#/business`)
H1 "Scale your business with Meridian Studio Lab"; text "Flexible payments that let you tap into 25 million shoppers, increase sales and get you paid upfront."; button "Get started". Phone: "Pay later with Meridian Studio Lab", "400.00/mo", "24 June 400.00", "24 July 400.00", "24 Aug 400.00", "Subtotal 1,580.00", "Shipping 10.00", "Order total 1,600.00".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Scroll | Sections | Fade + slide in on entering view (JS-driven reveal) | verified | not recorded — use a 0.6s stand-in |
| 2 | Load / scroll | Coin-headed figures | Change position between loads/scrolls; motion not captured | unverified | not recorded |
| 3 | Hover | "Business" nav | Opens dropdown; hero turns dark green, coins turn grey | unverified | not recorded (dropdown candidate .25s ease-out fade) |
| 4 | Hover | "Business sign up" | Pill turns light grey | unverified | not recorded (candidate `all ease-out 0.1s`) |

## Responsive
Only desktop was checked. Under 661px stack text and phone mockups into one column and collapse the centre nav.

## What Does Not Exist
Cookie box (documented only: "Meridian Studio Lab uses cookies to personalize your experience and ensure our website works smoothly and measure performance. Learn more" / "Accept all" / "Reject optional cookies"), the recipient line in the Cash Account phone, completions of covered fragments, login, forms, loader.

## Build
One self-contained `index.html`: inline CSS and JS, hash routing (`#/business`), hover dropdown that darkens the hero, IntersectionObserver reveals with a 0.6s stand-in disabled under `prefers-reduced-motion`, CSS/SVG phone mockups, no external requests, no `<video>`.

## Verify
- Bright green hero with "Money now answers to you"; section colours white, yellow, lilac, pale blue.
- Both ratings present; "[pay]" brackets and all "…" fragments kept; footnote typo "maybe" kept.
- Business hover opens the panel and darkens the hero; "Buy now, pay later" opens the business view.
