# Velora 21 — Fashion Label Storefront (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds restrained, editorial fashion storefronts: a dated top bar, a sparse header, one full-screen hero film, and a quiet email footer.

## Goal
Build a 1:1 replica of the Velora 21 home page (fictional, https://velora21.example): a New York menswear and womenswear label. One `index.html`, home page only. English copy verbatim.

## Rules
- Palette (terminal tokens): ink #181818, white #fff, greys #c4c4c4 and #e5e5e5, accent red #d43f21. Mostly white page with near-black type.
- Type: small uppercase sans for navigation and footer, a display serif for the wordmark. Generic font stacks.
- The only heading on the page is the H1 "Velora 21" (the wordmark). No H2/H3.
- The hero is ONE full-screen film shown as a labelled CSS panel with a muted speaker icon and an "Unmute" control. No `<video>`, no `<img>`, no external resources.
- No products, product names, prices or taglines on the home page; do not build product cards.
- The source shows a bottom cookie bar with "Reject" and "Accept"; build it, both close it. Reproduce its observed render order (see §5).

---

# Replica Specification

## §1 Identity
Velora 21, fashion label storefront (Queens, NY). English. Desktop observed.

## §2 Top bar and header
Top bar: "Queens, NY | Saturday, November 28, 2026 | 12:59 EST". Header: logo/H1 "Velora 21"; menu "MEN", "WOMEN", "HOLIDAY". MEN submenu: ALL PRODUCTS, NEW ARRIVALS, TEES & POLOS, SWEATSHIRTS, SHIRTING, SWEATERS, PANTS, SWEATPANTS, SHORTS, OUTERWEAR, SUITING, FOOTWEAR, HEADWEAR, JEWELRY, BAGS & LEATHER GOODS, ACCESSORIES, GIFT CARDS. Links "Sign in", "Shopping cart - empty".

## §3 Hero
One full-screen film panel. It renders blank at first and appears after scrolling: a man sitting on steps in a tan jacket and boots, muted speaker icon bottom left, "Unmute".

## §4 Footer
Field "Enter your email", button "SUBMIT", "By providing your email address, you agree to our Privacy Policy". Links "CLIENT SERVICES", "LEGAL & PRIVACY", "CAREERS (OPENS IN A NEW TAB)", "INSTAGRAM (OPENS IN A NEW TAB)", "ACCESSIBILITY". Shipping selector described as "SHIPPING TO: US / US dollar". "© 2026 Velora 21".

## §5 Cookie bar
"We, along with third parties, use cookies to facilitate your access and use of the website, track usage behavior, and improve content and targeted advertising. Disabling cookies may hurt the website's functionality, but you may disable cookies by changing your browser preferences or changing your cookie preferences below. To learn more about cookies and how we use them, please view our We may also share information about your use of our site with our partners, including ad networks, for advertising and analytics purposes. Privacy Policy." Buttons "Reject", "Accept".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load / scroll | Hero film panel | Blank first, appears after scroll | Verified | not recorded; use 0.4 s linear fade |
| 2 | Open | Menu backdrop | Blur in | Verified (CSS) | 0.15 s linear, delay 0.1 s |
| 3 | Open | Menu content | Blur in | Verified (CSS) | 0.2 s linear, delay 0.15 s |
| 4 | Hover / toggle | Links, panels | Opacity / visibility | Verified (CSS) | 0.2 s linear |

## Responsive
Desktop observed; breakpoint 1024px — the menu collapses under 1024px.

## What Does Not Exist
No product grid, prices, testimonials, H2/H3, or "USD" token.

## Build
Single self-contained `index.html`, inline CSS/JS, labelled film panel, live-looking static top bar, submenu on hover, `prefers-reduced-motion` honoured.

## Verify
Copy verbatim; no external requests; submenu opens; hero appears after scroll; cookie bar closes.
