# Northstack Nine — Home-Selling Marketplace Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds marketing sites faithfully as one static HTML file.

## Goal
Rebuild the homepage of Northstack Nine (fictional platform to sell, buy and finance homes: cash offers, agent listings, mortgages) plus its second view "Mortgage" (hash route `#/mortgage`). English copy verbatim, desktop first.

## Rules
- Copy text verbatim; keep numbers exactly ("314,492", "2x", "Day 1/14/45/48", "$40K", "6.125%", "6.427% APR", "6.625 / 6.632%", "$2,305").
- Truncated text is copied up to the cut and marked "[truncated]".
- Address fields are always empty; nothing is submitted.
- Photos and the family video card are drawn as warm CSS gradient panels with a static "Pause video" / "Unmute" label; no `<video>`.
- No cookie banner, no pop-up, no modal. The blue promo strip appears on some loads only; build it with a close "X".

---

# Replica Specification

## §1 Identity
- Northstack Nine, northstacknine.example, English.
- Palette (measured): canvas #FBF9F9 / white, ink #23201D, brown #584032, hover #EBE9E7, accent blue #0042E6, pale blue #DBEAFE, navy #162456, muted ink #5E564E, faint ink #786E64.
- Type: display serif for big headlines (H1 40/44px, 60/64px from 640px, tracking -0.03em); grotesk sans for body; mono for small numbers. Use generic stacks.

## §2 Promo strip and navigation
- Blue strip: "Our lowest mortgage rates. See them now" + "X".
- Nav: logo "Northstack Nine" / "Sell" / "Buy" / "Agents" / "Mortgage" / "Sign in". Hover on a nav link shows a pale grey pill (#EBE9E7) behind the word, colour change only.

## §3 Hero
"Your home. Your options." / "Get a cash offer, or list your home with an agent — your move, your way." / empty field "Enter your home address" with a blue search button / "Takes 2 minutes | Your information stays private" / "4 stars on ReviewHub" / "314,492 customers served" / "2x faster to sell to Northstack Nine" / "Hear from families who chose Northstack Nine" (video card placeholder).

## §4 Selling made simple
"Selling your home shouldn't take over your life." / "Selling is simple with Northstack Nine" / three points: "Cash offer in days", "Move on your timeline", "No fees, no commissions" / "Your way. Your move." / "3 ways to sell your home, your way."

## §5 Cash Now More Later
"Cash Now More Later" / "The Northstack Nine Cash Now More Later plan is Northstack Nine's next best thing to a time machine. Sell to Northstack Nine now and get a top-up if your home sells for more later." Timeline: "Day 1 — Your home sells to Northstack Nine"; "Day 14 — Your home gets listed"; "Day 45 — Your home sells for more"; "Day 48 — You get paid $40K more". Then "Northstack Nine vs. Traditional" and photo caption "First day in the new house!".

## §6 Mortgages and home value
"Explore mortgages with Northstack Nine" / "The Northstack Nine mortgage experience" / "Skip the paperwork and the guesswork. Our transparent mortgage calculator [truncated]" / "How much is your home worth?" / "Get your free home value estimate".

## §7 FAQ, bottom CTA, footer
- "Have questions? We have answers." — "What is Northstack Nine?", "How does Northstack Nine make money?", "Where does Northstack Nine operate?", "How long does it take to sell your home to Northstack Nine?", "Can I buy a home through Northstack Nine?" (answers not observed; rows only).
- "Get a cash offer." + empty "Enter your home address".
- Footer: "The better way to buy and sell"; Products: "All Cash offer", "Cash Now More Later", "Sell to buy your next home", "Get a mortgage", "Northstack Nine Own", "Home value estimator", "Home sale calculator", "Browse homes", "Northstack Nine Drops"; Partners: "Everything for agents"; About: "Company", "News", "Contact", "Investors", "Careers", "Brokerages", "FAQs", "Stories", "Reviews"; Terms & Privacy: "Trust and safety", "Terms of service", "Privacy policy", "Notice at collection", "Do not sell or share my personal information", "Avoiding rental scams".

## §9 Mortgage view (#/mortgage)
"Get one of the country's lowest mortgage rates" / "Plus exclusive 5/6 ARM rates as low as 6.125% (6.427% APR) on select homes.*" / "Rate details" / "Start your mortgage application" / "Find your rate" / "See homes with special rates" / "Our rates. Your home." / "Buying an Northstack Nine home" / "Location" "Fairhaven, TX" / "6.625 / 6.632%" "Rate / APR" / "$2,305 [truncated]".

## §8A Motion Table
| # | Element | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | "customers served" counter | Time | Number ticks 314,492 → 314,493 | not recorded | Verified |
| 2 | Nav hover ("Mortgage") | Hover | Pale grey pill behind the word | not recorded | Not verified |
| 3 | Address search button | Load | Spinner, then magnifier icon | not recorded | Not verified |
| 4 | Video card | Load | Single static frame | none | Not verified |
| 5 | Section reveal on scroll | Scroll | None seen | none | Absent |

## Responsive
Desktop observed. Under 800px: nav collapses to logo + "Sign in", points and timeline stack to one column, footer to two columns.

## What Does Not Exist
No cookie banner, pop-up, modal, loader, autoplaying video or FAQ answers.

## Build
One self-contained `index.html` with inline CSS/JS, hash routing for `#/mortgage`, generic font stacks, CSS-gradient imagery, `prefers-reduced-motion` respected.

## Verify
Both views render; every string above present; promo strip closes; nav "Mortgage" opens the second view and the logo returns home.
