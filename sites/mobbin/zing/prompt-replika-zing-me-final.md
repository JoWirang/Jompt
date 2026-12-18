# Solstice Works 27 — Service closure page (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured closure page as a static web replica.

## Goal
Rebuild the single black "Solstice Works 27 is closed." page: how to reach the team, how to recover money, disputes, APP scams, complaints and a Legal footer.

## Rules
- Build only what this specification lists; copy every string verbatim.
- One self-contained index.html: inline CSS and JS, no external fonts, images, scripts or requests.
- The logo is set as text; no `<img>`, `<video>` or `<audio>`.
- Use a geometric sans-serif system stack; the source typeface is not reproduced.
- Email links are mailto text links to hello@solsticeworks27.example; the legal links do not navigate.
- No loader, no cookie notice, no navigation menu, no search, no sign-in.

---

# Replica Specification

## §1 Identity
- Site: Solstice Works 27 (fictional stand-in), "By Northgate Bank".
- URL: https://solsticeworks27.example
- Type: service closure page, one static page. Language: English.
- Palette: background #000, text #fff, muted #a3a3a3, logo green #59ff60, underline accent #90ff53.

## §2 Logo and headline
- Logo "Solstice Works 27" in bright green with "By Northgate Bank" beneath.
- H1 "Solstice Works 27 is closed." — 70px / 90px, weight 500, letter-spacing -1.6px (30px / 44px on mobile).

## §3 How to contact
- H2 "How to contact Solstice Works 27".
- "Our team is still here to help you. Below are some examples of how we can help, but if you need anything else, please email us at hello@solsticeworks27.example"
- "Our opening hours are 09:00 – 17:00 UK time Monday to Friday excluding bank holidays. We may change our opening hours from time to time, so please check back here for updates."

## §4 Money in a closed account
- H2 "If you still have money in your closed account".
- "To get your money back, please send an email to hello@solsticeworks27.example from the email address you had registered with Solstice Works 27, including:"
- Bullets: "Your full name" / "Your address and postcode (when you held the account with Solstice Works 27)" / "Your date of birth" / "The name, sort code, and account number of the UK bank account you wish to transfer the money to."
- "We will return your money in GBP."
- "We will hold your money for six years after we close. If you do not contact us during that time to get your money back, we will keep it."

## §5 Card disputes
- H2 "If you want to raise a dispute on a transaction made with your Solstice Works 27 card".
- "You can raise a dispute about a transaction made with your Solstice Works 27 card within 120 calendar days of the transaction."

## §6 APP scams
- H2 "If you believe you're a victim of an APP scam."
- "An APP scam is when a scammer tricks you into making a payment and either:"
- Bullets: "You meant to transfer money to someone's account, but were tricked into transferring it to a different person" / "You transferred money to an account for what you thought was a genuine purpose, but which was fraudulent"
- "Industry-wide rules apply to APP scams when the scammer has pretended to be someone else, or has tricked you about the reason for the payment."
- "For more information on APP scams check out our Terms and Conditions or contact our team at hello@solsticeworks27.example."

## §7 Complaints
- H2 "If you'd like to file a complaint" (heading only; no body text was recorded).

## §8 Legal footer
- Second logo, then heading "Legal".
- Links (column, gap 24px, 24px / 32px): "Terms and conditions" / "Privacy notice" / "Cookie notice".
- Paragraph: "Solstice Works 27 is provided by Ashfield Payments Ltd, a company registered in England and Wales with registered number 10293847 and its registered office address is at 12 Sample Row, Exampleton EX1 0AA. Ashfield Payments Ltd is authorised by the Financial Conduct Authority under the Electronic Money Regulations 2011 (FCA Firm Reference 900001) for the issuing of electronic money."

## §8A Motion Table

| # | Element | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Email link "hello@solsticeworks27.example" | Hover | not recorded; no visible change | B |
| 2 | "Terms and Conditions" link | Hover | not recorded; no visible change | B |
| 3 | Page | Scroll | normal scroll, no effect | B |
| 4 | Loader / cookie banner | Page load | none | X |

Status key: V = verified, B = not yet observed, X = absent from the source.

## Responsive
- Desktop: text banner padding 50px 150px, one left-aligned column.
- At 760px and below: side padding 20px, H1 30px / 44px. Other sizes were not verified.

## What Does Not Exist
- No second page (the "Terms and Conditions" link did not navigate).
- No body text under "If you'd like to file a complaint".
- No images other than the logo, no menu, no cookie notice.

## Build
- Single index.html, semantic headings, inline CSS, `prefers-reduced-motion` respected.

## Verify
- Every string above appears verbatim, in order, white on black.
- No external requests in the network panel.
