# Strata Treasury Group — Digital bank homepage (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured banking homepage as a static web replica.

## Goal
Rebuild the Strata Treasury Group homepage: AI-assisted current account hero, five product cards, awards, app, a seasonal prize panel, wallet support, deposit protection, reviews, blog and footer.

## Rules
- Build only what this specification lists; copy every string verbatim.
- One self-contained index.html: inline CSS and JS, no external fonts, images, scripts or requests.
- Photos and press logos are CSS placeholder blocks; no `<img>`, `<video>` or `<audio>`.
- Use a system sans for body text and a system serif for display headings; source typefaces are not reproduced.
- The privacy/cookie dialog that covered the source during capture is NOT built.

---

# Replica Specification

## §1 Identity
- Site: Strata Treasury Group (fictional stand-in), https://stratatreasurygroup.example
- Type: digital bank homepage (accounts, savings, loans, credit card, car finance). Language: English.
- Palette: ink #0e2c27, hover #275749, pale mint #e3f7ef, mint #b5f0dd, accent mint #72e7c1, mid green #387360.

## §2 Header
- Dark top strip, then a three-column header (62px / auto / 62px grid idea): nav left, logo "Strata Treasury Group" centred, nav right.
- Nav items: "Personal" / "Business" / "Strata Treasury Group" / "Crumb" / "Borrow" / "Save" / "Invest" / "About" / "Help" / "Sign in".

## §3 Hero
- Pale mint band, centred.
- H1 "Better banking, just by asking." — clamp(2rem, 7vw, 4.75rem), line-height .95.
- Text "Crumb is the current account that pays cashback and interest, and with Strata Treasury Group's helpful AI, say what you need and it's done."
- Pill button "Explore our current account".
- Phone mock: "Sure. I'll move £40 from 'Birthday Gifts' to your account." / "Birthday Gifts £20 New balance" / "Strata Treasury Group account pot" / "Strata Treasury Group £140 New balance" / "Strata Treasury Group account".
- Meta row: "ReviewStars" stars and badge "FSCS PROTECTED"; photo placeholder below.

## §4 Product cards (5 columns)
- "Crumb current account" — "The free current account that lets you pick cashback or extra interest on your balance."
- "Smart Saver" — "Flexible savings pots with competitive rates."
- "Loans" — "The simple and stress-free way to borrow."
- "Credit card" — "A card built to help you take control of your spending."
- "Car finance" — "Get moving with smart car finance options."
- Links: "Savings with pots" / "Personal loan rates" / "Credit card eligibility" / "Car finance options".

## §5 Awards
- "Welcome to award-winning banking" — "14 times winner at the British Strata Treasury Group Awards" — "Best Personal Current Account RateWatch 2026" — "Best Banking App British Strata Treasury Group Awards 2026" — "Best Credit Card Provider British Strata Treasury Group Awards 2026".

## §6 App
- "Better banking, all from our app" (heading only).

## §7 Seasonal panel (dark green, full width)
- "Win back your Christmas spending" — "We're giving 15 customers the chance to win back their Christmas spending, up to £2,000 each. Plus, one lucky winner will bag our £10,000 grand prize." — "Learn more".

## §8 Wallet and protection
- "The best of Strata Treasury Group banking – now on TapWallet" — "Explore TapWallet".
- "Your money's protected" — "Strata Treasury Group's covered by the Financial Services Compensation Scheme (FSCS)."

## §9 Reviews
- "Trusted by over 2 million Strata Treasury Group customers" with "ReviewStars" and static carousel arrows (review text not recorded).

## §10 Blog
- "What we've been up to" — three cards: "Are online banks safe? How FSCS protection works for app-only banks and e-money accounts" / "How to close a Strata Treasury Group account: a step-by-step checklist" / "Is cashback taxable? How HMRC treats current account cashback and rewards".

## §11 Featured in and footer
- "FEATURED IN" with four dark placeholder boxes (press logos were unreadable; do not guess names).
- Dark footer columns: "What we do" / "About Strata Treasury Group" / "Legal" / "Navigation".

## §8A Motion Table

| # | Element | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Hero button "Explore our current account" | Hover | not recorded (dialog blocked hover); site default .15s cubic-bezier(.4,0,.2,1) | B |
| 2 | Page sections | Scroll | no motion observed | B |
| 3 | Cookie dialog | Page load | not built | X |

Status key: V = verified, B = not yet observed, X = absent from the build.

## Responsive
- Breakpoints 640 / 768 / 1024 / 1280px; container max 80rem with 20px side padding.
- At 1024px and below the product cards fall to two columns; at 768px and below everything stacks.

## What Does Not Exist
- No cookie or privacy dialog, no second page, no review text, no app section body text.
- No readable press logos and no footer legal address.

## Build
- Single index.html, inline CSS, `prefers-reduced-motion` respected.

## Verify
- Sections appear in the order above with verbatim copy; no external requests.
